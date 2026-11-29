// Gera o bloco "codigo" da conferência de parênteses com pilha. Uso: node gerar-pilha-parenteses.js
const { executarEConferir, lerEventos, conferirQuadros, gravarBloco } = require("./lib.js");
const { it } = require("./texto.js");

const { codigo, tagLinha, bruto, impresso } = executarEConferir("pilha-parenteses.c", __dirname);
if (impresso.replace(/\r/g, "").trim() !== "1\n0\n0\n0\n0") throw new Error("resultado inesperado: " + impresso);
const exprs = [...codigo.matchAll(/balanceada\("([^"]+)"\)/g)].map((m) => m[1]);
const eventos = lerEventos(bruto, tagLinha);
const ch = (n) => String.fromCharCode(n);
const cor = (c) => ({ "(": 2, ")": 2, "[": 5, "]": 5, "{": 9, "}": 9 }[c] ?? 11);

const MAXP = Number((codigo.match(/#define MAX (\d+)/) || [])[1]);
let run = -1, pilha = [], quadros = [];
for (const ev of eventos) {
  const t = ev.tag, v = ev.vars;
  if (t === "le" && v.i === 0) { run++; pilha = []; }
  const E = exprs[run];
  const c = v.c !== undefined ? ch(v.c) : "";
  const a = v.a !== undefined ? ch(v.a) : "";
  const marca = {};
  let caption = "";
  if (t === "le") {
    caption = v.i === 0 ? `Expressão ${run + 1}: ${E}. Vamos ler um caractere por vez, da esquerda para a direita. ` : "";
    caption += `Posição ${v.i}: '${c}'. ${"([{)]}".includes(c) ? "É um símbolo de abrir ou fechar, então a pilha entra em ação." : "Não é parêntese, colchete nem chave: ignoramos e seguimos."}`;
    marca[v.i] = "c";
  }
  if (t === "abre") { caption = `'${c}' abre um trecho que ainda não terminou. Empilhamos: ele vai esperar pelo seu fechamento.`; marca[v.i] = "c"; }
  if (t === "fecha") { caption = `'${c}' fecha um trecho. O último que abriu estava no topo da pilha: era '${a}'. Desempilhamos e comparamos se formam um par.`; marca[v.i] = "c"; }
  if (t === "erra") { caption = `'${a}' e '${c}' não formam um par. Os símbolos se cruzam, então a expressão não é bem aninhada. A função devolve 0.`; marca[v.i] = "c"; }
  if (t === "semAbertura") { caption = `'${c}' fecha algo, mas a pilha está vazia: não há nenhum símbolo aberto esperando. Devolve 0.`; marca[v.i] = "c"; }
  if (t === "cheia") { caption = `'${c}' abre um trecho, mas a pilha já tem ${MAXP} símbolos e está cheia (topo = ${v.topo}). Escrever mais um passaria do fim do vetor, então a função devolve 0.`; marca[v.i] = "c"; }
  if (t === "fim") caption = pilha.length === 0 ? `Acabou a expressão e a pilha está vazia: tudo o que foi aberto foi fechado na ordem certa. Devolve 1.` : `Acabou a expressão, mas ainda há símbolos abertos na pilha. Devolve 0.`;
  if (t === "fecha") pilha.pop();
  const exprItens = [...E].map((x, i) => it(x, marca[i] || "", cor(x)));
  const pilhaItens = pilha.length ? pilha.map((x, i) => it(x, "", cor(x))) : [it("·", "g", 0)];
  const rows = [[{ s: 0, n: E.length, i: exprItens, l: "expressão" }]];
  rows.push([{ i: pilhaItens, l: pilha.length ? "pilha (base → topo)" : "pilha vazia" }]);
  if (t === "fecha" || t === "erra") rows.push([{ i: [it(a, "p", cor(a)), it(c, "c", cor(c))], l: "tirou do topo / lido agora" }]);
  const vars = {};
  if (v.topo !== undefined) vars.topo = v.topo;
  quadros.push({ line: tagLinha[t], caption, vars, rows, stack: "balanceada ← main" });
  // atualiza o espelho depois do quadro, para o quadro seguinte
  if (t === "abre") pilha.push(c);
}
conferirQuadros(quadros);
gravarBloco(__dirname, "pilha-parenteses", { title: "Conferindo parênteses com uma pilha", code: codigo, steps: quadros });
