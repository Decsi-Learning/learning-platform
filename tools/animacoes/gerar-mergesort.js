// Gera o bloco "codigo" do merge sort (em memória) a partir de uma execução real do mergesort.c.
// Uso: node gerar-mergesort.js  ->  escreve saida/mergesort.json
const fs = require("fs");
const path = require("path");
const { extrairCodigo, compilar, lerRastro, conferirCodigoLimpo } = require("./lib.js");

const dir = __dirname;
const fonte = fs.readFileSync(path.join(dir, "mergesort.c"), "utf8");
const { codigo, tagLinha } = extrairCodigo(fonte);
const bruto = compilar(path.join(dir, "mergesort.c"), path.join(dir, "ms.exe"));
const eventos = lerRastro(bruto);
const impresso = bruto.split(/\r?\n/).filter((l) => !l.includes(" | v:")).join("\n");
conferirCodigoLimpo(codigo, dir, impresso);
fs.rmSync(path.join(dir, "ms.exe"), { force: true });

const lista = (a) => a.join(", ");
const CAPTIONS = {
  main: () => "O programa começa. O vetor `v` tem 8 números fora de ordem. Vamos pedir para `mergeSort(0, 8)` ordenar tudo.",
  entra: (e) => `Entramos em \`mergeSort(${e.ini}, ${e.fim})\`. Esta parte do vetor tem ${e.fim - e.ini} número(s).`,
  base: (e, s) => `Só há 1 número aqui: o ${s.v[e.ini]}. Um número sozinho já está ordenado, então a função volta sem fazer nada.`,
  meio: (e) => `Achamos o meio: (${e.ini} + ${e.fim}) / 2 = ${e.meio}. A metade da esquerda vai de ${e.ini} a ${e.meio - 1} e a da direita de ${e.meio} a ${e.fim - 1}.`,
  chamaE: () => "Primeiro, mandamos ordenar a metade da esquerda.",
  chamaD: () => "A esquerda já ficou ordenada. Agora mandamos ordenar a metade da direita.",
  chamaI: () => "As duas metades já estão ordenadas. Falta juntá-las em uma só, mantendo a ordem. Isso se chama intercalar.",
  i_ini: (e) => `Começa a intercalação. \`i\` aponta para o primeiro da esquerda, \`j\` para o primeiro da direita e \`k\` para onde vamos escrever no vetor auxiliar.`,
  cmp: (e, s) => `Comparamos \`v[i]\` = ${s.v[e.i]} (esquerda) com \`v[j]\` = ${s.v[e.j]} (direita). O menor vai primeiro.`,
  esq: (e, s) => `O ${s.v[e.i]} da esquerda é menor ou igual. Copiamos o ${s.v[e.i]} para o auxiliar e andamos \`i\` uma casa.`,
  dir: (e, s) => `O ${s.v[e.j]} da direita é menor. Copiamos o ${s.v[e.j]} para o auxiliar e andamos \`j\` uma casa.`,
  sobraE: (e, s) => `A direita acabou. O que sobrou na esquerda já está em ordem, então copiamos o ${s.v[e.i]}.`,
  sobraD: (e, s) => `A esquerda acabou. O que sobrou na direita já está em ordem, então copiamos o ${s.v[e.j]}.`,
  volta: (e, s) => `Tudo foi para o auxiliar: ${lista(s.aux.slice(e.ini, e.fim))}. Agora copiamos de volta para \`v\`, nas posições ${e.ini} a ${e.fim - 1}.`,
  fim: (e, s) => `Pronto! As posições ${e.ini} a ${e.fim - 1} agora estão ordenadas: ${lista(s.v.slice(e.ini, e.fim))}. A função volta para quem a chamou.`,
  imprime: (e, s) => `\`mergeSort\` terminou e o vetor inteiro está ordenado: ${lista(s.v)}.`,
};

// ---- monta os quadros ----
const quadros = [];
const pilha = [];           // [{ini, fim}]
let nos = [];               // {ini, fim, prof}
let mescla = null;          // {ini, fim, meio} enquanto uma intercalação roda

const chave = (n) => n.ini + "-" + n.fim;
const FLAGS = { c: "c", p: "p" };

function item(valor, flag) { return flag ? [valor, FLAGS[flag]] : valor; }

