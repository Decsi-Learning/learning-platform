// Gera o bloco "codigo" de first-fit, best-fit e worst-fit. Uso: node gerar-fit.js
const { executarEConferir, lerEventos, conferirQuadros, gravarBloco } = require("./lib.js");

const { codigo, tagLinha, bruto, impresso } = executarEConferir("fit.c", __dirname);
if (!/estrategia 0: vaga 100, sobra 65/.test(impresso) || !/estrategia 1: vaga 40, sobra 5/.test(impresso) || !/estrategia 2: vaga 100, sobra 65/.test(impresso)) {
  throw new Error("resultado inesperado: " + impresso);
}
const eventos = lerEventos(bruto, tagLinha);
const NOME = ["first-fit", "best-fit", "worst-fit"];
const it = (v, f, c) => [v, f || "", c];

const quadros = [];
let pedido = 35;
for (const ev of eventos) {
  const t = ev.tag, v = ev.vars, vagas = ev.arr.vagas;
  const e = v.e !== undefined ? v.e : v.estrategia;
  const atual = v.i, esc = v.escolhida;
  const itens = vagas.map((x, i) => {
    let flag = "";
    if (["olha", "naoCabe", "cabe"].includes(t) && i === atual) flag = "c";
    if (["primeira", "melhor", "pior", "para"].includes(t) && i === atual) flag = "p";
    const escolhidaAgora = t === "devolve" ? v.escolhida : t === "resultado" ? v.i : esc;
    if (escolhidaAgora === i) flag = ["melhor", "pior"].includes(t) ? "c" : flag || "p"; // na troca, a antiga escolhida fica só "em comparação"
    return it(x, flag, i + 1);
  });
  if (v.pedido !== undefined) pedido = v.pedido;
  const nome = NOME[e];
  const tam = v.tam;
  let caption = "";
  if (t === "comeca") caption = `Vamos testar o **${nome}**. A lista tem vagas de ${vagas.join(", ")} bytes e o pedido é gravar um registro de ${pedido} bytes.`;
  if (t === "olha") caption = `Olhamos a vaga ${atual + 1} (${tam} bytes). O pedido é de ${pedido} bytes. Será que cabe?`;
  if (t === "naoCabe") caption = `${vagas[atual]} é menor que ${pedido}: não cabe. Passamos para a próxima vaga.`;
  if (t === "cabe") {
    const ja = esc === -1;
    caption = ja ? `${vagas[atual]} é maior ou igual a ${pedido}: cabe! Ainda não temos nenhuma vaga escolhida.`
      : e === 1 ? `${vagas[atual]} também cabe. No best-fit queremos a menor vaga que serve. A escolhida até agora tem ${vagas[esc]}: ${vagas[atual] < vagas[esc] ? `${vagas[atual]} é menor, então vamos trocar.` : `${vagas[atual]} não é menor, então ela fica como está.`}`
      : `${vagas[atual]} também cabe. No worst-fit queremos a maior vaga que serve. A escolhida até agora tem ${vagas[esc]}: ${vagas[atual] > vagas[esc] ? `${vagas[atual]} é maior, então vamos trocar.` : `${vagas[atual]} não é maior, então ela fica como está.`}`;
  }
  if (t === "primeira") caption = `Esta é a primeira vaga que cabe (${vagas[atual]} bytes). Ela passa a ser a escolhida, por enquanto.`;
  if (t === "melhor") caption = `Trocamos: a vaga de ${vagas[atual]} bytes é menor que a de ${vagas[esc]} e também serve. Ela vira a escolhida.`;
  if (t === "pior") caption = `Trocamos: a vaga de ${vagas[atual]} bytes é maior que a de ${vagas[esc]}. Ela vira a escolhida.`;
  if (t === "para") caption = "No first-fit não precisamos procurar mais: ficamos com a primeira vaga em que o registro coube. Por isso o laço para aqui.";
  if (t === "devolve") caption = `Fim da procura. A vaga escolhida é a de ${vagas[v.escolhida]} bytes.`;
  if (t === "resultado") caption = `${nome}: o registro de ${pedido} bytes vai para a vaga de ${vagas[v.i]} bytes e sobram **${v.sobra} bytes**. Se a sobra ficar dentro do registro, é fragmentação interna. Se voltar para a lista como uma vaga nova, é um pedaço que pode ficar pequeno demais e causar fragmentação externa.`;

  const lista = { s: 0, n: 4, i: itens, l: `lista de vagas (${nome})` };
  if (["olha", "cabe", "naoCabe"].includes(t)) lista.a = 1;
  const baixo = [{ i: [it(pedido, "", 6)], l: "pedido" }];
  if (t === "resultado") baixo.push({ i: [it(v.sobra, "p", 7)], l: "sobra" });
  const vars = {};
  if (atual !== undefined && t !== "devolve" && t !== "resultado") vars.i = atual;
  if (esc !== undefined && !["devolve", "resultado"].includes(t)) vars.escolhida = esc;
  if (v.escolhida !== undefined && t === "devolve") vars.escolhida = v.escolhida;
  if (t === "resultado") { vars.vaga = v.i; vars.sobra = v.sobra; }
  const stack = ["comeca", "resultado"].includes(t) ? "main" : "escolheVaga ← main";
  quadros.push({ line: tagLinha[t], caption, vars, rows: [[lista], baixo], stack });
}
conferirQuadros(quadros);
gravarBloco(__dirname, "fit", { title: "First-fit, best-fit e worst-fit passo a passo", code: codigo, steps: quadros });
