// Gera o bloco "codigo" do buffer e da blocagem. Uso: node gerar-buffer.js
const { executarEConferir, lerEventos, conferirQuadros, gravarBloco } = require("./lib.js");
const { it } = require("./texto.js");

const { codigo, tagLinha, bruto, impresso } = executarEConferir("buffer.c", __dirname);
if (impresso.replace(/\r/g, "").trim() !== "10 registros lidos com 3 acessos ao disco") throw new Error("resultado inesperado: " + impresso);
const BFR = Number(codigo.match(/#define BFR (\d+)/)[1]);
const N = Number(codigo.match(/i <= (\d+); i\+\+/)[1]);
const eventos = lerEventos(bruto, tagLinha);
const todos = Array.from({ length: N }, (_, i) => i + 1);
const blocos = [];
for (let i = 0; i < N; i += BFR) blocos.push(todos.slice(i, i + BFR));

const quadros = [];
let ultimo = null;
for (const ev of eventos) {
  const t = ev.tag, v = ev.vars, buf = ev.arr.buf || [];
  const pos = v["b->pos"], qtd = v["b->qtd"], acessos = v.acessos;
  const blocoAtual = acessos ? acessos - 1 : -1;
  const entregaIdx = t === "entrega" ? blocoAtual * BFR + pos : -1;
  const grupos = blocos.map((b, bi) => ({
    s: bi * BFR, n: b.length, l: `bloco ${bi}`,
    i: b.map((x, k) => it(x, bi * BFR + k === entregaIdx ? "p" : "", x % 12)),
    ...(t === "disco" && bi === blocoAtual ? { a: 1 } : {}),
  }));
  const bufItens = Array.from({ length: BFR }, (_, k) => (k < buf.length ? it(buf[k], (t === "entrega" || t === "pede") && k === pos && pos < qtd ? "c" : "", buf[k] % 12) : it("·", "g", 0)));
  if (t === "entrega") ultimo = buf[pos];
  let caption = "";
  if (t === "criado") caption = `O arquivo tem ${N} registros (os números de 1 a ${N}). O disco entrega blocos de ${BFR} registros, porque o fator de blocagem é ${BFR}. O buffer é uma caixa na memória que guarda um bloco inteiro.`;
  if (t === "pede") caption = pos < qtd ? `O programa pede o próximo registro. O buffer ainda tem o registro da posição ${pos}, então não precisamos ir ao disco.`
    : qtd === 0 ? "O programa pede o primeiro registro, mas o buffer está vazio. Precisamos ir ao disco." : `O programa pede um registro, mas já usamos os ${qtd} registros do buffer. Precisamos buscar o próximo bloco no disco.`;
  if (t === "disco") caption = `Acesso ao disco número ${acessos}: o bloco inteiro (${v["b->qtd"]} registros) foi copiado para o buffer. Foi uma ida ao disco para vários registros.`;
  if (t === "entrega") caption = `Entregamos o registro ${buf[pos]} ao programa e avançamos a posição do buffer.`;
  if (t === "acabou") caption = "O arquivo acabou: o fread não trouxe nenhum registro. A função devolve 0 e o laço termina.";
  if (t === "fim") caption = `Pronto: ${v.lidos} registros lidos com só ${v.acessos} acessos ao disco. Sem buffer, teríamos feito ${v.lidos} acessos, um para cada registro.`;
  const rows = [grupos, [{ s: 0, n: BFR, i: bufItens, l: "buffer (na memória)" }]];
  if (ultimo !== null) rows.push([{ i: [it(ultimo, t === "entrega" ? "p" : "", ultimo % 12)], l: "último registro entregue" }]);
  const vars = {};
  if (pos !== undefined) { vars.pos = pos; vars.qtd = qtd; }
  if (acessos !== undefined) vars["acessos ao disco"] = acessos;
  quadros.push({ line: tagLinha[t], caption, vars, rows, stack: ["criado", "fim"].includes(t) ? "main" : "lerRegistro ← main" });
}
conferirQuadros(quadros);
gravarBloco(__dirname, "buffer", { title: "Buffer e blocagem passo a passo", code: codigo, steps: quadros });
