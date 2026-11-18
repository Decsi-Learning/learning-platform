// Gera o bloco "codigo" da busca sequencial x acesso direto. Uso: node gerar-acesso.js
const { executarEConferir, lerEventos, conferirQuadros, gravarBloco } = require("./lib.js");
const { it } = require("./texto.js");

const { codigo, tagLinha, bruto, impresso } = executarEConferir("acesso.c", __dirname);
if (impresso.replace(/\r/g, "").trim() !== "sequencial: 3 acessos\ndireto: 1 acesso (chave 127)") throw new Error("resultado inesperado: " + impresso);
const eventos = lerEventos(bruto, tagLinha);
const NB = 4;

const quadros = [];
let modo = "seq";
for (const ev of eventos) {
  const t = ev.tag, v = ev.vars;
  if (t === "buscaDir") modo = "dir";
  const alvo = t === "leuBloco" || t === "achouSeq" ? v.acessos - 1 : t === "calcula" || t === "leuDireto" ? v.bloco : -1;
  const flag = (i) => (i === alvo ? (t === "achouSeq" || t === "leuDireto" ? "p" : "c") : "");
  const blocos = Array.from({ length: NB }, (_, i) => it(String(i), flag(i), i + 2));
  let caption = "";
  if (t === "criado") caption = "O arquivo tem 40 registros, com chaves de 100 a 139. O disco entrega blocos de 10 registros, então são 4 blocos (0 a 3). Queremos o registro da chave 127. Cada bichinho é um bloco.";
  if (t === "buscaSeq") caption = `Busca sequencial: começamos no primeiro bloco e vamos lendo um bloco de cada vez, até achar a chave ${v.chave}.`;
  if (t === "leuBloco") {
    const tem = v.chave >= v.primeira && v.chave <= v.ultima;
    caption = `Acesso ${v.acessos} ao disco: lemos o bloco ${v.acessos - 1}, que vai da chave ${v.primeira} até a ${v.ultima}. A chave ${v.chave} ${tem ? "está neste bloco. Vamos procurar dentro dele." : "não está aqui. Passamos para o próximo bloco."}`;
  }
  if (t === "achouSeq") caption = `Achamos! A chave 127 é o registro ${v.i} do bloco ${v.acessos - 1}. A busca sequencial precisou de ${v.acessos} acessos ao disco.`;
  if (t === "buscaDir") caption = `Acesso direto: já sabemos a posição (RRN) do registro: ${v.rrn}. Falta descobrir em que bloco ele está.`;
  if (t === "calcula") caption = `bloco = ${v.rrn} / 10 = ${v.bloco} e posição dentro do bloco = ${v.rrn} mod 10 = ${v.dentro}. Com essa conta, o fseek vai direto ao bloco ${v.bloco}.`;
  if (t === "leuDireto") caption = `Lemos só o bloco ${v.bloco}: 1 acesso. O registro ${v.chave - 100} tem a chave ${v.chave}. A busca sequencial gastou 3 acessos, e o acesso direto, só 1. Em um arquivo maior, a diferença seria muito maior.`;
  const procurado = modo === "seq" ? [it("127", "", 7)] : [it("27", "", 5)];
  const rows = [
    [{ s: 0, n: NB, i: blocos, l: "blocos do arquivo (10 registros cada)" }],
    [{ i: procurado, l: modo === "seq" ? "chave procurada" : "RRN procurado" }],
  ];
  const vars = {};
  if (v.acessos !== undefined) vars["acessos ao disco"] = v.acessos;
  quadros.push({ line: tagLinha[t], caption, vars, rows, stack: ["criado", "buscaSeq", "buscaDir"].includes(t) ? "main" : (modo === "seq" ? "sequencial ← main" : "direto ← main") });
}
conferirQuadros(quadros);
gravarBloco(__dirname, "acesso", { title: "Busca sequencial e acesso direto passo a passo", code: codigo, steps: quadros });
