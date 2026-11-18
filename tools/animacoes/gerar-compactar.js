// Gera o bloco "codigo" da compactação por cópia. Uso: node gerar-compactar.js
const { executarEConferir, lerEventos, conferirQuadros, gravarBloco } = require("./lib.js");
const { it } = require("./texto.js");

const { codigo, tagLinha, bruto, impresso } = executarEConferir("compactar.c", __dirname);
const esperado = "topo = -1, quantidade = 5\nRRN 0: A\nRRN 1: C\nRRN 2: D\nRRN 3: G\nRRN 4: H";
if (impresso.replace(/\r/g, "").trim() !== esperado) throw new Error("resultado inesperado: " + impresso);
const antigo = [["A", 0], ["*", -1], ["C", 0], ["D", 0], ["*", 1], ["*", 4], ["G", 0], ["H", 0]];
if (!codigo.includes('{{"A", 0}, {"*", -1}, {"C", 0}, {"D", 0}, {"*", 1}, {"*", 4}, {"G", 0}, {"H", 0}}')) throw new Error("registros do main mudaram");
const eventos = lerEventos(bruto, tagLinha);
const N = antigo.length;

const cor = (c) => c.charCodeAt(0) % 12;
const item = (r, flag) => (r[0] === "*" ? it(`*→${r[1]}`, flag, 0) : it(r[0], flag, cor(r[0])));
const quadros = [];
let rrnAtual = -1;
for (const ev of eventos) {
  const t = ev.tag, v = ev.vars, novoArr = ev.arr.novo || [];
  if (v.rrn !== undefined) rrnAtual = v.rrn;
  const gAntigo = antigo.map((r, i) => item(r, i === rrnAtual && ["olha", "pula", "copia"].includes(t) ? (t === "copia" ? "p" : "c") : ""));
  const novo = Array.from({ length: N }, (_, i) => {
    if (i < novoArr.length) { const ch = String.fromCharCode(novoArr[i]); return it(ch, t === "fecha" || t === "fim" ? "p" : "", cor(ch)); }
    return it("·", t === "copia" && i === v.novoRRN ? "c" : "g", 0);
  });
  let caption = "";
  if (t === "comeca") caption = `Vamos copiar o arquivo antigo (${v["cab.quantidade"]} registros, 3 deles removidos) para um arquivo novo, pulando os removidos. O cabeçalho do arquivo novo é provisório: topo = -1 e quantidade = 0.`;
  if (t === "olha") caption = v.removido ? `Lemos o registro de RRN ${v.rrn}. Ele começa com * : está removido.` : `Lemos o registro de RRN ${v.rrn}: ${String.fromCharCode(v.nome)}. Não está removido.`;
  if (t === "pula") caption = `Registro removido: o continue pula a cópia. O arquivo novo continua com ${v.novoRRN} ${v.novoRRN === 1 ? "registro" : "registros"}.`;
  if (t === "copia") caption = `Copiamos o ${String.fromCharCode(v.nome)} para o arquivo novo. O RRN antigo ${v.rrn} vira o RRN novo ${v.novoRRN}.`;
  if (t === "fecha") caption = `Acabou o arquivo antigo. O arquivo novo tem ${v.novaQtd} registros. Agora voltamos ao começo e gravamos o cabeçalho certo: topo = -1 e quantidade = ${v.novaQtd}.`;
  if (t === "fim") caption = "Resultado: os RRNs mudaram. A continua 0, C passou de 2 para 1, D de 3 para 2, G de 6 para 3 e H de 7 para 4. Quem guardava os RRNs antigos precisa ser atualizado.";
  const vars = {};
  if (v.rrn !== undefined) vars["RRN antigo"] = v.rrn;
  if (t === "copia" || t === "pula") vars["RRN novo"] = v.novoRRN;
  quadros.push({ line: tagLinha[t], caption, vars, rows: [[{ s: 0, n: N, i: gAntigo, l: "arquivo antigo (com removidos)" }], [{ s: 0, n: N, i: novo, l: "arquivo novo (compactado)" }]], stack: t === "fim" ? "main" : "compactar ← main" });
}
conferirQuadros(quadros);
gravarBloco(__dirname, "compactar", { title: "Compactação passo a passo", code: codigo, steps: quadros });
