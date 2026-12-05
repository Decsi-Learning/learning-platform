## Exercícios avaliativos — Registros de tamanho fixo

Cada exercício é interativo: digite, arraste ou clique e depois use **Verificar**. Se acertar, a **resolução aparece na hora**. Se errar, você recebe uma dica (sem entregar a resposta) e pode tentar de novo.

## Exercícios

### Exercício 1: onde começa o registro

```desafio
{
  "tipo": "calculo",
  "dica": "Digite só o número. Se errar, você recebe uma dica e pode tentar de novo.",
  "enunciado": "O arquivo tem **cabeçalho de 8 bytes** e **registros de 70 bytes**. Os RRN começam em zero.",
  "figura": {
    "tipo": "rrn",
    "cab": 8,
    "tam": 70,
    "n": 8,
    "rrn": 5,
    "legenda": "O registro de RRN 5 (primeira pergunta) fica destacado."
  },
  "campos": [
    {
      "rotulo": "Em que byte começa o registro de RRN 5?",
      "resposta": 358,
      "unidade": "byte",
      "dicas": [
        {
          "valor": 350,
          "texto": "Faltou somar o cabeçalho de 8 bytes."
        },
        {
          "valor": 428,
          "texto": "Antes do RRN 5 existem 5 registros (R0 a R4), não 6."
        }
      ]
    },
    {
      "rotulo": "E o registro de RRN 199?",
      "resposta": 13938,
      "unidade": "byte",
      "dicas": [
        {
          "valor": 13930,
          "texto": "Faltou somar o cabeçalho."
        },
        {
          "valor": 14008,
          "texto": "Esse é o fim do arquivo. Antes do RRN 199 há 199 registros."
        }
      ]
    },
    {
      "rotulo": "Qual o tamanho total do arquivo com 200 registros?",
      "resposta": 14008,
      "unidade": "bytes",
      "dicas": [
        {
          "valor": 14000,
          "texto": "Faltou o cabeçalho."
        }
      ]
    }
  ],
  "resolucao": [
    "`offset = cabeçalho + RRN × tamanho`.",
    "RRN 5: 8 + 5 × 70 = **358**. RRN 199: 8 + 199 × 70 = **13 938**. Total: 8 + 200 × 70 = **14 008** bytes.",
    "Repare: o registro 199 termina em 13 938 + 70 = 14 008, exatamente no fim do arquivo."
  ]
}
```

### Exercício 2: quantos registros tem o arquivo

```desafio
{
  "tipo": "calculo",
  "enunciado": "O cabeçalho tem **4 bytes** e cada registro tem **70 bytes**. Com `fseek` até o fim, `ftell` devolve **7 004**.",
  "campos": [
    {
      "rotulo": "Quantos registros o arquivo guarda?",
      "resposta": 100,
      "unidade": "registros",
      "dicas": [
        {
          "valor": 101,
          "texto": "Tire o cabeçalho antes de dividir: (7 004 − 4) ÷ 70."
        }
      ]
    },
    {
      "rotulo": "Qual o RRN do último registro?",
      "resposta": 99,
      "unidade": "",
      "dicas": [
        {
          "valor": 100,
          "texto": "100 é o RRN do próximo registro a ser inserido. O RRN começa em 0."
        }
      ]
    }
  ],
  "resolucao": [
    "Quantidade = (tamanho do arquivo − cabeçalho) ÷ tamanho do registro = (7 004 − 4) ÷ 70 = **100**.",
    "Como o RRN começa em zero, o último é o **99**. Um registro novo, no fim, receberia o RRN 100."
  ]
}
```

### Exercício 3: o sizeof surpreende

