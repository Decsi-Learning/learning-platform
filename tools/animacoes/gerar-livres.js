// Gera o bloco "codigo" da pilha de registros livres. Uso: node gerar-livres.js
const { executarEConferir, lerEventos, conferirQuadros, gravarBloco } = require("./lib.js");
const { it } = require("./texto.js");

const { codigo, tagLinha, bruto, impresso } = executarEConferir("livres.c", __dirname);
const esperado = "topo = -1\nRRN 0: A\nRRN 1: B\nRRN 2: H\nRRN 3: D\nRRN 4: G\nRRN 5: F\nRRN 6: I";
if (impresso.replace(/\r/g, "").trim() !== esperado) throw new Error("resultado inesperado: " + impresso);
const eventos = lerEventos(bruto, tagLinha);
const COLS = 7;

const cor = (c) => c.charCodeAt(0) % 12;
const quadros = [];
for (const ev of eventos) {
  const t = ev.tag, v = ev.vars;
  const nomes = ev.arr.nomes || [], prox = ev.arr.proximos || [];
  const letra = v.c !== undefined ? String.fromCharCode(v.c) : "";
  const rrn = v.rrn !== undefined ? v.rrn : v["cab.topo"] !== undefined && t === "i_usa" ? v["cab.topo"] : v["cab.quantidade"];
  const foco = ["r_marca", "r_aponta", "r_grava", "r_topo", "r_cab", "i_usa", "i_grava", "i_cab"].includes(t) ? rrn : t === "i_fim" ? v["cab.quantidade"] : -1;
  const itens = Array.from({ length: COLS }, (_, i) => {
    if (i >= nomes.length) return it("·", i === foco ? "c" : "g", 0);
    const f = i === foco ? (t === "i_cab" ? "p" : "c") : "";
    if (nomes[i] === 42) return it(`*→${prox[i]}`, f, 0);
    const ch = String.fromCharCode(nomes[i]);
    return it(ch, f, cor(ch));
  });
  const pilha = [];
  for (let cur = v.topo; cur !== undefined && cur !== -1 && pilha.length < 10; cur = prox[cur]) pilha.push(it(String(cur), "", cur % 12));
  const memoria = [];
  if (t === "i_grava" || t === "i_cab") memoria.push(it(letra, "p", cor(letra)));
  if (t === "r_aponta") memoria.push(it("*", "", 0));
  if (t === "r_grava" || t === "r_topo" || t === "r_cab") memoria.push(it(`*→${t === "r_grava" ? v.proximo : prox[rrn]}`, t === "r_grava" ? "p" : "", 0));
  let caption = "";
  if (t === "inicio") caption = "O arquivo tem 6 registros (A a F), nos RRNs 0 a 5, e nenhum está livre. O cabeçalho guarda topo = -1. Vamos remover dois registros e depois inserir outros.";
  if (t === "r_marca") caption = `Remover o registro de RRN ${rrn}. O programa leu o cabeçalho e agora prepara a marca de removido, um asterisco (*).`;
  if (t === "r_aponta") caption = `O registro removido vai apontar para o antigo topo da pilha, que é ${v.topoAtual}.`;
  if (t === "r_grava") caption = `Gravamos o registro marcado no lugar do RRN ${rrn}: ele guarda "* → ${v.proximo}" (o próximo livre).`;
  if (t === "r_topo") caption = `No arquivo, o RRN ${rrn} já aparece como removido. Falta atualizar o topo da pilha.`;
  if (t === "r_cab") caption = `O removido vira o topo da pilha: o novo topo é ${v.novoTopo}. Gravamos o cabeçalho com esse valor.`;
  if (t === "i_le") caption = v.topo === -1 ? `Inserir "${letra}". O programa leu o cabeçalho: o topo é -1, então não há registro livre.` : `Inserir "${letra}". O programa leu o cabeçalho: o topo é ${v.topo}, então há um registro livre para reaproveitar.`;
  if (t === "i_usa") caption = `O topo é o RRN ${rrn}. O novo registro vai ocupar esse buraco. O novo topo será o "próximo livre" que o registro ${rrn} guardava.`;
  if (t === "i_fim") caption = `Não há registros livres (topo = -1). O novo registro vai para o fim do arquivo, no RRN ${v["cab.quantidade"]}.`;
  if (t === "i_grava") caption = `O registro "${letra}" será gravado no RRN ${rrn}.`;
  if (t === "i_cab") caption = `Registro gravado no RRN ${rrn}. Agora o cabeçalho passa a ter topo = ${v.novoTopo} e quantidade = ${v.novaQtd}.`;
  if (t === "fim") caption = `Pronto. A pilha de livres está vazia e o arquivo tem 7 registros: ${itens.map((x) => (Array.isArray(x) ? x[0] : x)).join(", ")}. Os buracos dos RRNs 4 e 2 foram reaproveitados, nessa ordem (o último removido foi o primeiro a voltar).`;
  const rows = [
    [{ s: 0, n: COLS, i: itens, l: "arquivo (RRN 0, 1, 2...)" }],
    [{ i: pilha, l: pilha.length ? "pilha de livres (topo primeiro)" : "pilha de livres (vazia)" }],
  ];
  if (memoria.length) rows.push([{ i: memoria, l: "registro na memória" }]);
  const vars = {};
  if (v.topo !== undefined) vars["topo (no arquivo)"] = v.topo;
  if (v.quantidade !== undefined) vars.quantidade = v.quantidade;
  if (v.novoTopo !== undefined) vars["novo topo"] = v.novoTopo;
  quadros.push({ line: tagLinha[t], caption, vars, rows, stack: ["inicio", "fim"].includes(t) ? "main" : (t.startsWith("i_") ? "inserir ← main" : "remover ← main") });
}
conferirQuadros(quadros);
gravarBloco(__dirname, "livres", { title: "Pilha de registros livres passo a passo", code: codigo, steps: quadros });
