// Gera o bloco "codigo" da força bruta. Uso: node gerar-forca-bruta.js
const { executarEConferir, lerEventos, conferirQuadros, gravarBloco } = require("./lib.js");
const { textoEPadrao, grupoTexto, grupoPadrao } = require("./texto.js");

const { codigo, tagLinha, bruto, impresso } = executarEConferir("forca-bruta.c", __dirname);
if (impresso.trim() !== "achei em 2") throw new Error("resultado inesperado: " + impresso);
const { T, P } = textoEPadrao(codigo);
const n = T.length, m = P.length;
const eventos = lerEventos(bruto, tagLinha);

const quadros = [];
let comparacoes = 0;
let ultimoS = 0;
for (const ev of eventos) {
  const t = ev.tag, v = ev.vars;
  const s = v.s !== undefined ? v.s : ultimoS;
  ultimoS = s;
  const mt = {}, mp = {};
  let caption = "";
  const casadas = (ate) => { for (let k = 0; k < ate; k++) { mt[s + k] = "p"; mp[k] = "p"; } };
  if (t === "comeca") caption = `O texto tem ${n} letras e o padrão tem ${m}. Vamos testar cada alinhamento s, de 0 até n - m = ${n - m}. Em cada um, comparamos o padrão com o trecho do texto, letra por letra.`;
  if (t === "alinha") caption = `Alinhamento s = ${s}: colocamos o começo do padrão em cima da posição ${s} do texto. Agora vamos comparar as letras.`;
  if (t === "casou") {
    comparacoes++;
    casadas(v.j + 1);
    caption = `Comparamos t[${s + v.j}] = '${T[s + v.j]}' com p[${v.j}] = '${P[v.j]}'. São iguais: casou! Vamos para a próxima letra.`;
  }
  if (t === "parou") {
    casadas(v.j);
    if (v.j < m) {
      comparacoes++;
      mt[s + v.j] = "c"; mp[v.j] = "c";
      caption = v.j === 0
        ? `Comparamos t[${s}] = '${T[s]}' com p[0] = '${P[0]}'. São diferentes. Já na primeira letra deu erro, então este alinhamento não serve.`
        : `Comparamos t[${s + v.j}] = '${T[s + v.j]}' com p[${v.j}] = '${P[v.j]}'. São diferentes: erro! Casaram ${v.j} letras, mas o alinhamento não serve.`;
    } else caption = `As ${m} letras casaram. O laço terminou com j = ${m}, o tamanho do padrão.`;
  }
  if (t === "achou") { casadas(m); caption = `Achamos! O padrão aparece no texto a partir da posição ${s}.`; }
  if (t === "fim") caption = `Terminamos. Testamos ${n - m + 1} alinhamentos e fizemos ${comparacoes} comparações. O padrão aparece uma vez, na posição 2.`;
  const vars = {};
  if (t !== "comeca" && t !== "fim") vars.s = s;
  if (v.j !== undefined) vars.j = v.j;
  vars.comparações = comparacoes;
  quadros.push({ line: tagLinha[t], caption, vars, rows: [[grupoTexto(T, mt)], [grupoPadrao(P, s, mp, t !== "comeca")]], stack: t === "comeca" || t === "fim" ? "forcaBruta ← main" : "forcaBruta ← main" });
}
conferirQuadros(quadros);
gravarBloco(__dirname, "forca-bruta", { title: "Força bruta passo a passo", code: codigo, steps: quadros });