```desafio
{
  "tipo": "calculo",
  "enunciado": "Struct com `int` de 4 bytes (alinhado em múltiplos de 4): `struct Item { char tipo; int codigo; char sigla[3]; };`",
  "figura": {
    "tipo": "struct",
    "campos": [
      {
        "decl": "char tipo",
        "bytes": 1,
        "align": 1
      },
      {
        "decl": "int codigo",
        "bytes": 4,
        "align": 4
      },
      {
        "decl": "char sigla[3]",
        "bytes": 3,
        "align": 1
      }
    ],
    "legenda": "Os quadrados vermelhos (pad) são preenchimento."
  },
  "campos": [
    {
      "rotulo": "Quanto vale a soma dos tamanhos dos campos?",
      "resposta": 8,
      "unidade": "bytes"
    },
    {
      "rotulo": "Quanto vale sizeof(struct Item)?",
      "resposta": 12,
      "unidade": "bytes",
      "dicas": [
        {
          "valor": 8,
          "texto": "O compilador acrescenta preenchimento. Onde o int pode começar?"
        }
      ]
    }
  ],
  "resolucao": [
    "Soma: 1 + 4 + 3 = 8 bytes.",
    "`tipo` ocupa o byte 0; o `int` precisa começar num múltiplo de 4, então entram **3 bytes de preenchimento**. `sigla` termina no byte 10 e o tamanho total precisa ser múltiplo de 4: mais **1 byte** no fim. Resultado: **12**."
  ]
}
```

### Exercício 4: arrume a struct

```desafio
{
  "tipo": "struct",
  "dica": "Use ↑ e ↓ e veja a faixa de memória mudar.",
  "enunciado": "Reordene os campos da mesma struct para que o `sizeof` caia para **8 bytes**.",
  "campos": [
    {
      "decl": "char tipo",
      "bytes": 1,
      "align": 1
    },
    {
      "decl": "int codigo",
      "bytes": 4,
      "align": 4
    },
    {
      "decl": "char sigla[3]",
      "bytes": 3,
      "align": 1
    }
  ],
  "meta": 8,
  "resolucao": [
    "Com o `int` primeiro, ele já começa no byte 0, e `tipo` e `sigla` ocupam os bytes seguintes: 4 + 1 + 3 = 8, sem preenchimento.",
    "Regra prática: campos de **maior alinhamento primeiro**. Em milhões de registros, 4 bytes a menos por registro fazem diferença."
  ]
}
```

### Exercício 5: veja a blocagem

```desafio
{
  "tipo": "calculo",
  "dica": "Organização não espalhada: nenhum registro é dividido entre blocos.",
  "enunciado": "Blocos de **300 bytes**, registros de **80 bytes**, arquivo com **10 registros**.",
  "figura": {
    "tipo": "blocos",
    "bloco": 300,
    "registro": 80,
    "registros": 10,
    "espalhada": false,
    "legenda": "Cada linha é um bloco; a parte listrada é a sobra."
  },
  "campos": [
    {
      "rotulo": "Fator de bloco (registros por bloco)",
      "resposta": 3,
      "unidade": "",
      "dicas": [
        {
          "valor": 4,
          "texto": "300 ÷ 80 = 3,75. Na não espalhada o registro não pode ser cortado: arredonde para baixo."
        }
      ]
    },
    {
      "rotulo": "Sobra em cada bloco",
      "resposta": 60,
      "unidade": "bytes",
      "dicas": [
        {
          "valor": 20,
          "texto": "Sobra = 300 − (registros por bloco × 80)."
        }
      ]
    },
    {
      "rotulo": "Número de blocos do arquivo",
      "resposta": 4,
      "unidade": "blocos",
      "dicas": [
        {
          "valor": 3,
          "texto": "10 ÷ 3 = 3,33. Sobra um registro, que precisa de mais um bloco."
        }
      ]
    }
  ],
  "resolucao": [
    "Fator de bloco = ⌊300 ÷ 80⌋ = **3**. Sobra = 300 − 3 × 80 = **60 bytes**. Blocos = ⌈10 ÷ 3⌉ = **4**.",
    "O último bloco tem só 1 registro, mas ocupa um bloco inteiro."
  ]
}
```

### Exercício 6: blocagem com números reais

```desafio
{
  "tipo": "calculo",
  "enunciado": "Blocos de **2 048 bytes**, registros de **100 bytes**, arquivo com **10 000 registros**.",
  "campos": [
    {
      "rotulo": "Fator de bloco",
      "resposta": 20,
      "unidade": ""
    },
    {
      "rotulo": "Sobra por bloco (não espalhada)",
      "resposta": 48,
      "unidade": "bytes"
    },
    {
      "rotulo": "Blocos na organização não espalhada",
      "resposta": 500,
      "unidade": "blocos"
    },
    {
      "rotulo": "Blocos na organização espalhada",
      "resposta": 489,
      "unidade": "blocos",
      "dicas": [
        {
          "valor": 488,
          "texto": "1 000 000 ÷ 2 048 = 488,3. Arredonde para cima."
        }
      ]
    }
  ],
  "resolucao": [
    "Fator = ⌊2 048 ÷ 100⌋ = 20. Sobra = 2 048 − 2 000 = 48. Blocos = 10 000 ÷ 20 = **500**.",
    "Espalhada: 10 000 × 100 = 1 000 000 bytes ÷ 2 048 = 488,3, ou seja, **489** blocos. A economia custa registros divididos entre dois blocos (duas leituras)."
  ]
}
```

