```aula-narrada
{
  "tema": "Acesso sequencial e direto",
  "config": {
    "personagem": "Rafael Alexandre",
    "arquitetura": "avatarLive",
    "maxSlides": 30,
    "charsPorSegundo": 14.5,
    "duracaoAlvoClipe": 24,
    "glossarioPronuncia": {
      "AEDS 2": "AÉDIS dois",
      "RRN": "érre érre ene",
      "bytes": "baites",
      "buffer": "bâfer",
      "fseek": "éfe síque",
      "fread": "éfe ríd",
      "fwrite": "éfe ráite",
      "sizeof": "sáize óf",
      "UTF-8": "ú éfe tê oito",
      "O(1)": "ó de um",
      "CSV": "cê ésse vê"
    },
    "audioSubdir": "acesso-sequencial-e-direto"
  },
  "slides": [
    {
      "id": "s01",
      "fase": "conceito",
      "title": "Sequencial lê; direto salta",
      "layout": "comparativo",
      "body": "Módulo 4 · Estratégias de acesso a registros",
      "visual": {
        "colunas": [
          "Acesso",
          "Como funciona",
          "Quando faz sentido"
        ],
        "linhas": [
          [
            "Sequencial",
            "Lê desde o início até encontrar",
            "Poucos dados ou leitura completa"
          ],
          [
            "Direto",
            "Calcula posição e reposiciona",
            "Registro específico"
          ]
        ]
      },
      "clips": [
        {
          "speech": "A busca sequencial lê do começo até encontrar o registro, ou até terminar o arquivo. Ela é razoável para arquivos pequenos, consultas raras ou relatórios que percorrem todos os registros. O acesso direto calcula a posição e salta até o local desejado. Para muitas consultas pontuais em arquivos grandes, vale usar índice ou hash.",
          "durationSeconds": 23,
          "avatarLive": true,
          "audio": "audio/acesso-sequencial-e-direto/s01-c1.mp3",
          "words": "audio/acesso-sequencial-e-direto/s01-c1.words.json",
          "card": {
            "titulo": "Sequencial ou direto",
            "itens": [
              "Ler em ordem",
              "Saltar à posição",
              "Escolher pelo uso"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Sequencial começa no início",
              "nota": "Lê até encontrar ou terminar",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 6.8,
              "pose": "point",
              "text": "Direto calcula a posição",
              "nota": "Vai ao registro desejado",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 12.8,
              "pose": "think",
              "text": "Leitura completa? Sequencial",
              "nota": "Poucos dados? Pode bastar",
              "item": 2,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 17.2,
              "pose": "point",
              "text": "Muitas consultas pontuais?",
              "nota": "Considere índice ou hash",
              "item": 2,
              "linhas": [
                2,
                2
              ]
            }
          ]
        }
      ],
      "durationSeconds": 23
    },
    {
      "id": "s02",
      "fase": "conceito",
      "title": "RRN e tamanho fixo calculam o offset",
      "layout": "conceito",
      "body": "Módulo 4 · Fórmula para registros fixos e colados",
      "visual": {
        "pontos": [
          "RRN conta registros a partir de zero.",
          "Com cabeçalho: offset = cabeçalho + RRN × tamanho.",
          "Sem cabeçalho: offset = RRN × tamanho.",
          "Tamanho variável exige índice de posições."
        ]
      },
      "erroComum": "A fórmula simples pressupõe registros fixos e colados; em blocos não espalhados, considere a sobra.",
      "clips": [
        {
          "speech": "O RRN, número relativo do registro, começa em zero. Com registros fixos e colados, calculamos o deslocamento multiplicando o RRN pelo tamanho do registro e somando o cabeçalho, se existir. Para registros de tamanho variável, a posição precisa vir de um índice. E, na organização não espalhada, os espaços perdidos entre blocos também afetam o cálculo.",
          "durationSeconds": 26,
          "avatarLive": true,
          "audio": "audio/acesso-sequencial-e-direto/s02-c1.mp3",
          "words": "audio/acesso-sequencial-e-direto/s02-c1.words.json",
          "card": {
            "titulo": "RRN e posição",
            "itens": [
              "Contagem começa em 0",
              "Cabeçalho + RRN × tamanho",
              "Índice ou blocos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "RRN começa em zero",
              "nota": "Posição lógica do registro",
              "item": 0
            },
            {
              "t": 5.2,
              "pose": "point",
              "text": "Cabeçalho + RRN × tamanho",
              "nota": "Registros fixos e colados",
              "item": 1
            },
            {
              "t": 12.8,
              "pose": "think",
              "text": "Tamanho variável: use índice",
              "nota": "A posição inicial precisa ser conhecida",
              "item": 2
            },
            {
              "t": 17.2,
              "pose": "point",
              "text": "Não espalhada: conte a sobra",
              "nota": "Blocos podem separar registros",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 26
    },
    {
      "id": "s03",
      "fase": "exemplo",
      "title": "Localize o RRN 20 em blocos",
      "layout": "codigo",
      "body": "Módulo 5 · Não espalhada · B = 512 · R = 71 · bfr = 7",
      "visual": {
        "linguagem": "c",
        "trecho": "int B = 512, R = 71, bfr = 7;\nint rrn = 20;\nint bloco = rrn / bfr;\nint dentro = (rrn % bfr) * R;\nint offset = bloco * B + dentro;"
      },
      "clips": [
        {
          "speech": "Agora vamos localizar o RRN vinte na organização não espalhada. Dividimos vinte pelo fator sete e obtemos o bloco dois. O resto é seis, então o registro começa seis vezes setenta e um bytes dentro do bloco: quatrocentos e vinte e seis. Somando dois blocos de quinhentos e doze, o ófset é mil quatrocentos e cinquenta.",
          "durationSeconds": 23,
          "avatarLive": true,
          "audio": "audio/acesso-sequencial-e-direto/s03-c1.mp3",
          "words": "audio/acesso-sequencial-e-direto/s03-c1.words.json",
          "card": {
            "titulo": "Cálculo em C",
            "itens": [
              "Bloco: 2",
              "Dentro: 426",
              "Offset: 1 450"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Divida o RRN pelo fator",
              "nota": "20 ÷ 7 = bloco 2",
              "item": 0,
              "linhas": [
                1,
                3
              ]
            },
            {
              "t": 7.2,
              "pose": "point",
              "text": "Use o resto dentro do bloco",
              "nota": "6 × 71 = 426 bytes",
              "item": 1,
              "linhas": [
                4,
                4
              ]
            },
            {
              "t": 13.6,
              "pose": "think",
              "text": "2 × 512 + 426 = 1 450",
              "nota": "Offset no arquivo",
              "item": 2,
              "linhas": [
                5,
                5
              ]
            }
          ]
        }
      ],
      "durationSeconds": 23
    },
    {
      "id": "s04",
      "fase": "exemplo",
      "title": "Leia um bloco por acesso direto",
      "layout": "codigo",
      "body": "Módulo 5 · fseek localiza o bloco; fread carrega seus registros",
      "visual": {
        "linguagem": "c",
        "trecho": "#include <stdio.h>\n#define POR_BLOCO 10\nstruct registro { int chave; int dado; };\n\nint direto(FILE *f, int rrn, int *acessos) {\n    struct registro bloco[POR_BLOCO];\n    fseek(f, (long)(rrn / POR_BLOCO) *\n          sizeof(bloco), SEEK_SET);\n    fread(bloco, sizeof(struct registro), POR_BLOCO, f);\n    (*acessos)++;\n    return bloco[rrn % POR_BLOCO].chave;\n}"
      },
      "clips": [
        {
          "speech": "Este trecho calcula em qual bloco está o RRN. A divisão inteira seleciona o bloco; o resto indica a posição dentro dele. A função éfe síque salta até o bloco e éfe ríd carrega seus registros para um vetor. Assim, o programa acessa os dados sem ler os blocos anteriores.",
          "durationSeconds": 20,
          "avatarLive": true,
          "audio": "audio/acesso-sequencial-e-direto/s04-c1.mp3",
          "words": "audio/acesso-sequencial-e-direto/s04-c1.words.json",
          "card": {
            "titulo": "Acesso direto em C",
            "itens": [
              "Bloco pelo RRN",
              "fseek posiciona",
              "fread carrega"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "RRN / POR_BLOCO escolhe o bloco",
              "nota": "Divisão inteira",
              "item": 0,
              "linhas": [
                6,
                6
              ]
            },
            {
              "t": 6.8,
              "pose": "point",
              "text": "fseek posiciona no bloco",
              "nota": "Salta sem ler os anteriores",
              "item": 1,
              "linhas": [
                7,
                8
              ]
            },
            {
              "t": 12.4,
              "pose": "point",
              "text": "fread carrega o bloco",
              "nota": "Resto escolhe o registro",
              "item": 2,
              "linhas": [
                9,
                11
              ]
            }
          ]
        }
      ],
      "durationSeconds": 20
    },
    {
      "id": "s05",
      "fase": "pratica",
      "title": "Confira a posição do RRN 20",
      "layout": "quiz",
      "body": "Módulo 6 · B = 512 bytes · R = 71 bytes · bfr = 7",
      "visual": {
        "pergunta": "Em organização não espalhada, sem cabeçalho, em que byte começa o RRN 20?",
        "opcoes": [
          {
            "texto": "1 420",
            "feedback": "Essa conta supõe registros colados e ignora a sobra entre blocos."
          },
          {
            "texto": "1 450",
            "correta": true,
            "feedback": "Correto: bloco 2 × 512 + posição 426 = byte 1 450."
          },
          {
            "texto": "1 024",
            "feedback": "Esse é apenas o início do bloco 2; ainda falta a posição dentro do bloco."
          }
        ],
        "dica": "Calcule o bloco com RRN ÷ bfr e depois a posição com RRN mod bfr."
      },
      "clips": [
        {
          "speech": "Agora tente calcular a posição do RRN vinte. O arquivo não tem cabeçalho e usa organização não espalhada. Considere blocos de quinhentos e doze bytes, registros de setenta e um e fator sete. Escolha a posição correta na tela; vou pausar para você resolver.",
          "durationSeconds": 19,
          "pausa": true,
          "avatarLive": true,
          "audio": "audio/acesso-sequencial-e-direto/s05-c1.mp3",
          "words": "audio/acesso-sequencial-e-direto/s05-c1.words.json",
          "card": {
            "titulo": "Desafio · RRN 20",
            "itens": [
              "Bloco e posição",
              "Atenção à sobra",
              "Pausa para calcular"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "RRN 20, fator 7",
              "nota": "Descubra o bloco e a posição",
              "item": 0
            },
            {
              "t": 5.2,
              "pose": "think",
              "text": "Não ignore a sobra",
              "nota": "Organização não espalhada",
              "item": 1
            },
            {
              "t": 11.6,
              "pose": "think",
              "text": "Escolha sua resposta",
              "nota": "Pausa para calcular",
              "item": 2
            }
          ]
        },
        {
          "speech": "A resposta é mil quatrocentos e cinquenta. Vinte dividido por sete dá bloco dois, com resto seis. Dentro desse bloco, seis vezes setenta e um resulta em quatrocentos e vinte e seis. Somamos dois vezes quinhentos e doze, que é mil e vinte e quatro, e chegamos ao ófset mil quatrocentos e cinquenta.",
          "durationSeconds": 21,
          "avatarLive": true,
          "audio": "audio/acesso-sequencial-e-direto/s05-c2.mp3",
          "words": "audio/acesso-sequencial-e-direto/s05-c2.words.json",
          "card": {
            "titulo": "Correção · RRN 20",
            "itens": [
              "Bloco 2",
              "Posição 426",
              "Offset 1 450"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Resposta: byte 1 450",
              "nota": "Não espalhada, sem cabeçalho",
              "item": 2
            },
            {
              "t": 5.2,
              "pose": "point",
              "text": "20 ÷ 7: bloco 2, resto 6",
              "nota": "Posição: 6 × 71 = 426",
              "item": 1
            },
            {
              "t": 12.8,
              "pose": "point",
              "text": "2 × 512 + 426 = 1 450",
              "nota": "Inclui os blocos anteriores",
              "item": 2
            }
          ]
        }
      ],
      "motivoClipeExtra": "O primeiro clipe pausa para o cálculo; o segundo apresenta a resolução passo a passo.",
      "durationSeconds": 40
    }
  ]
}
```
