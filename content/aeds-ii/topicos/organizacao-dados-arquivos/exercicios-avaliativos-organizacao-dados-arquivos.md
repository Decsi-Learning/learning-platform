## Exercícios avaliativos — Organização de dados em arquivos

Resolva os **6 exercícios interativos** (eles mostram a resolução quando você acerta) e marque as **3 questões de múltipla escolha**. O botão para avançar só libera depois que todas as questões de marcar forem respondidas.

## Exercícios interativos

```desafio
{
  "tipo": "classificar",
  "title": "1. Qual campo pode ser chave primária?",
  "enunciado": "Uma biblioteca guarda código, título, autor e ano de cada livro em um único arquivo.",
  "opcoes": [
    "Boa chave primária",
    "Só chave secundária"
  ],
  "itens": [
    {
      "texto": "Código do livro (diferente para cada livro)",
      "resposta": 0,
      "dica": "Identifica um único registro."
    },
    {
      "texto": "Título",
      "resposta": 1,
      "dica": "Dois livros podem ter o mesmo título."
    },
    {
      "texto": "Autor",
      "resposta": 1,
      "dica": "Um autor tem vários livros."
    },
    {
      "texto": "Ano de publicação",
      "resposta": 1,
      "dica": "Muitos livros saem no mesmo ano."
    }
  ],
  "resolucao": [
    "Chave **primária** identifica **um** registro: só o código serve. Título, autor e ano se repetem, então são chaves **secundárias**."
  ]
}
```

```desafio
{
  "tipo": "calculo",
  "title": "2. Blocos e acessos de uma busca sequencial",
  "enunciado": "Um arquivo tem **2000 registros** e cada bloco comporta **8 registros**. A busca é sequencial por um registro que existe, com qualquer posição igualmente provável.",
  "campos": [
    {
      "rotulo": "Blocos que o arquivo ocupa",
      "resposta": 250,
      "unidade": "blocos",
      "dicas": [
        {
          "valor": 16000,
          "texto": "16 000 é 2000 × 8. Para achar os blocos, divida os registros por 8."
        }
      ]
    },
    {
      "rotulo": "Acessos no pior caso",
      "resposta": 250,
      "unidade": "acessos",
      "dicas": [
        {
          "valor": 2000,
          "texto": "O acesso é por bloco, não por registro."
        }
      ]
    },
    {
      "rotulo": "Acessos em média",
      "resposta": 125,
      "unidade": "acessos",
      "dicas": [
        {
          "valor": 250,
          "texto": "250 é o pior caso. Em média, acha na metade do caminho."
        }
      ]
    }
  ],
  "resolucao": [
    "Blocos = 2000 / 8 = **250**. Cada acesso traz um bloco inteiro.",
    "No pior caso lê os 250 blocos. Em média, lê a metade: **125 acessos**."
  ]
}
```

```desafio
{
  "tipo": "calculo",
  "title": "3. Blocagem",
  "enunciado": "Caso A: blocos de **1024 bytes** e registros de **100 bytes**. Caso B: blocos de **1000 bytes**, registros de **300 bytes** e **1000 registros**. Organização **não espalhada** nos dois.",
  "campos": [
    {
      "rotulo": "Caso A: fator de blocagem",
      "resposta": 10,
      "unidade": "registros",
      "dicas": [
        {
          "valor": 10.24,
          "texto": "Só contam registros inteiros: arredonde para baixo."
        }
      ]
    },
    {
      "rotulo": "Caso A: sobra por bloco",
      "resposta": 24,
      "unidade": "bytes",
      "dicas": [
        {
          "valor": 1000,
          "texto": "1000 bytes é o que os registros ocupam. A sobra é o resto do bloco."
        }
      ]
    },
    {
      "rotulo": "Caso B: blocos do arquivo",
      "resposta": 334,
      "unidade": "blocos",
      "dicas": [
        {
          "valor": 300,
          "texto": "Cabem 3 registros por bloco (3 × 300 = 900). Divida 1000 por 3 e arredonde para cima."
        }
      ]
    }
  ],
  "resolucao": [
    "Caso A: `bfr = ⌊1024 / 100⌋ = 10` e a sobra é 1024 − 1000 = **24 bytes**.",
    "Caso B: `bfr = ⌊1000 / 300⌋ = 3`. Blocos = ⌈1000 / 3⌉ = **334** (o último bloco, com 1 registro, também conta)."
  ]
}
```

