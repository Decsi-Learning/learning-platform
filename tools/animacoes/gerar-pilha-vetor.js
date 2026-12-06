// Gera o bloco "codigo" da pilha por vetor (empilha/desempilha, overflow). Uso: node gerar-pilha-vetor.js
const { executarEConferir, lerEventos, conferirQuadros, gravarBloco } = require("./lib.js");
const { it } = require("./texto.js");

const { codigo, tagLinha, bruto, impresso } = executarEConferir("pilha-vetor.c", __dirname);
if (impresso.replace(/\r/g, "").trim() !== "saiu 30\npilha cheia") throw new Error("resultado inesperado: " + impresso);
const MAX = Number(codigo.match(/#define MAX (\d+)/)[1]);
const eventos = lerEventos(bruto, tagLinha);

const cor = (n) => (n / 10) % 12;                       // cor do bonequinho depende do valor
const memoria = Array(MAX).fill(null);                  // o que já foi escrito em cada posição (some só se for sobrescrito)
let topo = -1, chamada = "main", ultimoX = null;
const quadros = [];
for (const ev of eventos) {
  const t = ev.tag, v = ev.vars;
  if (v["p->topo"] !== undefined) topo = v["p->topo"];
  if (t === "fimPush") { for (let i = 0; i <= topo; i++) memoria[i] = v["d" + i]; }
  let marca = {};
  let caption = "";
  const x = v.x;
  if (t === "inicia") { chamada = "inicia ← main"; caption = "A pilha acaba de ser criada. Ainda não existe nenhum elemento, e nenhuma posição do vetor está em uso."; }
  if (t === "testaCheia") { chamada = "empilha ← main"; caption = `Queremos empilhar ${x}. Antes de escrever, o programa confere se ainda há espaço: o topo está em ${topo} e a última posição do vetor é ${MAX - 1}.`; }
  if (t === "coloca") { caption = `Há espaço. O topo sobe de ${topo} para ${topo + 1} e o valor ${x} é gravado nessa posição. Só mexemos na ponta de cima.`; marca[topo + 1] = "p"; }
  if (t === "fimPush") { caption = `${x} está no topo. A pilha agora tem ${topo + 1} elemento${topo ? "s" : ""}.`; marca[topo] = "p"; }
  if (t === "cheia") { caption = `O topo já está em ${MAX - 1}: o vetor inteiro está ocupado. O ${x} não cabe. Esse é o overflow (estouro) da pilha, e a função devolve 0 para avisar quem chamou.`; marca[topo] = "c"; }
  if (t === "testaVazia") { chamada = "desempilha ← main"; caption = `Queremos desempilhar. Antes, o programa confere se há algo para tirar: o topo está em ${topo} (valor -1 significaria pilha vazia).`; }
  if (t === "tira") { caption = `Há elemento. Lemos o valor do topo (${memoria[topo]}), guardamos em x e só então o topo desce para ${topo - 1}. Quem estava por baixo vira o novo topo.`; marca[topo] = "p"; }
  if (t === "fimPop") { caption = `O ${x} saiu, e o topo agora é ${topo}. O número continua escrito no vetor (em cinza), mas está fora da pilha: ele será sobrescrito no próximo empilha.`; }
  ultimoX = x !== undefined ? x : ultimoX;
  const celulas = Array.from({ length: MAX }, (_, i) => {
    if (i <= topo) return it(String(memoria[i]), marca[i] || "", cor(memoria[i]));
    if (memoria[i] !== null) return it(String(memoria[i]), "g", 0);
    return it("·", "g", 0);
  });
  const rows = [[{ s: 0, n: MAX, i: celulas, l: "dados[0] a dados[" + (MAX - 1) + "]" + (topo >= 0 ? `  (topo = ${topo})` : "  (pilha vazia)") }]];
  const vars = { topo };
  if (t === "fimPop") vars.x = x;
  quadros.push({ line: tagLinha[t], caption, vars, rows, stack: chamada });
}
conferirQuadros(quadros);
gravarBloco(__dirname, "pilha-vetor", { title: "Empilhando e desempilhando em um vetor", code: codigo, steps: quadros });
