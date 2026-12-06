## Objetivos de aprendizagem

- Diferenciar acesso **sequencial** e **direto**.
- Comparar o número de acessos ao disco de cada **organização**.
- Calcular a posição de um registro pelo **RRN** (byte offset).
- Decidir quando a busca sequencial basta.

## Sequencial ou direto?

- **Sequencial**: lê do primeiro registro até achar o que procura. É como ler um livro desde a página 1.
- **Direto**: vai direto à posição do registro. É como abrir o livro na página 150.

Escolha o bloco onde está o registro e veja quantos acessos cada organização faz. Depois, aumente o arquivo!

```corrida
{
  "title": "Corrida de acessos ao disco",
  "dica": "Clique em um bloco e depois no botão do 1 milhão de blocos.",
  "blocos": 24,
  "alvo": 17,
  "msAcesso": 10
}
```

> Cada acesso ao disco custa milissegundos. Por isso **o número de acessos** é a medida que importa, mais do que o número de instruções do programa.

## Quando a busca sequencial basta?

```desafio
{
  "tipo": "classificar",
  "title": "Sequencial ou índice/hash?",
  "enunciado": "Escolha a solução mais razoável para cada situação.",
  "opcoes": [
    "Sequencial basta",
    "Precisa de índice ou hash"
  ],
  "itens": [
    {
      "texto": "Arquivo pequeno, com cerca de 10 registros",
      "resposta": 0,
      "dica": "Ler tudo custa poucos acessos."
    },
    {
      "texto": "Milhões de clientes, consultados por CPF milhares de vezes por dia",
      "resposta": 1,
      "dica": "Ler tudo a cada consulta seria lento demais."
    },
    {
      "texto": "Arquivo de backup em fita, lido raramente",
      "resposta": 0,
      "dica": "A fita já é sequencial e quase ninguém consulta."
    },
    {
      "texto": "Toda consulta precisa de resposta em 1 ou 2 acessos",
      "resposta": 1
    },
    {
      "texto": "Relatório que precisa percorrer todos os registros",
      "resposta": 0,
      "dica": "Se vai ler tudo mesmo, a ordem sequencial é a melhor."
    }
  ],
  "resolucao": [
    "A busca sequencial é razoável com **poucos registros**, **consultas raras** ou quando **todos** os registros serão lidos. Quando há muitos registros e muitas consultas, use índice ou hash."
  ]
}
```

## RRN e byte offset

O **RRN** (*Relative Record Number*) é a posição do registro no arquivo, contada a partir de 0. Com registros de **tamanho fixo e colados**, o programa pula direto para ele:

`byte offset = cabeçalho + RRN × tamanho do registro`

```rrn
{
  "title": "Para onde o ponteiro precisa ir?",
  "dica": "Clique em um registro. Depois, mude o cabeçalho e o tamanho.",
  "cab": 8,
  "tam": 70,
  "n": 8,
  "rrn": 3
}
```

Esse salto é a função `fseek` em C. Sem esse cálculo, só restaria ler tudo desde o início.

## Formas de organizar um arquivo

| Organização | Como acha um registro | Acessos típicos |
|:--|:--|:--|
| **Sequencial** | Lê do início até achar | Muitos |
| **Ordenada** | Busca binária | Poucos (log₂ n) |
| **Indexada** | Consulta um índice e vai ao dado | 2 a 4 |
| **Hash** | Uma função calcula a posição | Em geral, 1 |

Índice e hash aparecem nos próximos tópicos da trilha.

## Código em C

Clique em **Executar** e compare a quantidade de blocos lidos pelos acessos sequencial e direto.

