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

  // Simuladores disponíveis na plataforma
const SIMULATORS = {
  abb: {
    path: "simuladores-arvores/abb/simulador-abb.html",
    title: "Simulador de Árvore Binária de Busca"
  },

  rubronegra: {
  path: "simuladores-arvores/arvore-vermelho-preto/simulador-rubro-negra.html",
  title: "Simulador de Árvore Rubro-Negra"
  },

  heap: {
    path: "simuladores-arvores/heap/simulador-heap.html",
    title: "Simulador de Heap Binário"
  },

  avl: {
    path: "simuladores-arvores/avl/simulador-avl.html",
    title: "Simulador de Árvore AVL"
  },

  trie: {
  path: "simuladores-arvores/trie/simulador-trie.html",
  title: "Simulador de Árvore Trie"
  },

  radix: {
  path: "simuladores-arvores/radix/simulador-radix.html",
  title: "Simulador de Árvore Radix"
  },

  patricia: {
  path: "simuladores-arvores/patricia/simulador-patricia.html",
  title: "Simulador de Árvore Patricia"
  },

  segment: {
  path: "simuladores-arvores/segment/simulador-segment.html",
  title: "Simulador de Segment Tree"
  },

  "quadtree-octree": {
    path: "simuladores-arvores/quadtree-octree/simulador-quadtree-octree.html",
    title: "Simulador de QuadTree e Octree"
  },

  "arvore-b": {
    path: "simuladores-arvores/arvores-b/simulador-arvore-b.html",
    title: "Simulador de Arvore B"
  },

   "arvore-b-plus": {
    path: "simuladores-arvores/arvores-b/simulador-arvore-b-plus.html",
    title: "Simulador de Arvore B+"
  },

   "arvore-b-estrela": {
    path: "simuladores-arvores/arvores-b/simulador-arvore-b-estrela.html",
    title: "Simulador de Arvore B*"
  },

"tads-estruturas": {
  path: "simuladores-tads/simulador-estruturas.html",
  title: "Simulador de Pilha, Fila, Lista e Conjunto"
},

"tads-complexidade": {
  path: "simuladores-tads/simulador-custos.html",
  title: "Simulador de Implementação e Complexidade"
},

"complexidade-fundamentos": {
  path: "simuladores-complexidade/simulador-fundamentos.html",
  title: "Simulador de Fundamentos de Complexidade"
},

"complexidade-tempo-espaco": {
  path: "simuladores-complexidade/simulador-tempo-espaco.html",
  title: "Simulador de Tempo e Espaço"
},

"complexidade-assintotica": {
  path: "simuladores-complexidade/simulador-assintotica.html",
  title: "Simulador de Análise Assintótica"
},

"complexidade-hierarquia": {
  path: "simuladores-complexidade/simulador-hierarquia.html",
  title: "Simulador de Hierarquia de Funções"
},

  fatorial: {
  path: "simuladores-recursividade/simulador-fatorial.html",
  title: "Simulador de chamadas recursivas"
  },

  "recursao-aninhada": {
  path: "simuladores-recursividade/simulador-recursao-aninhada.html",
  title: "Simulador de Recursão Aninhada"
  },

  "recursao-cauda": {
  path: "simuladores-recursividade/simulador-recursao-cauda.html",
  title: "Simulador de Recursão de Cauda"
  },

  fibonacci: {
  path: "simuladores-recursividade/simulador-fibonacci.html",
  title: "Simulador de Recursão Excessiva"
  },

  "recursao-indireta": {
  path: "simuladores-recursividade/simulador-recursao-indireta.html",
  title: "Simulador de Recursão Indireta"
  },

  backtracking: {
  path: "simuladores-recursividade/simulador-backtracking.html",
  title: "Simulador de Backtracking"
  },
};

// Cria o espaço onde o simulador será carregado
function renderSimulator(source, options = {}) {
  const type = String(source || "").trim().toLowerCase();

  const simulator = SIMULATORS[type];

  if (!simulator) {
    return blockError("Este simulador não está cadastrado na plataforma.");
  }

  if (!options.sourceUrl) {
    return blockError("Não foi possível localizar a página do simulador.");
  }

  const siteRoot = new URL("./", window.location.href);
const src = new URL(simulator.path, siteRoot).href;
  return `
    <div class="simulator-frame">
      <div
        class="simulator-embed-slot"
        data-simulator-src="${escapeHtml(src)}"
        data-simulator-title="${escapeHtml(simulator.title)}">
      </div>
    </div>
  `;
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

  // ---- Aula narrada v2: fórmulas seguras, escolhas, ordenar, associar, simulador, flashcards ----
  const FASES = { gancho: "Gancho", previo: "Conhecimentos prévios", conceito: "Conceito", exemplo: "Exemplo", pratica: "Prática", sintese: "Síntese", ponte: "Próxima aula" };
  const FORMULA_FUNCTIONS = {
    ceil: Math.ceil, floor: Math.floor, round: Math.round, abs: Math.abs, sqrt: Math.sqrt,
    log2: Math.log2, log10: Math.log10, ln: Math.log, min: Math.min, max: Math.max, pow: Math.pow
  };

  // Avalia uma fórmula aritmética (+ - * / ^, parênteses e as funções acima) sem usar eval.
  function evalFormula(source, vars = {}) {
    const tokens = String(source).match(/\d+(?:\.\d+)?|[A-Za-z_]\w*|[-+*/^(),]|\S/g) || [];
    let pos = 0;
    const has = (object, key) => Object.prototype.hasOwnProperty.call(object, key);
    const peek = () => tokens[pos];
    const take = () => tokens[pos++];
    const fail = () => { throw new Error("Fórmula inválida"); };
    function expr() {
      let value = term();
      while (peek() === "+" || peek() === "-") {
        const op = take();
        const right = term();
        value = op === "+" ? value + right : value - right;
      }
      return value;
    }
    function term() {
      let value = power();
      while (peek() === "*" || peek() === "/") {
        const op = take();
        const right = power();
        value = op === "*" ? value * right : value / right;
      }
      return value;
    }
    function power() {
      const base = unary();
      if (peek() === "^") { take(); return Math.pow(base, power()); }
      return base;
    }
    function unary() {
      if (peek() === "-") { take(); return -unary(); }
      if (peek() === "+") { take(); return unary(); }
      return atom();
    }
    function atom() {
      const token = take();
      if (token === undefined) fail();
      if (/^\d/.test(token)) return Number(token);
      if (token === "(") {
        const value = expr();
        if (take() !== ")") fail();
        return value;
      }
      if (/^[A-Za-z_]/.test(token)) {
        if (peek() === "(") {
          if (!has(FORMULA_FUNCTIONS, token)) fail();
          take();
          const args = [];
          if (peek() !== ")") {
            args.push(expr());
            while (peek() === ",") { take(); args.push(expr()); }
          }
          if (take() !== ")") fail();
          return FORMULA_FUNCTIONS[token](...args);
        }
        if (!has(vars, token)) fail();
        return Number(vars[token]);
      }
      return fail();
    }
    const result = expr();
    if (pos < tokens.length) fail();
    return result;
  }

  function safeFormula(formula, vars) {
    try { return evalFormula(formula, vars); } catch { return NaN; }
  }

  function formatNumber(value) {
    return Number.isFinite(value) ? value.toLocaleString("pt-BR", { maximumFractionDigits: 2 }) : "—";
  }

  function clampStep(param, value) {
    const snapped = Math.round(value / param.step) * param.step;
    return Math.min(param.max, Math.max(param.min, snapped));
  }

  function renderChoice(q, explicacao) {
    const raw = Array.isArray(q.opcoes) ? q.opcoes : [];
    const options = raw.map(o => typeof o === "string" ? { texto: o } : (o || {}));
    let correct = options.findIndex(o => o.correta === true);
    if (correct < 0) correct = Number.isInteger(q.correta) ? q.correta : -1;
    const max = Number.isInteger(q.tentativas) && q.tentativas > 0 ? q.tentativas : 2;
    const buttons = options.map((o, i) => `<button type="button" class="lesson-opt" data-opt="${i}"${o.feedback ? ` data-feedback="${escapeHtml(o.feedback)}"` : ""}>${renderInline(String(o.texto || ""))}</button>`).join("");
    const explain = explicacao || q.explicacao;
    return `<div class="lesson-choice" data-correct="${correct}" data-max="${max}" data-tries="0"${explain ? ` data-explain="${escapeHtml(explain)}"` : ""}>`
      + (q.pergunta ? `<strong class="lesson-q">${renderInline(String(q.pergunta))}</strong>` : "")
      + `<div class="lesson-options">${buttons}</div>`
      + (q.dica ? `<p class="lesson-hint" hidden>Dica: ${renderInline(String(q.dica))}</p>` : "")
      + `<p class="lesson-feedback" role="status" aria-live="polite"></p></div>`;
  }

  function shuffledOrder(n) {
    const order = Array.from({ length: n }, (_, i) => i).reverse();
    if (n >= 3) order.push(order.shift());
    return order;
  }

  function renderOrder(v) {
    const itens = (Array.isArray(v.itens) ? v.itens : []).map(String);
    const chips = shuffledOrder(itens.length).map(i => `<button type="button" class="lesson-chip" data-i="${i}">${renderInline(itens[i])}</button>`).join("");
    return `<div class="lesson-order" data-n="${itens.length}" data-seq="">`
      + (v.pergunta ? `<strong class="lesson-q">${renderInline(String(v.pergunta))}</strong>` : "")
      + `<div class="lesson-options">${chips}</div><ol class="lesson-picked" aria-label="Sua ordem"></ol>`
      + `<button type="button" class="lesson-reset" data-order-reset>Refazer</button>`
      + `<p class="lesson-feedback" role="status" aria-live="polite"></p></div>`;
  }

  function renderMatch(v) {
    const pares = (Array.isArray(v.pares) ? v.pares : []).filter(p => Array.isArray(p) && p.length >= 2);
    const left = pares.map((p, i) => `<button type="button" class="lesson-pair" data-side="a" data-pair="${i}"${p[2] ? ` data-explain="${escapeHtml(String(p[2]))}"` : ""}>${renderInline(String(p[0]))}</button>`).join("");
    const right = pares.map((p, i) => i).reverse().map(i => `<button type="button" class="lesson-pair" data-side="b" data-pair="${i}">${renderInline(String(pares[i][1]))}</button>`).join("");
    return `<div class="lesson-match">`
      + (v.pergunta ? `<strong class="lesson-q">${renderInline(String(v.pergunta))}</strong>` : "")
      + `<div class="lesson-match-cols"><div>${left}</div><div>${right}</div></div>`
      + `<p class="lesson-feedback" role="status" aria-live="polite"></p></div>`;
  }

  function simulatorValues(root) {
    const vars = {};
    root.querySelectorAll("[data-param]").forEach(input => {
      const min = Number(input.dataset.min);
      const max = Number(input.dataset.max);
      const t = Number(input.value);
      const raw = input.dataset.log === "1" ? min * Math.pow(max / min, t / 100) : t;
      const step = Number(input.dataset.step) || 1;
      vars[input.dataset.param] = Math.min(max, Math.max(min, Math.round(raw / step) * step));
    });
    return vars;
  }

  function simulatorCorners(params) {
    let corners = [{}];
    for (const p of params.slice(0, 4)) {
      corners = corners.flatMap(c => [Object.assign({}, c, { [p.id]: p.min }), Object.assign({}, c, { [p.id]: p.max })]);
    }
    return corners;
  }

  function barWidth(value, top) {
    if (!Number.isFinite(value) || value <= 0 || !Number.isFinite(top) || top <= 0) return 2;
    return Math.max(2, Math.min(100, value / top * 100));
  }

  function updateSimulator(root) {
    const vars = simulatorValues(root);
    root.querySelectorAll("[data-param]").forEach(input => {
      const out = root.querySelector(`output[data-for="${input.dataset.param}"]`);
      if (out) out.textContent = formatNumber(vars[input.dataset.param]);
    });
    const rows = Array.from(root.querySelectorAll("[data-formula]"));
    const values = rows.map(row => safeFormula(row.dataset.formula, vars));
    const groupTops = {};
    rows.forEach((row, i) => {
      const unit = row.dataset.unidade || "";
      const stored = Number(row.dataset.top) || 0;
      const val = Number.isFinite(values[i]) ? values[i] : 0;
      groupTops[unit] = Math.max(1, groupTops[unit] || 0, stored, val);
    });
    rows.forEach((row, i) => {
      const unit = row.dataset.unidade || "";
      row.querySelector("b").textContent = formatNumber(values[i]) + (unit ? " " + unit : "");
      const bar = row.querySelector(".lesson-bar");
      if (bar) bar.style.width = barWidth(values[i], groupTops[unit]) + "%";
    });
  }

  function renderLessonSimulator(v) {
    const ID = /^[A-Za-z_]\w*$/;
    const params = (Array.isArray(v.parametros) ? v.parametros : []).filter(p => p && ID.test(String(p.id)) && Number.isFinite(p.min) && Number.isFinite(p.max) && p.max > p.min)
      .map(p => Object.assign({}, p, { step: p.passo > 0 ? p.passo : 1, log: p.escala === "log" && p.min > 0 }));
    const vars = {};
    params.forEach(p => { vars[p.id] = clampStep(p, Number.isFinite(p.valor) ? p.valor : p.min); });
    const sims = (Array.isArray(v.saidas) ? v.saidas : []).filter(s => s && typeof s.formula === "string");
    const results = sims.map(s => safeFormula(s.formula, vars));
    const corners = simulatorCorners(params);
    const groupTops = {};
    sims.forEach((s, i) => {
      const unit = s.unidade || "";
      const peak = Math.max(Number.isFinite(results[i]) ? results[i] : 0, ...corners.map(c => {
        const val = safeFormula(s.formula, c);
        return Number.isFinite(val) ? val : 0;
      }));
      groupTops[unit] = Math.max(1, groupTops[unit] || 0, peak);
    });
    const inputs = params.map(p => {
      const value = vars[p.id];
      const pos = p.log ? Math.round(100 * Math.log(value / p.min) / Math.log(p.max / p.min)) : value;
      return `<label class="lesson-param"><span>${renderInline(String(p.rotulo || p.id))}</span>`
        + `<input type="range" min="${p.log ? 0 : p.min}" max="${p.log ? 100 : p.max}" step="${p.log ? 1 : p.step}" value="${pos}" data-param="${escapeHtml(p.id)}" data-min="${p.min}" data-max="${p.max}" data-step="${p.step}" data-log="${p.log ? 1 : 0}">`
        + `<output data-for="${escapeHtml(p.id)}">${formatNumber(value)}</output></label>`;
    }).join("");
    const outs = sims.map((s, i) => {
      const unit = s.unidade || "";
      const top = groupTops[unit];
      const width = barWidth(results[i], top);
      return `<li class="lesson-sim-out" data-formula="${escapeHtml(s.formula)}" data-top="${top}"${unit ? ` data-unidade="${escapeHtml(unit)}"` : ""}><span>${renderInline(String(s.rotulo || ""))}</span><b>${formatNumber(results[i])}${unit ? " " + escapeHtml(unit) : ""}</b><span class="lesson-bar-track"><i class="lesson-bar" style="width:${width}%"></i></span></li>`;
    }).join("");
    return `<div class="lesson-sim">${inputs}<ul class="lesson-sim-outs">${outs}</ul>`
      + (v.pergunta ? `<p class="lesson-q">${renderInline(String(v.pergunta))}</p>` : "") + `</div>`;
  }

  function renderCheckpoint(v) {
    const itens = Array.isArray(v.itens) ? v.itens : [];
    const levels = ["Ainda não", "Mais ou menos", "Sim"];
    return `<div class="lesson-check">` + itens.map((item, i) =>
      `<div class="lesson-conf-row" data-item="${i}"><span>${renderInline(String(item))}</span><span class="lesson-conf-opts">`
      + levels.map((label, n) => `<button type="button" class="lesson-conf" data-nivel="${n + 1}" aria-pressed="false">${label}</button>`).join("")
      + `</span></div>`).join("")
      + `<p class="lesson-feedback" role="status" aria-live="polite"></p></div>`;
  }

  function renderCards(cartoes) {
    return `<div class="lesson-cards">` + cartoes.map(c => {
      const card = c || {};
      return `<button type="button" class="lesson-card" aria-pressed="false"><span class="lesson-card-front">${renderInline(String(card.frente || ""))}</span><span class="lesson-card-back">${renderInline(String(card.verso || ""))}</span></button>`;
    }).join("") + `</div><p class="lesson-note">Toque em um cartão para ver a resposta.</p>`;
  }

  function stepsList(items, firstPasso) {
    return `<ol class="lesson-steps">` + items.map((item, i) => {
      const step = typeof item === "string" ? { titulo: item } : (item || {});
      const detail = step.detalhe || step.texto;
      const title = step.titulo;
      return `<li data-passo="${firstPasso + i}" data-line="${firstPasso + i + 1}">${title ? `<strong>${renderInline(String(title))}</strong>` : ""}${detail ? `<span>${renderInline(String(detail))}</span>` : ""}${step.resultado ? `<em class="lesson-result">${renderInline(String(step.resultado))}</em>` : ""}</li>`;
    }).join("") + `</ol>`;
  }

  function renderLessonVisual(slide, sourceUrl) {
    const v = slide.visual;
    if (!v) return "";
    const list = items => `<ul>${items.map((item, index) => `<li data-line="${index + 1}">${escapeHtml(item)}</li>`).join("")}</ul>`;
    const I = text => renderInline(String(text));
    switch (slide.layout) {
      case "diagrama": {
        if (!/^(?:\.\.\/){0,2}[\w/-]+\.(svg|png|webp|jpe?g)$/i.test(v.figura)) return "";
        const src = sourceUrl ? new URL(v.figura, sourceUrl).href : v.figura;
        return `<figure><img src="${escapeHtml(src)}" alt="${escapeHtml(v.legenda)}"><figcaption>${escapeHtml(v.legenda)}</figcaption></figure>`;
      }
      case "codigo":
        return `<pre><code>${v.trecho.split("\n").map((line, i) => `<span data-line="${i+1}">${escapeHtml(line)}</span>`).join("\n")}</code></pre>`
          + (v.explicacao ? `<p class="lesson-code-explain">${I(v.explicacao)}</p>` : "");
      case "referencias":
        return `<ul class="lesson-refs">${(Array.isArray(v.itens) ? v.itens : []).map(r => `<li><strong>${I(r.autor || "")}</strong> — <em>${I(r.titulo || "")}</em>${r.detalhe ? ` (${I(r.detalhe)})` : ""}</li>`).join("")}</ul>`;
      case "comparativo":
      case "tabela":
        return `<div class="table-wrap"><table><thead><tr>${v.colunas.map(col => `<th>${escapeHtml(col)}</th>`).join("")}</tr></thead><tbody>${v.linhas.map((row,i) => `<tr data-line="${i+1}">${row.map(cell => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
      case "quiz":
        return renderChoice(v);
      case "aplicacao":
        return list(v.itens.map(item => item.nome + " — " + item.detalhe));
      case "gancho":
        return `<div class="lesson-hook">${v.cenario ? `<p class="lesson-scenario">${I(v.cenario)}</p>` : ""}${v.palpite ? renderChoice(v.palpite) : ""}${Array.isArray(v.objetivos) && v.objetivos.length ? `<div class="lesson-goals"><strong>Nesta aula você vai:</strong>${list(v.objetivos)}</div>` : ""}</div>`;
      case "previo":
        return (Array.isArray(v.perguntas) ? v.perguntas : []).map(q => renderChoice(q || {})).join("");
      case "definicao":
        return `<dl class="lesson-def"><div data-passo="0"><dt>${I(v.termo || "")}</dt><dd>${I(v.definicao || "")}</dd></div>`
          + (v.exemplo ? `<div data-passo="1" class="lesson-ex"><dt>Exemplo</dt><dd>${I(v.exemplo)}</dd></div>` : "")
          + (v.contraexemplo ? `<div data-passo="2" class="lesson-counter"><dt>Não é</dt><dd>${I(v.contraexemplo)}</dd></div>` : "") + `</dl>`;
      case "processo":
        return stepsList(Array.isArray(v.etapas) ? v.etapas : [], 0);
      case "exemplo-resolvido":
        return `<div class="lesson-worked">${v.problema ? `<p class="lesson-problem" data-passo="0" data-line="1"><strong>Problema:</strong> ${I(v.problema)}</p>` : ""}${stepsList(Array.isArray(v.passos) ? v.passos : [], 1)}${v.resultado ? `<p class="lesson-answer-box" data-passo="${(Array.isArray(v.passos) ? v.passos.length : 0) + 1}" data-line="${(Array.isArray(v.passos) ? v.passos.length : 0) + 2}"><strong>Resultado:</strong> ${I(v.resultado)}</p>` : ""}</div>`;
      case "mito-realidade":
        return `<div class="lesson-myth"><p class="lesson-claim">${I(v.afirmacao || "")}</p>${renderChoice({ opcoes: [{ texto: "Mito", correta: v.mito !== false }, { texto: "Realidade", correta: v.mito === false }], dica: v.dica }, v.explicacao)}</div>`;
      case "caso-real":
        return `<div class="lesson-case">${v.sistema ? `<p class="lesson-system">${I(v.sistema)}</p>` : ""}${v.situacao ? `<p>${I(v.situacao)}</p>` : ""}${v.pergunta ? `<strong class="lesson-q">${I(v.pergunta)}</strong>` : ""}${v.reflexao ? `<details class="lesson-more"><summary>Ver comentário</summary>${I(v.reflexao)}</details>` : ""}</div>`;
      case "ordenar":
        return renderOrder(v);
      case "associar":
        return renderMatch(v);
      case "simulador":
        return renderLessonSimulator(v);
      case "checkpoint":
        return renderCheckpoint(v);
      case "recap":
        return Array.isArray(v.cartoes) && v.cartoes.length ? renderCards(v.cartoes) : list(v.pontos || []);
      default:
        return list(v.topicos || v.pontos || []);
    }
  }

  function renderLessonExtras(slide) {
    const parts = [];
    if (typeof slide.erroComum === "string" && slide.erroComum) parts.push(`<p class="lesson-warn"><strong>Cuidado:</strong> ${renderInline(slide.erroComum)}</p>`);
    if (slide.glossario && typeof slide.glossario === "object") {
      const entries = Object.entries(slide.glossario);
      if (entries.length) parts.push(`<details class="lesson-more"><summary>Glossário</summary><dl>${entries.map(([term, def]) => `<dt>${escapeHtml(term)}</dt><dd>${renderInline(String(def))}</dd>`).join("")}</dl></details>`);
    }
    if (typeof slide.aprofundamento === "string" && slide.aprofundamento) parts.push(`<details class="lesson-more"><summary>Quero ir além</summary><p>${renderInline(slide.aprofundamento)}</p></details>`);
    if (slide.conexao && typeof slide.conexao.texto === "string") parts.push(`<p class="lesson-link"><strong>Conexão:</strong> ${renderInline(slide.conexao.texto)}</p>`);
    return parts.join("");
  }

  function revealAll(root) {
    root.querySelectorAll(".lesson-oculto").forEach(el => el.classList.remove("lesson-oculto"));
  }

  function markAnswered(el) {
    const slide = el.closest(".narrated-slide");
    if (!slide) return;
    slide.dataset.answered = "true";
    slide.dispatchEvent(new CustomEvent("lesson-answered"));
  }

  function saveReview(el, label) {
    try {
      const slide = el.closest(".narrated-slide");
      const key = "aula-revisar";
      const list = JSON.parse(localStorage.getItem(key) || "[]");
      const entry = { tema: slide?.dataset.tema || "", slide: slide?.querySelector("h4")?.textContent || "", item: label };
      if (!list.some(e => e.tema === entry.tema && e.item === entry.item)) list.push(entry);
      localStorage.setItem(key, JSON.stringify(list));
    } catch { /* armazenamento indisponível: o aluno continua normalmente */ }
  }

  function revealCorrect(root) {
    root.querySelectorAll(".lesson-choice").forEach(box => {
      if (box.dataset.done) return;
      box.dataset.done = "true";
      const right = box.querySelector(`.lesson-opt[data-opt="${box.dataset.correct}"]`);
      box.querySelectorAll(".lesson-opt").forEach(b => { b.disabled = true; });
      if (right) {
        right.classList.add("correta");
        const fb = box.querySelector(".lesson-feedback");
        fb.textContent = right.dataset.feedback || "Resposta correta.";
        fb.className = "lesson-feedback ok";
      }
    });
  }

  function chooseOption(button) {
    const box = button.closest(".lesson-choice");
    if (box.dataset.done) return;
    const ok = button.dataset.opt === box.dataset.correct;
    const tries = Number(box.dataset.tries) + 1;
    box.dataset.tries = String(tries);
    const fb = box.querySelector(".lesson-feedback");
    button.classList.add(ok ? "correta" : "errada");
    fb.textContent = button.dataset.feedback || (ok ? "Correto!" : "Ainda não.");
    fb.className = "lesson-feedback " + (ok ? "ok" : "no");
    if (ok || tries >= Number(box.dataset.max)) {
      box.dataset.done = "true";
      const right = box.querySelector(`.lesson-opt[data-opt="${box.dataset.correct}"]`);
      box.querySelectorAll(".lesson-opt").forEach(b => { b.disabled = true; });
      if (right) right.classList.add("correta");
      if (!ok && right) fb.textContent += " Resposta certa: " + right.textContent + ".";
      if (box.dataset.explain) fb.textContent += " " + box.dataset.explain;
      markAnswered(box);
    } else {
      button.disabled = true;
      const hint = box.querySelector(".lesson-hint");
      if (hint) hint.hidden = false;
    }
  }

  function pickChip(chip) {
    const box = chip.closest(".lesson-order");
    if (chip.disabled || box.dataset.done) return;
    chip.disabled = true;
    const seq = box.dataset.seq ? box.dataset.seq.split(",") : [];
    seq.push(chip.dataset.i);
    box.dataset.seq = seq.join(",");
    const li = document.createElement("li");
    li.textContent = chip.textContent;
    box.querySelector(".lesson-picked").append(li);
    if (seq.length < Number(box.dataset.n)) return;
    const fb = box.querySelector(".lesson-feedback");
    if (seq.every((value, i) => Number(value) === i)) {
      box.dataset.done = "true";
      fb.textContent = "Ordem correta!";
      fb.className = "lesson-feedback ok";
      markAnswered(box);
    } else {
      fb.textContent = "Ainda não. Toque em Refazer e tente outra ordem.";
      fb.className = "lesson-feedback no";
    }
  }

  function resetOrder(box) {
    if (box.dataset.done) return;
    box.dataset.seq = "";
    box.querySelector(".lesson-picked").textContent = "";
    box.querySelectorAll(".lesson-chip").forEach(c => { c.disabled = false; });
    const fb = box.querySelector(".lesson-feedback");
    fb.textContent = "";
    fb.className = "lesson-feedback";
  }

  function matchPair(button) {
    const box = button.closest(".lesson-match");
    if (button.classList.contains("ok")) return;
    const selected = box.querySelector(".lesson-pair.sel");
    if (!selected || selected === button || selected.dataset.side === button.dataset.side) {
      box.querySelectorAll(".lesson-pair.sel").forEach(b => b.classList.remove("sel"));
      if (selected !== button) button.classList.add("sel");
      return;
    }
    const fb = box.querySelector(".lesson-feedback");
    if (selected.dataset.pair === button.dataset.pair) {
      selected.classList.remove("sel");
      selected.classList.add("ok");
      button.classList.add("ok");
      fb.textContent = "";
      if (!box.querySelector(".lesson-pair:not(.ok)")) {
        fb.textContent = "Todos os pares estão corretos!";
        fb.className = "lesson-feedback ok";
        markAnswered(box);
      }
    } else {
      const leftBtn = selected.dataset.side === "a" ? selected : button;
      const rightBtn = selected.dataset.side === "b" ? selected : button;
      const explain = leftBtn.dataset.explain;
      selected.classList.remove("sel");
      fb.textContent = explain
        ? `Não combina: "${leftBtn.textContent}" não corresponde a "${rightBtn.textContent}". Dica: ${explain}`
        : `"${leftBtn.textContent}" não combina com "${rightBtn.textContent}". Tente outra combinação.`;
      fb.className = "lesson-feedback no";
    }
  }

  function rateCheckpoint(button) {
    const row = button.closest(".lesson-conf-row");
    row.querySelectorAll(".lesson-conf").forEach(b => b.setAttribute("aria-pressed", String(b === button)));
    row.dataset.nivel = button.dataset.nivel;
    if (Number(button.dataset.nivel) < 3) saveReview(row, row.firstElementChild.textContent);
    const box = row.closest(".lesson-check");
    const total = box.querySelectorAll(".lesson-conf-row").length;
    const rated = box.querySelectorAll(".lesson-conf-row[data-nivel]").length;
    if (rated < total) return;
    const weak = box.querySelectorAll('.lesson-conf-row[data-nivel="1"], .lesson-conf-row[data-nivel="2"]').length;
    const fb = box.querySelector(".lesson-feedback");
    fb.textContent = weak ? `Você marcou ${weak} ${weak === 1 ? "ponto" : "pontos"} para revisar. Eles ficaram salvos neste navegador.` : "Ótimo! Você se sente seguro em todos os pontos.";
    fb.className = "lesson-feedback ok";
    markAnswered(box);
  }

  // Cliques das atividades da aula narrada (escuta delegada). Devolve true quando tratou o clique.
  function handleLessonClick(event) {
    const t = event.target;
    const option = t.closest(".lesson-opt");
    if (option) { chooseOption(option); return true; }
    const chip = t.closest(".lesson-chip");
    if (chip) { pickChip(chip); return true; }
    const reset = t.closest("[data-order-reset]");
    if (reset) { resetOrder(reset.closest(".lesson-order")); return true; }
    const pair = t.closest(".lesson-pair");
    if (pair) { matchPair(pair); return true; }
    const conf = t.closest(".lesson-conf");
    if (conf) { rateCheckpoint(conf); return true; }
    const card = t.closest(".lesson-card");
    if (card) { card.setAttribute("aria-pressed", String(card.getAttribute("aria-pressed") !== "true")); return true; }
    return false;
  }

  function renderNarratedLesson(source, options = {}) {
    const lesson = parseJson(source);
    const slides = lesson?.slides;
    if (!Array.isArray(slides) || !slides.length || slides.some(slide => !slide?.title || !(slide.speech || (Array.isArray(slide.clips) && slide.clips.length && slide.clips.every(c => c?.speech))))) {
      return blockError("Cada slide da aula precisa de um título e uma narração.");
    }
    const folder = lesson.videoFolder;
    const hasVideos = typeof folder === "string" && /^[\w-]+(?:\/[\w-]+)*$/.test(folder);
    const panels = slides.map((slide, index) => {
      const path = hasVideos ? `${folder}/s${String(index + 1).padStart(2, "0")}` : "";
      const video = path && options.sourceUrl ? new URL(path, options.sourceUrl).href : path;
      const resolvedClips = Array.isArray(slide.clips) ? slide.clips.map(c => {
        if (!c || !c.avatarLive || !c.audio) return c;
        const audioUrl = options.sourceUrl ? new URL(c.audio, options.sourceUrl).href : c.audio;
        const wordsUrl = c.words ? (options.sourceUrl ? new URL(c.words, options.sourceUrl).href : c.words) : "";
        return Object.assign({}, c, { audioUrl, wordsUrl });
      }) : null;
      const books = Array.isArray(slide.stack) ? slide.stack.map(book => `<li>${escapeHtml(book)}</li>`).join("") : "";
      const fase = FASES[slide.fase] ? `<span class="lesson-fase" data-fase="${escapeHtml(slide.fase)}">${FASES[slide.fase]}</span>` : "";
      const bodyHtml = String(slide.body || "").split(/\n\n+/).filter(Boolean).map(p => `<p>${renderInline(p)}</p>`).join("");
      return `<article class="narrated-slide${slide.visual ? " lesson-layout" : ""}"${slide.layout ? ` data-layout="${escapeHtml(slide.layout)}"` : ""} data-tema="${escapeHtml(lesson.tema || "")}" data-speech="${escapeHtml(slide.speech || "")}"${resolvedClips ? ` data-clips="${escapeHtml(JSON.stringify(resolvedClips))}"` : ""}${video ? ` data-video-prefix="${escapeHtml(video)}"` : ""}>
        <div>${fase}<h4>${renderInline(slide.title)}</h4>${bodyHtml}</div>
        ${renderLessonVisual(slide, options.sourceUrl)}
        ${renderLessonExtras(slide)}
        ${books ? `<figure><figcaption>Topo ↓</figcaption><ol>${books}</ol></figure>` : ""}
      </article>`;
    });
    const presenter = `<div class="lesson-views" role="group" aria-label="Visualização da aula">
      <button type="button" data-view="slide" aria-pressed="true">Slide</button>
      <button type="button" data-view="avatar" aria-pressed="false">Avatar</button>
    </div><aside class="narrator"><span aria-hidden="true" class="narrator-portrait"></span>
      <button type="button" class="narration-glass" data-narrate>Ouvir aula</button><small role="status"></small></aside>`;
    const rows = slides.map((slide, index) => {
      const seconds = slide.durationSeconds;
      const planned = Number.isFinite(seconds) && seconds > 0 ? seconds.toLocaleString("pt-BR") + " s" : "—";
      return `<tr><th scope="row">${index + 1}. ${escapeHtml(slide.title)}</th><td>${planned}</td><td data-measured="${index}">—</td></tr>`;
    }).join("");
    const timing = `<details><summary>Tempos da narração</summary><div class="table-wrap"><table>
      <thead><tr><th>Slide</th><th>Planejado</th><th>Última fala completa</th></tr></thead>
      <tbody>${rows}</tbody></table></div></details>`;
    return `<div class="narrated-lesson">${renderStepper("narrada", "Aula narrada", presenter, panels)}${timing}</div>`;
  }

  let activeSpeech = null;
  let liveAvatarSeq = 0;

  function createLiveAvatarStage(clip) {
    const uid = ++liveAvatarSeq;
    const stage = document.createElement("div");
    stage.className = "narrator-video narrator-live";
    stage.setAttribute("role", "img");
    stage.setAttribute("aria-label", "Professor 2D apresentando o slide");
    const firstBeat = Array.isArray(clip.beats) && clip.beats[0] ? clip.beats[0] : null;
    const title = clip.card?.titulo || clip.badge || "";
    const itemsHtml = clip.card && Array.isArray(clip.card.itens)
      ? `<div class="narrator-live-items">${clip.card.itens.map((it, i) => `<span class="narrator-live-item" data-av-item="${i}">${escapeHtml(it)}</span>`).join("")}</div>`
      : "";
    const hasCard = Boolean(title || firstBeat || itemsHtml);
    const card = hasCard
      ? `<div class="narrator-live-card">${title ? `<span class="narrator-live-card-title">${escapeHtml(title)}</span>` : ""}<span class="narrator-live-beat" data-av="beat">${escapeHtml(firstBeat?.text || "")}</span><span class="narrator-live-note" data-av="note">${escapeHtml(firstBeat?.nota || "")}</span>${itemsHtml}</div>`
      : "";
    stage.innerHTML = `<svg class="narrator-live-svg" viewBox="1140 190 600 660" aria-hidden="true">
      <defs>
        <linearGradient id="av-skin-${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#E3A881"/><stop offset="100%" stop-color="#C8845B"/></linearGradient>
        <linearGradient id="av-polo-${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#272B33"/><stop offset="100%" stop-color="#14171C"/></linearGradient>
      </defs>
      <g data-av="torso">
        <path d="M1580 578 C1635 595 1672 675 1665 895 L1595 895 L1582 670 Z" fill="#1b1e25"/>
        <path d="M1288 574 C1304 536 1365 520 1440 520 C1515 520 1576 536 1592 574 L1612 905 L1268 905 Z" fill="url(#av-polo-${uid})"/>
        <path d="M1325 630 Q1440 660 1555 630" stroke="#15181e" stroke-width="4" fill="none" opacity="0.55"/>
        <path d="M1396 468 L1484 468 L1484 542 C1484 562 1396 562 1396 542 Z" fill="#C6835B"/>
        <ellipse cx="1440" cy="492" rx="44" ry="16" fill="#9E623E" opacity="0.55"/>
        <path d="M1376 522 L1440 578 L1398 602 L1352 548 Z" fill="#2E333D" stroke="#121419" stroke-width="3"/>
        <path d="M1504 522 L1440 578 L1482 602 L1528 548 Z" fill="#2E333D" stroke="#121419" stroke-width="3"/>
        <rect x="1428" y="572" width="24" height="86" rx="6" fill="#23272F" stroke="#121419" stroke-width="2.5"/>
        <circle cx="1440" cy="602" r="5" fill="#4B515E"/><circle cx="1440" cy="634" r="5" fill="#4B515E"/>
        <g data-av="arm-rest">
          <path d="M1302 578 C1245 600 1222 685 1235 895 L1298 895 L1312 672 Z" fill="#1b1e25"/>
        </g>
        <g data-av="arm-wave" style="opacity:0">
          <path d="M1306 582 C1256 595 1215 628 1192 676 L1245 702 L1310 645 Z" fill="#1b1e25"/>
          <g data-av="wave-forearm">
            <path d="M1194 676 C1168 640 1154 585 1154 542 L1196 544 C1202 588 1216 635 1238 668 Z" fill="#D8976F"/>
            <ellipse cx="1172" cy="526" rx="26" ry="28" fill="#E3A881"/>
            <rect x="1146" y="482" width="11" height="36" rx="5.5" fill="#E3A881"/>
            <rect x="1159" y="476" width="11" height="40" rx="5.5" fill="#E3A881"/>
            <rect x="1172" y="480" width="11" height="38" rx="5.5" fill="#E3A881"/>
            <rect x="1185" y="490" width="10" height="30" rx="5" fill="#E3A881"/>
            <rect x="1194" y="516" width="22" height="11" rx="5.5" transform="rotate(-24 1194 516)" fill="#E3A881"/>
          </g>
        </g>
        <g data-av="arm-point" style="opacity:0">
          <path d="M1304 582 C1262 606 1234 652 1216 704 L1266 724 L1312 652 Z" fill="#1b1e25"/>
          <path d="M1220 706 C1198 686 1184 658 1174 630 L1204 614 C1222 640 1238 666 1252 688 Z" fill="#D8976F"/>
          <ellipse cx="1182" cy="614" rx="22" ry="19" fill="#E3A881"/>
          <rect x="1148" y="594" width="30" height="10" rx="5" transform="rotate(-18 1148 594)" fill="#E3A881"/>
          <rect x="1146" y="608" width="32" height="10" rx="5" transform="rotate(-6 1146 608)" fill="#E3A881"/>
          <rect x="1152" y="622" width="28" height="9" rx="4.5" transform="rotate(6 1152 622)" fill="#E3A881"/>
        </g>
      </g>
      <g data-av="head">
        <ellipse cx="1330" cy="390" rx="18" ry="32" fill="#CC8B62"/><ellipse cx="1333" cy="392" rx="9" ry="18" fill="#AD6D48"/>
        <ellipse cx="1550" cy="390" rx="18" ry="32" fill="#CC8B62"/><ellipse cx="1547" cy="392" rx="9" ry="18" fill="#AD6D48"/>
        <path d="M1336 338 C1336 250 1544 250 1544 338 L1542 422 C1542 488 1492 522 1440 522 C1388 522 1338 488 1338 422 Z" fill="url(#av-skin-${uid})"/>
        <ellipse cx="1440" cy="306" rx="58" ry="22" fill="#ECC09F" opacity="0.22"/>
        <path d="M1332 342 C1328 250 1388 214 1440 214 C1496 214 1552 250 1548 342 C1540 310 1518 282 1482 276 C1448 272 1398 274 1364 290 C1346 300 1336 320 1332 342 Z" fill="#1B1613"/>
        <path d="M1336 338 L1348 342 L1348 402 L1338 408 Z" fill="#1B1613"/><path d="M1544 338 L1532 342 L1532 402 L1542 408 Z" fill="#1B1613"/>
        <path d="M1338 408 C1344 484 1390 528 1440 528 C1490 528 1536 484 1542 408 L1524 412 C1516 464 1482 494 1440 494 C1398 494 1364 464 1356 412 Z" fill="#1A1512"/>
        <path d="M1382 436 C1402 418 1428 420 1440 426 C1452 420 1478 418 1498 436 C1482 444 1462 438 1440 436 C1418 438 1398 444 1382 436 Z" fill="#17120F"/>
        <path d="M1424 478 Q1440 500 1456 478 Q1440 484 1424 478 Z" fill="#17120F"/>
        <path d="M1425 404 C1422 418 1458 418 1455 404" stroke="#B06C46" stroke-width="5.5" stroke-linecap="round" fill="none"/>
        <g>
          <ellipse cx="1398" cy="364" rx="25" ry="22" fill="#FFFFFF"/>
          <g data-av="pupils"><circle cx="1400" cy="364" r="13" fill="#2A1910"/><circle cx="1400" cy="364" r="6.5" fill="#0B0705"/><circle cx="1405" cy="359" r="4.2" fill="#FFFFFF"/>
          <ellipse cx="1482" cy="364" rx="25" ry="22" fill="#FFFFFF"/>
          <circle cx="1480" cy="364" r="13" fill="#2A1910"/><circle cx="1480" cy="364" r="6.5" fill="#0B0705"/><circle cx="1485" cy="359" r="4.2" fill="#FFFFFF"/></g>
          <g data-av="eyelids" style="opacity:0">
            <ellipse cx="1398" cy="364" rx="27" ry="24" fill="#D5956B"/><path d="M1374 366 Q1398 378 1422 366" stroke="#5A3925" stroke-width="4.5" fill="none" stroke-linecap="round"/>
            <ellipse cx="1482" cy="364" rx="27" ry="24" fill="#D5956B"/><path d="M1458 366 Q1482 378 1506 366" stroke="#5A3925" stroke-width="4.5" fill="none" stroke-linecap="round"/>
          </g>
        </g>
        <g data-av="brows"><path d="M1372 332 Q1398 320 1422 332" stroke="#1B1512" stroke-width="10.5" stroke-linecap="round" fill="none"/><path d="M1458 332 Q1482 320 1508 332" stroke="#1B1512" stroke-width="10.5" stroke-linecap="round" fill="none"/></g>
        <g>
          <path data-av="m-smile" d="M1412 452 Q1440 470 1468 452" stroke="#3B1A14" stroke-width="6" stroke-linecap="round" fill="none"/>
          <g data-av="m-teeth" style="opacity:0"><path d="M1410 448 Q1440 476 1470 448 Q1440 452 1410 448 Z" fill="#FFFFFF" stroke="#5B241C" stroke-width="3"/></g>
          <g data-av="m-a" style="opacity:0"><path d="M1412 446 Q1440 450 1468 446 Q1468 476 1440 478 Q1412 476 1412 446 Z" fill="#5D1B18"/><path d="M1418 448 Q1440 452 1462 448 Q1460 458 1420 458 Z" fill="#FFFFFF"/><ellipse cx="1440" cy="469" rx="14" ry="7" fill="#C95954"/></g>
          <g data-av="m-o" style="opacity:0"><ellipse cx="1440" cy="458" rx="15" ry="17" fill="#5D1B18"/><ellipse cx="1440" cy="466" rx="8" ry="5" fill="#C95954"/></g>
          <g data-av="m-e" style="opacity:0"><rect x="1414" y="450" width="52" height="16" rx="8" fill="#5D1B18"/><rect x="1418" y="451" width="44" height="6.5" rx="3" fill="#FFFFFF"/></g>
        </g>
      </g>
      <g data-av="arm-think" style="opacity:0">
        <path d="M1308 584 C1262 618 1245 680 1254 745 L1306 742 L1316 655 Z" fill="#1b1e25"/>
        <path d="M1264 742 C1272 686 1320 605 1390 540 L1422 566 C1362 624 1322 698 1304 752 Z" fill="#D8976F"/>
        <ellipse cx="1414" cy="542" rx="22" ry="18" fill="#E3A881"/>
        <rect x="1420" y="508" width="12" height="32" rx="6" transform="rotate(14 1420 508)" fill="#E3A881"/>
      </g>
    </svg>${card}`;
    return stage;
  }

  function stopNarration() {
    if (!activeSpeech) return;
    const { button, video, audio, stage, timeline, rafId } = activeSpeech;
    activeSpeech = null;
    if (rafId) cancelAnimationFrame(rafId);
    const stepperEl = button.closest(".stepper");
    if (stepperEl) {
      revealAll(stepperEl);
      const statusEl = stepperEl.querySelector('[role="status"]');
      if (statusEl && statusEl.querySelector(".lesson-continue")) statusEl.textContent = "";
    }
    if (video) { video.pause(); video.remove(); timeline.remove(); }
    else if (audio) { audio.pause(); audio.remove(); stage?.remove(); timeline.remove(); }
    else window.speechSynthesis?.cancel();
    button.textContent = "Ouvir aula";
  }

  if (typeof window !== "undefined") window.addEventListener("pagehide", stopNarration);

  function narrate(stepper) {
    const button = stepper.querySelector("[data-narrate]");
    const status = stepper.querySelector('[role="status"]');
    const wasPlaying = activeSpeech?.button === button;
    if (wasPlaying && (activeSpeech.video || activeSpeech.audio)) {
      const media = activeSpeech.video || activeSpeech.audio;
      const key = activeSpeech.video ? "video" : "audio";
      if (media.paused) {
        media.play().catch(() => {
          if (activeSpeech?.[key] === media) status.textContent = "Toque em Continuar para retomar o áudio.";
        });
      } else {
        media.pause();
      }
      return;
    }
    stopNarration();
    if (wasPlaying) return;
    status.textContent = "";
    if (stepper.dataset.finished) showStep(stepper, -Number(stepper.dataset.count));
    delete stepper.dataset.finished;
    function speakSlide() {
      const slide = stepper.querySelector(".stepper-panel:not([hidden]) .narrated-slide");
      button.textContent = "Parar narração";
      function finish(seconds) {
        revealAll(slide);
        if (seconds > 0) {
          const index = slide.closest(".stepper-panel").dataset.step;
          const cell = stepper.parentElement.querySelector(`[data-measured="${index}"]`);
          cell.textContent = seconds.toLocaleString("pt-BR", { maximumFractionDigits: 1 }) + " s";
        }
        if (stepper.isConnected && !stepper.querySelector('[data-stepper="next"]').disabled) {
          showStep(stepper, 1);
          speakSlide();
        } else {
          activeSpeech = null;
          stepper.dataset.finished = "true";
          button.textContent = "Ouvir novamente";
        }
      }
      function unavailable() {
        activeSpeech = null;
        button.textContent = "Tentar narração";
        status.textContent = "Voz indisponível. Você pode avançar os slides manualmente.";
      }
      const clips = slide.dataset.clips ? JSON.parse(slide.dataset.clips) : [{ speech: slide.dataset.speech }];
      let clipIndex = 0;
      let spokenSeconds = 0;
      function completeClip(seconds) {
        spokenSeconds += seconds;
        const paused = clips[clipIndex]?.pausa;
        clipIndex++;
        const proceed = () => { if (clipIndex < clips.length) playClip(); else finish(spokenSeconds); };
        if (!paused || slide.dataset.answered || clipIndex >= clips.length) { proceed(); return; }
        waitForAnswer(proceed);
      }
      // Pausa da narração até o aluno responder a atividade (ou tocar em Continuar).
      function waitForAnswer(proceed) {
        const token = {};
        activeSpeech = { button, pause: token };
        button.textContent = "Parar narração";
        status.textContent = "Responda à atividade para continuar. ";
        const skip = document.createElement("button");
        skip.type = "button";
        skip.className = "lesson-continue";
        skip.textContent = "Continuar";
        status.append(skip);
        const resume = () => {
          if (activeSpeech?.pause !== token) return;
          status.textContent = "";
          activeSpeech = null;
          proceed();
        };
        skip.addEventListener("click", resume);
        slide.addEventListener("lesson-answered", resume, { once: true });
      }
      function speakText(clip) {
        if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) { unavailable(); return; }
        const utterance = new window.SpeechSynthesisUtterance(clip.speech);
        utterance.lang = "pt-BR";
        activeSpeech = { button, utterance };
        let startedAt;
        utterance.onstart = () => { startedAt = performance.now(); };
        utterance.onend = event => {
          if (activeSpeech?.utterance !== utterance) return;
          completeClip(event.elapsedTime || (startedAt === undefined ? 0 : (performance.now() - startedAt) / 1000));
        };
        utterance.onerror = () => { if (activeSpeech?.utterance === utterance) unavailable(); };
        window.speechSynthesis.speak(utterance);
      }
      function playClip() {
        const clip = clips[clipIndex];
        function applyLineFocus(linhas) {
          const range = Array.isArray(linhas) ? linhas : [];
          slide.querySelectorAll("[data-line]").forEach(line => {
            const num = Number(line.dataset.line);
            line.classList.toggle("lesson-focus", range.length >= 2 && num >= range[0] && num <= range[1]);
          });
        }
        applyLineFocus(clip.focus?.linhas);
        const passo = clip.focus?.passo;
        slide.querySelectorAll("[data-passo]").forEach(el => {
          el.classList.toggle("lesson-oculto", Number.isInteger(passo) && Number(el.dataset.passo) > passo);
        });
        if (clip.focus?.mostrar === "opção correta") revealCorrect(slide);

        const timeline = document.createElement("label");
        timeline.className = "narration-timeline";
        timeline.innerHTML = `<span>Clipe ${clipIndex + 1} de ${clips.length}</span><input type="range" min="0" step="0.1" value="0" disabled><span class="video-clock" aria-hidden="true"></span>`;
        const seek = timeline.querySelector("input");
        const clock = timeline.querySelector(".video-clock");
        const formatTime = value => Math.floor(value / 60) + ":" + String(Math.floor(value % 60)).padStart(2, "0");

        if (clip.avatarLive && clip.audioUrl) {
          const audio = document.createElement("audio");
          const stage = createLiveAvatarStage(clip);
          stepper.querySelector(".stepper-controls").before(timeline);
          button.before(stage);

          const torsoEl = stage.querySelector('[data-av="torso"]');
          const headEl = stage.querySelector('[data-av="head"]');
          const pupilsEl = stage.querySelector('[data-av="pupils"]');
          const browsEl = stage.querySelector('[data-av="brows"]');
          const eyelidsEl = stage.querySelector('[data-av="eyelids"]');
          const waveArmEl = stage.querySelector('[data-av="wave-forearm"]');
          const beatTextEl = stage.querySelector('[data-av="beat"]');
          const beatNoteEl = stage.querySelector('[data-av="note"]');
          const armMap = {
            rest: stage.querySelector('[data-av="arm-rest"]'),
            wave: stage.querySelector('[data-av="arm-wave"]'),
            point: stage.querySelector('[data-av="arm-point"]'),
            think: stage.querySelector('[data-av="arm-think"]')
          };
          const mouthMap = {
            "m-smile": stage.querySelector('[data-av="m-smile"]'),
            "m-teeth": stage.querySelector('[data-av="m-teeth"]'),
            "m-a": stage.querySelector('[data-av="m-a"]'),
            "m-o": stage.querySelector('[data-av="m-o"]'),
            "m-e": stage.querySelector('[data-av="m-e"]')
          };
          const phonemes = ["m-a", "m-e", "m-o", "m-teeth", "m-a", "m-e"];
          const beats = Array.isArray(clip.beats) ? clip.beats : [];
          let wordTimings = null;
          let lastBeatIdx = -1;
          let lastMouth = "";
          let lastPose = "";

          if (clip.wordsUrl) {
            fetch(clip.wordsUrl).then(r => (r.ok ? r.json() : null)).then(d => {
              if (d && Array.isArray(d.words)) wordTimings = d.words;
            }).catch(() => {});
          }

          function setPose(pose) {
            const p = armMap[pose] ? pose : "rest";
            if (p === lastPose) return;
            lastPose = p;
            Object.keys(armMap).forEach(k => {
              if (armMap[k]) armMap[k].style.opacity = k === p ? "1" : "0";
            });
          }

          function setMouth(id) {
            if (id === lastMouth) return;
            lastMouth = id;
            Object.keys(mouthMap).forEach(k => {
              if (mouthMap[k]) mouthMap[k].style.opacity = k === id ? "1" : "0";
            });
          }

          function updateAudioTime() {
            if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
            seek.disabled = false;
            seek.max = audio.duration;
            seek.value = audio.currentTime;
            const time = formatTime(audio.currentTime) + " / " + formatTime(audio.duration);
            seek.setAttribute("aria-valuetext", time);
            clock.textContent = time;
          }

          function tickAvatar() {
            if (activeSpeech?.audio !== audio) return;
            const t = audio.currentTime || 0;
            const breath = Math.sin(t * 2.2) * 2.5;
            if (torsoEl) torsoEl.setAttribute("transform", `translate(0 ${breath.toFixed(2)})`);
            const blink = (t % 3.0) > 2.86;
            if (eyelidsEl) eyelidsEl.style.opacity = blink ? "1" : "0";

            let beatIdx = -1;
            for (let i = 0; i < beats.length; i++) {
              if (t >= beats[i].t) beatIdx = i;
            }
            const curBeat = beatIdx >= 0 ? beats[beatIdx] : null;
            const pose = curBeat?.pose || "rest";
            setPose(pose);

            if (waveArmEl && pose === "wave") {
              const ang = Math.sin(t * 9.5) * 9;
              waveArmEl.setAttribute("transform", `rotate(${ang.toFixed(1)} 1205 675)`);
            }
            if (beatIdx !== lastBeatIdx) {
              lastBeatIdx = beatIdx;
              if (beatTextEl && curBeat?.text) beatTextEl.textContent = curBeat.text;
              if (beatNoteEl) beatNoteEl.textContent = curBeat?.nota || "";
              if (curBeat?.linhas) applyLineFocus(curBeat.linhas);
              const items = stage.querySelectorAll("[data-av-item]");
              items.forEach((el, idx) => el.classList.toggle("is-active", curBeat && curBeat.item === idx));
            }
            const headRot = pose === "point" ? -3.0 : pose === "think" ? 3.0 : Math.sin(t * 1.1) * 1.2;
            const pupilX = (pose === "point" || curBeat?.look === "side") ? -7 : 0;
            const browY = pose === "think" ? -3 : 0;
            if (headEl) headEl.setAttribute("transform", `translate(0 ${(breath * 1.15).toFixed(2)}) rotate(${headRot.toFixed(2)} 1440 485)`);
            if (pupilsEl) pupilsEl.setAttribute("transform", `translate(${pupilX} 0)`);
            if (browsEl) browsEl.setAttribute("transform", `translate(0 ${browY})`);

            let speaking = false;
            if (wordTimings) {
              for (let i = 0; i < wordTimings.length; i++) {
                const w = wordTimings[i];
                if (t >= w.start && t <= w.end) { speaking = true; break; }
                if (w.start > t) break;
              }
            } else if (!audio.paused && t > 0.05) {
              speaking = true;
            }
            if (speaking) {
              const pIdx = Math.floor(t / 0.13) % phonemes.length;
              setMouth(phonemes[pIdx]);
            } else {
              setMouth(audio.ended ? "m-teeth" : "m-smile");
            }

            if (activeSpeech?.audio === audio) {
              activeSpeech.rafId = requestAnimationFrame(tickAvatar);
            }
          }

          seek.oninput = () => { audio.currentTime = Number(seek.value); updateAudioTime(); };
          audio.ontimeupdate = audio.ondurationchange = updateAudioTime;
          audio.onplay = () => { if (activeSpeech?.audio === audio) button.textContent = "Pausar"; };
          audio.onpause = () => { if (activeSpeech?.audio === audio) button.textContent = "Continuar"; };
          activeSpeech = { button, audio, stage, timeline, rafId: 0 };

          const fallbackLive = () => {
            if (activeSpeech?.audio !== audio) return;
            if (activeSpeech.rafId) cancelAnimationFrame(activeSpeech.rafId);
            activeSpeech = null;
            audio.pause();
            audio.remove();
            stage.remove();
            timeline.remove();
            button.textContent = "Parar narração";
            speakText(clip);
          };
          audio.onerror = fallbackLive;
          audio.onended = () => {
            if (activeSpeech?.audio !== audio) return;
            if (activeSpeech.rafId) cancelAnimationFrame(activeSpeech.rafId);
            const seconds = audio.currentTime || audio.duration || 0;
            audio.remove();
            stage.remove();
            timeline.remove();
            activeSpeech = null;
            completeClip(seconds);
          };
          audio.src = clip.audioUrl;
          activeSpeech.rafId = requestAnimationFrame(tickAvatar);
          audio.play().catch(fallbackLive);
          return;
        }

        if (!slide.dataset.videoPrefix) { timeline.remove(); speakText(clip); return; }
        const video = document.createElement("video");
        video.className = "narrator-video";
        video.playsInline = true;
        video.setAttribute("aria-label", "Vídeo do avatar");
        stepper.querySelector(".stepper-controls").before(timeline);
        function updateTime() {
          if (!Number.isFinite(video.duration) || video.duration <= 0) return;
          seek.disabled = false;
          seek.max = video.duration;
          seek.value = video.currentTime;
          const time = formatTime(video.currentTime) + " / " + formatTime(video.duration);
          seek.setAttribute("aria-valuetext", time);
          clock.textContent = time;
        }
        seek.oninput = () => { video.currentTime = Number(seek.value); updateTime(); };
        video.ontimeupdate = video.ondurationchange = updateTime;
        video.onplay = () => { if (activeSpeech?.video === video) button.textContent = "Pausar"; };
        video.onpause = () => { if (activeSpeech?.video === video) button.textContent = "Continuar"; };
        activeSpeech = { button, video, timeline };
        const fallback = () => {
          if (activeSpeech?.video !== video) return;
          activeSpeech = null;
          video.pause();
          video.remove();
          timeline.remove();
          button.textContent = "Parar narração";
          speakText(clip);
        };
        video.onerror = fallback;
        video.onended = () => {
          if (activeSpeech?.video !== video) return;
          const seconds = video.currentTime;
          video.remove();
          timeline.remove();
          activeSpeech = null;
          completeClip(seconds);
        };
        button.before(video);
        video.src = `${slide.dataset.videoPrefix}-c${clipIndex + 1}.mp4`;
        video.play().catch(fallback);
      }
      playClip();
    }
    speakSlide();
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
    // "code" pode ser um texto com quebras de linha ou uma lista de linhas (mais fácil de ler e editar no editor de código)
    const code = Array.isArray(data && data.code) && data.code.every((l) => typeof l === "string") ? data.code.join("\n") : data && data.code;
    if (!data || typeof code !== "string" || !Array.isArray(data.steps)) return blockError("Este bloco de código tem um erro de formato.");
    if (data.steps.length < 1) return blockError("O bloco de código precisa de pelo menos um passo.");
    const codeLines = highlightC(code);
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
    if (el.classList.contains("qt")) return mostrarQuadtree(el, n);
    if (el.classList.contains("sg")) return mostrarSegtree(el, n);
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

  // ---- Bloco "segtree": planilha com uma Segment Tree de somas; fórmulas =SOMA e edições de célula, passo a passo ----
  // { "title": "...", "coluna": "Vendas", "linhas": [{ "rotulo": "Jan", "valor": 12 }, ...],
  //   "operacoes": [{ "tipo": "soma", "de": 1, "ate": 4 }, { "tipo": "editar", "linha": 3, "valor": 11 }] }
  // "de", "ate" e "linha" contam as linhas de dados a partir de 0; na tela, a linha i aparece como a célula B(i + 2).
  const SG_LX = 76, SG_LY = 70;
  const SG_INICIO = "A Segment Tree já está montada sobre a planilha: cada nó guarda a soma de um trecho de linhas. Clique em <strong>Executar</strong> ou em <strong>Próximo passo</strong> para rodar as fórmulas e as edições.";

  function sgNos(n) {
    const nos = [];
    const visita = (no, ini, fim, d) => {
      nos.push({ no, ini, fim, d });
      if (ini === fim) return;
      const meio = Math.floor((ini + fim) / 2);
      visita(2 * no, ini, meio, d + 1);
      visita(2 * no + 1, meio + 1, fim, d + 1);
    };
    visita(1, 0, n - 1, 0);
    return nos;
  }

  function renderSegtree(source) {
    const data = parseJson(source);
    const linhas = data && Array.isArray(data.linhas) ? data.linhas : null;
    if (!linhas || linhas.length < 2 || linhas.length > 8) return blockError("Este bloco Segment Tree precisa de 2 a 8 linhas.");
    for (const l of linhas) {
      if (!l || typeof l.rotulo !== "string" || !l.rotulo.trim() || !Number.isInteger(l.valor)) return blockError("Cada linha precisa de um rótulo e de um valor inteiro.");
    }
    const n = linhas.length;
    const ops = Array.isArray(data.operacoes) ? data.operacoes : [];
    if (ops.length < 1 || ops.length > 8) return blockError("Este bloco Segment Tree precisa de 1 a 8 operações.");
    const linhaOk = (i) => Number.isInteger(i) && i >= 0 && i < n;
    for (const op of ops) {
      const ok = op && (op.tipo === "soma" ? linhaOk(op.de) && linhaOk(op.ate) && op.de <= op.ate : op.tipo === "editar" ? linhaOk(op.linha) && Number.isInteger(op.valor) : false);
      if (!ok) return blockError("Cada operação precisa ser uma soma (de, ate) ou uma edição (linha, valor) dentro da planilha.");
    }
    const title = String(data.title || "Planilha com Segment Tree");
    const coluna = String(data.coluna || "Valor");
    const nos = sgNos(n);
    const D = Math.max(...nos.map((x) => x.d));
    const W = 20 + n * SG_LX, H = 34 + D * SG_LY + 44;
    const cx = (i) => 10 + SG_LX * (i + 0.5);
    const px = (x) => (cx(x.ini) + cx(x.fim)) / 2, py = (x) => 30 + x.d * SG_LY;
    const trecho = (x) => escapeHtml(linhas[x.ini].rotulo) + (x.ini === x.fim ? "" : "–" + escapeHtml(linhas[x.fim].rotulo));
    let arestas = "", desenho = "";
    for (const x of nos) {
      if (x.no > 1) {
        const pai = nos.find((p) => p.no === Math.floor(x.no / 2));
        arestas += '<g class="rt-edge" data-no="' + x.no + '"><line x1="' + px(pai) + '" y1="' + (py(pai) + 16) + '" x2="' + px(x) + '" y2="' + (py(x) - 16) + '"></line></g>';
      }
      desenho += '<g class="rt-node sg-node' + (x.ini === x.fim ? " sg-folha" : "") + '" data-no="' + x.no + '" data-ini="' + x.ini + '" data-fim="' + x.fim + '">' +
        '<rect x="' + (px(x) - 27) + '" y="' + (py(x) - 16) + '" width="54" height="32" rx="8"></rect>' +
        '<text class="rt-name" x="' + px(x) + '" y="' + (py(x) + 5) + '">' + linhas.slice(x.ini, x.fim + 1).reduce((s, l) => s + l.valor, 0) + "</text>" +
        '<text class="rt-pref" x="' + px(x) + '" y="' + (py(x) + 29) + '">' + trecho(x) + "</text></g>";
    }
    const tabela = '<table class="rt-table sg-table"><thead><tr><th></th><th>A</th><th>B</th></tr><tr class="sg-cab"><td>1</td><td>Mês</td><td>' + escapeHtml(coluna) + "</td></tr></thead><tbody>" +
      linhas.map((l, i) => '<tr data-i="' + i + '" data-v="' + l.valor + '"><td>' + (i + 2) + "</td><td>" + escapeHtml(l.rotulo) + '</td><td class="sg-cel">' + l.valor + "</td></tr>").join("") + "</tbody></table>";
    const opsAttr = escapeHtml(JSON.stringify(ops.map((op) => (op.tipo === "soma" ? { tipo: "soma", de: op.de, ate: op.ate } : { tipo: "editar", linha: op.linha, valor: op.valor }))));
    return '<section class="roteamento sg" data-kind="segtree" data-ops="' + opsAttr + '" aria-label="' + escapeHtml(title) + '">' +
      '<p class="stepper-title">' + escapeHtml(title) + "</p>" +
      '<div class="rt-top"><div class="rt-addr"><span class="rt-lbl">Operação na planilha</span><div class="sg-formula"><span class="rt-vazio">—</span></div></div>' +
      '<div class="rt-actions"><button type="button" data-rt="play" class="rt-play" data-label="▶ Executar">▶ Executar</button><button type="button" data-rt="step">Próximo passo ›</button><button type="button" data-rt="reset">Reiniciar</button></div></div>' +
      '<div class="rt-body"><svg class="rt-tree sg-tree" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Segment Tree com as somas da planilha">' + arestas + desenho + "</svg>" +
      '<div class="rt-side">' + tabela + '<p class="rt-best">Resultado: <strong>—</strong><span class="rt-count"></span></p></div></div>' +
      '<p class="rt-msg" aria-live="polite">' + SG_INICIO + '</p><ol class="rt-log"></ol></section>';
  }

  function passosSegtree(el) {
    const rotulos = Array.from(el.querySelectorAll(".sg-table tbody tr")).map((tr) => tr.children[1].textContent);
    const cel = Array.from(el.querySelectorAll(".sg-table tbody tr")).map((tr) => Number(tr.dataset.v));
    const ops = JSON.parse(el.dataset.ops);
    const n = cel.length;
    const nos = sgNos(n);
    const porNo = new Map(nos.map((x) => [x.no, x]));
    const soma = new Map();
    const monta = (no) => { const x = porNo.get(no); const v = x.ini === x.fim ? cel[x.ini] : monta(2 * no) + monta(2 * no + 1); soma.set(no, v); return v; };
    monta(1);
    const ref = (i) => "B" + (i + 2);
    const faixa = (a, b) => (a === b ? ref(a) : ref(a) + ":" + ref(b));
    const nome = (x) => "<strong>" + escapeHtml(rotulos[x.ini]) + (x.ini === x.fim ? "" : "–" + escapeHtml(rotulos[x.fim])) + "</strong>";
    const passos = [];
    const foto = (extra) => passos.push({ soma: new Map(soma), cel: cel.slice(), ...extra });
    const total = nos.length;
    ops.forEach((op) => {
      if (op.tipo === "soma") {
        const { de: a, ate: b } = op;
        const formula = "=SOMA(" + faixa(a, b) + ")";
        const base = { formula, a, b };
        const marca = new Map();
        let acc = 0, visitados = 0;
        foto({ ...base, marca: new Map(marca), msg: "Nova fórmula: <code>" + formula + "</code>, o total de " + escapeHtml(rotulos[a]) + " a " + escapeHtml(rotulos[b]) + ". Em vez de ler as " + (b - a + 1) + " células, a planilha pergunta à árvore, começando pela raiz." });
        const consulta = (no) => {
          const x = porNo.get(no);
          visitados++;
          if (b < x.ini || x.fim < a) {
            marca.set(no, "fora");
            foto({ ...base, marca: new Map(marca), cur: no, acc, visitados, msg: "O nó " + nome(x) + " não tem nenhuma linha da fórmula: está <strong>fora</strong>. Ele é descartado inteiro, sem descer." });
            return 0;
          }
          if (a <= x.ini && x.fim <= b) {
            marca.set(no, "dentro");
            acc += soma.get(no);
            foto({ ...base, marca: new Map(marca), cur: no, acc, visitados, msg: "Todas as linhas do nó " + nome(x) + " estão na fórmula: ele está <strong>dentro</strong> e entra na conta com " + soma.get(no) + ", sem descer. Total até agora: " + acc + "." });
            return soma.get(no);
          }
          marca.set(no, "parcial");
          foto({ ...base, marca: new Map(marca), cur: no, acc, visitados, msg: "Só uma parte das linhas do nó " + nome(x) + " está na fórmula: ele é <strong>parcial</strong>, e a pergunta desce para os dois filhos." });
          return consulta(2 * no) + consulta(2 * no + 1);
        };
        const r = consulta(1);
        const usados = Array.from(marca.values()).filter((m) => m === "dentro").length;
        foto({ ...base, marca: new Map(marca), acc: r, visitados, resultado: r, msg: "<code>" + formula + "</code> = <strong>" + r + "</strong>, " + (usados === 1 ? "a soma pronta do nó vermelho" : "juntando as " + usados + " somas prontas dos nós vermelhos") + ". A árvore visitou " + visitados + " dos " + total + " nós. " +
          (visitados < b - a + 1 ? "Somando célula por célula, seriam " + (b - a + 1) + " leituras."
            : "Com só " + n + " linhas a diferença é pequena, mas com um milhão de linhas a árvore visitaria algumas dezenas de nós, em vez de ler até um milhão de células.") });
      } else {
        const { linha: i, valor } = op;
        const antes = cel[i];
        const formula = ref(i) + " ← " + valor;
        const base = { formula, edit: i };
        const caminho = new Set();
        const novos = new Set();
        foto({ ...base, caminho: new Set(caminho), novos: new Set(novos), msg: "Você digitou <strong>" + valor + "</strong> na célula " + ref(i) + " (" + escapeHtml(rotulos[i]) + "), que valia " + antes + ". Só os nós que contêm essa linha precisam ser corrigidos: o caminho da raiz até a folha." });
        let no = 1;
        for (;;) {
          const x = porNo.get(no);
          caminho.add(no);
          if (x.ini === x.fim) break;
          const meio = Math.floor((x.ini + x.fim) / 2);
          const esq = i <= meio;
          foto({ ...base, caminho: new Set(caminho), novos: new Set(novos), cur: no, msg: "O nó " + nome(x) + " contém " + escapeHtml(rotulos[i]) + ". A linha está na metade " + (esq ? "esquerda" : "direita") + ", então descemos por ali; a outra metade não muda." });
          no = esq ? 2 * no : 2 * no + 1;
        }
        cel[i] = valor;
        soma.set(no, valor);
        novos.add(no);
        foto({ ...base, caminho: new Set(caminho), novos: new Set(novos), cur: no, msg: "Na folha de " + escapeHtml(rotulos[i]) + ", o valor passa de " + antes + " para <strong>" + valor + "</strong>." });
        let mudou = 1;
        while (no > 1) {
          no = Math.floor(no / 2);
          const velho = soma.get(no);
          soma.set(no, soma.get(2 * no) + soma.get(2 * no + 1));
          novos.add(no);
          mudou++;
          foto({ ...base, caminho: new Set(caminho), novos: new Set(novos), cur: no, msg: "Subindo: o nó " + nome(porNo.get(no)) + " soma os filhos de novo, " + soma.get(2 * no) + " + " + soma.get(2 * no + 1) + " = <strong>" + soma.get(no) + "</strong> (era " + velho + ")." });
        }
        foto({ ...base, caminho: new Set(caminho), novos: new Set(novos), msg: "Edição salva: só " + mudou + " dos " + total + " nós foram recalculados. Os outros continuam certos, e qualquer fórmula <code>=SOMA</code> já usa o valor novo." });
      }
    });
    foto({ fim: true, msg: "Fim das operações. Cada fórmula e cada edição custou O(log n) passos na árvore, em vez de percorrer as linhas da planilha." });
    return passos;
  }

  function mostrarSegtree(el, n) {
    const passos = el.__rtPassos || (el.__rtPassos = passosSegtree(el));
    const k = Math.min(n, passos.length - 1);
    el.__rtPasso = k;
    const passo = k >= 0 ? passos[k] : null;
    if (!el.__sgInicial) {
      const cel = Array.from(el.querySelectorAll(".sg-table tbody tr")).map((tr) => Number(tr.dataset.v));
      const soma = new Map();
      el.querySelectorAll(".sg-node").forEach((g) => {
        let v = 0;
        for (let i = Number(g.dataset.ini); i <= Number(g.dataset.fim); i++) v += cel[i];
        soma.set(Number(g.dataset.no), v);
      });
      el.__sgInicial = { soma, cel };
    }
    const estado = passo || el.__sgInicial;
    const marca = (passo && passo.marca) || new Map();
    const caminho = (passo && passo.caminho) || new Set();
    const novos = (passo && passo.novos) || new Set();
    el.querySelectorAll(".sg-node").forEach((g) => {
      const no = Number(g.dataset.no);
      g.querySelector(".rt-name").textContent = String(estado.soma.get(no));
      const m = marca.get(no);
      g.classList.toggle("rt-on", m === "parcial" || caminho.has(no));
      g.classList.toggle("rt-cur", !!passo && passo.cur === no);
      g.classList.toggle("sg-dentro", m === "dentro");
      g.classList.toggle("sg-fora", m === "fora");
      g.classList.toggle("rt-new", novos.has(no));
    });
    el.querySelectorAll(".sg-tree .rt-edge").forEach((e) => {
      const no = Number(e.dataset.no);
      const pai = Math.floor(no / 2);
      const noCaminho = (x) => marca.has(x) || caminho.has(x);
      e.classList.toggle("rt-on", noCaminho(no) && noCaminho(pai) && marca.get(no) !== "fora");
    });
    el.querySelectorAll(".sg-table tbody tr").forEach((tr, i) => {
      tr.querySelector(".sg-cel").textContent = String(estado.cel[i]);
      tr.classList.toggle("rt-match", !!passo && passo.a !== undefined && i >= passo.a && i <= passo.b);
      tr.classList.toggle("rt-win", !!passo && passo.edit === i);
    });
    el.querySelector(".sg-formula").innerHTML = passo && passo.formula ? "<code>" + escapeHtml(passo.formula) + "</code>" : '<span class="rt-vazio">—</span>';
    el.querySelector(".rt-best strong").textContent = passo && passo.acc !== undefined ? String(passo.acc) : "—";
    el.querySelector(".rt-count").textContent = passo && passo.visitados ? " · nós visitados: " + passo.visitados : "";
    el.querySelector(".rt-msg").innerHTML = passo ? passo.msg : SG_INICIO;
    el.querySelector(".rt-log").innerHTML = passos.slice(0, Math.max(k, 0)).map((p) => "<li>" + p.msg + "</li>").join("");
    el.classList.toggle("rt-fim", !!passo && !!passo.fim);
    el.querySelector('[data-rt="step"]').disabled = !!passo && !!passo.fim;
    return !!passo && !!passo.fim;
  }

  // ---- Bloco "pratica": questões interativas sobre as árvores (o aluno clica em nós, letras ou bits) ----
  // { "tipo": "segtree", "vetor": [2, 5, 1, 4, 9, 3], "consulta": { "de": 1, "ate": 4 }, "edicao": { "pos": 2, "valor": 6 } }
  // { "tipo": "trie", "palavras": ["sol", "solo", "sal"], "busca": "so" }
  // { "tipo": "radix", "operacoes": [{ "inserir": "romano" }, { "inserir": "romance" }, { "remover": "romance" }] }
  // { "tipo": "patricia", "bits": 5, "pares": [[{ "nome": "H", "bits": "01000" }, { "nome": "J", "bits": "01010" }]],
  //   "chaves": [{ "nome": "B", "bits": "00010" }, ...], "procurada": { "nome": "G", "bits": "00111" } }
  // O bloco só fica "feito" (data-feito="true") depois que todas as etapas forem respondidas; a página usa isso para liberar o avanço.
  const PX_TIPOS = { segtree: "Segment Tree", trie: "Trie", radix: "árvore Radix", patricia: "árvore Patricia", quadtree: "QuadTree" };
  const PALAVRA = /^[a-z]{1,10}$/;

  function validaPratica(d) {
    if (!d || !PX_TIPOS[d.tipo]) return "Escolha um tipo de prática: segtree, trie, radix, patricia ou quadtree.";
    if (d.tipo === "segtree") {
      const v = d.vetor;
      if (!Array.isArray(v) || v.length < 2 || v.length > 8 || !v.every(Number.isInteger)) return "O vetor precisa ter de 2 a 8 inteiros.";
      const ok = (i) => Number.isInteger(i) && i >= 0 && i < v.length;
      if (!d.consulta || !ok(d.consulta.de) || !ok(d.consulta.ate) || d.consulta.de > d.consulta.ate) return "A consulta precisa de \"de\" e \"ate\" dentro do vetor.";
      if (!d.edicao || !ok(d.edicao.pos) || !Number.isInteger(d.edicao.valor) || d.edicao.valor === v[d.edicao.pos]) return "A edição precisa de uma posição do vetor e de um valor novo.";
    }
    if (d.tipo === "trie") {
      if (!Array.isArray(d.palavras) || d.palavras.length < 1 || d.palavras.length > 5 || !d.palavras.every((p) => PALAVRA.test(p))) return "Use de 1 a 5 palavras com letras minúsculas de a a z.";
      if (!PALAVRA.test(d.busca || "")) return "A busca precisa ser uma palavra com letras minúsculas.";
    }
    if (d.tipo === "radix") {
      if (!Array.isArray(d.operacoes) || d.operacoes.length < 2 || d.operacoes.length > 8) return "Use de 2 a 8 operações.";
      const guardadas = new Set();
      for (const op of d.operacoes) {
        const p = op && (op.inserir || op.remover);
        if (!PALAVRA.test(p || "")) return "Cada operação precisa inserir ou remover uma palavra com letras minúsculas.";
        if (op.inserir) { if (guardadas.has(p)) return "A palavra \"" + p + "\" já foi inserida."; guardadas.add(p); }
        else if (!guardadas.delete(p)) return "Só dá para remover uma palavra que está na árvore: \"" + p + "\".";
      }
    }
    if (d.tipo === "quadtree") {
      const erro = validaQuadtree({ lado: d.lado, pontos: d.pontos, consultas: d.consulta ? [d.consulta] : [] });
      if (erro) return erro;
      const n = d.novo;
      if (!n || typeof n.nome !== "string" || !n.nome.trim() || !Number.isInteger(n.x) || !Number.isInteger(n.y) || n.x < 0 || n.y < 0 || n.x >= d.lado || n.y >= d.lado) return "O ponto novo precisa de um nome e de x e y dentro do plano.";
      if (d.pontos.some((p) => p.x === n.x && p.y === n.y)) return "O ponto novo não pode repetir as coordenadas de outro.";
      if (!d.consulta) return "A prática precisa de uma consulta (x0, y0, x1, y1).";
    }
    if (d.tipo === "patricia") {
      const nb = d.bits;
      const chave = (c) => c && typeof c.nome === "string" && c.nome.trim() && typeof c.bits === "string" && BINARIO.test(c.bits) && c.bits.length === nb;
      if (!Number.isInteger(nb) || nb < 2 || nb > 8) return "Use chaves de 2 a 8 bits.";
      if (!Array.isArray(d.pares) || !d.pares.every((p) => Array.isArray(p) && p.length === 2 && chave(p[0]) && chave(p[1]) && p[0].bits !== p[1].bits)) return "Cada par precisa de duas chaves diferentes com " + nb + " bits.";
      if (!Array.isArray(d.chaves) || d.chaves.length < 2 || d.chaves.length > 8 || !d.chaves.every(chave)) return "A árvore precisa de 2 a 8 chaves com " + nb + " bits.";
      if (new Set(d.chaves.map((c) => c.bits)).size !== d.chaves.length) return "As chaves da árvore precisam ser diferentes.";
      if (!chave(d.procurada) || d.chaves.some((c) => c.bits === d.procurada.bits)) return "A chave procurada precisa ter " + nb + " bits e não estar na árvore.";
    }
    return null;
  }

  function renderPratica(source) {
    const data = parseJson(source);
    const erro = validaPratica(data);
    if (erro) return blockError("Prática: " + erro);
    const title = String(data.title || "Pratique: " + PX_TIPOS[data.tipo]);
    return '<section class="roteamento px" data-kind="pratica" data-tipo="' + data.tipo + '" data-cfg="' + escapeHtml(JSON.stringify(data)) + '" aria-label="' + escapeHtml(title) + '">' +
      '<p class="stepper-title">' + escapeHtml(title) + '</p><p class="px-cont">Questão interativa</p>' +
      '<div class="px-fig"></div><p class="px-texto">Carregando a questão…</p><div class="px-area"></div>' +
      '<p class="px-msg" aria-live="polite"></p><div class="rt-actions px-acoes"></div></section>';
  }

  // Desenho genérico de árvore (Trie e Radix): folhas em colunas, pai no meio dos filhos.
  // nó: { id, rotulo, fim, filhos: [] }; opt.cls(nó) devolve as classes extras; opt.clicavel(nó) liga o clique.
  function desenhaArv(raiz, opt) {
    const LX = opt.lx || 62, LY = 64;
    const pos = new Map();
    let folhas = 0, prof = 0;
    const mede = (n, d) => {
      prof = Math.max(prof, d);
      if (!n.filhos.length) { pos.set(n, [folhas++ * LX, d]); return; }
      n.filhos.forEach((f) => mede(f, d + 1));
      pos.set(n, [(pos.get(n.filhos[0])[0] + pos.get(n.filhos[n.filhos.length - 1])[0]) / 2, d]);
    };
    mede(raiz, 0);
    const W = Math.max(320, folhas * LX + 60), off = (W - (folhas - 1) * LX) / 2;
    const X = (n) => off + pos.get(n)[0], Y = (n) => 30 + pos.get(n)[1] * LY;
    const larg = (n) => (opt.retangulo ? Math.max(36, 11 * (n.rotulo || "raiz").length + 20) : 34);
    let arestas = "", nos = "";
    const visita = (n) => {
      for (const f of n.filhos) {
        arestas += '<g class="rt-edge' + (opt.arestaOn && opt.arestaOn(f) ? " rt-on" : "") + '"><line x1="' + X(n) + '" y1="' + (Y(n) + 17) + '" x2="' + X(f) + '" y2="' + (Y(f) - 17) + '"></line></g>';
        visita(f);
      }
      const raizNo = n === raiz;
      const cls = "rt-node" + (raizNo ? " px-raiz" : "") + (n.fim ? " rt-has" : "") + (opt.cls ? opt.cls(n) : "") + (!raizNo && opt.clicavel && opt.clicavel(n) ? " px-alvo" : "");
      const forma = opt.retangulo
        ? '<rect x="' + (X(n) - larg(n) / 2) + '" y="' + (Y(n) - 17) + '" width="' + larg(n) + '" height="34" rx="10"></rect>'
        : '<circle cx="' + X(n) + '" cy="' + Y(n) + '" r="17"></circle>';
      nos += '<g class="' + cls + '"' + (!raizNo && opt.clicavel && opt.clicavel(n) ? ' data-px-no="' + escapeHtml(String(n.id)) + '" tabindex="0" role="button" aria-label="nó ' + escapeHtml(n.rotulo) + '"' : "") + ">" + forma +
        '<text class="rt-name" x="' + X(n) + '" y="' + (Y(n) + 5) + '">' + escapeHtml(raizNo ? "raiz" : n.rotulo) + "</text>" +
        (opt.sub && opt.sub(n) ? '<text class="rt-pref" x="' + X(n) + '" y="' + (Y(n) + 30) + '">' + escapeHtml(opt.sub(n)) + "</text>" : "") + "</g>";
    };
    visita(raiz);
    return '<svg class="rt-tree" viewBox="0 0 ' + W + " " + (30 + prof * LY + 40) + '" role="img" aria-label="' + escapeHtml(opt.rotulo || "árvore") + '">' + arestas + nos + "</svg>";
  }

  function svgSegtree(n, valores, cls) {
    const nos = sgNos(n);
    const D = Math.max(...nos.map((x) => x.d));
    const W = 20 + n * SG_LX, H = 34 + D * SG_LY + 44;
    const cx = (i) => 10 + SG_LX * (i + 0.5);
    const px = (x) => (cx(x.ini) + cx(x.fim)) / 2, py = (x) => 30 + x.d * SG_LY;
    let arestas = "", desenho = "";
    for (const x of nos) {
      if (x.no > 1) {
        const pai = nos.find((p) => p.no === Math.floor(x.no / 2));
        arestas += '<g class="rt-edge"><line x1="' + px(pai) + '" y1="' + (py(pai) + 16) + '" x2="' + px(x) + '" y2="' + (py(x) - 16) + '"></line></g>';
      }
      const extra = cls(x.no);
      desenho += '<g class="rt-node sg-node' + (x.ini === x.fim ? " sg-folha" : "") + extra + '"' + (extra.includes("px-alvo") ? ' data-px-no="' + x.no + '" tabindex="0" role="button" aria-label="nó que cobre v[' + x.ini + (x.ini === x.fim ? "" : ".." + x.fim) + ']"' : "") + ">" +
        '<rect x="' + (px(x) - 27) + '" y="' + (py(x) - 16) + '" width="54" height="32" rx="8"></rect>' +
        '<text class="rt-name" x="' + px(x) + '" y="' + (py(x) + 5) + '">' + valores.get(x.no) + "</text>" +
        '<text class="rt-pref" x="' + px(x) + '" y="' + (py(x) + 29) + '">v[' + x.ini + (x.ini === x.fim ? "" : ".." + x.fim) + "]</text></g>";
    }
    return '<svg class="rt-tree" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Segment Tree">' + arestas + desenho + "</svg>";
  }

  const lista = (xs) => (xs.length < 2 ? xs.join("") : xs.slice(0, -1).join(", ") + " e " + xs[xs.length - 1]);
  const cod = (t) => "<code>" + escapeHtml(t) + "</code>";

  // Cada etapa: { tipo: "nos" | "escolha" | "letra" | "bit", texto, figura(st), depois, ... }
  function etapasSegtree(cfg) {
    const v = cfg.vetor.slice(), n = v.length;
    const nos = sgNos(n), porNo = new Map(nos.map((x) => [x.no, x]));
    const somas = (vals) => { const s = new Map(); const m = (no) => { const x = porNo.get(no); const r = x.ini === x.fim ? vals[x.ini] : m(2 * no) + m(2 * no + 1); s.set(no, r); return r; }; m(1); return s; };
    const fat = (x) => "v[" + x.ini + (x.ini === x.fim ? "" : ".." + x.fim) + "]";
    const { de: a, ate: b } = cfg.consulta;
    const dentro = [];
    const dec = (no) => { const x = porNo.get(no); if (b < x.ini || x.fim < a) return; if (a <= x.ini && x.fim <= b) { dentro.push(no); return; } dec(2 * no); dec(2 * no + 1); };
    dec(1);
    const s0 = somas(v);
    const { pos, valor } = cfg.edicao;
    const v1 = v.slice(); v1[pos] = valor;
    const s1 = somas(v1);
    const caminho = nos.filter((x) => x.ini <= pos && pos <= x.fim).map((x) => x.no);
    const marca = (st, certo, clsOk) => (no) => {
      const sel = st.sel.has(no), ok = certo.has(no);
      if (!st.resolvida) return (sel ? " px-sel" : "") + " px-alvo";
      return ok ? clsOk : sel ? " px-errado" : "";
    };
    const certo1 = new Set(dentro), certo2 = new Set(caminho);
    const intervalo = "v[" + a + (a === b ? "" : ".." + b) + "]";
    return [
      {
        tipo: "nos", correta: certo1,
        texto: "Para v = {" + v.join(", ") + "}: <strong>quais nós você usaria para somar " + cod(intervalo) + "</strong> com o menor número de nós? Clique neles (clique de novo para desmarcar) e depois em <strong>Verificar</strong>.",
        figura: (st) => svgSegtree(n, s0, marca(st, certo1, " sg-dentro")),
        checar(sel) {
          const conta = new Array(n).fill(0);
          for (const no of sel) for (let i = porNo.get(no).ini; i <= porNo.get(no).fim; i++) conta[i]++;
          const fora = [...sel].map((no) => porNo.get(no)).find((x) => x.ini < a || x.fim > b);
          if (fora) return "O nó " + cod(fat(fora)) + " tem posições fora de " + cod(intervalo) + ": a soma dele traria valores que não foram pedidos.";
          if (conta.some((c) => c > 1)) return "Alguma posição seria somada duas vezes: um dos nós escolhidos já está dentro de outro.";
          const falta = []; for (let i = a; i <= b; i++) if (!conta[i]) falta.push("v[" + i + "]");
          if (falta.length) return "Ainda faltam posições: " + lista(falta) + ".";
          return "Esses nós cobrem " + cod(intervalo) + " certinho, mas dá para usar menos: quando dois irmãos estão escolhidos, o pai deles já guarda a soma dos dois.";
        },
        depois: "Os nós " + lista(dentro.map((no) => cod(fat(porNo.get(no))))) + " cobrem exatamente " + cod(intervalo) + ", sem sobrar nem repetir posição: " + dentro.map((no) => s0.get(no)).join(" + ") + " = <strong>" + dentro.reduce((t, no) => t + s0.get(no), 0) + "</strong>. São os nós que a consulta encontra no caso <strong>dentro</strong>.",
      },
      {
        tipo: "nos", correta: certo2,
        texto: "Agora " + cod("v[" + pos + "]") + " muda de " + v[pos] + " para " + valor + ". <strong>Quais nós precisam ser atualizados?</strong> Clique neles e depois em <strong>Verificar</strong>.",
        figura: (st) => svgSegtree(n, st.resolvida ? s1 : s0, marca(st, certo2, " rt-new")),
        checar(sel) {
          const extra = [...sel].map((no) => porNo.get(no)).find((x) => !certo2.has(x.no));
          if (extra) return "O nó " + cod(fat(extra)) + " não contém a posição " + pos + ": a soma dele continua a mesma.";
          return "Ainda falta nó: todo nó cujo trecho contém a posição " + pos + " soma o valor que mudou.";
        },
        depois: "Só " + caminho.length + " nós mudam, o caminho da folha de " + cod("v[" + pos + "]") + " até a raiz: " + lista(caminho.slice().reverse().map((no) => cod(fat(porNo.get(no))) + " (" + s0.get(no) + " → " + s1.get(no) + ")")) + ". Os outros " + (nos.length - caminho.length) + " continuam certos.",
      },
    ];
  }

  // Trie: nós identificados pelo prefixo; a raiz é "".
  function trieArvore(existe, fim) {
    const mk = (p) => ({ id: p, rotulo: p.slice(-1), fim: fim.has(p), filhos: [] });
    const raiz = mk(""), por = new Map([["", raiz]]);
    [...existe].sort((x, y) => x.length - y.length || x.localeCompare(y)).forEach((p) => { if (!p) return; const n = mk(p); por.set(p, n); por.get(p.slice(0, -1)).filhos.push(n); });
    return raiz;
  }

  function etapasTrie(cfg) {
    const existe = new Set([""]), fim = new Set();
    const etapas = [];
    for (const w of cfg.palavras) {
      const antes = new Set(existe), fimAntes = new Set(fim);
      const prefixos = Array.from(w, (_, i) => w.slice(0, i + 1));
      const reuso = prefixos.filter((p) => antes.has(p)), novos = prefixos.filter((p) => !antes.has(p));
      prefixos.forEach((p) => existe.add(p)); fim.add(w);
      const depoisE = new Set(existe), depoisF = new Set(fim);
      const certo = new Set(reuso);
      const jaEra = fimAntes.has(w);
      etapas.push({
        tipo: "nos", correta: certo, nenhum: true,
        texto: "Vamos inserir " + cod(w) + ". <strong>Quais nós do caminho já existem e serão reaproveitados?</strong> Clique neles e depois em <strong>Verificar</strong>. Se nenhum for reaproveitado, clique em <strong>Nenhum nó</strong>.",
        figura: (st) => st.resolvida
          ? desenhaArv(trieArvore(depoisE, depoisF), { cls: (n) => (certo.has(n.id) ? " rt-on" : "") + (novos.includes(n.id) ? " rt-new" : ""), arestaOn: (n) => prefixos.includes(n.id), rotulo: "Trie depois da inserção" })
          : desenhaArv(trieArvore(antes, fimAntes), { cls: (n) => (st.sel.has(n.id) ? " px-sel" : ""), clicavel: () => true, rotulo: "Trie antes da inserção" }),
        checar(sel) {
          const fora = [...sel].find((p) => !certo.has(p));
          if (fora) return "O nó " + cod(fora.slice(-1)) + " (prefixo " + cod(fora) + ") não está no caminho de " + cod(w) + ": " + cod(w) + " não começa com " + cod(fora) + ".";
          return "Falta nó: o caminho de " + cod(w) + " passa pelos nós dos prefixos " + lista(reuso.map((p) => cod(p))) + ", que já existem.";
        },
        depois: (reuso.length ? "Reaproveitamos " + (reuso.length === 1 ? "o nó do prefixo " : "os nós dos prefixos ") + lista(reuso.map((p) => cod(p))) + ". " : "Nenhum nó existia no caminho. ") +
          (novos.length ? "Criamos " + (novos.length === 1 ? "o nó " : "os nós ") + lista(novos.map((p) => cod(p.slice(-1)))) + " (contorno azul)" : "Nenhum nó foi criado") +
          (jaEra ? ", e " + cod(w) + " já era palavra." : ", e o último nó passa a marcar o fim de " + cod(w) + "."),
      });
    }
    const q = cfg.busca;
    const resp = !existe.has(q) ? 2 : fim.has(q) ? 0 : 1;
    const caminhoQ = Array.from(q, (_, i) => q.slice(0, i + 1)).filter((p) => existe.has(p));
    etapas.push({
      tipo: "escolha",
      texto: "Na Trie que você montou, " + cod(q) + " é uma palavra guardada ou só um prefixo?",
      opcoes: [
        { t: "É uma palavra guardada", ok: resp === 0, por: "O caminho existe, mas olhe a marca do último nó: ele é fim de palavra?" },
        { t: "É só um prefixo de outras palavras", ok: resp === 1, por: resp === 0 ? "O último nó do caminho está marcado como fim de palavra." : "Siga as letras a partir da raiz: o caminho existe inteiro?" },
        { t: "Não aparece na Trie", ok: resp === 2, por: "Siga as letras a partir da raiz: o caminho existe inteiro." },
      ],
      figura: (st) => desenhaArv(trieArvore(existe, fim), { cls: (n) => (st.resolvida && caminhoQ.includes(n.id) ? (n.id === q && resp === 0 ? " rt-win" : " rt-on") : ""), arestaOn: (n) => st.resolvida && caminhoQ.includes(n.id), rotulo: "Trie com as palavras inseridas" }),
      depois: resp === 0 ? "O caminho " + cod(q) + " existe e o último nó é fim de palavra: " + cod(q) + " está guardada."
        : resp === 1 ? "O caminho " + cod(q) + " existe (em destaque), mas o último nó <strong>não</strong> é fim de palavra. Por isso " + cod(q) + " é só um prefixo: a busca exata devolve false, e a busca por prefixo devolve true."
        : "O caminho " + cod(q) + " não existe inteiro na Trie: nenhuma palavra começa com ele.",
    });
    return etapas;
  }

  // Radix: nós { id, rotulo, fim, filhos }; os filhos ficam em ordem alfabética.
  function etapasRadix(cfg) {
    let seq = 0;
    const raiz = { id: seq++, rotulo: "", fim: false, filhos: [] };
    const clone = (n) => ({ ...n, filhos: n.filhos.map(clone) });
    const ordena = (n) => n.filhos.sort((x, y) => x.rotulo.localeCompare(y.rotulo));
    const comum = (x, y) => { let k = 0; while (k < x.length && x[k] === y[k]) k++; return k; };
    const opt = (extra) => ({ retangulo: true, rotulo: "árvore Radix", ...extra });
    const etapas = [];
    const naoDivide = (w, depoisTxt, antes, depois, novos) => etapas.push({
      tipo: "escolha", texto: "Vamos inserir " + cod(w) + ". <strong>Algum nó precisa ser dividido?</strong>",
      opcoes: [{ t: "Sim, um rótulo precisa ser dividido", ok: false, por: "Compare " + cod(w) + " com os rótulos do caminho: algum deles coincide só pela metade?" }, { t: "Não, nenhum rótulo é cortado", ok: true }],
      figura: (st) => desenhaArv(st.resolvida ? depois : antes, opt({ cls: (n) => (st.resolvida && novos.includes(n.id) ? " rt-new" : "") })),
      depois: depoisTxt,
    });
    for (const op of cfg.operacoes) {
      if (op.inserir) {
        const w = op.inserir;
        const antes = clone(raiz);
        let at = raiz, ch = w, divisao = null;
        const novos = [];
        while (ch) {
          const f = at.filhos.find((x) => x.rotulo[0] === ch[0]);
          if (!f) { const nf = { id: seq++, rotulo: ch, fim: true, filhos: [] }; at.filhos.push(nf); ordena(at); novos.push(nf.id); ch = ""; at = null; break; }
          const k = comum(f.rotulo, ch);
          if (k < f.rotulo.length) {
            divisao = { id: f.id, rotulo: f.rotulo, k, resto: ch };
            const meio = { id: seq++, rotulo: f.rotulo.slice(0, k), fim: false, filhos: [f] };
            f.rotulo = f.rotulo.slice(k);
            at.filhos[at.filhos.indexOf(f)] = meio; ordena(at);
            novos.push(meio.id);
            at = meio; ch = ch.slice(k);
            if (ch) { const nf = { id: seq++, rotulo: ch, fim: true, filhos: [] }; meio.filhos.push(nf); ordena(meio); novos.push(nf.id); ch = ""; at = null; }
            break;
          }
          at = f; ch = ch.slice(k);
        }
        if (at) at.fim = true;
        const depois = clone(raiz);
        if (divisao) {
          const { rotulo: r, k, resto } = divisao;
          etapas.push({
            tipo: "letra", letras: Array.from(r), correta: k - 1,
            texto: "Vamos inserir " + cod(w) + ". Ela começa igual ao rótulo " + cod(r) + " (em destaque), mas não por inteiro. <strong>Depois de qual letra esse rótulo deve ser dividido?</strong> Clique na última letra que " + cod(w) + " tem em comum com ele.",
            figura: (st) => (st.resolvida
              ? desenhaArv(depois, opt({ cls: (n) => (novos.includes(n.id) ? " rt-new" : "") }))
              : desenhaArv(antes, opt({ cls: (n) => (n.id === divisao.id ? " rt-on" : "") }))),
            checar(i) {
              if (i < k - 1) return "Depois de " + cod(r.slice(0, i + 1)) + " as letras ainda são iguais: " + cod(w) + " também continua com '" + r[i + 1] + "'. Dá para dividir mais adiante.";
              return "Na letra '" + r[k] + "' o rótulo e a palavra já são diferentes (" + (resto.length > k ? "a palavra tem '" + resto[k] + "'" : "a palavra acaba antes") + "). A divisão precisa vir antes dela.";
            },
            depois: "O nó vira " + cod(r.slice(0, k)) + ", o prefixo comum, " + (resto.length > k
              ? "com os filhos " + cod(r.slice(k)) + " e " + cod(resto.slice(k)) + " (contorno azul nos nós novos)."
              : "agora fim de palavra, com o filho " + cod(r.slice(k)) + ".") + " As palavras que já estavam na árvore continuam com o mesmo caminho.",
          });
        } else if (novos.length && etapas.length) {
          naoDivide(w, "Nenhum rótulo do caminho começa com a letra que falta, então " + cod(w) + " ganha uma folha nova com o resto da chave de uma vez.", antes, depois, novos);
        } else if (!novos.length) {
          naoDivide(w, cod(w) + " termina exatamente no fim de um nó que já existe: basta marcá-lo como fim de palavra (contorno vermelho).", antes, depois, []);
        }
      } else {
        const w = op.remover;
        const antes = clone(raiz);
        const pais = [raiz];
        let at = raiz, ch = w;
        while (ch) { const f = at.filhos.find((x) => x.rotulo[0] === ch[0]); ch = ch.slice(f.rotulo.length); at = f; pais.push(f); }
        at.fim = false;
        let cand = at, liberou = false;
        if (!at.filhos.length) { const pai = pais[pais.length - 2]; pai.filhos.splice(pai.filhos.indexOf(at), 1); cand = pai; liberou = true; }
        const meio = clone(raiz);
        const umFilho = cand.filhos.length === 1, pode = cand !== raiz && umFilho && !cand.fim;
        const filhoRot = umFilho ? cand.filhos[0].rotulo : "";
        const candRot = cand.rotulo;
        const candPalavra = liberou ? w.slice(0, w.length - at.rotulo.length) : w;
        if (pode) { const f = cand.filhos[0]; cand.rotulo += f.rotulo; cand.fim = f.fim; cand.filhos = f.filhos; }
        const depois = clone(raiz);
        const candId = cand.id;
        const inicio = "Removemos " + cod(w) + (liberou ? ": a folha dela foi liberada" : ": o nó dela deixou de ser fim de palavra") + ". ";
        if (cand === raiz) continue;
        etapas.push({
          tipo: "escolha",
          texto: inicio + (umFilho
            ? "Agora o nó " + cod(candRot) + " (em destaque) tem um único filho, " + cod(filhoRot) + ". <strong>Os dois rótulos podem ser fundidos num nó só?</strong>"
            : "O nó " + cod(candRot) + " (em destaque) tem " + cand.filhos.length + " filhos. <strong>Ele precisa ser fundido com algum filho?</strong>"),
          opcoes: umFilho
            ? [{ t: "Sim, viram " + candRot + filhoRot, ok: pode, por: "Olhe a marca do nó " + candRot + ": se ele for fim de palavra, a palavra que termina nele sumiria na fusão." },
               { t: "Não, eles continuam separados", ok: !pode, por: "O nó " + candRot + " não é fim de palavra e tem um filho só: ele não separa palavra nenhuma." }]
            : [{ t: "Sim", ok: false, por: "Ele ainda tem mais de um filho: continua sendo um ponto onde as palavras se separam." }, { t: "Não", ok: true }],
          figura: (st) => desenhaArv(st.resolvida ? depois : meio, opt({ cls: (n) => (n.id === candId ? (st.resolvida && pode ? " rt-new" : " rt-on") : "") })),
          depois: pode
            ? "Sim: " + cod(candRot) + " não é fim de palavra e ficou com um filho só, então os dois viram " + cod(candRot + filhoRot) + ". A fusão é o inverso da divisão."
            : umFilho
              ? "Não: o nó " + cod(candRot) + " marca o fim da palavra " + cod(candPalavra) + ", que continua guardada. Se ele fosse fundido com " + cod(filhoRot) + ", " + cod(candPalavra) + " se perderia."
              : "Não: com " + cand.filhos.length + " filhos, o nó ainda é uma bifurcação, e a árvore continua compacta.",
        });
      }
    }
    return etapas;
  }

  function patriciaInsere(raiz, c, nb, novoId) {
    const bit = (i, b) => Number(b[i - 1]);
    if (!raiz) return { t: "e", id: novoId(), chave: c };
    let p = raiz;
    while (p.t === "i") p = bit(p.idx, c.bits) ? p.dir : p.esq;
    let i = 1;
    while (i <= nb && bit(i, c.bits) === bit(i, p.chave.bits)) i++;
    if (i > nb) return raiz;
    let pai = null, lado = null, t = raiz;
    while (t.t === "i" && t.idx < i) { pai = t; lado = bit(t.idx, c.bits) ? "dir" : "esq"; t = t[lado]; }
    const folha = { t: "e", id: novoId(), chave: c };
    const novo = { t: "i", id: novoId(), idx: i, esq: bit(i, c.bits) ? t : folha, dir: bit(i, c.bits) ? folha : t };
    if (pai === null) return novo;
    pai[lado] = novo;
    return raiz;
  }

  function etapasPatricia(cfg) {
    const nb = cfg.bits, bit = (i, b) => Number(b[i - 1]);
    const primeiroDif = (x, y) => { let i = 1; while (x[i - 1] === y[i - 1]) i++; return i; };
    const etapas = cfg.pares.map(([a, b]) => {
      const d = primeiroDif(a.bits, b.bits);
      return {
        tipo: "bit", chaves: [a, b], correta: d,
        texto: "<strong>Qual é o primeiro bit em que " + escapeHtml(a.nome) + " e " + escapeHtml(b.nome) + " diferem?</strong> Clique nele, na linha de cima. Os bits são numerados de 1 a " + nb + ", da esquerda para a direita.",
        checar(i) {
          if (a.bits[i - 1] === b.bits[i - 1]) return "No bit " + i + " as duas chaves valem " + a.bits[i - 1] + ": ele não separa " + escapeHtml(a.nome) + " de " + escapeHtml(b.nome) + ".";
          return "O bit " + i + " é diferente, mas não é o primeiro: compare os bits anteriores a ele, da esquerda para a direita.";
        },
        depois: "O primeiro bit diferente é o <strong>bit " + d + "</strong> (" + escapeHtml(a.nome) + " tem " + a.bits[d - 1] + " e " + escapeHtml(b.nome) + " tem " + b.bits[d - 1] + "). Na inserção, é esse bit que o novo nó interno testa.",
      };
    });
    let seq = 0;
    let raiz = null;
    for (const c of cfg.chaves) raiz = patriciaInsere(raiz, c, nb, () => "n" + seq++);
    const ordem = cfg.chaves.map((c) => c.bits).sort();
    let altura = 0;
    const alt = (r, d) => { altura = Math.max(altura, d); if (r.t === "i") { alt(r.esq, d + 1); alt(r.dir, d + 1); } };
    alt(raiz, 0);
    const g = cfg.procurada;
    const caminho = [];
    let p = raiz;
    const svg = (passo) => { const dz = desenhaPatricia(raiz, passo, ordem, altura); return '<svg class="rt-tree pt-tree" viewBox="' + dz.box + '" role="img" aria-label="Árvore Patricia">' + dz.svg + "</svg>"; };
    const nomes = lista(cfg.chaves.map((c) => escapeHtml(c.nome) + " = " + c.bits));
    while (p.t === "i") {
      caminho.push(p.id);
      const no = p, ate = caminho.slice(), b = bit(no.idx, g.bits);
      etapas.push({
        tipo: "escolha",
        texto: (caminho.length === 1 ? "A árvore guarda " + nomes + ". Vamos pesquisar " + escapeHtml(g.nome) + " = " + cod(g.bits) + ", que <strong>não</strong> está nela. " : "") +
          "O nó em destaque testa o <strong>bit " + no.idx + "</strong>. <strong>Para que lado a pesquisa por " + escapeHtml(g.nome) + " = " + cod(g.bits) + " segue?</strong>",
        opcoes: [{ t: "Esquerda (o bit vale 0)", ok: b === 0, por: "Conte os bits de " + g.bits + " a partir da esquerda, começando em 1: quanto vale o bit " + no.idx + "?" },
                 { t: "Direita (o bit vale 1)", ok: b === 1, por: "Conte os bits de " + g.bits + " a partir da esquerda, começando em 1: quanto vale o bit " + no.idx + "?" }],
        figura: () => svg({ caminho: ate, atual: no.id }),
        depois: "O bit " + no.idx + " de " + cod(g.bits) + " vale " + b + ": a pesquisa segue para a " + (b ? "direita" : "esquerda") + ".",
      });
      p = b ? no.dir : no.esq;
    }
    caminho.push(p.id);
    const folha = p.chave;
    const testados = new Set();
    let q = raiz; while (q.t === "i") { testados.add(q.idx); q = bit(q.idx, g.bits) ? q.dir : q.esq; }
    const difs = []; for (let i = 1; i <= nb; i++) if (g.bits[i - 1] !== folha.bits[i - 1]) difs.push(i);
    etapas.push({
      tipo: "escolha", chavesDepois: [g, folha], difs,
      texto: "A pesquisa chegou à folha " + escapeHtml(folha.nome) + " = " + cod(folha.bits) + ". Os bits testados no caminho (" + lista([...testados].sort((x, y) => x - y).map(String)) + ") combinaram. <strong>" + escapeHtml(g.nome) + " está na árvore?</strong>",
      opcoes: [
        { t: "Sim: todos os bits testados combinaram", ok: false, por: "A descida pulou alguns bits. " + escapeHtml(g.nome) + " pode ser diferente de " + escapeHtml(folha.nome) + " justamente neles." },
        { t: "Ainda não dá para saber: é preciso comparar a chave inteira com a da folha", ok: true },
        { t: "Não: a pesquisa deveria ter parado num nó interno", ok: false, por: "Na Patricia, toda pesquisa desce até uma folha; quem decide é a comparação final." },
      ],
      figura: (st) => svg({ caminho, atual: p.id, cmp: st.resolvida ? p.id : null }),
      depois: "Comparando " + escapeHtml(g.nome) + " = " + cod(g.bits) + " com " + escapeHtml(folha.nome) + " = " + cod(folha.bits) + ", eles diferem " + (difs.length === 1 ? "no bit " : "nos bits ") + lista(difs.map(String)) +
        " (em vermelho), que a descida pulou. Então " + escapeHtml(g.nome) + " <strong>não</strong> está na árvore, e só a comparação da chave inteira mostra isso.",
    });
    return etapas;
  }

  // ---- QuadTree: núcleo comum do bloco "quadtree" (aplicação) e da prática tipo "quadtree" ----
  // Cada folha guarda no máximo um ponto; o plano vai de 0 a lado − 1 em x e em y, com y para cima.
  const QT_NOMES = ["NO", "NE", "SO", "SE"];

  function qtArvore(lado) {
    let seq = 0;
    const novo = (x0, y0, l, prof) => ({ id: seq++, x0, y0, lado: l, prof, ponto: null, filhos: null });
    return { raiz: novo(0, 0, lado, 0), novo };
  }
  const qtQuad = (n, x, y) => { const m = n.lado / 2, leste = x >= n.x0 + m, norte = y >= n.y0 + m; return norte ? (leste ? 1 : 0) : (leste ? 3 : 2); };
  const qtClone = (n) => ({ ...n, filhos: n.filhos && n.filhos.map(qtClone) });
  const qtNos = (r) => { const l = []; const v = (n) => { l.push(n); if (n.filhos) n.filhos.forEach(v); }; v(r); return l; };
  const qtRegiao = (n) => "x de " + n.x0 + " a " + (n.x0 + n.lado - 1) + ", y de " + n.y0 + " a " + (n.y0 + n.lado - 1);
  const qtEncosta = (n, r) => !(n.x0 > r.x1 || n.x0 + n.lado - 1 < r.x0 || n.y0 > r.y1 || n.y0 + n.lado - 1 < r.y0);
  const qtDentro = (p, r) => p.x >= r.x0 && p.x <= r.x1 && p.y >= r.y0 && p.y <= r.y1;

  // ev(tipo, dados) recebe cada passo; motivo diz se a chamada é a reinserção do ponto antigo ou a continuação do novo
  function qtInserir(t, n, p, ev, motivo) {
    if (ev) ev("inicio", { no: n, p, motivo });
    while (n.filhos) { const q = qtQuad(n, p.x, p.y), pai = n; n = n.filhos[q]; if (ev) ev("desce", { no: n, pai, q, p }); }
    if (!n.ponto) { n.ponto = p; if (ev) ev("guarda", { no: n, p }); return; }
    const antigo = n.ponto, m = n.lado / 2;
    n.ponto = null;
    n.filhos = [t.novo(n.x0, n.y0 + m, m, n.prof + 1), t.novo(n.x0 + m, n.y0 + m, m, n.prof + 1), t.novo(n.x0, n.y0, m, n.prof + 1), t.novo(n.x0 + m, n.y0, m, n.prof + 1)];
    if (ev) ev("divide", { no: n, p, antigo });
    qtInserir(t, n, antigo, ev, "antigo");
    qtInserir(t, n, p, ev, "continua");
  }

  // Mapa (à esquerda) e árvore (à direita) num só SVG.
  // opt: { sigla(p), noCls(n), regCls(n) (camada sobre a região de qualquer nó), ptCls(p), ret, pendente, clicavel(n) }
  function qtDesenho(raiz, lado, opt) {
    const C = Math.round(240 / lado), OX = 26, OY = 30, PL = C * lado;
    const rx = (n) => OX + C * n.x0, ry = (n) => OY + C * (lado - n.y0 - n.lado);
    const cx = (x) => OX + C * (x + 0.5), cy = (y) => OY + C * (lado - y - 0.5);
    const todos = qtNos(raiz), folhas = todos.filter((n) => !n.filhos);
    const alvo = (n) => (opt.clicavel && opt.clicavel(n) ? ' data-px-no="' + n.id + '" tabindex="0" role="button" aria-label="nó ' + qtRegiao(n) + '"' : "");
    let mapa = "";
    for (let i = 0; i < lado; i++) {
      mapa += '<text class="qt-eixo" x="' + cx(i) + '" y="' + (OY + PL + 13) + '">' + i + '</text><text class="qt-eixo" x="' + (OX - 9) + '" y="' + (cy(i) + 4) + '">' + i + "</text>";
    }
    for (const n of folhas) mapa += '<rect class="qt-reg' + (opt.clicavel && opt.clicavel(n) ? " px-alvo" : "") + '"' + alvo(n) + ' x="' + rx(n) + '" y="' + ry(n) + '" width="' + C * n.lado + '" height="' + C * n.lado + '"></rect>';
    for (const n of todos) { const c = opt.regCls ? opt.regCls(n) : ""; if (c) mapa += '<rect class="qt-camada ' + c + '" x="' + rx(n) + '" y="' + ry(n) + '" width="' + C * n.lado + '" height="' + C * n.lado + '"></rect>'; }
    mapa += '<rect class="qt-borda" x="' + OX + '" y="' + OY + '" width="' + PL + '" height="' + PL + '"></rect>';
    if (opt.ret) { const r = opt.ret; mapa += '<rect class="qt-ret" x="' + (OX + C * r.x0) + '" y="' + (OY + C * (lado - r.y1 - 1)) + '" width="' + C * (r.x1 - r.x0 + 1) + '" height="' + C * (r.y1 - r.y0 + 1) + '"></rect>'; }
    for (const n of folhas) if (n.ponto) {
      const p = n.ponto;
      mapa += '<g class="qt-pt' + (opt.ptCls ? opt.ptCls(p) : "") + '"><circle cx="' + cx(p.x) + '" cy="' + cy(p.y) + '" r="' + Math.min(10, C * 0.36) + '"></circle><text x="' + cx(p.x) + '" y="' + (cy(p.y) + 4) + '">' + escapeHtml(opt.sigla(p)) + "</text></g>";
    }
    if (opt.pendente) { const p = opt.pendente; mapa += '<g class="qt-pt qt-pendente"><circle cx="' + cx(p.x) + '" cy="' + cy(p.y) + '" r="' + Math.min(10, C * 0.36) + '"></circle><text x="' + cx(p.x) + '" y="' + (cy(p.y) + 4) + '">' + escapeHtml(opt.sigla(p)) + "</text></g>"; }
    // árvore: cada folha numa coluna, pai no meio dos filhos
    const LX = 40, LY = 58, TX = OX + PL + 44;
    const pos = new Map();
    let col = 0, prof = 0;
    const mede = (n) => { prof = Math.max(prof, n.prof); if (!n.filhos) { pos.set(n.id, TX + col++ * LX + 16); return; } n.filhos.forEach(mede); pos.set(n.id, (pos.get(n.filhos[0].id) + pos.get(n.filhos[3].id)) / 2); };
    mede(raiz);
    const ty = (n) => 34 + n.prof * LY;
    let arestas = "", nos = "";
    const visita = (n, q) => {
      if (n.filhos) n.filhos.forEach((f, i) => {
        arestas += '<g class="rt-edge' + (opt.arestaOn && opt.arestaOn(f) ? " rt-on" : "") + '"><line x1="' + pos.get(n.id) + '" y1="' + (ty(n) + 13) + '" x2="' + pos.get(f.id) + '" y2="' + (ty(f) - 13) + '"></line></g>';
        visita(f, i);
      });
      const tipo = n.filhos ? "" : n.ponto ? " qt-folha" : " qt-vazia";
      const texto = n.filhos ? (q < 0 ? "raiz" : "+") : n.ponto ? opt.sigla(n.ponto) : "·";
      nos += '<g class="rt-node' + tipo + (opt.noCls ? opt.noCls(n) : "") + (opt.clicavel && opt.clicavel(n) ? " px-alvo" : "") + '"' + alvo(n) + ">" +
        '<rect x="' + (pos.get(n.id) - 15) + '" y="' + (ty(n) - 13) + '" width="30" height="26" rx="7"></rect>' +
        '<text class="rt-name" x="' + pos.get(n.id) + '" y="' + (ty(n) + 5) + '">' + escapeHtml(texto) + "</text>" +
        (q >= 0 ? '<text class="qt-q" x="' + pos.get(n.id) + '" y="' + (ty(n) - 17) + '">' + QT_NOMES[q] + "</text>" : "") + "</g>";
    };
    visita(raiz, -1);
    const W = Math.max(TX + col * LX + 10, OX + PL + 60), H = Math.max(OY + PL + 22, 34 + prof * LY + 30);
    return '<svg class="rt-tree qt-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Mapa dividido pela QuadTree e a árvore correspondente">' + mapa + arestas + nos + "</svg>";
  }

  function qtSiglas(pontos) {
    const iniciais = pontos.map((p) => p.nome.trim()[0].toUpperCase());
    const unicas = new Set(iniciais).size === iniciais.length;
    return new Map(pontos.map((p, i) => [p, unicas ? iniciais[i] : String.fromCharCode(65 + i)]));
  }

  function validaQuadtree(d) {
    if (!d || !Number.isInteger(d.lado) || ![4, 8, 16].includes(d.lado)) return "O lado do plano precisa ser 4, 8 ou 16.";
    if (!Array.isArray(d.pontos) || d.pontos.length < 2 || d.pontos.length > 10) return "Use de 2 a 10 pontos.";
    const vistos = new Set();
    for (const p of d.pontos) {
      if (!p || typeof p.nome !== "string" || !p.nome.trim() || !Number.isInteger(p.x) || !Number.isInteger(p.y) || p.x < 0 || p.y < 0 || p.x >= d.lado || p.y >= d.lado) return "Cada ponto precisa de um nome e de x e y entre 0 e " + (d.lado - 1) + ".";
      if (vistos.has(p.x + "," + p.y)) return "Dois pontos não podem ter as mesmas coordenadas.";
      vistos.add(p.x + "," + p.y);
    }
    const ret = (r) => r && [r.x0, r.y0, r.x1, r.y1].every((v) => Number.isInteger(v) && v >= 0 && v < d.lado) && r.x0 <= r.x1 && r.y0 <= r.y1;
    if (d.consultas !== undefined && (!Array.isArray(d.consultas) || d.consultas.length > 4 || !d.consultas.every(ret))) return "Cada consulta precisa de x0 ≤ x1 e y0 ≤ y1 dentro do plano.";
    return null;
  }

  function renderQuadtree(source) {
    const data = parseJson(source);
    const erro = validaQuadtree(data);
    if (erro) return blockError("QuadTree: " + erro);
    const title = String(data.title || "Montando e consultando uma QuadTree");
    const siglas = qtSiglas(data.pontos);
    const linhas = data.pontos.map((p, i) => '<tr data-i="' + i + '"><td><strong>' + escapeHtml(siglas.get(p)) + "</strong> " + escapeHtml(p.nome) + "</td><td>(" + p.x + ", " + p.y + ")</td></tr>").join("");
    const svg = qtDesenho(qtArvore(data.lado).raiz, data.lado, { sigla: (p) => siglas.get(p) });
    return '<section class="roteamento qt" data-kind="quadtree" data-cfg="' + escapeHtml(JSON.stringify(data)) + '" aria-label="' + escapeHtml(title) + '">' +
      '<p class="stepper-title">' + escapeHtml(title) + "</p>" +
      '<div class="rt-top"><div class="rt-addr"><span class="rt-lbl">Operação</span><div class="sg-formula qt-op"><span class="rt-vazio">—</span></div></div>' +
      '<div class="rt-actions"><button type="button" data-rt="play" class="rt-play" data-label="▶ Executar">▶ Executar</button><button type="button" data-rt="step">Próximo passo ›</button><button type="button" data-rt="reset">Reiniciar</button></div></div>' +
      '<div class="qt-fig">' + svg + "</div>" +
      '<div class="qt-lado"><table class="rt-table"><thead><tr><th>Lugar</th><th>Posição</th></tr></thead><tbody>' + linhas + "</tbody></table>" +
      '<p class="rt-best">Nós na árvore: <strong>1</strong><span class="rt-count"> (só a raiz, uma folha vazia)</span></p></div>' +
      '<p class="rt-msg" aria-live="polite">' + QT_INICIO + '</p><ol class="rt-log"></ol></section>';
  }
  const QT_INICIO = "A árvore começa só com a raiz: uma folha vazia que representa o mapa inteiro. Clique em <strong>Executar</strong> ou em <strong>Próximo passo</strong> para inserir os lugares, um por vez, e depois fazer as consultas.";

  function passosQuadtree(el) {
    const cfg = JSON.parse(el.dataset.cfg);
    const siglas = qtSiglas(cfg.pontos);
    const nome = (p) => "<strong>" + escapeHtml(p.nome) + "</strong>";
    const t = qtArvore(cfg.lado);
    const passos = [];
    const foto = (extra) => passos.push({ raiz: qtClone(t.raiz), ...extra });
    cfg.pontos.forEach((p, j) => {
      qtInserir(t, t.raiz, p, (tipo, d) => {
        const q = d.p;
        const base = { linha: j, op: p.nome + " em (" + p.x + ", " + p.y + ")", foco: d.no.id };
        if (tipo === "inicio") foto({ ...base, pendente: q, msg: d.motivo === "antigo" ? "Primeiro, " + nome(q) + ", que estava na folha, é colocado de novo a partir do nó dividido." : d.motivo === "continua" ? "Agora " + nome(q) + " continua a inserção a partir do mesmo nó dividido." : "Novo lugar: " + nome(q) + ", em (" + q.x + ", " + q.y + "). Começamos pela raiz." });
        if (tipo === "desce") { const m = d.pai.lado / 2; foto({ ...base, pendente: q, msg: nome(q) + ", em (" + q.x + ", " + q.y + "), fica no quadrante <strong>" + QT_NOMES[d.q] + "</strong>: x " + (q.x >= d.pai.x0 + m ? "≥" : "<") + " " + (d.pai.x0 + m) + " e y " + (q.y >= d.pai.y0 + m ? "≥" : "<") + " " + (d.pai.y0 + m) + ". Descemos para ele (" + qtRegiao(d.no) + ")." }); }
        if (tipo === "guarda") foto({ ...base, novos: [d.no.id], msg: "A folha estava vazia: " + nome(q) + " fica guardado nela." });
        if (tipo === "divide") foto({ ...base, pendente: q, novos: d.no.filhos.map((x) => x.id), msg: "A folha já guardava " + nome(d.antigo) + ". Como cada folha guarda no máximo um lugar, ela é <strong>dividida</strong> em 4 quadrantes de lado " + d.no.lado / 2 + " (contorno azul), e " + nome(d.antigo) + " e " + nome(q) + " são distribuídos entre eles." });
      });
    });
    const total = qtNos(t.raiz).length;
    foto({ linha: cfg.pontos.length, fimIns: true, msg: "Os " + cfg.pontos.length + " lugares estão na árvore, que tem " + total + " nós. Só as regiões com lugares próximos foram divididas mais de uma vez." + ((cfg.consultas || []).length ? " Agora, as consultas." : "") });
    for (const r of cfg.consultas || []) {
      const ret = { x0: r.x0, y0: r.y0, x1: r.x1, y1: r.y1 };
      const op = "consulta: " + (r.nome || "região");
      const achados = [], fora = [], visitados = [];
      let comparados = 0;
      const base = () => ({ ret, op, achados: achados.slice(), fora: fora.slice(), visitados: visitados.slice(), comparados, linha: -1 });
      foto({ ...base(), msg: "Consulta " + (r.nome ? "“" + escapeHtml(r.nome) + "”" : "") + ": quais lugares têm x de " + r.x0 + " a " + r.x1 + " e y de " + r.y0 + " a " + r.y1 + " (retângulo tracejado)? A consulta começa pela raiz." });
      const visita = (n, q) => {
        visitados.push(n.id);
        const qual = q < 0 ? "A raiz" : "O nó " + QT_NOMES[q] + " (" + qtRegiao(n) + ")";
        if (!qtEncosta(n, ret)) { qtNos(n).forEach((x) => fora.push(x.id)); foto({ ...base(), foco: n.id, msg: qual + " <strong>não encosta</strong> no retângulo: é descartado inteiro" + (n.filhos ? ", sem olhar nenhum dos seus filhos." : ".") }); return; }
        if (!n.filhos) {
          if (n.ponto) comparados++;
          if (n.ponto && qtDentro(n.ponto, ret)) { achados.push(n.ponto.nome); foto({ ...base(), foco: n.id, msg: qual + " é uma folha com " + nome(n.ponto) + ", que está <strong>dentro</strong> do retângulo: encontrado." }); }
          else foto({ ...base(), foco: n.id, msg: qual + " encosta no retângulo, mas é uma folha " + (n.ponto ? "com " + nome(n.ponto) + ", que fica fora dele." : "vazia.") });
          return;
        }
        foto({ ...base(), foco: n.id, msg: qual + " encosta no retângulo e está " + (q < 0 ? "dividida" : "dividido") + ": a consulta olha os quatro filhos." });
        n.filhos.forEach((f, i) => visita(f, i));
      };
      visita(t.raiz, -1);
      foto({ ...base(), resultado: true, msg: "Resultado: " + (achados.length ? lista(achados.map((a) => "<strong>" + escapeHtml(a) + "</strong>")) : "nenhum lugar") + ". A consulta só comparou " + comparados + " dos " + cfg.pontos.length + " lugares com o retângulo" + (comparados < cfg.pontos.length ? ": os outros estavam em regiões descartadas inteiras." : ".") });
    }
    foto({ fim: true, linha: cfg.pontos.length, msg: "Fim. A inserção desce um caminho só, e a consulta só entra nas regiões que encostam na área procurada." });
    return { passos, siglas: new Map(cfg.pontos.map((p) => [p.nome, siglas.get(p)])), lado: cfg.lado, nomes: cfg.pontos.map((p) => p.nome) };
  }

  function mostrarQuadtree(el, n) {
    const dados = el.__rtPassos || (el.__rtPassos = passosQuadtree(el));
    const passos = dados.passos;
    const k = Math.min(n, passos.length - 1);
    el.__rtPasso = k;
    const passo = k >= 0 ? passos[k] : null;
    const sigla = (p) => dados.siglas.get(p.nome);
    if (passo) {
      const caminho = new Set();
      if (passo.foco !== undefined && !passo.ret) { const ach = (x, trilha) => { if (x.id === passo.foco) trilha.forEach((i) => caminho.add(i)); if (x.filhos) x.filhos.forEach((f) => ach(f, [...trilha, f.id])); }; ach(passo.raiz, [passo.raiz.id]); }
      const fora = new Set(passo.fora || []), visit = new Set(passo.visitados || []), achados = new Set(passo.achados || []), novos = new Set(passo.novos || []);
      el.querySelector(".qt-fig").innerHTML = qtDesenho(passo.raiz, dados.lado, {
        sigla, ret: passo.ret, pendente: passo.pendente,
        noCls: (x) => (fora.has(x.id) ? " qt-fora" : "") + (caminho.has(x.id) || (visit.has(x.id) && !fora.has(x.id)) ? " rt-on" : "") + (x.id === passo.foco ? " rt-cur" : "") + (novos.has(x.id) ? " rt-new" : "") + (x.ponto && achados.has(x.ponto.nome) ? " rt-win" : ""),
        arestaOn: (x) => caminho.has(x.id) || (visit.has(x.id) && !fora.has(x.id)),
        regCls: (x) => (x.id === passo.foco ? "qt-foco" : fora.has(x.id) && isTopoFora(passo.raiz, x, fora) ? "qt-descartado" : ""),
        ptCls: (p) => (achados.has(p.nome) ? " qt-achado" : ""),
      });
    } else el.querySelector(".qt-fig").innerHTML = qtDesenho(qtArvore(dados.lado).raiz, dados.lado, { sigla });
    const inseridos = passo ? (passo.linha < 0 ? dados.nomes.length : passo.linha) : 0;
    el.querySelectorAll(".rt-table tbody tr").forEach((tr, j) => {
      const emInsercao = !!passo && !passo.ret && j === passo.linha && !passo.fimIns && !passo.fim;
      tr.classList.toggle("rt-done", !!passo && (j < inseridos || passo.fimIns || passo.fim || !!passo.ret) && !emInsercao);
      tr.classList.toggle("rt-match", emInsercao);
      tr.classList.toggle("rt-wait", !passo || (j > inseridos && !passo.ret && !passo.fimIns && !passo.fim));
      tr.classList.toggle("rt-win", !!passo && !!passo.achados && passo.achados.includes(dados.nomes[j]));
    });
    el.querySelector(".qt-op").innerHTML = passo && passo.op ? "<code>" + escapeHtml(passo.op) + "</code>" : '<span class="rt-vazio">—</span>';
    const nosAgora = passo ? qtNos(passo.raiz).length : 1;
    el.querySelector(".rt-best").innerHTML = passo && passo.ret
      ? "Encontrados: <strong>" + (passo.achados.length ? passo.achados.map(escapeHtml).join(", ") : "—") + '</strong><span class="rt-count"> · lugares comparados: ' + passo.comparados + "</span>"
      : "Nós na árvore: <strong>" + nosAgora + '</strong><span class="rt-count">' + (nosAgora === 1 ? " (só a raiz)" : "") + "</span>";
    el.querySelector(".rt-msg").innerHTML = passo ? passo.msg : QT_INICIO;
    el.querySelector(".rt-log").innerHTML = passos.slice(0, Math.max(k, 0)).map((p) => "<li>" + p.msg + "</li>").join("");
    el.classList.toggle("rt-fim", !!passo && !!passo.fim);
    el.querySelector('[data-rt="step"]').disabled = !!passo && !!passo.fim;
    return !!passo && !!passo.fim;
  }
  // um nó descartado só ganha a camada cinza se o pai dele não foi descartado (senão a camada repetiria)
  function isTopoFora(raiz, x, fora) {
    let pai = null;
    const acha = (n) => { if (n.filhos) for (const f of n.filhos) { if (f.id === x.id) pai = n; acha(f); } };
    acha(raiz);
    return !pai || !fora.has(pai.id);
  }

  // QuadTree: quadrante do ponto novo, folha onde ele cai, o que acontece na folha cheia,
  // nós descartados pela consulta e folhas que entram na resposta.
  function etapasQuadtree(cfg) {
    const lado = cfg.lado;
    const todos = [...cfg.pontos, cfg.novo];
    const siglas = qtSiglas(todos);
    const sigla = (p) => siglas.get(p);
    const t = qtArvore(lado);
    cfg.pontos.forEach((p) => qtInserir(t, t.raiz, p));
    const antes = qtClone(t.raiz);
    const novo = cfg.novo, nomeN = "<strong>" + escapeHtml(novo.nome) + "</strong> = (" + novo.x + ", " + novo.y + ")";
    const qRaiz = qtQuad(antes, novo.x, novo.y);
    let folha = antes;
    while (folha.filhos) folha = folha.filhos[qtQuad(folha, novo.x, novo.y)];
    const ocupada = folha.ponto;
    qtInserir(t, t.raiz, novo);
    const depois = qtClone(t.raiz);
    const idsAntes = new Set(qtNos(antes).map((n) => n.id));
    const novos = qtNos(depois).filter((n) => !idsAntes.has(n.id)).map((n) => n.id);
    const ret = cfg.consulta;
    const retTxt = "x de " + ret.x0 + " a " + ret.x1 + " e y de " + ret.y0 + " a " + ret.y1;
    // nós descartados "por inteiro": não encostam no retângulo, mas o pai encosta
    const descartados = new Set(), achadas = new Set(), paiDe = new Map();
    const percorre = (n) => {
      if (!qtEncosta(n, ret)) { descartados.add(n.id); return; }
      if (!n.filhos) { if (n.ponto && qtDentro(n.ponto, ret)) achadas.add(n.id); return; }
      n.filhos.forEach((x) => { paiDe.set(x.id, n); percorre(x); });
    };
    percorre(depois);
    const porId = new Map(qtNos(depois).map((n) => [n.id, n]));
    const nomeNo = (n) => (n.prof === 0 ? "a raiz" : "o nó " + qtRegiao(n));
    const desenho = (raiz, opt) => qtDesenho(raiz, lado, { sigla, ...opt });
    const pendenteOpt = { pendente: novo };
    return [
      {
        tipo: "escolha",
        texto: "A QuadTree já guarda " + lista(cfg.pontos.map((p) => "<strong>" + escapeHtml(sigla(p)) + "</strong> = (" + p.x + ", " + p.y + ")")) + ". Vamos inserir " + nomeN + " (o ponto azul tracejado no mapa). <strong>Em que quadrante da raiz ele fica?</strong>",
        opcoes: QT_NOMES.map((q, i) => ({ t: q + (i === 0 ? " (noroeste)" : i === 1 ? " (nordeste)" : i === 2 ? " (sudoeste)" : " (sudeste)"), ok: i === qRaiz, por: "Compare com o meio do plano, " + lado / 2 + ": x " + (novo.x >= lado / 2 ? "≥" : "<") + " " + lado / 2 + " é " + (novo.x >= lado / 2 ? "leste" : "oeste") + ", e y " + (novo.y >= lado / 2 ? "≥" : "<") + " " + lado / 2 + " é " + (novo.y >= lado / 2 ? "norte" : "sul") + "." })),
        figura: (st) => desenho(antes, { ...pendenteOpt, regCls: (n) => (st.resolvida && antes.filhos && n === antes.filhos[qRaiz] ? "qt-foco" : "") }),
        depois: "x = " + novo.x + (novo.x >= lado / 2 ? " ≥ " : " < ") + lado / 2 + " e y = " + novo.y + (novo.y >= lado / 2 ? " ≥ " : " < ") + lado / 2 + ": o ponto fica no quadrante <strong>" + QT_NOMES[qRaiz] + "</strong>.",
      },
      {
        tipo: "nos", correta: new Set([folha.id]),
        texto: "<strong>Em que folha " + nomeN + " vai parar?</strong> Clique nela, no mapa ou na árvore, e depois em <strong>Verificar</strong>.",
        figura: (st) => desenho(antes, { ...pendenteOpt,
          clicavel: (n) => !st.resolvida && !n.filhos,
          regCls: (n) => (st.resolvida && n.id === folha.id ? "qt-certo" : !n.filhos && st.sel.has(n.id) ? "px-sel" : ""),
          noCls: (n) => (st.sel.has(n.id) && !st.resolvida ? " px-sel" : "") + (st.resolvida && n.id === folha.id ? " rt-on rt-cur" : "") }),
        checar(sel) {
          if (sel.size > 1) return "O ponto vai para uma folha só: escolha apenas uma.";
          const n = porId.get([...sel][0]) || qtNos(antes).find((x) => x.id === [...sel][0]);
          return "A folha escolhida cobre " + qtRegiao(n) + ", e " + escapeHtml(novo.nome) + " = (" + novo.x + ", " + novo.y + ") não está nessa região. Desça a partir da raiz escolhendo, em cada nó, o quadrante do ponto.";
        },
        depois: "A descida termina na folha que cobre " + qtRegiao(folha) + (ocupada ? ", que <strong>já guarda</strong> " + escapeHtml(sigla(ocupada)) + " = (" + ocupada.x + ", " + ocupada.y + ")." : ", que está vazia."),
      },
      {
        tipo: "escolha",
        texto: ocupada
          ? "A folha já guarda " + escapeHtml(sigla(ocupada)) + " = (" + ocupada.x + ", " + ocupada.y + "), e cada folha guarda no máximo um ponto. <strong>O que acontece ao inserir " + escapeHtml(novo.nome) + "?</strong>"
          : "A folha está vazia. <strong>O que acontece ao inserir " + escapeHtml(novo.nome) + "?</strong>",
        opcoes: ocupada
          ? [{ t: "A folha é dividida em 4 quadrantes, e os dois pontos são distribuídos entre eles", ok: true },
             { t: escapeHtml(novo.nome) + " substitui o ponto que estava na folha", ok: false, por: "Nenhum ponto pode se perder: os dois continuam na árvore." },
             { t: "A folha passa a guardar os dois pontos", ok: false, por: "Nesta QuadTree, cada folha guarda no máximo um ponto. O que a inserção faz para abrir espaço?" }]
          : [{ t: escapeHtml(novo.nome) + " fica guardado na folha, e nada é dividido", ok: true },
             { t: "A folha é dividida em 4 quadrantes", ok: false, por: "A divisão só acontece quando a folha já tem um ponto." }],
        figura: (st) => (st.resolvida ? desenho(depois, { noCls: (n) => (novos.includes(n.id) ? " rt-new" : "") }) : desenho(antes, { ...pendenteOpt, noCls: (n) => (n.id === folha.id ? " rt-on rt-cur" : "") })),
        depois: ocupada
          ? "A folha virou um nó dividido com " + (novos.length === 4 ? "4 filhos novos" : novos.length + " nós novos") + " (contorno azul), e " + escapeHtml(sigla(ocupada)) + " e " + escapeHtml(sigla(novo)) + " ficaram em folhas diferentes." + (novos.length > 4 ? " Como eles caíram de novo no mesmo quadrante, a divisão se repetiu um nível abaixo." : "")
          : escapeHtml(novo.nome) + " ficou guardado na folha.",
      },
      {
        tipo: "nos", correta: descartados,
        texto: "Agora uma consulta: quais pontos têm " + retTxt + " (retângulo tracejado)? <strong>Quais nós a consulta descarta inteiros, sem olhar nada abaixo deles?</strong> Clique nos nós da árvore (ou nas regiões do mapa) e depois em <strong>Verificar</strong>.",
        figura: (st) => desenho(depois, { ret,
          clicavel: (n) => !st.resolvida && n.prof > 0,
          regCls: (n) => (st.resolvida && descartados.has(n.id) ? "qt-descartado" : !st.resolvida && st.sel.has(n.id) && !n.filhos ? "px-sel" : ""),
          noCls: (n) => (st.sel.has(n.id) && !st.resolvida ? " px-sel" : "") + (st.resolvida && descartados.has(n.id) ? " qt-fora" : "") }),
        checar(sel) {
          for (const id of sel) {
            const n = porId.get(id);
            if (qtEncosta(n, ret)) return "A região " + qtRegiao(n) + " encosta no retângulo: a consulta precisa entrar nesse nó.";
            if (!descartados.has(id)) return "O nó " + qtRegiao(n) + " nem chega a ser visitado: um nó acima dele já foi descartado inteiro. Marque só o nó mais alto de cada parte descartada.";
          }
          return "Ainda falta nó: procure, entre os filhos dos nós que encostam no retângulo, os que ficam totalmente fora dele.";
        },
        depois: "São descartados " + lista([...descartados].map((id) => "o nó " + qtRegiao(porId.get(id)))) + ". Nenhum ponto dessas regiões é comparado com o retângulo.",
      },
      {
        tipo: "nos", correta: achadas,
        texto: "<strong>Quais folhas guardam pontos que entram na resposta da consulta?</strong> Clique nelas e depois em <strong>Verificar</strong>.",
        figura: (st) => desenho(depois, { ret,
          clicavel: (n) => !st.resolvida && !n.filhos,
          regCls: (n) => (descartados.has(n.id) && (!paiDe.get(n.id) || !descartados.has(paiDe.get(n.id).id)) ? "qt-descartado" : !st.resolvida && st.sel.has(n.id) ? "px-sel" : ""),
          noCls: (n) => (descartados.has(n.id) || [...descartados].some((d) => qtNos(porId.get(d)).some((x) => x.id === n.id)) ? " qt-fora" : "") + (st.sel.has(n.id) && !st.resolvida ? " px-sel" : "") + (st.resolvida && achadas.has(n.id) ? " rt-win" : ""),
          ptCls: (p) => (st.resolvida && qtDentro(p, ret) ? " qt-achado" : "") }),
        checar(sel) {
          for (const id of sel) {
            const n = porId.get(id);
            if (!n.ponto) return "A folha que cobre " + qtRegiao(n) + " está vazia.";
            if (!qtDentro(n.ponto, ret)) return escapeHtml(sigla(n.ponto)) + " = (" + n.ponto.x + ", " + n.ponto.y + ") fica fora do retângulo, mesmo que a região da folha encoste nele.";
          }
          return "Ainda falta folha: confira cada ponto que está dentro do retângulo.";
        },
        depois: "A resposta é " + lista([...achadas].map((id) => "<strong>" + escapeHtml(sigla(porId.get(id).ponto)) + "</strong>")) + ". A consulta só comparou com o retângulo os pontos das folhas que encostam nele.",
      },
    ];
  }

  const PX_ETAPAS = { segtree: etapasSegtree, trie: etapasTrie, radix: etapasRadix, patricia: etapasPatricia, quadtree: etapasQuadtree };

  function iniciarPratica(el) {
    if (el.__px) return;
    let cfg;
    try { cfg = JSON.parse(el.dataset.cfg); } catch { return; }
    el.__px = { etapas: PX_ETAPAS[cfg.tipo](cfg), etapa: 0, sel: new Set(), resolvida: false, revelada: false, tentou: false, escolha: null, msg: "", ok: false };
    mostrarPratica(el);
  }

  const linhaBits = (c, opt) => '<div class="px-bits"><span class="px-nome">' + escapeHtml(c.nome) + "</span>" + Array.from(c.bits, (b, i) => {
    const n = i + 1, cls = "rt-bit" + ((opt.dif || []).includes(n) ? " pt-dif" : "") + (opt.marcado === n ? " px-marcado" : "");
    return opt.clicavel ? '<button type="button" class="' + cls + '" data-px-bit="' + n + '" title="bit ' + n + '">' + b + "</button>" : '<span class="' + cls + '" title="bit ' + n + '">' + b + "</span>";
  }).join("") + "</div>";

  function mostrarPratica(el) {
    const st = el.__px, e = st.etapas[st.etapa], total = st.etapas.length;
    const ultima = st.etapa === total - 1;
    el.querySelector(".px-cont").textContent = "Questão " + (st.etapa + 1) + " de " + total;
    el.querySelector(".px-fig").innerHTML = e.figura ? e.figura(st) : "";
    el.querySelector(".px-texto").innerHTML = e.texto;
    let area = "";
    if (e.tipo === "escolha") {
      area = '<div class="px-opcoes">' + e.opcoes.map((o, i) => '<button type="button" data-px-op="' + i + '" class="px-op' +
        (st.resolvida && o.ok ? " px-certa" : st.escolha === i && !o.ok ? " px-errada" : "") + '"' + (st.resolvida ? " disabled" : "") + ">" + escapeHtml(o.t) + "</button>").join("") + "</div>";
      if (st.resolvida && e.chavesDepois) area += '<div class="px-chaves">' + e.chavesDepois.map((c) => linhaBits(c, { dif: e.difs })).join("") + "</div>";
    } else if (e.tipo === "letra") {
      area = '<div class="px-letras" role="group" aria-label="Letras do rótulo">' + e.letras.map((l, i) => '<button type="button" data-px-letra="' + i + '" class="px-letra' +
        (st.resolvida && i === e.correta ? " px-certa" : st.escolha === i && i !== e.correta ? " px-errada" : "") + (st.resolvida && i > e.correta ? " px-corte" : "") + '"' + (st.resolvida ? " disabled" : "") + ">" + escapeHtml(l) + "</button>").join("") + "</div>";
    } else if (e.tipo === "bit") {
      const [a, b] = e.chaves;
      area = '<div class="px-chaves">' + linhaBits(a, { clicavel: !st.resolvida, dif: st.resolvida ? [e.correta] : [], marcado: st.escolha }) + linhaBits(b, { dif: st.resolvida ? [e.correta] : [] }) + "</div>";
    }
    el.querySelector(".px-area").innerHTML = area;
    const msg = el.querySelector(".px-msg");
    msg.innerHTML = st.resolvida ? (st.revelada ? "<strong>Resposta:</strong> " : "<strong>Correto!</strong> ") + (typeof e.depois === "string" ? e.depois : "") : st.msg;
    msg.className = "px-msg" + (st.resolvida ? " px-ok" : st.msg ? " px-erro" : "");
    const botoes = [];
    if (!st.resolvida && e.tipo === "nos") {
      botoes.push('<button type="button" data-px="verificar">Verificar</button>');
      if (e.nenhum) botoes.push('<button type="button" data-px="nenhum">Nenhum nó</button>');
    }
    if (!st.resolvida && st.tentou) botoes.push('<button type="button" data-px="revelar">Ver resposta</button>');
    if (st.resolvida && !ultima) botoes.push('<button type="button" data-px="proxima" class="rt-play">Próxima questão ›</button>');
    if (st.resolvida && ultima) botoes.push('<span class="px-fim">Prática concluída ✓</span>');
    botoes.push('<button type="button" data-px="recomecar">Recomeçar</button>');
    el.querySelector(".px-acoes").innerHTML = botoes.join("");
    const feito = st.resolvida && ultima;
    if (feito && el.dataset.feito !== "true") {
      el.dataset.feito = "true";
      el.dispatchEvent(new CustomEvent("pratica-feita", { bubbles: true }));
    }
  }

  function resolverPratica(el, revelada) {
    const st = el.__px, e = st.etapas[st.etapa];
    st.resolvida = true; st.revelada = revelada; st.msg = "";
    if (e.tipo === "nos") st.sel = new Set(e.correta);
    if (e.tipo === "escolha" && revelada) st.escolha = null;
  }

  function acaoPratica(el, alvo) {
    const st = el.__px;
    if (!st) return;
    const e = st.etapas[st.etapa];
    const erro = (m) => { st.tentou = true; st.msg = m; };
    if (alvo.dataset.pxNo !== undefined && e.tipo === "nos" && !st.resolvida) {
      const id = /^\d+$/.test(alvo.dataset.pxNo) && e.correta.size && typeof [...e.correta][0] === "number" ? Number(alvo.dataset.pxNo) : alvo.dataset.pxNo;
      if (st.sel.has(id)) st.sel.delete(id); else st.sel.add(id);
      st.msg = "";
    } else if (alvo.dataset.pxOp !== undefined && !st.resolvida) {
      const i = Number(alvo.dataset.pxOp);
      st.escolha = i;
      if (e.opcoes[i].ok) resolverPratica(el, false); else erro(e.opcoes[i].por || "Ainda não. Observe a figura e tente de novo.");
    } else if ((alvo.dataset.pxLetra !== undefined || alvo.dataset.pxBit !== undefined) && !st.resolvida) {
      const i = Number(alvo.dataset.pxLetra ?? alvo.dataset.pxBit);
      st.escolha = i;
      if (i === e.correta) resolverPratica(el, false); else erro(e.checar(i));
    } else {
      const acao = alvo.dataset.px;
      if (acao === "verificar" || acao === "nenhum") {
        if (acao === "nenhum") st.sel = new Set();
        const certo = st.sel.size === e.correta.size && [...st.sel].every((x) => e.correta.has(x));
        if (certo) resolverPratica(el, false); else erro(st.sel.size === 0 && e.correta.size ? (e.nenhum ? "Há nós que já existem no caminho dessa palavra." : "Selecione pelo menos um nó.") : e.checar(st.sel));
      } else if (acao === "revelar") resolverPratica(el, true);
      else if (acao === "proxima") Object.assign(st, { etapa: st.etapa + 1, sel: new Set(), resolvida: false, revelada: false, tentou: false, escolha: null, msg: "" });
      else if (acao === "recomecar") {
        Object.assign(st, { etapa: 0, sel: new Set(), resolvida: false, revelada: false, tentou: false, escolha: null, msg: "" });
      } else return;
    }
    mostrarPratica(el);
    if (alvo.dataset.pxNo !== undefined) { const igual = el.querySelector('[data-px-no="' + alvo.dataset.pxNo + '"]'); if (igual) igual.focus({ preventScroll: true }); }
  }

  // ---- Widgets interativos de "Registros de tamanho fixo" (tópico 6 de AEDS II) ----
  // Blocos: registro, alinhamento, rrn, blocos. Cada um recebe um JSON (ver docs/guia-e-modelo-markdown.md).
  // O renderizador só emite uma "casca" com a configuração em data-cfg; iniciarWidgets() monta a parte
  // interativa depois que a página é inserida (assim o HTML passa pelo DOMPurify sem perder nada).

  // ---- contas puras (testadas em tests/renderer.test.js) ----
  function calcCampo(valor, bytes) {
    // quantos bytes do texto cabem no campo; o que passa do limite é "cortado"
    const enc = new TextEncoder();
    const cels = [];
    let usados = 0;
    let corte = "";
    let cortando = false;
    for (const ch of Array.from(String(valor))) {
      const n = enc.encode(ch).length;
      if (cortando || usados + n > bytes) { cortando = true; corte += ch; continue; }
      for (let k = 0; k < n; k++) cels.push({ ch, cont: k > 0 });
      usados += n;
    }
    return { cels, usados, corte };
  }

  function calcStruct(campos, ordem) {
    // cada campo começa num múltiplo do próprio alinhamento; o tamanho final é múltiplo do maior alinhamento
    let off = 0;
    let maior = 1;
    let soma = 0;
    const itens = [];
    for (const i of ordem) {
      const c = campos[i];
      const pad = (c.align - (off % c.align)) % c.align;
      if (pad) itens.push({ pad });
      itens.push({ campo: i, bytes: c.bytes, off: off + pad });
      off += pad + c.bytes;
      soma += c.bytes;
      if (c.align > maior) maior = c.align;
    }
    const fim = (maior - (off % maior)) % maior;
    if (fim) itens.push({ pad: fim, fim: true });
    return { itens, soma, sizeof: off + fim, padding: off + fim - soma };
  }

  function melhorOrdem(campos) {
    let melhor = null;
    const usa = (ordem, resto) => {
      if (!resto.length) {
        const r = calcStruct(campos, ordem);
        if (melhor === null || r.sizeof < melhor.sizeof) melhor = { ordem: ordem.slice(), sizeof: r.sizeof };
        return;
      }
      resto.forEach((x, k) => usa(ordem.concat(x), resto.filter((_, j) => j !== k)));
    };
    usa([], campos.map((_, i) => i));
    return melhor.ordem;
  }

  function calcOffset(cab, tam, rrn) { return cab + rrn * tam; }

  function calcBlocos(B, R, N, espalhada) {
    const fb = Math.floor(B / R);
    const out = { fb, sobra: fb ? B - fb * R : B, blocos: [], divididos: 0, cabe: fb > 0 };
    if (!espalhada) {
      if (!fb) return out;
      const nb = Math.ceil(N / fb);
      for (let b = 0; b < nb; b++) {
        const qtd = Math.min(fb, N - b * fb);
        const segs = [];
        for (let k = 0; k < qtd; k++) segs.push({ rec: b * fb + k, bytes: R });
        if (B - qtd * R) segs.push({ livre: B - qtd * R, sobra: qtd === fb });
        out.blocos.push(segs);
      }
    } else {
      const total = N * R;
      const nb = Math.ceil(total / B);
      for (let b = 0; b < nb; b++) {
        const ini = b * B;
        const fim = Math.min(total, ini + B);
        const segs = [];
        for (let p = ini; p < fim;) {
          const rec = Math.floor(p / R);
          const q = Math.min(fim, (rec + 1) * R);
          segs.push({ rec, bytes: q - p, cont: p > rec * R, corta: q < (rec + 1) * R });
          p = q;
        }
        if (fim - ini < B) segs.push({ livre: B - (fim - ini), sobra: false });
        out.blocos.push(segs);
      }
      for (let rec = 0; rec < N; rec++) {
        if (Math.floor((rec * R) / B) !== Math.floor((rec * R + R - 1) / B)) out.divididos++;
      }
    }
    return out;
  }

  function fmtNum(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0"); }

  // ---- as quatro "cascas" ----
  function cascaRg(tipo, data, cfg, erro) {
    const titulo = String(data.title || "");
    return '<section class="rg rg-' + tipo + '" data-kind="' + tipo + '" data-cfg="' + escapeHtml(JSON.stringify(cfg)) + '" aria-label="' + escapeHtml(titulo) + '">' +
      (titulo ? '<p class="stepper-title">' + escapeHtml(titulo) + "</p>" : "") +
      (data.dica ? '<p class="rg-dica">' + renderInline(String(data.dica)) + "</p>" : "") +
      '<div class="rg-app"><p class="rg-dica">Carregando…</p></div></section>';
  }

  function renderRegistro(source) {
    const data = parseJson(source);
    const campos = data && data.campos;
    if (!Array.isArray(campos) || campos.length < 1 || campos.length > 5) return blockError("O bloco registro precisa de 1 a 5 campos.");
    for (const c of campos) {
      if (!c || typeof c.nome !== "string" || !c.nome.trim() || !Number.isInteger(c.bytes) || c.bytes < 2 || c.bytes > 64) {
        return blockError("Cada campo do bloco registro precisa de um nome e de um tamanho (2 a 64 bytes).");
      }
    }
    const cfg = { campos: campos.map((c) => ({ nome: c.nome, bytes: c.bytes, valor: String(c.valor || "") })), milhao: data.milhao !== false };
    return cascaRg("registro", data, cfg);
  }

  function renderAlinhamento(source) {
    const data = parseJson(source);
    const campos = data && data.campos;
    if (!Array.isArray(campos) || campos.length < 2 || campos.length > 6) return blockError("O bloco alinhamento precisa de 2 a 6 campos.");
    for (const c of campos) {
      if (!c || typeof c.decl !== "string" || !c.decl.trim() || !Number.isInteger(c.bytes) || c.bytes < 1 || ![1, 2, 4, 8].includes(c.align)) {
        return blockError("Cada campo do bloco alinhamento precisa de decl, bytes e align (1, 2, 4 ou 8).");
      }
    }
    const cfg = { campos: campos.map((c) => ({ decl: c.decl, bytes: c.bytes, align: c.align })) };
    return cascaRg("alinhamento", data, cfg);
  }

  function renderRrn(source) {
    const data = parseJson(source);
    if (!data || typeof data !== "object") return blockError("Este bloco rrn tem um erro de formato.");
    const cab = data.cab === undefined ? 8 : data.cab;
    const tam = data.tam === undefined ? 70 : data.tam;
    const n = data.n === undefined ? 8 : data.n;
    if (!Number.isInteger(cab) || cab < 0 || cab > 4096 || !Number.isInteger(tam) || tam < 1 || tam > 4096 || !Number.isInteger(n) || n < 3 || n > 12) {
      return blockError("O bloco rrn precisa de cab (0 a 4096), tam (1 a 4096) e n (3 a 12).");
    }
    return cascaRg("rrn", data, { cab, tam, n, rrn: Math.min(Number.isInteger(data.rrn) ? Math.max(data.rrn, 0) : 3, n - 1) });
  }

  function renderBlocosWidget(source) {
    const data = parseJson(source);
    if (!data || typeof data !== "object") return blockError("Este bloco blocos tem um erro de formato.");
    const B = data.bloco === undefined ? 200 : data.bloco;
    const R = data.registro === undefined ? 70 : data.registro;
    const N = data.registros === undefined ? 5 : data.registros;
    if (!Number.isInteger(B) || B < 100 || B > 400 || !Number.isInteger(R) || R < 20 || R > 150 || !Number.isInteger(N) || N < 3 || N > 12) {
      return blockError("O bloco blocos precisa de bloco (100 a 400), registro (20 a 150) e registros (3 a 12).");
    }
    return cascaRg("blocos", data, { B, R, N, espalhada: data.espalhada === true });
  }


  // ---- contas dos exercícios interativos (testadas em tests/renderer.test.js) ----
  function lerNumero(txt) {
    // aceita "13 938", "13.938" e "1,5"; devolve null quando não é número
    let t = String(txt).replace(/[\s\u00a0]/g, "");
    if (!t) return null;
    if (/^-?\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, "");
    t = t.replace(",", ".");
    if (!/^-?\d+(\.\d+)?$/.test(t)) return null;
    return Number(t);
  }

  function calcDimensionamento(valores, bytes) {
    // precisa = bytes do maior valor; corta = primeiro valor que não cabe; sobra = bytes sem uso no maior valor
    const enc = new TextEncoder();
    let precisa = 0;
    let corta = null;
    for (const v of valores) {
      const n = enc.encode(String(v)).length;
      if (n > precisa) precisa = n;
      if (n > bytes && corta === null) corta = v;
    }
    return { precisa, corta, sobra: bytes - precisa };
  }

  function ordemEmbaralhada(n, semente) {
    // permutação fixa (igual em toda visita) que nunca devolve a ordem certa
    const p = Array.from({ length: n }, (_, i) => i);
    let s = (semente * 9301 + 49297) % 233280;
    for (let i = n - 1; i > 0; i--) {
      s = (s * 9301 + 49297) % 233280;
      const j = s % (i + 1);
      [p[i], p[j]] = [p[j], p[i]];
    }
    if (p.every((v, i) => v === i)) p.push(p.shift());
    return p;
  }

  function prefixoCerto(escolhidos) {
    // quantos passos, do início, já estão na posição certa
    let k = 0;
    while (k < escolhidos.length && escolhidos[k] === k) k++;
    return k;
  }

  // ---- Exercícios interativos (bloco "desafio") ----
  // Cinco tipos: calculo (campos numéricos), struct (reordenar), campos (dimensionar), ordem (sequenciar)
  // e classificar (uma opção por situação). Ao acertar aparece a resolução; ao errar, só uma dica.
  const DESAFIO_TIPOS = ["calculo", "struct", "campos", "ordem", "classificar"];

  function listaTextos(v) {
    if (typeof v === "string" && v.trim()) return [v];
    if (Array.isArray(v) && v.length && v.every((t) => typeof t === "string" && t.trim())) return v.slice();
    return null;
  }

  function camposStructValidos(campos) {
    return Array.isArray(campos) && campos.length >= 2 && campos.length <= 6 && campos.every((c) =>
      c && typeof c.decl === "string" && c.decl.trim() && Number.isInteger(c.bytes) && c.bytes >= 1 && [1, 2, 4, 8].includes(c.align));
  }

  function renderDesafio(source) {
    const data = parseJson(source);
    if (!data || typeof data !== "object" || !DESAFIO_TIPOS.includes(data.tipo)) {
      return blockError("O bloco desafio precisa de um tipo: " + DESAFIO_TIPOS.join(", ") + ".");
    }
    const resolucao = listaTextos(data.resolucao);
    if (!resolucao) return blockError("O bloco desafio precisa de uma resolucao: um texto ou uma lista de textos.");
    const falha = (m) => blockError("Desafio " + data.tipo + ": " + m);
    const cfg = { tipo: data.tipo, enunciado: typeof data.enunciado === "string" ? data.enunciado : "", resolucao };

    if (data.tipo === "calculo") {
      const cs = data.campos;
      if (!Array.isArray(cs) || cs.length < 1 || cs.length > 5) return falha("use de 1 a 5 campos.");
      if (!cs.every((c) => c && typeof c.rotulo === "string" && c.rotulo.trim() && Number.isFinite(c.resposta))) return falha("cada campo precisa de rotulo e de uma resposta numérica.");
      cfg.campos = cs.map((c) => ({
        rotulo: c.rotulo,
        resposta: c.resposta,
        unidade: typeof c.unidade === "string" ? c.unidade : "",
        dica: typeof c.dica === "string" ? c.dica : "",
        dicas: Array.isArray(c.dicas) ? c.dicas.filter((d) => d && Number.isFinite(d.valor) && typeof d.texto === "string").map((d) => ({ valor: d.valor, texto: d.texto })) : [],
      }));
      const f = data.figura;
      if (f !== undefined) {
        if (!f || typeof f !== "object") return falha("a figura tem um erro de formato.");
        if (f.tipo === "rrn") {
          if (!Number.isInteger(f.cab) || f.cab < 0 || f.cab > 4096 || !Number.isInteger(f.tam) || f.tam < 1 || f.tam > 4096 || !Number.isInteger(f.n) || f.n < 3 || f.n > 12 || !Number.isInteger(f.rrn) || f.rrn < 0 || f.rrn >= f.n) {
            return falha("a figura rrn precisa de cab, tam, n (3 a 12) e rrn (0 a n-1).");
          }
          cfg.figura = { tipo: "rrn", cab: f.cab, tam: f.tam, n: f.n, rrn: f.rrn, legenda: typeof f.legenda === "string" ? f.legenda : "" };
        } else if (f.tipo === "blocos") {
          if (!Number.isInteger(f.bloco) || f.bloco < 100 || f.bloco > 400 || !Number.isInteger(f.registro) || f.registro < 20 || f.registro > 150 || !Number.isInteger(f.registros) || f.registros < 3 || f.registros > 12) {
            return falha("a figura blocos precisa de bloco (100 a 400), registro (20 a 150) e registros (3 a 12).");
          }
          cfg.figura = { tipo: "blocos", bloco: f.bloco, registro: f.registro, registros: f.registros, espalhada: f.espalhada === true, legenda: typeof f.legenda === "string" ? f.legenda : "" };
        } else if (f.tipo === "struct") {
          if (!camposStructValidos(f.campos)) return falha("a figura struct precisa de 2 a 6 campos com decl, bytes e align.");
          cfg.figura = { tipo: "struct", campos: f.campos.map((c) => ({ decl: c.decl, bytes: c.bytes, align: c.align })), legenda: typeof f.legenda === "string" ? f.legenda : "" };
        } else return falha("a figura precisa ser do tipo rrn, blocos ou struct.");
      }
    } else if (data.tipo === "struct") {
      if (!camposStructValidos(data.campos)) return falha("use de 2 a 6 campos com decl, bytes e align (1, 2, 4 ou 8).");
      if (!Number.isInteger(data.meta) || data.meta < 1) return falha("a meta (sizeof desejado) precisa ser um inteiro.");
      const campos = data.campos.map((c) => ({ decl: c.decl, bytes: c.bytes, align: c.align }));
      if (calcStruct(campos, melhorOrdem(campos)).sizeof > data.meta) return falha("a meta é menor que o melhor sizeof possível.");
      cfg.campos = campos;
      cfg.meta = data.meta;
    } else if (data.tipo === "campos") {
      const cs = data.campos;
      if (!Array.isArray(cs) || cs.length < 1 || cs.length > 4) return falha("use de 1 a 4 campos.");
      for (const c of cs) {
        if (!c || typeof c.nome !== "string" || !c.nome.trim() || !Array.isArray(c.valores) || c.valores.length < 1 || c.valores.length > 4 || !c.valores.every((v) => typeof v === "string" && v.trim())) {
          return falha("cada campo precisa de nome e de 1 a 4 valores de exemplo.");
        }
        if (c.bytes !== undefined && (!Number.isInteger(c.bytes) || c.bytes < 2 || c.bytes > 64)) return falha("o tamanho inicial vai de 2 a 64 bytes.");
      }
      if (data.folga !== undefined && (!Number.isInteger(data.folga) || data.folga < 0 || data.folga > 8)) return falha("a folga vai de 0 a 8 bytes.");
      cfg.campos = cs.map((c) => ({ nome: c.nome, valores: c.valores.slice(), bytes: c.bytes === undefined ? 20 : c.bytes }));
      cfg.folga = data.folga === undefined ? 2 : data.folga;
    } else if (data.tipo === "ordem") {
      const ps = data.passos;
      if (!Array.isArray(ps) || ps.length < 3 || ps.length > 8 || !ps.every((p) => typeof p === "string" && p.trim())) return falha("use de 3 a 8 passos, escritos na ordem certa.");
      cfg.passos = ps.slice();
      cfg.perm = ordemEmbaralhada(ps.length, String(data.title || "").length + ps.length);
    } else if (data.tipo === "classificar") {
      const ops = data.opcoes, its = data.itens;
      if (!Array.isArray(ops) || ops.length < 2 || ops.length > 3 || !ops.every((o) => typeof o === "string" && o.trim())) return falha("use 2 ou 3 opções.");
      if (!Array.isArray(its) || its.length < 2 || its.length > 6 || !its.every((it) => it && typeof it.texto === "string" && it.texto.trim() && Number.isInteger(it.resposta) && it.resposta >= 0 && it.resposta < ops.length)) {
        return falha("use de 2 a 6 itens, cada um com texto e resposta (posição da opção certa).");
      }
      cfg.opcoes = ops.slice();
      cfg.itens = its.map((it) => ({ texto: it.texto, resposta: it.resposta, dica: typeof it.dica === "string" ? it.dica : "" }));
    }
    return cascaRg("desafio", data, cfg);
  }

  // ---- montagem do DOM ----
  function mk(tag, cls, texto) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (texto !== undefined) e.textContent = texto;
    return e;
  }

  function celula(cls, texto) { return mk("span", "rg-cel " + cls, texto); }

  function memoriaStruct(r, campos) {
    // faixa de bytes da struct (campos coloridos e preenchimento em vermelho) e a régua numerada
    const mem = mk("div", "rg-mem");
    mem.setAttribute("role", "img");
    mem.setAttribute("aria-label", "Memória da struct: " + r.sizeof + " bytes, " + r.padding + " de preenchimento");
    for (const it of r.itens) {
      if (it.pad) {
        for (let k = 0; k < it.pad; k++) mem.append(celula("rg-pad", "pad"));
      } else {
        const c = campos[it.campo];
        for (let k = 0; k < it.bytes; k++) mem.append(celula("rg-c" + (it.campo % 4), k === 0 ? c.decl.replace(/^\w+\s+/, "").replace(/\[.*$/, "") : ""));
      }
    }
    const escala = mk("div", "rg-escala");
    for (let b = 0; b < r.sizeof; b++) escala.append(mk("span", "", b % 4 === 0 ? String(b) : ""));
    return { mem, escala };
  }

  function desenharBlocosArea(area, r) {
    area.replaceChildren();
    r.blocos.forEach((segs, b) => {
      const linha = mk("div", "rg-bloco");
      linha.append(mk("span", "rg-bnome", "bloco " + b));
      const barra = mk("div", "rg-bbarra");
      for (const s of segs) {
        const seg = mk("span", "rg-seg");
        if (s.livre !== undefined) {
          seg.classList.add(s.sobra ? "rg-sobra" : "rg-livre");
          seg.textContent = s.sobra ? "sobra " + s.livre : "vazio";
          seg.style.flex = s.livre + " 1 0";
        } else {
          seg.classList.add("rg-c" + (s.rec % 4));
          if (s.cont) seg.classList.add("rg-cortaE");
          if (s.corta) seg.classList.add("rg-cortaD");
          seg.textContent = "R" + s.rec;
          seg.style.flex = s.bytes + " 1 0";
        }
        barra.append(seg);
      }
      linha.append(barra);
      area.append(linha);
    });
  }

  function iniciarRegistro(el, cfg) {
    const app = el.querySelector(".rg-app");
    app.replaceChildren();
    const st = { bytes: cfg.campos.map((c) => c.bytes), valor: cfg.campos.map((c) => c.valor) };
    el.__rg = st;
    cfg.campos.forEach((c, i) => {
      const row = mk("div", "rg-row");
      row.dataset.i = String(i);
      const head = mk("div", "rg-head");
      head.append(mk("span", "rg-nome rg-c" + (i % 4), c.nome));
      const texto = mk("input", "rg-texto");
      texto.type = "text"; texto.value = c.valor; texto.dataset.rg = "texto"; texto.dataset.i = String(i);
      texto.autocomplete = "off"; texto.spellcheck = false;
      texto.setAttribute("aria-label", "Valor do campo " + c.nome);
      const slide = mk("label", "rg-slide", "tamanho ");
      const rng = mk("input");
      rng.type = "range"; rng.min = "4"; rng.max = String(Math.max(40, Math.ceil(c.bytes * 1.5)));
      rng.value = String(c.bytes); rng.dataset.rg = "tam"; rng.dataset.i = String(i);
      rng.setAttribute("aria-label", "Tamanho do campo " + c.nome + " em bytes");
      slide.append(rng, mk("output", "rg-tamval"));
      head.append(texto, slide);
      row.append(head, mk("div", "rg-cells"), mk("p", "rg-nota"));
      app.append(row);
    });
    app.append(mk("div", "rg-resumo"));
    app.querySelector(".rg-resumo").setAttribute("aria-live", "polite");
    atualizarRegistro(el, cfg);
  }

  function atualizarRegistro(el, cfg) {
    const st = el.__rg;
    let usados = 0;
    let total = 0;
    let cortou = false;
    cfg.campos.forEach((c, i) => {
      const r = calcCampo(st.valor[i], st.bytes[i]);
      const row = el.querySelector('.rg-row[data-i="' + i + '"]');
      const cels = row.querySelector(".rg-cells");
      cels.replaceChildren();
      for (const k of r.cels) cels.append(celula("rg-c" + (i % 4) + (k.cont ? " rg-cont" : ""), k.cont ? "" : k.ch === " " ? "\u00b7" : k.ch));
      for (let k = r.usados; k < st.bytes[i]; k++) cels.append(celula("rg-vazio"));
      row.querySelector(".rg-tamval").textContent = st.bytes[i] + " bytes (do byte " + total + " ao " + (total + st.bytes[i] - 1) + ")";
      const nota = row.querySelector(".rg-nota");
      nota.textContent = r.corte ? "⚠ cortado: “" + r.corte + "” não coube no campo" : r.usados + " de " + st.bytes[i] + " bytes usados · " + (st.bytes[i] - r.usados) + " sem uso";
      nota.classList.toggle("rg-corte", !!r.corte);
      if (r.corte) cortou = true;
      usados += r.usados;
      total += st.bytes[i];
    });
    const desp = total - usados;
    const pct = total ? Math.round((desp * 100) / total) : 0;
    const resumo = el.querySelector(".rg-resumo");
    resumo.replaceChildren();
    const barra = mk("div", "rg-barra");
    const cheio = mk("span");
    cheio.style.width = 100 - pct + "%";
    barra.append(cheio);
    const linha = mk("p", "rg-linha");
    linha.innerHTML = "<strong>" + usados + "</strong> de <strong>" + total + "</strong> bytes guardam dado · <strong class=\"rg-ruim\">" + desp + " bytes (" + pct + "%)</strong> são fragmentação interna";
    resumo.append(barra, linha);
    if (cfg.milhao) {
      const m = mk("p", "rg-linha");
      m.innerHTML = "Com 1 milhão de registros: <strong class=\"rg-ruim\">" + fmtNum(desp) + " MB</strong> desperdiçados";
      resumo.append(m);
    }
    if (cortou) resumo.append(mk("p", "rg-aviso", "Há dado cortado. Aumente o campo ou use um valor menor."));
  }

  function iniciarAlinhamento(el, cfg) {
    el.__rg = { ordem: cfg.campos.map((_, i) => i) };
    desenharAlinhamento(el, cfg);
  }

  function desenharAlinhamento(el, cfg) {
    const ordem = el.__rg.ordem;
    const r = calcStruct(cfg.campos, ordem);
    const app = el.querySelector(".rg-app");
    app.replaceChildren();
    const lista = mk("ol", "rg-ordem");
    ordem.forEach((idx, pos) => {
      const li = mk("li", "rg-c" + (idx % 4));
      li.append(mk("code", "", cfg.campos[idx].decl + ";"));
      const sobe = mk("button", "rg-mini", "↑");
      sobe.type = "button"; sobe.dataset.rg = "sobe"; sobe.dataset.i = String(pos); sobe.disabled = pos === 0;
      sobe.setAttribute("aria-label", "Subir " + cfg.campos[idx].decl);
      const desce = mk("button", "rg-mini", "↓");
      desce.type = "button"; desce.dataset.rg = "desce"; desce.dataset.i = String(pos); desce.disabled = pos === ordem.length - 1;
      desce.setAttribute("aria-label", "Descer " + cfg.campos[idx].decl);
      li.append(sobe, desce);
      lista.append(li);
    });
    const { mem, escala } = memoriaStruct(r, cfg.campos);
    const info = mk("p", "rg-linha");
    info.innerHTML = "soma dos campos: <strong>" + r.soma + "</strong> · <code>sizeof</code>: <strong class=\"" + (r.padding ? "rg-ruim" : "rg-bom") + "\">" + r.sizeof + "</strong> bytes · preenchimento: <strong>" + r.padding + "</strong>";
    const msg = mk("p", "rg-msg", r.padding
      ? "Os bytes vermelhos (pad) são preenchimento: o compilador os coloca para alinhar cada campo. Tente outra ordem."
      : "Sem preenchimento! O sizeof é igual à soma dos campos.");
    msg.classList.toggle("rg-ok", !r.padding);
    const acoes = mk("div", "rg-acoes");
    const dica = mk("button", "rg-btn", "Mostrar uma boa ordem");
    dica.type = "button"; dica.dataset.rg = "melhor";
    const zera = mk("button", "rg-btn rg-sec", "Reiniciar");
    zera.type = "button"; zera.dataset.rg = "zera";
    acoes.append(dica, zera);
    app.append(lista, mem, escala, info, msg, acoes);
  }

  function iniciarRrn(el, cfg) {
    const app = el.querySelector(".rg-app");
    app.replaceChildren();
    el.__rg = { rrn: cfg.rrn, grande: false };
    const faixa = mk("div", "rg-faixa");
    faixa.setAttribute("role", "group");
    faixa.setAttribute("aria-label", "Registros do arquivo");
    const cab = mk("span", "rg-rec rg-cabec");
    cab.append(mk("b", "", "cab"), mk("small", "", "0"));
    faixa.append(cab);
    for (let i = 0; i < cfg.n; i++) {
      const b = mk("button", "rg-rec");
      b.type = "button"; b.dataset.rg = "rrn"; b.dataset.i = String(i);
      b.append(mk("b", "", "R" + i), mk("small", "", String(calcOffset(cfg.cab, cfg.tam, i))));
      b.setAttribute("aria-label", "Registro de RRN " + i);
      faixa.append(b);
    }
    faixa.append(mk("span", "rg-rec rg-mais", "…"));
    const rng = mk("input", "rg-rrnslide");
    rng.type = "range"; rng.min = "0"; rng.max = String(cfg.n - 1); rng.value = String(cfg.rrn);
    rng.dataset.rg = "rrnslide"; rng.setAttribute("aria-label", "RRN procurado");
    const formula = mk("p", "rg-formula");
    const codigo = mk("p", "rg-fseek");
    const lanes = mk("div", "rg-lanes");
    const seq = mk("div", "rg-lane rg-seq");
    const dir = mk("div", "rg-lane rg-dir");
    for (const l of [seq, dir]) { l.append(mk("span", "rg-lbl"), mk("div", "rg-mini-faixa"), mk("p", "rg-conta")); }
    seq.querySelector(".rg-lbl").textContent = "Sequencial";
    dir.querySelector(".rg-lbl").textContent = "Direto (com RRN)";
    for (const l of [seq, dir]) for (let i = 0; i < cfg.n; i++) l.querySelector(".rg-mini-faixa").append(mk("span", "rg-quad"));
    lanes.append(seq, dir);
    const acoes = mk("div", "rg-acoes");
    const grande = mk("button", "rg-btn", "E se o RRN fosse 5 000 000?");
    grande.type = "button"; grande.dataset.rg = "grande";
    acoes.append(grande);
    app.append(faixa, rng, formula, codigo, lanes, acoes);
    app.querySelector(".rg-lanes").setAttribute("aria-live", "polite");
    atualizarRrn(el, cfg);
  }

  function atualizarRrn(el, cfg) {
    const st = el.__rg;
    const rrn = st.grande ? 5000000 : st.rrn;
    const off = calcOffset(cfg.cab, cfg.tam, rrn);
    const app = el.querySelector(".rg-app");
    app.classList.toggle("rg-grande", st.grande);
    app.querySelectorAll(".rg-faixa .rg-rec[data-i]").forEach((b) => {
      const i = Number(b.dataset.i);
      b.classList.toggle("rg-sel", !st.grande && i === st.rrn);
      b.classList.toggle("rg-antes", !st.grande && i < st.rrn);
    });
    app.querySelector(".rg-rrnslide").value = String(st.rrn);
    app.querySelector(".rg-rrnslide").disabled = st.grande;
    app.querySelector(".rg-formula").innerHTML = "offset = <span class=\"rg-t0\">" + fmtNum(cfg.cab) + "</span> + <span class=\"rg-t1\">" + fmtNum(rrn) + "</span> × <span class=\"rg-t2\">" + fmtNum(cfg.tam) + "</span> = <strong>" + fmtNum(off) + "</strong>" +
      "<small>cabeçalho + RRN × tamanho</small>";
    app.querySelector(".rg-fseek").innerHTML = "<code>fseek(f, " + fmtNum(off) + ", SEEK_SET);</code>";
    const seq = app.querySelector(".rg-seq");
    const dir = app.querySelector(".rg-dir");
    seq.querySelectorAll(".rg-quad").forEach((q, i) => { q.className = "rg-quad" + (!st.grande && i < st.rrn ? " rg-lido" : !st.grande && i === st.rrn ? " rg-alvo" : ""); });
    dir.querySelectorAll(".rg-quad").forEach((q, i) => { q.className = "rg-quad" + (!st.grande && i === st.rrn ? " rg-alvo" : ""); });
    seq.querySelector(".rg-conta").innerHTML = "<strong class=\"rg-ruim\">" + fmtNum(rrn) + "</strong> registros lidos só para chegar lá";
    dir.querySelector(".rg-conta").innerHTML = "<strong class=\"rg-bom\">0</strong> registros lidos antes · <strong>1</strong> <code>fseek</code>";
    const g = app.querySelector('[data-rg="grande"]');
    g.textContent = st.grande ? "Voltar ao exemplo pequeno" : "E se o RRN fosse 5 000 000?";
  }

  function iniciarBlocos(el, cfg) {
    const app = el.querySelector(".rg-app");
    app.replaceChildren();
    el.__rg = { B: cfg.B, R: cfg.R, espalhada: cfg.espalhada };
    const ctrl = mk("div", "rg-ctrl");
    const mkSlide = (rotulo, chave, min, max, valor) => {
      const l = mk("label", "rg-slide", rotulo + " ");
      const r = mk("input");
      r.type = "range"; r.min = String(min); r.max = String(max); r.step = "10"; r.value = String(valor);
      r.dataset.rg = chave; r.setAttribute("aria-label", rotulo + " em bytes");
      l.append(r, mk("output", "rg-tamval"));
      return l;
    };
    ctrl.append(mkSlide("bloco", "B", 100, 400, cfg.B), mkSlide("registro", "R", 20, 150, cfg.R));
    const modo = mk("div", "rg-modo");
    modo.setAttribute("role", "group");
    modo.setAttribute("aria-label", "Organização");
    for (const [v, t] of [["nao", "Não espalhada"], ["sim", "Espalhada"]]) {
      const b = mk("button", "rg-btn rg-sec", t);
      b.type = "button"; b.dataset.rg = "modo"; b.dataset.v = v;
      modo.append(b);
    }
    ctrl.append(modo);
    app.append(ctrl, mk("div", "rg-area"), mk("div", "rg-nums"), mk("p", "rg-msg"));
    app.querySelector(".rg-nums").setAttribute("aria-live", "polite");
    atualizarBlocos(el, cfg);
  }

  function atualizarBlocos(el, cfg) {
    const st = el.__rg;
    const r = calcBlocos(st.B, st.R, cfg.N, st.espalhada);
    const app = el.querySelector(".rg-app");
    const sliders = app.querySelectorAll(".rg-slide");
    sliders[0].querySelector("output").textContent = st.B + " bytes";
    sliders[1].querySelector("output").textContent = st.R + " bytes";
    app.querySelectorAll('[data-rg="modo"]').forEach((b) => {
      const on = (b.dataset.v === "sim") === st.espalhada;
      b.classList.toggle("rg-on", on);
      b.setAttribute("aria-pressed", String(on));
    });
    desenharBlocosArea(app.querySelector(".rg-area"), r);
    const nums = app.querySelector(".rg-nums");
    nums.replaceChildren();
    const item = (rot, val, cls) => { const d = mk("div", "rg-num"); d.append(mk("strong", cls || "", String(val)), mk("span", "", rot)); return d; };
    nums.append(
      item("registros por bloco (fator de bloco)", r.fb),
      item("bytes de sobra por bloco", st.espalhada ? 0 : r.sobra, !st.espalhada && r.sobra ? "rg-ruim" : "rg-bom"),
      item("blocos usados", r.cabe || st.espalhada ? r.blocos.length : "—"),
      item("registros em 2 blocos", st.espalhada ? r.divididos : 0, st.espalhada && r.divididos ? "rg-ruim" : "rg-bom")
    );
    const msg = app.querySelector(".rg-msg");
    msg.classList.remove("rg-ok");
    if (!r.cabe && !st.espalhada) msg.textContent = "O registro é maior que o bloco: não cabe! Só a organização espalhada resolve.";
    else if (st.espalhada) msg.textContent = r.divididos ? "Espalhada: não sobra espaço, mas " + r.divididos + " registro(s) ficam em dois blocos, e ler cada um custa duas leituras." : "Espalhada: aqui nenhum registro foi dividido.";
    else msg.textContent = r.sobra ? "Não espalhada: cada registro fica inteiro em um bloco, mas sobram " + r.sobra + " bytes em cada bloco cheio." : "A divisão é exata: não sobra nada!";
  }

  // ---- bloco "delimitacao": o mesmo registro guardado de cinco formas (registros de tamanho variável) ----
  const DELIM_FORMAS = [
    ["fixo", "Tamanho fixo"],
    ["sep", "Separadores ; e #"],
    ["pregistro", "Prefixo no registro"],
    ["pcampo", "Prefixo em cada campo"],
    ["kv", "keyword=value"]
  ];

  function nBytes(texto) { return new TextEncoder().encode(String(texto)).length; }

  function celsTexto(texto, campo, tipo) {
    const enc = new TextEncoder();
    const out = [];
    for (const ch of Array.from(String(texto))) {
      const n = enc.encode(ch).length;
      for (let k = 0; k < n; k++) out.push({ t: tipo || "dado", ch, campo, cont: k > 0 });
    }
    return out;
  }

  function celsPrefixo(valor, tam) {
    const out = [];
    for (let k = 0; k < tam; k++) out.push({ t: "pref", ch: k === 0 ? String(valor) : "", cont: k > 0 });
    return out;
  }

  // Monta o registro na forma escolhida e simula como um leitor ingênuo o interpretaria.
  function calcDelimitacao(forma, valores, nomes, tams) {
    const n = valores.length;
    const cels = [];
    const avisos = [];
    const dados = valores.reduce((s, v) => s + nBytes(v), 0);
    let leitura = null;
    if (forma === "fixo") {
      valores.forEach((v, i) => {
        const r = calcCampo(v, tams[i]);
        for (const c of r.cels) cels.push({ t: "dado", ch: c.ch, campo: i, cont: c.cont });
        for (let k = r.usados; k < tams[i]; k++) cels.push({ t: "vazio" });
        if (r.corte) avisos.push("“" + r.corte + "” não coube no campo " + nomes[i] + " (" + tams[i] + " bytes) e foi cortado.");
      });
    } else if (forma === "sep" || forma === "kv") {
      const kv = forma === "kv";
      valores.forEach((v, i) => {
        if (kv) cels.push(...celsTexto(nomes[i] + "=", i, "chave"));
        cels.push(...celsTexto(v, i));
        cels.push({ t: "sep", ch: i === n - 1 ? "#" : ";" });
      });
      const texto = valores.map((v, i) => (kv ? nomes[i] + "=" : "") + v).join(";") + "#";
      const campos = texto.slice(0, texto.indexOf("#")).split(";");
      leitura = { campos, ok: campos.length === n && campos.every((c, i) => c === (kv ? nomes[i] + "=" : "") + valores[i]) };
    } else if (forma === "pregistro") {
      cels.push(...celsPrefixo(nBytes(valores.join(";")), 2));
      valores.forEach((v, i) => {
        cels.push(...celsTexto(v, i));
        if (i < n - 1) cels.push({ t: "sep", ch: ";" });
      });
      const campos = valores.join(";").split(";");
      leitura = { campos, ok: campos.length === n && campos.every((c, i) => c === valores[i]) };
    } else {
      valores.forEach((v, i) => {
        cels.push(...celsPrefixo(nBytes(v), 1));
        cels.push(...celsTexto(v, i));
      });
    }
    // Um ; ou # dentro do dado é indistinguível de um separador para quem lê: marca esses bytes como conflito.
    const perigoso = forma === "sep" || forma === "kv" ? /[;#]/ : forma === "pregistro" ? /;/ : null;
    if (perigoso) for (const x of cels) if (x.t === "dado" && perigoso.test(x.ch)) x.conflito = true;
    return { cels, total: cels.length, dados, avisos, leitura };
  }

  function renderDelimitacao(source) {
    const data = parseJson(source);
    const campos = data && data.campos;
    if (!Array.isArray(campos) || campos.length < 2 || campos.length > 4) return blockError("O bloco delimitacao precisa de 2 a 4 campos.");
    for (const c of campos) {
      if (!c || typeof c.nome !== "string" || !c.nome.trim() || /[=;#]/.test(c.nome)) {
        return blockError("Cada campo do bloco delimitacao precisa de um nome (sem =, ; ou #).");
      }
    }
    const padrao = [30, 20, 20, 20];
    const tams = Array.isArray(data.tamanhos) ? data.tamanhos : padrao.slice(0, campos.length);
    if (tams.length !== campos.length || !tams.every((t) => Number.isInteger(t) && t >= 2 && t <= 64)) {
      return blockError("O bloco delimitacao precisa de um tamanho (2 a 64) para cada campo em tamanhos.");
    }
    const forma = data.forma === undefined ? "sep" : data.forma;
    if (!DELIM_FORMAS.some(([k]) => k === forma)) return blockError("A forma inicial do bloco delimitacao não existe.");
    const cfg = { campos: campos.map((c) => ({ nome: c.nome, valor: String(c.valor || "").slice(0, 40) })), tamanhos: tams, forma };
    return cascaRg("delimitacao", data, cfg);
  }

  function iniciarDelim(el, cfg) {
    const app = el.querySelector(".rg-app");
    app.replaceChildren();
    el.__rg = { valor: cfg.campos.map((c) => c.valor), forma: cfg.forma };
    cfg.campos.forEach((c, i) => {
      const row = mk("div", "rg-head");
      row.append(mk("span", "rg-nome rg-c" + (i % 4), c.nome));
      const texto = mk("input", "rg-texto");
      texto.type = "text"; texto.value = c.valor; texto.maxLength = 40;
      texto.dataset.rg = "texto"; texto.dataset.i = String(i);
      texto.autocomplete = "off"; texto.spellcheck = false;
      texto.setAttribute("aria-label", "Valor do campo " + c.nome);
      row.append(texto);
      app.append(row);
    });
    const modo = mk("div", "rg-modo rg-dformas");
    modo.setAttribute("role", "group");
    modo.setAttribute("aria-label", "Forma de guardar o registro");
    for (const [v, t] of DELIM_FORMAS) {
      const b = mk("button", "rg-btn rg-sec", t);
      b.type = "button"; b.dataset.rg = "forma"; b.dataset.v = v;
      modo.append(b);
    }
    const area = mk("div", "rg-cells rg-dcells");
    area.setAttribute("role", "img");
    const legenda = mk("p", "rg-dleg");
    for (const [cls, t] of [["rg-c0", "dado"], ["rg-sep", "separador"], ["rg-conflito", "separador dentro do dado"], ["rg-pref", "prefixo de tamanho"], ["rg-chave", "nome do campo"], ["rg-vazio", "sem uso"]]) {
      legenda.append(celula(cls, ""), document.createTextNode(" " + t + "  "));
    }
    app.append(modo, area, legenda, mk("p", "rg-linha rg-dtotal"), mk("div", "rg-dtab"), mk("p", "rg-msg rg-dmsg"));
    app.querySelector(".rg-dtotal").setAttribute("aria-live", "polite");
    app.querySelector(".rg-dmsg").setAttribute("aria-live", "polite");
    atualizarDelim(el, cfg);
  }

  function atualizarDelim(el, cfg) {
    const st = el.__rg;
    const nomes = cfg.campos.map((c) => c.nome);
    const r = calcDelimitacao(st.forma, st.valor, nomes, cfg.tamanhos);
    el.querySelectorAll('[data-rg="forma"]').forEach((b) => {
      const on = b.dataset.v === st.forma;
      b.classList.toggle("rg-on", on);
      b.setAttribute("aria-pressed", String(on));
    });
    const area = el.querySelector(".rg-dcells");
    area.replaceChildren();
    const cls = { dado: (c) => "rg-c" + (c.campo % 4) + (c.cont ? " rg-cont" : "") + (c.conflito ? " rg-conflito" : ""), sep: () => "rg-sep", pref: (c) => "rg-pref" + (c.cont ? " rg-cont" : ""), chave: () => "rg-chave" + (c.cont ? " rg-cont" : ""), vazio: () => "rg-vazio" };
    for (const c of r.cels) area.append(celula(cls[c.t](c), c.cont || c.t === "vazio" ? "" : c.ch === " " ? "\u00b7" : c.ch));
    area.setAttribute("aria-label", "Registro na forma “" + DELIM_FORMAS.find(([k]) => k === st.forma)[1] + "”: " + r.total + " bytes");
    const total = el.querySelector(".rg-dtotal");
    total.replaceChildren();
    const extra = r.total - r.dados;
    const forte = (txt, c) => { const s = mk("strong", c || "", String(txt)); return s; };
    total.append(forte(r.total), " bytes no arquivo para guardar ", forte(r.dados), " bytes de dado · ", forte(extra, extra > r.dados ? "rg-ruim" : ""), " bytes a mais (separadores, prefixos, nomes ou espaço sem uso)");
    const tab = el.querySelector(".rg-dtab");
    tab.replaceChildren();
    const todas = DELIM_FORMAS.map(([k, t]) => ({ k, t, r: calcDelimitacao(k, st.valor, nomes, cfg.tamanhos) }));
    const maior = Math.max(...todas.map((x) => x.r.total), 1);
    for (const x of todas) {
      const linha = mk("div", "rg-dlin" + (x.k === st.forma ? " rg-dsel" : ""));
      const barra = mk("span", "rg-dbarra");
      const cheio = mk("span");
      cheio.style.width = Math.round((x.r.total * 100) / maior) + "%";
      barra.append(cheio);
      linha.append(mk("span", "rg-dnome", x.t), barra, mk("span", "rg-dbytes", x.r.total + " bytes"));
      tab.append(linha);
    }
    const msg = el.querySelector(".rg-dmsg");
    msg.classList.remove("rg-ok");
    const lista = (campos) => campos.map((c) => "“" + c + "”").join(", ");
    if (r.avisos.length) msg.textContent = "⚠ " + r.avisos.join(" ");
    else if (r.leitura && !r.leitura.ok) msg.textContent = "⚠ O separador apareceu dentro do dado! Um leitor que procura " + (st.forma === "pregistro" ? "o ;" : "o ; e o #") + " entenderia " + r.leitura.campos.length + " campo(s): " + lista(r.leitura.campos) + ", em vez dos " + cfg.campos.length + " campos que você digitou. Experimente o prefixo em cada campo.";
    else if (st.forma === "pcampo" && st.valor.some((v) => /[;#]/.test(v))) { msg.textContent = "Com o prefixo em cada campo, ; e # dentro do dado não atrapalham: o leitor lê exatamente o tamanho indicado."; msg.classList.add("rg-ok"); }
    else if (st.forma === "fixo") msg.textContent = "No tamanho fixo cada campo reserva o espaço máximo, usando ou não. Quanto mais curto o dado, maior o desperdício.";
    else if (st.forma === "pregistro") msg.textContent = "O prefixo de 2 bytes diz quantos bytes de dado vêm a seguir; os campos ainda precisam de ; entre eles. Dica: digite um ; em algum campo.";
    else if (st.forma === "pcampo") msg.textContent = "Cada campo começa com 1 byte que diz o seu tamanho (de 0 a 255). Dica: digite um ; ou # em algum campo e compare com os separadores.";
    else msg.textContent = st.forma === "kv" ? "Cada campo carrega o próprio nome (nome=valor): ocupa mais espaço, mas o registro se explica sozinho. Dica: digite um ; em algum campo." : "Os campos terminam em ; e o registro em #. Dica: digite um ; ou # em algum campo.";
  }

  // ---- bloco "leituraprefixo": arquivo de registros com prefixo de 2 bytes e a leitura passo a passo ----
  function calcArquivoPrefixo(textos) {
    let off = 0;
    const regs = textos.map((texto) => {
      const tam = nBytes(texto);
      const r = { texto, tam, ini: off, dados: off + 2, fim: off + 2 + tam };
      off = r.fim;
      return r;
    });
    return { regs, total: off };
  }

  // Passos de leitura do registro "alvo": sem índice (pulando de prefixo em prefixo) ou com índice de offsets.
  function calcLeitura(textos, alvo, modo) {
    const { regs } = calcArquivoPrefixo(textos);
    const passos = [];
    let c = { prefixos: 0, saltos: 0, lidos: 0, pulados: 0 };
    const add = (cab, msg, marca, delta) => {
      const d = delta || {};
      c = { prefixos: c.prefixos + (d.prefixos || 0), saltos: c.saltos + (d.saltos || 0), lidos: c.lidos + (d.lidos || 0), pulados: c.pulados + (d.pulados || 0) };
      passos.push({ cab, msg, marca: marca || null, ...c });
    };
    const faixa = (r) => "bytes " + r.ini + " e " + (r.ini + 1);
    if (modo === "indice") {
      add(0, "Antes de tudo, uma varredura montou o índice de byte offsets: [" + regs.map((r) => r.ini).join(", ") + "]. Ele guarda o byte onde cada registro começa e é pequeno o bastante para ficar na memória. Queremos o registro " + alvo + ".");
      add(regs[alvo].ini, "fseek(f, indice[" + alvo + "], SEEK_SET): um único salto leva a cabeça direto ao byte " + regs[alvo].ini + ". Nenhum registro anterior foi lido.", null, { saltos: 1 });
    } else {
      add(0, "Abrimos o arquivo e voltamos ao início (rewind): a cabeça de leitura está no byte 0. Queremos o registro " + alvo + ", mas sem índice não há conta que leve até ele.");
      for (let i = 0; i < alvo; i++) {
        const r = regs[i];
        add(r.dados, "fread: lemos o prefixo do registro " + i + " (" + faixa(r) + "). Ele vale " + r.tam + ": o registro tem " + r.tam + " bytes de dado.", { t: "lido", de: r.ini, ate: r.dados }, { prefixos: 1 });
        add(r.fim, "fseek(f, " + r.tam + ", SEEK_CUR): pulamos os " + r.tam + " bytes de dado sem lê-los. A cabeça vai para o byte " + r.fim + ", onde começa o registro " + (i + 1) + ".", { t: "pulado", de: r.dados, ate: r.fim }, { saltos: 1, pulados: r.tam });
      }
    }
    const a = regs[alvo];
    add(a.dados, "Chegamos ao registro " + alvo + " (byte " + a.ini + "). fread do prefixo (" + faixa(a) + "): vale " + a.tam + ", então sabemos quantos bytes ler.", { t: "lido", de: a.ini, ate: a.dados }, { prefixos: 1 });
    add(a.fim, "fread de " + a.tam + " bytes: lemos o registro " + alvo + " inteiro, “" + a.texto + "”. Pronto!", { t: "lido", de: a.dados, ate: a.fim }, { lidos: a.tam });
    return passos;
  }

  function renderLeituraPrefixo(source) {
    const data = parseJson(source);
    const regs = data && data.registros;
    if (!Array.isArray(regs) || regs.length < 2 || regs.length > 5 || !regs.every((r) => typeof r === "string" && r.trim())) {
      return blockError("O bloco leituraprefixo precisa de 2 a 5 registros em texto.");
    }
    const alvo = data.alvo === undefined ? regs.length - 1 : data.alvo;
    if (!Number.isInteger(alvo) || alvo < 0 || alvo >= regs.length) return blockError("O alvo do bloco leituraprefixo precisa ser o número de um registro.");
    const modo = data.modo === undefined ? "sem" : data.modo;
    if (modo !== "sem" && modo !== "indice") return blockError("O modo do bloco leituraprefixo é sem ou indice.");
    return cascaRg("leituraprefixo", data, { registros: regs.map((r) => r.slice(0, 40)), alvo, modo });
  }

  function iniciarLeitura(el, cfg) {
    const app = el.querySelector(".rg-app");
    app.replaceChildren();
    el.__rg = { textos: cfg.registros.slice(), alvo: cfg.alvo, modo: cfg.modo, passo: 0 };
    cfg.registros.forEach((t, i) => {
      const row = mk("div", "rg-head");
      row.append(mk("span", "rg-nome rg-c" + (i % 4), "registro " + i));
      const texto = mk("input", "rg-texto");
      texto.type = "text"; texto.value = t; texto.maxLength = 40;
      texto.dataset.rg = "texto"; texto.dataset.i = String(i);
      texto.autocomplete = "off"; texto.spellcheck = false;
      texto.setAttribute("aria-label", "Texto do registro " + i);
      row.append(texto);
      app.append(row);
    });
    const grupo = (rotulo, itens, chave) => {
      const g = mk("div", "rg-modo rg-dformas");
      g.setAttribute("role", "group");
      g.setAttribute("aria-label", rotulo);
      for (const [v, t] of itens) {
        const b = mk("button", "rg-btn rg-sec", t);
        b.type = "button"; b.dataset.rg = chave; b.dataset.v = String(v);
        g.append(b);
      }
      return g;
    };
    app.append(
      grupo("Registro a ler", cfg.registros.map((_, i) => [i, "Ler o registro " + i]), "alvo"),
      grupo("Como achar o registro", [["sem", "Sem índice (pular prefixos)"], ["indice", "Com índice de offsets"]], "modo"),
      mk("div", "rg-aarq"),
      (() => { const l = mk("p", "rg-dleg"); for (const [cls, t] of [["rg-pref", "prefixo (2 bytes)"], ["rg-c0", "dado"], ["rg-sep", "separador ;"], ["rg-lido", "já lido"], ["rg-pulado", "pulado"], ["rg-cab", "cabeça de leitura"]]) l.append(celula(cls, ""), document.createTextNode(" " + t + "  ")); return l; })(),
      mk("p", "rg-linha rg-aidx"),
      grupo("Passos da leitura", [["ant", "‹ Anterior"], ["prox", "Próximo passo ›"], ["fim", "Ver tudo"], ["zera", "Recomeçar"]], "passo"),
      mk("p", "rg-msg rg-amsg"),
      mk("p", "rg-linha rg-acont")
    );
    app.querySelector(".rg-amsg").setAttribute("aria-live", "polite");
    atualizarLeitura(el, cfg);
  }

  function atualizarLeitura(el, cfg) {
    const st = el.__rg;
    const arq = calcArquivoPrefixo(st.textos);
    const passos = calcLeitura(st.textos, st.alvo, st.modo);
    st.passo = Math.max(0, Math.min(st.passo, passos.length - 1));
    const atual = passos[st.passo];
    el.querySelectorAll('[data-rg="alvo"]').forEach((b) => { const on = Number(b.dataset.v) === st.alvo; b.classList.toggle("rg-on", on); b.setAttribute("aria-pressed", String(on)); });
    el.querySelectorAll('[data-rg="modo"]').forEach((b) => { const on = b.dataset.v === st.modo; b.classList.toggle("rg-on", on); b.setAttribute("aria-pressed", String(on)); });
    el.querySelector('[data-rg="passo"][data-v="ant"]').disabled = st.passo === 0;
    el.querySelector('[data-rg="passo"][data-v="prox"]').disabled = st.passo === passos.length - 1;
    el.querySelector('[data-rg="passo"][data-v="fim"]').disabled = st.passo === passos.length - 1;
    const lido = new Set();
    const pulado = new Set();
    for (let k = 0; k <= st.passo; k++) {
      const m = passos[k].marca;
      if (m) for (let b = m.de; b < m.ate; b++) (m.t === "lido" ? lido : pulado).add(b);
    }
    const cls = { dado: (c) => "rg-c" + (c.campo % 4) + (c.cont ? " rg-cont" : ""), sep: () => "rg-sep", pref: (c) => "rg-pref" + (c.cont ? " rg-cont" : "") };
    const area = el.querySelector(".rg-aarq");
    area.replaceChildren();
    arq.regs.forEach((r, i) => {
      const linha = mk("div", "rg-arow" + (i === st.alvo ? " rg-aalvo" : ""));
      const rot = mk("span", "rg-alabel");
      rot.append(mk("strong", "", "registro " + i), mk("small", "", "byte " + r.ini + (i === st.alvo ? " · alvo" : "")));
      const cels = mk("div", "rg-cells");
      const todas = [...celsPrefixo(r.tam, 2), ...celsTexto(r.texto, i).map((c) => (c.ch === ";" ? { t: "sep", ch: ";" } : c))];
      todas.forEach((c, k) => {
        const b = r.ini + k;
        const e = celula(cls[c.t](c) + (lido.has(b) ? " rg-lido" : "") + (pulado.has(b) ? " rg-pulado" : "") + (b === atual.cab ? " rg-cab" : ""), c.cont ? "" : c.ch === " " ? "\u00b7" : c.ch);
        e.title = "byte " + b;
        cels.append(e);
      });
      linha.append(rot, cels);
      area.append(linha);
    });
    area.setAttribute("aria-label", "Arquivo de " + arq.total + " bytes com " + arq.regs.length + " registros");
    const idx = el.querySelector(".rg-aidx");
    idx.textContent = st.modo === "indice" ? "Índice de offsets: [" + arq.regs.map((r) => r.ini).join(", ") + "]" : "Sem índice: a cabeça precisa passar pelo prefixo de cada registro anterior.";
    const msg = el.querySelector(".rg-amsg");
    msg.textContent = "Passo " + (st.passo + 1) + " de " + passos.length + " · cabeça no byte " + atual.cab + " de " + arq.total + ". " + atual.msg;
    msg.classList.toggle("rg-ok", st.passo === passos.length - 1);
    el.querySelector(".rg-acont").textContent = "Até aqui: " + atual.prefixos + " prefixo(s) lido(s) · " + atual.saltos + " fseek · " + atual.lidos + " bytes de dado lidos · " + atual.pulados + " bytes de dado pulados.";
  }

  // ---- bloco "arquivomisto": registros de tipos diferentes no mesmo arquivo ----
  const MISTO_TIPOS = [
    { codigo: "A", nome: "aluno", campos: ["nome", "curso"], exemplo: "A Davi;Minas" },
    { codigo: "D", nome: "disciplina", campos: ["nome", "carga horária"], exemplo: "D Redes;45" }
  ];

  // Cada linha é "<código> <campos separados por ;>". Com o código o programa escolhe o layout; sem ele, só conhece o primeiro tipo.
  function calcMisto(linhas, tipos, modo) {
    return linhas.map((linha) => {
      const codigo = linha.charAt(0);
      const campos = linha.slice(2).split(";");
      const real = tipos.find((t) => t.codigo === codigo) || null;
      const usado = modo === "com" ? real : tipos[0];
      let status = "ok";
      let msg = "";
      if (modo === "com" && !real) {
        status = "desconhecido";
        msg = "Tipo “" + codigo + "” desconhecido: o programa não sabe quantos campos há nem o que eles significam.";
      } else if (modo !== "com" && real !== tipos[0]) {
        status = "errado";
        const cobra = real ? " Na verdade o campo “" + (real.campos[1] || real.campos[0]) + "” foi lido como “" + (usado.campos[1] || usado.campos[0]) + "”." : " O tipo nem existe.";
        msg = "Sem o código de tipo, o programa só conhece o layout de " + usado.nome + " e leu esta linha como " + usado.nome + "." + cobra;
      }
      if (status === "ok" && campos.length !== usado.campos.length) {
        status = "campos";
        msg = "O tipo " + usado.nome + " tem " + usado.campos.length + " campo(s), mas a linha tem " + campos.length + ".";
      }
      return { linha, codigo, real, usado, campos, status, msg, indice: real ? tipos.indexOf(real) : -1 };
    });
  }

  function renderArquivoMisto(source) {
    const data = parseJson(source);
    const linhas = data && data.linhas;
    if (!Array.isArray(linhas) || linhas.length < 1 || linhas.length > 6 || !linhas.every((l) => typeof l === "string" && l.length >= 1)) {
      return blockError("O bloco arquivomisto precisa de 1 a 6 linhas em texto.");
    }
    const tipos = data.tipos === undefined ? MISTO_TIPOS : data.tipos;
    const tiposOk = Array.isArray(tipos) && tipos.length >= 2 && tipos.length <= 4 && tipos.every((t) =>
      t && typeof t.codigo === "string" && t.codigo.length === 1 && t.codigo !== " " && typeof t.nome === "string" && t.nome.trim() &&
      Array.isArray(t.campos) && t.campos.length >= 1 && t.campos.length <= 3 && t.campos.every((c) => typeof c === "string" && c.trim())) &&
      new Set(tipos.map((t) => t.codigo)).size === tipos.length;
    if (!tiposOk) return blockError("Os tipos do bloco arquivomisto precisam de codigo (1 letra, sem repetir), nome e de 1 a 3 campos.");
    const modo = data.modo === undefined ? "com" : data.modo;
    if (modo !== "com" && modo !== "sem") return blockError("O modo do bloco arquivomisto é com ou sem.");
    return cascaRg("arquivomisto", data, { linhas: linhas.map((l) => l.slice(0, 40)), tipos: tipos.map((t) => ({ codigo: t.codigo, nome: t.nome, campos: t.campos, exemplo: typeof t.exemplo === "string" ? t.exemplo.slice(0, 40) : t.codigo + " " + t.campos.map(() => "x").join(";") })), modo });
  }

  function iniciarMisto(el, cfg) {
    const app = el.querySelector(".rg-app");
    app.replaceChildren();
    el.__rg = { linhas: cfg.linhas.slice(), modo: cfg.modo };
    const grupo = (rotulo, itens, chave) => {
      const g = mk("div", "rg-modo rg-dformas");
      g.setAttribute("role", "group");
      g.setAttribute("aria-label", rotulo);
      for (const [v, t] of itens) {
        const b = mk("button", "rg-btn rg-sec", t);
        b.type = "button"; b.dataset.rg = chave; b.dataset.v = String(v);
        g.append(b);
      }
      return g;
    };
    const cab = mk("p", "rg-linha rg-mcab");
    cab.append(mk("strong", "", "Cabeçalho do arquivo: "), document.createTextNode(cfg.tipos.map((t) => t.codigo + " = " + t.nome + " (" + t.campos.join(";") + ")").join("  ·  ")));
    const leg = mk("p", "rg-dleg");
    cfg.tipos.forEach((t, i) => leg.append(celula("rg-c" + (i % 4), ""), document.createTextNode(" " + t.nome + "  ")));
    leg.append(celula("rg-conflito", ""), document.createTextNode(" tipo desconhecido  "), celula("rg-pulado rg-chave", ""), document.createTextNode(" não existe sem o código"));
    app.append(
      cab,
      grupo("Como o programa lê", [["com", "Com o código do tipo"], ["sem", "Sem o código do tipo"]], "modo"),
      mk("div", "rg-mlinhas"),
      grupo("Acrescentar uma linha", [...cfg.tipos.map((t) => [t.codigo, "+ " + t.nome]), ["?", "+ tipo desconhecido"]], "add"),
      leg
    );
    desenharMisto(el, cfg);
  }

  function desenharMisto(el, cfg) {
    const st = el.__rg;
    const area = el.querySelector(".rg-mlinhas");
    area.replaceChildren();
    st.linhas.forEach((l, i) => {
      const row = mk("div", "rg-mrow");
      row.dataset.i = String(i);
      const topo = mk("div", "rg-head");
      const texto = mk("input", "rg-texto");
      texto.type = "text"; texto.value = l; texto.maxLength = 40;
      texto.dataset.rg = "texto"; texto.dataset.i = String(i);
      texto.autocomplete = "off"; texto.spellcheck = false;
      texto.setAttribute("aria-label", "Linha " + (i + 1) + " do arquivo");
      const del = mk("button", "rg-mini", "✕");
      del.type = "button"; del.dataset.rg = "remove"; del.dataset.i = String(i);
      del.setAttribute("aria-label", "Remover a linha " + (i + 1));
      del.disabled = st.linhas.length === 1;
      topo.append(texto, del);
      row.append(topo, mk("div", "rg-cells"), mk("p", "rg-mint"));
      area.append(row);
    });
    atualizarMisto(el, cfg);
  }

  function atualizarMisto(el, cfg) {
    const st = el.__rg;
    el.querySelectorAll('[data-rg="modo"]').forEach((b) => { const on = b.dataset.v === st.modo; b.classList.toggle("rg-on", on); b.setAttribute("aria-pressed", String(on)); });
    el.querySelectorAll('[data-rg="add"]').forEach((b) => { b.disabled = st.linhas.length >= 6; });
    const res = calcMisto(st.linhas, cfg.tipos, st.modo);
    res.forEach((r, i) => {
      const row = el.querySelector('.rg-mrow[data-i="' + i + '"]');
      const cels = row.querySelector(".rg-cells");
      cels.replaceChildren();
      const cor = r.real ? "rg-c" + (r.indice % 4) : "rg-conflito";
      Array.from(r.linha).forEach((ch, k) => {
        const apagada = st.modo === "sem" && k < 2;
        cels.append(celula((k === 1 ? "rg-chave" : cor) + (apagada ? " rg-pulado" : ""), ch === " " ? "\u00b7" : ch));
      });
      const int = row.querySelector(".rg-mint");
      int.replaceChildren();
      const nome = r.usado ? r.usado.nome : "?";
      if (r.status === "desconhecido") int.append(mk("strong", "rg-ruim", "tipo desconhecido: " + r.codigo));
      else {
        int.append(mk("strong", r.status === "ok" ? "rg-bom" : "rg-ruim", nome + ": "), document.createTextNode(r.campos.map((v, k) => (r.usado.campos[k] || "?") + " = " + v).join(", ")));
      }
      if (r.msg) int.append(mk("span", "rg-mmsg", " " + r.msg));
    });
  }

  // ---- bloco "fixovariavel": os mesmos registros guardados com tamanho fixo e com tamanho variável ----
  function calcFixoVariavel(regs, tams, cab, alvo, removido, novo) {
    const T = tams.reduce((a, b) => a + b, 0);
    const itens = regs.map((txt) => {
      const p = String(txt).split(";");
      const usados = tams.reduce((s, t, i) => s + Math.min(nBytes(p[i] === undefined ? "" : p[i]), t), 0);
      const dados = nBytes(txt);
      return { usados, dados, var: 2 + dados };
    });
    let ini = cab;
    const offsets = itens.map((it) => { const o = ini; ini += it.var; return o; });
    const fixoTotal = itens.length * T;
    const varTotal = itens.reduce((s, it) => s + it.var, 0);
    const dadosFixo = itens.reduce((s, it) => s + it.usados, 0);
    const buraco = itens[removido].var;
    const preciso = 2 + nBytes(novo);
    return {
      T, itens, fixoTotal, varTotal, dadosFixo, desperdicio: fixoTotal - dadosFixo,
      achar: { fixo: cab + alvo * T, varSem: offsets[alvo], prefixos: alvo + 1, saltos: alvo },
      buraco: { fixo: T, var: buraco, preciso, cabe: preciso <= buraco, sobra: buraco - preciso }
    };
  }

  function renderFixoVariavel(source) {
    const data = parseJson(source);
    const regs = data && data.registros;
    const campos = data && data.campos;
    if (!Array.isArray(regs) || regs.length < 3 || regs.length > 5 || !regs.every((r) => typeof r === "string")) return blockError("O bloco fixovariavel precisa de 3 a 5 registros em texto.");
    if (!Array.isArray(campos) || campos.length < 2 || campos.length > 4 || !campos.every((c) => typeof c === "string" && c.trim())) return blockError("O bloco fixovariavel precisa de 2 a 4 nomes de campos.");
    const tams = Array.isArray(data.tamanhos) ? data.tamanhos : [30, 20, 20, 20].slice(0, campos.length);
    if (tams.length !== campos.length || !tams.every((t) => Number.isInteger(t) && t >= 2 && t <= 64)) return blockError("O bloco fixovariavel precisa de um tamanho (2 a 64) para cada campo.");
    const cab = data.cab === undefined ? 0 : data.cab;
    if (!Number.isInteger(cab) || cab < 0 || cab > 64) return blockError("O cab do bloco fixovariavel vai de 0 a 64.");
    return cascaRg("fixovariavel", data, { campos, tamanhos: tams, cab, registros: regs.map((r) => r.slice(0, 60)), alvo: Math.min(Number.isInteger(data.alvo) ? Math.max(data.alvo, 0) : regs.length - 1, regs.length - 1), removido: Math.min(Number.isInteger(data.removido) ? Math.max(data.removido, 0) : 1, regs.length - 1), novo: String(data.novo === undefined ? "" : data.novo).slice(0, 60) });
  }

  function iniciarFv(el, cfg) {
    const app = el.querySelector(".rg-app");
    app.replaceChildren();
    el.__rg = { regs: cfg.registros.slice(), alvo: cfg.alvo, rem: cfg.removido, novo: cfg.novo };
    app.append(mk("p", "rg-dica", "Escreva cada registro com os campos (" + cfg.campos.join(", ") + ") separados por ;"));
    cfg.registros.forEach((r, i) => {
      const row = mk("div", "rg-head");
      row.append(mk("span", "rg-nome rg-c" + (i % 4), "registro " + i));
      const t = mk("input", "rg-texto");
      t.type = "text"; t.value = r; t.maxLength = 60;
      t.dataset.rg = "texto"; t.dataset.i = String(i);
      t.autocomplete = "off"; t.spellcheck = false;
      t.setAttribute("aria-label", "Registro " + i);
      row.append(t);
      app.append(row);
    });
    const grupo = (rotulo, chave) => {
      const g = mk("div", "rg-modo rg-dformas");
      g.setAttribute("role", "group");
      g.setAttribute("aria-label", rotulo);
      cfg.registros.forEach((_, i) => { const b = mk("button", "rg-btn rg-sec", String(i)); b.type = "button"; b.dataset.rg = chave; b.dataset.v = String(i); g.append(b); });
      return g;
    };
    const novo = mk("input", "rg-texto");
    novo.type = "text"; novo.value = cfg.novo; novo.maxLength = 60; novo.dataset.rg = "novo";
    novo.autocomplete = "off"; novo.spellcheck = false;
    novo.setAttribute("aria-label", "Registro novo a gravar no buraco");
    const leg = mk("p", "rg-dleg");
    for (const [cls, t] of [["rg-fv-dado", "dado"], ["rg-fv-pref", "prefixo de tamanho"], ["rg-fv-sobra", "espaço sem uso (fragmentação interna)"]]) leg.append(mk("span", "rg-fv-chip " + cls), document.createTextNode(" " + t + "  "));
    app.append(
      mk("h4", "rg-fv-tit", "1. Espaço ocupado"), leg, mk("div", "rg-fv-esp"), mk("p", "rg-msg rg-fv-resumo"),
      mk("h4", "rg-fv-tit", "2. Achar o registro número…"), grupo("Registro a achar", "alvo"), mk("div", "rg-fv-achar"),
      mk("h4", "rg-fv-tit", "3. Remover um registro e gravar outro no buraco"), grupo("Registro a remover", "rem"),
      (() => { const l = mk("label", "rg-slide rg-fv-novo", "registro novo "); l.append(novo); return l; })(), mk("div", "rg-fv-buraco")
    );
    app.querySelector(".rg-fv-resumo").setAttribute("aria-live", "polite");
    atualizarFv(el, cfg);
  }

  function atualizarFv(el, cfg) {
    const st = el.__rg;
    const r = calcFixoVariavel(st.regs, cfg.tamanhos, cfg.cab, st.alvo, st.rem, st.novo);
    el.querySelectorAll('[data-rg="alvo"]').forEach((b) => { const on = Number(b.dataset.v) === st.alvo; b.classList.toggle("rg-on", on); b.setAttribute("aria-pressed", String(on)); });
    el.querySelectorAll('[data-rg="rem"]').forEach((b) => { const on = Number(b.dataset.v) === st.rem; b.classList.toggle("rg-on", on); b.setAttribute("aria-pressed", String(on)); });
    const maior = Math.max(r.T, ...r.itens.map((it) => it.var), 1);
    const barra = (segs) => {
      const b = mk("span", "rg-fv-barra");
      for (const [bytes, cls] of segs) if (bytes > 0) { const s = mk("span", "rg-fv-seg " + cls); s.style.width = (bytes * 100) / maior + "%"; b.append(s); }
      return b;
    };
    const esp = el.querySelector(".rg-fv-esp");
    esp.replaceChildren();
    r.itens.forEach((it, i) => {
      const bloco = mk("div", "rg-fv-reg");
      const fx = mk("div", "rg-fv-lin");
      fx.append(mk("span", "rg-fv-rot", "reg " + i + " fixo"), barra([[it.usados, "rg-fv-dado"], [r.T - it.usados, "rg-fv-sobra"]]), mk("span", "rg-fv-val", r.T + " bytes"));
      const vr = mk("div", "rg-fv-lin");
      vr.append(mk("span", "rg-fv-rot", "reg " + i + " variável"), barra([[2, "rg-fv-pref"], [it.dados, "rg-fv-dado"]]), mk("span", "rg-fv-val", it.var + " bytes"));
      bloco.append(fx, vr);
      esp.append(bloco);
    });
    const pct = r.fixoTotal ? Math.round((r.desperdicio * 100) / r.fixoTotal) : 0;
    const eco = r.fixoTotal ? Math.round(((r.fixoTotal - r.varTotal) * 100) / r.fixoTotal) : 0;
    el.querySelector(".rg-fv-resumo").textContent = "Tamanho fixo: " + r.fixoTotal + " bytes, dos quais " + r.desperdicio + " (" + pct + "%) são espaço sem uso. Tamanho variável: " + r.varTotal + " bytes, com só 2 bytes de prefixo por registro." + (eco > 0 ? " Economia de " + eco + "%." : eco < 0 ? " Aqui o variável gastou mais: os registros são grandes e parecidos, o caso em que o tamanho fixo compensa." : "");
    const achar = el.querySelector(".rg-fv-achar");
    achar.replaceChildren();
    const linha = (rot, txt, bom) => { const p = mk("p", "rg-linha"); p.append(mk("strong", bom ? "rg-bom" : "rg-ruim", rot + ": "), document.createTextNode(txt)); return p; };
    achar.append(
      linha("Tamanho fixo", "offset = " + cfg.cab + " + " + st.alvo + " × " + r.T + " = byte " + r.achar.fixo + ". Um único fseek, sem ler nenhum registro antes.", true),
      linha("Variável sem índice", st.alvo === 0 ? "o registro 0 é o primeiro: começa no byte " + r.achar.varSem + ", sem pular nada. Tente os outros registros para ver o custo." : "não há conta. É preciso ler o prefixo de " + r.achar.saltos + " registro(s) e pular os dados deles (" + r.achar.saltos + " fseek) até chegar ao byte " + r.achar.varSem + ".", st.alvo === 0),
      linha("Variável com índice", "o índice guarda o byte " + r.achar.varSem + ". Um único fseek, como no tamanho fixo, mas é preciso manter o índice.", true)
    );
    const bur = el.querySelector(".rg-fv-buraco");
    bur.replaceChildren();
    bur.append(
      linha("Tamanho fixo", "o buraco tem " + r.buraco.fixo + " bytes, igual ao de qualquer registro: o novo sempre cabe.", true),
      linha("Variável", "o buraco tem " + r.buraco.var + " bytes (2 do prefixo + " + (r.buraco.var - 2) + " de dado) e o registro novo precisa de " + r.buraco.preciso + ". " + (r.buraco.cabe ? "Cabe" + (r.buraco.sobra ? ", mas sobram " + r.buraco.sobra + " bytes que ninguém usa (fragmentação)." : " exatamente.") : "NÃO cabe: faltam " + (-r.buraco.sobra) + " bytes. É preciso procurar outro buraco ou gravar no fim do arquivo."), r.buraco.cabe && r.buraco.sobra === 0)
    );
  }

  // ---- bloco "blob": campo grande guardado dentro do registro ou separado, com um ponteiro ----
  function fmtBytes(n) {
    if (n < 1024) return n + " bytes";
    if (n < 1048576) return Number((n / 1024).toFixed(1)) + " KB";
    if (n < 1073741824) return Number((n / 1048576).toFixed(1)) + " MB";
    return Number((n / 1073741824).toFixed(1)) + " GB";
  }

  function calcBlob(nome, curso, foto, alunos, bloco) {
    const PTR = 8;
    const dados = nBytes(nome) + 1 + nBytes(curso);
    const recSep = 2 + dados + PTR;
    const recDentro = (foto + dados > 65535 ? 4 : 2) + dados + foto;
    const blocosFoto = Math.ceil(foto / bloco);
    const sep = alunos * recSep;
    const dentro = alunos * recDentro;
    return {
      dados, recSep, recDentro, blocosFoto, sobraFoto: blocosFoto * bloco - foto,
      sep: { arquivo: sep, blocos: Math.ceil(sep / bloco) },
      dentro: { arquivo: dentro, blocos: Math.ceil(dentro / bloco) },
      verFoto: { sep: Math.ceil(recSep / bloco) + blocosFoto, dentro: Math.ceil(recDentro / bloco) },
      prefixoGrande: foto + dados > 65535
    };
  }

  function renderBlob(source) {
    const data = parseJson(source);
    if (!data || typeof data !== "object") return blockError("Este bloco blob tem um erro de formato.");
    const fotos = data.fotos === undefined ? [10240, 102400, 512000, 2097152, 5242880] : data.fotos;
    const alunos = data.alunos === undefined ? [100, 10000, 1000000] : data.alunos;
    const bloco = data.bloco === undefined ? 4096 : data.bloco;
    const lista = (a, max) => Array.isArray(a) && a.length >= 2 && a.length <= max && a.every((x) => Number.isInteger(x) && x >= 1 && x <= 1e10);
    if (!lista(fotos, 6) || !lista(alunos, 4) || !Number.isInteger(bloco) || bloco < 512 || bloco > 65536) {
      return blockError("O bloco blob precisa de fotos (2 a 6 tamanhos em bytes), alunos (2 a 4 quantidades) e bloco (512 a 65536).");
    }
    const idx = (v, n, pad) => Math.min(Number.isInteger(v) ? Math.max(v, 0) : pad, n - 1);
    return cascaRg("blob", data, { nome: String(data.nome === undefined ? "Ana Souza" : data.nome).slice(0, 30), curso: String(data.curso === undefined ? "Sistemas" : data.curso).slice(0, 20), fotos, alunos, bloco, foto: idx(data.foto, fotos.length, 2), qtd: idx(data.qtd, alunos.length, 1) });
  }

  function iniciarBlob(el, cfg) {
    const app = el.querySelector(".rg-app");
    app.replaceChildren();
    el.__rg = { nome: cfg.nome, curso: cfg.curso, foto: cfg.foto, qtd: cfg.qtd };
    for (const [i, rot, v] of [[0, "nome", cfg.nome], [1, "curso", cfg.curso]]) {
      const row = mk("div", "rg-head");
      row.append(mk("span", "rg-nome rg-c" + i, rot));
      const t = mk("input", "rg-texto");
      t.type = "text"; t.value = v; t.maxLength = 30; t.dataset.rg = "texto"; t.dataset.i = String(i);
      t.autocomplete = "off"; t.spellcheck = false;
      t.setAttribute("aria-label", "Campo " + rot);
      row.append(t);
      app.append(row);
    }
    const grupo = (rotulo, itens, chave) => {
      const g = mk("div", "rg-modo rg-dformas");
      g.setAttribute("role", "group");
      g.setAttribute("aria-label", rotulo);
      itens.forEach((t, i) => { const b = mk("button", "rg-btn rg-sec", t); b.type = "button"; b.dataset.rg = chave; b.dataset.v = String(i); g.append(b); });
      return g;
    };
    app.append(
      mk("p", "rg-lbl", "Tamanho da foto (o BLOB) de cada aluno"), grupo("Tamanho da foto", cfg.fotos.map(fmtBytes), "foto"),
      mk("p", "rg-lbl", "Quantidade de alunos"), grupo("Quantidade de alunos", cfg.alunos.map(fmtNum), "qtd"),
      mk("h4", "rg-fv-tit", "1. Como fica no disco"), mk("div", "rg-blob-mapa"),
      mk("h4", "rg-fv-tit", "2. Listar só o nome de todos os alunos"), mk("div", "rg-blob-lista"),
      mk("h4", "rg-fv-tit", "3. Ver a foto de um aluno"), mk("p", "rg-msg rg-blob-ver")
    );
    atualizarBlob(el, cfg);
  }

  function atualizarBlob(el, cfg) {
    const st = el.__rg;
    const foto = cfg.fotos[st.foto];
    const alunos = cfg.alunos[st.qtd];
    const r = calcBlob(st.nome, st.curso, foto, alunos, cfg.bloco);
    el.querySelectorAll('[data-rg="foto"]').forEach((b) => { const on = Number(b.dataset.v) === st.foto; b.classList.toggle("rg-on", on); b.setAttribute("aria-pressed", String(on)); });
    el.querySelectorAll('[data-rg="qtd"]').forEach((b) => { const on = Number(b.dataset.v) === st.qtd; b.classList.toggle("rg-on", on); b.setAttribute("aria-pressed", String(on)); });
    const mapa = el.querySelector(".rg-blob-mapa");
    mapa.replaceChildren();
    const exemplos = [st.nome + ";" + st.curso, "Bruno Lima;Civil", "Carla;Minas"];
    exemplos.forEach((txt, i) => {
      const linha = mk("div", "rg-blob-linha");
      const reg = mk("div", "rg-blob-reg rg-c" + (i % 4));
      reg.append(mk("strong", "", "aluno " + i + ": "), document.createTextNode(txt + " · ponteiro → bloco " + i * r.blocosFoto));
      const blocos = mk("div", "rg-blob-blocos");
      const mostra = Math.min(r.blocosFoto, 28);
      for (let k = 0; k < mostra; k++) blocos.append(mk("span", "rg-blob-q rg-c" + (i % 4)));
      blocos.append(mk("span", "rg-blob-n", (r.blocosFoto > mostra ? "… " : "") + r.blocosFoto + " bloco(s) de " + fmtBytes(cfg.bloco)));
      linha.append(reg, blocos);
      mapa.append(linha);
    });
    mapa.append(mk("p", "rg-linha", "No arquivo de registros cada registro tem só " + r.recSep + " bytes (2 de prefixo, " + r.dados + " de nome;curso e 8 do ponteiro), seja qual for a foto. A foto ocupa " + r.blocosFoto + " bloco(s) próprio(s), sobrando " + fmtBytes(r.sobraFoto) + " no último."));
    const lista = el.querySelector(".rg-blob-lista");
    lista.replaceChildren();
    const maior = Math.max(r.sep.blocos, r.dentro.blocos, 1);
    const linha = (rot, ctx, blocos, cls) => {
      const l = mk("div", "rg-fv-lin rg-blob-cmp");
      const b = mk("span", "rg-fv-barra");
      const s = mk("span", "rg-fv-seg " + cls);
      s.style.width = Math.max(2, (blocos * 100) / maior) + "%";
      b.append(s);
      l.append(mk("span", "rg-fv-rot", rot), b, mk("span", "rg-fv-val", fmtNum(blocos) + " blocos"));
      const w = mk("div", "rg-blob-wrap");
      w.append(l, mk("p", "rg-nota", ctx));
      return w;
    };
    lista.append(
      linha("BLOB separado", "Registros de " + r.recSep + " bytes: o arquivo tem " + fmtBytes(r.sep.arquivo) + ".", r.sep.blocos, "rg-fv-dado"),
      linha("BLOB dentro", "Registros de " + fmtBytes(r.recDentro) + ": o arquivo tem " + fmtBytes(r.dentro.arquivo) + ", e para chegar a cada nome é preciso passar pela foto.", r.dentro.blocos, "rg-fv-sobra")
    );
    const veces = r.sep.blocos ? (r.dentro.blocos / r.sep.blocos >= 10 ? Math.round(r.dentro.blocos / r.sep.blocos) : Math.round((r.dentro.blocos / r.sep.blocos) * 10) / 10) : 0;
    lista.append(mk("p", "rg-linha", veces > 1 ? "Guardar a foto dentro do registro faz a lista de nomes custar cerca de " + String(fmtNum(veces)).replace(".", ",") + " vezes mais leituras de bloco." : "Com uma foto tão pequena a diferença quase não aparece. Aumente o tamanho da foto."));
    const ver = el.querySelector(".rg-blob-ver");
    ver.classList.remove("rg-ok");
    ver.textContent = "Com o ponteiro: " + r.verFoto.sep + " leitura(s) de bloco (o registro e depois a foto, que está em " + r.blocosFoto + " bloco(s)). Com a foto dentro do registro: " + r.verFoto.dentro + " leitura(s). O ponteiro custa uma leitura a mais para ver a foto, mas deixa todas as outras operações baratas." + (r.prefixoGrande ? " Repare também que um prefixo de 2 bytes só conta até 65 535: com uma foto desse tamanho dentro do registro, o prefixo teria de ter 4 bytes." : "");
  }

  // ---- bloco "blocosvariavel": registros de tamanhos diferentes em blocos, espalhada e não espalhada ----
  function calcBlocosVar(tams, B, espalhada) {
    const blocos = [[]];
    let livre = B;
    const naoCabe = [];
    const partes = new Map();
    const atual = () => blocos[blocos.length - 1];
    tams.forEach((t, rec) => {
      if (!espalhada) {
        if (t > B) { naoCabe.push(rec); return; }
        if (t > livre) {
          if (livre) atual().push({ livre, sobra: true });
          blocos.push([]);
          livre = B;
        }
        atual().push({ rec, bytes: t });
        livre -= t;
      } else {
        let resto = t;
        let comeco = true;
        while (resto > 0) {
          if (livre === 0) { blocos.push([]); livre = B; }
          const pega = Math.min(resto, livre);
          atual().push({ rec, bytes: pega, cont: !comeco, corta: pega < resto });
          partes.set(rec, (partes.get(rec) || 0) + 1);
          resto -= pega;
          livre -= pega;
          comeco = false;
        }
      }
    });
    if (!atual().length) blocos.pop();
    else if (livre > 0) atual().push({ livre, sobra: false });
    let sobra = 0;
    for (const segs of blocos) for (const s of segs) if (s.sobra) sobra += s.livre;
    let divididos = 0;
    for (const n of partes.values()) if (n > 1) divididos++;
    return { blocos, sobra, divididos, naoCabe, usados: blocos.length };
  }

  function renderBlocosVar(source) {
    const data = parseJson(source);
    if (!data || typeof data !== "object") return blockError("Este bloco blocosvariavel tem um erro de formato.");
    const tams = data.tamanhos === undefined ? [30, 45, 28, 60, 38, 50] : data.tamanhos;
    const B = data.bloco === undefined ? 100 : data.bloco;
    if (!Array.isArray(tams) || tams.length < 3 || tams.length > 8 || !tams.every((t) => Number.isInteger(t) && t >= 5 && t <= 300) || !Number.isInteger(B) || B < 50 || B > 400) {
      return blockError("O bloco blocosvariavel precisa de tamanhos (3 a 8 registros de 5 a 300 bytes) e bloco (50 a 400).");
    }
    return cascaRg("blocosvariavel", data, { tamanhos: tams, B, espalhada: data.espalhada === true });
  }

  function iniciarBv(el, cfg) {
    const app = el.querySelector(".rg-app");
    app.replaceChildren();
    el.__rg = { tams: cfg.tamanhos.slice(), B: cfg.B, espalhada: cfg.espalhada };
    const ctrl = mk("div", "rg-ctrl");
    const l = mk("label", "rg-slide", "bloco ");
    const r = mk("input");
    r.type = "range"; r.min = "50"; r.max = "400"; r.step = "10"; r.value = String(cfg.B);
    r.dataset.rg = "B"; r.setAttribute("aria-label", "Tamanho do bloco em bytes");
    l.append(r, mk("output", "rg-tamval"));
    const modo = mk("div", "rg-modo");
    modo.setAttribute("role", "group");
    modo.setAttribute("aria-label", "Organização");
    for (const [v, t] of [["nao", "Não espalhada"], ["sim", "Espalhada"]]) {
      const b = mk("button", "rg-btn rg-sec", t);
      b.type = "button"; b.dataset.rg = "modo"; b.dataset.v = v;
      modo.append(b);
    }
    ctrl.append(l, modo);
    const tams = mk("div", "rg-bv-tams");
    tams.append(mk("span", "rg-lbl", "Tamanho de cada registro (bytes):"));
    cfg.tamanhos.forEach((t, i) => {
      const w = mk("label", "rg-bv-tam rg-c" + (i % 4), "R" + i + " ");
      const n = mk("input");
      n.type = "number"; n.min = "5"; n.max = "300"; n.value = String(t);
      n.dataset.rg = "tam"; n.dataset.i = String(i);
      n.setAttribute("aria-label", "Tamanho do registro " + i + " em bytes");
      w.append(n);
      tams.append(w);
    });
    app.append(ctrl, tams, mk("div", "rg-area"), mk("div", "rg-nums"), mk("div", "rg-bv-cmp"), mk("p", "rg-msg"));
    app.querySelector(".rg-nums").setAttribute("aria-live", "polite");
    atualizarBv(el, cfg);
  }

  function atualizarBv(el, cfg) {
    const st = el.__rg;
    const tams = st.tams.map((t) => Math.max(5, Math.min(300, Number.isFinite(t) ? t : 5)));
    const r = calcBlocosVar(tams, st.B, st.espalhada);
    el.querySelector(".rg-slide output").textContent = st.B + " bytes";
    el.querySelectorAll('[data-rg="modo"]').forEach((b) => { const on = (b.dataset.v === "sim") === st.espalhada; b.classList.toggle("rg-on", on); b.setAttribute("aria-pressed", String(on)); });
    const area = el.querySelector(".rg-area");
    area.replaceChildren();
    r.blocos.forEach((segs, b) => {
      const linha = mk("div", "rg-bloco");
      linha.append(mk("span", "rg-bnome", "bloco " + b));
      const barra = mk("div", "rg-bbarra");
      for (const s of segs) {
        const seg = mk("span", "rg-seg");
        if (s.livre !== undefined) {
          seg.classList.add(s.sobra ? "rg-sobra" : "rg-livre");
          seg.textContent = s.sobra ? "sobra " + s.livre : "vazio";
          seg.style.flex = s.livre + " 1 0";
        } else {
          seg.classList.add("rg-c" + (s.rec % 4));
          if (s.cont) seg.classList.add("rg-cortaE");
          if (s.corta) seg.classList.add("rg-cortaD");
          seg.textContent = "R" + s.rec + (s.cont || s.corta ? "" : " · " + s.bytes);
          seg.style.flex = s.bytes + " 1 0";
        }
        barra.append(seg);
      }
      linha.append(barra);
      area.append(linha);
    });
    const nums = el.querySelector(".rg-nums");
    nums.replaceChildren();
    const item = (rot, val, cls) => { const d = mk("div", "rg-num"); d.append(mk("strong", cls || "", String(val)), mk("span", "", rot)); return d; };
    nums.append(
      item("blocos usados", r.usados),
      item("bytes de sobra (fora o último bloco)", r.sobra, r.sobra ? "rg-ruim" : "rg-bom"),
      item("registros em 2 blocos", r.divididos, r.divididos ? "rg-ruim" : "rg-bom")
    );
    const outro = calcBlocosVar(tams, st.B, !st.espalhada);
    const cmp = el.querySelector(".rg-bv-cmp");
    cmp.replaceChildren();
    const lin = (rot, x, atualModo) => { const p = mk("p", "rg-linha" + (atualModo ? " rg-bv-atual" : "")); p.append(mk("strong", "", rot + ": "), document.createTextNode(x.usados + " bloco(s), " + x.sobra + " bytes de sobra, " + x.divididos + " registro(s) em dois blocos" + (x.naoCabe.length ? ", " + x.naoCabe.length + " não cabe(m)" : ""))); return p; };
    cmp.append(lin("Não espalhada", st.espalhada ? outro : r, !st.espalhada), lin("Espalhada", st.espalhada ? r : outro, st.espalhada));
    const msg = el.querySelector(".rg-msg");
    msg.classList.remove("rg-ok");
    if (r.naoCabe.length) msg.textContent = "O registro " + r.naoCabe.map((i) => "R" + i).join(", ") + " é maior que o bloco: não cabe! Só a organização espalhada resolve (ou um bloco maior).";
    else if (st.espalhada) msg.textContent = r.divididos ? "Espalhada: não sobra espaço no meio do arquivo, mas " + r.divididos + " registro(s) ficam em dois blocos, e ler cada um custa duas leituras." : "Espalhada: aqui nenhum registro ficou dividido entre dois blocos.";
    else msg.textContent = r.sobra ? "Não espalhada: cada registro fica inteiro em um bloco, mas a sobra no fim de cada bloco é diferente (" + r.blocos.map((s) => { const x = s.find((q) => q.sobra); return x ? x.livre : 0; }).slice(0, -1).join(", ") + "…), porque os registros têm tamanhos diferentes." : "Os registros couberam sem sobrar espaço entre os blocos.";
  }

  // ---- bloco "mergeexterno": as duas fases do mergesort externo, passo a passo ----
  // Simula o mesmo algoritmo do programa em C: fase 1 cria k arquivos ordenados; fase 2 intercala com k + 1 buffers de tamanho b.
  function calcMergeExterno(dados, n) {
    const T = dados.length;
    const k = Math.ceil(T / n);
    const b = Math.max(1, Math.floor(n / (k + 1)));
    const passos = [];
    const temps = [];
    let cons = [];
    let buffers = [];
    let out = [];
    let final = [];
    let ram = [];
    let lidos = 0;
    let gravados = 0;
    const snap = (fase, msg, extra) => passos.push({
      fase, msg, ram: ram.slice(), temps: temps.map((t) => t.slice()), cons: cons.slice(), buffers: buffers.map((x) => x.slice()),
      out: out.slice(), final: final.slice(), lidos, gravados, ...(extra || {})
    });
    snap(1, "Fase 1: o arquivo tem T = " + T + " registros e a memória comporta n = " + n + ". Vamos gerar k = ⌈T / n⌉ = " + k + " arquivos temporários, cada um já ordenado.");
    for (let j = 0; j < k; j++) {
      const ini = j * n;
      const fim = Math.min(T, ini + n);
      ram = dados.slice(ini, fim);
      lidos += ram.length;
      snap(1, "Lê " + ram.length + " registros (posições " + ini + " a " + (fim - 1) + ") do arquivo de entrada para a memória.", { lendo: [ini, fim] });
      ram = ram.slice().sort((x, y) => x - y);
      temps.push(ram.slice());
      gravados += ram.length;
      snap(1, "Ordena os " + ram.length + " registros na memória (Quicksort) e grava o arquivo Temp" + (j + 1) + ".", { lendo: [ini, fim] });
      ram = [];
    }
    cons = temps.map(() => 0);
    buffers = temps.map(() => []);
    snap(2, "Fase 2: a memória é dividida em k + 1 = " + (k + 1) + " buffers de tamanho b = ⌊n / (k + 1)⌋ = " + b + ": " + k + " de entrada (um para cada Temp) e 1 de saída.");
    const enche = (i, msg) => {
      const pega = temps[i].slice(cons[i], cons[i] + b);
      buffers[i] = pega;
      cons[i] += pega.length;
      lidos += pega.length;
      snap(2, msg(pega.length), { encheu: i });
    };
    for (let i = 0; i < k; i++) enche(i, (q) => "Buffer de entrada " + (i + 1) + ": lê os primeiros " + q + " registro(s) de Temp" + (i + 1) + ".");
    while (buffers.some((x) => x.length)) {
      const cabecas = buffers.map((x) => (x.length ? x[0] : null));
      let idx = -1;
      cabecas.forEach((v, i) => { if (v !== null && (idx === -1 || v < cabecas[idx])) idx = i; });
      const v = buffers[idx].shift();
      out.push(v);
      snap(2, "As cabeças dos buffers são [" + cabecas.filter((x) => x !== null).join(", ") + "]. O menor é " + v + ", do buffer " + (idx + 1) + ": vai para o buffer de saída.", { hot: idx });
      if (out.length === b) {
        final.push(...out);
        gravados += out.length;
        out = [];
        snap(2, "Buffer de saída cheio: grava " + b + " registro(s) no arquivo ordenado.", { gravou: true });
      }
      if (!buffers[idx].length && cons[idx] < temps[idx].length) enche(idx, (q) => "O buffer de entrada " + (idx + 1) + " esvaziou: lê mais " + q + " registro(s) de Temp" + (idx + 1) + ".");
    }
    if (out.length) {
      final.push(...out);
      gravados += out.length;
      const q = out.length;
      out = [];
      snap(2, "Grava no arquivo ordenado os " + q + " registro(s) que sobraram no buffer de saída.", { gravou: true });
    }
    snap(2, "Pronto! O arquivo está ordenado. Cada registro foi lido " + (lidos / T) + " vezes e gravado " + (gravados / T) + " vezes: uma na fase 1 e outra na fase 2.", { fim: true });
    return { T, n, k, b, passos };
  }

  const ME_DADOS = [17, 5, 23, 9, 14, 2, 21, 8, 19, 11, 3, 24, 7, 16, 1, 13, 22, 6, 18, 12, 4, 20, 10, 15];

  function renderMergeExterno(source) {
    const data = parseJson(source);
    if (!data || typeof data !== "object") return blockError("Este bloco mergeexterno tem um erro de formato.");
    const dados = data.dados === undefined ? ME_DADOS : data.dados;
    if (!Array.isArray(dados) || dados.length < 8 || dados.length > 30 || !dados.every((x) => Number.isInteger(x) && x >= 0 && x <= 999) || new Set(dados).size !== dados.length) {
      return blockError("O bloco mergeexterno precisa de dados: de 8 a 30 números inteiros (0 a 999) sem repetição.");
    }
    const T = data.T === undefined ? dados.length : data.T;
    const n = data.n === undefined ? 8 : data.n;
    if (!Number.isInteger(T) || T < 6 || T > dados.length || !Number.isInteger(n) || n < 3 || n > 12) {
      return blockError("O bloco mergeexterno precisa de T (6 até a quantidade de dados) e n (3 a 12).");
    }
    return cascaRg("mergeexterno", data, { dados, T, n });
  }

  function iniciarMe(el, cfg) {
    const app = el.querySelector(".rg-app");
    app.replaceChildren();
    el.__rg = { dados: cfg.dados.slice(), T: cfg.T, n: cfg.n, passo: 0, timer: null };
    const ctrl = mk("div", "rg-ctrl");
    const slide = (rot, chave, min, max, v) => {
      const l = mk("label", "rg-slide", rot + " ");
      const r = mk("input");
      r.type = "range"; r.min = String(min); r.max = String(max); r.step = "1"; r.value = String(v);
      r.dataset.rg = chave; r.setAttribute("aria-label", rot);
      l.append(r, mk("output", "rg-tamval"));
      return l;
    };
    ctrl.append(slide("T (registros no arquivo)", "T", 6, cfg.dados.length, cfg.T), slide("n (cabem na memória)", "n", 3, 12, cfg.n));
    const emb = mk("button", "rg-btn rg-sec", "Embaralhar dados");
    emb.type = "button"; emb.dataset.rg = "embaralha";
    ctrl.append(emb);
    const nav = mk("div", "rg-modo rg-dformas");
    nav.setAttribute("role", "group");
    nav.setAttribute("aria-label", "Passos do mergesort externo");
    for (const [v, t] of [["ant", "‹ Anterior"], ["prox", "Próximo passo ›"], ["play", "▶ Executar"], ["fim", "Ver tudo"], ["zera", "Recomeçar"]]) {
      const b = mk("button", "rg-btn rg-sec", t);
      b.type = "button"; b.dataset.rg = "passo"; b.dataset.v = v;
      nav.append(b);
    }
    app.append(ctrl, mk("p", "rg-linha rg-mefor"), nav, mk("div", "rg-me-area"), mk("p", "rg-msg rg-memsg"), mk("p", "rg-linha rg-mecont"));
    app.querySelector(".rg-memsg").setAttribute("aria-live", "polite");
    atualizarMe(el, cfg);
  }

  function pararMe(el) {
    const st = el.__rg;
    if (st && st.timer) { clearInterval(st.timer); st.timer = null; }
  }

  function atualizarMe(el, cfg) {
    const st = el.__rg;
    const dados = st.dados.slice(0, st.T);
    const r = calcMergeExterno(dados, st.n);
    st.total = r.passos.length;
    st.passo = Math.max(0, Math.min(st.passo, r.passos.length - 1));
    if (st.timer && st.passo === r.passos.length - 1) pararMe(el);
    const p = r.passos[st.passo];
    const outs = el.querySelectorAll(".rg-slide output");
    outs[0].textContent = st.T;
    outs[1].textContent = st.n;
    el.querySelector('[data-rg="passo"][data-v="ant"]').disabled = st.passo === 0;
    el.querySelector('[data-rg="passo"][data-v="prox"]').disabled = st.passo === r.passos.length - 1;
    el.querySelector('[data-rg="passo"][data-v="fim"]').disabled = st.passo === r.passos.length - 1;
    el.querySelector('[data-rg="passo"][data-v="play"]').textContent = st.timer ? "⏸ Pausar" : "▶ Executar";
    el.querySelector(".rg-mefor").textContent = "k = ⌈T / n⌉ = ⌈" + st.T + " / " + st.n + "⌉ = " + r.k + " arquivos temporários · b = ⌊n / (k + 1)⌋ = ⌊" + st.n + " / " + (r.k + 1) + "⌋ = " + Math.floor(st.n / (r.k + 1)) + (st.n < r.k + 1 ? " ⚠ não cabe nem 1 registro por buffer. Na prática juntaríamos só alguns arquivos por vez, em várias passadas (próxima página); aqui usamos b = 1 só para a animação." : "");
    const area = el.querySelector(".rg-me-area");
    area.replaceChildren();
    const secao = (titulo) => { const h = mk("p", "rg-lbl", titulo); area.append(h); };
    const fila = (rot, vals, cap, cls) => {
      const l = mk("div", "rg-me-lin");
      l.append(mk("span", "rg-me-rot", rot));
      const cels = mk("div", "rg-cells");
      vals.forEach((v, i) => cels.append(celula(cls(v, i), String(v))));
      for (let i = vals.length; i < cap; i++) cels.append(celula("rg-vazio"));
      l.append(cels);
      area.append(l);
    };
    const neutro = () => "rg-chave";
    secao("Arquivo de entrada (" + st.T + " registros)");
    fila("entrada", dados, dados.length, (v, i) => {
      if (p.lendo && i >= p.lendo[0] && i < p.lendo[1]) return "rg-c0 rg-lido";
      return p.fase === 2 || (p.lendo && i < p.lendo[0]) || (!p.lendo && p.temps.length) ? "rg-chave rg-pulado" : "rg-chave";
    });
    secao("Fase 1: memória (n = " + st.n + " posições)");
    fila("RAM", p.ram, st.n, () => "rg-c2");
    secao("Arquivos temporários, cada um ordenado");
    for (let j = 0; j < r.k; j++) {
      const t = p.temps[j];
      if (!t) { const l = mk("div", "rg-me-lin"); l.append(mk("span", "rg-me-rot", "Temp" + (j + 1)), mk("span", "rg-nota", "ainda não existe")); area.append(l); continue; }
      const gasto = p.fase === 2 ? p.cons[j] - p.buffers[j].length : 0;
      const noBuf = p.fase === 2 ? p.buffers[j].length : 0;
      fila("Temp" + (j + 1), t, t.length, (v, i) => (i < gasto ? "rg-chave rg-pulado" : i < gasto + noBuf ? "rg-c1 rg-lido" : "rg-c1"));
    }
    secao("Fase 2: " + r.k + " buffers de entrada, de tamanho b = " + r.b);
    for (let j = 0; j < r.k; j++) fila("buffer " + (j + 1), p.buffers[j] || [], r.b, (v, i) => (i === 0 ? (p.hot === j ? "rg-c2 rg-cab" : "rg-c1 rg-lido") : "rg-c1"));
    secao("Buffer de saída (b = " + r.b + ") e arquivo ordenado");
    fila("saída", p.out, r.b, () => "rg-c3");
    fila("ordenado", p.final, st.T, () => "rg-c0");
    const msg = el.querySelector(".rg-memsg");
    msg.textContent = "Passo " + (st.passo + 1) + " de " + r.passos.length + ": " + p.msg;
    msg.classList.toggle("rg-ok", !!p.fim);
    el.querySelector(".rg-mecont").textContent = "Até aqui: " + p.lidos + " registros lidos do disco · " + p.gravados + " registros gravados no disco.";
  }

  // ---- bloco "intercalacao": intercalar duas runs ordenadas, uma comparação por passo ----
  function calcIntercalacao(A, B) {
    const passos = [];
    const out = [];
    let i = 0;
    let j = 0;
    let comps = 0;
    const snap = (msg, extra) => passos.push({ msg, i, j, out: out.slice(), comps, ...(extra || {}) });
    snap("Duas runs ordenadas. Em cada uma, o próximo elemento a sair é o que está marcado em verde.");
    while (i < A.length && j < B.length) {
      comps++;
      const a = A[i];
      const b = B[j];
      const ia = i;
      const jb = j;
      if (a <= b) {
        out.push(a); i++;
        snap("Compara " + a + " (de A) com " + b + " (de B)." + (a === b ? " São iguais: sai o de A." : " O " + a + " é menor:") + " Vai para a saída. Avança em A.", { saiu: ["A", ia], outro: ["B", jb] });
      } else {
        out.push(b); j++;
        snap("Compara " + a + " (de A) com " + b + " (de B). O " + b + " é menor: vai para a saída. Avança em B.", { saiu: ["B", jb], outro: ["A", ia] });
      }
    }
    const sobra = i < A.length ? ["A", A.slice(i)] : j < B.length ? ["B", B.slice(j)] : null;
    if (sobra) {
      const q = sobra[1].length;
      snap("A run " + (sobra[0] === "A" ? "B" : "A") + " acabou. Sobrou(aram) " + q + " elemento(s) em " + sobra[0] + " (" + sobra[1].join(", ") + "): são copiados para a saída sem comparar.");
      out.push(...sobra[1]);
      if (sobra[0] === "A") i = A.length; else j = B.length;
    }
    snap("Fim: " + out.length + " elementos na saída e " + comps + " comparações. Cada run foi lida uma única vez, por isso o custo é linear.", { fim: true });
    return passos;
  }

  function parseRun(texto) {
    const partes = String(texto).split(/[\s,;]+/).filter(Boolean);
    if (!partes.length || partes.length > 8 || !partes.every((x) => /^\d{1,3}$/.test(x))) return null;
    return partes.map(Number);
  }

  function renderIntercalacao(source) {
    const data = parseJson(source);
    if (!data || typeof data !== "object") return blockError("Este bloco intercalacao tem um erro de formato.");
    const A = data.a === undefined ? [2, 5, 9, 14] : data.a;
    const B = data.b === undefined ? [3, 4, 10, 11] : data.b;
    const ok = (r) => Array.isArray(r) && r.length >= 1 && r.length <= 8 && r.every((x, k) => Number.isInteger(x) && x >= 0 && x <= 999 && (k === 0 || r[k - 1] <= x));
    if (!ok(A) || !ok(B)) return blockError("O bloco intercalacao precisa de a e b: de 1 a 8 inteiros (0 a 999) em ordem crescente.");
    return cascaRg("intercalacao", data, { a: A, b: B });
  }

  function iniciarInter(el, cfg) {
    const app = el.querySelector(".rg-app");
    app.replaceChildren();
    el.__rg = { a: cfg.a.slice(), b: cfg.b.slice(), passo: 0, timer: null, nota: "" };
    for (const [i, rot, v] of [[0, "run A", cfg.a], [1, "run B", cfg.b]]) {
      const row = mk("div", "rg-head");
      row.append(mk("span", "rg-nome rg-c" + (i === 0 ? 0 : 1), rot));
      const t = mk("input", "rg-texto");
      t.type = "text"; t.value = v.join(" "); t.maxLength = 40;
      t.dataset.rg = "run"; t.dataset.i = String(i);
      t.autocomplete = "off"; t.spellcheck = false;
      t.setAttribute("aria-label", "Elementos da " + rot + ", em ordem crescente");
      row.append(t);
      app.append(row);
    }
    const nav = mk("div", "rg-modo rg-dformas");
    nav.setAttribute("role", "group");
    nav.setAttribute("aria-label", "Passos da intercalação");
    for (const [v, t] of [["ant", "‹ Anterior"], ["prox", "Próximo passo ›"], ["play", "▶ Executar"], ["fim", "Ver tudo"], ["zera", "Recomeçar"]]) {
      const b = mk("button", "rg-btn rg-sec", t);
      b.type = "button"; b.dataset.rg = "ipasso"; b.dataset.v = v;
      nav.append(b);
    }
    const sorteia = mk("button", "rg-btn rg-sec", "Sortear novas runs");
    sorteia.type = "button"; sorteia.dataset.rg = "sorteia";
    app.append(mk("p", "rg-nota rg-inota"), nav, sorteia, mk("div", "rg-me-area"), mk("p", "rg-msg rg-imsg"), mk("p", "rg-linha rg-icont"));
    app.querySelector(".rg-imsg").setAttribute("aria-live", "polite");
    atualizarInter(el, cfg);
  }

  function atualizarInter(el, cfg) {
    const st = el.__rg;
    const passos = calcIntercalacao(st.a, st.b);
    st.total = passos.length;
    st.passo = Math.max(0, Math.min(st.passo, passos.length - 1));
    if (st.timer && st.passo === passos.length - 1) pararMe(el);
    const p = passos[st.passo];
    const q = (v) => el.querySelector('[data-rg="ipasso"][data-v="' + v + '"]');
    q("ant").disabled = st.passo === 0;
    q("prox").disabled = q("fim").disabled = st.passo === passos.length - 1;
    q("play").textContent = st.timer ? "⏸ Pausar" : "▶ Executar";
    el.querySelector(".rg-inota").textContent = st.nota;
    const area = el.querySelector(".rg-me-area");
    area.replaceChildren();
    const fila = (rot, vals, cap, cls) => {
      const l = mk("div", "rg-me-lin");
      l.append(mk("span", "rg-me-rot", rot));
      const cels = mk("div", "rg-cells");
      vals.forEach((v, k) => cels.append(celula(cls(k), String(v))));
      for (let k = vals.length; k < cap; k++) cels.append(celula("rg-vazio"));
      l.append(cels);
      area.append(l);
    };
    const run = (nome, vals, pos, cor) => fila("run " + nome, vals, vals.length, (k) => {
      if (p.saiu && p.saiu[0] === nome && p.saiu[1] === k) return cor + " rg-cab rg-pulado";
      if (k < pos) return "rg-chave rg-pulado";
      if (!p.fim && k === pos) return cor + " rg-lido";
      return cor;
    });
    run("A", st.a, p.i, "rg-c0");
    run("B", st.b, p.j, "rg-c1");
    fila("saída", p.out, st.a.length + st.b.length, (k) => (k === p.out.length - 1 && !p.fim ? "rg-c2 rg-cab" : "rg-c2"));
    const msg = el.querySelector(".rg-imsg");
    msg.textContent = "Passo " + (st.passo + 1) + " de " + passos.length + ": " + p.msg;
    msg.classList.toggle("rg-ok", !!p.fim);
    el.querySelector(".rg-icont").textContent = "Comparações até aqui: " + p.comps + " · elementos na saída: " + p.out.length + " de " + (st.a.length + st.b.length) + ".";
  }

  // ---- bloco "polifasica": intercalação polifásica com 3 arquivos ----
  const POLI_FIB = [1, 2, 3, 5, 8, 13, 21, 34, 55];

  function calcPolifasica(a, b) {
    const arq = [new Array(a).fill(1), new Array(b).fill(1), []];
    const total = a + b;
    const passos = [];
    const copia = () => arq.map((x) => x.slice());
    const fibo = POLI_FIB.indexOf(Math.max(a, b)) > 0 && POLI_FIB[POLI_FIB.indexOf(Math.max(a, b)) - 1] === Math.min(a, b);
    passos.push({
      fase: 0, arq: copia(), saida: 2, novas: 0, esvaziou: [], unidades: 0,
      msg: "Distribuição inicial: " + a + " run(s) no arquivo 1 e " + b + " no arquivo 2. O arquivo 3 está vazio e será a primeira saída. " +
        (fibo ? "São dois números de Fibonacci consecutivos: é a distribuição ideal." : "Não são dois números de Fibonacci consecutivos: veja o que acontece no final."),
    });
    let unidades = 0;
    let fase = 0;
    let travou = false;
    for (let g = 0; g < 200; g++) {
      const cheios = [0, 1, 2].filter((i) => arq[i].length > 0);
      const vazios = [0, 1, 2].filter((i) => arq[i].length === 0);
      if (cheios.length < 2) { travou = arq[cheios[0]].length > 1; break; }
      if (vazios.length !== 1) break;
      const saida = vazios[0];
      const m = Math.min(arq[cheios[0]].length, arq[cheios[1]].length);
      let escrito = 0;
      for (let k = 0; k < m; k++) {
        const s = arq[cheios[0]].pop() + arq[cheios[1]].pop();
        arq[saida].push(s);
        escrito += s;
      }
      unidades += escrito;
      fase++;
      const esvaziou = cheios.filter((i) => arq[i].length === 0);
      passos.push({
        fase, arq: copia(), saida, novas: m, esvaziou, unidades,
        msg: "Intercala " + m + " run" + (m === 1 ? "" : "s") + " dos arquivos " + (cheios[0] + 1) + " e " + (cheios[1] + 1) + ", gravando no arquivo " + (saida + 1) + ". " +
          (esvaziou.length === 1 ? "O arquivo " + (esvaziou[0] + 1) + " esvazia e será a próxima saída." : "Os arquivos " + (esvaziou[0] + 1) + " e " + (esvaziou[1] + 1) + " esvaziam ao mesmo tempo."),
      });
      if (arq[0].length + arq[1].length + arq[2].length === 1) break;
    }
    const resto = arq[0].length + arq[1].length + arq[2].length;
    const balanceada = Math.ceil(Math.log2(total)) * total;
    const ult = passos[passos.length - 1];
    ult.fim = true;
    if (resto === 1) {
      ult.msg += " Sobrou uma só run, com todos os dados ordenados. Total: " + fase + " fase(s) e " + unidades + " unidades escritas (cada unidade é o tamanho de uma run inicial). A balanceada de 2 vias, com 4 arquivos, faria " + Math.ceil(Math.log2(total)) + " passadas completas: " + Math.ceil(Math.log2(total)) + " × " + total + " = " + balanceada + " unidades.";
    } else if (travou) {
      ult.msg += " Travou: sobraram " + resto + " runs em um único arquivo e não há outro arquivo com runs para intercalar. A distribuição não era de Fibonacci. Na prática, completam-se as runs que faltam com runs fictícias (vazias).";
    }
    return { passos, ok: resto === 1, travou, fases: fase, unidades, total, balanceada };
  }

  function renderPolifasica(source) {
    const data = parseJson(source);
    if (!data || typeof data !== "object") return blockError("Este bloco polifasica tem um erro de formato.");
    const a = data.a === undefined ? 21 : data.a;
    const b = data.b === undefined ? 13 : data.b;
    const ok = (x) => Number.isInteger(x) && x >= 1 && x <= 55;
    if (!ok(a) || !ok(b)) return blockError("O bloco polifasica precisa de a e b: inteiros de 1 a 55 (runs nos arquivos 1 e 2).");
    return cascaRg("polifasica", data, { a, b });
  }

  function iniciarPoli(el, cfg) {
    const app = el.querySelector(".rg-app");
    app.replaceChildren();
    el.__rg = { a: cfg.a, b: cfg.b, passo: 0, timer: null };
    const ctrl = mk("div", "rg-ctrl");
    const slide = (rot, chave, v) => {
      const l = mk("label", "rg-slide", rot + " ");
      const r = mk("input");
      r.type = "range"; r.min = "1"; r.max = "55"; r.step = "1"; r.value = String(v);
      r.dataset.rg = chave; r.setAttribute("aria-label", rot);
      l.append(r, mk("output", "rg-tamval"));
      return l;
    };
    ctrl.append(slide("Runs no arquivo 1", "pa", cfg.a), slide("Runs no arquivo 2", "pb", cfg.b));
    const fib = mk("button", "rg-btn rg-sec", "Usar Fibonacci (21 e 13)");
    fib.type = "button"; fib.dataset.rg = "fibo";
    ctrl.append(fib);
    const nav = mk("div", "rg-modo rg-dformas");
    nav.setAttribute("role", "group");
    nav.setAttribute("aria-label", "Fases da intercalação polifásica");
    for (const [v, t] of [["ant", "‹ Anterior"], ["prox", "Próxima fase ›"], ["play", "▶ Executar"], ["fim", "Ver tudo"], ["zera", "Recomeçar"]]) {
      const bt = mk("button", "rg-btn rg-sec", t);
      bt.type = "button"; bt.dataset.rg = "ppasso"; bt.dataset.v = v;
      nav.append(bt);
    }
    app.append(ctrl, nav, mk("div", "rg-me-area"), mk("p", "rg-msg rg-pmsg"), mk("p", "rg-linha rg-pcont"), mk("p", "rg-linha rg-pleg", "O número em cada quadrado é o tamanho da run, em runs iniciais."));
    app.querySelector(".rg-pmsg").setAttribute("aria-live", "polite");
    atualizarPoli(el, cfg);
  }

  function atualizarPoli(el, cfg) {
    const st = el.__rg;
    const r = calcPolifasica(st.a, st.b);
    st.total = r.passos.length;
    st.passo = Math.max(0, Math.min(st.passo, r.passos.length - 1));
    if (st.timer && st.passo === r.passos.length - 1) pararMe(el);
    const p = r.passos[st.passo];
    const q = (v) => el.querySelector('[data-rg="ppasso"][data-v="' + v + '"]');
    q("ant").disabled = st.passo === 0;
    q("prox").disabled = q("fim").disabled = st.passo === r.passos.length - 1;
    q("play").textContent = st.timer ? "⏸ Pausar" : "▶ Executar";
    const sa = el.querySelector('input[data-rg="pa"]');
    const sb = el.querySelector('input[data-rg="pb"]');
    sa.value = String(st.a); sb.value = String(st.b);
    sa.nextElementSibling.textContent = String(st.a);
    sb.nextElementSibling.textContent = String(st.b);
    const area = el.querySelector(".rg-me-area");
    area.replaceChildren();
    p.arq.forEach((runs, i) => {
      const l = mk("div", "rg-me-lin");
      l.append(mk("span", "rg-me-rot", "arquivo " + (i + 1)));
      const cels = mk("div", "rg-cells");
      runs.forEach((t, k) => cels.append(celula(p.fase > 0 && i === p.saida && k >= runs.length - p.novas ? "rg-c2" : "rg-c0", String(t))));
      if (!runs.length) cels.append(celula("rg-vazio"));
      l.append(cels);
      let tag = "";
      if (p.fase === 0 && i === 2) tag = "← será a saída";
      else if (p.fase > 0 && i === p.saida) tag = p.fim && !runs.length ? "" : "← saída";
      else if (p.esvaziou.includes(i)) tag = "← esvaziou";
      if (p.fim && r.ok && runs.length === 1) tag = "← ARQUIVO ORDENADO";
      l.append(mk("span", "rg-pf-tag", tag));
      area.append(l);
    });
    const msg = el.querySelector(".rg-pmsg");
    msg.textContent = "Fase " + p.fase + " (passo " + (st.passo + 1) + " de " + r.passos.length + "): " + p.msg;
    msg.classList.toggle("rg-ok", !!p.fim && r.ok);
    const rest = p.arq[0].length + p.arq[1].length + p.arq[2].length;
    el.querySelector(".rg-pcont").textContent = "Runs restantes: " + rest + " · unidades escritas até aqui: " + p.unidades + ".";
  }

  // ---- bloco "listalivres": lista de espaços livres e estratégias first/best/worst-fit ----
  const LV_ESTRATEGIAS = [["first", "First-fit"], ["best", "Best-fit"], ["worst", "Worst-fit"]];

  function lvVisao(vagas, est) {
    const v = vagas.map((x, i) => ({ off: x.off, tam: x.tam, i }));
    if (est === "best") v.sort((a, b) => a.tam - b.tam || a.i - b.i);
    if (est === "worst") v.sort((a, b) => b.tam - a.tam || a.i - b.i);
    return v;
  }

  // vagas: lista na ordem de armazenamento ({off, tam}); devolve a busca e o resultado de gravar o pedido
  function calcListaLivres(vagas, pedido, est, minimo) {
    const visao = lvVisao(vagas, est);
    const visitadas = [];
    let escolhida = -1;
    for (let k = 0; k < visao.length; k++) {
      visitadas.push(k);
      if (visao[k].tam >= pedido) { escolhida = k; break; }
    }
    const total = vagas.reduce((s, x) => s + x.tam, 0);
    if (escolhida < 0) return { visao, visitadas, escolhida, total, depois: vagas.map((x) => ({ off: x.off, tam: x.tam })) };
    const v = visao[escolhida];
    const sobra = v.tam - pedido;
    const divide = sobra >= minimo;
    const depois = vagas.map((x) => ({ off: x.off, tam: x.tam }));
    if (divide) depois[v.i] = { off: v.off + pedido, tam: sobra };
    else depois.splice(v.i, 1);
    return { visao, visitadas, escolhida, total, sobra, divide, perdido: divide ? 0 : sobra, off: v.off, depois };
  }

  function lvLigacoes(visao) {
    const m = new Map();
    visao.forEach((x, k) => m.set(x.off, k + 1 < visao.length ? visao[k + 1].off : -1));
    return { topo: visao.length ? visao[0].off : -1, prox: m };
  }

  const LV_PADRAO = [
    { nome: "A", tamanho: 120 }, { vaga: true, tamanho: 100 }, { nome: "B", tamanho: 80 }, { vaga: true, tamanho: 40 },
    { nome: "C", tamanho: 200 }, { vaga: true, tamanho: 70 }, { nome: "D", tamanho: 90 }, { vaga: true, tamanho: 30 }, { nome: "E", tamanho: 70 },
  ];

  function renderListaLivres(source) {
    const data = parseJson(source);
    if (!data || typeof data !== "object") return blockError("Este bloco listalivres tem um erro de formato.");
    const arq = data.arquivo === undefined ? LV_PADRAO : data.arquivo;
    const pedido = data.pedido === undefined ? 35 : data.pedido;
    const estrategia = data.estrategia === undefined ? "first" : data.estrategia;
    const minimo = data.minimo === undefined ? 8 : data.minimo;
    const okItem = (x) => x && typeof x === "object" && Number.isInteger(x.tamanho) && x.tamanho >= 1 && x.tamanho <= 500 &&
      (x.vaga === true || (typeof x.nome === "string" && /^[A-Za-z0-9]{1,3}$/.test(x.nome)));
    if (!Array.isArray(arq) || arq.length < 2 || arq.length > 14 || !arq.every(okItem) || arq.reduce((s, x) => s + x.tamanho, 0) > 1500 ||
        new Set(arq.filter((x) => !x.vaga).map((x) => x.nome)).size !== arq.filter((x) => !x.vaga).length || !arq.some((x) => !x.vaga) ||
        !Number.isInteger(pedido) || pedido < 1 || pedido > 150 || !LV_ESTRATEGIAS.some(([v]) => v === estrategia) || !Number.isInteger(minimo) || minimo < 1 || minimo > 50) {
      return blockError("O bloco listalivres precisa de arquivo (2 a 14 itens: registros com nome de até 3 letras e vagas com \"vaga\": true, tamanhos de 1 a 500, soma até 1500, pelo menos um registro), pedido (1 a 150), estrategia (first, best ou worst) e minimo (1 a 50).");
    }
    const regs = [];
    const vagas = [];
    let off = 0;
    for (const x of arq) {
      if (x.vaga) vagas.push({ off, tam: x.tamanho });
      else regs.push({ nome: x.nome, off, tam: x.tamanho, perdido: 0 });
      off += x.tamanho;
    }
    return cascaRg("listalivres", data, { regs, vagas, pedido, estrategia, minimo });
  }

  function iniciarLv(el, cfg) {
    const app = el.querySelector(".rg-app");
    app.replaceChildren();
    el.__rg = { regs: cfg.regs.map((x) => ({ ...x })), vagas: cfg.vagas.map((x) => ({ ...x })), est: cfg.estrategia, pedido: cfg.pedido, nota: "" };
    const modo = mk("div", "rg-modo rg-dformas");
    modo.setAttribute("role", "group");
    modo.setAttribute("aria-label", "Estratégia de escolha da vaga");
    for (const [v, t] of LV_ESTRATEGIAS) {
      const b = mk("button", "rg-btn rg-sec", t);
      b.type = "button"; b.dataset.rg = "est"; b.dataset.v = v;
      modo.append(b);
    }
    const l = mk("label", "rg-slide", "Novo registro (bytes) ");
    const r = mk("input");
    r.type = "range"; r.min = "1"; r.max = "150"; r.step = "1"; r.value = String(cfg.pedido);
    r.dataset.rg = "pedido"; r.setAttribute("aria-label", "Tamanho do novo registro, em bytes");
    l.append(r, mk("output", "rg-tamval"));
    const mapa = mk("div", "rg-fm");
    mapa.setAttribute("role", "group");
    mapa.setAttribute("aria-label", "Mapa do arquivo: clique num registro para removê-lo");
    const regua = mk("div", "rg-fm rg-fm-regua");
    regua.setAttribute("aria-hidden", "true");
    const acoes = mk("div", "rg-modo");
    for (const [a, t, cls] of [["gravar", "Gravar novo registro", ""], ["junta", "Juntar vagas vizinhas", " rg-sec"], ["compacta", "Compactar o arquivo", " rg-sec"], ["restaura", "Restaurar", " rg-sec"]]) {
      const b = mk("button", "rg-btn" + cls, t);
      b.type = "button"; b.dataset.rg = a;
      acoes.append(b);
    }
    app.append(modo, l, mk("p", "rg-linha rg-lvdica"), mapa, regua, mk("p", "rg-linha rg-lvleg"), mk("p", "rg-msg rg-lvmsg"), mk("p", "rg-nota rg-lvnota"), acoes,
      mk("p", "rg-linha rg-lvord"), mk("div", "rg-lv-area"), mk("p", "rg-linha rg-lvtot"));
    app.querySelector(".rg-lvmsg").setAttribute("aria-live", "polite");
    atualizarLv(el, cfg);
  }

  function atualizarLv(el, cfg) {
    const st = el.__rg;
    const r = calcListaLivres(st.vagas, st.pedido, st.est, cfg.minimo);
    el.querySelectorAll('[data-rg="est"]').forEach((b) => {
      const on = b.dataset.v === st.est;
      b.classList.toggle("rg-on", on);
      b.setAttribute("aria-pressed", String(on));
    });
    const sl = el.querySelector('input[data-rg="pedido"]');
    sl.value = String(st.pedido);
    sl.nextElementSibling.textContent = st.pedido + " bytes";
    el.querySelector(".rg-lvdica").textContent = "Clique num registro do arquivo para removê-lo: o espaço dele vira uma vaga na lista.";
    // mapa do arquivo
    const segs = [];
    st.regs.forEach((x, i) => segs.push({ tipo: "reg", off: x.off, tam: x.tam + x.perdido, x, i }));
    st.vagas.forEach((x) => segs.push({ tipo: "vaga", off: x.off, tam: x.tam }));
    segs.sort((a, b) => a.off - b.off);
    const escOff = r.escolhida >= 0 ? r.visao[r.escolhida].off : -1;
    const mapa = el.querySelector(".rg-fm:not(.rg-fm-regua)");
    const regua = el.querySelector(".rg-fm-regua");
    mapa.replaceChildren();
    regua.replaceChildren();
    segs.forEach((s) => {
      const base = { flex: s.tam + " 1 0" };
      let seg;
      if (s.tipo === "reg") {
        seg = mk("button", "rg-fm-seg rg-fm-reg rg-c" + (s.i % 4));
        seg.type = "button"; seg.dataset.rg = "remove"; seg.dataset.i = String(s.i);
        seg.setAttribute("aria-label", "Remover o registro " + s.x.nome + " (" + s.x.tam + " bytes, a partir do byte " + s.off + ")");
        seg.title = "Remover o registro " + s.x.nome;
        seg.append(mk("span", "rg-fm-nome", s.x.nome), mk("span", "rg-fm-tam", String(s.x.tam)));
        if (s.x.perdido) {
          const p = mk("span", "rg-fm-perda");
          p.style.width = Math.round((s.x.perdido / s.tam) * 100) + "%";
          p.title = s.x.perdido + " bytes perdidos (fragmentação interna)";
          seg.append(p);
        }
      } else if (s.off === escOff) {
        seg = mk("span", "rg-fm-seg rg-fm-vaga rg-fm-esc");
        seg.setAttribute("aria-label", "Vaga escolhida: " + s.tam + " bytes no byte " + s.off);
        const novo = mk("span", "rg-fm-novo");
        novo.style.flex = st.pedido + " 1 0";
        seg.append(novo);
        const sobra = s.tam - st.pedido;
        if (sobra > 0) {
          const so = mk("span", r.divide ? "rg-fm-sobra" : "rg-fm-sobra rg-fm-perdida");
          so.style.flex = sobra + " 1 0";
          seg.append(so);
        }
      } else {
        seg = mk("span", "rg-fm-seg rg-fm-vaga");
        seg.setAttribute("aria-label", "Vaga livre: " + s.tam + " bytes no byte " + s.off);
        seg.append(mk("span", "rg-fm-nome", "livre"), mk("span", "rg-fm-tam", String(s.tam)));
      }
      Object.assign(seg.style, base);
      mapa.append(seg);
      const rot = mk("span", "rg-fm-off", String(s.off));
      rot.style.flex = s.tam + " 1 0";
      regua.append(rot);
    });
    const fimArq = segs.length ? segs[segs.length - 1].off + segs[segs.length - 1].tam : 0;
    el.querySelector(".rg-lvleg").textContent = "Arquivo de " + fimArq + " bytes. Verde: o novo registro; faixa listrada vermelha: bytes perdidos dentro do registro (fragmentação interna).";
    // lista de vagas
    el.querySelector(".rg-lvord").textContent = st.est === "first" ? "Lista de vagas, sem ordem especial (a ordem em que as vagas surgiram): a busca vai da primeira para a última." :
      st.est === "best" ? "Lista de vagas mantida em ordem crescente de tamanho: a primeira que cabe é a menor que cabe." : "Lista de vagas mantida em ordem decrescente de tamanho: a primeira é a maior de todas.";
    const area = el.querySelector(".rg-lv-area");
    area.replaceChildren();
    area.append(mk("div", "rg-lv-cab", "CABEÇALHO:  topoLivres → " + (r.visao.length ? "byte " + r.visao[0].off : "-1 (lista vazia)")));
    const maior = Math.max(1, ...r.visao.map((x) => x.tam));
    r.visao.forEach((x, k) => {
      const olhada = r.visitadas.includes(k);
      const esc = k === r.escolhida;
      const no = mk("div", "rg-lv-no " + (esc ? "rg-lv-esc" : olhada ? "rg-lv-nao" : "rg-lv-fora"));
      const prox = k + 1 < r.visao.length ? "byte " + r.visao[k + 1].off : "-1";
      no.append(mk("span", "rg-lv-txt", "byte " + x.off + ":  [* | tamanho " + x.tam + " | próximo → " + prox + "]"));
      no.append(mk("span", "rg-lv-chip", esc ? "ESCOLHIDA: " + x.tam + " ≥ " + st.pedido : olhada ? "olhada: " + x.tam + " < " + st.pedido + ", não cabe" : "nem foi olhada"));
      const barra = mk("span", "rg-lv-barra");
      const bi = mk("span", "rg-lv-bi");
      bi.style.width = Math.round((x.tam / maior) * 100) + "%";
      barra.append(bi);
      no.append(barra);
      area.append(no);
    });
    const msg = el.querySelector(".rg-lvmsg");
    const v = r.escolhida >= 0 ? r.visao[r.escolhida] : null;
    if (!v) {
      msg.textContent = "Nenhuma vaga comporta " + st.pedido + " bytes" + (r.total >= st.pedido ? ", embora haja " + r.total + " bytes livres no total, espalhados em vagas pequenas demais (fragmentação externa)" : "") + ". O registro iria para o fim do arquivo.";
    } else {
      const olhou = r.visitadas.length;
      msg.textContent = "A busca olhou " + olhou + " vaga" + (olhou === 1 ? "" : "s") + " e escolheu a do byte " + v.off + " (" + v.tam + " bytes). " +
        (r.divide ? "Sobram " + r.sobra + " bytes, que voltam à lista como uma vaga nova no byte " + (v.off + st.pedido) + "." :
          r.sobra === 0 ? "O registro ocupa a vaga inteira, sem sobra." : "Sobram " + r.sobra + " bytes, menos que o mínimo de " + cfg.minimo + " para guardar a marca *, o tamanho e o ponteiro. Eles ficam perdidos dentro do registro (fragmentação interna).");
    }
    msg.classList.toggle("rg-ok", !!v);
    el.querySelector(".rg-lvnota").textContent = st.nota;
    const perdido = st.regs.reduce((s, x) => s + x.perdido, 0);
    el.querySelector(".rg-lvtot").textContent = "Livre na lista: " + r.total + " bytes em " + st.vagas.length + " vaga(s), maior vaga: " + Math.max(0, ...st.vagas.map((x) => x.tam)) +
      " bytes · fragmentação externa (livre fora da maior vaga): " + (r.total - Math.max(0, ...st.vagas.map((x) => x.tam))) + " bytes · fragmentação interna: " + perdido + " bytes.";
  }

  function lvProximoNome(regs) {
    const usados = new Set(regs.map((x) => x.nome));
    for (const c of "ABCDEFGHIJKLMNOPQRSTUVWXYZ") if (!usados.has(c)) return c;
    for (let n = 1; ; n++) if (!usados.has("R" + n)) return "R" + n;
  }

  function lvAcao(el, cfg, acao, alvo) {
    const st = el.__rg;
    st.nota = "";
    if (acao === "est") st.est = alvo.dataset.v;
    if (acao === "remove") {
      const i = Number(alvo.dataset.i);
      const x = st.regs[i];
      if (!x) return;
      st.regs.splice(i, 1);
      st.vagas.push({ off: x.off, tam: x.tam + x.perdido });
      st.nota = "Registro " + x.nome + " removido. O espaço dele (" + (x.tam + x.perdido) + " bytes, no byte " + x.off + ") entrou na lista de vagas.";
    }
    if (acao === "gravar") {
      const r = calcListaLivres(st.vagas, st.pedido, st.est, cfg.minimo);
      const nome = lvProximoNome(st.regs);
      if (r.escolhida < 0) {
        const fim = Math.max(0, ...st.regs.map((x) => x.off + x.tam + x.perdido), ...st.vagas.map((x) => x.off + x.tam));
        st.regs.push({ nome, off: fim, tam: st.pedido, perdido: 0 });
        st.nota = "Registro " + nome + " (" + st.pedido + " bytes) gravado no fim do arquivo, no byte " + fim + ". A lista não mudou.";
      } else {
        const antes = lvLigacoes(r.visao);
        const dep = lvLigacoes(lvVisao(r.depois, st.est));
        const partes = ["Registro " + nome + " (" + st.pedido + " bytes) gravado a partir do byte " + r.off + "."];
        if (dep.topo !== antes.topo) partes.push("topoLivres passou de " + antes.topo + " para " + dep.topo + ".");
        for (const [off, prox] of dep.prox) {
          if (!antes.prox.has(off)) partes.push("Nova vaga no byte " + off + " (próximo → " + prox + ").");
          else if (antes.prox.get(off) !== prox) partes.push("A vaga do byte " + off + " passou a apontar para " + prox + ".");
        }
        st.regs.push({ nome, off: r.off, tam: st.pedido, perdido: r.perdido });
        st.vagas = r.depois;
        st.nota = partes.join(" ");
      }
    }
    if (acao === "junta") {
      const ord = st.vagas.map((x, k) => ({ ...x, k })).sort((a, b) => a.off - b.off);
      const grupos = [];
      for (const x of ord) {
        const g = grupos[grupos.length - 1];
        if (g && g.off + g.tam === x.off) { g.tam += x.tam; g.k = Math.min(g.k, x.k); g.n++; } else grupos.push({ off: x.off, tam: x.tam, k: x.k, n: 1 });
      }
      const unidas = st.vagas.length - grupos.length;
      st.vagas = grupos.sort((a, b) => a.k - b.k).map((g) => ({ off: g.off, tam: g.tam }));
      st.nota = unidas ? unidas + " vaga(s) vizinha(s) foram somadas em vagas maiores." : "Não há vagas lado a lado para juntar. Remova registros vizinhos e tente de novo.";
    }
    if (acao === "compacta") {
      const ord = st.regs.slice().sort((a, b) => a.off - b.off);
      let off = 0;
      for (const x of ord) { x.off = off; off += x.tam + x.perdido; }
      const livre = st.vagas.reduce((s, x) => s + x.tam, 0);
      st.vagas = [];
      st.nota = "Compactação feita: os registros foram copiados para o começo, sem buracos, e " + livre + " bytes de vagas foram devolvidos. A lista de vagas ficou vazia.";
    }
    if (acao === "restaura") { st.regs = cfg.regs.map((x) => ({ ...x })); st.vagas = cfg.vagas.map((x) => ({ ...x })); }
  }

  // ---- navegação passo a passo compartilhada (blocos selecao e balanceada) ----
  function rgNav(el, cfg, v, atualizar, ms) {
    const st = el.__rg;
    if (v === "play") {
      if (st.timer) pararMe(el);
      else {
        if (st.passo >= st.total - 1) st.passo = 0;
        st.timer = setInterval(() => { if (!el.isConnected) { pararMe(el); return; } st.passo++; atualizar(el, cfg); }, ms);
      }
    } else {
      pararMe(el);
      st.passo = v === "zera" ? 0 : v === "fim" ? 1e9 : st.passo + (v === "prox" ? 1 : -1);
    }
  }

  function rgBotoesNav(acao, proximo, rotulo) {
    const nav = mk("div", "rg-modo rg-dformas");
    nav.setAttribute("role", "group");
    nav.setAttribute("aria-label", rotulo);
    for (const [v, t] of [["ant", "‹ Anterior"], ["prox", proximo], ["play", "▶ Executar"], ["fim", "Ver tudo"], ["zera", "Recomeçar"]]) {
      const b = mk("button", "rg-btn rg-sec", t);
      b.type = "button"; b.dataset.rg = acao; b.dataset.v = v;
      nav.append(b);
    }
    return nav;
  }

  function rgAtualizaNav(el, acao, st, ultimo) {
    const q = (v) => el.querySelector('[data-rg="' + acao + '"][data-v="' + v + '"]');
    q("ant").disabled = st.passo === 0;
    q("prox").disabled = q("fim").disabled = st.passo === ultimo;
    q("play").textContent = st.timer ? "⏸ Pausar" : "▶ Executar";
  }

  function rgLinha(area, rot, cels) {
    const l = mk("div", "rg-me-lin");
    l.append(mk("span", "rg-me-rot", rot));
    const c = mk("div", "rg-cells");
    cels.forEach((x) => c.append(x));
    l.append(c);
    area.append(l);
    return l;
  }

  // ---- bloco "selecao": seleção por substituição (runs maiores que a memória) ----
  const SEL_DADOS = [29, 14, 36, 8, 41, 22, 17, 50, 3, 33, 26, 45, 11, 38, 20, 31];

  function calcSelecao(dados, n) {
    const mem = dados.slice(0, n).map((v) => ({ v, cong: false }));
    let idx = mem.length;
    const runs = [];
    let atual = [];
    const passos = [];
    const snap = (msg, extra) => passos.push({
      msg, mem: mem.map((x) => (x ? { ...x } : null)), entrada: dados.slice(idx), runs: runs.map((r) => r.slice()), atual: atual.slice(), run: runs.length + 1, ...(extra || {}),
    });
    snap("Carrega os " + mem.length + " primeiros registros do arquivo na memória. Ainda não saiu nada.");
    for (let g = 0; g < 1000; g++) {
      const ativos = mem.map((x, s) => (x && !x.cong ? s : -1)).filter((s) => s >= 0);
      if (!ativos.length) {
        if (mem.every((x) => !x)) break;
        runs.push(atual);
        const fechada = runs.length;
        atual = [];
        mem.forEach((x) => { if (x) x.cong = false; });
        snap("Todos os registros da memória estão congelados: a run " + fechada + " termina (" + runs[fechada - 1].length + " registros). Começa a run " + (fechada + 1) + ", e todos os congelados voltam a valer.", { fechou: true });
        continue;
      }
      const s = ativos.reduce((m, k) => (mem[k].v < mem[m].v ? k : m), ativos[0]);
      const v = mem[s].v;
      atual.push(v);
      let msg = "O menor registro ativo da memória é o " + v + ": vai para a run " + (runs.length + 1) + ". ";
      let entrou = null;
      if (idx < dados.length) {
        const x = dados[idx++];
        if (x >= v) { mem[s] = { v: x, cong: false }; msg += "Lê o " + x + " da entrada. Como " + x + " ≥ " + v + ", ele entra na memória e ainda cabe na run atual."; }
        else { mem[s] = { v: x, cong: true }; msg += "Lê o " + x + " da entrada. Como " + x + " < " + v + ", ele não cabe na run atual (que precisa continuar em ordem crescente): fica congelado e espera a próxima run."; }
        entrou = s;
      } else {
        mem[s] = null;
        msg += "A entrada acabou: nada entra no lugar dele, e esse espaço da memória fica vazio.";
      }
      snap(msg, { saiu: v, entrou });
    }
    if (atual.length) runs.push(atual);
    const total = dados.length;
    const bloco = Math.ceil(total / n);
    const ult = passos[passos.length - 1];
    const tam = runs.map((r) => r.length);
    passos.push({
      ...ult, runs: runs.map((r) => r.slice()), atual: [], run: runs.length, saiu: undefined, entrou: null, fim: true,
      msg: "Fim: os " + total + " registros viraram " + runs.length + " run" + (runs.length === 1 ? "" : "s") + ", de " + tam.join(", ") + " registros. Ordenando só blocos de " + n + " na memória, seriam ⌈" + total + " / " + n + "⌉ = " + bloco + " runs de " + n + " registros. " +
        (runs.length < bloco ? "A seleção por substituição criou menos runs, e runs maiores que a memória." : runs.length === bloco ? "Aqui não houve ganho: com esta ordem dos dados, as runs ficaram do mesmo tamanho dos blocos." : ""),
    });
    return { passos, runs, tamanhos: tam, porBloco: bloco };
  }

  function parseDados(texto, min, max) {
    const partes = String(texto).split(/[\s,;]+/).filter(Boolean);
    if (partes.length < min || partes.length > max || !partes.every((x) => /^\d{1,3}$/.test(x))) return null;
    return partes.map(Number);
  }

  function renderSelecao(source) {
    const data = parseJson(source);
    if (!data || typeof data !== "object") return blockError("Este bloco selecao tem um erro de formato.");
    const dados = data.dados === undefined ? SEL_DADOS : data.dados;
    const n = data.n === undefined ? 3 : data.n;
    if (!Array.isArray(dados) || dados.length < 6 || dados.length > 24 || !dados.every((x) => Number.isInteger(x) && x >= 0 && x <= 999) || !Number.isInteger(n) || n < 2 || n > 6 || n >= dados.length) {
      return blockError("O bloco selecao precisa de dados (6 a 24 inteiros de 0 a 999) e n (de 2 a 6, menor que a quantidade de dados).");
    }
    return cascaRg("selecao", data, { dados, n });
  }

  function iniciarSel(el, cfg) {
    const app = el.querySelector(".rg-app");
    app.replaceChildren();
    el.__rg = { dados: cfg.dados.slice(), n: cfg.n, passo: 0, timer: null, nota: "" };
    const row = mk("div", "rg-head");
    row.append(mk("span", "rg-nome rg-c0", "arquivo"));
    const t = mk("input", "rg-texto");
    t.type = "text"; t.value = cfg.dados.join(" "); t.maxLength = 100; t.dataset.rg = "sdados";
    t.autocomplete = "off"; t.spellcheck = false;
    t.setAttribute("aria-label", "Registros do arquivo de entrada, separados por espaço");
    row.append(t);
    const ctrl = mk("div", "rg-ctrl");
    const l = mk("label", "rg-slide", "n (cabem na memória) ");
    const r = mk("input");
    r.type = "range"; r.min = "2"; r.max = "6"; r.step = "1"; r.value = String(cfg.n);
    r.dataset.rg = "sn"; r.setAttribute("aria-label", "Quantos registros cabem na memória");
    l.append(r, mk("output", "rg-tamval"));
    const sorteia = mk("button", "rg-btn rg-sec", "Embaralhar");
    sorteia.type = "button"; sorteia.dataset.rg = "ssorteia";
    const cres = mk("button", "rg-btn rg-sec", "Já em ordem");
    cres.type = "button"; cres.dataset.rg = "scresc";
    const decr = mk("button", "rg-btn rg-sec", "Ordem inversa");
    decr.type = "button"; decr.dataset.rg = "sdecresc";
    ctrl.append(l, sorteia, cres, decr);
    app.append(row, mk("p", "rg-nota rg-snota"), ctrl, rgBotoesNav("spasso", "Próximo passo ›", "Passos da seleção por substituição"), mk("div", "rg-me-area"), mk("p", "rg-msg rg-smsg"), mk("p", "rg-linha rg-scont"),
      mk("p", "rg-linha rg-sleg", "Quadrado listrado: registro congelado (menor que o último gravado, só vale para a próxima run). Contorno amarelo: o que acabou de mudar."));
    app.querySelector(".rg-smsg").setAttribute("aria-live", "polite");
    atualizarSel(el, cfg);
  }

  function atualizarSel(el, cfg) {
    const st = el.__rg;
    const r = calcSelecao(st.dados, st.n);
    st.total = r.passos.length;
    st.passo = Math.max(0, Math.min(st.passo, r.passos.length - 1));
    if (st.timer && st.passo === r.passos.length - 1) pararMe(el);
    const p = r.passos[st.passo];
    rgAtualizaNav(el, "spasso", st, r.passos.length - 1);
    const sl = el.querySelector('input[data-rg="sn"]');
    sl.value = String(st.n);
    sl.nextElementSibling.textContent = String(st.n);
    el.querySelector(".rg-snota").textContent = st.nota;
    const area = el.querySelector(".rg-me-area");
    area.replaceChildren();
    rgLinha(area, "entrada", p.entrada.length ? p.entrada.map((v, k) => celula(k === 0 ? "rg-c1 rg-lido" : "rg-c1", String(v))) : [celula("rg-vazio")]);
    rgLinha(area, "memória", p.mem.map((x, s) => (x ? celula((x.cong ? "rg-c3 rg-pulado" : "rg-c0") + (p.entrou === s ? " rg-cab" : ""), String(x.v)) : celula("rg-vazio"))));
    const atual = rgLinha(area, "run " + p.run, p.atual.length ? p.atual.map((v, k) => celula("rg-c2" + (k === p.atual.length - 1 && p.saiu !== undefined ? " rg-cab" : ""), String(v))) : [celula("rg-vazio")]);
    if (p.fim) atual.hidden = true;
    p.runs.forEach((run, i) => rgLinha(area, "run " + (i + 1) + " ✓", run.map((v) => celula("rg-chave", String(v)))));
    const msg = el.querySelector(".rg-smsg");
    msg.textContent = "Passo " + (st.passo + 1) + " de " + r.passos.length + ": " + p.msg;
    msg.classList.toggle("rg-ok", !!p.fim);
    const gravados = p.runs.reduce((s, x) => s + x.length, 0) + p.atual.length;
    el.querySelector(".rg-scont").textContent = "Registros gravados: " + gravados + " de " + st.dados.length + " · runs prontas: " + p.runs.length + (p.fim ? " · ordenando só blocos de n seriam " + r.porBloco + " runs." : ".");
  }

  // ---- bloco "balanceada": intercalação balanceada de p vias (2p arquivos) ----
  function calcBalanceada(k, p) {
    const arq = Array.from({ length: 2 * p }, () => []);
    for (let i = 0; i < k; i++) arq[i % p].push(1);
    let ent = Array.from({ length: p }, (_, i) => i);
    let sai = Array.from({ length: p }, (_, i) => p + i);
    const copia = () => arq.map((a) => a.slice());
    const passos = [{ passada: 0, arq: copia(), ent: ent.slice(), sai: sai.slice(), lidos: [], gravados: [], runsDepois: k, unidades: 0,
      msg: k + " runs de tamanho 1 (o tamanho é contado em runs iniciais) espalhadas em rodízio pelos " + p + " arquivos de entrada. Os outros " + p + " arquivos são de saída e estão vazios." }];
    let unidades = 0;
    let passada = 0;
    while (arq.reduce((s, a) => s + a.length, 0) > 1 && passada < 30) {
      const grupos = Math.max(...ent.map((f) => arq[f].length));
      const exemplo = [];
      const parcial = [];
      for (let g = 0; g < grupos; g++) {
        let soma = 0;
        const partes = [];
        for (const f of ent) if (arq[f][g] !== undefined) { soma += arq[f][g]; partes.push(arq[f][g]); }
        arq[sai[g % p]].push(soma);
        if (g === 0) exemplo.push(partes.join(" + ") + " = " + soma, sai[0] + 1);
        if (partes.length < p) parcial.push(g + 1);
      }
      const lidos = ent.slice();
      for (const f of ent) arq[f] = [];
      passada++;
      unidades += k;
      const runsDepois = arq.reduce((s, a) => s + a.length, 0);
      passos.push({
        passada, arq: copia(), ent: sai.slice(), sai: lidos, lidos, gravados: sai.slice(), runsDepois, unidades,
        msg: "Passada " + passada + ": " + grupos + " intercalaç" + (grupos === 1 ? "ão" : "ões") + ", cada uma juntando a próxima run de cada arquivo de entrada (a primeira: " + exemplo[0] + ", gravada no arquivo " + exemplo[1] + "). Os resultados vão para os " + p + " arquivos de saída em rodízio." +
          (parcial.length ? " A intercalação " + parcial.join(", ") + " teve menos de " + p + " runs, então só copiou o que havia." : "") +
          " Todos os dados foram lidos e gravados de novo: " + k + " unidades. Sobraram " + runsDepois + " run" + (runsDepois === 1 ? "" : "s") + ".",
      });
      const tmp = ent; ent = sai; sai = tmp;
    }
    const teorico = Math.ceil(Math.log(k) / Math.log(p) - 1e-9);
    const ult = passos[passos.length - 1];
    ult.fim = true;
    ult.msg += " Fim: " + passada + " passada" + (passada === 1 ? "" : "s") + " (⌈log" + p + " " + k + "⌉ = " + teorico + ") e " + unidades + " unidades gravadas no total (" + passada + " × " + k + "). Cada passada copiou tudo, esse é o ponto fraco da balanceada.";
    return { passos, passadas: passada, unidades, teorico };
  }

  function passadasBal(k, p) {
    let n = 0;
    for (let x = k; x > 1; x = Math.ceil(x / p)) n++;
    return n;
  }

  function renderBalanceada(source) {
    const data = parseJson(source);
    if (!data || typeof data !== "object") return blockError("Este bloco balanceada tem um erro de formato.");
    const k = data.runs === undefined ? 34 : data.runs;
    const p = data.p === undefined ? 2 : data.p;
    if (!Number.isInteger(k) || k < 2 || k > 40 || !Number.isInteger(p) || p < 2 || p > 4) return blockError("O bloco balanceada precisa de runs (2 a 40) e p (2 a 4).");
    return cascaRg("balanceada", data, { k, p });
  }

  function iniciarBal(el, cfg) {
    const app = el.querySelector(".rg-app");
    app.replaceChildren();
    el.__rg = { k: cfg.k, p: cfg.p, passo: 0, timer: null };
    const ctrl = mk("div", "rg-ctrl");
    const slide = (rot, chave, min, max, v) => {
      const l = mk("label", "rg-slide", rot + " ");
      const r = mk("input");
      r.type = "range"; r.min = String(min); r.max = String(max); r.step = "1"; r.value = String(v);
      r.dataset.rg = chave; r.setAttribute("aria-label", rot);
      l.append(r, mk("output", "rg-tamval"));
      return l;
    };
    ctrl.append(slide("Runs iniciais (k)", "bk", 2, 40, cfg.k), slide("Vias (p)", "bp", 2, 4, cfg.p));
    app.append(ctrl, mk("p", "rg-linha rg-bfor"), rgBotoesNav("bpasso", "Próxima passada ›", "Passadas da intercalação balanceada"), mk("div", "rg-me-area"), mk("p", "rg-msg rg-bmsg"), mk("p", "rg-linha rg-bcont"),
      mk("p", "rg-linha rg-bleg", "O número em cada quadrado é o tamanho da run, em runs iniciais."));
    app.querySelector(".rg-bmsg").setAttribute("aria-live", "polite");
    atualizarBal(el, cfg);
  }

  function atualizarBal(el, cfg) {
    const st = el.__rg;
    const r = calcBalanceada(st.k, st.p);
    st.total = r.passos.length;
    st.passo = Math.max(0, Math.min(st.passo, r.passos.length - 1));
    if (st.timer && st.passo === r.passos.length - 1) pararMe(el);
    const p = r.passos[st.passo];
    rgAtualizaNav(el, "bpasso", st, r.passos.length - 1);
    for (const [chave, v] of [["bk", st.k], ["bp", st.p]]) {
      const s = el.querySelector('input[data-rg="' + chave + '"]');
      s.value = String(v);
      s.nextElementSibling.textContent = String(v);
    }
    const ops = [2, 3, 4].map((x) => x + " vias: " + passadasBal(st.k, x) + " passada" + (passadasBal(st.k, x) === 1 ? "" : "s")).join(" · ");
    el.querySelector(".rg-bfor").textContent = "Com " + st.k + " runs e " + st.p + " vias usamos " + (2 * st.p) + " arquivos: ⌈log" + st.p + " " + st.k + "⌉ = " + r.passadas + " passadas. Para comparar: " + ops + ".";
    const area = el.querySelector(".rg-me-area");
    area.replaceChildren();
    p.arq.forEach((runs, i) => {
      const l = rgLinha(area, "arquivo " + (i + 1), runs.length ? runs.map((t) => celula(p.gravados.includes(i) ? "rg-c2" : "rg-c0", String(t))) : [celula("rg-vazio")]);
      let tag = "";
      if (p.passada === 0) tag = i < st.p ? "← entrada" : "← saída (vazio)";
      else if (p.lidos.includes(i)) tag = "← lido (esvaziou)";
      else if (p.gravados.includes(i)) tag = "← gravado agora";
      l.append(mk("span", "rg-pf-tag", tag));
    });
    const msg = el.querySelector(".rg-bmsg");
    msg.textContent = (p.passada === 0 ? "Início: " : "") + p.msg;
    msg.classList.toggle("rg-ok", !!p.fim);
    el.querySelector(".rg-bcont").textContent = "Passadas feitas: " + p.passada + " · unidades gravadas até aqui: " + p.unidades + " · runs restantes: " + p.runsDepois + ".";
  }



  // ==== Organização de dados em arquivos: blocos interativos ====
  // busca-chave, tecnicas-campos, disco, corrida, buffering e alocacao. Mesma ideia dos blocos acima:
  // o renderizador só emite a "casca" (data-cfg) e iniciarWidgets() monta a parte interativa depois.

  // ---- contas puras (testadas em tests/renderer.test.js) ----
  function chaveCanonica(t) { return String(t).trim().toUpperCase(); }

  function calcBusca(regs, campo, texto, canonica) {
    // chave primária (matrícula): para no primeiro achado. Chave secundária (nome): lê o arquivo todo.
    const q = campo === "nome" && canonica ? chaveCanonica(texto) : String(texto).trim();
    if (!q) return { chave: q, lidos: 0, achados: [], vazio: true, quase: false };
    const achados = [];
    let lidos = 0;
    for (let i = 0; i < regs.length; i++) {
      lidos++;
      const v = String(campo === "nome" ? regs[i].nome : regs[i].matricula);
      if (v === q) {
        achados.push(i);
        if (campo === "matricula") break;
      }
    }
    const quase = campo === "nome" && !canonica && !achados.length && regs.some((r) => String(r.nome) === chaveCanonica(q));
    return { chave: q, lidos, achados, vazio: false, quase };
  }

  const TECNICAS_CAMPO = ["estrutura", "comprimento", "delimitador", "keyword"];

  function bytesTexto(t) { return new TextEncoder().encode(String(t)).length; }

  function calcTecnica(campos, valores, tecnica) {
    // devolve os pedaços (segs) do registro, em ordem, com o tamanho em bytes de cada um
    const segs = [];
    const cortes = [];
    let util = 0;
    campos.forEach((c, i) => {
      const v = String(valores[i] === undefined ? "" : valores[i]);
      if (tecnica === "estrutura") {
        const r = calcCampo(v, c.bytes);
        const dado = r.cels.filter((k) => !k.cont).map((k) => k.ch).join("");
        if (r.usados) segs.push({ tipo: "dado", texto: dado, i, bytes: r.usados });
        if (c.bytes - r.usados) segs.push({ tipo: "vazio", texto: "", i, bytes: c.bytes - r.usados });
        if (r.corte) cortes.push({ i, texto: r.corte });
        util += r.usados;
        return;
      }
      const n = bytesTexto(v);
      if (tecnica === "comprimento") {
        const p = String(n).padStart(2, "0");
        segs.push({ tipo: "len", texto: p, i, bytes: bytesTexto(p) });
      }
      if (tecnica === "keyword") segs.push({ tipo: "chave", texto: c.nome + "=", i, bytes: bytesTexto(c.nome + "=") });
      if (n) segs.push({ tipo: "dado", texto: v, i, bytes: n });
      if (tecnica === "delimitador" || tecnica === "keyword") segs.push({ tipo: "sep", texto: "|", i, bytes: 1 });
      util += n;
    });
    const total = segs.reduce((a, s) => a + s.bytes, 0);
    // com delimitador, um "|" dentro do dado vira separador falso: o programa enxerga campos a mais
    const lidos = (tecnica === "delimitador" || tecnica === "keyword")
      ? campos.reduce((a, _, i) => a + String(valores[i] === undefined ? "" : valores[i]).split("|").length, 0)
      : campos.length;
    return { segs, total, util, extra: total - util, cortes, lidos };
  }

  function calcAcessoDisco(cfg, cabeca, alvo) {
    // seek: trilhas atravessadas; latência: setores que passam até chegar no alvo; transferência: ler o setor
    const S = cfg.setores;
    const porSetor = cfg.rotacao / S;
    const espera = (((alvo.s - cabeca.s) % S) + S) % S;
    const seek = Math.abs(alvo.t - cabeca.t) * cfg.seekTrilha;
    return { seek, espera, rot: espera * porSetor, transf: porSetor, total: seek + espera * porSetor + porSetor };
  }

  function calcMuitos(n, seek, lat, transf) {
    // n blocos em sequência pagam seek e latência uma vez; espalhados, pagam em todos
    return { seq: seek + lat + n * transf, esp: n * (seek + lat + transf) };
  }

  function alturaIndice(n) {
    // quantos níveis um índice em árvore (cerca de 100 filhos por nó) precisa para cobrir n blocos
    let h = 0;
    let cap = 1;
    while (cap < n) { cap *= 100; h++; }
    return Math.max(1, h);
  }

  function calcCorrida(n, alvo) {
    const bin = [];
    let lo = 0;
    let hi = n - 1;
    while (lo <= hi) {
      const mid = Math.floor((lo + hi) / 2);
      bin.push(mid);
      if (mid === alvo) break;
      if (alvo < mid) hi = mid - 1; else lo = mid + 1;
    }
    const h = alturaIndice(n);
    return { seq: alvo + 1, bin, indice: h + 1, alturaIndice: h, hash: 1 };
  }

  function fmtDec(x) { return String(Number(x.toFixed(1))).replace(".", ","); }

  function fmtTempo(ms) {
    if (ms < 1000) return fmtDec(ms) + " ms";
    const s = ms / 1000;
    if (s < 60) return fmtDec(s) + " s";
    const min = s / 60;
    if (min < 60) return fmtNum(Math.round(min)) + " min";
    return fmtDec(min / 60) + " h";
  }

  function calcBuffering(n, l, c) {
    // simples: lê, depois processa, e repete. Duplo: enquanto a CPU usa um buffer, o disco enche o outro.
    const simples = { leit: [], proc: [], total: n * (l + c) };
    for (let i = 0; i < n; i++) {
      const ini = i * (l + c);
      simples.leit.push([ini, ini + l]);
      simples.proc.push([ini + l, ini + l + c]);
    }
    const duplo = { leit: [], proc: [], total: 0 };
    let discoLivre = 0;
    let cpuLivre = 0;
    const bufLivre = [0, 0];
    for (let i = 0; i < n; i++) {
      const ini = Math.max(discoLivre, bufLivre[i % 2]);
      const fimLeit = ini + l;
      duplo.leit.push([ini, fimLeit]);
      discoLivre = fimLeit;
      const iniProc = Math.max(fimLeit, cpuLivre);
      const fimProc = iniProc + c;
      duplo.proc.push([iniProc, fimProc]);
      cpuLivre = fimProc;
      bufLivre[i % 2] = fimProc;
    }
    duplo.total = cpuLivre;
    return { simples, duplo };
  }

  // ---- as cascas ----
  function numEm(v, padrao, min, max) {
    if (v === undefined) return padrao;
    return Number.isInteger(v) && v >= min && v <= max ? v : null;
  }

  function renderBuscaChave(source) {
    const data = parseJson(source);
    const regs = data && data.registros;
    if (!Array.isArray(regs) || regs.length < 3 || regs.length > 8) return blockError("O bloco busca-chave precisa de 3 a 8 registros.");
    for (const r of regs) {
      const okMat = r && (typeof r.matricula === "number" || typeof r.matricula === "string") && String(r.matricula).trim();
      if (!okMat || typeof r.nome !== "string" || !r.nome.trim()) return blockError("Cada registro do bloco busca-chave precisa de matricula e nome.");
    }
    const cfg = {
      registros: regs.map((r) => ({ matricula: String(r.matricula).trim(), nome: r.nome.trim() })),
      campo: data.campo === "matricula" ? "matricula" : "nome",
      busca: typeof data.busca === "string" ? data.busca : "",
    };
    return cascaRg("busca-chave", data, cfg);
  }

  function renderTecnicasCampos(source) {
    const data = parseJson(source);
    const campos = data && data.campos;
    if (!Array.isArray(campos) || campos.length < 2 || campos.length > 4) return blockError("O bloco tecnicas-campos precisa de 2 a 4 campos.");
    for (const c of campos) {
      if (!c || typeof c.nome !== "string" || !/^[\p{L}_][\p{L}\p{N}_]*$/u.test(c.nome) || !Number.isInteger(c.bytes) || c.bytes < 4 || c.bytes > 40) {
        return blockError("Cada campo do bloco tecnicas-campos precisa de um nome simples (sem espaços, | ou =) e de bytes (4 a 40).");
      }
    }
    const tecnica = data.tecnica === undefined ? "delimitador" : data.tecnica;
    if (!TECNICAS_CAMPO.includes(tecnica)) return blockError("A técnica do bloco tecnicas-campos deve ser: " + TECNICAS_CAMPO.join(", ") + ".");
    return cascaRg("tecnicas-campos", data, {
      campos: campos.map((c) => ({ nome: c.nome, bytes: c.bytes, valor: String(c.valor === undefined ? "" : c.valor).slice(0, 40) })),
      tecnica,
    });
  }

  function renderDisco(source) {
    const data = parseJson(source);
    if (!data || typeof data !== "object") return blockError("Este bloco disco tem um erro de formato.");
    const trilhas = numEm(data.trilhas, 5, 3, 6);
    const setores = numEm(data.setores, 8, 6, 12);
    const pratos = numEm(data.pratos, 3, 2, 4);
    const seekTrilha = numEm(data.seekTrilha, 2, 1, 5);
    const rotacao = numEm(data.rotacao, 8, 4, 20);
    const seekMedio = numEm(data.seekMedio, 9, 1, 30);
    if ([trilhas, setores, pratos, seekTrilha, rotacao, seekMedio].includes(null)) {
      return blockError("O bloco disco aceita trilhas (3 a 6), setores (6 a 12), pratos (2 a 4), seekTrilha (1 a 5), rotacao (4 a 20) e seekMedio (1 a 30).");
    }
    const transfBloco = data.transfBloco === undefined ? 0.1 : data.transfBloco;
    if (!(typeof transfBloco === "number" && transfBloco >= 0.01 && transfBloco <= 1)) return blockError("O bloco disco aceita transfBloco de 0,01 a 1 ms.");
    return cascaRg("disco", data, { trilhas, setores, pratos, seekTrilha, rotacao, seekMedio, transfBloco });
  }

  function renderCorrida(source) {
    const data = parseJson(source);
    if (!data || typeof data !== "object") return blockError("Este bloco corrida tem um erro de formato.");
    const blocos = numEm(data.blocos, 24, 8, 48);
    const ms = numEm(data.msAcesso, 10, 1, 100);
    if (blocos === null || ms === null) return blockError("O bloco corrida aceita blocos (8 a 48) e msAcesso (1 a 100).");
    const alvo = data.alvo === undefined ? Math.round(blocos * 0.7) : data.alvo;
    if (!Number.isInteger(alvo) || alvo < 0 || alvo >= blocos) return blockError("O alvo do bloco corrida precisa estar entre 0 e blocos - 1.");
    return cascaRg("corrida", data, { blocos, alvo, ms });
  }

  function renderBuffering(source) {
    const data = parseJson(source);
    if (!data || typeof data !== "object") return blockError("Este bloco buffering tem um erro de formato.");
    const blocos = numEm(data.blocos, 5, 3, 8);
    const leitura = numEm(data.leitura, 2, 1, 5);
    const cpu = numEm(data.cpu, 1, 1, 5);
    if ([blocos, leitura, cpu].includes(null)) return blockError("O bloco buffering aceita blocos (3 a 8), leitura (1 a 5) e cpu (1 a 5).");
    return cascaRg("buffering", data, { blocos, leitura, cpu });
  }

  function renderAlocacao(source) {
    const data = parseJson(source);
    if (!data || typeof data !== "object") return blockError("Este bloco alocacao tem um erro de formato.");
    return cascaRg("alocacao", data, {});
  }

  // ---- busca-chave: primária x secundária x forma canônica ----
  function iniciarBuscaChave(el, cfg) {
    const app = el.querySelector(".rg-app");
    app.replaceChildren();
    el.__rg = { campo: cfg.campo, texto: cfg.busca, canonica: true };
    const modo = mk("div", "rg-modo");
    modo.setAttribute("role", "group");
    modo.setAttribute("aria-label", "Campo da pesquisa");
    for (const [v, t] of [["matricula", "Por matrícula (chave primária)"], ["nome", "Por nome (chave secundária)"]]) {
      const b = botaoRg(t, "campo", true);
      b.dataset.v = v;
      modo.append(b);
    }
    const linha = mk("div", "rg-ctrl");
    const rot = mk("label", "rg-slide", "Pesquisar ");
    const inp = mk("input", "rg-texto");
    inp.type = "text"; inp.value = cfg.busca; inp.dataset.rg = "texto";
    inp.autocomplete = "off"; inp.spellcheck = false;
    inp.setAttribute("aria-label", "Texto da pesquisa");
    rot.append(inp);
    linha.append(rot, botaoRg("", "canon", true));
    const msg = mk("p", "rg-msg");
    msg.setAttribute("aria-live", "polite");
    app.append(modo, linha, mk("p", "rg-chave"), mk("div", "rg-tabela"), msg);
    atualizarBuscaChave(el, cfg);
  }

  function atualizarBuscaChave(el, cfg) {
    const st = el.__rg;
    const app = el.querySelector(".rg-app");
    const r = calcBusca(cfg.registros, st.campo, st.texto, st.canonica);
    app.querySelectorAll('[data-rg="campo"]').forEach((b) => {
      const on = b.dataset.v === st.campo;
      b.classList.toggle("rg-on", on);
      b.setAttribute("aria-pressed", String(on));
    });
    const canon = app.querySelector('[data-rg="canon"]');
    canon.hidden = st.campo !== "nome";
    canon.textContent = "Forma canônica: " + (st.canonica ? "ligada (MAIÚSCULAS)" : "desligada");
    canon.classList.toggle("rg-on", st.canonica);
    canon.setAttribute("aria-pressed", String(st.canonica));
    const ch = app.querySelector(".rg-chave");
    ch.replaceChildren();
    if (!r.vazio) {
      ch.append("Chave usada na busca: ", mk("code", "", "“" + r.chave + "”"));
      if (r.chave !== st.texto.trim()) ch.append(" (você digitou “" + st.texto.trim() + "”)");
    }
    const tab = app.querySelector(".rg-tabela");
    tab.replaceChildren();
    const cab = mk("div", "rg-reg rg-reg-cab");
    cab.append(mk("span", "rg-reg-n", "RRN"), mk("span", "rg-reg-c", "matrícula"), mk("span", "rg-reg-c", "nome"), mk("span", "rg-reg-s", ""));
    tab.append(cab);
    cfg.registros.forEach((reg, i) => {
      const achou = r.achados.includes(i);
      const lido = i < r.lidos;
      const linha = mk("div", "rg-reg" + (achou ? " rg-achou" : lido ? " rg-leu" : ""));
      linha.append(mk("span", "rg-reg-n", "R" + i), mk("span", "rg-reg-c", reg.matricula), mk("span", "rg-reg-c", reg.nome), mk("span", "rg-reg-s", achou ? "✔ achou" : lido ? "lido" : ""));
      tab.append(linha);
    });
    const n = cfg.registros.length;
    const msg = app.querySelector(".rg-msg");
    msg.classList.toggle("rg-ok", r.achados.length > 0);
    if (r.vazio) msg.textContent = "Digite uma chave para pesquisar.";
    else if (st.campo === "matricula") {
      msg.textContent = r.achados.length
        ? "Achou com " + r.lidos + " leitura(s) e parou: a matrícula é única, então não existe outro registro igual."
        : "Não existe essa matrícula. Foi preciso ler o arquivo inteiro (" + n + " leituras) para ter certeza.";
    } else if (r.achados.length) {
      msg.textContent = r.achados.length + " registro(s) com esse nome. Leu o arquivo inteiro (" + n + " leituras), porque podia haver mais um.";
    } else if (r.quase) {
      msg.textContent = "Nenhum! Os nomes estão guardados em MAIÚSCULAS e a chave “" + r.chave + "” não está. Ligue a forma canônica.";
    } else {
      msg.textContent = "Nenhum registro com esse nome. Leu o arquivo inteiro (" + n + " leituras).";
    }
  }

  // ---- tecnicas-campos: o mesmo registro guardado de quatro jeitos ----
  const TECNICAS_ROTULO = { estrutura: "Tamanho fixo", comprimento: "Indicador de comprimento", delimitador: "Delimitador", keyword: "keyword=value" };
  const TECNICAS_NOTA = {
    estrutura: "Cada campo tem um tamanho combinado de antemão: o que sobra é desperdício e o que passa é cortado.",
    comprimento: "Cada campo guarda o próprio tamanho (2 bytes) antes do dado. Não desperdiça, mas gasta bytes com os tamanhos.",
    delimitador: "Um caractere especial (aqui, |) marca o fim de cada campo. Gasta 1 byte por campo. Experimente digitar | em um valor!",
    keyword: "Cada campo diz o próprio nome. É fácil de ler e de achar um campo perdido, mas é o que mais gasta bytes.",
  };

  function iniciarTecnicas(el, cfg) {
    const app = el.querySelector(".rg-app");
    app.replaceChildren();
    el.__rg = { tec: cfg.tecnica, valor: cfg.campos.map((c) => c.valor) };
    const ctrl = mk("div", "rg-ctrl");
    cfg.campos.forEach((c, i) => {
      const l = mk("label", "rg-slide");
      l.append(mk("span", "rg-nome rg-c" + (i % 4), c.nome));
      const inp = mk("input", "rg-texto");
      inp.type = "text"; inp.value = c.valor; inp.maxLength = 40;
      inp.dataset.rg = "valor"; inp.dataset.i = String(i);
      inp.autocomplete = "off"; inp.spellcheck = false;
      inp.setAttribute("aria-label", "Valor do campo " + c.nome);
      l.append(inp);
      ctrl.append(l);
    });
    const modo = mk("div", "rg-modo");
    modo.setAttribute("role", "group");
    modo.setAttribute("aria-label", "Técnica para manter os campos");
    for (const t of TECNICAS_CAMPO) {
      const b = botaoRg(TECNICAS_ROTULO[t], "tec", true);
      b.dataset.v = t;
      modo.append(b);
    }
    const msg = mk("p", "rg-msg");
    msg.setAttribute("aria-live", "polite");
    app.append(ctrl, modo, mk("div", "rg-cells rg-bytes"), mk("p", "rg-legenda"), mk("p", "rg-linha"), mk("div", "rg-comp"), msg);
    atualizarTecnicas(el, cfg);
  }

  function atualizarTecnicas(el, cfg) {
    const st = el.__rg;
    const app = el.querySelector(".rg-app");
    app.querySelectorAll('[data-rg="tec"]').forEach((b) => {
      const on = b.dataset.v === st.tec;
      b.classList.toggle("rg-on", on);
      b.setAttribute("aria-pressed", String(on));
    });
    const r = calcTecnica(cfg.campos, st.valor, st.tec);
    const faixa = app.querySelector(".rg-bytes");
    faixa.replaceChildren();
    for (const s of r.segs) {
      if (s.tipo === "vazio") { for (let k = 0; k < s.bytes; k++) faixa.append(celula("rg-vazio")); continue; }
      const cls = s.tipo === "dado" ? "rg-c" + (s.i % 4) : s.tipo === "len" ? "rg-t-len" : s.tipo === "sep" ? "rg-t-sep" : "rg-t-chave";
      for (const k of calcCampo(s.texto, 1e6).cels) faixa.append(celula(cls + (k.cont ? " rg-cont" : ""), k.cont ? "" : k.ch === " " ? "\u00b7" : k.ch));
    }
    const leg = app.querySelector(".rg-legenda");
    leg.replaceChildren();
    const chip = (cls, t) => { const c = mk("span", "rg-chip " + cls, t); leg.append(c, " "); };
    cfg.campos.forEach((c, i) => chip("rg-c" + (i % 4), "dado: " + c.nome));
    if (st.tec === "estrutura") chip("rg-vazio", "sem uso");
    if (st.tec === "comprimento") chip("rg-t-len", "tamanho");
    if (st.tec === "keyword") chip("rg-t-chave", "nome=");
    if (st.tec === "delimitador" || st.tec === "keyword") chip("rg-t-sep", "separador");
    app.querySelector(".rg-linha").innerHTML = "<strong>" + r.total + "</strong> bytes no total · <strong>" + r.util + "</strong> de dado · <strong class=\"" + (r.extra ? "rg-ruim" : "rg-bom") + "\">" + r.extra + "</strong> " + (st.tec === "estrutura" ? "sem uso" : "só de organização");
    const comp = app.querySelector(".rg-comp");
    comp.replaceChildren();
    const totais = TECNICAS_CAMPO.map((t) => calcTecnica(cfg.campos, st.valor, t).total);
    const maior = Math.max(...totais, 1);
    TECNICAS_CAMPO.forEach((t, k) => {
      const linha = mk("div", "rg-comp-l" + (t === st.tec ? " rg-sel" : ""));
      const barra = mk("span", "rg-comp-b");
      barra.style.width = Math.max(4, Math.round((totais[k] * 100) / maior)) + "%";
      linha.append(mk("span", "rg-comp-t", TECNICAS_ROTULO[t]), barra, mk("span", "rg-comp-v", totais[k] + " bytes"));
      comp.append(linha);
    });
    const msg = app.querySelector(".rg-msg");
    let aviso = "";
    if (r.cortes.length) aviso = " ⚠ Dado cortado: “" + r.cortes.map((c) => c.texto).join("”, “") + "” não coube no campo.";
    if (r.lidos !== cfg.campos.length) aviso = " ⚠ O programa vai ler " + r.lidos + " campos em vez de " + cfg.campos.length + ": o | dentro do dado foi confundido com um separador!";
    msg.textContent = TECNICAS_NOTA[st.tec] + aviso;
    msg.classList.toggle("rg-ok", !aviso);
  }

  // ---- disco: pratos, trilhas, setores e o custo de um acesso ----
  const SVG_NS = "http://www.w3.org/2000/svg";

  function svgEl(tag, attrs) {
    const e = document.createElementNS(SVG_NS, tag);
    for (const k of Object.keys(attrs || {})) e.setAttribute(k, String(attrs[k]));
    return e;
  }

  function caminhoSetor(cx, cy, r1, r2, a1, a2) {
    const p = (r, a) => (cx + r * Math.cos(a)).toFixed(2) + " " + (cy + r * Math.sin(a)).toFixed(2);
    return "M " + p(r2, a1) + " A " + r2 + " " + r2 + " 0 0 1 " + p(r2, a2) + " L " + p(r1, a2) + " A " + r1 + " " + r1 + " 0 0 0 " + p(r1, a1) + " Z";
  }

  function iniciarDisco(el, cfg) {
    const app = el.querySelector(".rg-app");
    app.replaceChildren();
    el.__rg = { cab: { t: 0, s: 0 }, ult: null, n: 20 };
    const topo = mk("div", "rg-disco-topo");
    const fig = mk("div", "rg-disco-fig");
    const svg = svgEl("svg", { viewBox: "0 0 260 260", role: "group", "aria-label": "Prato do disco visto de cima: " + cfg.trilhas + " trilhas e " + cfg.setores + " setores. Clique em um setor para lê-lo." });
    svg.setAttribute("class", "rg-svg-disco");
    fig.append(svg, mk("p", "rg-nota", "Clique (ou Tab + Enter) em um setor para lê-lo."));
    const lat = mk("div", "rg-disco-lat");
    const svg2 = svgEl("svg", { viewBox: "0 0 " + (cfg.trilhas * 34 + 8) + " " + (cfg.pratos * 30 + 8), role: "img", "aria-label": "Vista lateral: os mesmos números de trilha em todos os pratos formam um cilindro." });
    svg2.setAttribute("class", "rg-svg-cil");
    lat.append(svg2, mk("p", "rg-nota rg-cil-nota"));
    topo.append(fig, lat);
    const acoes = mk("div", "rg-acoes");
    acoes.append(botaoRg("Ler o próximo setor", "proximo"), botaoRg("Reiniciar", "reinicia", true));
    const msg = mk("p", "rg-msg");
    msg.setAttribute("aria-live", "polite");
    const muitos = mk("div", "rg-muitos");
    const sl = mk("label", "rg-slide", "blocos lidos ");
    const rng = mk("input");
    rng.type = "range"; rng.min = "2"; rng.max = "60"; rng.value = "20"; rng.dataset.rg = "n";
    rng.setAttribute("aria-label", "Quantidade de blocos lidos");
    sl.append(rng, mk("output", "rg-tamval"));
    muitos.append(mk("p", "rg-sub", "E se forem vários blocos? (valores típicos de um disco real)"), sl, mk("div", "rg-barras"));
    app.append(topo, acoes, mk("div", "rg-custo"), msg, muitos);
    el.__rg.svg = svg;
    el.__rg.svg2 = svg2;
    desenharDisco(el, cfg);
  }

  function lerDisco(el, cfg, t, s) {
    // a cabeça termina o setor lido e fica sobre o seguinte: ler o vizinho não custa seek nem espera
    const st = el.__rg;
    st.ult = { de: st.cab, alvo: { t, s }, custo: calcAcessoDisco(cfg, st.cab, { t, s }) };
    st.cab = { t, s: (s + 1) % cfg.setores };
    desenharDisco(el, cfg);
  }

  function desenharDisco(el, cfg) {
    const st = el.__rg;
    const app = el.querySelector(".rg-app");
    const { trilhas: T, setores: S } = cfg;
    const cx = 130, cy = 130, rOut = 122, rIn = 30;
    const w = (rOut - rIn) / T;
    const ang = (s) => -Math.PI / 2 + (s * 2 * Math.PI) / S;
    const ult = st.ult;
    const espera = new Set();
    if (ult) for (let k = 0; k < ult.custo.espera; k++) espera.add((ult.de.s + k) % S);
    const svg = st.svg;
    svg.replaceChildren();
    for (let t = 0; t < T; t++) {
      for (let s = 0; s < S; s++) {
        const r2 = rOut - t * w;
        const p = svgEl("path", { d: caminhoSetor(cx, cy, r2 - w, r2, ang(s), ang(s + 1)), tabindex: 0, role: "button", "aria-label": "trilha " + t + ", setor " + s });
        let cls = "rg-set" + ((t + s) % 2 ? " rg-set-b" : "");
        if (ult && ult.alvo.t === t && ult.alvo.s === s) cls += " rg-set-alvo";
        else if (ult && ult.alvo.t === t && espera.has(s)) cls += " rg-set-espera";
        p.setAttribute("class", cls);
        const ler = () => {
          lerDisco(el, cfg, t, s);
          const foco = st.svg.querySelector('path[aria-label="trilha ' + t + ", setor " + s + '"]');
          if (foco) foco.focus();
        };
        p.addEventListener("click", ler);
        p.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); ler(); } });
        svg.append(p);
      }
    }
    svg.append(svgEl("circle", { cx, cy, r: rIn - 2, class: "rg-eixo" }));
    // trajeto do seek (de onde a cabeça estava até a trilha do alvo) e posição atual da cabeça
    const rMeio = (t) => rOut - (t + 0.5) * w;
    const ponto = (t, s) => [cx + rMeio(t) * Math.cos(ang(s)), cy + rMeio(t) * Math.sin(ang(s))];
    if (ult && ult.de.t !== ult.alvo.t) {
      const [x1, y1] = ponto(ult.de.t, ult.de.s);
      const [x2, y2] = ponto(ult.alvo.t, ult.de.s);
      svg.append(svgEl("line", { x1, y1, x2, y2, class: "rg-seek-linha" }));
      svg.append(svgEl("circle", { cx: x1, cy: y1, r: 5, class: "rg-cab-antes" }));
    }
    const [hx, hy] = ponto(st.cab.t, st.cab.s);
    const [bx, by] = [cx + (rOut + 6) * Math.cos(ang(st.cab.s)), cy + (rOut + 6) * Math.sin(ang(st.cab.s))];
    svg.append(svgEl("line", { x1: bx, y1: by, x2: hx, y2: hy, class: "rg-braco" }));
    svg.append(svgEl("circle", { cx: hx, cy: hy, r: 5, class: "rg-cab" }));

    // vista lateral: a trilha escolhida em todos os pratos é um cilindro
    const sel = ult ? ult.alvo.t : st.cab.t;
    const svg2 = st.svg2;
    svg2.replaceChildren();
    for (let p = 0; p < cfg.pratos; p++) {
      for (let t = 0; t < T; t++) {
        svg2.append(svgEl("rect", { x: 4 + t * 34, y: 4 + p * 30, width: 30, height: 22, rx: 4, class: "rg-cil" + (t === sel ? " rg-cil-sel" : "") }));
      }
    }
    app.querySelector(".rg-cil-nota").textContent = "Vista lateral: " + cfg.pratos + " pratos. As trilhas de número " + sel + " formam o cilindro " + sel + ".";

    const custo = app.querySelector(".rg-custo");
    custo.replaceChildren();
    const msg = app.querySelector(".rg-msg");
    msg.classList.remove("rg-ok");
    if (!ult) {
      msg.textContent = "A cabeça de leitura (o ponto na ponta da haste) está na trilha 0. Clique em um setor distante e depois no setor logo ao lado do que você leu.";
    } else {
      const c = ult.custo;
      const barra = mk("div", "rg-pilha");
      for (const [cls, v, rot] of [["rg-p-seek", c.seek, "seek"], ["rg-p-lat", c.rot, "latência"], ["rg-p-tr", c.transf, "transf."]]) {
        if (v <= 0) continue;
        const seg = mk("span", "rg-pseg " + cls, rot);
        seg.style.flexGrow = String(v);
        barra.append(seg);
      }
      const linha = mk("p", "rg-linha");
      linha.innerHTML = "Trilha <strong>" + ult.alvo.t + "</strong>, setor <strong>" + ult.alvo.s + "</strong>: " +
        "<span class=\"rg-k-seek\">seek " + fmtDec(c.seek) + " ms</span> + <span class=\"rg-k-lat\">latência " + fmtDec(c.rot) + " ms</span> + <span class=\"rg-k-tr\">transferência " + fmtDec(c.transf) + " ms</span> = <strong>" + fmtDec(c.total) + " ms</strong>";
      custo.append(barra, linha);
      if (!c.seek && !c.espera) { msg.textContent = "Setor vizinho: sem seek e sem espera. Só a transferência! É por isso que ler em sequência é rápido."; msg.classList.add("rg-ok"); }
      else if (!c.seek) msg.textContent = "Mesma trilha: sem seek, mas " + c.espera + " setor(es) tiveram de passar sob a cabeça (latência rotacional).";
      else msg.textContent = "A cabeça atravessou " + (c.seek / cfg.seekTrilha) + " trilha(s) (seek) e ainda esperou o setor girar até ela. Pular de lugar é a parte cara.";
    }
    const nBlocos = st.n;
    const m = calcMuitos(nBlocos, cfg.seekMedio, cfg.rotacao / 2, cfg.transfBloco);
    app.querySelector(".rg-muitos output").textContent = nBlocos + " blocos";
    const barras = app.querySelector(".rg-barras");
    barras.replaceChildren();
    for (const [rot, v, cls] of [["Em sequência (vizinhos)", m.seq, "rg-p-tr"], ["Espalhados pelo disco", m.esp, "rg-p-seek"]]) {
      const l = mk("div", "rg-comp-l");
      const b = mk("span", "rg-comp-b " + cls);
      b.style.width = Math.max(2, Math.round((v * 100) / m.esp)) + "%";
      l.append(mk("span", "rg-comp-t", rot), b, mk("span", "rg-comp-v", fmtTempo(v)));
      barras.append(l);
    }
    const razao = m.esp / m.seq;
    const resumo = mk("p", "rg-linha");
    resumo.innerHTML = "Espalhados custam <strong class=\"rg-ruim\">" + fmtDec(razao) + " vezes</strong> mais. (seek " + cfg.seekMedio + " ms, latência " + fmtDec(cfg.rotacao / 2) + " ms, transferência " + String(cfg.transfBloco).replace(".", ",") + " ms por bloco)";
    barras.append(resumo);
  }

  // ---- corrida: quantos acessos cada organização precisa para achar um registro ----
  const GRANDE_BLOCOS = 1000000;

  function iniciarCorrida(el, cfg) {
    const app = el.querySelector(".rg-app");
    app.replaceChildren();
    el.__rg = { alvo: cfg.alvo, grande: false };
    app.append(mk("p", "rg-sub", "Clique no bloco onde está o registro procurado:"));
    const faixa = mk("div", "rg-pick");
    faixa.setAttribute("role", "group");
    faixa.setAttribute("aria-label", "Blocos do arquivo");
    for (let i = 0; i < cfg.blocos; i++) {
      const b = mk("button", "rg-bq", String(i));
      b.type = "button"; b.dataset.rg = "alvo"; b.dataset.i = String(i);
      b.setAttribute("aria-label", "Bloco " + i);
      faixa.append(b);
    }
    app.append(faixa);
    const pistas = mk("div", "rg-pistas");
    pistas.setAttribute("aria-live", "polite");
    for (const [k, nome, nota] of [
      ["seq", "Sequencial", "lê do início até achar"],
      ["bin", "Ordenado + busca binária", "arquivo ordenado pela chave"],
      ["ind", "Indexado", "um índice diz onde está"],
      ["hash", "Hash", "uma função calcula a posição"],
    ]) {
      const p = mk("div", "rg-lane rg-pista");
      p.dataset.k = k;
      p.append(mk("span", "rg-lbl", nome), mk("span", "rg-nota", nota), mk("div", "rg-mini-faixa"), mk("p", "rg-conta"));
      for (let i = 0; i < cfg.blocos; i++) p.querySelector(".rg-mini-faixa").append(mk("span", "rg-quad"));
      pistas.append(p);
    }
    const acoes = mk("div", "rg-acoes");
    acoes.append(botaoRg("E se o arquivo tivesse 1 milhão de blocos?", "grande"));
    app.append(pistas, acoes, mk("p", "rg-nota rg-rodape"));
    atualizarCorrida(el, cfg);
  }

  function atualizarCorrida(el, cfg) {
    const st = el.__rg;
    const app = el.querySelector(".rg-app");
    const N = st.grande ? GRANDE_BLOCOS : cfg.blocos;
    const alvo = st.grande ? Math.round((st.alvo * (N - 1)) / (cfg.blocos - 1)) : st.alvo;
    const r = calcCorrida(N, alvo);
    app.classList.toggle("rg-grande", st.grande);
    app.querySelectorAll(".rg-pick .rg-bq").forEach((b) => {
      const i = Number(b.dataset.i);
      b.classList.toggle("rg-sel", i === st.alvo);
      b.setAttribute("aria-pressed", String(i === st.alvo));
    });
    const pinta = (pista, lidos, achou) => {
      pista.querySelectorAll(".rg-quad").forEach((q, i) => { q.className = "rg-quad" + (i === achou ? " rg-alvo" : lidos.has(i) ? " rg-lido" : ""); });
    };
    const lerSeq = new Set();
    for (let i = 0; i < r.seq; i++) lerSeq.add(i);
    const seqSet = st.grande ? new Set() : lerSeq;
    const binSet = st.grande ? new Set() : new Set(r.bin);
    const mostra = (k, qtd, detalhe) => {
      const p = app.querySelector('.rg-pista[data-k="' + k + '"]');
      p.querySelector(".rg-conta").innerHTML = "<strong class=\"" + (qtd > 20 ? "rg-ruim" : "rg-bom") + "\">" + fmtNum(qtd) + "</strong> acesso" + (qtd === 1 ? "" : "s") + " · ≈ " + fmtTempo(qtd * cfg.ms) + (detalhe ? "<small>" + detalhe + "</small>" : "");
      return p;
    };
    pinta(mostra("seq", r.seq, ""), seqSet, st.grande ? -1 : alvo);
    pinta(mostra("bin", r.bin.length, ""), binSet, st.grande ? -1 : alvo);
    pinta(mostra("ind", r.indice, r.alturaIndice + " do índice + 1 do dado"), new Set(), st.grande ? -1 : alvo);
    pinta(mostra("hash", r.hash, ""), new Set(), st.grande ? -1 : alvo);
    app.querySelector('[data-rg="grande"]').textContent = st.grande ? "Voltar ao exemplo pequeno" : "E se o arquivo tivesse 1 milhão de blocos?";
    app.querySelector(".rg-rodape").textContent = "Cada acesso ao disco custa " + cfg.ms + " ms (valor ilustrativo)." + (st.grande ? " Com " + fmtNum(N) + " blocos, o registro está no bloco " + fmtNum(alvo) + "." : "");
  }

  // ---- buffering: um buffer x dois buffers ----
  function iniciarBuffering(el, cfg) {
    const app = el.querySelector(".rg-app");
    app.replaceChildren();
    el.__rg = { l: cfg.leitura, c: cfg.cpu };
    const ctrl = mk("div", "rg-ctrl");
    for (const [rot, ch, v] of [["disco leva", "leitura", cfg.leitura], ["CPU leva", "cpu", cfg.cpu]]) {
      const l = mk("label", "rg-slide", rot + " ");
      const r = mk("input");
      r.type = "range"; r.min = "1"; r.max = "5"; r.step = "1"; r.value = String(v); r.dataset.rg = ch;
      r.setAttribute("aria-label", rot + " por bloco");
      l.append(r, mk("output", "rg-tamval"));
      ctrl.append(l);
    }
    const msg = mk("p", "rg-msg");
    msg.setAttribute("aria-live", "polite");
    app.append(ctrl, mk("div", "rg-gantts"), mk("div", "rg-nums"), msg);
    atualizarBuffering(el, cfg);
  }

  function desenharGantt(titulo, d, escala) {
    const caixa = mk("div", "rg-gantt");
    caixa.append(mk("p", "rg-lbl", titulo + ": termina no tempo " + d.total));
    for (const [rot, lista, prefixo] of [["Disco", d.leit, "lê"], ["CPU", d.proc, "processa"]]) {
      const linha = mk("div", "rg-gl");
      linha.append(mk("span", "rg-gl-rot", rot));
      const trilho = mk("div", "rg-gl-trilho");
      lista.forEach(([ini, fim], i) => {
        const b = mk("span", "rg-gb rg-c" + (i % 4), "B" + (i + 1));
        b.style.left = (ini * 100) / escala + "%";
        b.style.width = ((fim - ini) * 100) / escala + "%";
        b.title = prefixo + " o bloco " + (i + 1) + ": do tempo " + ini + " ao " + fim;
        trilho.append(b);
      });
      linha.append(trilho);
      caixa.append(linha);
    }
    return caixa;
  }

  function atualizarBuffering(el, cfg) {
    const st = el.__rg;
    const app = el.querySelector(".rg-app");
    const sliders = app.querySelectorAll(".rg-slide");
    sliders[0].querySelector("output").textContent = st.l + " un.";
    sliders[1].querySelector("output").textContent = st.c + " un.";
    const r = calcBuffering(cfg.blocos, st.l, st.c);
    const escala = r.simples.total;
    const g = app.querySelector(".rg-gantts");
    g.replaceChildren(desenharGantt("1 buffer", r.simples, escala), desenharGantt("2 buffers (buffering duplo)", r.duplo, escala));
    const ganho = r.simples.total - r.duplo.total;
    const nums = app.querySelector(".rg-nums");
    nums.replaceChildren();
    const item = (rot, val, cls) => { const d = mk("div", "rg-num"); d.append(mk("strong", cls || "", String(val)), mk("span", "", rot)); return d; };
    nums.append(item("tempo com 1 buffer", r.simples.total), item("tempo com 2 buffers", r.duplo.total, "rg-bom"), item("tempo economizado", ganho + " (" + Math.round((ganho * 100) / r.simples.total) + "%)", ganho ? "rg-bom" : ""));
    const msg = app.querySelector(".rg-msg");
    msg.classList.remove("rg-ok");
    if (st.l > st.c) msg.textContent = "O disco é o gargalo: a CPU termina cada bloco e espera o próximo. O buffering duplo esconde o tempo da CPU.";
    else if (st.l < st.c) msg.textContent = "A CPU é o gargalo: o disco enche um buffer e precisa esperar o outro ficar livre.";
    else msg.textContent = "Disco e CPU levam o mesmo tempo: os dois trabalham o tempo todo, sem espera.";
  }

  // ---- alocacao: como os blocos de um arquivo ficam no disco ----
  const ALOC_TOTAL = 12;
  const ALOCACOES = [
    {
      id: "contigua", nome: "Contígua",
      A: [2, 3, 4, 5], outros: { 0: "B", 6: "C", 7: "C", 10: "D" },
      leitura: "1 posicionamento: os blocos são vizinhos.", direto: "Sim: bloco inicial + posição.",
      bloqueia: "Bloqueado: o bloco 6 já é de outro arquivo (C). Para crescer, seria preciso copiar o arquivo inteiro para outro lugar.",
    },
    {
      id: "ligada", nome: "Ligada",
      A: [1, 4, 6, 9], ptr: { 1: "4", 4: "6", 6: "9", 9: "fim" }, outros: { 0: "B", 2: "C", 5: "D", 7: "B", 10: "C" },
      leitura: "Até 4 posicionamentos: um por bloco, seguindo os ponteiros.", direto: "Não: para chegar ao 3º bloco, passa pelo 1º e pelo 2º.",
      depois: { A: [1, 4, 6, 9, 11], ptr: { 1: "4", 4: "6", 6: "9", 9: "11", 11: "fim" }, nota: "Fácil: pegou o bloco livre 11 e ligou o 9 a ele." },
    },
    {
      id: "combinada", nome: "Combinada (clusters)",
      A: [1, 2, 6, 7], ptr: { 2: "6", 7: "fim" }, clusters: [[1, 2], [6, 7]], outros: { 0: "B", 3: "C", 4: "C", 5: "D", 8: "B", 9: "B" },
      leitura: "2 posicionamentos: um por grupo de blocos vizinhos.", direto: "Quase: pula de grupo em grupo, e dentro do grupo é direto.",
      depois: { A: [1, 2, 6, 7, 10, 11], ptr: { 2: "6", 7: "10", 11: "fim" }, clusters: [[1, 2], [6, 7], [10, 11]], nota: "Fácil: alocou outro grupo (10 e 11) e ligou o 7 a ele." },
    },
    {
      id: "indexada", nome: "Indexada",
      A: [1, 4, 6, 9], idx: 11, outros: { 0: "B", 2: "C", 3: "C", 5: "D", 7: "B" },
      leitura: "1 acesso ao índice + 1 por bloco de dados.", direto: "Sim: lê o índice e vai direto ao bloco (2 acessos).",
      depois: { A: [1, 4, 6, 9, 8], nota: "Fácil: o bloco livre 8 entrou e o índice ganhou mais uma entrada." },
    },
  ];

  function iniciarAlocacao(el) {
    const app = el.querySelector(".rg-app");
    app.replaceChildren();
    el.__rg = { m: 0, cresceu: false, aviso: "" };
    const modo = mk("div", "rg-modo");
    modo.setAttribute("role", "group");
    modo.setAttribute("aria-label", "Método de alocação");
    ALOCACOES.forEach((a, i) => {
      const b = botaoRg(a.nome, "metodo", true);
      b.dataset.i = String(i);
      modo.append(b);
    });
    const msg = mk("p", "rg-msg");
    msg.setAttribute("aria-live", "polite");
    const info = mk("dl", "rg-info");
    app.append(modo, mk("div", "rg-aloc"), mk("p", "rg-legenda"), info, mk("div", "rg-acoes"), msg);
    app.querySelector(".rg-acoes").append(botaoRg("Crescer o arquivo A em 1 bloco", "cresce"));
    atualizarAlocacao(el);
  }

  function atualizarAlocacao(el) {
    const st = el.__rg;
    const app = el.querySelector(".rg-app");
    const L = ALOCACOES[st.m];
    app.querySelectorAll('[data-rg="metodo"]').forEach((b) => {
      const on = Number(b.dataset.i) === st.m;
      b.classList.toggle("rg-on", on);
      b.setAttribute("aria-pressed", String(on));
    });
    const dep = st.cresceu && L.depois ? L.depois : null;
    const A = dep ? dep.A : L.A;
    const ptr = dep && dep.ptr ? dep.ptr : L.ptr || {};
    const clusters = dep && dep.clusters ? dep.clusters : L.clusters || [];
    const faixa = app.querySelector(".rg-aloc");
    faixa.replaceChildren();
    for (let b = 0; b < ALOC_TOTAL; b++) {
      const ehA = A.includes(b);
      const ehIdx = L.idx === b;
      const outro = L.outros[b];
      const cel = mk("div", "rg-ab" + (ehA ? " rg-ab-a" : ehIdx ? " rg-ab-idx" : outro ? " rg-ab-o" : " rg-ab-livre"));
      for (const par of clusters) { if (par[0] === b) cel.classList.add("rg-cl-e"); if (par[1] === b) cel.classList.add("rg-cl-d"); }
      const novo = dep && (dep.A.length > L.A.length) && !L.A.includes(b) && ehA;
      if (novo) cel.classList.add("rg-ab-novo");
      cel.append(mk("small", "", String(b)), mk("b", "", ehA ? "A" : ehIdx ? "índ." : outro || "·"));
      if (ehA && ptr[b] !== undefined) cel.append(mk("small", "rg-ab-p", "→ " + ptr[b]));
      if (ehIdx) cel.append(mk("small", "rg-ab-p", A.join(",")));
      cel.setAttribute("aria-label", "Bloco " + b + ": " + (ehA ? "arquivo A" : ehIdx ? "bloco de índice" : outro ? "outro arquivo" : "livre"));
      faixa.append(cel);
    }
    app.querySelector(".rg-legenda").innerHTML = "<span class=\"rg-chip rg-ab-a\">A</span> nosso arquivo &nbsp;<span class=\"rg-chip rg-ab-o\">B C D</span> outros arquivos &nbsp;<span class=\"rg-chip rg-ab-livre\">·</span> livre" + (L.idx !== undefined ? " &nbsp;<span class=\"rg-chip rg-ab-idx\">índ.</span> índice de A" : "");
    const info = app.querySelector(".rg-info");
    info.replaceChildren();
    const par = (t, d) => { info.append(mk("dt", "", t), mk("dd", "", d)); };
    par("Ler o arquivo todo", L.leitura);
    par("Ir direto ao 3º bloco", L.direto);
    const cresce = app.querySelector('[data-rg="cresce"]');
    cresce.textContent = st.cresceu ? "Desfazer" : "Crescer o arquivo A em 1 bloco";
    const msg = app.querySelector(".rg-msg");
    msg.classList.toggle("rg-ok", !!dep);
    msg.textContent = st.aviso || (dep ? dep.nota : "Escolha um método e tente crescer o arquivo.");
  }

  // ---- exercícios interativos: montagem e verificação ----
  function botaoRg(texto, acao, sec) {
    const b = mk("button", "rg-btn" + (sec ? " rg-sec" : ""), texto);
    b.type = "button";
    b.dataset.rg = acao;
    return b;
  }

  function dsMsg(el, texto, ok) {
    const m = el.querySelector(".rg-app > .rg-msg");
    m.textContent = texto || "";
    m.hidden = !texto;
    m.classList.toggle("rg-ok", !!ok);
  }

  function dsAcerto(el, cfg, texto) {
    el.__rg.feito = true;
    el.dataset.feito = "true";
    el.classList.add("rg-resolvido");
    const res = el.querySelector(".rg-app > .rg-res");
    res.replaceChildren(mk("strong", "rg-res-tit", "Resolução"));
    for (const t of cfg.resolucao) {
      const p = mk("p");
      p.innerHTML = renderInline(t);
      res.append(p);
    }
    res.hidden = false;
    dsMsg(el, texto || "✅ Correto! Veja a resolução abaixo.", true);
    el.querySelectorAll(".rg-acoes button").forEach((b) => { b.disabled = true; });
    el.dispatchEvent(new CustomEvent("desafio-feito", { bubbles: true }));
  }

  function iniciarDesafio(el, cfg) {
    const app = el.querySelector(".rg-app");
    app.replaceChildren();
    el.__rg = { feito: false };
    if (cfg.enunciado) {
      const p = mk("p", "rg-enun");
      p.innerHTML = renderInline(cfg.enunciado);
      app.append(p);
    }
    const msg = mk("p", "rg-msg");
    msg.hidden = true;
    msg.setAttribute("aria-live", "polite");
    const res = mk("div", "rg-res");
    res.hidden = true;
    app.append(mk("div", "rg-corpo"), mk("div", "rg-acoes"), msg, res);
    ({ calculo: iniciarDsCalculo, struct: iniciarDsStruct, campos: iniciarDsCampos, ordem: iniciarDsOrdem, classificar: iniciarDsClassificar })[cfg.tipo](el, cfg);
  }

  // -- calculo --
  function iniciarDsCalculo(el, cfg) {
    const corpo = el.querySelector(".rg-corpo");
    if (cfg.figura) corpo.append(mk("div", "rg-fig"));
    cfg.campos.forEach((c, i) => {
      const linha = mk("div", "rg-calc");
      linha.dataset.i = String(i);
      const inp = mk("input", "rg-resp");
      inp.type = "text"; inp.inputMode = "numeric"; inp.autocomplete = "off"; inp.spellcheck = false;
      inp.dataset.rg = "resp"; inp.dataset.i = String(i);
      inp.setAttribute("aria-label", c.rotulo);
      const entrada = mk("div", "rg-calc-in");
      entrada.append(inp);
      if (c.unidade) entrada.append(mk("span", "rg-unid", c.unidade));
      linha.append(mk("span", "rg-calc-rot", c.rotulo), entrada, mk("p", "rg-fb"));
      corpo.append(linha);
    });
    el.querySelector(".rg-acoes").append(botaoRg("Verificar", "verificar"));
    desenharFiguraDs(el, cfg, false);
  }

  function desenharFiguraDs(el, cfg, resolvido) {
    const fig = el.querySelector(".rg-fig");
    if (!fig) return;
    fig.replaceChildren();
    const f = cfg.figura;
    if (f.tipo === "rrn") {
      const faixa = mk("div", "rg-faixa");
      faixa.setAttribute("role", "img");
      faixa.setAttribute("aria-label", "Arquivo com cabeçalho e " + f.n + " registros");
      const cab = mk("span", "rg-rec rg-cabec");
      cab.append(mk("b", "", "cab"), mk("small", "", resolvido ? "0" : "\u00a0"));
      faixa.append(cab);
      for (let i = 0; i < f.n; i++) {
        const alvo = i === f.rrn;
        const r = mk("span", "rg-rec" + (alvo ? (resolvido ? " rg-sel" : " rg-pergunta") : ""));
        r.append(mk("b", "", "R" + i), mk("small", "", resolvido ? String(calcOffset(f.cab, f.tam, i)) : alvo ? "?" : "\u00a0"));
        faixa.append(r);
      }
      faixa.append(mk("span", "rg-rec rg-mais", "…"));
      fig.append(faixa);
    } else if (resolvido && f.tipo === "blocos") {
      const area = mk("div", "rg-area");
      desenharBlocosArea(area, calcBlocos(f.bloco, f.registro, f.registros, f.espalhada));
      fig.append(area);
    } else if (resolvido && f.tipo === "struct") {
      const r = calcStruct(f.campos, f.campos.map((_, i) => i));
      const m = memoriaStruct(r, f.campos);
      fig.append(m.mem, m.escala);
    }
    if (f.legenda && (resolvido || f.tipo === "rrn")) fig.append(mk("p", "rg-nota", f.legenda));
    fig.hidden = !fig.childNodes.length;
  }

  function verificarDsCalculo(el, cfg) {
    let certos = 0;
    let vazios = 0;
    cfg.campos.forEach((c, i) => {
      const linha = el.querySelector('.rg-calc[data-i="' + i + '"]');
      const inp = linha.querySelector("input");
      const fb = linha.querySelector(".rg-fb");
      if (linha.dataset.ok === "1") { certos++; return; }
      const v = lerNumero(inp.value);
      fb.classList.remove("rg-fb-ok");
      if (v === null) {
        vazios++;
        inp.classList.add("rg-errado");
        fb.textContent = "Digite um número.";
      } else if (v === c.resposta) {
        certos++;
        linha.dataset.ok = "1";
        inp.disabled = true;
        inp.classList.remove("rg-errado");
        inp.classList.add("rg-certo");
        fb.classList.add("rg-fb-ok");
        fb.textContent = "✓ Correto";
      } else {
        const d = c.dicas.find((x) => x.valor === v);
        inp.classList.add("rg-errado");
        fb.textContent = d ? d.texto : c.dica || "Ainda não. Confira a conta e tente de novo.";
      }
    });
    if (certos === cfg.campos.length) {
      if (cfg.figura) desenharFiguraDs(el, cfg, true);
      dsAcerto(el, cfg);
    } else if (vazios) {
      dsMsg(el, "Preencha todos os campos com um número.", false);
    } else {
      dsMsg(el, certos + " de " + cfg.campos.length + " certos. Corrija os campos marcados e confira de novo.", false);
    }
  }

  // -- struct --
  function iniciarDsStruct(el, cfg) {
    el.__rg.ordem = cfg.campos.map((_, i) => i);
    const acoes = el.querySelector(".rg-acoes");
    acoes.append(botaoRg("Verificar", "verificar"), botaoRg("Reiniciar", "reiniciar", true));
    desenharDsStruct(el, cfg);
  }

  function desenharDsStruct(el, cfg) {
    const st = el.__rg;
    const corpo = el.querySelector(".rg-corpo");
    corpo.replaceChildren();
    const r = calcStruct(cfg.campos, st.ordem);
    const lista = mk("ol", "rg-ordem");
    st.ordem.forEach((idx, pos) => {
      const li = mk("li", "rg-c" + (idx % 4));
      li.append(mk("code", "", cfg.campos[idx].decl + ";"));
      const sobe = mk("button", "rg-mini", "↑");
      sobe.type = "button"; sobe.dataset.rg = "sobe"; sobe.dataset.i = String(pos); sobe.disabled = st.feito || pos === 0;
      sobe.setAttribute("aria-label", "Subir " + cfg.campos[idx].decl);
      const desce = mk("button", "rg-mini", "↓");
      desce.type = "button"; desce.dataset.rg = "desce"; desce.dataset.i = String(pos); desce.disabled = st.feito || pos === st.ordem.length - 1;
      desce.setAttribute("aria-label", "Descer " + cfg.campos[idx].decl);
      li.append(sobe, desce);
      lista.append(li);
    });
    const m = memoriaStruct(r, cfg.campos);
    const info = mk("p", "rg-linha");
    info.innerHTML = "<code>sizeof</code> agora: <strong class=\"" + (r.sizeof <= cfg.meta ? "rg-bom" : "rg-ruim") + "\">" + r.sizeof + "</strong> bytes · meta: no máximo <strong>" + cfg.meta + "</strong> bytes";
    corpo.append(lista, m.mem, m.escala, info);
  }

  function verificarDsStruct(el, cfg) {
    const r = calcStruct(cfg.campos, el.__rg.ordem);
    if (r.sizeof <= cfg.meta) {
      el.__rg.feito = true;
      desenharDsStruct(el, cfg);
      dsAcerto(el, cfg);
    } else {
      dsMsg(el, "Ainda não: o sizeof está em " + r.sizeof + " e a meta é " + cfg.meta + ". Procure os bytes vermelhos (pad) e mude a ordem dos campos.", false);
    }
  }

  // -- campos --
  function iniciarDsCampos(el, cfg) {
    el.__rg.bytes = cfg.campos.map((c) => c.bytes);
    const corpo = el.querySelector(".rg-corpo");
    cfg.campos.forEach((c, i) => {
      const row = mk("div", "rg-row");
      row.dataset.i = String(i);
      const head = mk("div", "rg-head");
      head.append(mk("span", "rg-nome rg-c" + (i % 4), c.nome));
      const slide = mk("label", "rg-slide", "tamanho ");
      const rng = mk("input");
      rng.type = "range"; rng.min = "2"; rng.max = "64"; rng.value = String(c.bytes);
      rng.dataset.rg = "tam"; rng.dataset.i = String(i);
      rng.setAttribute("aria-label", "Tamanho do campo " + c.nome + " em bytes");
      slide.append(rng, mk("output", "rg-tamval"));
      head.append(slide);
      const vals = mk("p", "rg-nota");
      vals.textContent = "Valores esperados: " + c.valores.map((v) => "“" + v + "”").join(", ");
      row.append(head, vals, mk("div", "rg-cells"), mk("p", "rg-nota rg-estado"));
      corpo.append(row);
    });
    el.querySelector(".rg-acoes").append(botaoRg("Verificar", "verificar"));
    atualizarDsCampos(el, cfg);
  }

  function atualizarDsCampos(el, cfg) {
    const bytes = el.__rg.bytes;
    cfg.campos.forEach((c, i) => {
      const row = el.querySelector('.rg-row[data-i="' + i + '"]');
      const d = calcDimensionamento(c.valores, bytes[i]);
      const tam = (v) => new TextEncoder().encode(v).length;
      const maior = c.valores.reduce((a, v) => (tam(v) > tam(a) ? v : a), c.valores[0]);
      const r = calcCampo(maior, bytes[i]);
      const cels = row.querySelector(".rg-cells");
      cels.replaceChildren();
      for (const k of r.cels) cels.append(celula("rg-c" + (i % 4) + (k.cont ? " rg-cont" : ""), k.cont ? "" : k.ch === " " ? "\u00b7" : k.ch));
      for (let k = r.usados; k < bytes[i]; k++) cels.append(celula("rg-vazio"));
      row.querySelector(".rg-tamval").textContent = bytes[i] + " bytes";
      const estado = row.querySelector(".rg-estado");
      estado.textContent = d.corta !== null ? "⚠ cortado: “" + d.corta + "” não cabe no campo" : "Nada cortado · " + d.sobra + " bytes sem uso no maior valor";
      estado.classList.toggle("rg-corte", d.corta !== null);
    });
    const total = bytes.reduce((a, b) => a + b, 0);
    let linha = el.querySelector(".rg-corpo > .rg-total");
    if (!linha) { linha = mk("p", "rg-linha rg-total"); el.querySelector(".rg-corpo").append(linha); }
    linha.innerHTML = "Registro inteiro: <strong>" + total + "</strong> bytes";
  }

  function verificarDsCampos(el, cfg) {
    const bytes = el.__rg.bytes;
    const falhas = [];
    cfg.campos.forEach((c, i) => {
      const d = calcDimensionamento(c.valores, bytes[i]);
      if (d.corta !== null) falhas.push("o valor “" + d.corta + "” foi cortado no campo " + c.nome);
      else if (d.sobra > cfg.folga) falhas.push("o campo " + c.nome + " reserva bytes demais");
    });
    if (!falhas.length) {
      el.querySelectorAll('.rg-corpo input[type="range"]').forEach((r) => { r.disabled = true; });
      dsAcerto(el, cfg, "✅ Correto! Nenhum valor foi cortado e quase nada foi desperdiçado.");
    } else {
      const t = falhas.join("; ");
      dsMsg(el, "Ainda não: " + t.charAt(0).toLowerCase() + t.slice(1) + ".", false);
    }
  }

  // -- ordem --
  function iniciarDsOrdem(el, cfg) {
    el.__rg.escolha = [];
    el.__rg.marca = null;
    el.querySelector(".rg-acoes").append(botaoRg("Verificar", "verificar"), botaoRg("Limpar", "limpar", true));
    desenharDsOrdem(el, cfg);
  }

  function desenharDsOrdem(el, cfg) {
    const st = el.__rg;
    const corpo = el.querySelector(".rg-corpo");
    corpo.replaceChildren();
    const lista = mk("div", "rg-passos");
    cfg.perm.forEach((orig, k) => {
      const pos = st.escolha.indexOf(k);
      const b = mk("button", "rg-passo");
      b.type = "button"; b.dataset.rg = "passo"; b.dataset.i = String(k);
      b.disabled = st.feito;
      b.setAttribute("aria-pressed", String(pos >= 0));
      if (pos >= 0) b.classList.add("rg-sel");
      if (st.marca && pos >= 0) {
        if (pos < st.marca.certos) b.classList.add("rg-certo");
        else if (pos === st.marca.certos && st.marca.erro) b.classList.add("rg-errado");
      }
      const tx = mk("span", "rg-passo-tx");
      tx.innerHTML = renderInline(cfg.passos[orig]);
      b.append(mk("span", "rg-badge", pos >= 0 ? String(pos + 1) : ""), tx);
      lista.append(b);
    });
    corpo.append(lista, mk("p", "rg-nota", "Clique nos passos na ordem em que acontecem. Clique de novo para tirar um passo da sequência."));
  }

  function verificarDsOrdem(el, cfg) {
    const st = el.__rg;
    const n = cfg.passos.length;
    if (st.escolha.length < n) {
      dsMsg(el, "Escolha todos os passos, na ordem em que acontecem (faltam " + (n - st.escolha.length) + ").", false);
      return;
    }
    const certos = prefixoCerto(st.escolha.map((k) => cfg.perm[k]));
    if (certos === n) {
      st.marca = { certos: n, erro: false };
      st.feito = true;
      desenharDsOrdem(el, cfg);
      dsAcerto(el, cfg);
    } else {
      st.marca = { certos, erro: true };
      desenharDsOrdem(el, cfg);
      dsMsg(el, certos === 0
        ? "Ainda não: o primeiro passo da sua sequência não é o primeiro a acontecer."
        : "Quase! Os " + certos + " primeiros passos estão certos (em verde), mas o passo " + (certos + 1) + " da sua sequência não é esse.", false);
    }
  }

  // -- classificar --
  function iniciarDsClassificar(el, cfg) {
    el.__rg.resp = cfg.itens.map(() => null);
    el.__rg.ok = cfg.itens.map(() => false);
    el.__rg.erro = cfg.itens.map(() => false);
    el.querySelector(".rg-acoes").append(botaoRg("Verificar", "verificar"));
    desenharDsClassificar(el, cfg);
  }

  function desenharDsClassificar(el, cfg) {
    const st = el.__rg;
    const corpo = el.querySelector(".rg-corpo");
    corpo.replaceChildren();
    cfg.itens.forEach((it, i) => {
      const row = mk("div", "rg-cls");
      row.classList.toggle("rg-certo", st.ok[i]);
      row.classList.toggle("rg-errado", st.erro[i]);
      const tx = mk("p", "rg-cls-tx");
      tx.innerHTML = renderInline(it.texto);
      const ops = mk("div", "rg-modo");
      ops.setAttribute("role", "group");
      ops.setAttribute("aria-label", "Resposta da situação " + (i + 1));
      cfg.opcoes.forEach((o, v) => {
        const b = mk("button", "rg-btn rg-sec" + (st.resp[i] === v ? " rg-on" : ""), o);
        b.type = "button"; b.dataset.rg = "opcao"; b.dataset.i = String(i); b.dataset.v = String(v);
        b.setAttribute("aria-pressed", String(st.resp[i] === v));
        b.disabled = st.ok[i];
        ops.append(b);
      });
      const fb = mk("p", "rg-fb" + (st.ok[i] ? " rg-fb-ok" : ""));
      if (st.ok[i]) fb.textContent = "✓ Correto";
      else if (st.erro[i]) fb.textContent = it.dica || "Ainda não. Pense de novo e escolha outra opção.";
      row.append(tx, ops, fb);
      corpo.append(row);
    });
  }

  function verificarDsClassificar(el, cfg) {
    const st = el.__rg;
    if (st.resp.some((v) => v === null)) {
      dsMsg(el, "Escolha uma opção em cada situação.", false);
      return;
    }
    let certos = 0;
    cfg.itens.forEach((it, i) => {
      if (st.ok[i] || st.resp[i] === it.resposta) { st.ok[i] = true; st.erro[i] = false; certos++; }
      else st.erro[i] = true;
    });
    if (certos === cfg.itens.length) {
      st.feito = true;
      desenharDsClassificar(el, cfg);
      dsAcerto(el, cfg);
    } else {
      desenharDsClassificar(el, cfg);
      dsMsg(el, certos + " de " + cfg.itens.length + " certas. Mude as marcadas em vermelho e confira de novo.", false);
    }
  }

  function acaoDesafio(el, cfg, alvo) {
    const st = el.__rg;
    const acao = alvo.dataset.rg;
    if (st.feito) return;
    if (acao === "verificar") {
      ({ calculo: verificarDsCalculo, struct: verificarDsStruct, campos: verificarDsCampos, ordem: verificarDsOrdem, classificar: verificarDsClassificar })[cfg.tipo](el, cfg);
      return;
    }
    const i = Number(alvo.dataset.i);
    if (cfg.tipo === "struct") {
      if (acao === "sobe" && i > 0) [st.ordem[i - 1], st.ordem[i]] = [st.ordem[i], st.ordem[i - 1]];
      if (acao === "desce" && i < st.ordem.length - 1) [st.ordem[i + 1], st.ordem[i]] = [st.ordem[i], st.ordem[i + 1]];
      if (acao === "reiniciar") st.ordem = cfg.campos.map((_, k) => k);
      dsMsg(el, "", false);
      desenharDsStruct(el, cfg);
      const foco = el.querySelector('[data-rg="' + acao + '"][data-i="' + (acao === "sobe" ? i - 1 : i + 1) + '"]');
      if (foco && !foco.disabled && (acao === "sobe" || acao === "desce")) foco.focus();
    } else if (cfg.tipo === "ordem") {
      if (acao === "passo") {
        const pos = st.escolha.indexOf(i);
        if (pos >= 0) st.escolha.splice(pos, 1); else st.escolha.push(i);
      }
      if (acao === "limpar") st.escolha = [];
      st.marca = null;
      dsMsg(el, "", false);
      desenharDsOrdem(el, cfg);
      if (acao === "passo") { const b = el.querySelector('.rg-passo[data-i="' + i + '"]'); if (b) b.focus(); }
    } else if (cfg.tipo === "classificar" && acao === "opcao") {
      st.resp[i] = Number(alvo.dataset.v);
      st.erro[i] = false;
      dsMsg(el, "", false);
      desenharDsClassificar(el, cfg);
      const b = el.querySelector('[data-rg="opcao"][data-i="' + i + '"][data-v="' + alvo.dataset.v + '"]');
      if (b) b.focus();
    }
  }

  function entradaDesafio(el, cfg, alvo) {
    const acao = alvo.dataset.rg;
    if (el.__rg.feito) return;
    if (cfg.tipo === "calculo" && acao === "resp") {
      const linha = alvo.closest(".rg-calc");
      if (linha && linha.dataset.ok !== "1") {
        alvo.classList.remove("rg-errado");
        linha.querySelector(".rg-fb").textContent = "";
      }
    } else if (cfg.tipo === "campos" && acao === "tam") {
      el.__rg.bytes[Number(alvo.dataset.i)] = Number(alvo.value);
      dsMsg(el, "", false);
      atualizarDsCampos(el, cfg);
    }
  }

  const RG_INICIAL = {
    registro: iniciarRegistro, alinhamento: iniciarAlinhamento, rrn: iniciarRrn, blocos: iniciarBlocos, desafio: iniciarDesafio,
    delimitacao: iniciarDelim, leituraprefixo: iniciarLeitura, arquivomisto: iniciarMisto, fixovariavel: iniciarFv, blob: iniciarBlob, blocosvariavel: iniciarBv, mergeexterno: iniciarMe, intercalacao: iniciarInter, polifasica: iniciarPoli, listalivres: iniciarLv, selecao: iniciarSel, balanceada: iniciarBal,
    "busca-chave": iniciarBuscaChave, "tecnicas-campos": iniciarTecnicas, disco: iniciarDisco, corrida: iniciarCorrida, buffering: iniciarBuffering, alocacao: iniciarAlocacao,
  };

  function iniciarWidgets(root) {
    for (const el of root.querySelectorAll(".rg:not([data-ok])")) {
      const cfg = parseJson(el.dataset.cfg || "");
      const inicia = RG_INICIAL[el.dataset.kind];
      if (!cfg || !inicia) continue;
      el.dataset.ok = "1";
      inicia(el, cfg);
    }
  }

  function acaoRg(el, alvo) {
    const cfg = parseJson(el.dataset.cfg || "");
    if (!cfg || !el.__rg) return;
    const acao = alvo.dataset.rg;
    const st = el.__rg;
    if (el.dataset.kind === "alinhamento") {
      const i = Number(alvo.dataset.i);
      if (acao === "sobe" && i > 0) [st.ordem[i - 1], st.ordem[i]] = [st.ordem[i], st.ordem[i - 1]];
      if (acao === "desce" && i < st.ordem.length - 1) [st.ordem[i + 1], st.ordem[i]] = [st.ordem[i], st.ordem[i + 1]];
      if (acao === "melhor") st.ordem = melhorOrdem(cfg.campos);
      if (acao === "zera") st.ordem = cfg.campos.map((_, k) => k);
      desenharAlinhamento(el, cfg);
      const foco = el.querySelector('[data-rg="' + acao + '"][data-i="' + (acao === "sobe" ? i - 1 : i + 1) + '"]');
      if (foco && !foco.disabled && (acao === "sobe" || acao === "desce")) foco.focus();
    } else if (el.dataset.kind === "rrn") {
      if (acao === "rrn") { st.rrn = Number(alvo.dataset.i); st.grande = false; }
      if (acao === "grande") st.grande = !st.grande;
      atualizarRrn(el, cfg);
    } else if (el.dataset.kind === "blocos") {
      if (acao === "modo") st.espalhada = alvo.dataset.v === "sim";
      atualizarBlocos(el, cfg);
    } else if (el.dataset.kind === "delimitacao") {
      if (acao === "forma") st.forma = alvo.dataset.v;
      atualizarDelim(el, cfg);
    } else if (el.dataset.kind === "arquivomisto") {
      if (acao === "modo") st.modo = alvo.dataset.v;
      if (acao === "add") { const t = cfg.tipos.find((x) => x.codigo === alvo.dataset.v); if (st.linhas.length < 6) st.linhas.push(t ? t.exemplo : "X ???"); }
      if (acao === "remove" && st.linhas.length > 1) st.linhas.splice(Number(alvo.dataset.i), 1);
      desenharMisto(el, cfg);
    } else if (el.dataset.kind === "selecao") {
      if (acao === "spasso") rgNav(el, cfg, alvo.dataset.v, atualizarSel, 900);
      else {
        pararMe(el);
        if (acao === "ssorteia") st.dados = Array.from({ length: Math.max(st.dados.length, 12) }, (_, i) => i).sort(() => Math.random() - 0.5).map((x) => 3 + x * 3 + Math.floor(Math.random() * 3));
        if (acao === "scresc") st.dados = st.dados.slice().sort((a, b) => a - b);
        if (acao === "sdecresc") st.dados = st.dados.slice().sort((a, b) => b - a);
        st.passo = 0; st.nota = "";
        el.querySelector('input[data-rg="sdados"]').value = st.dados.join(" ");
      }
      atualizarSel(el, cfg);
    } else if (el.dataset.kind === "balanceada") {
      rgNav(el, cfg, alvo.dataset.v, atualizarBal, 1100);
      atualizarBal(el, cfg);
    } else if (el.dataset.kind === "listalivres") {
      lvAcao(el, cfg, acao, alvo);
      atualizarLv(el, cfg);
    } else if (el.dataset.kind === "polifasica") {
      if (acao === "fibo") { pararMe(el); st.a = 21; st.b = 13; st.passo = 0; }
      if (acao === "ppasso") {
        const v = alvo.dataset.v;
        if (v === "play") {
          if (st.timer) pararMe(el);
          else {
            if (st.passo >= st.total - 1) st.passo = 0;
            st.timer = setInterval(() => { if (!el.isConnected) { pararMe(el); return; } st.passo++; atualizarPoli(el, cfg); }, 900);
          }
        } else {
          pararMe(el);
          st.passo = v === "zera" ? 0 : v === "fim" ? 1e9 : st.passo + (v === "prox" ? 1 : -1);
        }
      }
      atualizarPoli(el, cfg);
    } else if (el.dataset.kind === "intercalacao") {
      if (acao === "sorteia") {
        pararMe(el);
        const gera = () => Array.from({ length: 4 + Math.floor(Math.random() * 3) }, () => 1 + Math.floor(Math.random() * 30)).sort((x, y) => x - y);
        st.a = gera(); st.b = gera(); st.passo = 0; st.nota = "";
        el.querySelectorAll('input[data-rg="run"]').forEach((inp, k) => { inp.value = (k === 0 ? st.a : st.b).join(" "); });
      }
      if (acao === "ipasso") {
        const v = alvo.dataset.v;
        if (v === "play") {
          if (st.timer) pararMe(el);
          else {
            if (st.passo >= st.total - 1) st.passo = 0;
            st.timer = setInterval(() => { if (!el.isConnected) { pararMe(el); return; } st.passo++; atualizarInter(el, cfg); }, 800);
          }
        } else {
          pararMe(el);
          st.passo = v === "zera" ? 0 : v === "fim" ? 1e9 : st.passo + (v === "prox" ? 1 : -1);
        }
      }
      atualizarInter(el, cfg);
    } else if (el.dataset.kind === "mergeexterno") {
      if (acao === "embaralha") {
        pararMe(el);
        for (let i = st.dados.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [st.dados[i], st.dados[j]] = [st.dados[j], st.dados[i]]; }
        st.passo = 0;
      }
      if (acao === "passo") {
        const v = alvo.dataset.v;
        if (v === "play") {
          if (st.timer) pararMe(el);
          else {
            if (st.passo >= st.total - 1) st.passo = 0;
            st.timer = setInterval(() => { if (!el.isConnected) { pararMe(el); return; } st.passo++; atualizarMe(el, cfg); }, 700);
          }
        } else {
          pararMe(el);
          st.passo = v === "zera" ? 0 : v === "fim" ? 1e9 : st.passo + (v === "prox" ? 1 : -1);
        }
      }
      atualizarMe(el, cfg);
    } else if (el.dataset.kind === "blob") {
      if (acao === "foto") st.foto = Number(alvo.dataset.v);
      if (acao === "qtd") st.qtd = Number(alvo.dataset.v);
      atualizarBlob(el, cfg);
    } else if (el.dataset.kind === "blocosvariavel") {
      if (acao === "modo") st.espalhada = alvo.dataset.v === "sim";
      atualizarBv(el, cfg);
    } else if (el.dataset.kind === "fixovariavel") {
      if (acao === "alvo") st.alvo = Number(alvo.dataset.v);
      if (acao === "rem") st.rem = Number(alvo.dataset.v);
      atualizarFv(el, cfg);
    } else if (el.dataset.kind === "leituraprefixo") {
      if (acao === "alvo") { st.alvo = Number(alvo.dataset.v); st.passo = 0; }
      if (acao === "modo") { st.modo = alvo.dataset.v; st.passo = 0; }
      if (acao === "passo") {
        const v = alvo.dataset.v;
        st.passo = v === "zera" ? 0 : v === "fim" ? 1e9 : st.passo + (v === "prox" ? 1 : -1);
      }
      atualizarLeitura(el, cfg);
    } else if (el.dataset.kind === "desafio") {
      acaoDesafio(el, cfg, alvo);
    } else if (el.dataset.kind === "busca-chave") {
      if (acao === "campo") st.campo = alvo.dataset.v;
      if (acao === "canon") st.canonica = !st.canonica;
      atualizarBuscaChave(el, cfg);
    } else if (el.dataset.kind === "tecnicas-campos") {
      if (acao === "tec") st.tec = alvo.dataset.v;
      atualizarTecnicas(el, cfg);
    } else if (el.dataset.kind === "disco") {
      if (acao === "proximo") lerDisco(el, cfg, st.cab.t, st.cab.s);
      if (acao === "reinicia") { st.cab = { t: 0, s: 0 }; st.ult = null; desenharDisco(el, cfg); }
    } else if (el.dataset.kind === "corrida") {
      if (acao === "alvo") { st.alvo = Number(alvo.dataset.i); }
      if (acao === "grande") st.grande = !st.grande;
      atualizarCorrida(el, cfg);
    } else if (el.dataset.kind === "alocacao") {
      if (acao === "metodo") { st.m = Number(alvo.dataset.i); st.cresceu = false; st.aviso = ""; }
      if (acao === "cresce") {
        const L = ALOCACOES[st.m];
        if (L.bloqueia) { st.aviso = L.bloqueia; st.cresceu = false; } else { st.cresceu = !st.cresceu; st.aviso = ""; }
      }
      atualizarAlocacao(el);
    }
  }

  function entradaRg(el, alvo) {
    const cfg = parseJson(el.dataset.cfg || "");
    if (!cfg || !el.__rg) return;
    const st = el.__rg;
    const acao = alvo.dataset.rg;
    if (el.dataset.kind === "registro") {
      const i = Number(alvo.dataset.i);
      if (acao === "texto") st.valor[i] = alvo.value;
      if (acao === "tam") st.bytes[i] = Number(alvo.value);
      atualizarRegistro(el, cfg);
    } else if (el.dataset.kind === "rrn" && acao === "rrnslide") {
      st.rrn = Number(alvo.value); st.grande = false;
      atualizarRrn(el, cfg);
    } else if (el.dataset.kind === "desafio") {
      entradaDesafio(el, cfg, alvo);
    } else if (el.dataset.kind === "blocos") {
      if (acao === "B") st.B = Number(alvo.value);
      if (acao === "R") st.R = Number(alvo.value);
      atualizarBlocos(el, cfg);
    } else if (el.dataset.kind === "delimitacao" && acao === "texto") {
      st.valor[Number(alvo.dataset.i)] = alvo.value;
      atualizarDelim(el, cfg);
    } else if (el.dataset.kind === "arquivomisto" && acao === "texto") {
      st.linhas[Number(alvo.dataset.i)] = alvo.value;
      atualizarMisto(el, cfg);
    } else if (el.dataset.kind === "selecao" && (acao === "sdados" || acao === "sn")) {
      pararMe(el);
      if (acao === "sn") { st.n = Number(alvo.value); st.nota = st.n >= st.dados.length ? "Use um n menor que a quantidade de registros do arquivo." : ""; if (st.n >= st.dados.length) st.n = st.dados.length - 1; }
      else {
        const d = parseDados(alvo.value, 6, 24);
        if (!d) st.nota = "Use de 6 a 24 números inteiros (0 a 999) separados por espaço.";
        else { st.dados = d; st.nota = st.n >= d.length ? "n precisa ser menor que a quantidade de registros." : ""; if (st.n >= d.length) st.n = d.length - 1; }
      }
      st.passo = 0;
      atualizarSel(el, cfg);
    } else if (el.dataset.kind === "balanceada" && (acao === "bk" || acao === "bp")) {
      pararMe(el);
      st[acao === "bk" ? "k" : "p"] = Number(alvo.value);
      st.passo = 0;
      atualizarBal(el, cfg);
    } else if (el.dataset.kind === "listalivres" && acao === "pedido") {
      st.pedido = Number(alvo.value); st.nota = "";
      atualizarLv(el, cfg);
    } else if (el.dataset.kind === "polifasica" && (acao === "pa" || acao === "pb")) {
      pararMe(el);
      st[acao === "pa" ? "a" : "b"] = Number(alvo.value);
      st.passo = 0;
      atualizarPoli(el, cfg);
    } else if (el.dataset.kind === "intercalacao" && acao === "run") {
      pararMe(el);
      const r = parseRun(alvo.value);
      if (!r) st.nota = "Use de 1 a 8 números inteiros (0 a 999) separados por espaço.";
      else {
        const ordenada = r.slice().sort((x, y) => x - y);
        st.nota = ordenada.some((x, k) => x !== r[k]) ? "Os números não estavam em ordem crescente; a run precisa estar ordenada, então a ordenei para a animação." : "";
        if (Number(alvo.dataset.i) === 0) st.a = ordenada; else st.b = ordenada;
        st.passo = 0;
      }
      atualizarInter(el, cfg);
    } else if (el.dataset.kind === "mergeexterno" && (acao === "T" || acao === "n")) {
      pararMe(el);
      st[acao] = Number(alvo.value);
      st.passo = 0;
      atualizarMe(el, cfg);
    } else if (el.dataset.kind === "blob" && acao === "texto") {
      if (Number(alvo.dataset.i) === 0) st.nome = alvo.value; else st.curso = alvo.value;
      atualizarBlob(el, cfg);
    } else if (el.dataset.kind === "blocosvariavel") {
      if (acao === "B") st.B = Number(alvo.value);
      if (acao === "tam") st.tams[Number(alvo.dataset.i)] = Number(alvo.value);
      atualizarBv(el, cfg);
    } else if (el.dataset.kind === "fixovariavel" && (acao === "texto" || acao === "novo")) {
      if (acao === "texto") st.regs[Number(alvo.dataset.i)] = alvo.value; else st.novo = alvo.value;
      atualizarFv(el, cfg);
    } else if (el.dataset.kind === "leituraprefixo" && acao === "texto") {
      st.textos[Number(alvo.dataset.i)] = alvo.value;
      st.passo = 0;
      atualizarLeitura(el, cfg);
    } else if (el.dataset.kind === "busca-chave" && acao === "texto") {
      st.texto = alvo.value;
      atualizarBuscaChave(el, cfg);
    } else if (el.dataset.kind === "tecnicas-campos" && acao === "valor") {
      st.valor[Number(alvo.dataset.i)] = alvo.value;
      atualizarTecnicas(el, cfg);
    } else if (el.dataset.kind === "disco" && acao === "n") {
      st.n = Number(alvo.value);
      desenharDisco(el, cfg);
    } else if (el.dataset.kind === "buffering") {
      if (acao === "leitura") st.l = Number(alvo.value);
      if (acao === "cpu") st.c = Number(alvo.value);
      atualizarBuffering(el, cfg);
    }
  }

  const BLOCK_RENDERERS = { "aula-narrada": renderNarratedLesson, video: renderVideo, simulador: renderSimulator, slides: renderSlides, demo: renderDemo, carrossel: renderCarrossel, exercicio: renderExercise, codigo: renderCodigo, roteamento: renderRoteamento, patricia: renderPatricia, segtree: renderSegtree, pratica: renderPratica, registro: renderRegistro, alinhamento: renderAlinhamento, rrn: renderRrn, blocos: renderBlocosWidget, delimitacao: renderDelimitacao, leituraprefixo: renderLeituraPrefixo, arquivomisto: renderArquivoMisto, fixovariavel: renderFixoVariavel, blob: renderBlob, blocosvariavel: renderBlocosVar, mergeexterno: renderMergeExterno, intercalacao: renderIntercalacao, polifasica: renderPolifasica, listalivres: renderListaLivres, selecao: renderSelecao, balanceada: renderBalanceada, "busca-chave": renderBuscaChave, "tecnicas-campos": renderTecnicasCampos, disco: renderDisco, corrida: renderCorrida, buffering: renderBuffering, alocacao: renderAlocacao, "hash-simulador": renderHashSimulador, "hash-distribuicao": renderHashDistribuicao, "hash-fig-funcao": renderHashFigFuncao, "hash-fig-enc": renderHashFigEnc, "hash-fig-sond": renderHashFigSond, "hash-fig-curva": renderHashFigCurva, "hash-apoio": renderHashApoio, avaliacao: renderAvaliacao, quadtree: renderQuadtree, desafio: renderDesafio };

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


function syncSimulatorTheme(frame) {
  try {
    const theme =
      document.documentElement.dataset.theme === "dark"
        ? "dark"
        : "light";

    const simulatorDocument = frame.contentDocument;

    if (!simulatorDocument?.documentElement) return;

    simulatorDocument.documentElement.dataset.theme = theme;
    simulatorDocument.documentElement.style.colorScheme = theme;
  } catch {
    // O iframe pode ainda não ter terminado de carregar.
  }
}

let simulatorThemeObserver = null;

function observeSimulatorTheme() {
  if (simulatorThemeObserver) return;

  simulatorThemeObserver = new MutationObserver(() => {
    document
      .querySelectorAll("iframe.simulator-embed")
      .forEach(syncSimulatorTheme);
  });

  simulatorThemeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"]
  });
}


    // Depois da sanitização: transforma os espaços reservados em simuladores.
  function hydrateSimulatorEmbeds(root) {
    for (const slot of root.querySelectorAll("[data-simulator-src]")) {
      const src = slot.getAttribute("data-simulator-src");

      let url;

      try {
        url = new URL(src, window.location.href);
      } catch {
        continue;
      }

      // Aceita somente simuladores cadastrados e hospedados no mesmo site.
      const allowed = url.origin === window.location.origin &&
        Object.values(SIMULATORS).some((simulator) =>
          url.pathname.endsWith("/" + simulator.path)
        );

      if (!allowed) continue;

      const frame = document.createElement("iframe");
      frame.className = "simulator-embed";
      frame.src = url.href;
      frame.title = slot.getAttribute("data-simulator-title") || "Simulador interativo";
      
      frame.loading = "lazy";

      frame.addEventListener("load", () => {
      syncSimulatorTheme(frame);
  });

slot.replaceWith(frame);

syncSimulatorTheme(frame);
observeSimulatorTheme();

    }
  }

  function showStep(stepper, delta) {
    const count = Number(stepper.dataset.count);
    const panels = Array.from(stepper.querySelectorAll(".stepper-panel"));
    const next = stepIndex(panels.findIndex((panel) => !panel.hidden), delta, count);
    panels.forEach((panel, i) => { panel.hidden = i !== next; });
    if (stepper.dataset.kind === "narrada") revealAll(stepper);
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
    if (stepper.dataset.kind === "narrada") {
      if (activeSpeech?.button.closest(".stepper") === stepper) stopNarration();
      delete stepper.dataset.finished;
      stepper.querySelector("[data-narrate]").textContent = "Ouvir aula";
    }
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
    if (root.querySelectorAll) root.querySelectorAll(".px[data-cfg]").forEach(iniciarPratica);
    iniciarWidgets(root);
    if (root.__lessonInteractions) return;
    root.__lessonInteractions = true;
    root.addEventListener("keydown", (event) => {
      const no = event.target.closest && event.target.closest(".px [data-px-no]");
      if (!no || (event.key !== "Enter" && event.key !== " ")) return;
      event.preventDefault();
      acaoPratica(no.closest(".px"), no);
    });
    root.addEventListener("input", (event) => {
      const campo = event.target.closest(".rg [data-rg]");
      if (campo) entradaRg(campo.closest(".rg"), campo);
    });
    root.addEventListener("click", (event) => {
      if (handleLessonClick(event)) return;
      const avBtn = event.target.closest('.avaliacao button[data-av="check"]');
      if (avBtn && !avBtn.disabled) { checkAvaliacao(avBtn.closest(".avaliacao")); return; }
      const px = event.target.closest(".px [data-px], .px [data-px-no], .px [data-px-op], .px [data-px-letra], .px [data-px-bit]");
      if (px) { if (!px.disabled) acaoPratica(px.closest(".px"), px); return; }
      const rg = event.target.closest(".rg button[data-rg]");
      if (rg) { if (!rg.disabled) acaoRg(rg.closest(".rg"), rg); return; }
      const view = event.target.closest(".lesson-views [data-view]");
      if (view) {
        const lesson = view.closest(".stepper");
        lesson.dataset.view = view.dataset.view;
        for (const option of view.parentElement.querySelectorAll("button")) {
          option.setAttribute("aria-pressed", String(option === view));
        }
        return;
      }
      const narrator = event.target.closest("[data-narrate]");
      if (narrator) { narrate(narrator.closest(".stepper")); return; }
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
    root.addEventListener("input", (event) => {
      const sim = event.target.closest(".lesson-sim");
      if (sim && event.target.matches("[data-param]")) updateSimulator(sim);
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
      const dsIn = event.target.closest && event.target.closest('.rg-desafio input[data-rg="resp"]');
      if (dsIn && event.key === "Enter") {
        event.preventDefault();
        const el = dsIn.closest(".rg");
        const cfg = parseJson(el.dataset.cfg || "");
        if (cfg && el.__rg && !el.__rg.feito) verificarDsCalculo(el, cfg);
        return;
      }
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

  return { escapeHtml, renderInline, renderMarkdown, stepIndex, renderBlock, isAllowedEmbed, hydrateVideoEmbeds, hydrateSimulatorEmbeds, attachInteractions, highlightC, evalFormula, calc: { calcCampo, calcStruct, melhorOrdem, calcOffset, calcBlocos, lerNumero, calcDimensionamento, ordemEmbaralhada, prefixoCerto, calcDelimitacao, calcArquivoPrefixo, calcLeitura, calcMisto, calcFixoVariavel, calcBlob, calcBlocosVar, calcMergeExterno, calcIntercalacao, calcPolifasica, calcListaLivres, calcSelecao, calcBalanceada, calcBusca, calcTecnica, calcAcessoDisco, calcMuitos, alturaIndice, calcCorrida, calcBuffering, fmtTempo } };
});
