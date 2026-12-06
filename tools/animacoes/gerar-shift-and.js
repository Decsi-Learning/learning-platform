// Gera o bloco "codigo" do Shift-And (máscaras de bits). Uso: node gerar-shift-and.js
const { executarEConferir, lerEventos, conferirQuadros, gravarBloco } = require("./lib.js");
const { textoEPadrao, letras, grupoTexto, bits, binario } = require("./texto.js");

const { codigo, tagLinha, bruto, impresso } = executarEConferir("shift-and.c", __dirname);
if (impresso.trim() !== "achei terminando em 6") throw new Error("resultado inesperado: " + impresso);
const { T, P } = textoEPadrao(codigo);
const n = T.length, m = P.length;
const eventos = lerEventos(bruto, tagLinha);
const letrasPadrao = [...new Set(P)].sort(); // a, b, c

const gPadrao = (marcas) => ({ s: 0, n: m, i: letras(P, marcas), l: "padrão p" });
const gBits = (valor, rotulo, marcas, ativo) => ({ s: 0, n: m, i: bits(valor, m, marcas), l: rotulo, ...(ativo ? { a: 1 } : {}) });

const quadros = [];
let r = 0;
for (const ev of eventos) {
  const t = ev.tag, v = ev.vars;
  const M = { a: v.ma, b: v.mb, c: v.mc };
  let caption = "", rows = [], vars = {};
  if (["comeca", "mascara", "pronta"].includes(t)) {
    const mp = {};
    if (t === "mascara") mp[v.i] = "c";
    if (t === "comeca") caption = `O Shift-And usa bits. Primeiro montamos uma máscara para cada letra do padrão. O bit da esquerda é p[0]. Um bit 1 na máscara de 'x', na posição i, quer dizer que p[i] = 'x'.`;
    if (t === "mascara") caption = `Olhamos p[${v.i}] = '${P[v.i]}'. Ligamos o bit ${v.i} (contando da esquerda) da máscara de '${P[v.i]}'.`;
    if (t === "pronta") caption = `Máscaras prontas: M[a] = ${binario(M.a, m)}, M[b] = ${binario(M.b, m)} e M[c] = ${binario(M.c, m)}. Agora a variável r começa zerada.`;
    rows = [[gPadrao(mp)], ...letrasPadrao.map((c) => [gBits(M[c], `máscara M[${c}]`, {}, t === "mascara" && c === P[v.i])])];
    if (v.i !== undefined) vars.i = v.i;
  } else {
    const j = v.j !== undefined ? v.j : n - 1;
    const mt = {};
    const letra = T[j];
    if (t === "le") {
      r = v.r; mt[j] = "c";
      caption = `Lemos t[${j}] = '${letra}'. Vamos calcular o novo r: (r >> 1) OU ${"1".padEnd(m, "0")}, e depois E com a máscara de '${letra}'.`;
      rows = [[grupoTexto(T, mt)], [gPadrao({})], [gBits(v.mt, `máscara M[${letra}]`, {}, false)], [gBits(v.r, "r (antes)", {}, true)]];
    } else if (t === "novo" || t === "achou") {
      r = v.r; mt[j] = "c";
      const ultimo = r & 1;
      const marca = ultimo ? { [m - 1]: "p" } : {};
      if (t === "novo") caption = `Novo r = ${binario(r, m)}. Cada bit 1 diz que um pedaço do começo do padrão acabou de casar com as letras que acabamos de ler.${ultimo ? " O último bit é 1!" : ""}`;
      if (t === "achou") caption = `O último bit de r vale 1: o padrão inteiro casou, terminando em j = ${j}. Ele começa em ${j - m + 1}.`;
      if (t === "achou") for (let k = 0; k < m; k++) mt[j - m + 1 + k] = "p";
      rows = [[grupoTexto(T, mt)], [gPadrao({})], [gBits(M[letra] !== undefined ? M[letra] : 0, `máscara M[${letra}]`, {}, false)], [gBits(r, "r (depois)", marca, true)]];
    } else if (t === "fim") {
      caption = `O texto acabou. Lemos cada letra uma única vez e fizemos poucas operações com bits em cada uma. O padrão aparece uma vez, terminando na posição 6.`;
      rows = [[grupoTexto(T, {})], [gPadrao({})], [gBits(v.r, "r", {}, false)]];
    }
    vars.j = j;
    vars.r = binario(v.r, m);
  }
  quadros.push({ line: tagLinha[t], caption, vars, rows, stack: "shiftAnd ← main" });
}
conferirQuadros(quadros);
gravarBloco(__dirname, "shift-and", { title: "Shift-And passo a passo", code: codigo, steps: quadros });