```codigo
{
  "title": "Busca sequencial e acesso direto passo a passo",
  "code": [
    "#include <stdio.h>",
    "",
    "#define POR_BLOCO 10                       /* registros por bloco */",
    "",
    "struct registro {",
    "    int chave;",
    "    int dado;",
    "};",
    "",
    "/* busca sequencial: lê bloco por bloco, do começo, até achar a chave */",
    "int sequencial(FILE *f, int chave, int *acessos) {",
    "    struct registro bloco[POR_BLOCO];",
    "    rewind(f);",
    "    while (fread(bloco, sizeof(struct registro), POR_BLOCO, f) == POR_BLOCO) {",
    "        (*acessos)++;",
    "        for (int i = 0; i < POR_BLOCO; i++) {",
    "            if (bloco[i].chave == chave) {",
    "                return 1;",
    "            }",
    "        }",
    "    }",
    "    return 0;",
    "}",
    "",
    "/* acesso direto: calcula em que bloco o registro está e lê só esse */",
    "int direto(FILE *f, int rrn, int *acessos) {",
    "    struct registro bloco[POR_BLOCO];",
    "    fseek(f, (long)(rrn / POR_BLOCO) * sizeof(bloco), SEEK_SET);",
    "    fread(bloco, sizeof(struct registro), POR_BLOCO, f);",
    "    (*acessos)++;",
    "    return bloco[rrn % POR_BLOCO].chave;",
    "}",
    "",
    "int main(void) {",
    "    FILE *f = fopen(\"dados.dat\", \"w+b\");",
    "    for (int i = 0; i < 40; i++) {",
    "        struct registro r = {100 + i, i};",
    "        fwrite(&r, sizeof(r), 1, f);",
    "    }",
    "    int acessos = 0;",
    "    sequencial(f, 127, &acessos);",
    "    printf(\"sequencial: %d acessos\\n\", acessos);",
    "    acessos = 0;",
    "    int chave = direto(f, 27, &acessos);",
    "    printf(\"direto: %d acesso (chave %d)\\n\", acessos, chave);",
    "    fclose(f);",
    "    return 0;",
    "}"
  ],
  "steps": [
    {
      "line": 40,
      "caption": "O arquivo tem 40 registros, com chaves de 100 a 139. O disco entrega blocos de 10 registros, então são 4 blocos (0 a 3). Queremos o registro da chave 127. Cada bichinho é um bloco.",
      "vars": {},
      "rows": [[{"s": 0, "n": 4, "i": [["0", "", 2], ["1", "", 3], ["2", "", 4], ["3", "", 5]], "l": "blocos do arquivo (10 registros cada)"}], [{"i": [["127", "", 7]], "l": "chave procurada"}]],
      "stack": "main"
    },
    {
      "line": 41,
      "caption": "Busca sequencial: começamos no primeiro bloco e vamos lendo um bloco de cada vez, até achar a chave 127.",
      "vars": {},
      "rows": [[{"s": 0, "n": 4, "i": [["0", "", 2], ["1", "", 3], ["2", "", 4], ["3", "", 5]], "l": "blocos do arquivo (10 registros cada)"}], [{"i": [["127", "", 7]], "l": "chave procurada"}]],
      "stack": "main"
    },
    {
      "line": 16,
      "caption": "Acesso 1 ao disco: lemos o bloco 0, que vai da chave 100 até a 109. A chave 127 não está aqui. Passamos para o próximo bloco.",
      "vars": {"acessos ao disco": 1},
      "rows": [[{"s": 0, "n": 4, "i": [["0", "c", 2], ["1", "", 3], ["2", "", 4], ["3", "", 5]], "l": "blocos do arquivo (10 registros cada)"}], [{"i": [["127", "", 7]], "l": "chave procurada"}]],
      "stack": "sequencial ← main"
    },
    {
      "line": 16,
      "caption": "Acesso 2 ao disco: lemos o bloco 1, que vai da chave 110 até a 119. A chave 127 não está aqui. Passamos para o próximo bloco.",
      "vars": {"acessos ao disco": 2},
      "rows": [[{"s": 0, "n": 4, "i": [["0", "", 2], ["1", "c", 3], ["2", "", 4], ["3", "", 5]], "l": "blocos do arquivo (10 registros cada)"}], [{"i": [["127", "", 7]], "l": "chave procurada"}]],
      "stack": "sequencial ← main"
    },
    {
      "line": 16,
      "caption": "Acesso 3 ao disco: lemos o bloco 2, que vai da chave 120 até a 129. A chave 127 está neste bloco. Vamos procurar dentro dele.",
      "vars": {"acessos ao disco": 3},
      "rows": [[{"s": 0, "n": 4, "i": [["0", "", 2], ["1", "", 3], ["2", "c", 4], ["3", "", 5]], "l": "blocos do arquivo (10 registros cada)"}], [{"i": [["127", "", 7]], "l": "chave procurada"}]],
      "stack": "sequencial ← main"
    },
    {
      "line": 18,
      "caption": "Achamos! A chave 127 é o registro 7 do bloco 2. A busca sequencial precisou de 3 acessos ao disco.",
      "vars": {"acessos ao disco": 3},
      "rows": [[{"s": 0, "n": 4, "i": [["0", "", 2], ["1", "", 3], ["2", "p", 4], ["3", "", 5]], "l": "blocos do arquivo (10 registros cada)"}], [{"i": [["127", "", 7]], "l": "chave procurada"}]],
      "stack": "sequencial ← main"
    },
    {
      "line": 44,
      "caption": "Acesso direto: já sabemos a posição (RRN) do registro: 27. Falta descobrir em que bloco ele está.",
      "vars": {},
      "rows": [[{"s": 0, "n": 4, "i": [["0", "", 2], ["1", "", 3], ["2", "", 4], ["3", "", 5]], "l": "blocos do arquivo (10 registros cada)"}], [{"i": [["27", "", 5]], "l": "RRN procurado"}]],
      "stack": "main"
    },
    {
      "line": 28,
      "caption": "bloco = 27 / 10 = 2 e posição dentro do bloco = 27 mod 10 = 7. Com essa conta, o fseek vai direto ao bloco 2.",
      "vars": {},
      "rows": [[{"s": 0, "n": 4, "i": [["0", "", 2], ["1", "", 3], ["2", "c", 4], ["3", "", 5]], "l": "blocos do arquivo (10 registros cada)"}], [{"i": [["27", "", 5]], "l": "RRN procurado"}]],
      "stack": "direto ← main"
    },
    {
      "line": 31,
      "caption": "Lemos só o bloco 2: 1 acesso. O registro 27 tem a chave 127. A busca sequencial gastou 3 acessos, e o acesso direto, só 1. Em um arquivo maior, a diferença seria muito maior.",
      "vars": {"acessos ao disco": 1},
      "rows": [[{"s": 0, "n": 4, "i": [["0", "", 2], ["1", "", 3], ["2", "p", 4], ["3", "", 5]], "l": "blocos do arquivo (10 registros cada)"}], [{"i": [["27", "", 5]], "l": "RRN procurado"}]],
      "stack": "direto ← main"
    }
  ]
}
```