### Exercício 7: dimensione os campos

```desafio
{
  "tipo": "campos",
  "dica": "Arraste os controles de tamanho e observe os quadradinhos.",
  "enunciado": "Ajuste o tamanho de cada campo para que **nenhum valor seja cortado** e **quase nada seja desperdiçado** (no máximo 2 bytes sem uso no maior valor). Letras acentuadas ocupam 2 bytes.",
  "campos": [
    {
      "nome": "nome",
      "valores": [
        "Ana Souza",
        "João Pedro de Albuquerque",
        "Maria Aparecida dos Santos"
      ],
      "bytes": 40
    },
    {
      "nome": "curso",
      "valores": [
        "Direito",
        "Engenharia de Computação",
        "Sistemas"
      ],
      "bytes": 30
    },
    {
      "nome": "cidade",
      "valores": [
        "Ouro Preto",
        "São João del-Rei",
        "Belo Horizonte"
      ],
      "bytes": 30
    }
  ],
  "folga": 2,
  "resolucao": [
    "Os tamanhos certos seguem o **maior valor esperado**, contado em bytes: nome 26, curso 26 (`ç` e `ã` valem 2 bytes cada) e cidade 18.",
    "Menos que isso corta dados; muito mais vira fragmentação interna em todos os registros."
  ]
}
```

### Exercício 8: quanto se desperdiça

```desafio
{
  "tipo": "calculo",
  "enunciado": "Cadastro com **50 000 registros**. O campo `nome` tem 40 bytes e os nomes têm, em média, 12 caracteres. O campo `curso` tem 20 bytes e os cursos têm, em média, 9 caracteres.",
  "campos": [
    {
      "rotulo": "Bytes desperdiçados por registro (nome + curso)",
      "resposta": 39,
      "unidade": "bytes",
      "dicas": [
        {
          "valor": 28,
          "texto": "28 é só o nome. Some também o desperdício do curso."
        }
      ]
    },
    {
      "rotulo": "Bytes desperdiçados no arquivo todo",
      "resposta": 1950000,
      "unidade": "bytes"
    }
  ],
  "resolucao": [
    "nome: 40 − 12 = 28. curso: 20 − 9 = 11. Total: **39 bytes** por registro.",
    "39 × 50 000 = **1 950 000 bytes**, cerca de 1,95 MB. Para reduzir: campos mais próximos do maior valor esperado ou registros de tamanho variável (próximo tópico)."
  ]
}
```

### Exercício 9: atualizando um registro

```desafio
{
  "tipo": "ordem",
  "dica": "Cabeçalho de 16 bytes, registros de 64 bytes, atualizar o RRN 7.",
  "enunciado": "Coloque os passos na ordem certa para alterar um campo do registro de **RRN 7**.",
  "passos": [
    "Calcular o offset: 16 + 7 × 64 = 464",
    "Posicionar com `fseek(f, 464, SEEK_SET)`",
    "Ler o registro com `fread` para uma variável",
    "Alterar o campo desejado na variável",
    "Posicionar de novo com `fseek(f, 464, SEEK_SET)`",
    "Gravar os 64 bytes com `fwrite`"
  ],
  "resolucao": [
    "O `fread` avança a posição do arquivo, por isso é preciso um segundo `fseek` antes do `fwrite`.",
    "Nenhum outro registro é movido: o registro novo tem o mesmo tamanho e ocupa exatamente o mesmo espaço."
  ]
}
```

### Exercício 10: busca binária e RRN

