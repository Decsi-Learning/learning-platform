```aula-narrada
{
  "tema": "Fila circular por vetor",
  "config": {
    "personagem": "Rafa IA",
    "arquitetura": "avatarLive",
    "maxClipSeconds": 17,
    "maxSlides": 8,
    "maxClipes": 8,
    "charsPorSegundo": 14.5,
    "glossarioPronuncia": {
      "AEDS I": "AEDS um",
      "MAX": "máx",
      "O(1)": "ordem de um",
      "inicio": "início"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "Do FIFO ao vetor circular",
      "layout": "gancho",
      "body": "Fila por vetor · Início, contador e módulo",
      "visual": {
        "cenario": "O TAD Fila exige inserir no fim e remover no início. Num vetor linear, remover da posição zero desloca os demais elementos.",
        "objetivos": [
          "Representar a frente com inicio",
          "Reaproveitar posições com módulo",
          "Controlar o tamanho com n",
          "Tratar overflow e underflow"
        ]
      },
      "clips": [
        {
          "speech": "Na aula anterior, vimos que a fila segue FIFO. Uma implementação simples deslocaria todos os elementos após cada remoção. Vamos evitar isso movendo o índice da frente e tratando o vetor como um círculo.",
          "durationSeconds": 14,
          "avatarLive": true,
          "card": {
            "titulo": "Sem deslocar elementos",
            "itens": [
              "TAD segue FIFO",
              "Frente avança",
              "Vetor dá a volta"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "FIFO define a ordem",
              "nota": "Sai pela frente",
              "item": 0
            },
            {
              "t": 5.1,
              "pose": "think",
              "text": "Deslocar custa tempo",
              "nota": "Evite mover todos os itens",
              "item": 1
            },
            {
              "t": 10.2,
              "pose": "wave",
              "text": "Faça o vetor circular",
              "nota": "Reutilize o espaço inicial",
              "item": 2
            }
          ],
          "audio": "audio/s01-c1.mp3",
          "words": "audio/s01-c1.words.json"
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s02",
      "fase": "conceito",
      "title": "Início e n definem o estado",
      "layout": "codigo",
      "body": "n distingue fila vazia de fila cheia",
      "visual": {
        "linguagem": "c",
        "trecho": "#define MAX 100\n\ntypedef struct {\n    int dados[MAX];\n    int inicio;\n    int n;\n} Fila;",
        "explicacao": "inicio indica a frente; n conta os elementos. Vazia: n == 0. Cheia: n == MAX."
      },
      "clips": [
        {
          "speech": "A estrutura guarda o vetor, o índice início da frente e o contador ene. Ene igual a zero indica fila vazia; ene igual a máx indica fila cheia. Esse contador remove a ambiguidade dos índices.",
          "durationSeconds": 14,
          "avatarLive": true,
          "card": {
            "titulo": "Estado da fila",
            "itens": [
              "inicio indica a frente",
              "n conta elementos",
              "0 vazia; MAX cheia"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "inicio marca a frente",
              "nota": "Posição do primeiro elemento",
              "item": 0,
              "linhas": [
                3,
                6
              ]
            },
            {
              "t": 5.1,
              "pose": "point",
              "text": "n conta os elementos",
              "nota": "Tamanho atual",
              "item": 1,
              "linhas": [
                6,
                6
              ]
            },
            {
              "t": 10.2,
              "pose": "think",
              "text": "n distingue vazia de cheia",
              "nota": "Zero ou MAX",
              "item": 2,
              "linhas": [
                1,
                6
              ]
            }
          ],
          "audio": "audio/s02-c1.mp3",
          "words": "audio/s02-c1.words.json"
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s03",
      "fase": "implementacao",
      "title": "Enfileirar calcula a posição circular",
      "layout": "codigo",
      "body": "A posição seguinte usa o resto da divisão",
      "visual": {
        "linguagem": "c",
        "trecho": "int enfileira(Fila *f, int x) {\n    if (f->n == MAX) return 0;\n    int pos = (f->inicio + f->n) % MAX;\n    f->dados[pos] = x;\n    f->n++;\n    return 1;\n}",
        "explicacao": "Rejeite a fila cheia. A fórmula (inicio + n) % MAX avança após o último e retorna ao índice zero se necessário."
      },
      "clips": [
        {
          "speech": "Primeiro, rejeite a fila cheia. A posição é início mais ene, módulo máx. O resto mantém o índice dentro do vetor e faz a posição retornar a zero quando ultrapassa o último índice.",
          "durationSeconds": 13,
          "avatarLive": true,
          "card": {
            "titulo": "Operação enfileira",
            "itens": [
              "Valide capacidade",
              "Calcule posição",
              "Grave e incremente n"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Evite overflow",
              "nota": "n igual a MAX",
              "item": 0,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 5.1,
              "pose": "point",
              "text": "Use inicio + n módulo MAX",
              "nota": "A posição dá a volta",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 10.2,
              "pose": "wave",
              "text": "Grave o item e conte",
              "nota": "n aumenta em um",
              "item": 2,
              "linhas": [
                4,
                5
              ]
            }
          ],
          "audio": "audio/s03-c1.mp3",
          "words": "audio/s03-c1.words.json"
        }
      ],
      "durationSeconds": 13
    },
    {
      "id": "s04",
      "fase": "implementacao",
      "title": "Desenfileirar avança a frente",
      "layout": "codigo",
      "body": "A frente dá a volta sem mover os dados",
      "visual": {
        "linguagem": "c",
        "trecho": "int desenfileira(Fila *f, int *x) {\n    if (f->n == 0) return 0;\n    *x = f->dados[f->inicio];\n    f->inicio = (f->inicio + 1) % MAX;\n    f->n--;\n    return 1;\n}",
        "explicacao": "Rejeite a fila vazia. Leia o elemento da frente, avance inicio com módulo e reduza n."
      },
      "clips": [
        {
          "speech": "Se ene vale zero, a fila está vazia e a operação falha. Caso contrário, devolva o elemento em início, avance esse índice com módulo máx e diminua ene. Nenhum outro elemento se desloca.",
          "durationSeconds": 14,
          "avatarLive": true,
          "card": {
            "titulo": "Operação desenfileira",
            "itens": [
              "Valide fila não vazia",
              "Leia a frente",
              "Avance inicio e reduza n"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Evite underflow",
              "nota": "n igual a zero",
              "item": 0,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 5.1,
              "pose": "point",
              "text": "Devolva o item da frente",
              "nota": "dados[inicio]",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 10.2,
              "pose": "point",
              "text": "Avance com módulo",
              "nota": "Reduza n sem deslocar",
              "item": 2,
              "linhas": [
                4,
                5
              ]
            }
          ],
          "audio": "audio/s04-c1.mp3",
          "words": "audio/s04-c1.words.json"
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s05",
      "fase": "exemplo",
      "title": "Veja o fim voltar ao índice zero",
      "layout": "processo",
      "body": "Fila de capacidade 4 · Enfileire 10, 20, 30",
      "visual": {
        "etapas": [
          {
            "titulo": "Desenfileire 10",
            "detalhe": "inicio passa a 1; restam 20 e 30."
          },
          {
            "titulo": "Enfileire 40",
            "detalhe": "Vai ao índice 3."
          },
          {
            "titulo": "Enfileire 50",
            "detalhe": "(1 + 3) % 4 = 0; o fim volta ao começo."
          },
          {
            "titulo": "Tente inserir 60",
            "detalhe": "n == 4: a fila está cheia."
          }
        ]
      },
      "clips": [
        {
          "speech": "Com capacidade quatro, depois de remover dez, início vale um e restam vinte e trinta. Quarenta ocupa o índice três. Cinquenta volta ao índice zero, pois um mais três, módulo quatro, é zero.",
          "durationSeconds": 15,
          "avatarLive": true,
          "card": {
            "titulo": "Rastreie o círculo",
            "itens": [
              "inicio avança",
              "40 ocupa índice 3",
              "50 retorna ao índice 0"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Remover 10 avança inicio",
              "nota": "inicio vale 1",
              "item": 0
            },
            {
              "t": 5.3,
              "pose": "point",
              "text": "40 ocupa a última posição",
              "nota": "Índice 3",
              "item": 1
            },
            {
              "t": 10.7,
              "pose": "wave",
              "text": "50 dá a volta para zero",
              "nota": "A fórmula usa módulo",
              "item": 2
            }
          ],
          "audio": "audio/s05-c1.mp3",
          "words": "audio/s05-c1.words.json"
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s06",
      "fase": "analise",
      "title": "Módulo evita deslocamentos",
      "layout": "comparativo",
      "body": "Fila circular mantém as operações em tempo constante",
      "visual": {
        "colunas": [
          "Operação",
          "Custo",
          "Ação"
        ],
        "linhas": [
          [
            "Enfileirar",
            "O(1)",
            "Calcula posição e grava"
          ],
          [
            "Desenfileirar",
            "O(1)",
            "Lê e avança inicio"
          ],
          [
            "Memória",
            "MAX posições",
            "Capacidade fixa"
          ],
          [
            "Cheia",
            "Overflow",
            "n == MAX"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Enfileirar calcula uma posição e grava; desenfileirar lê e avança início. Ambas custam ordem de um. O vetor ainda tem capacidade fixa, e ene também permite detectar quando está cheio.",
          "durationSeconds": 14,
          "avatarLive": true,
          "card": {
            "titulo": "Custo da implementação",
            "itens": [
              "Enfileira em O de um",
              "Desenfileira em O de um",
              "Capacidade MAX"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Grave em uma posição",
              "nota": "Enfileirar é O(1)",
              "item": 0,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 4.7,
              "pose": "point",
              "text": "Avance inicio",
              "nota": "Desenfileirar é O(1)",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 9.3,
              "pose": "think",
              "text": "O limite fixo continua",
              "nota": "Overflow quando n vale MAX",
              "item": 2,
              "linhas": [
                4,
                5
              ]
            }
          ],
          "audio": "audio/s06-c1.mp3",
          "words": "audio/s06-c1.words.json"
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s07",
      "fase": "pratica",
      "title": "Calcule a próxima posição",
      "layout": "quiz",
      "body": "Use (inicio + n) % MAX",
      "visual": {
        "pergunta": "Com MAX = 5, inicio = 3 e n = 2, onde entra o próximo item?",
        "opcoes": [
          {
            "texto": "Índice 0.",
            "correta": true
          },
          {
            "texto": "Índice 5.",
            "correta": false
          },
          {
            "texto": "Índice 2.",
            "correta": false
          }
        ],
        "dica": "Some inicio e n; depois calcule o resto da divisão por MAX.",
        "explicacao": "(3 + 2) % 5 = 0. A posição dá a volta; índice 5 não existe no vetor."
      },
      "clips": [
        {
          "speech": "Some início três e ene dois. O total é cinco; cinco módulo cinco resulta em zero. Qual índice válido recebe o novo elemento?",
          "durationSeconds": 11,
          "avatarLive": true,
          "card": {
            "titulo": "Pratique o módulo",
            "itens": [
              "Some inicio e n",
              "Calcule o resto",
              "Marque o índice"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A soma é cinco",
              "nota": "3 + 2",
              "item": 0
            },
            {
              "t": 3.7,
              "pose": "point",
              "text": "Cinco módulo cinco é zero",
              "nota": "A posição volta ao início",
              "item": 1
            },
            {
              "t": 7.3,
              "pose": "wave",
              "text": "Escolha o índice",
              "nota": "Cinco não é índice válido",
              "item": 2
            }
          ],
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json"
        }
      ],
      "durationSeconds": 11
    },
    {
      "id": "s08",
      "fase": "sintese",
      "title": "A fila circular reutiliza espaços",
      "layout": "recap",
      "body": "Fila por vetor · Síntese",
      "visual": {
        "pontos": [
          "inicio marca a frente e n conta elementos.",
          "A posição de inserção é (inicio + n) % MAX.",
          "Desenfileirar avança inicio sem deslocar dados.",
          "A próxima aula usa nós para remover a capacidade fixa."
        ]
      },
      "clips": [
        {
          "speech": "A fila circular usa início e ene para controlar o vetor. Módulo faz o índice dar a volta; desenfileirar apenas avança a frente. Como MAX continua fixo, a próxima aula usa nós encadeados.",
          "durationSeconds": 14,
          "avatarLive": true,
          "card": {
            "titulo": "Próximo passo",
            "itens": [
              "inicio e n",
              "Módulo e volta",
              "Fila encadeada"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "inicio e n descrevem a fila",
              "nota": "Frente e quantidade",
              "item": 0
            },
            {
              "t": 5,
              "pose": "point",
              "text": "Módulo reutiliza o começo",
              "nota": "Sem deslocar elementos",
              "item": 1
            },
            {
              "t": 10,
              "pose": "wave",
              "text": "Agora, nós dinâmicos",
              "nota": "Fila encadeada",
              "item": 2
            }
          ],
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json"
        }
      ],
      "durationSeconds": 14
    }
  ]
}
```
