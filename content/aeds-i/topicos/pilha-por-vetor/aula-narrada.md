```aula-narrada
{
  "tema": "Pilha implementada por vetor",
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
      "topo": "tôpo"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "Do TAD ao vetor com limite",
      "layout": "gancho",
      "body": "Pilha por vetor · Representação e capacidade",
      "visual": {
        "cenario": "Já sabemos que LIFO restringe operações ao topo. Agora vamos representar essa pilha com posições de um vetor de tamanho fixo.",
        "objetivos": [
          "Representar o topo por um índice",
          "Implementar push e pop",
          "Tratar overflow e underflow",
          "Reconhecer o limite de capacidade"
        ]
      },
      "clips": [
        {
          "speech": "Na aula anterior, definimos o TAD Pilha e a regra LIFO. Agora escolhemos uma implementação: um vetor. Ela é simples e rápida, mas tem capacidade fixa, como uma estante com número limitado de espaços.",
          "durationSeconds": 15,
          "avatarLive": true,
          "card": {
            "titulo": "Da regra à memória",
            "itens": [
              "TAD e LIFO",
              "Vetor de posições",
              "Capacidade fixa"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "O TAD define o comportamento",
              "nota": "Operações apenas no topo",
              "item": 0
            },
            {
              "t": 5.3,
              "pose": "point",
              "text": "O vetor guarda os elementos",
              "nota": "Cada posição tem um índice",
              "item": 1
            },
            {
              "t": 10.7,
              "pose": "think",
              "text": "A estante tem tamanho definido",
              "nota": "A capacidade não cresce sozinha",
              "item": 2
            }
          ],
          "audio": "audio/s01-c1.mp3",
          "words": "audio/s01-c1.words.json"
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s02",
      "fase": "conceito",
      "title": "Topo indica a posição ocupada",
      "layout": "codigo",
      "body": "Vazio em -1; cheio em MAX - 1",
      "visual": {
        "linguagem": "c",
        "trecho": "#define MAX 100\n\ntypedef struct {\n    int dados[MAX];\n    int topo;\n} Pilha;",
        "explicacao": "topo guarda o índice do elemento mais recente. -1 indica vazia; MAX - 1 indica cheia."
      },
      "clips": [
        {
          "speech": "A estrutura tem um vetor de dados e um índice topo. Quando a pilha está vazia, topo vale menos um. Quando chega a MAX menos um, a última posição está ocupada e não cabe outro item.",
          "durationSeconds": 13,
          "avatarLive": true,
          "card": {
            "titulo": "Estado do vetor",
            "itens": [
              "dados guarda os itens",
              "topo marca o último",
              "-1 vazio; MAX - 1 cheio"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "O vetor guarda os elementos",
              "nota": "Capacidade MAX",
              "item": 0,
              "linhas": [
                1,
                5
              ]
            },
            {
              "t": 5.1,
              "pose": "point",
              "text": "topo aponta para o último",
              "nota": "Índice do valor mais recente",
              "item": 1,
              "linhas": [
                5,
                5
              ]
            },
            {
              "t": 10.2,
              "pose": "think",
              "text": "Reconheça vazio e cheio",
              "nota": "Menos um e MAX menos um",
              "item": 2,
              "linhas": [
                1,
                5
              ]
            }
          ],
          "audio": "audio/s02-c1.mp3",
          "words": "audio/s02-c1.words.json"
        }
      ],
      "durationSeconds": 13
    },
    {
      "id": "s03",
      "fase": "implementacao",
      "title": "Empilhar sobe e grava",
      "layout": "codigo",
      "body": "Verifique a capacidade antes de alterar",
      "visual": {
        "linguagem": "c",
        "trecho": "int empilha(Pilha *p, int x) {\n    if (p->topo == MAX - 1) return 0;\n    p->dados[++p->topo] = x;\n    return 1;\n}",
        "explicacao": "Se o vetor estiver cheio, retorne falha. Caso contrário, incremente topo e grave x na nova posição."
      },
      "clips": [
        {
          "speech": "Antes de empilhar, a função verifica se topo já está na última posição. Se estiver, retorna falha. Caso contrário, incrementa topo e grava o novo valor exatamente ali.",
          "durationSeconds": 13,
          "avatarLive": true,
          "card": {
            "titulo": "Operação empilha",
            "itens": [
              "Verifique se está cheio",
              "Incremente topo",
              "Grave o novo valor"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Impeça o overflow",
              "nota": "Teste topo antes de gravar",
              "item": 0,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 4.7,
              "pose": "point",
              "text": "Avance topo",
              "nota": "A próxima posição fica ocupada",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 9.3,
              "pose": "wave",
              "text": "Grave x na nova posição",
              "nota": "Empilhar altera uma posição",
              "item": 2,
              "linhas": [
                3,
                3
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
      "title": "Desempilhar lê e desce",
      "layout": "codigo",
      "body": "Retire o valor antes de mover topo",
      "visual": {
        "linguagem": "c",
        "trecho": "int desempilha(Pilha *p, int *x) {\n    if (p->topo == -1) return 0;\n    *x = p->dados[p->topo--];\n    return 1;\n}",
        "explicacao": "Em pilha vazia, retorne falha. Caso contrário, devolva o valor do topo e reduza o índice."
      },
      "clips": [
        {
          "speech": "Desempilhar também valida o estado: se topo vale menos um, a pilha está vazia e ocorre underflow. Caso contrário, copie o topo para x e só então desça o índice.",
          "durationSeconds": 12,
          "avatarLive": true,
          "card": {
            "titulo": "Operação desempilha",
            "itens": [
              "Evite underflow",
              "Devolva o topo",
              "Diminua o índice"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Pilha vazia: retorne falha",
              "nota": "topo igual a menos um",
              "item": 0,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 4.7,
              "pose": "point",
              "text": "Copie o valor do topo",
              "nota": "Guarde antes de descer",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 9.3,
              "pose": "point",
              "text": "topo recua uma posição",
              "nota": "O anterior vira o novo topo",
              "item": 2,
              "linhas": [
                3,
                3
              ]
            }
          ],
          "audio": "audio/s04-c1.mp3",
          "words": "audio/s04-c1.words.json"
        }
      ],
      "durationSeconds": 12
    },
    {
      "id": "s05",
      "fase": "exemplo",
      "title": "Acompanhe topo em cada operação",
      "layout": "processo",
      "body": "Vetor de capacidade 4 · Índices 0 a 3",
      "visual": {
        "etapas": [
          {
            "titulo": "Empilhe 10, 20, 30",
            "detalhe": "topo avança de -1 para 2."
          },
          {
            "titulo": "Desempilhe",
            "detalhe": "Sai 30; topo volta a 1."
          },
          {
            "titulo": "Empilhe 40 e 50",
            "detalhe": "topo chega a 3; o vetor está cheio."
          },
          {
            "titulo": "Tente empilhar 60",
            "detalhe": "A operação falha sem escrever fora do vetor."
          }
        ]
      },
      "clips": [
        {
          "speech": "Com capacidade quatro, empilhar dez, vinte e trinta leva topo ao índice dois. Desempilhar remove trinta e volta ao índice um. Depois, quarenta e cinquenta ocupam o vetor; tentar sessenta causa overflow.",
          "durationSeconds": 15,
          "avatarLive": true,
          "card": {
            "titulo": "Rastreie o índice",
            "itens": [
              "topo chega a 2",
              "30 sai",
              "Overflow ao tentar 60"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Três itens ocupam índices 0 a 2",
              "nota": "topo vale 2",
              "item": 0
            },
            {
              "t": 5.3,
              "pose": "point",
              "text": "Desempilhar remove 30",
              "nota": "topo volta a 1",
              "item": 1
            },
            {
              "t": 10.7,
              "pose": "think",
              "text": "O índice 3 já está ocupado",
              "nota": "60 não cabe; sinalize overflow",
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
      "title": "Operações são rápidas, capacidade fixa",
      "layout": "comparativo",
      "body": "A memória reservada não varia com o tamanho atual",
      "visual": {
        "colunas": [
          "Aspecto",
          "Pilha por vetor"
        ],
        "linhas": [
          [
            "Empilhar e desempilhar",
            "O(1)"
          ],
          [
            "Memória reservada",
            "MAX posições"
          ],
          [
            "Limite",
            "Capacidade fixa"
          ],
          [
            "Risco",
            "Overflow ou espaço desperdiçado"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Empilhar e desempilhar custam ordem de um, pois só mudam o topo e uma posição. Em troca, o vetor reserva MAX posições mesmo quando poucas são usadas e não ultrapassa sua capacidade.",
          "durationSeconds": 13,
          "avatarLive": true,
          "card": {
            "titulo": "Trade-off do vetor",
            "itens": [
              "Operações O de um",
              "Memória reservada",
              "Limite MAX"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Poucas posições mudam",
              "nota": "Empilha e desempilha em O(1)",
              "item": 0,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 5.1,
              "pose": "think",
              "text": "MAX fica reservado",
              "nota": "Mesmo com a pilha pequena",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 10.2,
              "pose": "point",
              "text": "Há um limite definido",
              "nota": "Overflow se o vetor encher",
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
      "durationSeconds": 13
    },
    {
      "id": "s07",
      "fase": "pratica",
      "title": "Reconheça o overflow",
      "layout": "quiz",
      "body": "O último índice válido é MAX - 1",
      "visual": {
        "pergunta": "Em um vetor com MAX = 4 e topo = 3, o que empilha deve fazer?",
        "opcoes": [
          {
            "texto": "Rejeitar a operação: a pilha está cheia.",
            "correta": true
          },
          {
            "texto": "Gravar em dados[4].",
            "correta": false
          },
          {
            "texto": "Mover todos os itens uma posição.",
            "correta": false
          }
        ],
        "dica": "Os índices válidos começam em zero.",
        "explicacao": "Com quatro posições, os índices vão de zero a três. topo igual a MAX menos um indica que a pilha está cheia."
      },
      "clips": [
        {
          "speech": "O vetor tem quatro posições, numeradas de zero a três. Se topo já vale três, a última posição está ocupada. Qual ação evita escrever fora dos limites?",
          "durationSeconds": 12,
          "avatarLive": true,
          "card": {
            "titulo": "Vetor cheio",
            "itens": [
              "Índices 0 a 3",
              "topo já vale 3",
              "Rejeite empilha"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Quatro posições começam em zero",
              "nota": "Último índice é três",
              "item": 0
            },
            {
              "t": 4,
              "pose": "think",
              "text": "topo já ocupa a última",
              "nota": "A pilha está cheia",
              "item": 1
            },
            {
              "t": 8,
              "pose": "wave",
              "text": "Marque a ação segura",
              "nota": "Retorne falha sem escrever",
              "item": 2
            }
          ],
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json"
        }
      ],
      "durationSeconds": 12
    },
    {
      "id": "s08",
      "fase": "sintese",
      "title": "O vetor é simples, mas tem limite",
      "layout": "recap",
      "body": "Pilha por vetor · Síntese",
      "visual": {
        "pontos": [
          "topo igual a -1 representa pilha vazia.",
          "Empilhar incrementa topo e grava.",
          "Desempilhar devolve o topo e o decrementa.",
          "MAX fixa a capacidade; a próxima aula remove esse limite."
        ]
      },
      "clips": [
        {
          "speech": "No vetor, topo acompanha a última posição ocupada. Empilhar sobe e grava; desempilhar devolve e desce. Como MAX é fixo, a próxima aula usa nós dinâmicos para a pilha crescer conforme a memória disponível.",
          "durationSeconds": 15,
          "avatarLive": true,
          "card": {
            "titulo": "Próximo passo",
            "itens": [
              "Índice topo",
              "Capacidade MAX",
              "Nós dinâmicos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "topo representa o estado",
              "nota": "Menos um significa vazia",
              "item": 0
            },
            {
              "t": 5.3,
              "pose": "point",
              "text": "MAX limita o vetor",
              "nota": "Capacidade previamente definida",
              "item": 1
            },
            {
              "t": 10.7,
              "pose": "wave",
              "text": "Agora, pilha encadeada",
              "nota": "Alocação dinâmica de nós",
              "item": 2
            }
          ],
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json"
        }
      ],
      "durationSeconds": 15
    }
  ]
}
```