```desafio
{
  "tipo": "calculo",
  "dica": "Dica: 2 elevado a 20 vale 1 048 576.",
  "enunciado": "Arquivo ordenado por matrícula, com **1 000 000 de registros** de tamanho fixo.",
  "campos": [
    {
      "rotulo": "Leituras da busca binária (no máximo)",
      "resposta": 20,
      "unidade": "leituras",
      "dicas": [
        {
          "valor": 19,
          "texto": "2^19 = 524 288, ainda é menos que 1 000 000."
        }
      ]
    },
    {
      "rotulo": "Registros lidos, em média, na busca sequencial",
      "resposta": 500000,
      "unidade": "registros"
    }
  ],
  "resolucao": [
    "A busca binária corta o intervalo ao meio a cada leitura: 2^20 = 1 048 576 ≥ 1 000 000, então bastam **20**. A sequencial lê em média **500 000**.",
    "Ela só funciona bem porque o RRN dá o offset do registro do meio: cabeçalho + RRN × tamanho. Sem tamanho fixo essa conta não existe."
  ]
}
```

### Exercício 11: fixo ou variável?

```desafio
{
  "tipo": "classificar",
  "opcoes": [
    "Tamanho fixo",
    "Tamanho variável"
  ],
  "enunciado": "Qual organização combina melhor com cada arquivo?",
  "itens": [
    {
      "texto": "Leituras de sensor: data, hora e valor numérico.",
      "resposta": 0,
      "dica": "Data, hora e valor têm sempre o mesmo tamanho."
    },
    {
      "texto": "Comentários de usuários, de 0 a 5 000 caracteres.",
      "resposta": 1,
      "dica": "Reservar 5 000 bytes para todos desperdiçaria quase tudo."
    },
    {
      "texto": "Cadastro de alunos: matrícula, nome, curso e cidade, com campos bem dimensionados.",
      "resposta": 0,
      "dica": "Os textos variam pouco; com campos bem dimensionados o desperdício é pequeno."
    }
  ],
  "resolucao": [
    "Sensor: tudo tem tamanho conhecido e igual, quase sem fragmentação interna.",
    "Comentários: o tamanho varia demais; registros variáveis (ou guardar o texto à parte) são melhores.",
    "Cadastro: serve tamanho fixo pela simplicidade e pelo acesso direto, desde que os campos de texto não variem muito."
  ]
}
```

## Exercícios com gabarito

Resolva os exercícios abaixo e abra o gabarito de cada um para conferir. Eles incluem inserção, remoção e compactação.

```exercicio
{
  "title": "Exercício 12: calculando a posição",
  "statement": "Um arquivo tem cabeçalho de 32 bytes e registros de 64 bytes. Em que byte do arquivo começam os registros de RRN 0, 7 e 250?",
  "answer": "Use deslocamento = 32 + RRN x 64.\n\nRRN 0: 32 + 0 = 32.\nRRN 7: 32 + 7 x 64 = 32 + 448 = 480.\nRRN 250: 32 + 250 x 64 = 32 + 16000 = 16032."
}
```

```exercicio
{
  "title": "Exercício 13: desperdício de espaço",
  "statement": "Cada registro de um arquivo ocupa 100 bytes, mas em média só 62 bytes têm dados de verdade. O arquivo tem 1 000 000 de registros (ignore o cabeçalho).\n\na) Qual o tamanho do arquivo?\nb) Quantos bytes são fragmentação interna?\nc) Qual a porcentagem de desperdício?",
  "answer": "a) 1 000 000 x 100 = 100 000 000 bytes (cerca de 100 MB).\n\nb) Em cada registro sobram 100 - 62 = 38 bytes. Total: 1 000 000 x 38 = 38 000 000 bytes (cerca de 38 MB).\n\nc) 38 / 100 = 38% do arquivo é espaço não aproveitado."
}
```

