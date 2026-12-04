// Gera o bloco "codigo" do merge sort EXTERNO (arquivos + buffers) a partir de uma execução real.
// Uso: node gerar-externo.js  ->  escreve saida/mergesort-externo.json
const fs = require("fs");
const path = require("path");
const { extrairCodigo, compilar, conferirCodigoLimpo } = require("./lib.js");

const dir = __dirname;
const trabalho = path.join(dir, "tmp");
fs.mkdirSync(trabalho, { recursive: true });
const limpar = () => { for (const f of fs.readdirSync(trabalho)) if (/\.txt$/.test(f)) fs.rmSync(path.join(trabalho, f)); };

const fonte = fs.readFileSync(path.join(dir, "mergesort-externo.c"), "utf8");
const { codigo, tagLinha } = extrairCodigo(fonte);
const N = Number((codigo.match(/#define N (\d+)/) || [])[1]);

// 1) versão rastreada
limpar();
const bruto = compilar(path.join(dir, "mergesort-externo.c"), path.join(trabalho, "rastreada.exe"), trabalho);
fs.rmSync(path.join(trabalho, "rastreada.exe"));

// 2) o código mostrado (sem T/H/oculto) tem de compilar sozinho e produzir o mesmo saida.txt
const esperado = fs.readFileSync(path.join(trabalho, "saida.txt"), "utf8").trim().split(/\s+/).map(Number);
limpar();
fs.writeFileSync(path.join(trabalho, "dados.txt"), [7, 3, 9, 1, 8, 5, 2, 6, 4].join("\n") + "\n");
conferirCodigoLimpo(codigo, trabalho, "", trabalho);
const obtido = fs.readFileSync(path.join(trabalho, "saida.txt"), "utf8").trim().split(/\s+/).map(Number);
if (JSON.stringify(obtido) !== JSON.stringify(esperado) || JSON.stringify(obtido) !== JSON.stringify([...obtido].sort((a, b) => a - b)) || obtido.length !== 9) {
  throw new Error("o código mostrado não ordenou direito: " + obtido);
}
limpar();

// ---- lê o rastro ----
const lista = (s) => (s === "" ? [] : s.split(",").map(Number));
const eventos = bruto.split(/\r?\n/).filter((l) => /^[a-zA-Z_0-9]+( |$)/.test(l) && l.includes("@dados=")).map((l) => {
  const [tag, ...resto] = l.trim().split(" ");
  const ev = { tag, vars: {}, arr: {} };
  for (const p of resto) {
    const i = p.indexOf("=");
    const nome = p.slice(0, i), valor = p.slice(i + 1);
    if (nome.startsWith("@")) ev.arr[nome.slice(1)] = lista(valor); else ev.vars[nome] = Number(valor);
  }
  return ev;
});
const ultimo = eventos.find((e) => e.tag === "p1_fim");
const TOTAL = eventos[0].arr.dados.length;
const T1 = ultimo.arr.t1.length, T2 = ultimo.arr.t2.length;
const K = ultimo.vars.k;
if (K !== 2) throw new Error("o desenho foi pensado para k = 2");

const pl = (n) => `${n} ${n === 1 ? "número" : "números"}`;
const it = (v, f) => (f ? [v, f] : v);
const marca = (arr, flag, quais) => arr.map((x, i) => (quais(i) ? it(x, flag) : x));
const g = (items, extra) => ({ i: items, ...extra });

const PILHA = {
  p1: "criaArquivosOrdenados ← mergeSortExterno",
  raiz: "mergeSortExterno",
  merge: "merge ← mergeSortExterno",
  procura: "procuraMenor ← merge ← mergeSortExterno",
};

let lidos = 0, iniciado = false, carregados = [0, 0], menorAtual = null;
const quadros = [];

for (const ev of eventos) {
  const t = ev.tag, v = ev.vars, a = ev.arr;
  if (t === "preenche" && v.max !== undefined) carregados[v.idx] += v.max;
  if (t === "m_ini") carregados = [0, 0];
  if (t === "m_laco") iniciado = true;
  if (t === "tamb") menorAtual = null;
  if ("se" in v && v.se === 0) continue; // evento condicional que não aconteceu

  // quantos números do arquivo de entrada já foram lidos (fase 1)
  if (t === "p1_ini" || t === "fase1") lidos = 0;
  else if (t === "p1_cheia" || t === "p1_resto") lidos = v.k * N + v.total;
  else if (/^p1_(ordena|salva)2?$/.test(t)) lidos = (v.k - 1) * N + v.total;
  else lidos = TOTAL;

  let rows = [], caption = "", stack = "", ativo = {};
  const fase1 = t === "fase1" || t.startsWith("p1_") || t === "tamb";
  const fase2 = ["fase2", "m_ini", "preenche", "m_laco", "olha", "acha", "esvazia", "guarda", "saidaCheia", "resto", "m_fim"].includes(t);

  if (fase1) {
    const temp = [];
    if (a.t1.length) temp.push({ s: 0, n: T1, ...g(a.t1, { l: "Temp1.txt" }) });
    if (a.t2.length) temp.push({ s: T1, n: T2, ...g(a.t2, { l: "Temp2.txt" }) });
    const gDados = { s: 0, n: TOTAL, ...g(a.dados.slice(lidos), { l: "dados.txt (ainda não lido)" }) };
    const gMem = { s: 0, n: N, ...g(a.mem || [], { l: `memória: vetor v (cabem ${N})` }) };
    if (t === "p1_ini") gDados.a = 1;
    if (["p1_cheia", "p1_ordena", "p1_salva", "p1_resto", "p1_ordena2", "p1_salva2"].includes(t)) gMem.a = 1;
    if (t === "p1_fim") temp.forEach((x) => (x.a = 1));
    rows = [[gDados], [gMem], temp].filter((r) => r.length);
    if (t === "p1_salva") gMem.i = a.mem.map((x) => it(x, "p"));
    if (t === "p1_salva2") gMem.i = a.mem.map((x) => it(x, "p"));
    stack = t === "fase1" || t === "tamb" ? PILHA.raiz : PILHA.p1;
  } else if (fase2) {
    const n = [T1, T2];
    const tempFile = [a.t1, a.t2];
    const buf = [a.b0 || [], a.b1 || []];
    const naoLido = [0, 1].map((i) => tempFile[i].slice(carregados[i]));
    let bufItems = buf.map((x) => x.slice());
    let menorGrupo = null;
    if (t === "olha") bufItems = buf.map((x) => marca(x, "c", (i) => i === 0));
    if (t === "acha") bufItems = buf.map((x, j) => marca(x, j === v.idx ? "p" : "c", (i) => i === 0));
    if (t === "acha") menorAtual = buf[v.idx][0];
    const gTemp = [0, 1].map((i) => ({ s: i ? T1 : 0, n: n[i], ...g(naoLido[i], { l: `Temp${i + 1}.txt` }) }));
    const gBuf = [0, 1].map((i) => ({ s: i ? T1 : 0, n: n[i], ...g(bufItems[i], { l: `buffer de entrada ${i + 1}` }) }));
    let out = a.out || [];
    const gOut = g(out, { l: "buffer de saída" });
    const gSaida = { s: 0, n: TOTAL, ...g(a.saida, { l: "saida.txt" }) };
    if (t === "guarda") menorGrupo = g([it(v.menor, "p")], { l: "menor" });
    if ((t === "esvazia" || (t === "preenche" && iniciado)) && menorAtual !== null) menorGrupo = g([it(menorAtual, "p")], { l: "menor" });
    if (t === "olha") gBuf.forEach((x, i) => { if (buf[i].length) x.a = 1; });
    if (t === "acha" || t === "esvazia") gBuf[v.idx].a = 1;
    if (t === "preenche") { gBuf[v.idx].a = 1; gTemp[v.idx].a = 1; }
    if (t === "guarda") gOut.a = 1;
    if (t === "saidaCheia" || t === "resto") { gOut.a = 1; gSaida.a = 1; }
    if (t === "m_fim") gSaida.a = 1;
    if (t === "fase2") gTemp.forEach((x) => (x.a = 1));
    rows = [gTemp, gBuf, menorGrupo ? [menorGrupo, gOut] : [gOut], [gSaida]];
    if (t === "guarda") menorAtual = null;
    stack = t === "olha" || t === "acha" || t === "esvazia" ? PILHA.procura
      : t === "preenche" ? "preencheBuffer ← " + (iniciado ? PILHA.procura : PILHA.merge)
      : t === "fase2" ? PILHA.raiz : PILHA.merge;
  } else if (t === "limpa" || t === "fim") {
    const temp = [];
    if (t === "limpa") {
      temp.push({ s: 0, n: T1, ...g(a.t1, { l: "Temp1.txt" }) });
      temp.push({ s: T1, n: T2, ...g(a.t2, { l: "Temp2.txt" }) });
    }
    rows = [temp, [{ s: 0, n: TOTAL, ...g(a.saida, { l: "saida.txt", a: 1 }) }]].filter((r) => r.length);
    stack = PILHA.raiz;
  }

  const heads = [a.b0 || [], a.b1 || []].map((x, i) => (x.length ? x[0] : null));
  const CAP = {
    fase1: () => `Vamos ordenar o arquivo \`dados.txt\`, que tem ${TOTAL} números. Só que a memória guarda ${N} de cada vez. Então a fase 1 vai criar arquivos menores, já ordenados.`,
    p1_ini: () => `Abrimos o arquivo e começamos a ler os números para a memória (o vetor \`v\`) até encher: ${N} números.`,
    p1_cheia: () => `A memória encheu: temos ${pl(v.total)} em \`v\`. Escolhemos o nome do arquivo temporário: \`Temp${v.k + 1}.txt\`.`,
    p1_ordena: () => `Ordenamos na memória ${pl(v.total)} com \`qsort\`.`,
    p1_salva: () => `Agora ${pl(v.total)} estão em ordem. Gravamos todos em \`Temp${v.k}.txt\`. Depois disso a memória fica livre para a próxima leva.`,
    p1_resto: () => `O arquivo de entrada acabou, mas sobraram ${pl(v.total)} na memória. Eles também viram um arquivo.`,
    p1_ordena2: () => `Ordenamos ${pl(v.total)} que sobraram.`,
    p1_salva2: () => `Gravamos ${pl(v.total)} em ordem no arquivo \`Temp${v.k}.txt\`.`,
    p1_fim: () => `Fim da fase 1. Criamos ${v.k} arquivos temporários e cada um deles já está ordenado. Falta juntar todos em um só.`,
    tamb: () => `Agora calculamos o tamanho de cada buffer: b = N / (k + 1) = ${N} / (${v.k} + 1) = ${v.b}. Usamos k + 1 buffers: ${v.k} de entrada (um por arquivo) e 1 de saída.`,
    fase2: () => `Fase 2: vamos juntar os ${v.k} arquivos em \`saida.txt\`. Em vez de ler tudo, olhamos só ${pl(v.b)} de cada arquivo por vez.`,
    m_ini: () => "Reservamos memória para os buffers de entrada (um para cada arquivo) e para o buffer de saída.",
    preenche: () => !iniciado
      ? `Carregamos ${pl(v.max)} de \`Temp${v.idx + 1}.txt\` para o buffer de entrada ${v.idx + 1}.`
      : v.max === 0 ? `O \`Temp${v.idx + 1}.txt\` acabou: não há mais números para carregar. Ele sai da disputa.`
      : v.max < v.b ? `Só restavam ${pl(v.max)} em \`Temp${v.idx + 1}.txt\`. Carregamos esses e o arquivo termina.`
      : `Buscamos mais ${pl(v.max)} de \`Temp${v.idx + 1}.txt\` para o buffer ${v.idx + 1}.`,
    m_laco: () => "Começa o laço principal: enquanto existir algum número, procuramos o menor deles.",
    olha: () => heads.every((x) => x === null)
      ? "Todos os buffers estão vazios e os arquivos acabaram. Não há mais números: a função devolve 0 e o laço termina."
      : `Olhamos o primeiro número (a "cabeça") de cada buffer: ${heads.filter((x) => x !== null).join(" e ")}. O menor deles será o próximo da saída.`,
    acha: () => `O menor é o ${buf0(a, v.idx)}, que está no buffer ${v.idx + 1}. Pegamos esse número e avançamos uma posição naquele buffer.`,
    esvazia: () => `O buffer ${v.idx + 1} ficou vazio. Precisamos reabastecê-lo com mais números do arquivo.`,
    guarda: () => `Colocamos o ${v.menor} no buffer de saída.`,
    saidaCheia: () => `O buffer de saída encheu (${pl(v.qtd)}). Gravamos tudo no fim de \`saida.txt\` e esvaziamos o buffer.`,
    resto: () => `O que sobrou no buffer de saída (${pl(v.qtd)}) também vai para \`saida.txt\`.`,
    m_fim: () => `Pronto: \`saida.txt\` tem todos os números em ordem: ${a.saida.join(", ")}. Falta só liberar a memória.`,
    limpa: () => "Os arquivos temporários não são mais necessários, então vamos apagá-los.",
    fim: () => `Terminou! Só ficou \`saida.txt\`, com os ${TOTAL} números ordenados: ${a.saida.join(", ")}.`,
  };
  function buf0(arr, idx) { return (idx === 0 ? arr.b0 : arr.b1)[0]; }

  const nomes = ["total", "k", "b", "N", "idx", "qtd", "menor", "max"];
  const vars = {};
  for (const nme of nomes) if (v[nme] !== undefined) vars[nme] = v[nme];
  if (fase1 && t !== "fase1" && t !== "p1_ini") vars.N = N;
  quadros.push({ line: tagLinha[t], caption: CAP[t](), vars, rows, stack });
}

// ---- conferência de sanidade ----
quadros.forEach((q, qi) => {
  if (!q.line) throw new Error(`quadro ${qi}: sem linha de código`);
  if (!q.caption) throw new Error(`quadro ${qi}: sem legenda`);
  for (const row of q.rows) {
    const gs = row.filter((x) => x.s !== undefined);
    for (const x of gs) if (x.i.length > x.n) throw new Error(`quadro ${qi}: grupo "${x.l}" com ${x.i.length} itens em espaço ${x.n}`);
    for (let p = 0; p < gs.length; p++) for (let r = p + 1; r < gs.length; r++) {
      if (gs[p].s < gs[r].s + gs[r].n && gs[r].s < gs[p].s + gs[p].n) throw new Error(`quadro ${qi}: grupos sobrepostos`);
    }
  }
});

const bloco = { title: "Merge sort externo passo a passo", code: codigo, steps: quadros };
fs.mkdirSync(path.join(dir, "saida"), { recursive: true });
fs.writeFileSync(path.join(dir, "saida", "mergesort-externo.json"), JSON.stringify(bloco));
console.log("quadros:", quadros.length, "| linhas de código:", codigo.split("\n").length, "| bytes:", JSON.stringify(bloco).length);
console.log("saida.txt do programa:", obtido.join(" "));
