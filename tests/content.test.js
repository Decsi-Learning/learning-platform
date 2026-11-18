const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const { validateTopicPages } = require("./helpers/validate-topic.js");

const root = path.join(__dirname, "..");
const MY_TOPICS = {
  "organizacao-dados-arquivos": { minDemos: 1, codeInC: true },
  "registros-tamanho-fixo": { minDemos: 1, codeInC: true },
  "registros-tamanho-variavel": { minDemos: 1, codeInC: true },
  "ordenacao-em-disco": { minDemos: 2, codeInC: true },
  "casamento-padroes-texto": { minDemos: 2, codeInC: true },
};

// ---- o próprio validador ----
const fence = (lang, obj) => "```" + lang + "\n" + (typeof obj === "string" ? obj : JSON.stringify(obj)) + "\n```";
const quiz = { question: "q", options: [{ text: "a", correct: true }, { text: "b" }] };
const step = { caption: "c", state: "s" };
const contentPage = (extra = []) => [
  "## Objetivos de aprendizagem", "- a\n- b\n- c",
  "## Parte teórica", "texto",
  ...extra,
  "## Teste rápido", fence("quiz", quiz),
  "## Exercícios de fixação desta página", "1. a\n2. b\n3. c",
].join("\n\n");
const goodPages = () => [
  { file: "a/pagina-1.md", md: contentPage(["## Estrutura", fence("estrutura", "[x]"), "## Demonstração", fence("demo", { title: "d", steps: Array(4).fill(step) })]) },
  { file: "a/pagina-2.md", md: contentPage(["## Pseudocódigo", fence("pseudocodigo", "x <- 1")]) },
  { file: "a/exercicios-avaliativos-x.md", md: ["## Exercícios avaliativos", fence("quiz", quiz), fence("quiz", quiz), ...Array(4).fill(fence("exercicio", { title: "e", statement: "s", answer: "a" }))].join("\n\n") },
  { file: "a/slides-x.md", md: ["## Slides", fence("slides", { slides: Array(6).fill({ title: "t", bullets: ["b"] }) }), "## Vídeo explicativo", fence("video", { title: "v", url: null }), "## Referências", "- Folk & Zoellick, *File Structures*."].join("\n\n") },
];

test("validator accepts a complete synthetic multi-page topic", () => {
  assert.deepStrictEqual(validateTopicPages(goodPages()), []);
});

test("validator rejects a topic that is a single page", () => {
  const problems = validateTopicPages([goodPages()[0]]);
  assert.ok(problems.some((p) => p.includes("pelo menos 4 páginas")), problems.join("\n"));
  assert.ok(problems.some((p) => p.includes("exercicios-avaliativos")));
  assert.ok(problems.some((p) => p.includes("slides")));
});

test("validator rejects a content page without the standard sections or in the wrong order", () => {
  const pages = goodPages();
  pages[0].md = pages[0].md.replace("## Objetivos de aprendizagem", "## Introdução");
  pages[1].md = pages[1].md.replace("## Exercícios de fixação desta página\n\n1. a\n2. b\n3. c", "## Exercícios de fixação desta página\n\n1. so um");
  const problems = validateTopicPages(pages);
  assert.ok(problems.some((p) => p.includes("pagina-1.md") && p.includes("Objetivos")), problems.join("\n"));
  assert.ok(problems.some((p) => p.includes("pagina-2.md") && p.includes("pelo menos 3 itens")), problems.join("\n"));
});

test("validator rejects blocks in the wrong section, page numbers in references and a video with a url", () => {
  const pages = goodPages();
  pages[0].md = pages[0].md.replace("## Estrutura", "## Parte prática");
  pages[3].md = pages[3].md.replace("- Folk & Zoellick", "- Folk, p. 123").replace('"url":null', '"url":"https://www.youtube.com/embed/x"');
  const problems = validateTopicPages(pages);
  assert.ok(problems.some((p) => p.includes('bloco estrutura deve estar na seção "Estrutura"')), problems.join("\n"));
  assert.ok(problems.some((p) => p.includes("número de página")));
  assert.ok(problems.some((p) => p.includes("video")));
});

// ---- modo codeInC: código em C com animação, sem pseudocódigo e com frases curtas ----
const codigoBlock = (extra = {}) => fence("codigo", { title: "t", code: "int a;\nint b;\nint c;", steps: Array(6).fill({ line: 2, caption: "c" }), ...extra });
const longSentence = Array(40).fill("palavra").join(" ") + ".";
const cPages = () => {
  const pages = goodPages();
  pages[1].md = pages[1].md.replace("## Pseudocódigo", "## Código em C").replace(fence("pseudocodigo", "x <- 1"), codigoBlock());
  return pages;
};

