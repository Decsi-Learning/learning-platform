```aula-narrada
{
  "tema": "Campos e registros fixos",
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
    "audioSubdir": "campos-e-registros-fixos"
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
          "audio": "audio/campos-e-registros-fixos/s01-c1.mp3",
          "words": "audio/campos-e-registros-fixos/s01-c1.words.json",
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
          "audio": "audio/campos-e-registros-fixos/s01-c2.mp3",
          "words": "audio/campos-e-registros-fixos/s01-c2.words.json",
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
          "audio": "audio/campos-e-registros-fixos/s01-c3.mp3",
          "words": "audio/campos-e-registros-fixos/s01-c3.words.json",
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
          "audio": "audio/campos-e-registros-fixos/s02-c1.mp3",
          "words": "audio/campos-e-registros-fixos/s02-c1.words.json",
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
          "audio": "audio/campos-e-registros-fixos/s03-c1.mp3",
          "words": "audio/campos-e-registros-fixos/s03-c1.words.json",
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
          "audio": "audio/campos-e-registros-fixos/s04-c1.mp3",
          "words": "audio/campos-e-registros-fixos/s04-c1.words.json",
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
          "audio": "audio/campos-e-registros-fixos/s05-c1.mp3",
          "words": "audio/campos-e-registros-fixos/s05-c1.words.json",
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
          "audio": "audio/campos-e-registros-fixos/s06-c1.mp3",
          "words": "audio/campos-e-registros-fixos/s06-c1.words.json",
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
          "audio": "audio/campos-e-registros-fixos/s07-c1.mp3",
          "words": "audio/campos-e-registros-fixos/s07-c1.words.json",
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
          "audio": "audio/campos-e-registros-fixos/s08-c1.mp3",
          "words": "audio/campos-e-registros-fixos/s08-c1.words.json",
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
    }
  ]
}
```
