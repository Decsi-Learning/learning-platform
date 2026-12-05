## Exercícios de fixação — Registros de tamanho fixo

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
