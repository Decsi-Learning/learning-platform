(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.LessonRenderer = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }

  function renderInline(text) {
    return escapeHtml(text)
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.+?)\*/g, "<em>$1</em>")
      .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  }

  function stepIndex(current, delta, count) {
    if (count <= 0) return 0;
    return Math.min(Math.max(current + delta, 0), count - 1);
  }

  const TABLE_SEPARATOR = /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)*\|?\s*$/;
  const FENCE_CLASSES = { estrutura: "estrutura", pseudocodigo: "pseudocodigo" };

  function parseRow(line) {
    return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());
  }

  function renderTable(rows) {
    const cols = Math.max(...rows.map((row) => row.length));
    const cells = (row, tag) => {
      const padded = row.concat(Array(cols - row.length).fill(""));
      return "<tr>" + padded.map((cell) => `<${tag}>${renderInline(cell)}</${tag}>`).join("") + "</tr>";
    };
    const [head, ...body] = rows;
    return `<div class="table-wrap"><table><thead>${cells(head, "th")}</thead><tbody>${body.map((row) => cells(row, "td")).join("")}</tbody></table></div>`;
  }

  const VIDEO_PREFIXES = [
    "https://www.youtube.com/embed/",
    "https://www.youtube-nocookie.com/embed/",
    "https://player.vimeo.com/video/"
  ];

  function parseJson(source) {
    try { return JSON.parse(source); } catch { return null; }
  }

  function blockError(message) {
    return `<p class="quiz-error">${escapeHtml(message)}</p>`;
  }

  function isAllowedEmbed(url) {
    return typeof url === "string" && VIDEO_PREFIXES.some((prefix) => url.startsWith(prefix));
  }

  // options.defer: em vez do <iframe> (que o DOMPurify remove), emite um "slot" com data-*;
  // hydrateVideoEmbeds() cria o iframe depois da sanitização, revalidando o endereço.
  function renderVideo(source, options = {}) {
    const data = parseJson(source);
    if (!data || typeof data !== "object") return blockError("Este bloco de vídeo tem um erro de formato.");
    const title = escapeHtml(data.title || "Vídeo explicativo");
    const url = typeof data.url === "string" ? data.url : "";
    if (isAllowedEmbed(url)) {
      if (options.defer) {
        return `<div class="video-frame"><div class="video-embed-slot" data-embed-src="${escapeHtml(url)}" data-embed-title="${title}"></div></div>`;
      }
      return `<div class="video-frame"><iframe class="video-embed" src="${escapeHtml(url)}" title="${title}" allowfullscreen loading="lazy"></iframe></div>`;
    }
    return `<div class="video-frame"><div class="video-placeholder"><strong>${title}</strong><span>Vídeo explicativo em breve</span></div></div>`;
  }

  function renderStepper(kind, label, headingHtml, panels) {
    const count = panels.length;
    const panelHtml = panels.map((panel, i) => `<div class="stepper-panel" data-step="${i}"${i ? " hidden" : ""}>${panel}</div>`).join("");
    return `<section class="stepper" data-kind="${kind}" data-count="${count}" tabindex="0" aria-label="${escapeHtml(label)}">${headingHtml}<div class="stepper-panels">${panelHtml}</div><div class="stepper-controls"><button type="button" data-stepper="prev" disabled>‹ Anterior</button><span class="stepper-counter" aria-live="polite">1 / ${count}</span><button type="button" data-stepper="next"${count < 2 ? " disabled" : ""}>Próximo ›</button></div></section>`;
  }

  function renderSlides(source) {
    const data = parseJson(source);
    if (!data || !Array.isArray(data.slides)) return blockError("Este bloco de slides tem um erro de formato.");
    if (data.slides.length < 1) return blockError("Os slides precisam de pelo menos um item.");
    const panels = data.slides.map((slide) => {
      const item = slide || {};
      const bullets = Array.isArray(item.bullets) ? item.bullets : [];
      return `<h4>${renderInline(String(item.title || ""))}</h4>` + (bullets.length ? `<ul>${bullets.map((b) => `<li>${renderInline(String(b))}</li>`).join("")}</ul>` : "");
    });
    return renderStepper("slides", "Slides", '<p class="stepper-title">Slides</p>', panels);
  }

  function renderDemo(source) {
    const data = parseJson(source);
    if (!data || !Array.isArray(data.steps)) return blockError("Esta demonstração tem um erro de formato.");
    if (data.steps.length < 1) return blockError("A demonstração precisa de pelo menos um passo.");
    const title = String(data.title || "Demonstração");
    const panels = data.steps.map((step) => {
      const item = step || {};
      return `<p class="demo-caption">${renderInline(String(item.caption || ""))}</p><pre class="demo-state"><code>${escapeHtml(String(item.state || ""))}</code></pre>`;
    });
    return renderStepper("demo", title, `<p class="stepper-title">${escapeHtml(title)}</p>`, panels);
  }


  // ---- Bloco "codigo": código em C de um lado e, do outro, o que acontece a cada linha ----
  const C_TIPOS = new Set(["int", "char", "void", "long", "short", "float", "double", "unsigned", "signed", "size_t", "FILE", "struct"]);
  const C_PALAVRAS = new Set(["if", "else", "while", "for", "do", "return", "break", "continue", "sizeof", "typedef", "static", "const", "switch", "case", "default", "define", "include"]);
  const C_TOKEN = /(\/\*[\s\S]*?\*\/|\/\/[^\n]*)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|<[a-z_.]+\.h>)|(#\s*\w+)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)|([\s\S])/g;

  // Devolve uma lista com o HTML (já colorido) de cada linha do código.
  function highlightC(source) {
    const lines = [""];
    const put = (text, cls) => {
      text.split("\n").forEach((piece, i) => {
        if (i) lines.push("");
        if (piece) lines[lines.length - 1] += cls ? '<span class="' + cls + '">' + escapeHtml(piece) + "</span>" : escapeHtml(piece);
      });
    };
    let m;
    C_TOKEN.lastIndex = 0;
    while ((m = C_TOKEN.exec(source)) !== null) {
      if (m[1] !== undefined) put(m[1], "tk-c");
      else if (m[2] !== undefined) put(m[2], "tk-s");
      else if (m[3] !== undefined) put(m[3], "tk-p");
      else if (m[4] !== undefined) put(m[4], "tk-n");
      else if (m[5] !== undefined) {
        const next = source.slice(C_TOKEN.lastIndex).match(/^\s*\(/);
        put(m[5], C_TIPOS.has(m[5]) ? "tk-t" : C_PALAVRAS.has(m[5]) ? "tk-k" : next ? "tk-f" : "");
      } else put(m[6], "");
    }
    return lines;
  }

  // value: número ou texto (ex.: uma letra); flag: "c" comparando, "p" escolhido; color: 0 a 11 (opcional, senão depende do valor)
  function renderSprite(value, flag, color) {
    const n = Number(value);
    const isNumber = String(value).trim() !== "" && Number.isFinite(n);
    const seed = isNumber ? Math.abs(Math.round(n)) : String(value).charCodeAt(0) || 0;
    const shade = Number.isInteger(color) ? ((color % 12) + 12) % 12 : seed % 12;
    const cls = "sp c" + shade + " f" + (shade % 4) + (flag === "c" ? " cmp" : flag === "p" ? " pick" : flag === "g" ? " ghost" : "");
    const text = String(isNumber ? n : value);
    // rótulo comprido (mais de 3 caracteres): o bichinho se alarga para o texto não invadir o vizinho
    const wide = text.length > 3 ? ' wide" style="--len:' + Math.min(text.length, 10) : "";
    return '<span class="' + cls + wide + '"><b>' + escapeHtml(text) + "</b></span>";
  }

  function renderGroup(group) {
    const items = Array.isArray(group) ? group : (Array.isArray(group.i) ? group.i : []);
    const sprites = items.map((it) => Array.isArray(it) ? renderSprite(it[0], it[1], it[2]) : renderSprite(it)).join("");
    const positioned = !Array.isArray(group) && Number.isFinite(group.s) && Number.isFinite(group.n);
    const style = positioned ? ' style="--s:' + group.s + ";--n:" + group.n + '"' : "";
    const label = !Array.isArray(group) && group.l ? '<span class="cg-label">' + escapeHtml(String(group.l)) + "</span>" : "";
    return '<div class="cg' + (positioned ? " pos" : "") + (!Array.isArray(group) && group.a ? " on" : "") + '"' + style + ">" + label + '<div class="cb">' + sprites + "</div></div>";
  }

  function renderRows(rows) {
    return rows.map((row) => '<div class="cr">' + row.map(renderGroup).join("") + "</div>").join("");
  }

  function renderCodigo(source) {
    const data = parseJson(source);
    if (!data || typeof data.code !== "string" || !Array.isArray(data.steps)) return blockError("Este bloco de código tem um erro de formato.");
    if (data.steps.length < 1) return blockError("O bloco de código precisa de pelo menos um passo.");
    const codeLines = highlightC(data.code);
    for (const step of data.steps) {
      if (!step || typeof step !== "object") return blockError("Um dos passos do código tem um erro de formato.");
      if (step.line !== undefined && !(Number.isInteger(step.line) && step.line >= 1 && step.line <= codeLines.length)) {
        return blockError("Um passo aponta para uma linha que não existe no código.");
      }
    }
    let cols = Number(data.cols) || 0;
    if (!cols) {
      for (const step of data.steps) for (const row of step.rows || []) for (const g of row) {
        if (!Array.isArray(g) && Number.isFinite(g.s) && Number.isFinite(g.n)) cols = Math.max(cols, g.s + g.n);
      }
    }
    const maxRows = Math.max(1, ...data.steps.map((step) => (Array.isArray(step.rows) ? step.rows.length : 0)));
    const title = String(data.title || "Código passo a passo");
    const first = data.steps[0].line;
    const codeHtml = codeLines.map((html, i) =>
      '<div class="cline' + (first === i + 1 ? " on" : "") + '"><span class="ln">' + (i + 1) + '</span><span class="lc">' + (html || " ") + "</span></div>").join("");
    const panels = data.steps.map((step, i) => {
      const vars = step.vars && typeof step.vars === "object" ? Object.entries(step.vars) : [];
      const varsHtml = vars.length ? '<p class="cv-vars">' + vars.map(([k, v]) => "<span><em>" + escapeHtml(k) + "</em> = " + escapeHtml(String(v)) + "</span>").join("") + "</p>" : "";
      const stack = step.stack ? '<p class="cv-stack">Chamadas ativas: ' + escapeHtml(String(step.stack)) + "</p>" : "";
      return '<div class="stepper-panel cv-panel" data-step="' + i + '" data-line="' + (step.line || "") + '"' + (i ? " hidden" : "") + ">" +
        '<div class="cv-rows">' + renderRows(Array.isArray(step.rows) ? step.rows : []) + "</div>" +
        '<p class="cv-caption">' + renderInline(String(step.caption || "")) + "</p>" + varsHtml + stack + "</div>";
    }).join("");
    const count = data.steps.length;
    return '<section class="stepper codigo" data-kind="codigo" data-count="' + count + '" tabindex="0" aria-label="' + escapeHtml(title) + '"' + (cols > 10 ? ' data-layout="stack"' : cols > 8 ? ' data-layout="wide"' : "") + ' style="--cols:' + (cols || 8) + ";--rows:" + maxRows + '">' +
      '<p class="stepper-title">' + escapeHtml(title) + "</p>" +
      '<div class="codigo-body"><div class="codigo-screen"><div class="stepper-panels">' + panels + "</div></div>" +
      '<pre class="codigo-code" aria-label="Código em C"><code>' + codeHtml + "</code></pre></div>" +
      '<div class="stepper-controls"><button type="button" data-stepper="prev" disabled>‹ Anterior</button><button type="button" data-stepper="play" class="play">▶ Executar</button><span class="stepper-counter" aria-live="polite">1 / ' + count + '</span><button type="button" data-stepper="next"' + (count < 2 ? " disabled" : "") + ">Próximo ›</button></div></section>";
  }

  function renderExercise(source) {
    const data = parseJson(source);
    if (!data || typeof data.title !== "string" || typeof data.statement !== "string" || typeof data.answer !== "string" || !data.answer.trim()) {
      return blockError("Este exercício precisa de title, statement e answer.");
    }
    return `<section class="exercise"><h4>${escapeHtml(data.title)}</h4><p class="exercise-statement">${escapeHtml(data.statement)}</p><details class="exercise-solution"><summary>Ver gabarito</summary><div class="exercise-answer">${escapeHtml(data.answer)}</div></details></section>`;
  }

  // ---- Bloco "carrossel": um passo por imagem (caminho relativo ao .md ou URL https) ----
  function isAllowedImageSrc(src) {
    if (typeof src !== "string" || !src.trim()) return false;
    const scheme = src.trim().match(/^([a-z][a-z0-9+.-]*):/i);
    return !scheme || scheme[1].toLowerCase() === "https";
  }

  function renderCarrossel(source) {
    const data = parseJson(source);
    if (!data || !Array.isArray(data.images)) return blockError("Este carrossel tem um erro de formato.");
    if (data.images.length < 1) return blockError("O carrossel precisa de pelo menos uma imagem.");
    if (!data.images.every((image) => image && isAllowedImageSrc(image.src))) return blockError("Cada imagem do carrossel precisa de um endereço \"src\" (caminho relativo ou https).");
    const title = String(data.title || "Carrossel");
    const panels = data.images.map((image, i) => {
      const alt = escapeHtml(String(image.alt || `${title}, imagem ${i + 1}`));
      return `<img class="carrossel-img" src="${escapeHtml(image.src.trim())}" alt="${alt}" loading="lazy">`;
    });
    return renderStepper("carrossel", title, `<p class="stepper-title">${escapeHtml(title)}</p>`, panels);
  }

  // ---- Bloco "roteamento": Trie binária de rotas; o aluno escolhe o endereço e acompanha o maior prefixo comum ----
  // { "title": "...", "bits": 4, "endereco": "1011", "rotas": [{ "prefixo": "", "saida": "A" }, { "prefixo": "1", "saida": "B" }] }
  const BINARIO = /^[01]*$/;

  function renderRoteamento(source) {
    const data = parseJson(source);
    if (!data || !Array.isArray(data.rotas) || data.rotas.length < 1) return blockError("Este bloco de roteamento tem um erro de formato.");
    const bits = Number.isInteger(data.bits) && data.bits >= 1 && data.bits <= 6 ? data.bits : 4;
    const rotas = new Map();
    for (const rota of data.rotas) {
      const prefixo = rota && typeof rota.prefixo === "string" ? rota.prefixo : null;
      if (prefixo === null || !BINARIO.test(prefixo) || prefixo.length > bits || !rota.saida) {
        return blockError("Cada rota precisa de um prefixo com 0 e 1 (até " + bits + " bits) e de uma saída.");
      }
      rotas.set(prefixo, String(rota.saida));
    }
    const construir = data.modo === "construcao";   // "construcao": mostra a Trie sendo montada, rota por rota
    const endereco = typeof data.endereco === "string" && BINARIO.test(data.endereco) && data.endereco.length === bits ? data.endereco : "1".repeat(bits);

    // nós da Trie: todos os prefixos das rotas; "fantasmas": filhos que não existem (aparecem quando a busca para)
    const nos = new Set([""]);
    for (const prefixo of rotas.keys()) for (let k = 1; k <= prefixo.length; k++) nos.add(prefixo.slice(0, k));
    const fantasmas = [];
    if (!construir) for (const p of nos) if (p.length < bits) for (const b of "01") if (!nos.has(p + b)) fantasmas.push(p + b);

    const W = 34 * 2 ** Math.min(bits, 4);   // cada nó do último nível ganha uma faixa de 34 unidades
    const H = 26 + bits * 62 + 36;
    const x = (p) => (W * ((p ? parseInt(p, 2) : 0) + 0.5)) / 2 ** p.length;
    const y = (p) => 26 + p.length * 62;
    const r = (p) => (p.length >= 4 ? 13 : 16);
    const aresta = (p, cls) => {
      const pai = p.slice(0, -1);
      const mx = (x(pai) + x(p)) / 2, my = (y(pai) + y(p)) / 2;
      const lado = p.endsWith("0") ? -9 : 9;
      return '<g class="rt-edge' + cls + '" data-p="' + p + '"><line x1="' + x(pai) + '" y1="' + y(pai) + '" x2="' + x(p) + '" y2="' + y(p) + '"></line>' +
        '<text class="rt-bitlbl" x="' + (mx + lado) + '" y="' + (my + 4) + '">' + p.slice(-1) + "</text></g>";
    };
    const ordenados = Array.from(nos).sort((a, b) => a.length - b.length || a.localeCompare(b));
    let svg = "";
    for (const p of ordenados) if (p) svg += aresta(p, construir ? " rt-hidden" : "");
    for (const p of fantasmas) svg += aresta(p, " rt-ghost");
    for (const p of ordenados) {
      const saida = rotas.get(p);
      const rotulo = saida !== undefined && !construir ? escapeHtml(saida) : p ? "" : "raiz";
      const cls = construir ? (p ? " rt-hidden" : "") : saida !== undefined ? " rt-has" : "";
      svg += '<g class="rt-node' + cls + '" data-p="' + p + '"' + (saida !== undefined ? ' data-s="' + escapeHtml(saida) + '"' : "") + '><circle cx="' + x(p) + '" cy="' + y(p) + '" r="' + r(p) + '"></circle>' +
        '<text class="rt-name" x="' + x(p) + '" y="' + (y(p) + 5) + '">' + rotulo + "</text>" +
        (p ? '<text class="rt-pref" x="' + x(p) + '" y="' + (y(p) + r(p) + 13) + '">' + p + "</text>" : "") + "</g>";
    }
    for (const p of fantasmas) {
      svg += '<g class="rt-node rt-ghost" data-p="' + p + '"><circle cx="' + x(p) + '" cy="' + y(p) + '" r="' + r(p) + '"></circle>' +
        '<text class="rt-name" x="' + x(p) + '" y="' + (y(p) + 3) + '">NULL</text></g>';
    }

    const entradas = Array.from(rotas.entries());
    if (!construir) entradas.sort((a, b) => a[0].length - b[0].length || a[0].localeCompare(b[0]));
    const linhas = entradas
      .map(([p, s]) => '<tr data-p="' + p + '" data-s="' + escapeHtml(s) + '"><td><code>' + (p || "(vazio)") + "</code>" + (p ? "" : " <small>padrão</small>") + "</td><td>" + escapeHtml(s) + "</td></tr>").join("");
    const botoes = Array.from(endereco).map((b, i) => '<button type="button" class="rt-bit" data-i="' + i + '" aria-label="Bit ' + i + '">' + b + "</button>").join("");
    const title = String(data.title || (construir ? "Construindo a Trie de rotas" : "Roteamento com maior prefixo comum"));
    const svgHtml = '<svg class="rt-tree" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Trie binária com as rotas cadastradas">' + svg + "</svg>";
    const tabela = '<table class="rt-table"><thead><tr><th>Prefixo</th><th>Saída</th></tr></thead><tbody>' + linhas + "</tbody></table>";

    if (construir) {
      return '<section class="roteamento rt-build" data-kind="roteamento" aria-label="' + escapeHtml(title) + '">' +
        '<p class="stepper-title">' + escapeHtml(title) + "</p>" +
        '<div class="rt-top"><div class="rt-addr"><span class="rt-lbl">Prefixo sendo inserido</span><div class="rt-bits rt-pbits"><span class="rt-vazio">—</span></div></div>' +
        '<div class="rt-actions"><button type="button" data-rt="play" class="rt-play" data-label="▶ Construir">▶ Construir</button><button type="button" data-rt="step">Próximo passo ›</button><button type="button" data-rt="reset">Reiniciar</button></div></div>' +
        '<div class="rt-body">' + svgHtml + '<div class="rt-side">' + tabela +
        '<p class="rt-best">Nós na Trie: <strong>1</strong><span class="rt-count"> (só a raiz)</span></p></div></div>' +
        '<p class="rt-msg" aria-live="polite">A Trie começa só com a raiz. Clique em <strong>Construir</strong> ou em <strong>Próximo passo</strong> para inserir as rotas da tabela, uma por vez.</p>' +
        '<ol class="rt-log"></ol></section>';
    }

    return '<section class="roteamento" data-kind="roteamento" aria-label="' + escapeHtml(title) + '">' +
      '<p class="stepper-title">' + escapeHtml(title) + "</p>" +
      '<div class="rt-top"><div class="rt-addr"><span class="rt-lbl">Endereço do pacote (clique em um bit para trocá-lo)</span><div class="rt-bits">' + botoes + "</div></div>" +
      '<div class="rt-actions"><button type="button" data-rt="play" class="rt-play" data-label="▶ Rotear">▶ Rotear</button><button type="button" data-rt="step">Próximo passo ›</button><button type="button" data-rt="reset">Reiniciar</button></div></div>' +
      '<div class="rt-body">' + svgHtml + '<div class="rt-side">' + tabela +
      '<p class="rt-best">Melhor rota até agora: <strong>—</strong></p></div></div>' +
      '<p class="rt-msg" aria-live="polite">Escolha um endereço e clique em <strong>Rotear</strong> ou em <strong>Próximo passo</strong>.</p>' +
      '<ol class="rt-log"></ol></section>';
  }

  // Passos da busca pelo maior prefixo comum, calculados a partir do que está desenhado no bloco.
  function passosRoteamento(el) {
    const endereco = Array.from(el.querySelectorAll(".rt-bit")).map((b) => b.textContent).join("");
    const nos = new Set(Array.from(el.querySelectorAll(".rt-node:not(.rt-ghost)")).map((g) => g.dataset.p));
    const rotas = new Map(Array.from(el.querySelectorAll(".rt-table tbody tr")).map((tr) => [tr.dataset.p, tr.dataset.s]));
    const cod = (t) => "<code>" + escapeHtml(t || "(vazio)") + "</code>";
    const passos = [];
    let atual = "";
    let melhor = rotas.has("") ? "" : null;
    passos.push({ atual, melhor, bit: -1, msg: "O pacote chega à raiz. " + (melhor !== null
      ? "O prefixo vazio é a <strong>rota padrão</strong>: por enquanto, a melhor rota é <strong>" + escapeHtml(rotas.get("")) + "</strong>."
      : "Não há rota padrão: por enquanto, nenhuma rota combina.") });
    let parou = false;
    for (let i = 0; i < endereco.length; i++) {
      const b = endereco[i];
      const filho = atual + b;
      if (!nos.has(filho)) {
        passos.push({ atual, melhor, bit: i, ghost: filho, msg: "Bit " + i + " = " + b + ": o prefixo " + cod(filho) + " não existe na Trie (o filho é <code>NULL</code>). Nenhuma rota é mais longa, então a busca para aqui." });
        parou = true;
        break;
      }
      atual = filho;
      if (rotas.has(atual)) {
        melhor = atual;
        passos.push({ atual, melhor, bit: i, msg: "Bit " + i + " = " + b + ": descemos para " + cod(atual) + ". Esse nó tem rota (<strong>" + escapeHtml(rotas.get(atual)) + "</strong>) com um prefixo mais longo: ela passa a ser a melhor." });
      } else {
        passos.push({ atual, melhor, bit: i, msg: "Bit " + i + " = " + b + ": descemos para " + cod(atual) + ". Esse nó não tem rota própria (só existe porque leva a outras rotas); a melhor rota não muda." });
      }
    }
    if (!parou) passos.push({ atual, melhor, bit: endereco.length - 1, msg: "Os " + endereco.length + " bits do endereço acabaram: não há como descer mais." });
    const ultimo = passos[passos.length - 1];
    passos.push({ ...ultimo, fim: true, msg: melhor !== null
      ? "Resultado: o pacote " + escapeHtml(endereco) + " sai pela <strong>saída " + escapeHtml(rotas.get(melhor)) + "</strong>, porque " + cod(melhor) + " é o maior prefixo cadastrado que combina com o endereço."
      : "Resultado: nenhuma rota combina com " + escapeHtml(endereco) + " e não há rota padrão, então o pacote é descartado." });
    return passos;
  }

  // Passos da construção: insere as rotas na ordem da tabela, criando ou reaproveitando nós.
  function passosConstrucao(el) {
    const linhas = Array.from(el.querySelectorAll(".rt-table tbody tr")).map((tr) => [tr.dataset.p, tr.dataset.s]);
    const cod = (t) => "<code>" + escapeHtml(t) + "</code>";
    const existe = new Set([""]);
    const marcado = new Map();
    const passos = [];
    const foto = (extra) => passos.push({ existe: new Set(existe), marcado: new Map(marcado), ...extra });
    linhas.forEach(([prefixo, saida], j) => {
      const s = "<strong>" + escapeHtml(saida) + "</strong>";
      if (!prefixo) {
        marcado.set("", saida);
        foto({ linha: j, prefixo, atual: "", bit: -1, marcou: true, msg: "Rota " + cod("(vazio)") + " → " + s + ": o prefixo vazio é a própria raiz. Ela guarda a saída " + s + ", a <strong>rota padrão</strong>." });
        return;
      }
      foto({ linha: j, prefixo, atual: "", bit: -1, msg: "Nova rota: prefixo " + cod(prefixo) + " → saída " + s + ". Começamos pela raiz e seguimos os bits do prefixo." });
      let atual = "";
      for (let i = 0; i < prefixo.length; i++) {
        const b = prefixo[i];
        const filho = atual + b;
        if (existe.has(filho)) {
          atual = filho;
          foto({ linha: j, prefixo, atual, bit: i, msg: "Bit " + i + " = " + b + ": o nó " + cod(filho) + " <strong>já existe</strong>. Reaproveitamos e descemos para ele." });
        } else {
          existe.add(filho);
          atual = filho;
          foto({ linha: j, prefixo, atual, bit: i, novo: filho, msg: "Bit " + i + " = " + b + ": não há filho " + b + " aqui. <strong>Criamos</strong> o nó " + cod(filho) + " e descemos para ele." });
        }
      }
      marcado.set(prefixo, saida);
      foto({ linha: j, prefixo, atual, bit: prefixo.length, marcou: true, msg: "Fim do prefixo: o nó " + cod(prefixo) + " passa a guardar a saída " + s + "." });
    });
    const semRota = existe.size - marcado.size;
    foto({ linha: linhas.length, prefixo: "", atual: null, bit: -1, fim: true, msg: "Pronto: " + linhas.length + " rotas, " + existe.size + " nós." +
      (semRota ? " Os " + semRota + " nós sem letra não são rotas: existem só para levar a prefixos mais longos." : "") + " Agora a Trie pode ser usada para rotear pacotes." });
    return passos;
  }

  function mostrarConstrucao(el, n) {
    const passos = el.__rtPassos || (el.__rtPassos = passosConstrucao(el));
    const k = Math.min(n, passos.length - 1);
    el.__rtPasso = k;
    const passo = k >= 0 ? passos[k] : null;
    const existe = passo ? passo.existe : new Set([""]);
    const marcado = passo ? passo.marcado : new Map();
    const caminho = (p) => !!passo && passo.atual !== null && passo.atual.startsWith(p);
    el.querySelectorAll(".rt-node").forEach((g) => {
      const p = g.dataset.p;
      g.classList.toggle("rt-hidden", !existe.has(p));
      g.classList.toggle("rt-has", marcado.has(p));
      g.classList.toggle("rt-on", caminho(p));
      g.classList.toggle("rt-cur", !!passo && passo.atual === p);
      g.classList.toggle("rt-new", !!passo && passo.novo === p);
      g.classList.toggle("rt-win", !!passo && !!passo.marcou && passo.atual === p);
      g.querySelector(".rt-name").textContent = marcado.has(p) ? marcado.get(p) : p ? "" : "raiz";
    });
    el.querySelectorAll(".rt-edge").forEach((e) => {
      e.classList.toggle("rt-hidden", !existe.has(e.dataset.p));
      e.classList.toggle("rt-on", caminho(e.dataset.p));
    });
    el.querySelectorAll(".rt-table tbody tr").forEach((tr, j) => {
      tr.classList.toggle("rt-done", !!passo && j < passo.linha);
      tr.classList.toggle("rt-match", !!passo && j === passo.linha);
      tr.classList.toggle("rt-wait", !passo || j > passo.linha);
    });
    const pbits = el.querySelector(".rt-pbits");
    pbits.innerHTML = passo && passo.prefixo
      ? Array.from(passo.prefixo).map((b, i) => '<span class="rt-bit' + (i === passo.bit ? " rt-cur" : i < passo.bit ? " rt-done" : "") + '">' + b + "</span>").join("")
      : '<span class="rt-vazio">' + (passo && !passo.fim ? "(vazio)" : "—") + "</span>";
    const semRota = existe.size - marcado.size;
    el.querySelector(".rt-best strong").textContent = String(existe.size);
    el.querySelector(".rt-count").textContent = existe.size === 1 ? " (só a raiz)" : " (" + marcado.size + " com rota, " + semRota + " sem rota)";
    el.querySelector(".rt-msg").innerHTML = passo ? passo.msg : "A Trie começa só com a raiz. Clique em <strong>Construir</strong> ou em <strong>Próximo passo</strong> para inserir as rotas da tabela, uma por vez.";
    el.querySelector(".rt-log").innerHTML = passos.slice(0, Math.max(k, 0)).map((p) => "<li>" + p.msg + "</li>").join("");
    el.classList.toggle("rt-fim", !!passo && !!passo.fim);
    el.querySelector('[data-rt="step"]').disabled = !!passo && !!passo.fim;
    return !!passo && !!passo.fim;
  }

  function mostrarRoteamento(el, n) {
    if (el.classList.contains("pt")) return mostrarPatricia(el, n);
    if (el.classList.contains("rt-build")) return mostrarConstrucao(el, n);
    const passos = el.__rtPassos || (el.__rtPassos = passosRoteamento(el));
    const k = Math.min(n, passos.length - 1);
    el.__rtPasso = k;
    const passo = k >= 0 ? passos[k] : null;
    const noCaminho = (p) => passo && passo.atual.startsWith(p);
    el.querySelectorAll(".rt-node").forEach((g) => {
      const p = g.dataset.p;
      g.classList.toggle("rt-on", !!passo && noCaminho(p) && !g.classList.contains("rt-ghost"));
      g.classList.toggle("rt-cur", !!passo && passo.atual === p && !g.classList.contains("rt-ghost"));
      g.classList.toggle("rt-win", !!passo && passo.melhor === p);
      g.classList.toggle("rt-show", !!passo && passo.ghost === p);
    });
    el.querySelectorAll(".rt-edge").forEach((e) => {
      const p = e.dataset.p;
      e.classList.toggle("rt-on", !!passo && !e.classList.contains("rt-ghost") && noCaminho(p));
      e.classList.toggle("rt-show", !!passo && passo.ghost === p);
    });
    el.querySelectorAll(".rt-bit").forEach((b, i) => {
      b.classList.toggle("rt-cur", !!passo && passo.bit === i && !passo.fim);
      b.classList.toggle("rt-done", !!passo && i < passo.bit);
    });
    el.querySelectorAll(".rt-table tbody tr").forEach((tr) => {
      tr.classList.toggle("rt-match", !!passo && noCaminho(tr.dataset.p));
      tr.classList.toggle("rt-win", !!passo && passo.melhor === tr.dataset.p);
    });
    const rotas = new Map(Array.from(el.querySelectorAll(".rt-table tbody tr")).map((tr) => [tr.dataset.p, tr.dataset.s]));
    const best = el.querySelector(".rt-best strong");
    best.textContent = passo && passo.melhor !== null ? rotas.get(passo.melhor) + " (prefixo " + (passo.melhor || "vazio") + ")" : "—";
    el.querySelector(".rt-msg").innerHTML = passo ? passo.msg : "Escolha um endereço e clique em <strong>Rotear</strong> ou em <strong>Próximo passo</strong>.";
    el.querySelector(".rt-log").innerHTML = passos.slice(0, Math.max(k, 0)).map((p) => "<li>" + p.msg + "</li>").join("");
    el.classList.toggle("rt-fim", !!passo && !!passo.fim);
    el.querySelector('[data-rt="step"]').disabled = !!passo && !!passo.fim;
    return !!passo && !!passo.fim;
  }

  function pararRoteamento(el) {
    if (el.__rtTimer) { clearInterval(el.__rtTimer); el.__rtTimer = null; }
    const play = el.querySelector('[data-rt="play"]');
    if (play) { play.textContent = play.dataset.label || "▶ Rotear"; play.classList.remove("playing"); }
  }

  function acaoRoteamento(el, acao, alvo) {
    if (acao === "bit") {
      pararRoteamento(el);
      alvo.textContent = alvo.textContent === "1" ? "0" : "1";
      el.__rtPassos = null;
      mostrarRoteamento(el, -1);
      return;
    }
    if (acao === "reset") { pararRoteamento(el); el.__rtPassos = null; mostrarRoteamento(el, -1); return; }
    if (acao === "step") { pararRoteamento(el); mostrarRoteamento(el, (el.__rtPasso ?? -1) + 1); return; }
    if (acao === "play") {
      if (el.__rtTimer) { pararRoteamento(el); return; }
      if (el.classList.contains("rt-fim") || el.__rtPasso === undefined || el.__rtPasso < 0) mostrarRoteamento(el, 0);
      const play = el.querySelector('[data-rt="play"]');
      play.textContent = "⏸ Pausar"; play.classList.add("playing");
      el.__rtTimer = setInterval(() => {
        if (mostrarRoteamento(el, el.__rtPasso + 1)) pararRoteamento(el);
      }, 1400);
    }
  }

  // ---- Bloco "patricia": construção passo a passo de uma árvore Patricia (sem código) ----
  // { "title": "...", "bits": 5, "chaves": [{ "nome": "notas.txt", "bits": "01101" }, ...] }
  // Usa os mesmos botões e estilos do bloco "roteamento"; a árvore é redesenhada a cada passo,
  // porque na Patricia um nó novo pode entrar acima de nós que já existiam.
  function renderPatricia(source) {
    const data = parseJson(source);
    if (!data || !Array.isArray(data.chaves) || data.chaves.length < 1 || data.chaves.length > 10) return blockError("Este bloco Patricia precisa de 1 a 10 chaves.");
    const bits = Number.isInteger(data.bits) && data.bits >= 2 && data.bits <= 8 ? data.bits : 5;
    for (const c of data.chaves) {
      if (!c || typeof c.nome !== "string" || !c.nome.trim() || typeof c.bits !== "string" || !BINARIO.test(c.bits) || c.bits.length !== bits) {
        return blockError("Cada chave precisa de um nome e de " + bits + " bits (0 e 1).");
      }
    }
    const title = String(data.title || "Construindo uma árvore Patricia");
    const linhas = data.chaves.map((c) => '<tr data-nome="' + escapeHtml(c.nome) + '" data-bits="' + c.bits + '"><td>' + escapeHtml(c.nome) + "</td><td><code>" + c.bits + "</code></td></tr>").join("");
    const inicial = "A árvore começa vazia. Clique em <strong>Construir</strong> ou em <strong>Próximo passo</strong> para inserir as chaves da tabela, uma por vez.";
    return '<section class="roteamento rt-build pt" data-kind="patricia" data-bits="' + bits + '" aria-label="' + escapeHtml(title) + '">' +
      '<p class="stepper-title">' + escapeHtml(title) + "</p>" +
      '<div class="rt-top"><div class="rt-addr"><span class="rt-lbl">Chave sendo inserida</span><div class="rt-bits rt-pbits"><span class="rt-vazio">—</span></div></div>' +
      '<div class="rt-actions"><button type="button" data-rt="play" class="rt-play" data-label="▶ Construir">▶ Construir</button><button type="button" data-rt="step">Próximo passo ›</button><button type="button" data-rt="reset">Reiniciar</button></div></div>' +
      '<div class="rt-body"><svg class="rt-tree pt-tree" viewBox="0 0 400 120" role="img" aria-label="Árvore Patricia"><text class="pt-vazia" x="200" y="64">árvore vazia</text></svg>' +
      '<div class="rt-side"><table class="rt-table"><thead><tr><th>Chave</th><th>Bits</th></tr></thead><tbody>' + linhas + "</tbody></table>" +
      '<p class="rt-best">Folhas: <strong>0</strong><span class="rt-count"> · nós internos: 0</span></p></div></div>' +
      '<p class="rt-msg" aria-live="polite">' + inicial + "</p>" +
      '<ol class="rt-log"></ol></section>';
  }

  function passosPatricia(el) {
    const chaves = Array.from(el.querySelectorAll(".rt-table tbody tr")).map((tr) => ({ nome: tr.dataset.nome, bits: tr.dataset.bits }));
    const nb = Number(el.dataset.bits) || chaves[0].bits.length;
    const bit = (i, b) => Number(b[i - 1]);
    const cod = (t) => "<code>" + escapeHtml(t) + "</code>";
    const nome = (c) => "<strong>" + escapeHtml(c.nome) + "</strong>";
    let seq = 0;
    let raiz = null;
    const clone = (n) => (n === null ? null : n.t === "e" ? { ...n } : { ...n, esq: clone(n.esq), dir: clone(n.dir) });
    const passos = [];
    const foto = (extra) => passos.push({ raiz: clone(raiz), ...extra });

    chaves.forEach((c, j) => {
      const base = { linha: j, chave: c };
      if (raiz === null) {
        raiz = { t: "e", id: "f" + seq++, chave: c };
        foto({ ...base, novos: [raiz.id], msg: "Primeira chave: " + nome(c) + " (" + cod(c.bits) + "). A árvore estava vazia, então ela vira uma <strong>folha</strong>, que é a raiz." });
        return;
      }
      foto({ ...base, msg: "Nova chave: " + nome(c) + " (" + cod(c.bits) + "). Primeiro descemos até uma folha, seguindo os bits que os nós internos mandam testar." });
      // 1) desce até uma folha
      let p = raiz;
      const caminho = [];
      while (p.t === "i") {
        const b = bit(p.idx, c.bits);
        caminho.push(p.id);
        foto({ ...base, caminho: caminho.slice(), atual: p.id, bitAtual: p.idx, msg: "Este nó testa o <strong>bit " + p.idx + "</strong>. Em " + cod(c.bits) + " ele vale " + b + ", então vamos para a " + (b ? "direita" : "esquerda") + "." });
        p = b ? p.dir : p.esq;
      }
      caminho.push(p.id);
      // 2) primeiro bit diferente
      let i = 1;
      while (i <= nb && bit(i, c.bits) === bit(i, p.chave.bits)) i++;
      if (i > nb) {
        foto({ ...base, caminho, atual: p.id, cmp: p.id, msg: "Chegamos à folha " + nome(p.chave) + " (" + cod(p.chave.bits) + "): os bits são <strong>todos iguais</strong>. A chave já está no índice, então nada é inserido." });
        return;
      }
      foto({ ...base, caminho, atual: p.id, cmp: p.id, bitDif: i, msg: "Chegamos à folha " + nome(p.chave) + " (" + cod(p.chave.bits) + "). Comparando com " + cod(c.bits) + ", o primeiro bit diferente é o <strong>bit " + i + "</strong>. Precisamos de um nó interno que teste esse bit." });
      // 3) acha o lugar: primeiro nó do caminho que é folha ou testa bit maior que i
      let pai = null, lado = null, t = raiz;
      const caminho2 = [];
      while (t.t === "i" && t.idx < i) {
        caminho2.push(t.id);
        pai = t; lado = bit(t.idx, c.bits) ? "dir" : "esq"; t = t[lado];
      }
      caminho2.push(t.id);
      const onde = pai === null ? "no lugar da <strong>raiz</strong>" : "logo abaixo do nó que testa o bit " + pai.idx;
      const porque = t.t === "e" ? "porque ali há uma folha" : "porque o nó que estava ali testa o bit " + t.idx + ", maior que " + i;
      foto({ ...base, caminho: caminho2, atual: t.id, bitDif: i, msg: "Descendo de novo a partir da raiz, o nó do bit " + i + " entra " + onde + ", " + porque + ". Assim os bits testados continuam crescentes de cima para baixo." });
      // 4) cria o nó interno e a folha
      const folha = { t: "e", id: "f" + seq++, chave: c };
      const b = bit(i, c.bits);
      const novo = { t: "i", id: "n" + seq++, idx: i, esq: b ? t : folha, dir: b ? folha : t };
      if (pai === null) raiz = novo; else pai[lado] = novo;
      foto({ ...base, novos: [novo.id, folha.id], bitDif: i, msg: "Criamos o nó interno que testa o <strong>bit " + i + "</strong> e a folha de " + nome(c) + ". Como o bit " + i + " de " + cod(c.bits) + " vale " + b + ", a nova folha fica à " + (b ? "direita" : "esquerda") + " e o que estava ali vai para o outro lado." });
    });
    let folhas = 0, internos = 0, altura = 0;
    const conta = (n, d) => { if (!n) return; altura = Math.max(altura, d); if (n.t === "e") folhas++; else { internos++; conta(n.esq, d + 1); conta(n.dir, d + 1); } };
    conta(raiz, 0);
    foto({ linha: chaves.length, fim: true, msg: "Pronto: " + folhas + " chaves e " + internos + " nós internos. Para achar qualquer chave basta testar no máximo " + altura + " bits e fazer <strong>uma única comparação</strong> da chave inteira, na folha." });
    return passos;
  }

  function desenhaPatricia(raiz, passo, ordem, alturaMax) {
    if (!raiz) return { box: "0 0 400 120", svg: '<text class="pt-vazia" x="200" y="64">árvore vazia</text>' };
    const LX = 92, LY = 82, W = Math.max(400, ordem.length * LX), H = 50 + alturaMax * LY + 34;
    const x0 = (W - ordem.length * LX) / 2 + LX / 2;
    const pos = new Map();
    const mede = (n, d) => {
      if (n.t === "e") { const x = x0 + ordem.indexOf(n.chave.bits) * LX; pos.set(n.id, [x, 36 + d * LY]); return [x, x]; }
      const a = mede(n.esq, d + 1), b = mede(n.dir, d + 1);
      pos.set(n.id, [(a[0] + b[1]) / 2, 36 + d * LY]);
      return [a[0], b[1]];
    };
    mede(raiz, 0);
    const caminho = new Set(passo.caminho || []);
    const novos = new Set(passo.novos || []);
    let arestas = "", nos = "";
    const visita = (n) => {
      const [x, y] = pos.get(n.id);
      const cls = (caminho.has(n.id) ? " rt-on" : "") + (passo.atual === n.id ? " rt-cur" : "") + (novos.has(n.id) ? " rt-new" : "") + (passo.cmp === n.id ? " pt-cmp" : "");
      if (n.t === "i") {
        for (const [filho, b] of [[n.esq, "0"], [n.dir, "1"]]) {
          const [fx, fy] = pos.get(filho.id);
          const on = caminho.has(n.id) && caminho.has(filho.id);
          arestas += '<g class="rt-edge' + (on ? " rt-on" : "") + (novos.has(filho.id) && novos.has(n.id) ? " rt-new" : "") + '"><line x1="' + x + '" y1="' + y + '" x2="' + fx + '" y2="' + (filho.t === "e" ? fy - 20 : fy) + '"></line>' +
            '<text class="rt-bitlbl" x="' + ((x + fx) / 2 + (b === "0" ? -10 : 10)) + '" y="' + ((y + fy) / 2) + '">' + b + "</text></g>";
          visita(filho);
        }
        nos += '<g class="rt-node pt-int' + cls + '"><circle cx="' + x + '" cy="' + y + '" r="20"></circle>' +
          '<text class="pt-small" x="' + x + '" y="' + (y - 5) + '">bit</text><text class="rt-name" x="' + x + '" y="' + (y + 11) + '">' + n.idx + "</text></g>";
      } else {
        nos += '<g class="rt-node pt-leaf' + cls + '"><rect x="' + (x - 42) + '" y="' + (y - 20) + '" width="84" height="42" rx="9"></rect>' +
          '<text class="pt-nome" x="' + x + '" y="' + (y - 3) + '">' + escapeHtml(n.chave.nome) + '</text><text class="pt-bits" x="' + x + '" y="' + (y + 14) + '">' + n.chave.bits + "</text></g>";
      }
    };
    visita(raiz);
    return { box: "0 0 " + W + " " + H, svg: arestas + nos };
  }

  function mostrarPatricia(el, n) {
    const passos = el.__rtPassos || (el.__rtPassos = passosPatricia(el));
    if (!el.__ptOrdem) {
      // folhas sempre na mesma coluna: ordem crescente das chaves (é a ordem em que a Patricia as deixa)
      el.__ptOrdem = Array.from(new Set(Array.from(el.querySelectorAll(".rt-table tbody tr")).map((tr) => tr.dataset.bits))).sort();
      let h = 0;
      const alt = (r, d) => { if (!r) return; h = Math.max(h, d); if (r.t === "i") { alt(r.esq, d + 1); alt(r.dir, d + 1); } };
      passos.forEach((p) => alt(p.raiz, 0));
      el.__ptAltura = h;
    }
    const k = Math.min(n, passos.length - 1);
    el.__rtPasso = k;
    const passo = k >= 0 ? passos[k] : { raiz: null, linha: -1 };
    const desenho = desenhaPatricia(passo.raiz, passo, el.__ptOrdem, el.__ptAltura);
    const svg = el.querySelector(".pt-tree");
    svg.setAttribute("viewBox", desenho.box);
    svg.innerHTML = desenho.svg;
    el.querySelectorAll(".rt-table tbody tr").forEach((tr, j) => {
      tr.classList.toggle("rt-done", k >= 0 && j < passo.linha);
      tr.classList.toggle("rt-match", k >= 0 && j === passo.linha);
      tr.classList.toggle("rt-wait", k < 0 || j > passo.linha);
    });
    const pbits = el.querySelector(".rt-pbits");
    pbits.innerHTML = passo.chave
      ? Array.from(passo.chave.bits).map((b, i) => '<span class="rt-bit' + (passo.bitAtual === i + 1 ? " rt-cur" : passo.bitDif === i + 1 ? " pt-dif" : "") + '" title="bit ' + (i + 1) + '">' + b + "</span>").join("") + '<span class="pt-chave">' + escapeHtml(passo.chave.nome) + "</span>"
      : '<span class="rt-vazio">—</span>';
    let folhas = 0, internos = 0;
    const conta = (r) => { if (!r) return; if (r.t === "e") folhas++; else { internos++; conta(r.esq); conta(r.dir); } };
    conta(passo.raiz);
    el.querySelector(".rt-best strong").textContent = String(folhas);
    el.querySelector(".rt-count").textContent = " · nós internos: " + internos;
    el.querySelector(".rt-msg").innerHTML = k >= 0 ? passo.msg : "A árvore começa vazia. Clique em <strong>Construir</strong> ou em <strong>Próximo passo</strong> para inserir as chaves da tabela, uma por vez.";
    el.querySelector(".rt-log").innerHTML = passos.slice(0, Math.max(k, 0)).map((p) => "<li>" + p.msg + "</li>").join("");
    el.classList.toggle("rt-fim", !!passo.fim);
    el.querySelector('[data-rt="step"]').disabled = !!passo.fim;
    return !!passo.fim;
  }

  // ---- Blocos de Tabelas Hash: figuras interativas, simulador, distribuição, calculadora e avaliação ----
  const HD_NOMES = [
    "Ana", "Bruno", "Carla", "Daniel", "Eduarda", "Felipe", "Gabriela", "Henrique", "Isabela", "João",
    "Karina", "Lucas", "Mariana", "Nicolas", "Olívia", "Pedro", "Quésia", "Rafael", "Sofia", "Tiago",
    "Úrsula", "Vitor", "Wesley", "Ximena", "Yara", "Zeca", "Alice", "Breno", "Clara", "Diego"
  ];
  const HS_EST_LABEL = { enc: "Encadeamento", lin: "Sondagem linear", qua: "Sondagem quadrática", dup: "Hash duplo" };
  const HS_FN_LABEL = { poli: "Polinomial (×31)", div: "Divisão (k mod m)", soma: "Soma dos caracteres" };
  let blockUid = 0;

  function hashIsNum(k) { return /^\d{1,9}$/.test(String(k)); }
  function hashFmt(x, d) { return Number(x).toFixed(d).replace(".", ","); }
  function hashReduz() { return typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function mkEl(tag, cls, txt) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt !== undefined) e.textContent = String(txt);
    return e;
  }

  function hashVal(k, fn) {
    const s = String(k);
    if (fn === "div") return Number(s);
    let h = 0;
    if (fn === "soma") {
      for (let i = 0; i < s.length; i++) h += s.charCodeAt(i);
      return h;
    }
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 2147483647;
    return h;
  }

  function isPrime(n) {
    if (n < 2) return false;
    for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
    return true;
  }

  function nextPrime(n) {
    let p = Math.max(2, Math.floor(n));
    while (!isPrime(p)) p++;
    return p;
  }

  function runAnim(timers, count, onStep, onDone) {
    timers.forEach(clearTimeout);
    timers.length = 0;
    if (hashReduz() || count === 0) {
      for (let j = 0; j < count; j++) onStep(j);
      onDone();
      return;
    }
    for (let j = 0; j < count; j++) {
      timers.push(setTimeout(() => onStep(j), j * 450));
    }
    timers.push(setTimeout(onDone, count * 450));
  }

  function renderSugChips(box, lista, usado, onClick) {
    box.textContent = "";
    lista.forEach((k) => {
      const b = mkEl("button", "hl-chip" + (usado(k) ? " usado" : ""), k);
      b.type = "button";
      b.addEventListener("click", () => onClick(k));
      box.append(b);
    });
  }

  /* ---- Laboratório 1: simulador de tabela hash ---- */
  function renderHashSimulador(source) {
    const raw = String(source || "").trim();
    const data = raw ? parseJson(raw) : {};
    if (raw && (!data || typeof data !== "object")) return blockError("Este simulador de tabela hash tem um erro de formato.");
    const title = String(data.title || "Simulador de tabela hash");
    const mIni = [5, 7, 11, 13].includes(Number(data.m)) ? Number(data.m) : 7;
    const estIni = HS_EST_LABEL[data.strategy] ? data.strategy : "enc";
    const fnIni = HS_FN_LABEL[data.fn] ? data.fn : "poli";
    const opt = (val, cur, label) => `<option value="${val}"${val === cur ? " selected" : ""}>${label}</option>`;
    return '<section class="hash-lab hash-sim" data-kind="hash-simulador" aria-label="' + escapeHtml(title) + '">' +
      '<p class="stepper-title">' + escapeHtml(title) + "</p>" +
      '<div class="hl-ctrl">' +
        '<label>Estratégia<select data-hs="est">' +
          opt("enc", estIni, "Encadeamento") + opt("lin", estIni, "Sondagem linear") + opt("qua", estIni, "Sondagem quadrática") + opt("dup", estIni, "Hash duplo") +
        "</select></label>" +
        '<label>Função<select data-hs="fn">' +
          opt("poli", fnIni, "Polinomial (×31)") + opt("div", fnIni, "Divisão (k mod m)") + opt("soma", fnIni, "Soma dos caracteres") +
        "</select></label>" +
        '<label>Tamanho m<select data-hs="m">' +
          [5, 7, 11, 13].map((v) => opt(String(v), String(mIni), String(v))).join("") +
        "</select></label>" +
        '<label>Carregar exemplo<select data-hs="exemplo">' +
          '<option value="">Escolha um exemplo…</option>' +
          '<option value="col">Colisões garantidas (10, 17, 24, 31)</option>' +
          '<option value="nom">Nomes (ana, bia, caio, dani, edu)</option>' +
          '<option value="num">Números variados (15, 22, 8, 37, 50, 3)</option>' +
        "</select></label>" +
      "</div>" +
      '<div class="hl-ctrl">' +
        '<label>Chave<input type="text" data-hs="chave" maxlength="12" placeholder="ex.: 25 ou ana" autocomplete="off"></label>' +
        '<button type="button" class="hl-pri" data-hs="ins">Inserir</button>' +
        '<button type="button" data-hs="bus">Buscar</button>' +
        '<button type="button" data-hs="rem">Remover</button>' +
        '<button type="button" data-hs="lim">Limpar</button>' +
      "</div>" +
      '<div class="hl-sugest" data-hs="sug"></div>' +
      '<p class="hl-prev" data-hs="prev">Digite uma chave (ou clique em uma sugestão) para ver como ela é calculada.</p>' +
      '<div class="hl-ctrl">' +
        '<label class="hl-ck"><input type="checkbox" data-hs="anim" checked> Animar caminho de sondagem</label>' +
        '<label class="hl-ck"><input type="checkbox" data-hs="auto"> Redimensionar automaticamente quando α &gt; 0,75</label>' +
        '<button type="button" data-hs="reh">Redimensionar agora</button>' +
      "</div>" +
      '<div class="hl-stats" data-hs="stats"></div>' +
      '<div class="hl-legenda"><span class="hl-lg">livre</span><span class="hl-lg s">verificada</span><span class="hl-lg o">encontrada / inserida</span><span class="hl-lg r">removida (tombstone)</span></div>' +
      '<p class="hl-msg" data-hs="msg" role="status" aria-live="polite">Insira uma chave para começar.</p>' +
      '<div class="hl-vis" data-hs="vis"></div>' +
      '<div class="hl-chaves"><p class="hl-sub">Chaves na tabela <small>(clique para selecionar, passe o mouse para destacar)</small></p><div class="hl-chips" data-hs="chips"></div></div>' +
      '<details class="hl-calc"><summary>Ver tabela de cálculos</summary><div class="table-wrap"><table data-hs="calc"></table></div></details>' +
      "</section>";
  }

  function initHashSim(el) {
    if (el.__hs) return;
    const R = {};
    const S = {
      m: Number(el.querySelector('[data-hs="m"]').value) || 7,
      est: el.querySelector('[data-hs="est"]').value || "enc",
      fn: el.querySelector('[data-hs="fn"]').value || "poli",
      t: [],
      keys: [],
      col: 0
    };
    const q = (k) => el.querySelector(`[data-hs="${k}"]`);
    const vis = q("vis"), msg = q("msg"), inp = q("chave"), estSel = q("est"), fnSel = q("fn"), mSel = q("m");
    const timers = [];
    el.__hs = S;

    function limpaT() { timers.forEach(clearTimeout); timers.length = 0; }
    function reset() {
      S.t = [];
      for (let i = 0; i < S.m; i++) S.t.push(S.est === "enc" ? [] : null);
      S.col = 0;
    }
    function pos(k, i) {
      const h = hashVal(k, S.fn), m = S.m;
      if (S.est === "enc") return h % m;
      if (S.est === "lin") return (h + i) % m;
      if (S.est === "qua") return (h + i + i * i) % m;
      return (h % m + i * (1 + (h % (m - 1)))) % m;
    }
    function find(k) {
      const path = [];
      if (S.est === "enc") {
        const p = pos(k, 0);
        path.push(p);
        return { p: S.t[p].indexOf(k) >= 0 ? p : -1, path };
      }
      for (let i = 0; i < S.m; i++) {
        const p = pos(k, i);
        path.push(p);
        const c = S.t[p];
        if (c === null) return { p: -1, path };
        if (c !== R && c === k) return { p, path };
      }
      return { p: -1, path };
    }
    function ins(k) {
      const f = find(k);
      if (f.p >= 0) return { ok: false, path: f.path, hit: f.p, msg: `A chave "${k}" já está na tabela.` };
      const path = [];
      if (S.est === "enc") {
        const p = pos(k, 0);
        path.push(p);
        const col = S.t[p].length > 0;
        const antes = S.t[p].join(", ");
        if (col) S.col++;
        S.t[p].push(k);
        S.keys.push(k);
        return { ok: true, path, hit: p, msg: `Inserida na posição ${p}` + (col ? `. Colisão: a lista já tinha ${antes}, então a chave entrou no fim dela.` : ". Posição livre, sem colisão.") };
      }
      for (let i = 0; i < S.m; i++) {
        const p = pos(k, i);
        path.push(p);
        const c = S.t[p];
        if (c === null || c === R) {
          S.t[p] = k;
          S.keys.push(k);
          S.col += i;
          return { ok: true, path, hit: p, msg: `Inserida na posição ${p}` + (i ? ` depois de ${i} tentativa(s) em posições ocupadas: ${path.join(" → ")}.` : ". Posição livre, sem colisão.") };
        }
      }
      return { ok: false, path, hit: -1, msg: "Não foi possível inserir: a sequência de sondagem não encontrou posição livre. Redimensione a tabela ou tente outra estratégia." };
    }
    function rem(k) {
      const f = find(k);
      if (f.p < 0) return { ok: false, path: f.path, hit: -1, msg: `A chave "${k}" não está na tabela.` };
      if (S.est === "enc") S.t[f.p].splice(S.t[f.p].indexOf(k), 1);
      else S.t[f.p] = R;
      S.keys.splice(S.keys.indexOf(k), 1);
      return { ok: true, path: f.path, hit: -1, msg: `Removida da posição ${f.p}` + (S.est === "enc" ? "." : ". A posição ficou marcada como removida para não quebrar a sequência de sondagem.") };
    }
    function rebuild(m) {
      const old = S.keys.slice();
      if (m) S.m = m;
      reset();
      S.keys = [];
      old.forEach(ins);
    }
    function setM(m) {
      const target = Math.min(m, 59);
      if (!Array.from(mSel.options).some((o) => Number(o.value) === target)) {
        const o = mkEl("option", "", target);
        o.value = String(target);
        mSel.append(o);
      }
      mSel.value = String(target);
      return target;
    }
    function explica(k) {
      if (!k) return "Digite uma chave (ou clique em uma sugestão) para ver como ela é calculada.";
      if (S.fn === "div") {
        if (!hashIsNum(k)) return "A função divisão exige um número inteiro não negativo.";
        return `${k} mod ${S.m} = ${Number(k) % S.m}  →  posição inicial ${Number(k) % S.m}`;
      }
      const h = hashVal(k, S.fn);
      if (S.fn === "soma") {
        return k.split("").slice(0, 8).map((c) => `${c}(${c.charCodeAt(0)})`).join(" + ") + (k.length > 8 ? " + …" : "") + ` = ${h};  ${h} mod ${S.m} = ${h % S.m}  →  posição inicial ${h % S.m}`;
      }
      return `hash polinomial (×31) de "${k}" = ${h};  ${h} mod ${S.m} = ${h % S.m}  →  posição inicial ${h % S.m}`;
    }
    function prev() { q("prev").textContent = explica(inp.value.trim()); }
    function destaca(k, on) {
      const f = find(k);
      if (f.p < 0) return;
      const row = vis.children[f.p];
      if (!row) return;
      row.querySelectorAll(".hl-cel").forEach((x) => { if (x.textContent === k) x.classList.toggle("dest", on); });
    }
    function drawChips() {
      const c = q("chips");
      c.textContent = "";
      if (!S.keys.length) { c.append(mkEl("span", "hl-vazio", "Nenhuma chave na tabela ainda.")); return; }
      S.keys.forEach((k) => {
        const f = find(k);
        const b = mkEl("button", "hl-chip", k);
        b.type = "button";
        b.title = `Está na posição ${f.p}. Clique para selecionar esta chave.`;
        b.append(mkEl("small", "", `→ ${f.p}`));
        b.addEventListener("click", () => { inp.value = k; inp.focus(); prev(); });
        b.addEventListener("mouseenter", () => destaca(k, true));
        b.addEventListener("focus", () => destaca(k, true));
        b.addEventListener("mouseleave", () => destaca(k, false));
        b.addEventListener("blur", () => destaca(k, false));
        c.append(b);
      });
    }
    function drawSug() {
      const base = S.fn === "div" ? ["10", "17", "24", "31", "38", "45"] : ["ana", "bia", "caio", "dani", "edu", "lia"];
      const box = q("sug");
      box.textContent = "";
      box.append(mkEl("span", "hl-rot", "Sugestões (clique para inserir):"));
      const wrap = mkEl("span", "hl-chips");
      renderSugChips(wrap, base, (k) => S.keys.indexOf(k) >= 0, (k) => { inp.value = k; doInsert(); });
      box.append(wrap);
    }
    function drawCalc() {
      const t = q("calc");
      t.textContent = "";
      const thead = mkEl("thead");
      const h = mkEl("tr");
      ["Chave", "Valor da função", "Posição inicial", "Onde está"].forEach((x) => h.append(mkEl("th", "", x)));
      thead.append(h);
      t.append(thead);
      const tbody = mkEl("tbody");
      if (!S.keys.length) {
        const r0 = mkEl("tr");
        const d = mkEl("td", "", "A tabela está vazia.");
        d.colSpan = 4;
        r0.append(d);
        tbody.append(r0);
      } else {
        S.keys.forEach((k) => {
          const v = hashVal(k, S.fn);
          const r = mkEl("tr");
          [k, v, v % S.m, `posição ${find(k).p}`].forEach((x) => r.append(mkEl("td", "", x)));
          tbody.append(r);
        });
      }
      t.append(tbody);
    }
    function drawStats() {
      const n = S.keys.length;
      q("stats").innerHTML =
        `<span>n = <b>${n}</b></span>` +
        `<span>m = <b>${S.m}</b></span>` +
        `<span>α = <b>${hashFmt(n / S.m, 2)}</b></span>` +
        `<span>colisões: <b>${S.col}</b></span>`;
    }
    function render(r, sem) {
      vis.textContent = "";
      const path = r && !sem ? r.path : [];
      for (let i = 0; i < S.m; i++) {
        const row = mkEl("div", "hl-lin");
        row.append(mkEl("span", "hl-idx", i));
        const c = S.t[i];
        if (S.est === "enc") {
          if (!c.length) row.append(mkEl("span", "hl-cel vazia", "vazia"));
          c.forEach((k, j) => {
            if (j) row.append(mkEl("span", "hl-seta", "→"));
            row.append(mkEl("span", "hl-cel", k));
          });
        } else {
          row.append(mkEl("span", "hl-cel" + (c === null ? " vazia" : c === R ? " rem" : ""), c === null ? "livre" : c === R ? "removida" : c));
        }
        if (path.indexOf(i) >= 0) row.querySelectorAll(".hl-cel").forEach((x) => x.classList.add("sonda"));
        if (r && !sem && r.hit === i && (r.ok || r.found)) {
          row.querySelectorAll(".hl-cel").forEach((x) => { if (x.textContent === r.key) x.classList.add("ok"); });
        }
        vis.append(row);
      }
      drawStats();
      drawChips();
      drawSug();
      drawCalc();
    }
    function anima(r) {
      limpaT();
      if (hashReduz() || !q("anim").checked || !r.path.length) { render(r); return; }
      render(r, true);
      r.path.forEach((p, j) => {
        timers.push(setTimeout(() => {
          const row = vis.children[p];
          if (row) row.querySelectorAll(".hl-cel").forEach((x) => x.classList.add("sonda"));
          if (j === r.path.length - 1) timers.push(setTimeout(() => render(r), 350));
        }, j * 450));
      });
    }
    function getKey() {
      const k = inp.value.trim();
      if (!k) { msg.textContent = "Digite uma chave primeiro, ou clique em uma sugestão."; return null; }
      if (S.fn === "div" && !hashIsNum(k)) { msg.textContent = "A função divisão exige uma chave numérica (inteiro não negativo)."; return null; }
      return k;
    }
    function autoRehash() {
      if (q("auto").checked && S.keys.length / S.m > 0.75 && S.m < 59) {
        const nm = setM(nextPrime(2 * S.m + 1));
        rebuild(nm);
        return ` Redimensionada automaticamente para m = ${nm} (α passou de 0,75).`;
      }
      return "";
    }
    function doInsert() {
      const k = getKey();
      if (k === null) return;
      const r = ins(k);
      const extra = r.ok ? autoRehash() : "";
      r.msg += extra;
      if (extra) r.path = [];
      r.key = k;
      msg.textContent = r.msg;
      anima(r);
      inp.value = "";
      inp.focus();
      prev();
    }

    q("ins").addEventListener("click", doInsert);
    q("bus").addEventListener("click", () => {
      const k = getKey();
      if (k === null) return;
      const f = find(k);
      const r = {
        ok: false, found: f.p >= 0, path: f.path, hit: f.p, key: k,
        msg: f.p >= 0 ? `Encontrada na posição ${f.p} após ${f.path.length} verificação(ões).` : `Não encontrada após ${f.path.length} verificação(ões).`
      };
      msg.textContent = r.msg;
      anima(r);
    });
    q("rem").addEventListener("click", () => {
      const k = getKey();
      if (k === null) return;
      const r = rem(k);
      r.key = k;
      msg.textContent = r.msg;
      anima(r);
    });
    q("lim").addEventListener("click", () => { limpaT(); reset(); S.keys = []; msg.textContent = "Tabela limpa."; render(); });
    q("reh").addEventListener("click", () => {
      limpaT();
      if (S.m >= 59) { msg.textContent = "Tamanho máximo do simulador atingido (m = 59)."; return; }
      const nm = setM(nextPrime(2 * S.m + 1));
      rebuild(nm);
      msg.textContent = `Redimensionada para m = ${nm}: todas as chaves foram reinseridas com o novo m.`;
      render();
    });
    inp.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); doInsert(); } });
    inp.addEventListener("input", prev);

    const EX = {
      col: { fn: "div", m: 7, keys: ["10", "17", "24", "31"], t: "Colisões garantidas: 10, 17, 24 e 31 têm todos k mod 7 = 3, então disputam a mesma posição." },
      nom: { fn: "poli", m: 7, keys: ["ana", "bia", "caio", "dani", "edu"], t: "Nomes de exemplo com a função polinomial e m = 7." },
      num: { fn: "div", m: 11, keys: ["15", "22", "8", "37", "50", "3"], t: "Números variados com a função divisão e m = 11." }
    };
    q("exemplo").addEventListener("change", function () {
      const e = EX[this.value];
      this.value = "";
      if (!e) return;
      limpaT();
      S.fn = e.fn; fnSel.value = e.fn;
      S.m = setM(e.m);
      reset(); S.keys = [];
      e.keys.forEach(ins);
      msg.textContent = `${e.t} Estratégia atual: ${HS_EST_LABEL[S.est]}. Troque a estratégia para comparar.`;
      render(); prev();
    });
    estSel.addEventListener("change", () => {
      limpaT();
      S.est = estSel.value;
      rebuild();
      msg.textContent = `Estratégia: ${HS_EST_LABEL[S.est]}. As chaves foram reinseridas.`;
      render();
    });
    fnSel.addEventListener("change", () => {
      const v = fnSel.value;
      if (v === "div" && S.keys.some((k) => !hashIsNum(k))) {
        fnSel.value = S.fn;
        msg.textContent = "Há chaves não numéricas na tabela. Limpe a tabela para usar a divisão.";
        return;
      }
      limpaT();
      S.fn = v;
      rebuild();
      msg.textContent = "Função trocada; as chaves foram reinseridas.";
      render(); prev();
    });
    mSel.addEventListener("change", () => {
      limpaT();
      rebuild(Number(mSel.value) || 7);
      msg.textContent = `Tamanho alterado para m = ${S.m}; as chaves foram reinseridas.`;
      render(); prev();
    });

    reset();
    render();
    prev();
  }

  /* ---- Laboratório 2: comparador de distribuição ---- */
  function renderHashDistribuicao(source) {
    const raw = String(source || "").trim();
    const data = raw ? parseJson(raw) : {};
    if (raw && (!data || typeof data !== "object")) return blockError("Este comparador de distribuição tem um erro de formato.");
    const title = String(data.title || "Distribuição das chaves");
    return '<section class="hash-lab hash-dist" data-kind="hash-distribuicao" aria-label="' + escapeHtml(title) + '">' +
      '<p class="stepper-title">' + escapeHtml(title) + "</p>" +
      '<div class="hl-ctrl">' +
        '<label>Chaves<select data-hd="dados">' +
          '<option value="mult">Múltiplos de 10 (10 a 300)</option>' +
          '<option value="nomes">30 nomes próprios</option>' +
          '<option value="seq">Sequenciais (1000 a 1029)</option>' +
          '<option value="custom">Personalizado (digite abaixo)</option>' +
        "</select></label>" +
        '<label>Função<select data-hd="fn">' +
          '<option value="div">Divisão (k mod m)</option>' +
          '<option value="soma">Soma dos caracteres</option>' +
          '<option value="poli" selected>Polinomial (×31)</option>' +
        "</select></label>" +
        '<label>Tamanho m<select data-hd="m">' +
          '<option value="10">10</option>' +
          '<option value="11" selected>11</option>' +
          '<option value="16">16</option>' +
          '<option value="17">17</option>' +
        "</select></label>" +
      "</div>" +
      '<div class="hl-ctrl" data-hd="cbox" hidden><label class="hl-wide">Chaves separadas por vírgula (até 60)<input type="text" data-hd="custom" value="ana, bia, caio, dani, amor, roma, ramo, mora, 10, 20, 30" autocomplete="off"></label></div>' +
      '<div class="hl-stats" data-hd="stats"></div>' +
      '<div class="hd-barras" data-hd="bar" role="group" aria-label="Quantidade de chaves em cada posição da tabela"></div>' +
      '<p class="hl-detalhe" data-hd="det">Clique em uma barra para ver quais chaves caíram naquela posição.</p>' +
      '<p class="hl-msg" data-hd="msg" role="status" aria-live="polite"></p>' +
      '<div class="hl-chaves"><p class="hl-sub">Chaves do conjunto <small>(chave → posição)</small></p><div class="hl-chips" data-hd="chips"></div></div>' +
      "</section>";
  }

  function initHashDist(el) {
    if (el.__hd) return;
    el.__hd = { sel: -1 };
    const MULT = Array.from({ length: 30 }, (_, i) => String((i + 1) * 10));
    const SEQ = Array.from({ length: 30 }, (_, i) => String(1000 + i));
    const q = (k) => el.querySelector(`[data-hd="${k}"]`);

    function dataset() {
      const d = q("dados").value;
      if (d === "nomes") return HD_NOMES;
      if (d === "seq") return SEQ;
      if (d === "custom") return q("custom").value.split(",").map((s) => s.trim()).filter(Boolean).slice(0, 60);
      return MULT;
    }
    function draw() {
      const ds = q("dados").value;
      const fn = q("fn").value;
      const m = Number(q("m").value) || 11;
      const keys = dataset();
      const bar = q("bar"), cm = q("msg"), ch = q("chips"), det = q("det");
      bar.textContent = "";
      ch.textContent = "";
      q("cbox").hidden = ds !== "custom";
      if (!keys.length) {
        q("stats").textContent = "";
        det.textContent = "";
        cm.textContent = "Digite ao menos uma chave, separadas por vírgula.";
        return;
      }
      if (fn === "div" && keys.some((k) => !hashIsNum(k))) {
        q("stats").textContent = "";
        det.textContent = "";
        cm.textContent = "A divisão exige chaves numéricas. Escolha outra função ou outro conjunto de chaves.";
        return;
      }
      const idx = keys.map((k) => hashVal(k, fn) % m);
      const cnt = Array(m).fill(0);
      idx.forEach((p) => { cnt[p]++; });
      let max = 0, occ = 0;
      cnt.forEach((c) => { if (c > max) max = c; if (c) occ++; });
      if (el.__hd.sel >= m) el.__hd.sel = -1;

      cnt.forEach((c, i) => {
        const b = mkEl("button", "hd-bc");
        b.type = "button";
        b.setAttribute("aria-pressed", String(el.__hd.sel === i));
        b.setAttribute("aria-label", `Posição ${i}: ${c} chave(s). Clique para ver quais.`);
        const bi = mkEl("i");
        bi.style.height = (max ? (c / max) * 78 : 0) + "%";
        b.append(mkEl("b", "", c), bi, mkEl("small", "", i));
        b.addEventListener("click", () => {
          el.__hd.sel = el.__hd.sel === i ? -1 : i;
          draw();
        });
        bar.append(b);
      });

      keys.forEach((k, j) => {
        const c = mkEl("span", "hl-chip passivo" + (idx[j] === el.__hd.sel ? " sel" : ""), k);
        c.append(mkEl("small", "", `→ ${idx[j]}`));
        c.title = `Chave ${k} → posição ${idx[j]}`;
        ch.append(c);
      });

      if (el.__hd.sel < 0) {
        det.textContent = "Clique em uma barra para ver quais chaves caíram naquela posição.";
      } else {
        const l = keys.filter((_, j) => idx[j] === el.__hd.sel);
        det.textContent = `Posição ${el.__hd.sel}: ` + (l.length ? `${l.join(", ")} (${l.length} chave${l.length > 1 ? "s" : ""}).` : "nenhuma chave caiu aqui.");
      }
      q("stats").innerHTML =
        `<span>chaves: <b>${keys.length}</b></span>` +
        `<span>posições usadas: <b>${occ} de ${m}</b></span>` +
        `<span>maior grupo: <b>${max}</b></span>` +
        `<span>colisões: <b>${keys.length - occ}</b></span>`;
      cm.textContent = max >= keys.length / 2 && keys.length > 2
        ? "Quase todas as chaves caíram nas mesmas posições: distribuição muito ruim."
        : max <= Math.ceil(keys.length / m) + 1
          ? "Distribuição bem equilibrada."
          : "Distribuição razoável, com alguns agrupamentos.";
    }

    ["dados", "fn", "m"].forEach((k) => q(k).addEventListener("change", () => { el.__hd.sel = -1; draw(); }));
    q("custom").addEventListener("input", () => { el.__hd.sel = -1; draw(); });
    draw();
  }

  /* ---- Figuras interativas 1 a 4 e calculadora de apoio ---- */
  function renderHashWidget(kind, defaultTitle, source) {
    const raw = String(source || "").trim();
    const data = raw ? parseJson(raw) : {};
    if (raw && (!data || typeof data !== "object")) return blockError(`O bloco "${kind}" tem um erro de formato.`);
    const title = String(data.title || defaultTitle);
    return `<section class="hash-lab hash-widget" data-kind="${kind}" aria-label="${escapeHtml(title)}"><p class="stepper-title">${escapeHtml(title)}</p><div class="hw-body"></div></section>`;
  }

  function initFigFuncao(el) {
    if (el.__hw) return;
    el.__hw = true;
    const body = el.querySelector(".hw-body");
    const st = { placed: [] };
    body.innerHTML =
      '<div class="hl-ctrl">' +
        '<label>Chave<input type="text" class="f-k" value="ana" maxlength="12" autocomplete="off"></label>' +
        '<label>Método<select class="f-met"><option value="poli">Polinomial (texto)</option><option value="div">Divisão (número)</option><option value="mul">Multiplicação (número)</option></select></label>' +
        '<label>Tamanho m<select class="f-m"><option>7</option><option>11</option><option>13</option></select></label>' +
        '<button class="hl-pri f-add" type="button">Adicionar ao vetor</button>' +
        '<button class="f-clr" type="button">Limpar vetor</button>' +
      "</div>" +
      '<div class="hl-sugest"><span class="hl-rot">Exemplos (clique para testar):</span><span class="hl-chips f-ex"></span></div>' +
      '<div class="hl-fluxo"><div class="hl-bloco f-chave"></div><span class="hl-seta-g" aria-hidden="true">→</span><div class="hl-bloco f-fn"></div><span class="hl-seta-g" aria-hidden="true">→</span><div class="hl-bloco hl-vetbox"><small>vetor da tabela</small><div class="hl-vis f-vet"></div></div></div>' +
      '<p class="hl-msg f-msg" role="status" aria-live="polite">Digite uma chave, escolha o método e veja a posição destacada. Use "Adicionar ao vetor" para guardar várias chaves e perceber colisões.</p>';
    const q = (c) => body.querySelector(c);
    const kIn = q(".f-k"), met = q(".f-met"), mSel = q(".f-m"), msg = q(".f-msg");
    const M = () => Number(mSel.value) || 7;

    function calc(k) {
      const m = M();
      if (met.value === "poli") {
        const lin = [];
        let acc = 0;
        k.split("").forEach((c) => {
          const code = c.charCodeAt(0);
          const nx = (acc * 31 + code) % 2147483647;
          lin.push(`${c} (${code}):  ${acc} × 31 + ${code} = ${nx}`);
          acc = nx;
        });
        const idx = acc % m;
        lin.push(`valor = ${acc};  ${acc} mod ${m} = ${idx}`);
        return { ok: true, idx, lin };
      }
      if (!hashIsNum(k)) return { ok: false, erro: "Este método exige um número inteiro, por exemplo 25." };
      const n = Number(k);
      if (met.value === "div") return { ok: true, idx: n % m, lin: [`${n} mod ${m} = ${n % m}`] };
      const A = 0.6180339887;
      const kA = n * A;
      const fr = kA - Math.floor(kA);
      const idx = Math.floor(m * fr);
      return { ok: true, idx, lin: [`k·A = ${n} × 0,6180339887 = ${hashFmt(kA, 4)}`, `parte fracionária = ${hashFmt(fr, 4)}`, `⌊${m} × ${hashFmt(fr, 4)}⌋ = ${idx}`] };
    }
    function draw() {
      const k = kIn.value.trim();
      const r = k ? calc(k) : null;
      const ch = q(".f-chave"), fn = q(".f-fn"), vet = q(".f-vet");
      ch.textContent = "";
      ch.append(mkEl("small", "", "chave"), mkEl("strong", "", k || "—"));
      fn.textContent = "";
      fn.append(mkEl("small", "", `função de dispersão (m = ${M()})`));
      if (!k) fn.append(mkEl("p", "", "Digite uma chave."));
      else if (!r.ok) fn.append(mkEl("p", "", r.erro));
      else {
        const ol = mkEl("ol");
        r.lin.forEach((x) => ol.append(mkEl("li", "", x)));
        fn.append(ol);
      }
      vet.textContent = "";
      for (let i = 0; i < M(); i++) {
        const row = mkEl("div", "hl-lin");
        const on = r && r.ok && r.idx === i;
        const here = st.placed.filter((p) => p.idx === i);
        row.append(mkEl("span", "hl-idx", i));
        if (!here.length) row.append(mkEl("span", "hl-cel vazia" + (on ? " sonda" : ""), on ? "← aqui" : "livre"));
        else here.forEach((p) => row.append(mkEl("span", "hl-cel" + (on ? " sonda" : ""), p.k)));
        if (here.length > 1) row.append(mkEl("span", "hl-aviso-col", "colisão"));
        vet.append(row);
      }
      const l = met.value === "poli" ? ["ana", "bia", "caio", "dani", "abc", "cba"] : ["25", "47", "10", "17", "24", "31"];
      renderSugChips(q(".f-ex"), l, (x) => st.placed.some((p) => p.k === x), (x) => { kIn.value = x; draw(); });
    }
    kIn.addEventListener("input", draw);
    met.addEventListener("change", () => { st.placed = []; kIn.value = met.value === "poli" ? "ana" : "47"; msg.textContent = "Método trocado: o vetor foi limpo."; draw(); });
    mSel.addEventListener("change", () => { st.placed = []; msg.textContent = `Tamanho trocado para m = ${M()}: o vetor foi limpo.`; draw(); });
    q(".f-add").addEventListener("click", () => {
      const k = kIn.value.trim();
      const r = k ? calc(k) : null;
      if (!k || !r.ok) { msg.textContent = r ? r.erro : "Digite uma chave primeiro."; return; }
      if (st.placed.some((p) => p.k === k)) { msg.textContent = `A chave "${k}" já está no vetor.`; return; }
      const antes = st.placed.filter((p) => p.idx === r.idx).map((p) => p.k);
      st.placed.push({ k, idx: r.idx });
      msg.textContent = antes.length
        ? `Colisão! A posição ${r.idx} já guardava ${antes.join(", ")}. É para resolver isso que existem as estratégias do próximo tópico.`
        : `A posição ${r.idx} estava livre: sem colisão.`;
      draw();
    });
    q(".f-clr").addEventListener("click", () => { st.placed = []; msg.textContent = "Vetor limpo."; draw(); });
    draw();
  }

  function initFigEnc(el) {
    if (el.__hw) return;
    el.__hw = true;
    const M = 5;
    const t = Array.from({ length: M }, () => []);
    const hist = [], tm = [];
    const body = el.querySelector(".hw-body");
    body.innerHTML =
      '<div class="hl-ctrl">' +
        '<label>Chave (número)<input type="text" inputmode="numeric" class="e-k" maxlength="6" placeholder="ex.: 34" autocomplete="off"></label>' +
        '<button class="hl-pri e-ins" type="button">Inserir</button>' +
        '<button class="e-bus" type="button">Buscar</button>' +
        '<button class="e-des" type="button">Desfazer última</button>' +
        '<button class="e-lim" type="button">Limpar</button>' +
      "</div>" +
      '<div class="hl-sugest"><span class="hl-rot">Sugestões (clique para inserir):</span><span class="hl-chips e-sug"></span></div>' +
      '<p class="hl-prev e-prev">Digite uma chave para ver o cálculo k mod 5.</p>' +
      '<div class="hl-vis e-vis"></div>' +
      '<p class="hl-msg e-msg" role="status" aria-live="polite">A tabela tem m = 5 posições e usa h(k) = k mod 5. Cada posição guarda uma lista.</p>';
    const q = (c) => body.querySelector(c);
    const kIn = q(".e-k"), msg = q(".e-msg"), vis = q(".e-vis");

    function render(hl) {
      vis.textContent = "";
      t.forEach((lista, p) => {
        const row = mkEl("div", "hl-lin");
        row.append(mkEl("span", "hl-idx", p));
        if (!lista.length) row.append(mkEl("span", "hl-cel vazia" + (hl && hl.row === p ? " sonda" : ""), "vazia"));
        lista.forEach((k, j) => {
          if (j) row.append(mkEl("span", "hl-seta", "→"));
          const on = hl && hl.row === p && j <= hl.upto;
          row.append(mkEl("span", "hl-cel" + (on ? " sonda" : "") + (hl && hl.row === p && hl.ok === j ? " ok" : ""), k));
        });
        vis.append(row);
      });
      renderSugChips(q(".e-sug"), ["34", "12", "25", "15", "37", "9", "20", "44"], (k) => hist.indexOf(k) >= 0, (k) => { kIn.value = k; ins(); });
    }
    function chave() {
      const k = kIn.value.trim();
      if (!hashIsNum(k)) { msg.textContent = "Digite um número inteiro (por exemplo 34) ou clique em uma sugestão."; return null; }
      return k;
    }
    function ins() {
      const k = chave();
      if (k === null) return;
      const p = Number(k) % M;
      const lista = t[p];
      const col = lista.length > 0;
      const antes = lista.join(", ");
      tm.forEach(clearTimeout);
      if (hist.indexOf(k) >= 0) { msg.textContent = `A chave ${k} já está na tabela.`; return; }
      lista.push(k);
      hist.push(k);
      msg.textContent = `${k} mod 5 = ${p}. ` + (col ? `Colisão: a lista da posição ${p} já tinha ${antes}, então ${k} entrou no fim dela.` : `A posição ${p} estava vazia: ${k} inicia a lista.`);
      render({ row: p, upto: lista.length - 1, ok: lista.length - 1 });
      kIn.value = "";
      q(".e-prev").textContent = "Digite uma chave para ver o cálculo k mod 5.";
    }
    function bus() {
      const k = chave();
      if (k === null) return;
      const p = Number(k) % M;
      const lista = t[p];
      const fi = lista.indexOf(k);
      const n = fi >= 0 ? fi + 1 : lista.length;
      msg.textContent = `${k} mod 5 = ${p}: procurando na lista da posição ${p}…`;
      runAnim(tm, n, (j) => render({ row: p, upto: j }), () => {
        render({ row: p, upto: n - 1, ok: fi });
        msg.textContent = fi >= 0
          ? `${k} encontrada na posição ${p} após ${n} comparação(ões).`
          : lista.length ? `${k} não está na lista da posição ${p} (${n} comparações).` : `A lista da posição ${p} está vazia: não encontrada, 0 comparações.`;
      });
    }
    q(".e-ins").addEventListener("click", ins);
    q(".e-bus").addEventListener("click", bus);
    q(".e-des").addEventListener("click", () => {
      const k = hist.pop();
      tm.forEach(clearTimeout);
      if (k === undefined) { msg.textContent = "Não há nada para desfazer."; return; }
      t[Number(k) % M].splice(t[Number(k) % M].indexOf(k), 1);
      msg.textContent = `Chave ${k} removida.`;
      render();
    });
    q(".e-lim").addEventListener("click", () => { tm.forEach(clearTimeout); t.forEach((l) => { l.length = 0; }); hist.length = 0; msg.textContent = "Tabela limpa."; render(); });
    kIn.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); ins(); } });
    kIn.addEventListener("input", () => {
      const k = kIn.value.trim();
      q(".e-prev").textContent = hashIsNum(k) ? `${k} mod 5 = ${Number(k) % M}  →  posição ${Number(k) % M}` : "Digite uma chave para ver o cálculo k mod 5.";
    });
    render();
  }

  function initFigSond(el) {
    if (el.__hw) return;
    el.__hw = true;
    const M = 7, R = {};
    const t = Array(M).fill(null);
    let keys = [];
    const tm = [];
    const body = el.querySelector(".hw-body");
    body.innerHTML =
      '<div class="hl-ctrl">' +
        '<label>Estratégia<select class="o-est"><option value="lin">Sondagem linear</option><option value="qua">Sondagem quadrática</option><option value="dup">Hash duplo</option></select></label>' +
        '<label>Chave (número)<input type="text" inputmode="numeric" class="o-k" maxlength="6" placeholder="ex.: 17" autocomplete="off"></label>' +
        '<button class="hl-pri o-ins" type="button">Inserir</button>' +
        '<button class="o-bus" type="button">Buscar</button>' +
        '<button class="o-rem" type="button">Remover</button>' +
        '<button class="o-lim" type="button">Limpar</button>' +
      "</div>" +
      '<div class="hl-sugest"><span class="hl-rot">Sugestões (clique para inserir):</span><span class="hl-chips o-sug"></span></div>' +
      '<p class="hl-prev o-prev"></p>' +
      '<div class="hl-hlin o-vis"></div>' +
      '<ol class="hl-passos-sond o-pas"></ol>' +
      '<p class="hl-msg o-msg" role="status" aria-live="polite">m = 7 posições. Insira 10, 17, 24 e 31 e compare como cada estratégia procura a próxima posição livre.</p>';
    const q = (c) => body.querySelector(c);
    const kIn = q(".o-k"), est = q(".o-est"), msg = q(".o-msg");

    function pos(k, i) {
      const n = Number(k), e = est.value;
      if (e === "lin") return (n % M + i) % M;
      if (e === "qua") return (n % M + i + i * i) % M;
      return (n % M + i * (1 + (n % (M - 1)))) % M;
    }
    function desc(c) { return c === null ? "livre" : c === R ? "marcada como removida" : `ocupada por ${c}`; }
    function busca(k) {
      const passos = [];
      for (let i = 0; i < M; i++) {
        const p = pos(k, i), c = t[p];
        passos.push({ p, txt: `tentativa ${i}: posição ${p} — ${desc(c)}` });
        if (c !== null && c !== R && c === k) return { passos, achou: true, alvo: p };
        if (c === null) break;
      }
      return { passos, achou: false, alvo: -1 };
    }
    function livre(k) {
      const passos = [];
      for (let i = 0; i < M; i++) {
        const p = pos(k, i), c = t[p];
        passos.push({ p, txt: `tentativa ${i}: posição ${p} — ${desc(c)}` });
        if (c === null || c === R) return { passos, alvo: p };
      }
      return { passos, alvo: -1 };
    }
    function render(passos, upto, ok) {
      const vis = q(".o-vis"), pas = q(".o-pas");
      const vistos = passos ? passos.slice(0, upto + 1).map((s) => s.p) : [];
      vis.textContent = "";
      pas.textContent = "";
      t.forEach((c, p) => {
        const h = mkEl("div", "hl-hc");
        h.append(mkEl("span", "hl-cel" + (c === null ? " vazia" : c === R ? " rem" : "") + (vistos.indexOf(p) >= 0 ? " sonda" : "") + (ok === p ? " ok" : ""), c === null ? "livre" : c === R ? "removida" : c));
        h.append(mkEl("span", "hl-idx", p));
        vis.append(h);
      });
      if (passos) passos.slice(0, upto + 1).forEach((s, j) => pas.append(mkEl("li", j === upto ? "on" : "", s.txt)));
      renderSugChips(q(".o-sug"), ["10", "17", "24", "31", "38", "45", "3", "8"], (k) => keys.indexOf(k) >= 0, (k) => { kIn.value = k; ins(); });
    }
    function chave() {
      const k = kIn.value.trim();
      if (!hashIsNum(k)) { msg.textContent = "Digite um número inteiro (por exemplo 17) ou clique em uma sugestão."; return null; }
      return k;
    }
    function prev() {
      const k = kIn.value.trim();
      if (!hashIsNum(k)) { q(".o-prev").textContent = "Digite uma chave para ver a sequência de posições."; return; }
      const n = Number(k), e = est.value;
      const seq = Array.from({ length: M }, (_, i) => pos(k, i));
      const h2 = 1 + (n % (M - 1));
      q(".o-prev").textContent = `${k} mod 7 = ${n % M}` + (e === "dup" ? ` · h₂ = 1 + (${k} mod 6) = ${h2}` : "") + `  →  sequência de tentativas: ${seq.join(", ")}` + (e === "qua" ? " (pode repetir posições)" : "");
    }
    function ins() {
      const k = chave();
      if (k === null) return;
      tm.forEach(clearTimeout);
      const b = busca(k);
      if (b.achou) { msg.textContent = `A chave ${k} já está na tabela (posição ${b.alvo}).`; render(); return; }
      const l = livre(k);
      msg.textContent = `Inserindo ${k}: a posição inicial é ${l.passos[0].p}…`;
      runAnim(tm, l.passos.length, (j) => render(l.passos, j), () => {
        if (l.alvo >= 0) {
          t[l.alvo] = k;
          keys.push(k);
          render(l.passos, l.passos.length - 1, l.alvo);
          msg.textContent = `${k} ficou na posição ${l.alvo}` + (l.passos.length > 1 ? ` depois de ${l.passos.length - 1} tentativa(s) em posições ocupadas.` : ", sem colisão.");
        } else {
          render(l.passos, l.passos.length - 1);
          msg.textContent = `Sem posição livre: a sequência de sondagem não encontrou espaço para ${k}. Tente outra estratégia ou limpe a tabela.`;
        }
      });
      kIn.value = "";
      prev();
    }
    function bus(rem) {
      const k = chave();
      if (k === null) return;
      tm.forEach(clearTimeout);
      const b = busca(k);
      msg.textContent = (rem ? "Removendo " : "Buscando ") + `${k}…`;
      runAnim(tm, b.passos.length, (j) => render(b.passos, j), () => {
        if (b.achou) {
          if (rem) {
            t[b.alvo] = R;
            keys.splice(keys.indexOf(k), 1);
            render(b.passos, b.passos.length - 1);
            msg.textContent = `${k} removida. A posição ${b.alvo} ficou marcada como removida, para a sequência de sondagem não ser interrompida.`;
          } else {
            render(b.passos, b.passos.length - 1, b.alvo);
            msg.textContent = `${k} encontrada na posição ${b.alvo} após ${b.passos.length} verificação(ões).`;
          }
        } else {
          render(b.passos, b.passos.length - 1);
          msg.textContent = `${k} não está na tabela. A busca parou em uma posição livre após ${b.passos.length} verificação(ões).`;
        }
      });
    }
    q(".o-ins").addEventListener("click", ins);
    q(".o-bus").addEventListener("click", () => bus(false));
    q(".o-rem").addEventListener("click", () => bus(true));
    q(".o-lim").addEventListener("click", () => { tm.forEach(clearTimeout); t.fill(null); keys = []; msg.textContent = "Tabela limpa."; render(); });
    est.addEventListener("change", () => {
      tm.forEach(clearTimeout);
      const old = keys.slice();
      keys = [];
      t.fill(null);
      old.forEach((k) => { const l = livre(k); if (l.alvo >= 0) { t[l.alvo] = k; keys.push(k); } });
      msg.textContent = "Estratégia trocada; as chaves foram reinseridas na nova ordem de sondagem.";
      render(); prev();
    });
    kIn.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); ins(); } });
    kIn.addEventListener("input", prev);
    render(); prev();
  }

  function initFigCurva(el) {
    if (el.__hw) return;
    el.__hw = true;
    const X = (a) => 70 + 530 * a;
    const Y = (p) => 300 - 14 * Math.min(p, 20);
    const pts = [];
    for (let i = 0; i <= 95; i++) pts.push(`${X(i / 100).toFixed(1)},${Y(1 / (1 - i / 100)).toFixed(1)}`);
    let svg = '<svg viewBox="0 0 640 360" class="hl-cv" role="img" aria-label="Gráfico das sondagens esperadas em função do fator de carga">' +
      `<rect class="cv-zona" x="${X(0.5)}" y="20" width="${X(0.7) - X(0.5)}" height="280"/><text x="${(X(0.5) + X(0.7)) / 2}" y="36" text-anchor="middle">α ≈ 0,5 a 0,7</text>`;
    [0, 5, 10, 15, 20].forEach((p) => { svg += `<line class="cv-gr" x1="70" y1="${Y(p)}" x2="600" y2="${Y(p)}"/><text x="60" y="${Y(p) + 4}" text-anchor="end">${p}</text>`; });
    [0, 0.25, 0.5, 0.75, 1].forEach((a) => { svg += `<text x="${X(a)}" y="320" text-anchor="middle">${hashFmt(a, 2)}</text>`; });
    svg += `<path class="cv-ax" d="M70,20 V300 H600"/><polyline class="cv-ln" points="${pts.join(" ")}"/><line class="cv-dash" x1="${X(0)}" y1="${Y(1)}" x2="${X(1)}" y2="${Y(2)}"/>` +
      '<line class="cv-v" x1="0" y1="20" x2="0" y2="300"/><circle class="cv-p1" r="7"/><circle class="cv-p2" r="6"/>' +
      '<line class="cv-ln" x1="90" y1="50" x2="120" y2="50"/><text x="128" y="54">endereçamento aberto: 1/(1−α)</text>' +
      '<line class="cv-dash" x1="90" y1="72" x2="120" y2="72"/><text x="128" y="76">encadeamento: 1+α</text>' +
      '<text x="335" y="345" text-anchor="middle">fator de carga α</text><text transform="translate(20,160) rotate(-90)" text-anchor="middle">sondagens esperadas</text></svg>';

    const body = el.querySelector(".hw-body");
    body.innerHTML =
      '<div class="hl-ctrl"><label class="hl-rng">Fator de carga α = <b class="c-val">0,50</b><input type="range" class="c-rng" min="0" max="0.99" step="0.01" value="0.5" aria-label="Fator de carga alfa"></label></div>' +
      '<div class="hl-sugest"><span class="hl-rot">Valores de referência:</span><span class="hl-chips c-ref"></span></div>' +
      svg +
      '<div class="hl-stats c-out"></div>' +
      '<p class="hl-msg c-st" role="status" aria-live="polite"></p>';
    const q = (c) => body.querySelector(c);
    const rng = q(".c-rng");
    function up() {
      const a = Number(rng.value);
      const ab = 1 / (1 - a);
      const ok = a === 0 ? 1 : (1 / a) * Math.log(1 / (1 - a));
      const enc = 1 + a;
      q(".c-val").textContent = hashFmt(a, 2);
      const v = q(".cv-v");
      v.setAttribute("x1", X(a));
      v.setAttribute("x2", X(a));
      q(".cv-p1").setAttribute("cx", X(a));
      q(".cv-p1").setAttribute("cy", Y(ab));
      q(".cv-p2").setAttribute("cx", X(a));
      q(".cv-p2").setAttribute("cy", Y(enc));
      q(".c-out").innerHTML =
        `<span>α = <b>${hashFmt(a, 2)}</b></span>` +
        `<span>aberto, sem sucesso: <b>${hashFmt(ab, 1)}</b> sondagens</span>` +
        `<span>aberto, com sucesso: <b>${hashFmt(ok, 1)}</b></span>` +
        `<span>encadeamento: <b>${hashFmt(enc, 2)}</b> acessos</span>`;
      let st = a < 0.5
        ? "Tabela folgada: poucas colisões e buscas rápidas."
        : a <= 0.7
          ? "Faixa recomendada (0,5 a 0,7): bom equilíbrio entre memória e velocidade."
          : a <= 0.9
            ? "Atenção: as sondagens crescem rápido. Considere redimensionar a tabela."
            : "Crítico: tabela quase cheia, cada busca fica muito cara. Redimensione!";
      if (ab > 20) st += " (O ponto do endereçamento aberto saiu da escala do gráfico.)";
      q(".c-st").textContent = st;
    }
    renderSugChips(q(".c-ref"), ["0,50", "0,75", "0,90", "0,99"], () => false, (k) => { rng.value = k.replace(",", "."); up(); });
    rng.addEventListener("input", up);
    up();
  }

  function initHashApoio(el) {
    if (el.__hw) return;
    el.__hw = true;
    const body = el.querySelector(".hw-body");
    body.innerHTML =
      '<details class="hl-apoio"><summary>Abrir calculadora e fórmulas de apoio</summary>' +
      '<ul class="hl-formulas"><li><strong>Método da divisão:</strong> <code>h(k) = k mod m</code></li><li><strong>Fator de carga:</strong> <code>α = n / m</code></li><li><strong>Sondagens esperadas (busca sem sucesso, endereçamento aberto):</strong> <code>1 / (1 − α)</code></li></ul>' +
      '<div class="hl-ctrl"><label>Chave k<input type="number" class="ap-k" min="0" placeholder="ex.: 47"></label><label>Tamanho m<input type="number" class="ap-m" min="1" placeholder="ex.: 13"></label><output class="ap-r1">k mod m = —</output></div>' +
      '<div class="hl-ctrl"><label>Elementos n<input type="number" class="ap-n" min="0" placeholder="ex.: 15"></label><label>Posições m<input type="number" class="ap-m2" min="1" placeholder="ex.: 20"></label><output class="ap-r2">α = —</output></div>' +
      '<div class="hl-ctrl"><label>Fator α (0 a 0,99)<input type="number" class="ap-a" min="0" max="0.99" step="0.01" placeholder="ex.: 0.75"></label><output class="ap-r3">1 / (1 − α) = —</output></div>' +
      "</details>";
    const q = (c) => body.querySelector(c);
    const num = (c) => { const v = q(c).value; return v === "" ? NaN : Number(v); };
    const r1 = () => { const k = num(".ap-k"), m = num(".ap-m"); q(".ap-r1").textContent = isNaN(k) || isNaN(m) || m < 1 ? "k mod m = —" : `${k} mod ${m} = ${k % m}`; };
    const r2 = () => { const n = num(".ap-n"), m = num(".ap-m2"); q(".ap-r2").textContent = isNaN(n) || isNaN(m) || m < 1 ? "α = —" : `α = ${n} / ${m} = ${hashFmt(n / m, 2)}`; };
    const r3 = () => { const a = num(".ap-a"); q(".ap-r3").textContent = isNaN(a) || a < 0 || a >= 1 ? "1 / (1 − α) = —" : `1 / (1 − ${hashFmt(a, 2)}) = ${hashFmt(1 / (1 - a), 2)}`; };
    [".ap-k", ".ap-m"].forEach((c) => q(c).addEventListener("input", r1));
    [".ap-n", ".ap-m2"].forEach((c) => q(c).addEventListener("input", r2));
    q(".ap-a").addEventListener("input", r3);
  }

  function renderHashFigFuncao(source) { return renderHashWidget("hash-fig-funcao", "Visualizador interativo — Função de dispersão", source); }
  function renderHashFigEnc(source) { return renderHashWidget("hash-fig-enc", "Simulador interativo — Encadeamento separado", source); }
  function renderHashFigSond(source) { return renderHashWidget("hash-fig-sond", "Simulador interativo — Sondagem (endereçamento aberto)", source); }
  function renderHashFigCurva(source) { return renderHashWidget("hash-fig-curva", "Gráfico interativo — Fator de carga α", source); }
  function renderHashApoio(source) { return renderHashWidget("hash-apoio", "Apoio para cálculos", source); }

  function renderAvaliacao(source) {
    const data = parseJson(source);
    if (!data || !Array.isArray(data.questions) || data.questions.length < 1) {
      return blockError("Este bloco de avaliação precisa de uma lista de questões válida.");
    }
    for (const q of data.questions) {
      if (!q || typeof q.question !== "string" || !Array.isArray(q.options) || q.options.length < 2 || !Number.isInteger(q.correct) || q.correct < 0 || q.correct >= q.options.length) {
        return blockError("Uma das questões da avaliação tem formato inválido.");
      }
    }
    const uid = ++blockUid;
    const total = data.questions.length;
    const title = String(data.title || "Responda e verifique");
    const requirePerfect = data.requirePerfect === true;
    const qsHtml = data.questions.map((q, idx) => {
      const name = `av-${uid}-${idx}`;
      const opts = q.options.map((opt, oi) =>
        `<label><input type="radio" name="${name}" value="${oi}"><span>${escapeHtml(String(opt))}</span></label>`
      ).join("");
      const attrs = [
        `data-n="${idx + 1}"`,
        `data-r="${q.correct}"`,
        q.topic ? `data-t="${escapeHtml(String(q.topic))}"` : "",
        q.section ? `data-s="${escapeHtml(String(q.section))}"` : "",
        q.page ? `data-p="${escapeHtml(String(q.page))}"` : ""
      ].filter(Boolean).join(" ");
      return `<div class="av-q" ${attrs}><p class="av-enunciado"><strong>${idx + 1}.</strong> ${escapeHtml(q.question)}</p><div class="av-opcoes">${opts}</div><p class="av-fb" hidden></p></div>`;
    }).join("");

    return `<section class="avaliacao" data-kind="avaliacao" data-total="${total}"${requirePerfect ? ' data-require-perfect="true"' : ""} aria-label="${escapeHtml(title)}">` +
      `<p class="stepper-title">${escapeHtml(title)}</p>` +
      `<div class="av-progresso"><div class="av-prog" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="0" aria-label="Questões corretas"><i data-av="barra"></i></div><span class="av-placar" data-av="placar">0 de ${total} corretas</span></div>` +
      qsHtml +
      `<div class="av-acoes"><button type="button" class="av-btn" data-av="check">Verificar respostas</button></div>` +
      `<p class="av-res" data-av="res" role="status" aria-live="polite"></p>` +
      (requirePerfect ? `<p class="av-gate" data-av="gate">Acerte as ${total} questões para liberar a conclusão do tópico.</p>` : "") +
      "</section>";
  }

  function buildTopicPageUrl(pageId) {
    if (typeof window === "undefined") return "";
    const params = new URLSearchParams(window.location.search);
    const trilha = params.get("trilha") || "aeds-ii";
    const id = params.get("id") || "hash";
    const next = new URLSearchParams({ trilha, id, pagina: pageId });
    return new URL(`topico.html?${next.toString()}`, window.location.href).href;
  }

  function updateAvaliacaoGate(el, done) {
    if (el.dataset.requirePerfect !== "true" || typeof document === "undefined") return;
    const finishBtn = document.querySelector("#topic-navigation .page-button.finish");
    if (finishBtn && finishBtn.dataset.topicFinished !== "true") {
      finishBtn.disabled = !done;
    }
    const gate = el.querySelector('[data-av="gate"]');
    if (gate) {
      gate.textContent = done
        ? "Exercícios concluídos! O botão Finalizar tópico abaixo já está liberado."
        : `Acerte as ${el.dataset.total} questões para liberar a conclusão do tópico.`;
      gate.classList.toggle("ok", done);
    }
  }

  function checkAvaliacao(el) {
    const qs = Array.from(el.querySelectorAll(".av-q"));
    const res = el.querySelector('[data-av="res"]');
    const btn = el.querySelector('[data-av="check"]');
    const vazias = qs.filter((q) => q.dataset.ok !== "1" && !q.querySelector('input[type="radio"]:checked'));
    if (vazias.length) {
      res.textContent = "Responda todas as questões antes de verificar. Sem resposta: " + vazias.map((q) => q.dataset.n).join(", ") + ".";
      if (vazias[0].scrollIntoView) vazias[0].scrollIntoView({ block: "center" });
      return;
    }
    let primeira = null;
    for (const q of qs) {
      if (q.dataset.ok === "1") continue;
      const sel = q.querySelector('input[type="radio"]:checked');
      const fb = q.querySelector(".av-fb");
      fb.hidden = false;
      if (sel && sel.value === q.dataset.r) {
        q.dataset.ok = "1";
        q.classList.add("certa");
        q.classList.remove("errada");
        fb.className = "av-fb ok";
        fb.textContent = "Correto.";
        q.querySelectorAll('input[type="radio"]').forEach((i) => { i.disabled = true; });
      } else {
        q.classList.add("errada");
        fb.className = "av-fb erro";
        fb.textContent = "Incorreto.";
        if (q.dataset.t) {
          fb.append(" Dica: este assunto está no tópico ");
          if (q.dataset.p) {
            const a = document.createElement("a");
            a.href = buildTopicPageUrl(q.dataset.p);
            a.target = "_blank";
            a.rel = "noopener";
            a.textContent = q.dataset.s ? `${q.dataset.t} · ${q.dataset.s} ↗` : `${q.dataset.t} ↗`;
            fb.append(a);
          } else {
            fb.append(q.dataset.s ? `${q.dataset.t} · ${q.dataset.s}` : q.dataset.t);
          }
          fb.append(". Releia e tente de novo.");
        }
        if (!primeira) primeira = q;
      }
    }
    const certas = qs.filter((q) => q.dataset.ok === "1").length;
    el.querySelector('[data-av="barra"]').style.width = `${(certas / qs.length) * 100}%`;
    el.querySelector('[data-av="placar"]').textContent = `${certas} de ${qs.length} corretas`;
    el.querySelector(".av-prog").setAttribute("aria-valuenow", String(certas));
    if (certas === qs.length) {
      res.textContent = `Parabéns! Você acertou as ${qs.length} questões.`;
      btn.disabled = true;
      updateAvaliacaoGate(el, true);
    } else {
      res.textContent = `Você acertou ${certas} de ${qs.length}. Siga as dicas nas questões erradas e tente de novo.`;
      if (primeira && primeira.scrollIntoView) primeira.scrollIntoView({ block: "center" });
    }
  }

  function hydrateHashBlocks(root) {
    root.querySelectorAll(".hash-sim").forEach(initHashSim);
    root.querySelectorAll(".hash-dist").forEach(initHashDist);
    root.querySelectorAll('[data-kind="hash-fig-funcao"]').forEach(initFigFuncao);
    root.querySelectorAll('[data-kind="hash-fig-enc"]').forEach(initFigEnc);
    root.querySelectorAll('[data-kind="hash-fig-sond"]').forEach(initFigSond);
    root.querySelectorAll('[data-kind="hash-fig-curva"]').forEach(initFigCurva);
    root.querySelectorAll('[data-kind="hash-apoio"]').forEach(initHashApoio);
    root.querySelectorAll('.avaliacao[data-require-perfect="true"]').forEach((el) => updateAvaliacaoGate(el, false));
  }

  const BLOCK_RENDERERS = {
    video: renderVideo, slides: renderSlides, demo: renderDemo, carrossel: renderCarrossel,
    exercicio: renderExercise, codigo: renderCodigo, roteamento: renderRoteamento, patricia: renderPatricia,
    "hash-simulador": renderHashSimulador, "hash-distribuicao": renderHashDistribuicao,
    "hash-fig-funcao": renderHashFigFuncao, "hash-fig-enc": renderHashFigEnc,
    "hash-fig-sond": renderHashFigSond, "hash-fig-curva": renderHashFigCurva,
    "hash-apoio": renderHashApoio, avaliacao: renderAvaliacao
  };

  // Ponte para o renderizador do site: devolve o HTML do bloco, ou null se a linguagem não é nossa.
  function renderBlock(language, source, options = {}) {
    if (typeof language !== "string") return null;
    if (BLOCK_RENDERERS[language]) return BLOCK_RENDERERS[language](source, options);
    if (FENCE_CLASSES[language]) return `<pre class="${FENCE_CLASSES[language]}"><code>${escapeHtml(source)}</code></pre>`;
    return null;
  }

  // Depois da sanitização: troca cada "slot" de vídeo por um iframe, revalidando o endereço.
  function hydrateVideoEmbeds(root) {
    for (const slot of root.querySelectorAll("[data-embed-src]")) {
      const url = slot.getAttribute("data-embed-src");
      if (!isAllowedEmbed(url)) continue;
      const frame = document.createElement("iframe");
      frame.className = "video-embed";
      frame.src = url;
      frame.title = slot.getAttribute("data-embed-title") || "Vídeo explicativo";
      frame.loading = "lazy";
      frame.setAttribute("allowfullscreen", "");
      slot.replaceWith(frame);
    }
  }

  function showStep(stepper, delta) {
    const count = Number(stepper.dataset.count);
    const panels = Array.from(stepper.querySelectorAll(".stepper-panel"));
    const next = stepIndex(panels.findIndex((panel) => !panel.hidden), delta, count);
    panels.forEach((panel, i) => { panel.hidden = i !== next; });
    stepper.querySelector(".stepper-counter").textContent = `${next + 1} / ${count}`;
    stepper.querySelector('[data-stepper="prev"]').disabled = next === 0;
    stepper.querySelector('[data-stepper="next"]').disabled = next === count - 1;
    if (stepper.dataset.kind === "codigo") {
      const line = Number(panels[next].dataset.line) || 0;
      const lines = stepper.querySelectorAll(".cline");
      lines.forEach((el, i) => el.classList.toggle("on", i + 1 === line));
      // código longo: rola só a caixa do código (não a página) para a linha atual ficar visível
      const box = stepper.querySelector(".codigo-code");
      const el = lines[line - 1];
      if (box && el && (el.offsetTop < box.scrollTop + 24 || el.offsetTop + el.offsetHeight > box.scrollTop + box.clientHeight - 24)) {
        box.scrollTop = Math.max(0, el.offsetTop - box.clientHeight / 2);
      }
    }
    return next;
  }

  function stopPlay(stepper) {
    if (stepper.__timer) { clearInterval(stepper.__timer); stepper.__timer = null; }
    const play = stepper.querySelector('[data-stepper="play"]');
    if (play) { play.textContent = "▶ Executar"; play.classList.remove("playing"); }
  }

  function togglePlay(stepper) {
    if (stepper.__timer) { stopPlay(stepper); return; }
    const count = Number(stepper.dataset.count);
    const panels = Array.from(stepper.querySelectorAll(".stepper-panel"));
    if (panels.findIndex((panel) => !panel.hidden) >= count - 1) showStep(stepper, -count);
    const play = stepper.querySelector('[data-stepper="play"]');
    play.textContent = "⏸ Pausar"; play.classList.add("playing");
    stepper.__timer = setInterval(() => {
      const at = showStep(stepper, 1);
      if (at >= count - 1) stopPlay(stepper);
    }, 1300);
  }

  // Botões e setas ← → dos slides e das demonstrações (escuta delegada, instalada uma única vez).
  function attachInteractions(root) {
    hydrateHashBlocks(root);
    if (root.__lessonInteractions) return;
    root.__lessonInteractions = true;
    root.addEventListener("click", (event) => {
      const avBtn = event.target.closest('.avaliacao button[data-av="check"]');
      if (avBtn && !avBtn.disabled) { checkAvaliacao(avBtn.closest(".avaliacao")); return; }
      const rt = event.target.closest(".roteamento [data-rt], .roteamento .rt-bit");
      if (rt) {
        if (rt.disabled) return;
        acaoRoteamento(rt.closest(".roteamento"), rt.classList.contains("rt-bit") ? "bit" : rt.dataset.rt, rt);
        return;
      }
      const button = event.target.closest("[data-stepper]");
      if (!button || button.disabled) return;
      const stepper = button.closest(".stepper");
      if (button.dataset.stepper === "play") { togglePlay(stepper); return; }
      stopPlay(stepper);
      showStep(stepper, button.dataset.stepper === "next" ? 1 : -1);
    });
    root.addEventListener("change", (event) => {
      const avRadio = event.target.closest('.avaliacao .av-q input[type="radio"]');
      if (avRadio) {
        const q = avRadio.closest(".av-q");
        if (q && q.dataset.ok !== "1") {
          q.querySelector(".av-fb").hidden = true;
          q.classList.remove("errada");
        }
      }
    });
    root.addEventListener("keydown", (event) => {
      const stepper = event.target.closest(".stepper");
      if (!stepper || event.target !== stepper) return;
      if (event.key === "ArrowRight") { event.preventDefault(); stopPlay(stepper); showStep(stepper, 1); }
      if (event.key === "ArrowLeft") { event.preventDefault(); stopPlay(stepper); showStep(stepper, -1); }
    });
  }

  function renderQuiz(source, index) {
    let quiz;
    try { quiz = JSON.parse(source); }
    catch { return '<p class="quiz-error">Este teste tem um erro de formato. Confira o bloco de teste no arquivo Markdown.</p>'; }
    if (!quiz.question || !Array.isArray(quiz.options) || quiz.options.length < 2) {
      return '<p class="quiz-error">Este teste precisa de uma pergunta e pelo menos duas alternativas.</p>';
    }
    const correctIndex = quiz.options.findIndex((option) => option.correct === true);
    if (correctIndex < 0) return '<p class="quiz-error">Marque uma alternativa como correta usando "correct": true.</p>';
    const questionId = `quiz-${index}`;
    const options = quiz.options.map((option, optionIndex) =>
      `<label for="${questionId}-option-${optionIndex}"><input id="${questionId}-option-${optionIndex}" type="radio" name="${questionId}" value="${optionIndex}"><span>${escapeHtml(option.text || "")}</span></label>`
    ).join("");
    return `<section class="knowledge-test" aria-labelledby="${questionId}-title"><h3 id="${questionId}-title">Teste de conhecimento</h3><p class="question">${escapeHtml(quiz.question)}</p><form class="quiz-form" data-correct="${correctIndex}" data-correct-feedback="${escapeHtml(quiz.correctFeedback || "Correto!")}" data-incorrect-feedback="${escapeHtml(quiz.incorrectFeedback || "Ainda não. Revise o conteúdo e tente novamente.")}"><fieldset><legend class="sr-only">Selecione uma resposta</legend>${options}</fieldset><button type="submit">Conferir resposta</button><p class="quiz-feedback" role="status" aria-live="polite"></p></form></section>`;
  }

  function renderMarkdown(markdown) {
    const lines = markdown.replace(/\r/g, "").split("\n");
    const html = [];
    let paragraph = [];
    let listType = "";
    let codeLines = [];
    let inCode = false;
    let codeLanguage = "";
    let quizIndex = 0;

    const flushParagraph = () => {
      if (paragraph.length) html.push(`<p>${renderInline(paragraph.join(" "))}</p>`);
      paragraph = [];
    };
    const closeList = () => {
      if (listType) html.push(`</${listType}>`);
      listType = "";
    };
    const renderCode = () => codeLanguage === "quiz"
      ? renderQuiz(codeLines.join("\n"), quizIndex++)
      : BLOCK_RENDERERS[codeLanguage]
      ? BLOCK_RENDERERS[codeLanguage](codeLines.join("\n"))
      : `<pre${FENCE_CLASSES[codeLanguage] ? ` class="${FENCE_CLASSES[codeLanguage]}"` : ""}><code>${escapeHtml(codeLines.join("\n"))}</code></pre>`;

    for (let index = 0; index < lines.length; index++) {
      const line = lines[index];
      if (line.trim().startsWith("```")) {
        flushParagraph(); closeList();
        if (inCode) {
          html.push(renderCode());
          codeLines = [];
          codeLanguage = "";
        } else {
          codeLanguage = line.trim().slice(3).trim().split(/\s+/)[0].toLowerCase();
        }
        inCode = !inCode;
        continue;
      }
      if (inCode) { codeLines.push(line); continue; }
      if (line.includes("|") && index + 1 < lines.length && TABLE_SEPARATOR.test(lines[index + 1])
          && parseRow(line).length === parseRow(lines[index + 1]).length) {
        flushParagraph(); closeList();
        const rows = [parseRow(line)];
        index += 2;
        while (index < lines.length && lines[index].trim() && lines[index].includes("|")) rows.push(parseRow(lines[index++]));
        index--;
        html.push(renderTable(rows));
        continue;
      }
      const heading = line.match(/^(#{1,3})\s+(.+)$/);
      const listItem = line.match(/^\s*([-*]|\d+\.)\s+(.+)$/);
      const quote = line.match(/^>\s?(.*)$/);
      if (/^\s*---+\s*$/.test(line)) { flushParagraph(); closeList(); html.push("<hr>"); continue; }
      if (!line.trim()) { flushParagraph(); closeList(); continue; }
      if (heading) {
        flushParagraph(); closeList();
        const level = heading[1].length;
        html.push(`<h${level}>${renderInline(heading[2])}</h${level}>`);
      } else if (listItem) {
        flushParagraph();
        const nextType = /^\d/.test(listItem[1]) ? "ol" : "ul";
        if (listType !== nextType) { closeList(); html.push(`<${nextType}>`); listType = nextType; }
        html.push(`<li>${renderInline(listItem[2])}</li>`);
      } else if (quote) {
        flushParagraph(); closeList();
        html.push(`<blockquote>${renderInline(quote[1])}</blockquote>`);
      } else {
        closeList(); paragraph.push(line.trim());
      }
    }
    flushParagraph(); closeList();
    if (inCode) html.push(renderCode());
    return html.join("\n");
  }

  return { escapeHtml, renderInline, renderMarkdown, stepIndex, renderBlock, isAllowedEmbed, hydrateVideoEmbeds, attachInteractions, highlightC };
});
