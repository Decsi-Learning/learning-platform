// Gera o bloco "codigo" do buffering duplo. Uso: node gerar-buffering-duplo.js
const { executarEConferir, lerEventos, conferirQuadros, gravarBloco } = require("./lib.js");
const { it } = require("./texto.js");

const { codigo, tagLinha, bruto, impresso } = executarEConferir("buffering-duplo.c", __dirname);
if (impresso.replace(/\r/g, "").trim() !== "com buffering duplo: 11, sem: 15\nno fim: buffer A tem o bloco 4, buffer B tem o bloco 3") throw new Error("resultado inesperado: " + impresso);
const BLOCOS = Number(codigo.match(/#define BLOCOS (\d+)/)[1]);
const TL = Number(codigo.match(/#define T_LEITURA (\d+)/)[1]);
const TC = Number(codigo.match(/#define T_CPU (\d+)/)[1]);
const eventos = lerEventos(bruto, tagLinha);
const NOME = ["A", "B"];

const quadros = [];
for (const ev of eventos) {
  const t = ev.tag, v = ev.vars;
  const buf = [v.ba, v.bb];
  const i = v.i;
  const processa = ["ciclo", "enche", "passo"].includes(t) ? i % 2 : -1;
  const enche = ["enche"].includes(t) ? v.outro : -1;
  const discoFlags = Array.from({ length: BLOCOS }, (_, b) => (processa >= 0 && b === i ? "c" : (t === "enche" || (t === "passo" && i + 1 < BLOCOS)) && b === i + 1 ? "p" : ""));
  const disco = discoFlags.map((f, b) => it(String(b), f, b + 2));
  const gBuf = (k) => {
    let item;
    if (t === "enche" && k === enche) item = it(String(i + 1), "p", i + 3);
    else if (buf[k] >= 0) item = it(String(buf[k]), k === processa ? "c" : "", buf[k] + 2);
    else item = it("·", "g", 0);
    // posições e rótulos fixos: os buffers não mudam de lugar entre um passo e outro
    return { s: k === 0 ? 0 : 3, n: 2, i: [item], l: `buffer ${NOME[k]}` };
  };
  let caption = "";
  if (t === "primeiro") caption = `Vamos ler ${BLOCOS} blocos. Cada bloco leva ${TL} unidades de tempo para o disco entregar e ${TC} unidade para a CPU processar. No buffering duplo há dois buffers, A e B. Cada bichinho é um bloco.`;
  if (t === "pronto") caption = `O bloco 0 foi lido para o buffer A. Nesse começo ninguém tem o que processar, então o tempo gasto até aqui é ${v.tempo}.`;
  if (t === "ciclo") caption = `A CPU vai processar o bloco ${i}, que está no buffer ${NOME[i % 2]}.`;
  if (t === "enche") caption = `Ao mesmo tempo, o disco começa a encher o outro buffer (${NOME[v.outro]}) com o bloco ${i + 1}. A CPU e o disco trabalham em paralelo.`;
  if (t === "passo") caption = i + 1 < BLOCOS
    ? `A CPU precisa de ${TC} unidade e o disco precisa de ${TL}. Como trabalham juntos, o passo dura o maior dos dois: ${v.passo}. O tempo vai de ${v.tempo} para ${v.tempo + v.passo}.`
    : `Último bloco: não há mais nada para ler, só a CPU trabalha. Gasta ${v.passo} unidade. O tempo vai de ${v.tempo} para ${v.tempo + v.passo}.`;
  if (t === "fim") caption = `Pronto: com buffering duplo, o tempo total foi ${v.tempo}. Sem ele, a CPU esperaria cada leitura terminar, e o total seria ${BLOCOS} × (${TL} + ${TC}) = ${BLOCOS * (TL + TC)}.`;
  const rows = [
    [{ s: 0, n: BLOCOS, i: disco, l: "blocos no disco" }],
    [gBuf(0), gBuf(1)],
    [{ s: 0, n: BLOCOS, i: [it(String(v.tempo ?? 0), "", 5)], l: "tempo gasto" }],
  ];
  const vars = {};
  if (["ciclo", "enche", "passo"].includes(t)) vars["CPU processa"] = `bloco ${i} (buffer ${NOME[i % 2]})`;
  if (t === "enche" || (t === "passo" && i + 1 < BLOCOS)) vars["disco enche"] = `bloco ${i + 1} (buffer ${NOME[1 - (i % 2)]})`;
  if (i !== undefined) vars.i = i;
  if (v.passo !== undefined) vars.passo = v.passo;
  if (v.tempo !== undefined) vars.tempo = v.tempo;
  quadros.push({ line: tagLinha[t], caption, vars, rows, stack: "main" });
}
conferirQuadros(quadros);
gravarBloco(__dirname, "buffering-duplo", { title: "Buffering duplo passo a passo", code: codigo, steps: quadros });
