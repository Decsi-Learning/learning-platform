// Gera o bloco "codigo" do KMP (função de falha + busca). Uso: node gerar-kmp.js
const { executarEConferir, lerEventos, conferirQuadros, gravarBloco } = require("./lib.js");
const { it, textoEPadrao, letras, grupoTexto, grupoPadrao } = require("./texto.js");

const { codigo, tagLinha, bruto, impresso } = executarEConferir("kmp.c", __dirname);
if (impresso.trim() !== "achei em 2") throw new Error("resultado inesperado: " + impresso);
const { T, P } = textoEPadrao(codigo);
const n = T.length, m = P.length;
const eventos = lerEventos(bruto, tagLinha);

// π com "?" nas posições ainda não calculadas (assim cada valor fica embaixo da sua letra)
const grupoPi = (pi, deslocamento, marcas = {}) => ({
  s: deslocamento, n: m, l: "π (função de falha)",
  i: Array.from({ length: m }, (_, i) => (i < pi.length ? it(String(pi[i]), marcas[i], pi[i]) : it("?", "", 0))),
});

const quadros = [];
for (const ev of eventos) {
  const t = ev.tag, v = ev.vars, pi = ev.arr.pi || [];
  let caption = "", rows = [], vars = {}, stack = "kmp ← main";
  const mt = {}, mp = {}, mpi = {};
  if (t.startsWith("pi_")) {
    stack = "calculaPi ← kmp ← main";
    if (t === "pi_ini") caption = `Primeiro montamos a função de falha π. Para cada posição do padrão, ela guarda o tamanho do maior pedaço do começo que também aparece no fim. π[0] é sempre 0, porque um pedaço de 1 letra não pode ser "próprio".`;
    if (t === "pi_olha") { mp[v.i] = "c"; mp[v.k] = "c"; caption = `Vamos calcular π[${v.i}]. A variável k = ${v.k} diz quantas letras do começo já casam com o final. Comparamos p[${v.k}] = '${P[v.k]}' com p[${v.i}] = '${P[v.i]}'.`; }
    if (t === "pi_volta") { mp[v.i] = "c"; mp[v.k] = "c"; caption = `As letras são diferentes e k é maior que 0. Então k volta para π[${v.k - 1}] = ${v.novo}: tentamos um pedaço menor do começo.`; }
    if (t === "pi_casa") { mp[v.i] = "p"; mp[v.k] = "p"; caption = `As letras p[${v.k}] = '${P[v.k]}' e p[${v.i}] = '${P[v.i]}' são iguais. Então k aumenta de ${v.k} para ${v.k + 1}.`; }
    if (t === "pi_grava") { mpi[v.i] = "p"; caption = `Guardamos π[${v.i}] = ${v.k}.`; }
    if (t === "pi_pronto") caption = `A função π está pronta: ${pi.join(", ")}. Agora vamos usá-la na busca.`;
    if (t === "pi_grava") pi.push(v.k);
    rows = [[grupoPadrao(P, 0, mp, false)], [grupoPi(pi, 0, mpi)]];
    delete rows[0][0].l;
    rows[0][0].l = "padrão p";
    vars = {};
    for (const nome of ["i", "k"]) if (v[nome] !== undefined) vars[nome] = v[nome];
  } else {
    const q = v.q !== undefined ? v.q : 0;
    const i = v.i !== undefined ? v.i : n - 1;
    const base = i - q; // o padrão fica de modo que p[q] está embaixo de t[i]
    const casadas = (ate) => { for (let k = 0; k < ate; k++) { mt[base + k] = "p"; mp[k] = "p"; } };
    if (t === "le") { casadas(q); mt[i] = "c"; mp[q] = "c"; caption = `Lemos t[${i}] = '${T[i]}'. Já casaram q = ${q} letras do padrão. Comparamos com a próxima letra do padrão: p[${q}] = '${P[q]}'.`; }
    if (t === "volta") {
      casadas(q); mt[i] = "c"; mp[q] = "c";
      caption = `Erro: '${P[q]}' é diferente de '${T[i]}'. Não recomeçamos do zero. Olhamos π[${q - 1}] = ${v.novo}: as primeiras ${v.novo} ${v.novo === 1 ? "letra do padrão já está casada" : "letras do padrão já estão casadas"}. Então q passa de ${q} para ${v.novo}. O ponteiro i do texto NÃO volta.`;
    }
    if (t === "casa") { casadas(q + 1); caption = `Casou: t[${i}] = '${T[i]}' é igual a p[${q}] = '${P[q]}'. Então q aumenta de ${q} para ${q + 1}.`; }
    if (t === "achou") { const b2 = i - m + 1; for (let k = 0; k < m; k++) { mt[b2 + k] = "p"; mp[k] = "p"; } caption = `q chegou a ${m}, o tamanho do padrão: achamos uma ocorrência! Ela começa na posição i - m + 1 = ${b2}. Para continuar procurando, q passa a ser π[${m - 1}] = ${pi[m - 1]}.`; }
    if (t === "fim") {
      casadas(0); for (let k = 0; k < q; k++) { mt[n - q + k] = "p"; mp[k] = "p"; }
      caption = `O texto acabou. Lemos cada letra do texto uma única vez e nunca voltamos. O padrão aparece uma vez, na posição 2. No final sobrou um começo de casamento com ${q} letras, que não chegou a completar.`;
    }
    const desloc = t === "achou" ? i - m + 1 : t === "fim" ? n - q : base;
    // se o padrão passa do fim do texto, mostramos só a parte que está em cima do texto
    const visiveis = Math.min(m, n - desloc);
    const corta = (g) => ({ ...g, n: visiveis, i: g.i.slice(0, visiveis) });
    rows = [[grupoTexto(T, mt)], [corta(grupoPadrao(P, desloc, mp, true))], [corta(grupoPi(pi, desloc))]];
    if (v.i !== undefined) vars.i = v.i;
    if (v.q !== undefined) vars.q = v.q;
    if (v.novo !== undefined) vars["π[q-1]"] = v.novo;
  }
  quadros.push({ line: tagLinha[t], caption, vars, rows, stack });
}
conferirQuadros(quadros);
gravarBloco(__dirname, "kmp", { title: "KMP passo a passo", code: codigo, steps: quadros });
