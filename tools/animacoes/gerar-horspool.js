// Gera o bloco "codigo" do Boyer-Moore-Horspool. Uso: node gerar-horspool.js
const { executarEConferir, lerEventos, conferirQuadros, gravarBloco } = require("./lib.js");
const { textoEPadrao, grupoTexto, grupoPadrao } = require("./texto.js");

const { codigo, tagLinha, bruto, impresso } = executarEConferir("horspool.c", __dirname);
if (impresso.trim() !== "achei em 2") throw new Error("resultado inesperado: " + impresso);
const { T, P } = textoEPadrao(codigo);
const n = T.length, m = P.length;
const eventos = lerEventos(bruto, tagLinha);

const quadros = [];
let comparacoes = 0;
let s = 0;
for (const ev of eventos) {
  const t = ev.tag, v = ev.vars;
  if (v.s !== undefined) s = v.s;
  const mt = {}, mp = {};
  let caption = "";
  const tabela = { a: v.da, b: v.db, c: v.dc, outras: v.dz };
  const direita = (de) => { for (let k = de; k < m; k++) { mt[s + k] = "p"; mp[k] = "p"; } };
  let desloc = s;
  if (t === "inicia") caption = `Primeiro montamos a tabela d. Ela diz quanto o padrão pode andar. Começamos dizendo que toda letra anda m = ${m} casas.`;
  if (t === "tabela") {
    mp[v.i] = "c";
    caption = `Olhamos a letra p[${v.i}] = '${P[v.i]}'. Ela vale m - 1 - ${v.i} = ${m - 1 - v.i}: é a distância dela até o fim do padrão. Se a letra se repetir mais à frente, o valor menor vence.`;
  }
  if (t === "pronta") caption = `Tabela pronta: d[a] = ${tabela.a}, d[b] = ${tabela.b}, d[c] = ${tabela.c} e qualquer outra letra vale ${tabela.outras}. A última letra do padrão fica de fora de propósito.`;
  if (t === "janela") {
    mt[s + m - 1] = "c"; mp[m - 1] = "c";
    caption = `Nova janela: o padrão está sobre as posições ${s} a ${s + m - 1} do texto. Vamos comparar da direita para a esquerda, começando pela última letra.`;
  }
  if (t === "casou") {
    comparacoes++;
    direita(v.j);
    caption = `Comparamos t[${s + v.j}] = '${T[s + v.j]}' com p[${v.j}] = '${P[v.j]}'. São iguais: casou! Andamos uma letra para a esquerda.`;
  }
  if (t === "parou") {
    direita(v.j + 1);
    if (v.j >= 0) {
      comparacoes++;
      mt[s + v.j] = "c"; mp[v.j] = "c";
      caption = `Comparamos t[${s + v.j}] = '${T[s + v.j]}' com p[${v.j}] = '${P[v.j]}'. São diferentes: erro! Esta janela não serve.`;
    } else caption = `Todas as ${m} letras casaram. O laço terminou com j = -1.`;
  }
  if (t === "achou") { direita(0); caption = `Achamos o padrão na posição ${s}!`; }
  if (t === "salta") {
    mt[s + m - 1] = "c"; mp[m - 1] = "c";
    caption = `Agora olhamos só a última letra da janela: '${T[s + m - 1]}'. A tabela diz d['${T[s + m - 1]}'] = ${v.salto}. Então o padrão anda ${v.salto} casas para a direita, sem testar as posições do meio.`;
  }
  if (t === "fim") { desloc = s - 0; caption = `A próxima janela passaria do fim do texto (${s} + ${m} > ${n}). Terminamos com ${comparacoes} comparações. A força bruta precisou de 13.`; }
  const vars = {};
  if (["inicia", "tabela", "pronta", "janela", "salta"].includes(t) || true) { vars["d[a]"] = tabela.a; vars["d[b]"] = tabela.b; vars["d[c]"] = tabela.c; vars.outras = tabela.outras; }
  if (v.s !== undefined) vars.s = v.s;
  if (v.j !== undefined) vars.j = v.j;
  if (["janela", "casou", "parou", "achou", "salta", "fim"].includes(t)) vars.comparações = comparacoes;
  const posicao = ["inicia", "tabela", "pronta"].includes(t) ? 0 : t === "fim" ? Math.min(desloc, n - m) : s;
  quadros.push({ line: tagLinha[t], caption, vars, rows: [[grupoTexto(T, mt)], [grupoPadrao(P, posicao, mp, ["janela", "casou", "parou", "achou", "salta"].includes(t))]], stack: "horspool ← main" });
}
conferirQuadros(quadros);
gravarBloco(__dirname, "horspool", { title: "Boyer-Moore-Horspool passo a passo", code: codigo, steps: quadros });
