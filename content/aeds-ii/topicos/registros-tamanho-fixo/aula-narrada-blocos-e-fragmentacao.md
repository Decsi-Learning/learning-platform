```aula-narrada
{
  "tema": "Blocos, fragmentação e limites",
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
    "audioSubdir": "blocos-e-fragmentacao"
  },
  "slides": [
    {
      "id": "s01",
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
          "audio": "audio/blocos-e-fragmentacao/s01-c1.mp3",
          "words": "audio/blocos-e-fragmentacao/s01-c1.words.json",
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
      "id": "s02",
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
          "audio": "audio/blocos-e-fragmentacao/s02-c1.mp3",
          "words": "audio/blocos-e-fragmentacao/s02-c1.words.json",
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
      "id": "s03",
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
          "audio": "audio/blocos-e-fragmentacao/s03-c1.mp3",
          "words": "audio/blocos-e-fragmentacao/s03-c1.words.json",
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
      "id": "s04",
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
          "audio": "audio/blocos-e-fragmentacao/s04-c1.mp3",
          "words": "audio/blocos-e-fragmentacao/s04-c1.words.json",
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
      "id": "s05",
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
          "audio": "audio/blocos-e-fragmentacao/s05-c1.mp3",
          "words": "audio/blocos-e-fragmentacao/s05-c1.words.json",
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
