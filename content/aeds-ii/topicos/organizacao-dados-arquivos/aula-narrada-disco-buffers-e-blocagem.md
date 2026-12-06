```aula-narrada
{
  "tema": "Disco, buffers e blocagem",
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
    "audioSubdir": "disco-buffers-e-blocagem"
  },
  "slides": [
    {
      "id": "s01",
      "fase": "conceito",
      "title": "O disco transfere blocos",
      "layout": "conceito",
      "body": "Módulo 3 · Pratos, trilhas, setores e cilindros",
      "visual": {
        "pontos": [
          "Pratos são divididos em trilhas e setores.",
          "Trilhas de mesmo número formam um cilindro.",
          "A transferência ocorre em blocos inteiros.",
          "A CPU usa os dados depois que chegam à RAM."
        ]
      },
      "clips": [
        {
          "speech": "Em um disco magnético, os pratos têm trilhas, e as trilhas são divididas em setores. Trilhas de mesmo número, nos diferentes pratos, formam um cilindro. Para o programa, o ponto essencial é que o sistema transfere blocos inteiros, mesmo quando a solicitação envolve apenas um byte.",
          "durationSeconds": 19,
          "avatarLive": true,
          "audio": "audio/disco-buffers-e-blocagem/s01-c1.mp3",
          "words": "audio/disco-buffers-e-blocagem/s01-c1.words.json",
          "card": {
            "titulo": "Disco e blocos",
            "itens": [
              "Pratos e trilhas",
              "Setores e cilindros",
              "Blocos inteiros"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Trilhas divididas em setores",
              "nota": "Organização dos pratos",
              "item": 0
            },
            {
              "t": 6.4,
              "pose": "point",
              "text": "Trilhas correspondentes: cilindro",
              "nota": "Mesmo número nos pratos",
              "item": 1
            },
            {
              "t": 12.8,
              "pose": "think",
              "text": "A unidade transferida é o bloco",
              "nota": "Mesmo ao pedir um byte",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 19
    },
    {
      "id": "s02",
      "fase": "conceito",
      "title": "Acesso ao disco tem três custos",
      "layout": "processo",
      "body": "Módulo 3 · Posicionamento e transferência",
      "visual": {
        "etapas": [
          {
            "titulo": "Seek",
            "detalhe": "Mover a cabeça até a trilha."
          },
          {
            "titulo": "Latência rotacional",
            "detalhe": "Esperar o setor chegar à cabeça."
          },
          {
            "titulo": "Transferência",
            "detalhe": "Ler ou gravar os bytes."
          }
        ]
      },
      "clips": [
        {
          "speech": "No disco giratório, o acesso envolve três etapas. Primeiro, o síque move a cabeça até a trilha. Depois, há a espera pela rotação do setor. Por fim, ocorre a transferência dos bytes. Síque e latência costumam pesar mais; por isso, ler em sequência é mais rápido do que saltar de lugar em lugar.",
          "durationSeconds": 22,
          "avatarLive": true,
          "audio": "audio/disco-buffers-e-blocagem/s02-c1.mp3",
          "words": "audio/disco-buffers-e-blocagem/s02-c1.words.json",
          "card": {
            "titulo": "Custos do disco",
            "itens": [
              "Seek",
              "Latência rotacional",
              "Transferência"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Mover a cabeça: seek",
              "nota": "Até a trilha desejada",
              "item": 0
            },
            {
              "t": 5.2,
              "pose": "point",
              "text": "Esperar o setor girar",
              "nota": "Latência rotacional",
              "item": 1
            },
            {
              "t": 10,
              "pose": "point",
              "text": "Transferir os bytes",
              "nota": "Leitura ou gravação",
              "item": 2
            },
            {
              "t": 14.8,
              "pose": "think",
              "text": "Sequencial reduz saltos",
              "nota": "Seek e latência têm custo",
              "item": 0
            }
          ]
        }
      ],
      "durationSeconds": 22
    },
    {
      "id": "s03",
      "fase": "conceito",
      "title": "Buffer reúne registros em memória",
      "layout": "conceito",
      "body": "Módulo 3 · Menos idas ao disco durante a leitura",
      "visual": {
        "pontos": [
          "Buffer é uma área da RAM para um bloco.",
          "O programa consome os registros já carregados.",
          "Na gravação, dados se acumulam antes de escrever o bloco.",
          "10 registros, fator 4: 3 acessos ao disco."
        ]
      },
      "clips": [
        {
          "speech": "Um bâfer é uma área da memória erre á eme que guarda um bloco lido do disco. O programa pode consumir vários registros dali antes de pedir outro bloco. Na gravação, os dados também podem se acumular no bâfer antes da escrita. No exemplo da aula, dez registros com fator de blocagem quatro exigem três acessos ao disco.",
          "durationSeconds": 22,
          "avatarLive": true,
          "audio": "audio/disco-buffers-e-blocagem/s03-c1.mp3",
          "words": "audio/disco-buffers-e-blocagem/s03-c1.words.json",
          "card": {
            "titulo": "Buffer e blocos",
            "itens": [
              "Área na RAM",
              "Reuso do bloco",
              "10 registros: 3 acessos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Buffer guarda um bloco na RAM",
              "nota": "Área de memória",
              "item": 0
            },
            {
              "t": 6.4,
              "pose": "point",
              "text": "Consuma vários registros",
              "nota": "Antes de buscar outro bloco",
              "item": 1
            },
            {
              "t": 12.8,
              "pose": "think",
              "text": "10 registros em 3 acessos",
              "nota": "Fator de blocagem 4",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 22
    },
    {
      "id": "s04",
      "fase": "conceito",
      "title": "Fator de blocagem conta registros",
      "layout": "conceito",
      "body": "Módulo 4 · B é o bloco; R é o registro",
      "visual": {
        "pontos": [
          "bfr = ⌊B / R⌋",
          "Sobra = B − bfr × R",
          "Só contam registros inteiros.",
          "O último bloco pode ficar parcialmente vazio."
        ]
      },
      "clips": [
        {
          "speech": "Chamamos fator de blocagem a quantidade de registros inteiros que cabem em um bloco. Dividimos o tamanho do bloco pelo tamanho do registro e arredondamos para baixo. A sobra é o tamanho do bloco menos o espaço ocupado por esses registros. Se a quantidade total não completar o último bloco, ele ainda é contado.",
          "durationSeconds": 21,
          "avatarLive": true,
          "audio": "audio/disco-buffers-e-blocagem/s04-c1.mp3",
          "words": "audio/disco-buffers-e-blocagem/s04-c1.words.json",
          "card": {
            "titulo": "Fator e sobra",
            "itens": [
              "Divisão inteira",
              "Registros completos",
              "Sobra no bloco"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Divida bloco por registro",
              "nota": "Arredonde para baixo",
              "item": 0
            },
            {
              "t": 6.4,
              "pose": "think",
              "text": "Conte apenas registros inteiros",
              "nota": "Fator de blocagem",
              "item": 1
            },
            {
              "t": 12.4,
              "pose": "point",
              "text": "Calcule a sobra",
              "nota": "Bloco menos bytes ocupados",
              "item": 2
            },
            {
              "t": 16.8,
              "pose": "wave",
              "text": "O último bloco também conta",
              "nota": "Pode ficar incompleto",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 21
    },
    {
      "id": "s05",
      "fase": "conceito",
      "title": "Registros podem cruzar blocos",
      "layout": "comparativo",
      "body": "Módulo 4 · Organização não espalhada e espalhada",
      "visual": {
        "colunas": [
          "Organização",
          "Regra",
          "Trade-off"
        ],
        "linhas": [
          [
            "Não espalhada",
            "Registro inteiro em um bloco",
            "Sobra sem uso"
          ],
          [
            "Espalhada",
            "Registro pode cruzar blocos",
            "Usa a sobra; acesso pode ler dois blocos"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Na organização não espalhada, nenhum registro atravessa o limite de um bloco. É simples, mas a sobra fica sem uso. Na espalhada, parte de um registro pode ocupar o bloco seguinte, aproveitando melhor o espaço. Como consequência, um registro pode exigir a leitura de mais de um bloco. Se o registro for maior que o bloco, a organização espalhada é necessária.",
          "durationSeconds": 25,
          "avatarLive": true,
          "audio": "audio/disco-buffers-e-blocagem/s05-c1.mp3",
          "words": "audio/disco-buffers-e-blocagem/s05-c1.words.json",
          "card": {
            "titulo": "Duas organizações",
            "itens": [
              "Não espalhada",
              "Espalhada",
              "Espaço e acessos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Registro inteiro no bloco",
              "nota": "Não espalhada",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 6,
              "pose": "think",
              "text": "A sobra fica sem uso",
              "nota": "Mais simples de processar",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 10.4,
              "pose": "point",
              "text": "O registro pode cruzar",
              "nota": "Organização espalhada",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 16.4,
              "pose": "think",
              "text": "Pode exigir mais de um bloco",
              "nota": "Necessária se R > B",
              "item": 2,
              "linhas": [
                2,
                2
              ]
            }
          ]
        }
      ],
      "durationSeconds": 25
    },
    {
      "id": "s06",
      "fase": "exemplo",
      "title": "Calcule fator, sobra e blocos",
      "layout": "exemplo-resolvido",
      "body": "Módulo 4 · B = 512 bytes · R = 71 bytes · 10 000 registros",
      "visual": {
        "problema": "Armazene 10 000 registros de 71 bytes em blocos de 512 bytes.",
        "passos": [
          {
            "titulo": "Fator",
            "detalhe": "⌊512 ÷ 71⌋ = 7 registros."
          },
          {
            "titulo": "Sobra",
            "detalhe": "512 − 7 × 71 = 15 bytes por bloco."
          },
          {
            "titulo": "Não espalhada",
            "detalhe": "⌈10 000 ÷ 7⌉ = 1 429 blocos."
          },
          {
            "titulo": "Espalhada",
            "detalhe": "⌈710 000 ÷ 512⌉ = 1 387 blocos."
          }
        ],
        "resultado": "Não espalhada perde a sobra; espalhada aproveita o espaço dos blocos."
      },
      "clips": [
        {
          "speech": "Vamos usar os valores do exercício. Em um bloco de quinhentos e doze bytes cabem sete registros de setenta e um bytes. Isso ocupa quatrocentos e noventa e sete bytes e deixa quinze livres. Para dez mil registros, a organização não espalhada precisa de mil quatrocentos e vinte e nove blocos. A espalhada precisa de mil trezentos e oitenta e sete.",
          "durationSeconds": 24,
          "avatarLive": true,
          "audio": "audio/disco-buffers-e-blocagem/s06-c1.mp3",
          "words": "audio/disco-buffers-e-blocagem/s06-c1.words.json",
          "card": {
            "titulo": "Exemplo · Blocagem",
            "itens": [
              "Fator: 7",
              "Sobra: 15 bytes",
              "Não espalhada: 1 429",
              "Espalhada: 1 387"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "512 ÷ 71: fator 7",
              "nota": "Só registros inteiros",
              "item": 0
            },
            {
              "t": 6.4,
              "pose": "point",
              "text": "Sobram 15 bytes",
              "nota": "512 − 7 × 71",
              "item": 1
            },
            {
              "t": 11.2,
              "pose": "think",
              "text": "Não espalhada: 1 429 blocos",
              "nota": "A sobra não é aproveitada",
              "item": 2
            },
            {
              "t": 16.8,
              "pose": "point",
              "text": "Espalhada: 1 387 blocos",
              "nota": "Aproveita a sobra",
              "item": 3
            }
          ]
        }
      ],
      "durationSeconds": 24
    }
  ]
}
```
