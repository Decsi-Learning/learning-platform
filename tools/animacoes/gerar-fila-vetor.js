// Gera o bloco "codigo" da fila circular por vetor. Uso: node gerar-fila-vetor.js
const { executarEConferir, lerEventos, conferirQuadros, gravarBloco } = require("./lib.js");
const { it } = require("./texto.js");

const { codigo, tagLinha, bruto, impresso } = executarEConferir("fila-vetor.c", __dirname);
if (impresso.replace(/\r/g, "").trim() !== "saiu 10\nfila cheia") throw new Error("resultado inesperado: " + impresso);
const MAX = Number(codigo.match(/#define MAX (\d+)/)[1]);
const eventos = lerEventos(bruto, tagLinha);
const cor = (n) => (n / 10) % 12;
const memoria = Array(MAX).fill(null);
let inicio = 0, n = 0, chamada = "main";
const quadros = [];
for (const ev of eventos) {
  const t = ev.tag, v = ev.vars;
  if (v["f->inicio"] !== undefined) inicio = v["f->inicio"];
  if (v["f->n"] !== undefined) n = v["f->n"];
  const x = v.x;
  const vivos = Array.from({ length: n }, (_, k) => (inicio + k) % MAX);
  let marca = {};
  let caption = "";
  if (t === "inicia") { chamada = "inicia ← main"; caption = "A fila acaba de ser criada: inicio = 0 e n = 0. Nenhum elemento, e nenhuma posição do vetor está em uso."; }
  if (t === "testaCheia") { chamada = "enfileira ← main"; caption = `Queremos enfileirar ${x}. Antes, o programa confere se ainda há espaço: a fila tem n = ${n} elemento${n === 1 ? "" : "s"} e a capacidade é ${MAX}.`; }
  if (t === "coloca") { const pos = v.pos; caption = `Há espaço. O novo elemento vai para a posição (inicio + n) % ${MAX} = (${inicio} + ${n}) % ${MAX} = ${pos}, logo depois do último. ${pos < inicio + n - 0 && inicio + n >= MAX ? "A conta deu a volta: o fim da fila passou do último índice e voltou ao começo do vetor." : ""}`.trim(); marca[pos] = "p"; }
  if (t === "fimEnq") { memoria[(inicio + n - 1) % MAX] = x; caption = `${x} entrou no fim da fila. A fila agora tem ${n} elemento${n === 1 ? "" : "s"}; a frente continua na posição ${inicio}.`; marca[(inicio + n - 1) % MAX] = "p"; }
  if (t === "cheia") { caption = `n já é ${MAX}: o vetor inteiro está ocupado. O ${x} não cabe. Esse é o overflow (estouro) da fila, e a função devolve 0 para avisar quem chamou.`; marca[(inicio + n - 1) % MAX] = "c"; }
  if (t === "testaVazia") { chamada = "desenfileira ← main"; caption = `Queremos desenfileirar. Antes, o programa confere se há algo para tirar: n = ${n} (n = 0 significaria fila vazia).`; }
  if (t === "tira") { caption = `Há elemento. Lemos o valor da frente (posição ${inicio}, valor ${memoria[inicio]}) e guardamos em x. Depois a frente avança para a posição seguinte.`; marca[inicio] = "p"; }
  if (t === "fimDeq") { caption = `O ${x} saiu pela frente. Agora inicio = ${inicio} e n = ${n}. O número continua escrito no vetor (em cinza), mas está fora da fila: será sobrescrito quando o fim chegar nessa posição.`; }
  const celulas = Array.from({ length: MAX }, (_, i) => {
    if (vivos.includes(i)) return it(String(memoria[i]), marca[i] || "", cor(memoria[i]));
    if (t === "coloca" && i === v.pos) return it(String(x), "p", cor(x));
    if (memoria[i] !== null) return it(String(memoria[i]), "g", 0);
    return it("·", "g", 0);
  });
  const ordem = vivos.map((i) => it(String(memoria[i]), "", cor(memoria[i])));
  const rows = [
    [{ s: 0, n: MAX, i: celulas, l: `dados[0] a dados[${MAX - 1}]  (inicio = ${inicio}, n = ${n})` }],
    [{ i: ordem.length ? ordem : [it("·", "g", 0)], l: ordem.length ? "fila (frente → fim)" : "fila vazia" }],
  ];
  const vars = { inicio, n };
  if (t === "fimDeq") vars.x = x;
  quadros.push({ line: tagLinha[t], caption, vars, rows, stack: chamada });
}
conferirQuadros(quadros);
gravarBloco(__dirname, "fila-vetor", { title: "Enfileirando e desenfileirando em um vetor circular", code: codigo, steps: quadros });
