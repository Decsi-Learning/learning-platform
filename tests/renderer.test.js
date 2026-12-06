const test = require("node:test");
const assert = require("node:assert");
const { escapeHtml, renderMarkdown, stepIndex, evalFormula } = require("../js/renderer.js");

test("escapeHtml escapes the five special characters", () => {
  assert.strictEqual(escapeHtml(`<&">`), "&lt;&amp;&quot;&gt;");
  assert.strictEqual(escapeHtml("'"), "&#39;");
});

test("renderMarkdown renders headings", () => {
  assert.match(renderMarkdown("# T"), /<h1>T<\/h1>/);
});

test("renderMarkdown renders unordered lists", () => {
  const html = renderMarkdown("- a\n- b");
  assert.match(html, /<ul>\n<li>a<\/li>\n<li>b<\/li>\n<\/ul>/);
});

test("renderMarkdown renders text fences as pre/code", () => {
  const html = renderMarkdown("```text\nx <- 1\n```");
  assert.match(html, /<pre><code>x &lt;- 1<\/code><\/pre>/);
});

test("renderMarkdown renders a valid quiz with the right answer index", () => {
  const quiz = JSON.stringify({
    question: "Q?",
    options: [{ text: "a" }, { text: "b", correct: true }],
  });
  const html = renderMarkdown("```quiz\n" + quiz + "\n```");
  assert.match(html, /class="knowledge-test"/);
  assert.match(html, /data-correct="1"/);
});

test("renderMarkdown shows quiz-error for invalid quiz JSON", () => {
  const html = renderMarkdown("```quiz\n{nao e json\n```");
  assert.match(html, /class="quiz-error"/);
});

test("renderMarkdown gives identical output for CRLF input", () => {
  const lf = "# T\n\n- a\n- b\n\ntexto";
  assert.strictEqual(renderMarkdown(lf.replace(/\n/g, "\r\n")), renderMarkdown(lf));
});

test("stepIndex clamps to the valid range", () => {
  assert.strictEqual(stepIndex(0, -1, 3), 0);
  assert.strictEqual(stepIndex(2, 1, 3), 2);
  assert.strictEqual(stepIndex(0, 1, 3), 1);
  assert.strictEqual(stepIndex(0, 1, 0), 0);
});

// ---- Task 2: tables and fences ----
test("table renders thead and tbody", () => {
  const html = renderMarkdown("| A | B |\n|---|---|\n| 1 | 2 |");
  assert.match(html, /<table>/);
  assert.match(html, /<th>A<\/th><th>B<\/th>/);
  assert.match(html, /<td>1<\/td><td>2<\/td>/);
});

test("table pads short rows with empty cells", () => {
  const html = renderMarkdown("| A | B |\n|---|---|\n| 1 |");
  assert.match(html, /<td>1<\/td><td><\/td>/);
});

test("table escapes html in cells", () => {
  const html = renderMarkdown("| A |\n|---|\n| <b>x</b> |");
  assert.match(html, /&lt;b&gt;x&lt;\/b&gt;/);
  assert.doesNotMatch(html, /<b>/);
});

test("a stray pipe in a paragraph does not become a table", () => {
  const html = renderMarkdown("a | b\n\ntexto");
  assert.doesNotMatch(html, /<table>/);
  assert.match(html, /<p>a \| b<\/p>/);
});

test("estrutura and pseudocodigo fences get their own class", () => {
  assert.match(renderMarkdown("```estrutura\n[x]\n```"), /<pre class="estrutura"><code>\[x\]<\/code><\/pre>/);
  assert.match(renderMarkdown("```pseudocodigo\nx <- 1\n```"), /<pre class="pseudocodigo"><code>x &lt;- 1<\/code><\/pre>/);
});

// ---- Task 3: video ----
const fence = (lang, obj) => "```" + lang + "\n" + (typeof obj === "string" ? obj : JSON.stringify(obj)) + "\n```";

test("video with null url renders the placeholder and no iframe", () => {
  const html = renderMarkdown(fence("video", { title: "Aula", url: null }));
  assert.match(html, /video-placeholder/);
  assert.doesNotMatch(html, /<iframe/);
});

