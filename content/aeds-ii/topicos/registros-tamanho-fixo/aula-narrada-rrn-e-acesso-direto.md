```aula-narrada
{
  "tema": "RRN e acesso direto",
  "config": {
    "personagem": "Rafael Alexandre",
    "arquitetura": "avatarLive",
    "maxSlides": 30,
    "charsPorSegundo": 14.5,
    "duracaoAlvoClipe": 24,
    "glossarioPronuncia": {
      "AEDS 2": "AÉDIS dois",
      "RRN": "érre érre ene",
      "sizeof": "sáize óf",
      "memset": "mem set",
      "fseek": "éfe síque",
      "fread": "éfe ríd",
      "fwrite": "éfe ráite",
      "UTF-8": "ú éfe tê oito",
      "O(1)": "ó de um"
    },
    "audioSubdir": "rrn-e-acesso-direto"
  },
  "slides": [
    {
      "id": "s01",
      "fase": "conceito",
      "title": "O arquivo organiza registros em sequência",
      "layout": "conceito",
      "body": "Módulo 3 · Cabeçalho seguido por registros numerados",
      "visual": {
        "pontos": [
          "Um cabeçalho pode guardar quantidade e tamanho dos registros.",
          "Depois do cabeçalho vêm R0, R1, R2 e assim por diante.",
          "O RRN identifica a posição lógica, iniciando em zero.",
          "O tamanho fixo torna calculável o início de cada registro."
        ]
      },
      "clips": [
        {
          "speech": "No arquivo, o cabeçalho pode registrar a quantidade e o tamanho dos registros. Em seguida aparecem os registros em ordem: zero, um, dois. O RRN, número relativo do registro, identifica essa posição e começa em zero.",
          "durationSeconds": 17,
          "avatarLive": true,
          "audio": "audio/rrn-e-acesso-direto/s01-c1.mp3",
          "words": "audio/rrn-e-acesso-direto/s01-c1.words.json",
          "card": {
            "titulo": "Organização física",
            "itens": [
              "Cabeçalho",
              "R0 → R1 → R2",
              "RRN começa em 0"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Cabeçalho descreve o arquivo",
              "nota": "Quantidade e tamanho",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 5.4,
              "pose": "point",
              "text": "Registros seguem em ordem",
              "nota": "R0, R1, R2...",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 10.4,
              "pose": "think",
              "text": "RRN é posição, não chave",
              "nota": "A contagem começa em zero",
              "item": 2,
              "linhas": [
                3,
                4
              ]
            }
          ]
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s02",
      "fase": "conceito",
      "title": "A posição depende do cabeçalho",
      "layout": "comparativo",
      "body": "Módulo 3 · Deslocamento em bytes a partir do início do arquivo",
      "visual": {
        "colunas": [
          "Parte",
          "Tamanho",
          "Início"
        ],
        "linhas": [
          [
            "Cabeçalho",
            "8 bytes",
            "0"
          ],
          [
            "Registro R0",
            "70 bytes",
            "8"
          ],
          [
            "Registro R1",
            "70 bytes",
            "78"
          ],
          [
            "Registro R3",
            "70 bytes",
            "218"
          ]
        ]
      },
      "clips": [
        {
          "speech": "O cabeçalho ocupa os primeiros oito bytes. Depois, cada registro ocupa setenta. Assim, R0 começa no byte oito e R1 no byte setenta e oito. O registro três começa no byte duzentos e dezoito.",
          "durationSeconds": 16,
          "avatarLive": true,
          "audio": "audio/rrn-e-acesso-direto/s02-c1.mp3",
          "words": "audio/rrn-e-acesso-direto/s02-c1.words.json",
          "card": {
            "titulo": "Arquivo em bytes",
            "itens": [
              "Cabeçalho: 8 B",
              "R0: byte 8",
              "R1: byte 78",
              "R3: byte 218"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "O cabeçalho vem primeiro",
              "nota": "Ocupa oito bytes",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 7.6,
              "pose": "point",
              "text": "R0 começa no byte 8",
              "nota": "Cabeçalho de 8 bytes",
              "item": 1,
              "linhas": [
                2,
                3
              ]
            },
            {
              "t": 9.6,
              "pose": "think",
              "text": "R1 começa no byte 78",
              "nota": "Cada registro ocupa 70 bytes",
              "item": 2,
              "linhas": [
                4,
                4
              ]
            },
            {
              "t": 12,
              "pose": "point",
              "text": "R3 começa no byte 218",
              "nota": "Cabeçalho + 3 × 70 bytes",
              "item": 3,
              "linhas": [
                1,
                4
              ]
            }
          ]
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s03",
      "fase": "conceito",
      "title": "Acesso direto calcula o deslocamento",
      "layout": "conceito",
      "body": "Módulo 4 · Fórmula para localizar um RRN",
      "visual": {
        "pontos": [
          "offset = tamanho do cabeçalho + RRN × tamanho do registro",
          "RRN identifica qual registro queremos.",
          "Tamanho fixo permite saltar sem ler os anteriores.",
          "O cálculo do deslocamento é O(1) em relação ao RRN."
        ]
      },
      "clips": [
        {
          "speech": "A fórmula do deslocamento soma o tamanho do cabeçalho ao RRN multiplicado pelo tamanho do registro. Como o tamanho é fixo, calculamos a posição sem ler os registros anteriores. O cálculo é ó de um em relação ao número do registro.",
          "durationSeconds": 17,
          "avatarLive": true,
          "audio": "audio/rrn-e-acesso-direto/s03-c1.mp3",
          "words": "audio/rrn-e-acesso-direto/s03-c1.words.json",
          "card": {
            "titulo": "Cálculo do offset",
            "itens": [
              "Cabeçalho",
              "RRN × tamanho",
              "Sem ler anteriores",
              "Custo O(1)"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Some o cabeçalho",
              "nota": "Posição inicial dos dados",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 3.4,
              "pose": "point",
              "text": "Multiplique RRN pelo tamanho",
              "nota": "Some o cabeçalho",
              "item": 1,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 7.1,
              "pose": "point",
              "text": "O tamanho fixo permite o salto",
              "nota": "Sem ler os registros anteriores",
              "item": 2,
              "linhas": [
                3,
                4
              ]
            },
            {
              "t": 12.6,
              "pose": "wave",
              "text": "Acesso direto: custo O(1)",
              "nota": "Em relação ao RRN",
              "item": 3,
              "linhas": [
                4,
                4
              ]
            }
          ]
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s04",
      "fase": "conceito",
      "title": "Operações aproveitam posições fixas",
      "layout": "comparativo",
      "body": "Módulo 4 · Buscar, inserir, atualizar e remover",
      "visual": {
        "colunas": [
          "Operação",
          "Procedimento"
        ],
        "linhas": [
          [
            "Buscar",
            "Calcular offset, fseek e fread"
          ],
          [
            "Inserir",
            "Gravar no fim e atualizar quantidade"
          ],
          [
            "Atualizar",
            "Regravar no mesmo lugar"
          ],
          [
            "Remover",
            "Marcar logicamente como removido"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Para buscar, calculamos o deslocamento, posicionamos o arquivo e lemos o registro. Inserções novas podem ir ao fim. Atualizações regravam os mesmos bytes no mesmo lugar. Remoções costumam ser lógicas, preservando as posições seguintes.",
          "durationSeconds": 18,
          "avatarLive": true,
          "audio": "audio/rrn-e-acesso-direto/s04-c1.mp3",
          "words": "audio/rrn-e-acesso-direto/s04-c1.words.json",
          "card": {
            "titulo": "Operações no arquivo",
            "itens": [
              "Busca direta",
              "Inserção no fim",
              "Atualização no lugar",
              "Remoção lógica"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Busca calcula e lê",
              "nota": "fseek seguido de fread",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 5.9,
              "pose": "point",
              "text": "Nova inserção pode ir ao fim",
              "nota": "Atualize a quantidade no cabeçalho",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 8.7,
              "pose": "point",
              "text": "Atualização mantém a posição",
              "nota": "Tamanho novo continua fixo",
              "item": 2,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 12.8,
              "pose": "think",
              "text": "Remoção evita deslocamentos",
              "nota": "Marque o registro",
              "item": 3,
              "linhas": [
                4,
                4
              ]
            }
          ]
        }
      ],
      "durationSeconds": 18
    },
    {
      "id": "s05",
      "fase": "conceito",
      "title": "Buracos podem ser reutilizados",
      "layout": "conceito",
      "body": "Módulo 4 · Remoção lógica e lista de disponíveis",
      "visual": {
        "pontos": [
          "Remover fisicamente deslocaria os registros seguintes.",
          "Uma marca indica que o registro está disponível.",
          "O cabeçalho pode guardar o RRN de um espaço livre.",
          "A lista de disponíveis permite reutilizar esse espaço."
        ]
      },
      "clips": [
        {
          "speech": "Se apagássemos os bytes e deslocássemos os registros seguintes, os RRNs mudariam. Em vez disso, marcamos o registro como removido. Uma lista de disponíveis pode encadear esses espaços para que uma inserção futura os reutilize.",
          "durationSeconds": 17,
          "avatarLive": true,
          "audio": "audio/rrn-e-acesso-direto/s05-c1.mp3",
          "words": "audio/rrn-e-acesso-direto/s05-c1.words.json",
          "card": {
            "titulo": "Reuso de espaços",
            "itens": [
              "Marcação lógica",
              "RRNs preservados",
              "Lista de disponíveis"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Deslocar mudaria os RRNs",
              "nota": "Evite mover registros seguintes",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 6.6,
              "pose": "point",
              "text": "Marque como removido",
              "nota": "Posição continua reservada",
              "item": 1,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 10.7,
              "pose": "point",
              "text": "Reutilize espaços disponíveis",
              "nota": "Cabeçalho aponta para a lista",
              "item": 2,
              "linhas": [
                3,
                4
              ]
            }
          ]
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s06",
      "fase": "exemplo",
      "title": "Acesse o registro pelo RRN",
      "layout": "codigo",
      "body": "Módulo 5 · Valide limites, posicione e leia",
      "visual": {
        "linguagem": "c",
        "trecho": "#include <stdio.h>\n#define CAB 8\ntypedef struct { char nome[30]; } Aluno;\n\nint le(FILE *f, int qtd, int rrn, Aluno *a) {\n    if (!f || !a || rrn < 0 || rrn >= qtd) return 0;\n    long pos = CAB + (long)rrn * (long)sizeof(*a);\n    if (fseek(f, pos, SEEK_SET) != 0) return 0;\n    return fread(a, sizeof(*a), 1, f) == 1;\n}"
      },
      "clips": [
        {
          "speech": "A função recebe o arquivo, a quantidade de registros, o RRN e o destino da leitura. Primeiro valida os ponteiros e os limites. Depois calcula a posição, usa éfe síque e verifica se éfe ríd conseguiu ler um registro completo.",
          "durationSeconds": 17,
          "avatarLive": true,
          "audio": "audio/rrn-e-acesso-direto/s06-c1.mp3",
          "words": "audio/rrn-e-acesso-direto/s06-c1.words.json",
          "card": {
            "titulo": "Leitura direta em C",
            "itens": [
              "Entradas da função",
              "Validar limites",
              "Calcular offset",
              "fseek + fread"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Valide arquivo e destino",
              "nota": "RRN deve estar dentro do limite",
              "item": 0,
              "linhas": [
                5,
                6
              ]
            },
            {
              "t": 6.7,
              "pose": "point",
              "text": "Valide ponteiros e limites",
              "nota": "RRN precisa estar dentro da faixa",
              "item": 1,
              "linhas": [
                6,
                6
              ]
            },
            {
              "t": 9.8,
              "pose": "point",
              "text": "Calcule o deslocamento",
              "nota": "Cabeçalho + RRN × sizeof",
              "item": 2,
              "linhas": [
                7,
                7
              ]
            },
            {
              "t": 11.6,
              "pose": "point",
              "text": "Verifique o resultado da leitura",
              "nota": "fseek e fread podem falhar",
              "item": 3,
              "linhas": [
                8,
                9
              ]
            }
          ]
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s07",
      "fase": "exemplo",
      "title": "Atualize sem mover os vizinhos",
      "layout": "codigo",
      "body": "Módulo 5 · Regrave exatamente no mesmo offset",
      "visual": {
        "linguagem": "c",
        "trecho": "#include <stdio.h>\n#define CAB 8\ntypedef struct { char nome[30]; } Aluno;\n\nint grava(FILE *f, int qtd, int rrn, const Aluno *a) {\n    if (!f || !a || rrn < 0 || rrn >= qtd) return 0;\n    long pos = CAB + (long)rrn * (long)sizeof(*a);\n    if (fseek(f, pos, SEEK_SET) != 0) return 0;\n    return fwrite(a, sizeof(*a), 1, f) == 1;\n}"
      },
      "clips": [
        {
          "speech": "A atualização usa o mesmo cálculo de posição da leitura. Depois do éfe síque, éfe ráite grava um registro do mesmo tamanho no lugar do anterior. Como o tamanho não muda, os registros vizinhos permanecem onde estavam.",
          "durationSeconds": 15,
          "avatarLive": true,
          "audio": "audio/rrn-e-acesso-direto/s07-c1.mp3",
          "words": "audio/rrn-e-acesso-direto/s07-c1.words.json",
          "card": {
            "titulo": "Atualização no lugar",
            "itens": [
              "Mesmo offset",
              "fseek → fwrite",
              "Mesmo tamanho",
              "Vizinhos no lugar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Use o mesmo offset",
              "nota": "Cabeçalho + RRN × tamanho",
              "item": 0,
              "linhas": [
                7,
                8
              ]
            },
            {
              "t": 4.1,
              "pose": "point",
              "text": "Posicione no offset calculado",
              "nota": "Depois use fwrite",
              "item": 1,
              "linhas": [
                9,
                9
              ]
            },
            {
              "t": 5.9,
              "pose": "point",
              "text": "Grave o registro completo",
              "nota": "fwrite usa o mesmo sizeof",
              "item": 2,
              "linhas": [
                8,
                9
              ]
            },
            {
              "t": 10,
              "pose": "think",
              "text": "Os vizinhos não se movem",
              "nota": "O tamanho do registro não muda",
              "item": 3,
              "linhas": [
                7,
                9
              ]
            }
          ]
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s08",
      "fase": "pratica",
      "title": "Rastreie o RRN três",
      "layout": "exemplo-resolvido",
      "body": "Módulo 6 · Exemplo de acesso direto",
      "visual": {
        "problema": "Localize o registro de RRN 3 no arquivo.",
        "passos": [
          {
            "titulo": "Identifique o alvo",
            "detalhe": "RRN 3: há três registros antes dele."
          },
          {
            "titulo": "Leia os tamanhos",
            "detalhe": "Cabeçalho: 8 bytes · Registro: 70 bytes."
          },
          {
            "titulo": "Calcule o offset",
            "detalhe": "8 + 3 × 70 = 218 bytes."
          }
        ],
        "resultado": "R3 começa no byte 218; um fseek vai direto ao alvo."
      },
      "clips": [
        {
          "speech": "Vamos calcular a posição do registro de RRN três. O cabeçalho ocupa oito bytes e cada registro ocupa setenta. Somamos oito a três vezes setenta e obtemos o byte duzentos e dezoito.",
          "durationSeconds": 14,
          "avatarLive": true,
          "audio": "audio/rrn-e-acesso-direto/s08-c1.mp3",
          "words": "audio/rrn-e-acesso-direto/s08-c1.words.json",
          "card": {
            "titulo": "Exemplo · RRN 3",
            "itens": [
              "Alvo: RRN 3",
              "Cabeçalho: 8 B",
              "Offset: 8 + 3 × 70 = 218",
              "Um fseek até o alvo"
            ]
          },
          "beats": [
            {
              "t": 0.2,
              "pose": "point",
              "text": "Vamos localizar o RRN 3",
              "nota": "A contagem começa em zero",
              "item": 0,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 4.4,
              "pose": "think",
              "text": "O cabeçalho ocupa 8 bytes",
              "nota": "Cada registro ocupa 70 bytes",
              "item": 1,
              "linhas": [
                1,
                3
              ]
            },
            {
              "t": 9,
              "pose": "wave",
              "text": "8 + 3 × 70 = 218 bytes",
              "nota": "Esse é o offset do registro",
              "item": 2,
              "linhas": [
                3,
                4
              ]
            },
            {
              "t": 11.8,
              "pose": "wave",
              "text": "Um fseek chega direto ao alvo",
              "nota": "Sem ler os registros anteriores",
              "item": 3,
              "linhas": [
                4,
                5
              ]
            }
          ]
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s09",
      "fase": "pratica",
      "title": "Verifique sua compreensão",
      "layout": "quiz",
      "body": "Módulo 6 · Aplique RRN e tamanho fixo",
      "visual": {
        "pergunta": "Um arquivo tem cabeçalho de 16 bytes e registros de 50 bytes. Em que byte começa o registro de RRN 4?",
        "opcoes": [
          "Byte 200: 4 × 50.",
          "Byte 216: 16 + 4 × 50.",
          "Byte 266: 16 + 5 × 50."
        ],
        "correta": 1
      },
      "clips": [
        {
          "speech": "Agora é sua vez. Calcule o deslocamento para o RRN quatro considerando o cabeçalho e o tamanho de cada registro. Escolha uma alternativa. Vou pausar para você responder.",
          "durationSeconds": 14,
          "pausa": true,
          "avatarLive": true,
          "audio": "audio/rrn-e-acesso-direto/s09-c1.mp3",
          "words": "audio/rrn-e-acesso-direto/s09-c1.words.json",
          "card": {
            "titulo": "Desafio de cálculo",
            "itens": [
              "Calcule o offset",
              "RRN 4 + cabeçalho",
              "Escolha a alternativa"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Agora é sua vez",
              "nota": "Resolva antes de continuar"
            },
            {
              "t": 2.1,
              "pose": "point",
              "text": "Calcule o deslocamento",
              "nota": "Use a fórmula do offset",
              "item": 0
            },
            {
              "t": 3.8,
              "pose": "think",
              "text": "O alvo é o RRN 4",
              "nota": "Inclua o cabeçalho de 16 bytes",
              "item": 1
            },
            {
              "t": 8.8,
              "pose": "think",
              "text": "Escolha sua resposta",
              "nota": "Vou pausar para você calcular",
              "item": 2
            }
          ]
        },
        {
          "speech": "A resposta é duzentos e dezesseis. O RRN quatro significa que há quatro registros antes do alvo. Portanto, somamos dezesseis ao produto de quatro por cinquenta. Não esqueça o cabeçalho.",
          "durationSeconds": 15,
          "avatarLive": true,
          "audio": "audio/rrn-e-acesso-direto/s09-c2.mp3",
          "words": "audio/rrn-e-acesso-direto/s09-c2.words.json",
          "card": {
            "titulo": "Correção comentada",
            "itens": [
              "Resposta: 216 bytes",
              "RRN 4 → 4 anteriores",
              "16 + 4 × 50 = 216"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Offset correto: 216 bytes",
              "nota": "16 + 4 vezes 50",
              "item": 2
            },
            {
              "t": 3,
              "pose": "point",
              "text": "RRN quatro tem quatro anteriores",
              "nota": "A contagem começa em zero",
              "item": 1
            },
            {
              "t": 8.1,
              "pose": "point",
              "text": "Some 16 + 4 × 50",
              "nota": "Não esqueça o cabeçalho",
              "item": 2
            }
          ]
        }
      ],
      "motivoClipeExtra": "Atividade interativa: o primeiro clipe pausa para o cálculo e o segundo comenta a resposta.",
      "durationSeconds": 29
    }
  ]
}
```
