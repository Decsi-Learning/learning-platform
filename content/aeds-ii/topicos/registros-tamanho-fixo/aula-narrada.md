```aula-narrada
{
  "tema": "Registros de tamanho fixo",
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
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "Encontre um registro sem ler todos",
      "layout": "conceito",
      "body": "Módulo 1 · O desafio de localizar dados em arquivos",
      "visual": {
        "pontos": [
          "Um arquivo guarda milhões de registros de alunos.",
          "Precisamos consultar ou atualizar apenas um deles.",
          "Ler tudo desde o começo é trabalho desnecessário.",
          "Tamanho fixo permite calcular a posição do registro."
        ]
      },
      "clips": [
        {
          "speech": "Olá, eu sou o Rafael Alexandre, professor da disciplina de AÉDIS dois.",
          "durationSeconds": 6,
          "avatarLive": true,
          "audio": "audio/s01-c1.mp3",
          "words": "audio/s01-c1.words.json",
          "card": {
            "titulo": "Apresentação do professor",
            "itens": [
              "Rafael Alexandre",
              "Professor · AEDS 2"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Olá, sou Rafael Alexandre",
              "nota": "Professor da disciplina",
              "item": 0
            },
            {
              "t": 2.6,
              "pose": "point",
              "text": "Professor de AEDS 2",
              "nota": "Pronúncia: AÉDIS dois",
              "item": 1
            }
          ]
        },
        {
          "speech": "Nessa aula iremos aprender sobre campos e registros fixos.",
          "durationSeconds": 5,
          "avatarLive": true,
          "audio": "audio/s01-c2.mp3",
          "words": "audio/s01-c2.words.json",
          "card": {
            "titulo": "Tema desta aula",
            "itens": [
              "Campos",
              "Registros fixos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Nessa aula iremos aprender",
              "nota": "Campos e registros fixos",
              "item": 0
            },
            {
              "t": 2,
              "pose": "point",
              "text": "Campos e registros fixos",
              "nota": "Tema da aula",
              "item": 1
            }
          ]
        },
        {
          "speech": "Imagine um arquivo com milhões de alunos. Você precisa consultar apenas um. Em vez de ler cada registro anterior, podemos calcular onde o desejado começa. Hoje vamos entender por que registros de tamanho fixo tornam esse acesso possível.",
          "durationSeconds": 17,
          "avatarLive": true,
          "audio": "audio/s01-c3.mp3",
          "words": "audio/s01-c3.words.json",
          "card": {
            "titulo": "Módulo 1 · Contexto",
            "itens": [
              "Milhões de registros",
              "Um registro-alvo",
              "Acesso pelo endereço"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Um arquivo pode crescer muito",
              "nota": "Milhões de registros",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 6.08,
              "pose": "think",
              "text": "Evite ler os anteriores",
              "nota": "A consulta quer só um registro",
              "item": 1,
              "linhas": [
                2,
                3
              ]
            },
            {
              "t": 8.56,
              "pose": "point",
              "text": "Calcule onde ele começa",
              "nota": "Tamanho fixo revela o endereço",
              "item": 2,
              "linhas": [
                4,
                4
              ]
            }
          ]
        }
      ],
      "durationSeconds": 28
    },
    {
      "id": "s02",
      "fase": "previo",
      "title": "O percurso desta aula",
      "layout": "abertura",
      "body": "Módulo 1 · Objetivos de aprendizagem",
      "visual": {
        "topicos": [
          "Definir campos, registros e tamanhos fixos.",
          "Calcular sizeof, alinhamento e fragmentação.",
          "Localizar e atualizar registros usando RRN.",
          "Calcular fator de bloco e comparar organizações."
        ]
      },
      "clips": [
        {
          "speech": "Vamos conectar os campos de uma struct à organização do arquivo. Depois, calcularemos o número relativo do registro, ou RRN, e o fator de bloco. Ao final, você poderá explicar os benefícios e os custos dessa representação.",
          "durationSeconds": 17,
          "avatarLive": true,
          "audio": "audio/s02-c1.mp3",
          "words": "audio/s02-c1.words.json",
          "card": {
            "titulo": "Objetivos",
            "itens": [
              "struct → arquivo",
              "RRN × tamanho",
              "Benefícios ↔ custos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Da struct ao arquivo",
              "nota": "Campos e tamanho real",
              "item": 0,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 4.4,
              "pose": "point",
              "text": "Calcule posição e blocos",
              "nota": "RRN e fator de bloco",
              "item": 1,
              "linhas": [
                3,
                4
              ]
            },
            {
              "t": 11.4,
              "pose": "wave",
              "text": "Avalie vantagens e custos",
              "nota": "Escolha com critério",
              "item": 2,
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
      "id": "s03",
      "fase": "conceito",
      "title": "Campos agrupados formam registros",
      "layout": "processo",
      "body": "Módulo 2 · Vocabulário fundamental",
      "visual": {
        "etapas": [
          {
            "titulo": "Campo",
            "detalhe": "Uma informação nomeada, como nome ou curso."
          },
          {
            "titulo": "Registro",
            "detalhe": "Campos que descrevem a mesma entidade: um aluno."
          },
          {
            "titulo": "Arquivo",
            "detalhe": "Uma sequência de registros armazenados."
          }
        ]
      },
      "clips": [
        {
          "speech": "Um campo guarda uma informação específica, como nome ou curso. O registro reúne campos que descrevem a mesma entidade, por exemplo, um aluno. Um arquivo é uma sequência desses registros.",
          "durationSeconds": 14,
          "avatarLive": true,
          "audio": "audio/s03-c1.mp3",
          "words": "audio/s03-c1.words.json",
          "card": {
            "titulo": "Conceitos básicos",
            "itens": [
              "Campo → informação",
              "Registro → entidade",
              "Arquivo → sequência"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Um campo guarda uma informação",
              "nota": "Nome, curso ou cidade",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 4.64,
              "pose": "point",
              "text": "Campos descrevem a entidade",
              "nota": "Juntos formam um registro",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 10.2,
              "pose": "wave",
              "text": "Registros formam o arquivo",
              "nota": "Uma sequência armazenada",
              "item": 2,
              "linhas": [
                3,
                3
              ]
            }
          ]
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s04",
      "fase": "conceito",
      "title": "Tamanho reservado não varia",
      "layout": "conceito",
      "body": "Módulo 2 · Espaço fixo, mesmo quando o dado é menor",
      "visual": {
        "pontos": [
          "Cada campo recebe uma capacidade definida antes da gravação.",
          "O registro mantém o mesmo número de bytes.",
          "Dado menor deixa espaço reservado sem uso.",
          "Dado maior pode ser truncado; dimensione com cuidado."
        ]
      },
      "clips": [
        {
          "speech": "Em tamanho fixo, cada campo reserva uma capacidade definida antes da gravação. O texto pode ser menor, mas o espaço continua reservado. Se o dado ultrapassar a capacidade, ele pode ser truncado. Por isso, o dimensionamento precisa considerar os valores esperados.",
          "durationSeconds": 19,
          "avatarLive": true,
          "audio": "audio/s04-c1.mp3",
          "words": "audio/s04-c1.words.json",
          "card": {
            "titulo": "Capacidade fixa",
            "itens": [
              "Capacidade definida antes",
              "Dado menor → espaço livre",
              "Dado maior → truncamento"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A capacidade é definida antes",
              "nota": "Não depende do valor atual",
              "item": 0,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 5.6,
              "pose": "think",
              "text": "Dado menor deixa espaço livre",
              "nota": "Fragmentação dentro do campo",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 10.2,
              "pose": "think",
              "text": "Dado maior pode ser cortado",
              "nota": "Avalie o limite do campo",
              "item": 2,
              "linhas": [
                4,
                4
              ]
            }
          ]
        }
      ],
      "durationSeconds": 19
    },
    {
      "id": "s05",
      "fase": "conceito",
      "title": "Campos de texto têm capacidade em bytes",
      "layout": "comparativo",
      "body": "Módulo 2 · Exemplo de registro Aluno",
      "visual": {
        "colunas": [
          "Campo",
          "Declaração C",
          "Bytes"
        ],
        "linhas": [
          [
            "nome",
            "char[30]",
            "30"
          ],
          [
            "curso",
            "char[20]",
            "20"
          ],
          [
            "cidade",
            "char[20]",
            "20"
          ],
          [
            "Aluno",
            "soma dos campos",
            "70"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Neste exemplo, nome reserva trinta bytes, curso vinte e cidade mais vinte. O registro ocupa setenta bytes. A unidade é byte, não letra: em UTF oito, letras acentuadas podem ocupar mais de um byte.",
          "durationSeconds": 16,
          "avatarLive": true,
          "audio": "audio/s05-c1.mp3",
          "words": "audio/s05-c1.words.json",
          "card": {
            "titulo": "Capacidade em bytes",
            "itens": [
              "Nome: 30 B",
              "Curso + cidade: 40 B",
              "Registro: 70 B",
              "UTF-8: bytes ≠ letras"
            ]
          },
          "beats": [
            {
              "t": 1.12,
              "pose": "point",
              "text": "Nome reserva 30 bytes",
              "nota": "A capacidade não muda",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 2.88,
              "pose": "point",
              "text": "Curso e cidade somam 40",
              "nota": "20 bytes reservados em cada",
              "item": 1,
              "linhas": [
                2,
                3
              ]
            },
            {
              "t": 5.52,
              "pose": "think",
              "text": "O registro ocupa 70 bytes",
              "nota": "30 + 20 + 20",
              "item": 2,
              "linhas": [
                4,
                4
              ]
            },
            {
              "t": 9.36,
              "pose": "point",
              "text": "Byte não é o mesmo que letra",
              "nota": "Acentos podem ocupar 2 bytes",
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
      "id": "s06",
      "fase": "conceito",
      "title": "sizeof considera o alinhamento",
      "layout": "codigo",
      "body": "Módulo 2 · O tamanho real da struct em C",
      "visual": {
        "linguagem": "c",
        "trecho": "typedef struct {\n    char nome[30];\n    char curso[20];\n    char cidade[20];\n} Aluno;\n\nsize_t bytes = sizeof(Aluno);"
      },
      "clips": [
        {
          "speech": "A struct agrupa campos de tamanho conhecido. Para descobrir seu tamanho efetivo, use sáize óf em vez de somar manualmente. Neste exemplo há somente vetores de caracteres, então a soma é setenta bytes.",
          "durationSeconds": 15,
          "avatarLive": true,
          "audio": "audio/s06-c1.mp3",
          "words": "audio/s06-c1.words.json",
          "card": {
            "titulo": "struct e sizeof",
            "itens": [
              "Vetores char",
              "sizeof(Aluno)",
              "70 bytes neste exemplo"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A struct reúne três campos",
              "nota": "Cada um tem capacidade fixa",
              "item": 0,
              "linhas": [
                1,
                5
              ]
            },
            {
              "t": 5.5,
              "pose": "point",
              "text": "Meça com sizeof",
              "nota": "Evite somar de cabeça",
              "item": 1,
              "linhas": [
                5,
                5
              ]
            },
            {
              "t": 9,
              "pose": "wave",
              "text": "Só há campos char",
              "nota": "A soma resulta em 70 bytes",
              "item": 2,
              "linhas": [
                7,
                7
              ]
            }
          ]
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s07",
      "fase": "conceito",
      "title": "Alinhamento pode inserir padding",
      "layout": "comparativo",
      "body": "Módulo 2 · O compilador pode acrescentar bytes entre campos",
      "visual": {
        "colunas": [
          "Declaração",
          "Offsets dos campos",
          "sizeof"
        ],
        "linhas": [
          [
            "char, int, char[3]",
            "0; padding; 4; 8",
            "12 bytes"
          ],
          [
            "int, char, char[3]",
            "0; 4; 5",
            "8 bytes"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Campos com alinhamentos diferentes podem receber bytes de preenchimento, chamados padding. Com um caractere, um inteiro e três caracteres nessa ordem, pode haver espaço antes do inteiro e no final. Reordenar os campos pode reduzir esse preenchimento. Confirme sempre com sizeof.",
          "durationSeconds": 19,
          "avatarLive": true,
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json",
          "card": {
            "titulo": "Alinhamento em C",
            "itens": [
              "Padding entre campos",
              "char → int → char[3]",
              "Reordenar reduz espaços",
              "sizeof confirma"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Alinhamento pode criar padding",
              "nota": "Bytes entre campos",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 5.9,
              "pose": "point",
              "text": "Observe a ordem dos campos",
              "nota": "char, int e três caracteres",
              "item": 1,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 12.7,
              "pose": "think",
              "text": "Reordenar pode reduzir padding",
              "nota": "A posição dos campos importa",
              "item": 2,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 16.4,
              "pose": "point",
              "text": "Confirme sempre com sizeof",
              "nota": "Ele inclui o padding",
              "item": 3,
              "linhas": [
                1,
                2
              ]
            }
          ]
        }
      ],
      "durationSeconds": 19
    },
    {
      "id": "s08",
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
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json",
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
      "id": "s09",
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
          "audio": "audio/s09-c1.mp3",
          "words": "audio/s09-c1.words.json",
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
      "id": "s10",
      "fase": "conceito",
      "title": "Registros cabem ou atravessam blocos",
      "layout": "comparativo",
      "body": "Módulo 3 · Organização não espalhada e espalhada",
      "visual": {
        "colunas": [
          "Organização",
          "Vantagem",
          "Custo"
        ],
        "linhas": [
          [
            "Não espalhada",
            "Registro fica em um bloco",
            "Sobra no fim do bloco"
          ],
          [
            "Espalhada",
            "Aproveita melhor o espaço",
            "Registro pode cruzar blocos"
          ]
        ]
      },
      "clips": [
        {
          "speech": "O disco transfere blocos, não registros isolados. Na organização não espalhada, um registro fica inteiro em um bloco, mas pode sobrar espaço no final. Na espalhada, um registro pode cruzar a fronteira e exigir acesso a mais de um bloco.",
          "durationSeconds": 17,
          "avatarLive": true,
          "audio": "audio/s10-c1.mp3",
          "words": "audio/s10-c1.words.json",
          "card": {
            "titulo": "Registros nos blocos",
            "itens": [
              "Disco transfere blocos",
              "Inteiro + sobra",
              "Registro pode cruzar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "O disco transfere blocos",
              "nota": "Não registros soltos",
              "item": 0,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Não espalhada mantém o registro",
              "nota": "Pode sobrar espaço no fim",
              "item": 1,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 11,
              "pose": "think",
              "text": "Espalhada pode cruzar fronteiras",
              "nota": "Um registro pode exigir dois blocos",
              "item": 2,
              "linhas": [
                2,
                2
              ]
            }
          ]
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s11",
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
          "audio": "audio/s11-c1.mp3",
          "words": "audio/s11-c1.words.json",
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
      "id": "s12",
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
          "audio": "audio/s12-c1.mp3",
          "words": "audio/s12-c1.words.json",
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
      "id": "s13",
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
          "audio": "audio/s13-c1.mp3",
          "words": "audio/s13-c1.words.json",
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
      "id": "s14",
      "fase": "conceito",
      "title": "Calcule quantos registros cabem",
      "layout": "comparativo",
      "body": "Módulo 4 · Fator de bloco e quantidade de blocos",
      "visual": {
        "colunas": [
          "Medida",
          "Fórmula"
        ],
        "linhas": [
          [
            "Fator de bloco",
            "⌊ tamanho do bloco ÷ tamanho do registro ⌋"
          ],
          [
            "Número de blocos",
            "⌈ quantidade ÷ fator de bloco ⌉"
          ],
          [
            "Sobra por bloco",
            "bloco − fator × tamanho do registro"
          ]
        ]
      },
      "clips": [
        {
          "speech": "O fator de bloco conta quantos registros inteiros cabem em um bloco, usando divisão inteira. Para descobrir quantos blocos armazenam todos os registros, dividimos a quantidade pelo fator e arredondamos para cima.",
          "durationSeconds": 14,
          "avatarLive": true,
          "audio": "audio/s14-c1.mp3",
          "words": "audio/s14-c1.words.json",
          "card": {
            "titulo": "Contas de blocagem",
            "itens": [
              "Fator = bloco ÷ registro",
              "Quantidade ÷ fator",
              "Arredonde para cima"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Conte registros inteiros",
              "nota": "Divisão inteira do bloco",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 6.2,
              "pose": "think",
              "text": "Conte os blocos necessários",
              "nota": "Divida a quantidade pelo fator",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 12,
              "pose": "point",
              "text": "Arredonde para cima",
              "nota": "O último bloco pode ficar parcial",
              "item": 2,
              "linhas": [
                3,
                3
              ]
            }
          ]
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s15",
      "fase": "exemplo",
      "title": "Prepare registros com segurança",
      "layout": "codigo",
      "body": "Módulo 5 · Inicialize antes de preencher os campos",
      "visual": {
        "linguagem": "c",
        "trecho": "#include <string.h>\n\ntypedef struct {\n    char nome[30];\n    char curso[20];\n    char cidade[20];\n} Aluno;\n\nAluno a;\nmemset(&a, 0, sizeof(a));"
      },
      "clips": [
        {
          "speech": "Antes de preencher um registro, inicialize sua memória com mem set. Assim, bytes reservados sem texto não carregam valores antigos. Os campos são vetores de caracteres, não ponteiros que guardariam apenas endereços.",
          "durationSeconds": 16,
          "avatarLive": true,
          "audio": "audio/s15-c1.mp3",
          "words": "audio/s15-c1.words.json",
          "card": {
            "titulo": "Implementação em C",
            "itens": [
              "Registro Aluno",
              "memset → zeros",
              "Sem bytes antigos",
              "Vetor, não ponteiro"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Prepare o registro",
              "nota": "Antes de preencher os campos",
              "item": 0,
              "linhas": [
                3,
                7
              ]
            },
            {
              "t": 3.4,
              "pose": "think",
              "text": "Inicialize com memset",
              "nota": "Zere a memória do registro",
              "item": 1,
              "linhas": [
                4,
                6
              ]
            },
            {
              "t": 4.9,
              "pose": "point",
              "text": "Bytes vazios não guardam lixo",
              "nota": "Os campos começam zerados",
              "item": 2,
              "linhas": [
                9,
                10
              ]
            },
            {
              "t": 9.7,
              "pose": "point",
              "text": "Use vetores para guardar texto",
              "nota": "Campos char, não ponteiros",
              "item": 3,
              "linhas": [
                4,
                7
              ]
            }
          ]
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s16",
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
          "audio": "audio/s16-c1.mp3",
          "words": "audio/s16-c1.words.json",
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
      "id": "s17",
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
          "audio": "audio/s17-c1.mp3",
          "words": "audio/s17-c1.words.json",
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
      "id": "s18",
      "fase": "exemplo",
      "title": "Calcule fator e sobra em C",
      "layout": "codigo",
      "body": "Módulo 5 · Divisão inteira e arredondamento para cima",
      "visual": {
        "linguagem": "c",
        "trecho": "int bloco = 200, reg = 70, n = 5;\nint fator = bloco / reg;\nint sobra = bloco - fator * reg;\nint qtd_blocos = (n + fator - 1) / fator;"
      },
      "clips": [
        {
          "speech": "Com divisão inteira, duzentos dividido por setenta dá fator dois. Sobram sessenta bytes em cada bloco. A expressão com fator menos um arredonda para cima e calcula três blocos para guardar cinco registros.",
          "durationSeconds": 15,
          "avatarLive": true,
          "audio": "audio/s18-c1.mp3",
          "words": "audio/s18-c1.words.json",
          "card": {
            "titulo": "Cálculo de blocagem",
            "itens": [
              "Fator: 2",
              "Sobra: 60",
              "Blocos: 3"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Divisão inteira resulta em dois",
              "nota": "Dois registros por bloco",
              "item": 0,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 5,
              "pose": "point",
              "text": "Restam sessenta bytes",
              "nota": "200 menos 2 vezes 70",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 8.1,
              "pose": "think",
              "text": "Cinco registros exigem três blocos",
              "nota": "A última parte é arredondada",
              "item": 2,
              "linhas": [
                4,
                4
              ]
            }
          ]
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s19",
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
          "audio": "audio/s19-c1.mp3",
          "words": "audio/s19-c1.words.json",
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
      "id": "s20",
      "fase": "pratica",
      "title": "Dimensione os blocos do arquivo",
      "layout": "exemplo-resolvido",
      "body": "Módulo 6 · Cinco registros de 70 bytes em blocos de 200",
      "visual": {
        "problema": "Guarde 5 registros de 70 bytes em blocos de 200 bytes.",
        "passos": [
          {
            "titulo": "Fator de bloco",
            "detalhe": "⌊200 ÷ 70⌋ = 2 registros por bloco."
          },
          {
            "titulo": "Espaço que sobra",
            "detalhe": "200 − 2 × 70 = 60 bytes por bloco."
          },
          {
            "titulo": "Blocos necessários",
            "detalhe": "⌈5 ÷ 2⌉ = 3 blocos."
          },
          {
            "titulo": "Último bloco",
            "detalhe": "1 registro ocupa 70 B; 130 B ficam livres."
          }
        ],
        "resultado": "3 blocos reservam 600 bytes para 350 bytes de dados."
      },
      "clips": [
        {
          "speech": "Em um bloco de duzentos bytes cabem dois registros de setenta. Sobram sessenta bytes. Para cinco registros, precisamos de três blocos; o último guarda apenas um registro e deixa cento e trinta bytes sem ocupar.",
          "durationSeconds": 15,
          "avatarLive": true,
          "audio": "audio/s20-c1.mp3",
          "words": "audio/s20-c1.words.json",
          "card": {
            "titulo": "Exemplo · Blocos",
            "itens": [
              "Fator: 2 registros",
              "Sobra: 60 bytes",
              "Total: 3 blocos",
              "Último: 130 bytes livres"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Dois registros por bloco",
              "nota": "200 dividido por 70",
              "item": 0,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 4.6,
              "pose": "point",
              "text": "Sobram 60 bytes por bloco",
              "nota": "200 − 2 × 70",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 6.9,
              "pose": "point",
              "text": "São necessários três blocos",
              "nota": "Cinco dividido por dois",
              "item": 2,
              "linhas": [
                4,
                4
              ]
            },
            {
              "t": 12.7,
              "pose": "think",
              "text": "O último bloco fica parcial",
              "nota": "130 bytes ficam sem ocupar",
              "item": 3,
              "linhas": [
                5,
                6
              ]
            }
          ]
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s21",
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
          "audio": "audio/s21-c1.mp3",
          "words": "audio/s21-c1.words.json",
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
          "audio": "audio/s21-c2.mp3",
          "words": "audio/s21-c2.words.json",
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
    },
    {
      "id": "s22",
      "fase": "pratica",
      "title": "Quando escolher tamanho fixo",
      "layout": "recap",
      "body": "Síntese · Benefícios e limites",
      "visual": {
        "pontos": [
          "Acesso direto pelo RRN e atualização no lugar.",
          "Implementação simples com fread, fwrite e fseek.",
          "Exemplo: 46 dos 70 bytes ficam sem uso.",
          "Bom para valores de tamanho previsível e semelhante."
        ]
      },
      "clips": [
        {
          "speech": "Registros fixos facilitam acesso direto e atualização no lugar, mas podem desperdiçar espaço e exigem limites bem dimensionados. No exemplo, vinte e quatro bytes de dados ocupam um registro de setenta; quarenta e seis ficam sem uso. São adequados quando os tamanhos são previsíveis e semelhantes.",
          "durationSeconds": 20,
          "avatarLive": true,
          "audio": "audio/s22-c1.mp3",
          "words": "audio/s22-c1.words.json",
          "card": {
            "titulo": "Síntese final",
            "itens": [
              "Acesso direto",
              "Vantagens ↔ limites",
              "24 úteis / 70 B",
              "46 livres · tamanhos previsíveis"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "RRN permite acesso direto",
              "nota": "Atualização no mesmo lugar",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 4.2,
              "pose": "think",
              "text": "Espaço e limites precisam de cuidado",
              "nota": "Dimensione os campos com atenção",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 9.8,
              "pose": "point",
              "text": "24 bytes de dados em 70",
              "nota": "O registro mantém o tamanho fixo",
              "item": 2,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 13.3,
              "pose": "wave",
              "text": "46 bytes ficam sem uso",
              "nota": "Prefira tamanhos previsíveis",
              "item": 3,
              "linhas": [
                3,
                4
              ]
            }
          ]
        }
      ],
      "durationSeconds": 20
    }
  ]
}
```
