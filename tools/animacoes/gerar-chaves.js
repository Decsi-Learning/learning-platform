// Gera o bloco "codigo" de chave primária, chave secundária e forma canônica. Uso: node gerar-chaves.js
const { executarEConferir, lerEventos, conferirQuadros, gravarBloco } = require("./lib.js");
const { it } = require("./texto.js");

const { codigo, tagLinha, bruto, impresso } = executarEConferir("chaves.c", __dirname);
const esperado = "achei a matricula 1001\nachei a matricula 1004\nmatricula 1003: LUIZ";
if (impresso.replace(/\r/g, "").trim() !== esperado) throw new Error("resultado inesperado: " + impresso);
const alunos = [...codigo.matchAll(/\{(\d+), "([A-Z]+)"\}/g)].map((m) => ({ mat: Number(m[1]), nome: m[2] }));
const digitado = codigo.match(/buscaPorNome\(f, "([^"]+)"\)/)[1];
const eventos = lerEventos(bruto, tagLinha);
const cor = (s) => s.charCodeAt(0) % 12;

const quadros = [];
let fase = "nome", achados = [];
for (const ev of eventos) {
  const t = ev.tag, v = ev.vars;
  if (t === "pedeMat") fase = "mat";
  const rrn = v.rrn;
  const foco = ["compara", "comparaMat", "achouMat"].includes(t) ? rrn : -1;
  const igual = v.igual === 1 || t === "achouMat";
  const flag = (i) => (i === foco ? (igual ? "p" : "c") : "");
  const nomes = alunos.map((a, i) => it(a.nome, flag(i), cor(a.nome)));
  const mats = alunos.map((a, i) => it(String(a.mat), flag(i), cor(a.nome)));
  const chave = [];
  let caption = "";
  if (t === "criado") caption = "O arquivo alunos.dat tem 5 registros. Cada um tem uma matrícula, que é a chave primária e não se repete, e um nome, que é uma chave secundária e pode se repetir. Os nomes estão guardados em letras maiúsculas.";
  if (t === "digitou") { [...digitado].forEach((c) => chave.push(it(c, "c", cor(c)))); caption = `O usuário digitou "${digitado}" em letras minúsculas. Se comparássemos assim, nenhum nome do arquivo seria igual, porque ali está "${digitado.toUpperCase()}".`; }
  if (t === "canonica") { [...digitado.toUpperCase()].forEach((c) => chave.push(it(c, "p", cor(c)))); caption = `Aplicamos a forma canônica da chave: tudo em maiúsculas. Agora a chave é "${digitado.toUpperCase()}" e pode ser comparada com o arquivo.`; }
  if (t === "compara") {
    caption = `Registro ${rrn} (matrícula ${alunos[rrn].mat}): o nome é "${alunos[rrn].nome}". Será igual a "${digitado.toUpperCase()}"? ${igual ? "Sim! Achamos um." : "Não."}`;
    if (igual) achados.push(alunos[rrn].mat);
  }
  if (t === "fimNome") caption = `Fim do arquivo. A chave secundária achou ${v.achados} registros (matrículas ${achados.join(" e ")}). Precisamos ler o arquivo todo, porque podia haver mais alunos com esse nome.`;
  if (t === "pedeMat") caption = "Agora a busca pela chave primária: queremos a matrícula 1003.";
  if (t === "comparaMat") caption = `Registro ${rrn}: a matrícula é ${alunos[rrn].mat}. É igual a ${v.matricula}? ${igual ? "Sim!" : "Não."}`;
  if (t === "achouMat") caption = `Achamos: é o aluno ${alunos[rrn].nome}. Como a matrícula é única, podemos parar aqui. Não precisamos ler o resto do arquivo.`;
  const rows = [
    [{ s: 0, n: alunos.length, i: nomes, l: "nome (chave secundária)" }],
    [{ s: 0, n: alunos.length, i: mats, l: "matrícula (chave primária)" }],
  ];
  if (chave.length) rows.push([{ i: chave, l: "chave usada na busca" }]);
  const vars = {};
  if (rrn !== undefined) vars.rrn = rrn;
  quadros.push({ line: tagLinha[t], caption, vars, rows, stack: ["criado", "pedeMat"].includes(t) ? "main" : t.endsWith("Mat") || t === "comparaMat" ? "buscaPorMatricula ← main" : "buscaPorNome ← main" });
}
conferirQuadros(quadros);
gravarBloco(__dirname, "chaves", { title: "Chave primária, chave secundária e forma canônica passo a passo", code: codigo, steps: quadros });