test("codeInC accepts C code with animation and rejects pseudocode", () => {
  assert.deepStrictEqual(validateTopicPages(cPages(), { codeInC: true }), []);
  const problems = validateTopicPages(goodPages(), { codeInC: true });
  assert.ok(problems.some((p) => p.includes("Pseudocódigo")), problems.join("\n"));
  assert.ok(problems.some((p) => p.includes("bloco codigo")), problems.join("\n"));
});

test("codeInC rejects an animation with a line outside the code or too few steps", () => {
  const pages = cPages();
  pages[1].md = pages[1].md.replace(codigoBlock(), codigoBlock({ steps: Array(6).fill({ line: 9, caption: "c" }) }));
  assert.ok(validateTopicPages(pages, { codeInC: true }).some((p) => p.includes("linha inválida")));
  const few = cPages();
  few[1].md = few[1].md.replace(codigoBlock(), codigoBlock({ steps: [{ line: 1, caption: "c" }] }));
  assert.ok(validateTopicPages(few, { codeInC: true }).some((p) => p.includes("pelo menos 6 passos")));
});

test("codeInC rejects very long sentences (easy language), the old mode does not", () => {
  const pages = cPages();
  pages[0].md = pages[0].md.replace("texto", longSentence);
  const problems = validateTopicPages(pages, { codeInC: true });
  assert.ok(problems.some((p) => p.includes("frase longa demais")), problems.join("\n"));
  const old = goodPages();
  old[0].md = old[0].md.replace("texto", longSentence);
  assert.deepStrictEqual(validateTopicPages(old).filter((p) => p.includes("frase longa")), []);
});

// ---- os tópicos publicados ----
const catalog = JSON.parse(fs.readFileSync(path.join(root, "content/aeds-ii/topicos.json"), "utf8"));
const topicsDir = path.join(root, "content/aeds-ii/topicos");
const loadPages = (topic) => (topic.pages || []).map((p) => ({ file: p.file, md: fs.readFileSync(path.join(topicsDir, p.file), "utf8") }));

for (const topic of catalog.topics) {
  if (!MY_TOPICS[topic.id]) continue;
  test(`published topic ${topic.id} is split into valid pages`, () => {
    assert.ok(Array.isArray(topic.pages) && topic.pages.length >= 4, "o tópico precisa de 'pages' no catálogo");
    assert.strictEqual(topic.file, undefined, "um tópico com páginas não tem 'file'");
    const ids = new Set();
    for (const page of topic.pages) {
      assert.ok(page.id && page.title && page.summary && page.file, `página incompleta no catálogo: ${JSON.stringify(page)}`);
      assert.ok(!ids.has(page.id), `id de página repetido: ${page.id}`);
      ids.add(page.id);
      assert.ok(fs.existsSync(path.join(topicsDir, page.file)), `arquivo ausente: ${page.file}`);
    }
    const problems = validateTopicPages(loadPages(topic), MY_TOPICS[topic.id]);
    assert.deepStrictEqual(problems, [], problems.join("\n"));
  });
}

// ---- Cobertura dos slides do professor (Unidade I, Ordenação externa, Cap. 17) ----
const COVERAGE = {
  "organizacao-dados-arquivos": {
    needs: ["cilindro", "chave primária", "chave secundária", "forma canônica", "chaves distintas", "indicador de comprimento",
      "keyword=value", "bfr", "espalhad", "razoável", "byte offset", "memória flash", "fita magnética", "buffering duplo",
      "alocação contígua", "alocação indexada", "cluster", "reset"],
  },
  "registros-tamanho-fixo": {
    needs: ["bfr", "compactação", "byte offset", "null", "ponteiros", "sizeof", "struct funcionario", "não espalhad"],
  },
  "registros-tamanho-variavel": {
    needs: ["struct", "código do tipo de campo", "arquivo misto", "blob", "keyword", "espalhad"],
  },
  "ordenacao-em-disco": {
    needs: ["procuramenor", "preenchebuffer", "criaarquivosordenados", "k + 1", "n / (k + 1)", "ordem crescente",
      "ordem decrescente", "copiar o arquivo", "compactação", "while (procuramenor"],
    forbids: ["`M`", "`R`", "`N`", "M = 3", "N / M"],
  },
};
for (const topic of catalog.topics) {
  const spec = COVERAGE[topic.id];
  if (!spec || !topic.pages) continue;
  test(`published topic ${topic.id} covers the professor's slides`, () => {
    const original = loadPages(topic).map((p) => p.md).join("\n");
    const md = original.toLowerCase();
    const missing = spec.needs.filter((t) => !md.includes(t.toLowerCase()));
    const leftovers = (spec.forbids || []).filter((t) => original.includes(t)); // case-sensitive: `n` é válido, `N` não
    assert.deepStrictEqual({ missing, leftovers }, { missing: [], leftovers: [] });
  });
}
