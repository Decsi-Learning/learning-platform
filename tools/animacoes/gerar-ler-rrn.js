// Gera o bloco "codigo" de lerPorRRN (fseek). Uso: node gerar-ler-rrn.js
const { executarEConferir, lerEventos, conferirQuadros, gravarBloco } = require("./lib.js");
const { it } = require("./texto.js");

const { codigo, tagLinha, bruto, impresso } = executarEConferir("ler-rrn.c", __dirname);
const saidaEsperada = "RRN 3: Davi\nRRN 0: Ana\nRRN 7: nao existe";
if (impresso.replace(/\r/g, "").trim() !== saidaEsperada) throw new Error("resultado inesperado: " + impresso);
const nomes = [...codigo.match(/\{("[^}]+)\};/)[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
const TAM = 68;
const eventos = lerEventos(bruto, tagLinha);

const cor = (letra) => letra.charCodeAt(0) % 12;
const quadros = [];
for (const ev of eventos) {
  const t = ev.tag, v = ev.vars;
  const rrn = v.rrn;
  const dentro = rrn !== undefined && rrn < nomes.length;
  const marca = (i, f) => (dentro && i === rrn && ["pula", "le", "calcula"].includes(t) ? f : "");
  const arquivo = nomes.map((nm, i) => it(nm[0], i === rrn && ["pula", "le"].includes(t) ? "c" : "", cor(nm[0])));
  const offsets = nomes.map((nm, i) => it(String(i * TAM), i === rrn && ["pula", "le"].includes(t) ? "c" : "", cor(nm[0])));
  let lido = [];
  let caption = "";
  if (t === "criado") caption = `O programa criou o arquivo func.dat com ${nomes.length} registros: ${nomes.join(", ")}. Cada bichinho é um registro inteiro, de ${TAM} bytes. Os RRNs vão de 0 a ${nomes.length - 1}.`;
  if (t === "pede") caption = `Primeiro pedido: ler o registro de RRN ${rrn}.`.replace("Primeiro", ["Primeiro", "Segundo", "Terceiro"][[3, 0, 7].indexOf(rrn)]);
  if (t === "calcula") caption = `Para saber onde o registro começa, multiplicamos o RRN pelo tamanho do registro: ${rrn} × ${v.tam}.`;
  if (t === "pula") caption = dentro
    ? `posicao = ${rrn} × ${TAM} = ${v.posicao}. O fseek leva a leitura direto ao byte ${v.posicao}, sem passar pelos registros anteriores.`
    : `posicao = ${rrn} × ${TAM} = ${v.posicao}. Mas o arquivo só tem ${nomes.length} × ${TAM} = ${nomes.length * TAM} bytes. O fseek aceita, só que não há nada nesse lugar.`;
  if (t === "le") caption = dentro ? `O fread lê ${TAM} bytes a partir daí. Esses bytes são o registro inteiro.` : `O fread tenta ler ${TAM} bytes a partir do byte ${v.posicao}.`;
  if (t === "resultado") {
    if (v.ok) { lido = [it(nomes[rrn][0], "p", cor(nomes[rrn][0]))]; caption = `Leu o registro de ${nomes[rrn]}. A função devolve 1 (deu certo).`; }
    else caption = "O arquivo acabou antes de completar 68 bytes, então o fread não leu nada. A função devolve 0 (não deu certo).";
  }
  if (t === "mostra") { lido = [it(nomes[rrn][0], "p", cor(nomes[rrn][0]))]; caption = `Deu certo, então o programa imprime o nome: ${nomes[rrn]}.`; }
  if (t === "naoTem") caption = `A função devolveu 0, então o programa avisa que o RRN ${rrn} não existe.`;
  const rows = [
    [{ s: 0, n: nomes.length, i: arquivo, l: `arquivo func.dat (registros de ${TAM} bytes)` }],
    [{ s: 0, n: nomes.length, i: offsets, l: "byte onde cada registro começa" }],
    [{ i: lido, l: "registro lido (variável lido)" }],
  ];
  const vars = {};
  if (rrn !== undefined) vars.rrn = rrn;
  if (v.posicao !== undefined) vars.posicao = v.posicao;
  quadros.push({ line: tagLinha[t], caption, vars, rows, stack: ["criado", "pede", "mostra", "naoTem"].includes(t) ? "main" : "lerPorRRN ← main" });
}
conferirQuadros(quadros);
gravarBloco(__dirname, "ler-rrn", { title: "Lendo um registro pelo RRN passo a passo", code: codigo, steps: quadros });
