// Gera o bloco "codigo" da busca em largura (BFS) numa árvore usando fila. Uso: node gerar-fila-largura.js
const { executarEConferir, lerEventos, conferirQuadros, gravarBloco } = require("./lib.js");
const { it } = require("./texto.js");

const { codigo, tagLinha, bruto, impresso } = executarEConferir("fila-largura.c", __dirname);
if (impresso.replace(/\r/g, "").trim() !== "1\n2\n3\n4\n5\n6") throw new Error("resultado inesperado: " + impresso);
const eventos = lerEventos(bruto, tagLinha);
const cor = (n) => n % 12;
const fila = [];                // tudo o que já entrou, em ordem
const visitados = [];
let ini = 0, fim = 0;
const quadros = [];
for (const ev of eventos) {
  const t = ev.tag, v = ev.vars;
  if (v.ini !== undefined) ini = v.ini;
  if (v.fim !== undefined) fim = v.fim;
  let caption = "";
  const marca = {};
  if (t === "entra") { fila.push(v.v); caption = `Começamos pela raiz: o nó ${v.v} entra na fila. A fila ocupa as posições de ini = ${ini} até fim - 1 = ${fim - 1}.`; marca[fila.length - 1] = "p"; }
  if (t === "sai") { caption = `Desenfileira o primeiro da fila: o nó ${v.v}. Ele era o que estava esperando há mais tempo. Agora ini = ${ini}.`; marca[ini - 1] = "p"; }
  if (t === "visita") { visitados.push(v.v); caption = `Visitamos o nó ${v.v}: imprimimos o valor.`; marca[ini - 1] = "c"; }
  if (t === "entraE") { fila.push(v.f); caption = `O nó ${v.v} tem filho à esquerda: o nó ${v.f} entra no fim da fila (fim = ${fim}).`; marca[fila.length - 1] = "p"; }
  if (t === "entraD") { fila.push(v.f); caption = `O nó ${v.v} tem filho à direita: o nó ${v.f} entra no fim da fila (fim = ${fim}).`; marca[fila.length - 1] = "p"; }
  if (t === "fimVolta") caption = ini < fim ? `Terminamos o nó ${v.v}. A fila ainda tem ${fim - ini} nó${fim - ini === 1 ? "" : "s"} esperando, então o laço continua.` : `Terminamos o nó ${v.v} e a fila ficou vazia (ini = fim): não há mais nós a visitar.`;
  const celulas = Array.from({ length: 8 }, (_, i) => {
    if (i < fila.length) return i < ini && marca[i] === undefined ? it(String(fila[i]), "g", 0) : it(String(fila[i]), marca[i] || "", cor(fila[i]));
    return it("·", "g", 0);
  });
  const rows = [
    [{ s: 0, n: 8, i: celulas, l: `fila[0] a fila[7]  (ini = ${ini}, fim = ${fim})` }],
    [{ i: visitados.length ? visitados.map((x) => it(String(x), "", cor(x))) : [it("·", "g", 0)], l: "ordem de visita (saída)" }],
  ];
  quadros.push({ line: tagLinha[t], caption, vars: { ini, fim }, rows, stack: "largura ← main" });
}
conferirQuadros(quadros);
gravarBloco(__dirname, "fila-largura", { title: "Busca em largura: a fila decide a ordem de visita", code: codigo, steps: quadros });