function desenhar(e, s) {
  const porProf = new Map();
  for (const n of nos) {
    let itens = s.v.slice(n.ini, n.fim).map((x) => item(x));
    let rotulo;
    if (mescla && n.ini === mescla.ini && n.fim === mescla.fim) {
      itens = s.aux.slice(mescla.ini, e.k !== undefined ? e.k : mescla.ini).map((x) => item(x));
      rotulo = "auxiliar";
    } else if (mescla && n.ini === mescla.ini && n.fim === mescla.meio) {
      itens = s.v.slice(e.i, mescla.meio).map((x) => item(x));
    } else if (mescla && n.ini === mescla.meio && n.fim === mescla.fim) {
      itens = s.v.slice(e.j, mescla.fim).map((x) => item(x));
    }
    const g = { s: n.ini, n: n.fim - n.ini, i: itens };
    if (rotulo) g.l = rotulo;
    if (pilha.length && pilha[pilha.length - 1].ini === n.ini && pilha[pilha.length - 1].fim === n.fim) g.a = 1;
    if (!porProf.has(n.prof)) porProf.set(n.prof, []);
    porProf.get(n.prof).push(g);
  }
  const linhas = [...porProf.keys()].sort((a, b) => a - b).map((p) => porProf.get(p).sort((a, b) => a.s - b.s));
  // marcas nos elementos que estão sendo comparados / copiados
  if (mescla) {
    const achar = (ini, fim) => linhas.flat().find((g) => g.s === ini && g.n === fim - ini && !g.l);
    const esq = achar(mescla.ini, mescla.meio), dir = achar(mescla.meio, mescla.fim);
    if (e.tag === "cmp") { if (esq && esq.i.length) esq.i[0] = item(esq.i[0], "c"); if (dir && dir.i.length) dir.i[0] = item(dir.i[0], "c"); }
    if (e.tag === "esq" || e.tag === "sobraE") { if (esq && esq.i.length) esq.i[0] = item(esq.i[0], "p"); }
    if (e.tag === "dir" || e.tag === "sobraD") { if (dir && dir.i.length) dir.i[0] = item(dir.i[0], "p"); }
  }
  return linhas;
}

const NOMES_VARS = ["ini", "meio", "fim", "i", "j", "k"];
for (const ev of eventos) {
  const e = { tag: ev.tag, ...ev.vars };
  const s = { v: ev.v, aux: ev.aux };
  if (e.tag === "entra") { pilha.push({ ini: e.ini, fim: e.fim }); nos.push({ ini: e.ini, fim: e.fim, prof: pilha.length - 1 }); }
  if (e.tag === "i_ini") mescla = { ini: e.ini, fim: e.fim, meio: e.meio };
  if (e.tag === "fim") {
    // a intercalação acabou: as metades já foram juntadas, então saem da tela antes de desenhar
    mescla = null;
    nos = nos.filter((n) => !(n.ini >= e.ini && n.fim <= e.fim && (n.ini !== e.ini || n.fim !== e.fim)));
  }
  const quadro = {
    line: tagLinha[e.tag],
    caption: (CAPTIONS[e.tag] || (() => ""))(e, s),
    vars: Object.fromEntries(NOMES_VARS.filter((n) => e[n] !== undefined).map((n) => [n, e[n]])),
    stack: pilha.map((p) => `mergeSort(${p.ini}, ${p.fim})`).reverse().join(" ← "),
    rows: e.tag === "main" ? [[{ s: 0, n: 8, i: s.v.slice() }]] : desenhar(e, s),
  };
  quadros.push(quadro);
  // depois do quadro: atualiza a pilha e os nós
  if (e.tag === "base") pilha.pop();
  if (e.tag === "fim") pilha.pop();
}

// a pilha de chamadas é só um detalhe: guardamos apenas quando mudou
const bloco = {
  title: "Merge sort passo a passo",
  code: codigo,
  steps: quadros.map((q) => {
    const o = { line: q.line, caption: q.caption, vars: q.vars, rows: q.rows };
    if (q.stack) o.stack = q.stack;
    return o;
  }),
};
fs.mkdirSync(path.join(dir, "saida"), { recursive: true });
fs.writeFileSync(path.join(dir, "saida", "mergesort.json"), JSON.stringify(bloco));
console.log("quadros:", quadros.length, "| linhas de código:", codigo.split("\n").length, "| bytes:", JSON.stringify(bloco).length);
console.log("resultado impresso pelo programa:", impresso.trim());

// Conferência de sanidade: nenhum grupo tem mais itens que o espaço dele, e grupos da mesma linha não se sobrepõem.
quadros.forEach((q, qi) => {
  for (const row of q.rows) {
    const g = row.filter((x) => x.s !== undefined);
    for (const x of g) if (x.i.length > x.n) throw new Error(`quadro ${qi}: grupo com ${x.i.length} itens em espaço ${x.n}`);
    for (let a = 0; a < g.length; a++) for (let b = a + 1; b < g.length; b++) {
      if (g[a].s < g[b].s + g[b].n && g[b].s < g[a].s + g[a].n) throw new Error(`quadro ${qi}: grupos sobrepostos`);
    }
  }
});
console.log("conferência dos quadros: ok");