## Teste rápido

```quiz
{
  "question": "Um arquivo de registros de tamanho fixo (sem cabeçalho) tem registros de 100 bytes. Em qual byte começa o registro de RRN 7?",
  "options": [
    { "text": "Byte 600", "correct": false },
    { "text": "Byte 700", "correct": true },
    { "text": "Byte 800", "correct": false }
  ],
  "correctFeedback": "✅ Correto! byte offset = 7 × 100 = 700 (o RRN começa em 0).",
  "incorrectFeedback": "❌ Ainda não. Sem cabeçalho, byte offset = RRN × tamanho = 7 × 100."
}
```

```quiz
{
  "question": "Em um arquivo ordenado por chave, qual técnica reduz bastante o número de acessos em uma busca?",
  "options": [
    { "text": "Busca sequencial a partir do fim", "correct": false },
    { "text": "Busca binária", "correct": true },
    { "text": "Copiar o arquivo inteiro para a RAM a cada consulta", "correct": false }
  ],
  "correctFeedback": "✅ Correto! A busca binária descarta metade dos registros a cada passo: cerca de log₂ n acessos.",
  "incorrectFeedback": "❌ Ainda não. Como o arquivo está ordenado, dá para descartar metade dos blocos a cada leitura: é a busca binária."
}
```