test("video with an allowed embed url renders an iframe", () => {
  for (const url of [
    "https://www.youtube.com/embed/abc",
    "https://www.youtube-nocookie.com/embed/abc",
    "https://player.vimeo.com/video/123",
  ]) {
    assert.match(renderMarkdown(fence("video", { title: "Aula", url })), /<iframe class="video-embed" src="/, url);
  }
});

test("video rejects unsafe or foreign urls", () => {
  for (const url of ["javascript:alert(1)", "http://www.youtube.com/embed/x", "https://evil.com/embed/x", "https://www.youtube.com.evil.com/embed/x"]) {
    const html = renderMarkdown(fence("video", { title: "Aula", url }));
    assert.doesNotMatch(html, /<iframe/, url);
    assert.match(html, /video-placeholder/, url);
  }
});

test("video escapes the title", () => {
  const html = renderMarkdown(fence("video", { title: "<i>x</i>", url: null }));
  assert.match(html, /&lt;i&gt;x&lt;\/i&gt;/);
  assert.doesNotMatch(html, /<i>/);
});

test("video with invalid json shows quiz-error", () => {
  assert.match(renderMarkdown(fence("video", "{nope")), /class="quiz-error"/);
});

// ---- Task 4: slides, demo, exercicio ----
test("slides render one panel per slide, only the first visible", () => {
  const html = renderMarkdown(fence("slides", { slides: [{ title: "A", bullets: ["x", "y"] }, { title: "B", bullets: [] }] }));
  assert.match(html, /data-kind="slides" data-count="2"/);
  assert.strictEqual((html.match(/data-step="/g) || []).length, 2);
  assert.strictEqual((html.match(/ hidden>/g) || []).length, 1);
  assert.match(html, /<li>x<\/li>/);
  assert.match(html, /1 \/ 2/);
});

test("slides with an empty list shows quiz-error", () => {
  const html = renderMarkdown(fence("slides", { slides: [] }));
  assert.match(html, /class="quiz-error"/);
  assert.match(html, /pelo menos um/);
});

test("demo with a single step disables both buttons", () => {
  const html = renderMarkdown(fence("demo", { title: "D", steps: [{ caption: "c", state: "s" }] }));
  assert.match(html, /data-kind="demo" data-count="1"/);
  assert.match(html, /data-stepper="prev" disabled/);
  assert.match(html, /data-stepper="next" disabled/);
});

test("demo with two steps starts with prev disabled and next enabled", () => {
  const html = renderMarkdown(fence("demo", { title: "D", steps: [{ caption: "c", state: "s" }, { caption: "d", state: "t" }] }));
  assert.match(html, /data-stepper="prev" disabled/);
  assert.doesNotMatch(html, /data-stepper="next" disabled/);
});

test("slides, demo, exercicio and video escape script text", () => {
  const evil = "<script>alert(1)</script>";
  const out = [
    renderMarkdown(fence("slides", { slides: [{ title: evil, bullets: [evil] }] })),
    renderMarkdown(fence("demo", { title: evil, steps: [{ caption: evil, state: evil }, { caption: evil, state: evil }] })),
    renderMarkdown(fence("exercicio", { title: evil, statement: evil, answer: evil })),
    renderMarkdown("| H |\n|---|\n| " + evil + " |"),
  ].join("\n");
  assert.doesNotMatch(out, /<script>/);
});

test("exercicio shows the statement and hides the answer in a details element", () => {
  const html = renderMarkdown(fence("exercicio", { title: "Ex 1", statement: "Enunciado", answer: "Gabarito" }));
  assert.match(html, /<h4>Ex 1<\/h4>/);
  assert.match(html, /<p class="exercise-statement">Enunciado<\/p>/);
  assert.match(html, /<details class="exercise-solution"><summary>Ver gabarito<\/summary><div class="exercise-answer">Gabarito<\/div><\/details>/);
});

test("slides, demo and exercicio with invalid json show quiz-error", () => {
  for (const lang of ["slides", "demo", "exercicio"]) {
    assert.match(renderMarkdown(fence(lang, "{nope")), /class="quiz-error"/, lang);
  }
});

test("exercicio without an answer shows quiz-error", () => {
  assert.match(renderMarkdown(fence("exercicio", { title: "t", statement: "s" })), /class="quiz-error"/);
});

// ---- Final review: edge case in table detection ----
test("a line with a pipe followed by a horizontal rule is not a table", () => {
  const html = renderMarkdown("ligar a | b\n---\ndepois");
  assert.doesNotMatch(html, /<table>/);
  assert.match(html, /<hr>/);
});

test("a table needs as many separator cells as header cells", () => {
  const html = renderMarkdown("| A | B |\n|---|\n| 1 | 2 |");
  assert.doesNotMatch(html, /<table>/);
});

// ---- Integração com o renderizador do site (marked + DOMPurify) ----
const { renderBlock, isAllowedEmbed } = require("../js/renderer.js");

test("renderBlock renders the custom block languages and ignores the others", () => {
  assert.match(renderBlock("slides", JSON.stringify({ slides: [{ title: "A", bullets: ["x"] }] })), /class="stepper"/);
  assert.match(renderBlock("demo", JSON.stringify({ title: "D", steps: [{ caption: "c", state: "s" }] })), /data-kind="demo"/);
  assert.match(renderBlock("exercicio", JSON.stringify({ title: "t", statement: "s", answer: "a" })), /exercise-solution/);
  assert.match(renderBlock("estrutura", "[x] <b>"), /<pre class="estrutura"><code>\[x\] &lt;b&gt;<\/code><\/pre>/);
  assert.match(renderBlock("pseudocodigo", "x <- 1"), /<pre class="pseudocodigo"><code>x &lt;- 1<\/code><\/pre>/);
  assert.strictEqual(renderBlock("c", "int x;"), null);
  assert.strictEqual(renderBlock("quiz", "{}"), null, "quiz continua sendo tratado pelo renderizador do site");
  assert.strictEqual(renderBlock(undefined, "x"), null);
});

test("renderBlock shows block errors for invalid json", () => {
  assert.match(renderBlock("slides", "{nope"), /class="quiz-error"/);
});

test("deferred video emits a slot (no iframe) so DOMPurify cannot strip it", () => {
  const url = "https://www.youtube.com/embed/abc";
  const html = renderBlock("video", JSON.stringify({ title: "Aula", url }), { defer: true });
  assert.doesNotMatch(html, /<iframe/);
  assert.match(html, new RegExp(`data-embed-src="${url}"`));
  assert.match(html, /data-embed-title="Aula"/);
});

test("deferred video with a null or foreign url keeps the placeholder", () => {
  for (const url of [null, "http://www.youtube.com/embed/x", "https://evil.com/embed/x", "javascript:alert(1)"]) {
    const html = renderBlock("video", JSON.stringify({ title: "Aula", url }), { defer: true });
    assert.doesNotMatch(html, /data-embed-src/, String(url));
    assert.match(html, /video-placeholder/, String(url));
  }
});

test("isAllowedEmbed accepts only the three embed hosts", () => {
  assert.strictEqual(isAllowedEmbed("https://www.youtube.com/embed/x"), true);
  assert.strictEqual(isAllowedEmbed("https://player.vimeo.com/video/1"), true);
  assert.strictEqual(isAllowedEmbed("https://www.youtube.com.evil.com/embed/x"), false);
  assert.strictEqual(isAllowedEmbed(""), false);
  assert.strictEqual(isAllowedEmbed(null), false);
});

// ---- bloco "codigo": código em C + animação ----
const { highlightC } = require("../js/renderer.js");
const codigoBloco = (extra = {}) => JSON.stringify({
  title: "Soma", code: "int a = 1;\nint b = a + 2; // soma",
  steps: [
    { line: 1, caption: "Cria `a`.", vars: { a: 1 }, rows: [[{ s: 0, n: 2, i: [3, [1, "p"]], l: "v", a: 1 }]] },
    { line: 2, caption: "Cria b.", rows: [[[5, 4]]] },
  ], ...extra,
});

test("codigo block renders code lines, one panel per step and the first line highlighted", () => {
  const html = renderBlock("codigo", codigoBloco());
  assert.match(html, /data-kind="codigo" data-count="2"/);
  assert.strictEqual((html.match(/class="cline/g) || []).length, 2);
  assert.match(html, /class="cline on"><span class="ln">1<\/span>/);
  assert.strictEqual((html.match(/class="stepper-panel cv-panel"/g) || []).length, 2);
  assert.match(html, /data-line="2"/);
  assert.match(html, /class="sp c3 f3"/);          // 3 -> cor 3
  assert.match(html, /class="sp c1 f1 pick"/);    // item marcado
  assert.match(html, /<code>a<\/code>/);           // `a` na legenda
  assert.match(html, /<em>a<\/em> = 1/);           // variável
  assert.match(html, /data-stepper="play"/);
});

test("codigo block rejects broken json, missing steps and lines outside the code", () => {
  assert.match(renderBlock("codigo", "{nope"), /quiz-error/);
  assert.match(renderBlock("codigo", JSON.stringify({ code: "x", steps: [] })), /quiz-error/);
  assert.match(renderBlock("codigo", codigoBloco({ steps: [{ line: 9, caption: "c" }] })), /não existe no código/);
});

test("codigo block escapes html coming from the data", () => {
  const html = renderBlock("codigo", JSON.stringify({ title: "<b>t</b>", code: "a < b;", steps: [{ line: 1, caption: "<img src=x>", vars: { "<i>": "<u>" }, rows: [[{ i: [1], l: "<s>" }]] }] }));
  assert.doesNotMatch(html, /<(img|u>|s>|i>)|<b>t/);
  assert.match(html, /&lt;img src=x&gt;/);
});

test("highlightC colors C tokens, escapes html and keeps one entry per line", () => {
  const lines = highlightC('#include <stdio.h>\nint main(void) { return 0; } /* a\nb */');
  assert.strictEqual(lines.length, 3);
  assert.match(lines[0], /tk-p">#include<\/span>/);
  assert.match(lines[1], /tk-t">int<\/span> <span class="tk-f">main/);
  assert.match(lines[1], /tk-k">return<\/span> <span class="tk-n">0/);
  assert.match(lines[1], /tk-c">\/\* a<\/span>/);
  assert.match(lines[2], /tk-c">b \*\/<\/span>/);
  assert.match(highlightC("a < b")[0], /a &lt; b/);
});

test("codigo sprites accept letters and an explicit color", () => {
  const html = renderBlock("codigo", JSON.stringify({
    code: "x", steps: [{ line: 1, caption: "c", rows: [[{ i: ["a", ["B", "c"], [100, "", 2], 7] }]] }],
  }));
  assert.match(html, /<span class="sp c1 f1"><b>a<\/b>/);          // 'a' = 97 -> 97 % 12 = 1
  assert.match(html, /<span class="sp c6 f2 cmp"><b>B<\/b>/);       // 'B' = 66 -> 66 % 12 = 6
  assert.match(html, /<span class="sp c2 f2"><b>100<\/b>/);         // cor explícita 2
  assert.match(html, /<span class="sp c7 f3"><b>7<\/b>/);
});

test("codigo sprites accept the ghost flag for empty slots", () => {
  const html = renderBlock("codigo", JSON.stringify({ code: "x", steps: [{ line: 1, caption: "c", rows: [[{ i: [["·", "g", 0]] }]] }] }));
  assert.match(html, /class="sp c0 f0 ghost"/);
});

test("codigo sprites with long labels get wider, short ones do not", () => {
  const html = renderBlock("codigo", JSON.stringify({ code: "x", steps: [{ line: 1, caption: "c", rows: [[{ i: ["Ana", "Sistemas", 60] }]] }] }));
  assert.match(html, /<span class="sp c\d+ f\d+ wide" style="--len:8"><b>Sistemas<\/b>/);
  assert.doesNotMatch(html, /wide[^>]*><b>Ana</);
  assert.doesNotMatch(html, /wide[^>]*><b>60</);
});

test("carrossel renders one panel per image with prev disabled", () => {
  const html = renderMarkdown(fence("carrossel", { title: "C", images: [{ src: "img/a.png", alt: "A" }, { src: "img/b.png" }] }));
  assert.match(html, /data-kind="carrossel" data-count="2"/);
  assert.match(html, /<img class="carrossel-img" src="img\/a.png" alt="A"/);
  assert.match(html, /data-stepper="prev" disabled/);
  assert.doesNotMatch(html, /data-stepper="next" disabled/);
});

test("carrossel rejects javascript:, data: and empty sources", () => {
  for (const src of ["javascript:alert(1)", "data:image/png;base64,AAAA", "", "http://x.org/a.png"]) {
    const html = renderMarkdown(fence("carrossel", { images: [{ src }] }));
    assert.match(html, /class="quiz-error"/, src);
  }
});

test("carrossel escapes attribute text and rejects an empty list", () => {
  const html = renderMarkdown(fence("carrossel", { title: '<b>"x"', images: [{ src: 'a"><script>.png', alt: "<i>" }] }));
  assert.doesNotMatch(html, /<script>|<i>|<b>/);
  assert.match(renderMarkdown(fence("carrossel", { images: [] })), /pelo menos uma/);
});

// ---- bloco "roteamento": Trie binária interativa ----
test("roteamento block draws the trie nodes, the missing children and the route table", () => {
  const html = renderBlock("roteamento", JSON.stringify({
    title: "Rotas", bits: 3, endereco: "101",
    rotas: [{ prefixo: "", saida: "A" }, { prefixo: "10", saida: "<b>C</b>" }],
  }));
  assert.match(html, /data-kind="roteamento"/);
  for (const p of ["", "1", "10"]) assert.match(html, new RegExp('class="rt-node[^"]*" data-p="' + p + '"'));
  assert.match(html, /class="rt-node rt-ghost" data-p="0"/);     // filho 0 da raiz não existe
  assert.match(html, /class="rt-node rt-ghost" data-p="101"/);
  assert.strictEqual((html.match(/class="rt-bit"/g) || []).length, 3);
  assert.match(html, /<tr data-p="10" data-s="&lt;b&gt;C&lt;\/b&gt;">/);
  assert.doesNotMatch(html, /<b>C<\/b>/);
});

test("roteamento block rejects invalid prefixes", () => {
  assert.match(renderBlock("roteamento", "{nope"), /quiz-error/);
  assert.match(renderBlock("roteamento", JSON.stringify({ rotas: [{ prefixo: "12", saida: "A" }] })), /quiz-error/);
  assert.match(renderBlock("roteamento", JSON.stringify({ bits: 2, rotas: [{ prefixo: "101", saida: "A" }] })), /quiz-error/);
});

test("roteamento block in construction mode starts with only the root visible and keeps the table order", () => {
  const html = renderBlock("roteamento", JSON.stringify({
    modo: "construcao", bits: 3,
    rotas: [{ prefixo: "10", saida: "C" }, { prefixo: "", saida: "A" }],
  }));
  assert.match(html, /class="roteamento rt-build"/);
  assert.match(html, /class="rt-node" data-p=""/);                       // raiz visível
  assert.match(html, /class="rt-node rt-hidden" data-p="10" data-s="C"/); // aparece depois
  assert.doesNotMatch(html, /rt-ghost/);
  assert.doesNotMatch(html, /class="rt-bit"/);                            // sem botões de endereço
  assert.ok(html.indexOf('data-p="10" data-s="C"><td>') < html.indexOf('<tr data-p="" '), "tabela na ordem de inserção");
});

// ---- bloco "patricia": construção sem código ----
test("patricia block lists the keys in insertion order and starts with an empty tree", () => {
  const html = renderBlock("patricia", JSON.stringify({
    title: "Índice", bits: 5,
    chaves: [{ nome: "notas.txt", bits: "01101" }, { nome: "<b>x</b>", bits: "10010" }],
  }));
  assert.match(html, /data-kind="patricia" data-bits="5"/);
  assert.match(html, /class="roteamento rt-build pt"/);
  assert.match(html, /árvore vazia/);
  assert.ok(html.indexOf('data-bits="01101"') < html.indexOf('data-bits="10010"'));
  assert.doesNotMatch(html, /<b>x<\/b>/);
});

test("patricia block rejects keys with the wrong number of bits", () => {
  assert.match(renderBlock("patricia", "{nope"), /quiz-error/);
  assert.match(renderBlock("patricia", JSON.stringify({ bits: 5, chaves: [{ nome: "a", bits: "0101" }] })), /quiz-error/);
  assert.match(renderBlock("patricia", JSON.stringify({ bits: 5, chaves: [{ nome: "", bits: "01010" }] })), /quiz-error/);
});


// ---- blocos de Tabelas Hash: simulador, distribuição e avaliação ----
test("hash-simulador block renders controls, strategies, functions and rejects broken json", () => {
  const html = renderBlock("hash-simulador", JSON.stringify({ title: "Lab 1", m: 11, strategy: "lin", fn: "div" }));
  assert.match(html, /data-kind="hash-simulador"/);
  assert.match(html, /Lab 1/);
  assert.match(html, /<option value="lin" selected>Sondagem linear<\/option>/);
  assert.match(html, /<option value="div" selected>Divisão/);
  assert.match(html, /<option value="11" selected>11<\/option>/);
  assert.match(renderBlock("hash-simulador", "{nope"), /quiz-error/);
});

test("hash-distribuicao block renders dataset, function and size selectors", () => {
  const html = renderBlock("hash-distribuicao", JSON.stringify({ title: "<b>Lab 2</b>" }));
  assert.match(html, /data-kind="hash-distribuicao"/);
  assert.match(html, /&lt;b&gt;Lab 2&lt;\/b&gt;/);
  assert.doesNotMatch(html, /<b>Lab 2<\/b>/);
  assert.match(html, /data-hd="bar"/);
  assert.match(renderBlock("hash-distribuicao", "{nope"), /quiz-error/);
});

test("avaliacao block renders questions, progress bar, review links data and escapes html", () => {
  const html = renderBlock("avaliacao", JSON.stringify({
    title: "Revisão",
    requirePerfect: true,
    questions: [
      { question: "<b>Q1</b>", options: ["A", "B"], correct: 1, topic: "Hash", section: "Base", page: "funcao-dispersao" },
      { question: "Q2", options: ["C", "D"], correct: 0 },
    ],
  }));
  assert.match(html, /data-kind="avaliacao" data-total="2" data-require-perfect="true"/);
  assert.match(html, /0 de 2 corretas/);
  assert.match(html, /data-r="1" data-t="Hash" data-s="Base" data-p="funcao-dispersao"/);
  assert.doesNotMatch(html, /<b>Q1<\/b>/);
  assert.match(html, /&lt;b&gt;Q1&lt;\/b&gt;/);
});

test("avaliacao block rejects invalid json or malformed questions", () => {
  assert.match(renderBlock("avaliacao", "{nope"), /quiz-error/);
  assert.match(renderBlock("avaliacao", JSON.stringify({ questions: [] })), /quiz-error/);
  assert.match(renderBlock("avaliacao", JSON.stringify({ questions: [{ question: "Q", options: ["A", "B"], correct: 5 }] })), /quiz-error/);
});

test("hash interactive figures and support calculator render containers and reject broken json", () => {
  for (const kind of ["hash-fig-funcao", "hash-fig-enc", "hash-fig-sond", "hash-fig-curva", "hash-apoio"]) {
    const html = renderBlock(kind, JSON.stringify({ title: "<b>" + kind + "</b>" }));
    assert.match(html, new RegExp(`data-kind="${kind}"`), kind);
    assert.match(html, /class="hw-body"/, kind);
    assert.doesNotMatch(html, /<b>/, kind);
    assert.match(renderBlock(kind, "{nope"), /quiz-error/, kind);
  }
});

test("upgraded hash-simulador and hash-distribuicao include presets, animation toggle, custom input and calc table", () => {
  const sim = renderBlock("hash-simulador", "{}");
  assert.match(sim, /data-hs="exemplo"/);
  assert.match(sim, /data-hs="anim"/);
  assert.match(sim, /data-hs="calc"/);
  assert.match(sim, /data-hs="prev"/);
  const dist = renderBlock("hash-distribuicao", "{}");
  assert.match(dist, /value="seq"/);
  assert.match(dist, /value="custom"/);
  assert.match(dist, /data-hd="det"/);
  assert.match(dist, /data-hd="chips"/);
});

// ---- bloco "segtree": planilha com Segment Tree ----
test("segtree block draws the spreadsheet and one node per interval with its sum", () => {
  const html = renderBlock("segtree", JSON.stringify({
    title: "Vendas", coluna: "<b>Vendas</b>",
    linhas: [{ rotulo: "Jan", valor: 2 }, { rotulo: "Fev", valor: 5 }, { rotulo: "Mar", valor: 1 }],
    operacoes: [{ tipo: "soma", de: 0, ate: 1 }, { tipo: "editar", linha: 2, valor: 4 }],
  }));
  assert.match(html, /class="roteamento sg" data-kind="segtree"/);
  assert.strictEqual((html.match(/class="rt-node sg-node/g) || []).length, 5);   // 2n − 1 nós
  assert.match(html, /data-no="1" data-ini="0" data-fim="2"><rect[^>]*><\/rect><text class="rt-name"[^>]*>8<\/text>/);
  assert.match(html, /<tr data-i="2" data-v="1"><td>4<\/td><td>Mar<\/td>/);       // linha de dados 2 = célula B4
  assert.match(html, /data-ops="[^"]*&quot;editar&quot;/);
  assert.doesNotMatch(html, /<b>Vendas<\/b>/);
});

test("segtree block rejects bad rows and operations outside the sheet", () => {
  const linhas = [{ rotulo: "A", valor: 1 }, { rotulo: "B", valor: 2 }];
  assert.match(renderBlock("segtree", "{nope"), /quiz-error/);
  assert.match(renderBlock("segtree", JSON.stringify({ linhas: [linhas[0]], operacoes: [{ tipo: "soma", de: 0, ate: 0 }] })), /quiz-error/);
  assert.match(renderBlock("segtree", JSON.stringify({ linhas: [{ rotulo: "A", valor: 1.5 }, linhas[1]], operacoes: [{ tipo: "soma", de: 0, ate: 1 }] })), /quiz-error/);
  assert.match(renderBlock("segtree", JSON.stringify({ linhas, operacoes: [{ tipo: "soma", de: 1, ate: 0 }] })), /quiz-error/);
  assert.match(renderBlock("segtree", JSON.stringify({ linhas, operacoes: [{ tipo: "editar", linha: 2, valor: 3 }] })), /quiz-error/);
  assert.match(renderBlock("segtree", JSON.stringify({ linhas, operacoes: [] })), /quiz-error/);
});

// ---- bloco "pratica": questões interativas das árvores ----
test("pratica block renders a shell with the escaped config for each tree type", () => {
  const casos = [
    { tipo: "segtree", vetor: [2, 5, 1], consulta: { de: 0, ate: 1 }, edicao: { pos: 2, valor: 7 } },
    { tipo: "trie", palavras: ["sol", "solo"], busca: "so" },
    { tipo: "radix", operacoes: [{ inserir: "romano" }, { inserir: "romance" }, { remover: "romance" }] },
    { tipo: "patricia", bits: 3, pares: [[{ nome: "A", bits: "010" }, { nome: "B", bits: "011" }]], chaves: [{ nome: "A", bits: "010" }, { nome: "<b>B</b>", bits: "011" }], procurada: { nome: "C", bits: "110" } },
  ];
  for (const cfg of casos) {
    const html = renderBlock("pratica", JSON.stringify(cfg));
    assert.match(html, new RegExp('class="roteamento px" data-kind="pratica" data-tipo="' + cfg.tipo + '" data-cfg="'), cfg.tipo);
    assert.doesNotMatch(html, /<b>B<\/b>/);
  }
});

test("pratica block rejects invalid scenarios", () => {
  const erro = (cfg) => assert.match(renderBlock("pratica", JSON.stringify(cfg)), /quiz-error/, JSON.stringify(cfg));
  assert.match(renderBlock("pratica", "{nope"), /quiz-error/);
  erro({ tipo: "avl" });
  erro({ tipo: "segtree", vetor: [1, 2], consulta: { de: 1, ate: 0 }, edicao: { pos: 0, valor: 5 } });
  erro({ tipo: "segtree", vetor: [1, 2], consulta: { de: 0, ate: 1 }, edicao: { pos: 0, valor: 1 } });   // valor igual ao atual
  erro({ tipo: "trie", palavras: ["Sol"], busca: "so" });
  erro({ tipo: "radix", operacoes: [{ inserir: "a" }, { remover: "b" }] });                              // remove palavra ausente
  erro({ tipo: "patricia", bits: 3, pares: [[{ nome: "A", bits: "010" }, { nome: "B", bits: "011" }]], chaves: [{ nome: "A", bits: "010" }, { nome: "B", bits: "011" }], procurada: { nome: "A2", bits: "010" } });
});

// ---- bloco "quadtree" e prática tipo "quadtree" ----
test("quadtree block draws the empty root, the places table and keeps the config", () => {
  const html = renderBlock("quadtree", JSON.stringify({
    lado: 8,
    pontos: [{ nome: "Padaria", x: 1, y: 6 }, { nome: "<b>Escola</b>", x: 6, y: 2 }],
    consultas: [{ nome: "centro", x0: 2, y0: 2, x1: 5, y1: 5 }],
  }));
  assert.match(html, /class="roteamento qt" data-kind="quadtree" data-cfg="/);
  assert.match(html, /class="rt-tree qt-svg"/);
  assert.strictEqual((html.match(/class="rt-node qt-vazia"/g) || []).length, 1);   // só a raiz, vazia
  assert.match(html, /<tr data-i="0"><td><strong>P<\/strong> Padaria<\/td><td>\(1, 6\)<\/td><\/tr>/);
  assert.doesNotMatch(html, /<b>Escola<\/b>/);
});

test("quadtree block and practice reject invalid planes, points and queries", () => {
  const erro = (lang, cfg) => assert.match(renderBlock(lang, JSON.stringify(cfg)), /quiz-error/, JSON.stringify(cfg));
  const pontos = [{ nome: "A", x: 1, y: 1 }, { nome: "B", x: 5, y: 5 }];
  erro("quadtree", { lado: 6, pontos });
  erro("quadtree", { lado: 8, pontos: [{ nome: "A", x: 1, y: 1 }, { nome: "B", x: 1, y: 1 }] });   // coordenadas repetidas
  erro("quadtree", { lado: 8, pontos: [{ nome: "A", x: 8, y: 1 }, { nome: "B", x: 2, y: 2 }] });   // fora do plano
  erro("quadtree", { lado: 8, pontos, consultas: [{ x0: 5, y0: 0, x1: 2, y1: 3 }] });
  erro("pratica", { tipo: "quadtree", lado: 8, pontos, novo: { nome: "C", x: 5, y: 5 }, consulta: { x0: 0, y0: 0, x1: 3, y1: 3 } });
  erro("pratica", { tipo: "quadtree", lado: 8, pontos, novo: { nome: "C", x: 2, y: 2 } });
  assert.doesNotMatch(renderBlock("pratica", JSON.stringify({ tipo: "quadtree", lado: 8, pontos, novo: { nome: "C", x: 2, y: 2 }, consulta: { x0: 0, y0: 0, x1: 3, y1: 3 } })), /quiz-error/);
});

test("codigo accepts the code as a list of lines, same result as a single string", () => {
  const comoTexto = renderBlock("codigo", codigoBloco());
  const comoLista = renderBlock("codigo", codigoBloco({ code: ["int a = 1;", "int b = a + 2; // soma"] }));
  assert.strictEqual(comoLista, comoTexto);
  assert.match(renderBlock("codigo", codigoBloco({ code: ["ok", 3] })), /class="quiz-error"/);
});

test("evalFormula calcula expressões com variáveis e funções permitidas", () => {
  assert.strictEqual(evalFormula("ceil(n / b)", { n: 1000, b: 30 }), 34);
  assert.strictEqual(evalFormula("2 ^ 3 * 2"), 16);
  assert.strictEqual(evalFormula("-(1 + 2) * 3"), -9);
  assert.strictEqual(evalFormula("max(1, log2(8))"), 3);
});

test("evalFormula rejeita código arbitrário e nomes desconhecidos", () => {
  for (const bad of ["constructor", "alert(1)", "process", "a.b", "1 +", "ceil(1"]) {
    assert.throws(() => evalFormula(bad, {}), undefined, bad);
  }
});

function narrated(slide) {
  const lesson = { tema: "T", slides: [Object.assign({ title: "Título", body: "", clips: [{ speech: "Fala de teste para o slide." }] }, slide)] };
  return renderMarkdown("```aula-narrada\n" + JSON.stringify(lesson) + "\n```");
}

test("quiz da aula narrada renderiza botões com feedback por alternativa", () => {
  const html = narrated({ layout: "quiz", visual: { pergunta: "P?", opcoes: [{ texto: "A", feedback: "porque A" }, { texto: "B", correta: true, feedback: "porque B" }] } });
  assert.match(html, /class="lesson-choice" data-correct="1"/);
  assert.match(html, /data-feedback="porque A"/);
});

test("quiz antigo (opcoes em texto e correta em índice) continua funcionando", () => {
  const html = narrated({ layout: "quiz", visual: { pergunta: "P?", opcoes: ["A", "B"], correta: 0 } });
  assert.match(html, /data-correct="0"/);
});

test("novos layouts da aula narrada renderizam seus componentes", () => {
  assert.match(narrated({ layout: "ordenar", visual: { itens: ["um", "dois", "três"] } }), /lesson-order/);
  assert.match(narrated({ layout: "associar", visual: { pares: [["a", "b", "porque a combina com b"], ["c", "d"]] } }), /data-explain="porque a combina com b"/);
  assert.match(narrated({ layout: "processo", visual: { etapas: [{ titulo: "X", detalhe: "y" }] } }), /data-passo="0"/);
  assert.match(narrated({ layout: "checkpoint", visual: { itens: ["Explico X"] } }), /lesson-conf/);
  assert.match(narrated({ layout: "recap", visual: { cartoes: [{ frente: "f", verso: "v" }] } }), /lesson-card/);
  assert.match(narrated({ layout: "referencias", visual: { itens: [{ autor: "SILBERSCHATZ", titulo: "SO", detalhe: "2015" }] } }), /lesson-refs/);
  assert.match(narrated({ layout: "codigo", visual: { trecho: "int x = 1;", explicacao: "Declara x." } }), /lesson-code-explain/);
});

test("simulador calcula as saídas iniciais e ignora parâmetros inválidos", () => {
  const html = narrated({ layout: "simulador", visual: {
    parametros: [{ id: "n", rotulo: "N", min: 10, max: 1000, passo: 10, valor: 100 }, { id: "1ruim", min: 0, max: 1 }],
    saidas: [{ rotulo: "Dobro", formula: "n * 2" }, { rotulo: "Quebrada", formula: "alert(1)" }] } });
  assert.match(html, /<b>200<\/b>/);
  assert.match(html, /<b>—<\/b>/);
  assert.strictEqual((html.match(/data-param=/g) || []).length, 1);
});

test("diagrama aceita caminho relativo no nivel pai e rejeita caminhos inseguros", () => {
  const ok = narrated({ layout: "diagrama", visual: { figura: "../img-Top1-3/alocacaoindexada.png", legenda: "Alocacao" } });
  assert.match(ok, /<img src="\.\.\/img-Top1-3\/alocacaoindexada\.png"/);
  const bad = narrated({ layout: "diagrama", visual: { figura: "javascript:alert(1).png", legenda: "X" } });
  assert.doesNotMatch(bad, /<img/);
});

test("fase, erro comum e aprofundamento aparecem no slide", () => {
  const html = narrated({ layout: "conceito", fase: "conceito", visual: { pontos: ["a"] }, erroComum: "Cuidado com X", aprofundamento: "Mais detalhes" });
  assert.match(html, /data-fase="conceito"/);
  assert.match(html, /Cuidado:/);
  assert.match(html, /Quero ir além/);
});

test("listas visuais da aula narrada expõem linhas para sincronizar os beats", () => {
  const html = narrated({ layout: "conceito", visual: { pontos: ["Campo", "Registro"] } });
  assert.match(html, /<li data-line="1">Campo<\/li><li data-line="2">Registro<\/li>/);
});

test("etapas do exemplo resolvido expõem linhas para sincronizar os beats", () => {
  const html = narrated({ layout: "exemplo-resolvido", visual: { problema: "P", passos: [{ titulo: "A" }], resultado: "R" } });
  assert.match(html, /lesson-problem" data-passo="0" data-line="1"/);
  assert.match(html, /<li data-passo="1" data-line="2"/);
  assert.match(html, /lesson-answer-box" data-passo="2" data-line="3"/);
});

// ---- blocos interativos de "Registros de tamanho fixo" ----
const { renderBlock: renderBlockRg, calc } = require("../js/renderer.js");

test("registro block renders a shell with its config and rejects bad input", () => {
  const html = renderBlockRg("registro", JSON.stringify({ title: "T", campos: [{ nome: "nome", bytes: 30, valor: "Ana" }] }));
  assert.match(html, /class="rg rg-registro"/);
  assert.match(html, /data-cfg=/);
  assert.match(renderBlockRg("registro", "{nope"), /quiz-error/);
  assert.match(renderBlockRg("registro", JSON.stringify({ campos: [{ nome: "x", bytes: 1 }] })), /quiz-error/);
});

test("alinhamento, rrn and blocos blocks validate their config", () => {
  assert.match(renderBlockRg("alinhamento", JSON.stringify({ campos: [{ decl: "int a", bytes: 4, align: 4 }, { decl: "char b", bytes: 1, align: 1 }] })), /rg-alinhamento/);
  assert.match(renderBlockRg("alinhamento", JSON.stringify({ campos: [{ decl: "int a", bytes: 4, align: 3 }, { decl: "char b", bytes: 1, align: 1 }] })), /quiz-error/);
  assert.match(renderBlockRg("rrn", JSON.stringify({ cab: 8, tam: 70, n: 8 })), /rg-rrn/);
  assert.match(renderBlockRg("rrn", JSON.stringify({ n: 99 })), /quiz-error/);
  assert.match(renderBlockRg("blocos", JSON.stringify({})), /rg-blocos/);
  assert.match(renderBlockRg("blocos", JSON.stringify({ bloco: 5 })), /quiz-error/);
});

test("calcCampo counts bytes, cuts what does not fit and counts accents as 2 bytes", () => {
  assert.strictEqual(calc.calcCampo("Ana Souza", 30).usados, 9);
  assert.strictEqual(calc.calcCampo("abcdef", 4).corte, "ef");
  assert.strictEqual(calc.calcCampo("João", 30).usados, 5);
});

test("calcStruct reproduces the lesson example: 12 bytes, and 8 after reordering", () => {
  const campos = [{ bytes: 1, align: 1 }, { bytes: 4, align: 4 }, { bytes: 3, align: 1 }];
  assert.strictEqual(calc.calcStruct(campos, [0, 1, 2]).sizeof, 12);
  assert.strictEqual(calc.calcStruct(campos, [1, 0, 2]).sizeof, 8);
  assert.strictEqual(calc.calcStruct(campos, calc.melhorOrdem(campos)).padding, 0);
});

test("calcOffset and calcBlocos match the lesson numbers", () => {
  assert.strictEqual(calc.calcOffset(8, 70, 3), 218);
  assert.strictEqual(calc.calcOffset(8, 70, 199), 13938);
  const nao = calc.calcBlocos(200, 70, 5, false);
  assert.deepStrictEqual([nao.fb, nao.sobra, nao.blocos.length], [2, 60, 3]);
  const sim = calc.calcBlocos(200, 70, 5, true);
  assert.strictEqual(sim.blocos.length, 2);
  assert.strictEqual(sim.divididos, 1);
  assert.strictEqual(calc.calcBlocos(100, 150, 5, false).cabe, false);
});

test("lerNumero aceita espaço e ponto como separador de milhar", () => {
  const { calc } = require("../js/renderer.js");
  assert.strictEqual(calc.lerNumero("14 008"), 14008);
  assert.strictEqual(calc.lerNumero("1.950.000"), 1950000);
  assert.strictEqual(calc.lerNumero("1,5"), 1.5);
  assert.strictEqual(calc.lerNumero("abc"), null);
  assert.strictEqual(calc.lerNumero("  "), null);
});

test("calcDimensionamento conta bytes (acento vale 2) e detecta corte", () => {
  const { calc } = require("../js/renderer.js");
  const d = calc.calcDimensionamento(["Ana", "Computação"], 10);
  assert.strictEqual(d.precisa, 12);
  assert.strictEqual(d.corta, "Computação");
  assert.strictEqual(calc.calcDimensionamento(["Ana"], 5).corta, null);
  assert.strictEqual(calc.calcDimensionamento(["Ana"], 5).sobra, 2);
});

test("ordemEmbaralhada é permutação estável e nunca a ordem certa", () => {
  const { calc } = require("../js/renderer.js");
  for (let n = 3; n <= 8; n++) {
    for (let seed = 0; seed < 30; seed++) {
      const p = calc.ordemEmbaralhada(n, seed);
      assert.deepStrictEqual([...p].sort((a, b) => a - b), Array.from({ length: n }, (_, i) => i));
      assert.notDeepStrictEqual(p, Array.from({ length: n }, (_, i) => i));
      assert.deepStrictEqual(p, calc.ordemEmbaralhada(n, seed));
    }
  }
  assert.strictEqual(calc.prefixoCerto([0, 1, 3, 2]), 2);
  assert.strictEqual(calc.prefixoCerto([1, 0]), 0);
});

test("renderMarkdown renderiza o bloco desafio e rejeita configuração inválida", () => {
  const ok = JSON.stringify({ tipo: "calculo", campos: [{ rotulo: "x", resposta: 3 }], resolucao: "ok" });
  assert.match(renderMarkdown("```desafio\n" + ok + "\n```"), /data-kind="desafio"/);
  const semResolucao = JSON.stringify({ tipo: "calculo", campos: [{ rotulo: "x", resposta: 3 }] });
  assert.match(renderMarkdown("```desafio\n" + semResolucao + "\n```"), /resolucao/);
  const tipoRuim = JSON.stringify({ tipo: "xyz", resolucao: "ok" });
  assert.match(renderMarkdown("```desafio\n" + tipoRuim + "\n```"), /precisa de um tipo/);
  const metaImpossivel = JSON.stringify({ tipo: "struct", campos: [{ decl: "char a", bytes: 1, align: 1 }, { decl: "int b", bytes: 4, align: 4 }], meta: 2, resolucao: "ok" });
  assert.match(renderMarkdown("```desafio\n" + metaImpossivel + "\n```"), /meta/);
  const ordem = JSON.stringify({ tipo: "ordem", passos: ["a", "b", "c"], resolucao: "ok" });
  assert.match(renderMarkdown("```desafio\n" + ordem + "\n```"), /perm/);
});

// ---- blocos interativos de "Organização de dados em arquivos" ----
test("busca-chave: chave primária para no primeiro achado; secundária lê tudo; forma canônica evita falha", () => {
  const regs = [{ matricula: "1001", nome: "ANA" }, { matricula: "1002", nome: "BETO" }, { matricula: "1003", nome: "ANA" }];
  const prim = calc.calcBusca(regs, "matricula", "1002", true);
  assert.deepStrictEqual([prim.lidos, prim.achados], [2, [1]]);
  assert.strictEqual(calc.calcBusca(regs, "matricula", "9", true).lidos, 3);
  const sec = calc.calcBusca(regs, "nome", "ana", true);
  assert.deepStrictEqual([sec.lidos, sec.achados, sec.chave], [3, [0, 2], "ANA"]);
  const sem = calc.calcBusca(regs, "nome", "ana", false);
  assert.deepStrictEqual([sem.achados.length, sem.quase], [0, true]);
  assert.strictEqual(calc.calcBusca(regs, "nome", "  ", true).vazio, true);
});

test("tecnicas-campos: bytes de cada técnica e detecção do delimitador dentro do dado", () => {
  const campos = [{ nome: "nome", bytes: 14 }, { nome: "curso", bytes: 10 }];
  const v = ["Ana Souza", "Sistemas"];
  assert.strictEqual(calc.calcTecnica(campos, v, "estrutura").total, 24);
  assert.strictEqual(calc.calcTecnica(campos, v, "estrutura").extra, 7);
  assert.strictEqual(calc.calcTecnica(campos, v, "comprimento").total, 9 + 8 + 4);
  assert.strictEqual(calc.calcTecnica(campos, v, "delimitador").total, 9 + 8 + 2);
  assert.strictEqual(calc.calcTecnica(campos, v, "keyword").total, 5 + 9 + 1 + 6 + 8 + 1);
  assert.strictEqual(calc.calcTecnica(campos, ["Ana|Souza", "Sistemas"], "delimitador").lidos, 3);
  assert.strictEqual(calc.calcTecnica(campos, ["Ana|Souza", "Sistemas"], "comprimento").lidos, 2);
  assert.strictEqual(calc.calcTecnica(campos, ["Computação da UFOP", "x"], "estrutura").cortes.length, 1);
});

test("disco: seek, latência e transferência; sequencial x espalhado", () => {
  const cfg = { setores: 8, seekTrilha: 2, rotacao: 8 };
  const longe = calc.calcAcessoDisco(cfg, { t: 0, s: 0 }, { t: 3, s: 5 });
  assert.deepStrictEqual([longe.seek, longe.rot, longe.transf, longe.total], [6, 5, 1, 12]);
  const vizinho = calc.calcAcessoDisco(cfg, { t: 3, s: 6 }, { t: 3, s: 6 });
  assert.strictEqual(vizinho.total, 1);
  assert.strictEqual(calc.calcAcessoDisco(cfg, { t: 0, s: 6 }, { t: 0, s: 1 }).espera, 3);
  const m = calc.calcMuitos(10, 9, 4, 0.1);
  assert.ok(Math.abs(m.seq - 14) < 1e-9 && Math.abs(m.esp - 131) < 1e-9);
});

test("corrida: acessos de cada organização e altura do índice", () => {
  const r = calc.calcCorrida(24, 17);
  assert.strictEqual(r.seq, 18);
  assert.strictEqual(r.bin[r.bin.length - 1], 17);
  assert.ok(r.bin.length <= 5);
  assert.deepStrictEqual([r.indice, r.hash], [2, 1]);
  assert.strictEqual(calc.alturaIndice(1000000), 3);
  assert.strictEqual(calc.alturaIndice(100), 1);
  assert.strictEqual(calc.alturaIndice(101), 2);
  assert.strictEqual(calc.calcCorrida(1000000, 700000).bin.length <= 20, true);
  assert.strictEqual(calc.fmtTempo(540), "540 ms");
  assert.strictEqual(calc.fmtTempo(2500), "2,5 s");
});

test("buffering: simples soma tudo; duplo reproduz o exemplo da aula (11 contra 15)", () => {
  const r = calc.calcBuffering(5, 2, 1);
  assert.deepStrictEqual([r.simples.total, r.duplo.total], [15, 11]);
  assert.strictEqual(calc.calcBuffering(5, 1, 3).duplo.total, 1 + 5 * 3);
  assert.ok(calc.calcBuffering(4, 3, 3).duplo.total < calc.calcBuffering(4, 3, 3).simples.total);
});

test("novos blocos renderizam a casca e rejeitam configuração inválida", () => {
  const ok = (lang, cfg) => assert.match(renderBlockRg(lang, JSON.stringify(cfg)), new RegExp('data-kind="' + lang + '"'));
  const ruim = (lang, cfg) => assert.match(renderBlockRg(lang, JSON.stringify(cfg)), /quiz-error/);
  const regs = [1, 2, 3].map((n) => ({ matricula: 1000 + n, nome: "A" + n }));
  ok("busca-chave", { registros: regs });
  ruim("busca-chave", { registros: regs.slice(0, 2) });
  ruim("busca-chave", { registros: [{ matricula: 1, nome: "" }, ...regs] });
  const campos = [{ nome: "nome", bytes: 14, valor: "x" }, { nome: "curso", bytes: 10 }];
  ok("tecnicas-campos", { campos });
  ruim("tecnicas-campos", { campos: [campos[0]] });
  ruim("tecnicas-campos", { campos, tecnica: "xyz" });
  ruim("tecnicas-campos", { campos: [{ nome: "a b", bytes: 14 }, campos[1]] });
  ok("disco", {});
  ruim("disco", { trilhas: 99 });
  ok("corrida", { blocos: 24, alvo: 5 });
  ruim("corrida", { blocos: 24, alvo: 24 });
  ok("buffering", {});
  ruim("buffering", { cpu: 9 });
  ok("alocacao", {});
  assert.match(renderBlockRg("alocacao", "{nope"), /quiz-error/);
});
