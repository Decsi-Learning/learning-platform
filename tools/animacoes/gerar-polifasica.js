// Gera o bloco "codigo" da intercalação polifásica (3 arquivos, 8 runs). Uso: node gerar-polifasica.js
const { executarEConferir, lerEventos, conferirQuadros, gravarBloco } = require("./lib.js");

const { codigo, tagLinha, bruto, impresso } = executarEConferir("polifasica.c", __dirname);
if (impresso.trim() !== "fases: 4") throw new Error("esperava 4 fases, veio: " + impresso);
const eventos = lerEventos(bruto, tagLinha);

const ARQ = (i) => `arquivo ${i + 1}`;
const it = (v, f) => (f ? [v, f] : v);
const quadros = [];
for (const ev of eventos) {
  const t = ev.tag, v = ev.vars, f = [ev.arr.f0, ev.arr.f1, ev.arr.f2];
  const flagged = f.map((x) => x.slice());
  const saida = v.saida;
  const ativo = [false, false, false];
  let caption = "";
  if (t === "dist") {
    caption = "Distribuição inicial das 8 runs (cada uma com tamanho 1): 5 no arquivo 1 e 3 no arquivo 2. São números de Fibonacci seguidos (3, 5, 8). O arquivo 3 está vazio e será a primeira saída.";
  } else if (t === "fase") {
    ativo[saida] = true;
    caption = `Fase ${v.fase}: lemos dos arquivos ${v.a + 1} e ${v.b + 1} e gravamos no arquivo ${saida + 1}. Vamos juntar ${v.vezes} ${v.vezes === 1 ? "par" : "pares"} de runs, até o menor dos dois arquivos esvaziar.`;
  } else if (t === "funde") {
    ativo[saida] = true;
    flagged[v.a][flagged[v.a].length - 1] = it(f[v.a][f[v.a].length - 1], "c");
    flagged[v.b][flagged[v.b].length - 1] = it(f[v.b][f[v.b].length - 1], "c");
    caption = `Pegamos a última run do arquivo ${v.a + 1} (tamanho ${f[v.a][f[v.a].length - 1]}) e a última do arquivo ${v.b + 1} (tamanho ${f[v.b][f[v.b].length - 1]}). Vamos somar os tamanhos.`;
  } else if (t === "poe") {
    ativo[saida] = true;
    caption = `As duas runs saíram dos arquivos de entrada. A run nova tem tamanho ${v.tamanho} e vai para o arquivo ${saida + 1}.`;
  } else if (t === "esvazia") {
    const vazio = f[v.a].length === 0 ? v.a : v.b;
    ativo[vazio] = true;
    caption = `O arquivo ${vazio + 1} esvaziou. Ele não precisa ser copiado nem apagado: na próxima fase ele vira a saída.`;
  } else if (t === "fim") {
    const dono = f.findIndex((x) => x.length === 1);
    ativo[dono] = true;
    flagged[dono] = [it(f[dono][0], "p")];
    caption = `Sobrou uma única run, de tamanho ${f[dono][0]}, no arquivo ${dono + 1}. É o arquivo ordenado! Foram ${v.fase} fases, sempre com 3 arquivos.`;
  }
  const rows = [0, 1, 2].map((i) => [{ s: 0, n: 5, i: flagged[i], l: ARQ(i) + (i === saida && ["fase", "funde", "poe"].includes(t) ? " (saída)" : ""), ...(ativo[i] ? { a: 1 } : {}) }]);
  const vars = {};
  for (const n of ["fase", "vezes", "tamanho"]) if (v[n] !== undefined) vars[n] = v[n];
  const stack = t === "funde" || t === "poe" ? "fundeUma ← main" : "main";
  quadros.push({ line: tagLinha[t], caption, vars, rows, stack });
}
conferirQuadros(quadros);
gravarBloco(__dirname, "polifasica", { title: "Intercalação polifásica passo a passo", code: codigo, steps: quadros });
