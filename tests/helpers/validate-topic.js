const path = require("node:path");
const { renderMarkdown } = require("../../js/renderer.js");

// Formato dos tópicos de AEDS (como a Recursividade de AEDS I): várias páginas por tópico.
//  - páginas de conteúdo: Objetivos -> Parte teórica -> [Estrutura] -> [Demonstração] -> [Pseudocódigo] -> [Código em C]
//    -> Teste rápido -> Exercícios de fixação desta página
//  - uma página "exercicios-avaliativos-*" e uma página "slides-*" no fim.
const REQUIRED_CONTENT_SECTIONS = ["Objetivos de aprendizagem", "Parte teórica", "Teste rápido", "Exercícios de fixação desta página"];
const OPTIONAL_ORDER = ["Estrutura", "Demonstração", "Pseudocódigo", "Código em C"];
const BLOCK_SECTION = { estrutura: "Estrutura", pseudocodigo: "Pseudocódigo", demo: "Demonstração", codigo: "Código em C", c: "Código em C" };
const MAX_WORDS_PER_SENTENCE = 32; // linguagem fácil: frases curtas
const AUTHORS = ["Folk", "Tharp", "Cormen", "Ziviani", "Ribeiro-Neto"];

function parse(markdown) {
  const sections = [];
  const blocks = [];
  let section = null;
  let fence = null;
  for (const line of markdown.replace(/\r/g, "").split("\n")) {
    if (line.trim().startsWith("```")) {
      if (fence) { blocks.push({ ...fence, section }); fence = null; }
      else fence = { lang: line.trim().slice(3).trim().split(/\s+/)[0].toLowerCase(), lines: [] };
      continue;
    }
    if (fence) { fence.lines.push(line); continue; }
    const h2 = line.match(/^##\s+(.+?)\s*$/);
    if (h2) { section = h2[1]; sections.push(section); }
  }
  return { sections, blocks };
}

const json = (block) => { try { return JSON.parse(block.lines.join("\n")); } catch { return null; } };

function pageKind(file) {
  const base = path.basename(file);
  if (/^exercicios-avaliativos/.test(base)) return "avaliativos";
  if (/^slides/.test(base)) return "slides";
  return "content";
}

function sectionBody(markdown, title) {
  const parts = markdown.replace(/\r/g, "").split(/^##\s+/m);
  const part = parts.find((p) => p.startsWith(title));
  return part ? part.slice(title.length) : "";
}

// Texto corrido da página (sem blocos de código, tabelas e títulos), uma frase por item.
function proseSentences(markdown) {
  const out = [];
  let inFence = false;
  for (const raw of markdown.replace(/\r/g, "").split("\n")) {
    const line = raw.trim();
    if (line.startsWith("```")) { inFence = !inFence; continue; }
    if (inFence || !line || line.startsWith("|") || line.startsWith("#") || /^-{3,}$/.test(line)) continue;
    const text = line.replace(/^>\s?/, "").replace(/^([-*]|\d+\.)\s+/, "").replace(/[*_`]/g, "");
    for (const sentence of text.split(/(?<=[.!?])\s+/)) if (sentence.trim()) out.push(sentence.trim());
  }
  return out;
}

// pages: [{ file, md }]. Devolve a lista de problemas (vazia = tópico válido).
// codeInC: todo o código do tópico é em C (blocos "codigo" animados e "c"), sem pseudocódigo, e o texto usa frases curtas.
function validateTopicPages(pages, { minDemos = 1, codeInC = false } = {}) {
  const problems = [];
  const kinds = pages.map((p) => pageKind(p.file));
  const parsed = pages.map((p) => parse(p.md));
  const all = parsed.flatMap((p) => p.blocks);
  const of = (lang) => all.filter((b) => b.lang === lang);

  if (pages.length < 4) problems.push("o tópico precisa de pelo menos 4 páginas (2 de conteúdo, exercícios avaliativos e slides)");
  if (kinds.filter((k) => k === "avaliativos").length !== 1) problems.push("precisa de exatamente 1 página exercicios-avaliativos-*");
  if (kinds.filter((k) => k === "slides").length !== 1) problems.push("precisa de exatamente 1 página slides-*");
  if (kinds.filter((k) => k === "content").length < 2) problems.push("precisa de pelo menos 2 páginas de conteúdo");

  pages.forEach((page, i) => {
    const { sections, blocks } = parsed[i];
    const name = path.basename(page.file);
    if (kinds[i] === "content") {
      if (sections[0] !== "Objetivos de aprendizagem") problems.push(`${name}: a primeira seção deve ser "Objetivos de aprendizagem"`);
      if (sections[sections.length - 1] !== "Exercícios de fixação desta página") problems.push(`${name}: a última seção deve ser "Exercícios de fixação desta página"`);
      for (const s of REQUIRED_CONTENT_SECTIONS) if (!sections.includes(s)) problems.push(`${name}: falta a seção "${s}"`);
      const order = sections.filter((s) => OPTIONAL_ORDER.includes(s)).map((s) => OPTIONAL_ORDER.indexOf(s));
      if (order.some((v, k) => k && v < order[k - 1])) problems.push(`${name}: seções fora da ordem (${OPTIONAL_ORDER.join(" > ")})`);
      if (sections.indexOf("Parte teórica") > sections.indexOf("Teste rápido")) problems.push(`${name}: "Parte teórica" deve vir antes do "Teste rápido"`);
      if (!blocks.some((b) => b.lang === "quiz" && b.section === "Teste rápido")) problems.push(`${name}: o "Teste rápido" precisa de um quiz`);
      const items = (sectionBody(page.md, "Exercícios de fixação desta página").match(/^\d+\.\s+\S/gm) || []).length;
      if (items < 3) problems.push(`${name}: "Exercícios de fixação desta página" precisa de pelo menos 3 itens numerados`);
      const goals = (sectionBody(page.md, "Objetivos de aprendizagem").match(/^-\s+\S/gm) || []).length;
      if (goals < 3) problems.push(`${name}: "Objetivos de aprendizagem" precisa de pelo menos 3 itens`);
    }
    for (const b of blocks) {
      const expected = b.lang === "c" && !codeInC ? undefined : BLOCK_SECTION[b.lang];
      if (expected && b.section !== expected) problems.push(`${name}: bloco ${b.lang} deve estar na seção "${expected}", está em "${b.section}"`);
    }
    if (codeInC && kinds[i] === "content") {
      if (sections.includes("Pseudocódigo")) problems.push(`${name}: use a seção "Código em C" no lugar de "Pseudocódigo"`);
      for (const sentence of proseSentences(page.md)) {
        const words = sentence.split(/\s+/).length;
        if (words > MAX_WORDS_PER_SENTENCE) problems.push(`${name}: frase longa demais (${words} palavras): "${sentence.slice(0, 70)}..."`);
      }
    }
    if (/class="quiz-error"/.test(renderMarkdown(page.md))) problems.push(`${name}: algum bloco gera quiz-error ao renderizar`);
  });

  const slidesIdx = kinds.indexOf("slides");
  const avalIdx = kinds.indexOf("avaliativos");
  if (slidesIdx >= 0) {
    const slides = parsed[slidesIdx].blocks.filter((b) => b.lang === "slides").map(json);
    if (!slides.some((s) => s && Array.isArray(s.slides) && s.slides.length >= 6)) problems.push("a página de slides precisa de um bloco slides com pelo menos 6 slides");
    const refs = sectionBody(pages[slidesIdx].md, "Referências");
    if (!AUTHORS.some((a) => refs.toLowerCase().includes(a.toLowerCase()))) problems.push("Referências (na página de slides) deve citar autores da bibliografia do plano");
    if (/\b(p|pp|pág|pags|pag|página|páginas)\.?\s*\d/i.test(refs)) problems.push("Referências não deve citar número de página");
  }
  if (avalIdx >= 0) {
    const ex = parsed[avalIdx].blocks.filter((b) => b.lang === "exercicio").map(json);
    if (ex.length < 4) problems.push("a página de exercícios avaliativos precisa de pelo menos 4 exercícios");
    ex.forEach((e, i) => { if (!e || !String(e.answer || "").trim()) problems.push(`exercício ${i + 1} sem gabarito`); });
  }

  const videos = of("video").map(json);
  if (videos.length !== 1 || !videos[0] || videos[0].url !== null) problems.push('precisa de exatamente 1 bloco video com "url": null');

  const demos = of("demo").map(json);
  if (demos.length < minDemos) problems.push(`precisa de pelo menos ${minDemos} demo(s)`);
  demos.forEach((d, i) => { if (!d || !Array.isArray(d.steps) || d.steps.length < 4) problems.push(`demo ${i + 1} precisa de pelo menos 4 passos`); });

  const quizzes = of("quiz").map(json);
  if (quizzes.length < 3) problems.push("precisa de pelo menos 3 quizzes no tópico");
  quizzes.forEach((q, i) => {
    const correct = q && Array.isArray(q.options) ? q.options.filter((o) => o.correct === true).length : 0;
    if (correct !== 1) problems.push(`quiz ${i + 1} precisa de exatamente 1 alternativa correta`);
  });

  if (of("estrutura").length < 1) problems.push("precisa de pelo menos 1 bloco estrutura");
  if (codeInC) {
    if (of("pseudocodigo").length) problems.push("com codeInC não pode haver bloco pseudocodigo: o código é em C");
    const animados = of("codigo");
    if (animados.length < 1) problems.push("precisa de pelo menos 1 bloco codigo (código em C com animação)");
    animados.forEach((b, i) => {
      const d = json(b);
      const code = d && Array.isArray(d.code) ? d.code.join("\n") : d && d.code;
      const n = typeof code === "string" ? code.split("\n").length : 0;
      if (!d || !n || !Array.isArray(d.steps) || d.steps.length < 6) { problems.push(`codigo ${i + 1} precisa de code e pelo menos 6 passos`); return; }
      d.steps.forEach((st, k) => {
        if (!st || !String(st.caption || "").trim()) problems.push(`codigo ${i + 1}, passo ${k + 1}: sem legenda`);
        if (!Number.isInteger(st.line) || st.line < 1 || st.line > n) problems.push(`codigo ${i + 1}, passo ${k + 1}: linha inválida`);
      });
    });
  } else if (of("pseudocodigo").length < 1) problems.push("precisa de pelo menos 1 bloco pseudocodigo");
  return problems;
}

module.exports = { validateTopicPages, pageKind, REQUIRED_CONTENT_SECTIONS };