```exercicio
{
  "title": "Exercício 14: simulando a pilha de livres",
  "statement": "Um arquivo tem 5 registros (RRN 0 a 4) em uso e topoLivres = -1. Execute em ordem: remover RRN 1, remover RRN 3, remover RRN 0, inserir X, inserir Y, inserir Z.\n\na) Qual a lista de livres depois das três remoções?\nb) Em qual RRN cada registro novo (X, Y, Z) é gravado?\nc) Quanto vale topoLivres no final?",
  "answer": "Depois de remover o 1: topo = 1 (1 -> fim).\nDepois de remover o 3: topo = 3 (3 -> 1 -> fim).\nDepois de remover o 0: topo = 0 (0 -> 3 -> 1 -> fim).\n\na) Lista de livres: 0 -> 3 -> 1 -> fim.\n\nb) X ocupa o topo, RRN 0, e o topo passa a ser 3. Y ocupa o RRN 3, e o topo passa a ser 1. Z ocupa o RRN 1, e o topo passa a ser -1.\n\nc) topoLivres = -1. O arquivo continua com 5 registros, sem crescer, pois todas as inserções reaproveitaram buracos."
}
```

```exercicio
{
  "title": "Exercício 15: por que não apagar de verdade?",
  "statement": "Em um arquivo de registros fixos, outra tabela guarda o RRN de cada aluno para consultas rápidas. Um colega propõe remover um registro do meio do arquivo copiando todos os registros seguintes uma posição para trás. Cite dois problemas dessa ideia.",
  "answer": "1) Custo: se o arquivo tem milhões de registros, é preciso ler e reescrever todos os que vêm depois do removido, o que significa muitos acessos ao disco para apagar um único registro.\n\n2) Referências quebradas: todos os registros seguintes mudam de RRN. A outra tabela passaria a apontar para o registro errado, a menos que fosse toda atualizada também.\n\nCom a remoção lógica e a lista de livres, nenhum RRN muda e a remoção custa só uma escrita no registro e uma no cabeçalho."
}
```

```exercicio
{
  "title": "Exercício 16: o RRN e a busca por nome",
  "statement": "Um arquivo de registros fixos permite buscar um aluno pelo RRN com um único acesso. Isso também vale para buscar um aluno pelo NOME? Explique e diga como seria possível acelerar essa busca.",
  "answer": "Não. O RRN dá a posição do registro, não o nome. Para achar um aluno pelo nome sem ter o RRN, é preciso varrer o arquivo, comparando o nome de cada registro, no pior caso lendo todos os blocos.\n\nPara acelerar, criamos um índice: uma estrutura auxiliar que relaciona cada nome ao RRN do registro (por exemplo, uma árvore B ou uma tabela hash). Consultamos o índice para obter o RRN e então fazemos o acesso direto, que custa um acesso ao arquivo de dados."
}
```

```exercicio
{
  "title": "Exercício 17: registros em blocos",
  "statement": "O registro funcionario tem 68 bytes e os blocos do disco têm 512 bytes (organização não espalhada, arquivo sem cabeçalho).\n\na) Qual o fator de blocagem e quanto sobra em cada bloco?\nb) Em que bloco e em que byte do arquivo começa o registro de RRN 10?\nc) Quantos blocos ocupa um arquivo com 1000 registros?",
  "answer": "a) bfr = piso(512 / 68) = piso(7,53) = 7. Os 7 registros ocupam 476 bytes e sobram 512 - 476 = 36 bytes.\n\nb) Bloco = piso(10 / 7) = 1 (contado de 0). Dentro do bloco, o byte é (10 mod 7) x 68 = 3 x 68 = 204. No arquivo: 1 x 512 + 204 = 716.\n\nc) teto(1000 / 7) = teto(142,86) = 143 blocos."
}
```

```exercicio
{
  "title": "Exercício 18: compactação",
  "statement": "Um arquivo tem 10 registros (RRN 0 a 9). Os registros de RRN 2, 3 e 7 foram removidos. Depois executa-se a compactação por cópia.\n\na) Quantos registros tem o arquivo novo?\nb) Qual o novo RRN do registro que era o de RRN 8? E o do RRN 4?\nc) Quanto vale topoLivres no arquivo novo?\nd) Que problema pode surgir para quem guardou o RRN antigo em outro arquivo?",
  "answer": "a) 10 - 3 = 7 registros.\n\nb) Ficam os registros 0, 1, 4, 5, 6, 8 e 9, que viram 0, 1, 2, 3, 4, 5 e 6. Portanto o RRN 8 vira 5 e o RRN 4 vira 2.\n\nc) topoLivres = -1, pois não há mais registros removidos.\n\nd) O RRN antigo passa a apontar para outro registro (ou para fora do arquivo). Por isso, índices e referências guardadas precisam ser atualizados na compactação."
}
```