```desafio
{
  "tipo": "calculo",
  "title": "4. Texto ou binário: quantos bytes?",
  "enunciado": "O número `123456789` é gravado em um arquivo de **texto** (1 byte por dígito) e em um arquivo **binário** (inteiro de 4 bytes).",
  "campos": [
    {
      "rotulo": "No arquivo de texto",
      "resposta": 9,
      "unidade": "bytes",
      "dicas": [
        {
          "valor": 4,
          "texto": "4 bytes é o tamanho do inteiro binário. No texto, cada dígito é um caractere."
        }
      ]
    },
    {
      "rotulo": "No arquivo binário",
      "resposta": 4,
      "unidade": "bytes",
      "dicas": [
        {
          "valor": 9,
          "texto": "No binário, o número inteiro cabe em um `int` de 4 bytes."
        }
      ]
    }
  ],
  "resolucao": [
    "Texto: 9 dígitos × 1 byte = **9 bytes**. Binário: um inteiro de **4 bytes**. O binário é mais compacto, mas não dá para ler no bloco de notas."
  ]
}
```

```desafio
{
  "tipo": "classificar",
  "title": "5. Qual organização usar?",
  "enunciado": "Um sistema consulta o cadastro de clientes pelo CPF milhares de vezes por dia. Para cada situação, escolha a solução.",
  "opcoes": [
    "Sequencial",
    "Índice ou hash"
  ],
  "itens": [
    {
      "texto": "Consulta de um cliente pelo CPF, milhares de vezes por dia",
      "resposta": 1,
      "dica": "Muitas consultas pontuais."
    },
    {
      "texto": "Relatório mensal que lê todos os clientes em ordem",
      "resposta": 0,
      "dica": "Vai ler tudo de qualquer jeito."
    },
    {
      "texto": "Resposta em 1 ou 2 acessos, mesmo com milhões de registros",
      "resposta": 1
    },
    {
      "texto": "Arquivo de log lido uma vez por dia, do início ao fim",
      "resposta": 0
    }
  ],
  "resolucao": [
    "Para consultas pontuais em arquivos grandes, **índice** ou **hash** dão poucos acessos. Quando todos os registros serão lidos de qualquer forma, o acesso **sequencial** é o ideal."
  ]
}
```

```desafio
{
  "tipo": "ordem",
  "title": "6. Pular direto para o registro de RRN k",
  "enunciado": "O arquivo binário tem registros de tamanho fixo e um cabeçalho. Coloque os passos na ordem.",
  "passos": [
    "Ler o cabeçalho para descobrir o tamanho do registro.",
    "Calcular o byte offset: cabeçalho + RRN × tamanho.",
    "Posicionar o ponteiro nesse byte com `fseek`.",
    "Ler o registro com `fread`."
  ],
  "resolucao": [
    "Sem o tamanho do registro (cabeçalho) não dá para calcular o offset; sem o offset não dá para posicionar o ponteiro; só então se lê o registro."
  ]
}
```

## Questões de marcar

```quiz
{
  "question": "Um arquivo binário tem registros de 100 bytes e um cabeçalho com o tamanho do registro e a quantidade de registros. O que pode dar errado se o cabeçalho for apagado?",
  "options": [
    { "text": "Nada: o programa descobre sozinho o tamanho do registro", "correct": false },
    { "text": "O arquivo deixa de existir no disco", "correct": false },
    { "text": "O programa não sabe onde os registros começam nem o tamanho deles, e pode misturar campos de registros diferentes", "correct": true }
  ],
  "correctFeedback": "✅ Correto! Sem o cabeçalho, supor um tamanho errado corta os registros no lugar errado e produz dados sem sentido.",
  "incorrectFeedback": "❌ Ainda não. Os bytes continuam no disco, mas sem o cabeçalho o programa não sabe como dividi-los em registros."
}
```

```quiz
{
  "question": "A regra da forma canônica é \"letras maiúsculas\". Qual é a forma canônica de \"ana souza\" e por que ela é necessária?",
  "options": [
    { "text": "ana souza; a forma canônica não altera a chave", "correct": false },
    { "text": "ANA SOUZA; sem ela, \"ana souza\" e \"ANA SOUZA\" seriam chaves diferentes e a pesquisa falharia", "correct": true },
    { "text": "Ana Souza; serve só para o nome ficar mais bonito na tela", "correct": false }
  ],
  "correctFeedback": "✅ Correto! A chave é convertida para a forma canônica antes da pesquisa, e o arquivo também a guarda assim.",
  "incorrectFeedback": "❌ Ainda não. A forma canônica aplica a regra (aqui, maiúsculas). Sem ela, a mesma chave escrita de jeitos diferentes não seria encontrada."
}
```

```quiz
{
  "question": "Precisamos pular direto para o k-ésimo registro de um arquivo cujos registros têm tamanhos diferentes. O que usar?",
  "options": [
    { "text": "Um índice com o byte offset de cada registro", "correct": true },
    { "text": "A conta cabeçalho + RRN × tamanho do registro", "correct": false },
    { "text": "Uma busca sequencial, porque os tamanhos variam", "correct": false }
  ],
  "correctFeedback": "✅ Correto! Com tamanho variável não há fórmula com RRN, mas o índice diz em que byte cada registro começa.",
  "incorrectFeedback": "❌ Ainda não. A conta com RRN exige registros do mesmo tamanho. A busca sequencial funciona, mas não pula direto ao registro. O índice de offsets resolve."
}
```
