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

  function renderSimulator(v) {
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
      return `<li data-passo="${firstPasso + i}">${title ? `<strong>${renderInline(String(title))}</strong>` : ""}${detail ? `<span>${renderInline(String(detail))}</span>` : ""}${step.resultado ? `<em class="lesson-result">${renderInline(String(step.resultado))}</em>` : ""}</li>`;
    }).join("") + `</ol>`;
  }

  function renderLessonVisual(slide, sourceUrl) {
    const v = slide.visual;
    if (!v) return "";
    const list = items => `<ul>${items.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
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
        return `<div class="lesson-worked">${v.problema ? `<p class="lesson-problem" data-passo="0"><strong>Problema:</strong> ${I(v.problema)}</p>` : ""}${stepsList(Array.isArray(v.passos) ? v.passos : [], 1)}${v.resultado ? `<p class="lesson-answer-box" data-passo="${(Array.isArray(v.passos) ? v.passos.length : 0) + 1}"><strong>Resultado:</strong> ${I(v.resultado)}</p>` : ""}</div>`;
      case "mito-realidade":
        return `<div class="lesson-myth"><p class="lesson-claim">${I(v.afirmacao || "")}</p>${renderChoice({ opcoes: [{ texto: "Mito", correta: v.mito !== false }, { texto: "Realidade", correta: v.mito === false }], dica: v.dica }, v.explicacao)}</div>`;
      case "caso-real":
        return `<div class="lesson-case">${v.sistema ? `<p class="lesson-system">${I(v.sistema)}</p>` : ""}${v.situacao ? `<p>${I(v.situacao)}</p>` : ""}${v.pergunta ? `<strong class="lesson-q">${I(v.pergunta)}</strong>` : ""}${v.reflexao ? `<details class="lesson-more"><summary>Ver comentário</summary>${I(v.reflexao)}</details>` : ""}</div>`;
      case "ordenar":
        return renderOrder(v);
      case "associar":
        return renderMatch(v);
      case "simulador":
        return renderSimulator(v);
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

  const BLOCK_RENDERERS = { "aula-narrada": renderNarratedLesson, video: renderVideo, slides: renderSlides, demo: renderDemo, carrossel: renderCarrossel, exercicio: renderExercise, codigo: renderCodigo, roteamento: renderRoteamento, patricia: renderPatricia };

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
    if (root.__lessonInteractions) return;
    root.__lessonInteractions = true;
    root.addEventListener("click", (event) => {
      if (handleLessonClick(event)) return;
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

  return { escapeHtml, renderInline, renderMarkdown, stepIndex, renderBlock, isAllowedEmbed, hydrateVideoEmbeds, attachInteractions, highlightC, evalFormula };
});
