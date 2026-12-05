```aula-narrada
{
  "tema": "Exercícios sobre pilhas",
  "config": {
    "personagem": "Rafa IA",
    "arquitetura": "avatarLive",
    "maxClipSeconds": 17,
    "maxSlides": 7,
    "maxClipes": 7,
    "charsPorSegundo": 14.5,
    "glossarioPronuncia": {
      "AEDS I": "AEDS um",
      "LIFO": "laifo",
      "MAX": "máx",
      "O(1)": "ordem de um",
      "topo": "tôpo"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "Da regra às decisões de implementação",
      "layout": "gancho",
      "body": "Pilha · Exercícios integrados",
      "visual": {
        "cenario": "Já estudamos LIFO, o TAD, pilhas por vetor e por nós, e aplicações. Agora use esses conhecimentos para prever estados e escolher operações.",
        "objetivos": [
          "Rastrear push e pop",
          "Identificar overflow e underflow",
          "Comparar vetor e nós",
          "Aplicar LIFO a delimitadores"
        ]
      },
      "clips": [
        {
          "speech": "Nas aulas anteriores, definimos LIFO, implementamos pilhas por vetor e por nós e vimos aplicações. Agora conecte tudo: acompanhe cada estado, confira os limites e escolha a operação adequada.",
          "durationSeconds": 14,
          "avatarLive": true,
          "card": {
            "titulo": "Desafio integrado",
            "itens": [
              "Conceito LIFO",
              "Duas implementações",
              "Aplicações reais"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Começamos pela regra LIFO",
              "nota": "Último entra, primeiro sai",
              "item": 0
            },
            {
              "t": 4.7,
              "pose": "point",
              "text": "Compare vetor e encadeada",
              "nota": "Capacidade e memória",
              "item": 1
            },
            {
              "t": 9.3,
              "pose": "wave",
              "text": "Aplique a pilha aos problemas",
              "nota": "Agora é sua vez",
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
      "fase": "exemplo",
      "title": "Rastreie uma sequência de operações",
      "layout": "exemplo-resolvido",
      "body": "Push(5), Push(8), Pop(), Push(2), Push(9), Pop()",
      "visual": {
        "problema": "Pilha inicialmente vazia. Qual elemento fica no topo após a sequência?",
        "passos": [
          {
            "titulo": "Empilhe 5 e 8",
            "detalhe": "A pilha fica [5, 8]."
          },
          {
            "titulo": "Desempilhe",
            "detalhe": "Sai 8; fica [5]."
          },
          {
            "titulo": "Empilhe 2 e 9",
            "detalhe": "A pilha fica [5, 2, 9]."
          },
          {
            "titulo": "Desempilhe",
            "detalhe": "Sai 9; o topo restante é 2."
          }
        ],
        "resultado": "Pilha final: [5, 2] · Topo: 2"
      },
      "clips": [
        {
          "speech": "A pilha começa vazia. Cinco e oito entram; o primeiro pop remove oito. Depois entram dois e nove; o último pop remove nove. Restam cinco e dois, então dois fica no topo.",
          "durationSeconds": 15,
          "avatarLive": true,
          "card": {
            "titulo": "Rastreie o topo",
            "itens": [
              "Pop remove 8",
              "Depois remove 9",
              "Topo final é 2"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Após dois push: [5, 8]",
              "nota": "Oito está no topo",
              "item": 0
            },
            {
              "t": 5.1,
              "pose": "point",
              "text": "Depois: [5, 2, 9]",
              "nota": "Nove está no topo",
              "item": 1
            },
            {
              "t": 10.2,
              "pose": "wave",
              "text": "Após pop, sobra topo 2",
              "nota": "Estado final: [5, 2]",
              "item": 2
            }
          ],
          "audio": "audio/s02-c1.mp3",
          "words": "audio/s02-c1.words.json"
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s03",
      "fase": "pratica",
      "title": "Diferencie overflow e underflow",
      "layout": "comparativo",
      "body": "A implementação determina qual limite se aplica",
      "visual": {
        "colunas": [
          "Estado",
          "Tentativa",
          "Resultado"
        ],
        "linhas": [
          [
            "Vetor cheio",
            "Push",
            "Overflow"
          ],
          [
            "Pilha vazia",
            "Pop",
            "Underflow"
          ],
          [
            "Encadeada sem memória",
            "Push",
            "Falha de malloc"
          ]
        ]
      },
      "clips": [
        {
          "speech": "O vetor cheio rejeita um novo push por overflow. A pilha vazia não pode fazer pop: isso é underflow. Na versão encadeada, push pode falhar se malloc não conseguir memória.",
          "durationSeconds": 13,
          "avatarLive": true,
          "card": {
            "titulo": "Reconheça a falha",
            "itens": [
              "Cheia: overflow",
              "Vazia: underflow",
              "malloc pode falhar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Vetor cheio e novo push",
              "nota": "Overflow",
              "item": 0,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 4.7,
              "pose": "think",
              "text": "Pilha vazia e pop",
              "nota": "Underflow",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 9.3,
              "pose": "point",
              "text": "Alocação também pode falhar",
              "nota": "Confira malloc",
              "item": 2,
              "linhas": [
                4,
                4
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
      "fase": "analise",
      "title": "Escolha a representação pelo requisito",
      "layout": "comparativo",
      "body": "Ambas mantêm LIFO e operações no topo em O(1)",
      "visual": {
        "colunas": [
          "Requisito",
          "Vetor",
          "Encadeada"
        ],
        "linhas": [
          [
            "Tamanho máximo conhecido",
            "Adequada",
            "Possível"
          ],
          [
            "Crescimento imprevisível",
            "Limite MAX",
            "Mais flexível"
          ],
          [
            "Memória por elemento",
            "Dado",
            "Dado e ponteiro"
          ],
          [
            "Cuidado principal",
            "Overflow",
            "malloc e free"
          ]
        ]
      },
      "clips": [
        {
          "speech": "As duas versões preservam LIFO e operações em ordem de um. Se o limite é conhecido, o vetor pode ser simples e compacto. Se o tamanho varia, a encadeada é flexível, mas cada nó precisa ser gerenciado.",
          "durationSeconds": 15,
          "avatarLive": true,
          "card": {
            "titulo": "Decida pelo contexto",
            "itens": [
              "Tamanho conhecido",
              "Crescimento variável",
              "Gerencie recursos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Limite conhecido favorece vetor",
              "nota": "Capacidade definida",
              "item": 0,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 5.1,
              "pose": "point",
              "text": "Crescimento variável favorece nós",
              "nota": "Alocação dinâmica",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 10.2,
              "pose": "think",
              "text": "Considere memória e falhas",
              "nota": "Overflow ou malloc e free",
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
      "durationSeconds": 15
    },
    {
      "id": "s05",
      "fase": "exemplo",
      "title": "Use LIFO para validar delimitadores",
      "layout": "processo",
      "body": "O último símbolo aberto precisa fechar primeiro",
      "visual": {
        "etapas": [
          {
            "titulo": "Leia (",
            "detalhe": "Empilhe a abertura."
          },
          {
            "titulo": "Leia [",
            "detalhe": "Empilhe acima do parêntese."
          },
          {
            "titulo": "Leia )",
            "detalhe": "O topo é [, portanto não combina."
          },
          {
            "titulo": "Conclua",
            "detalhe": "A expressão (a+[b)] não é balanceada."
          }
        ]
      },
      "clips": [
        {
          "speech": "Ao ler parêntese e colchete abertos, ambos entram na pilha, com colchete no topo. Quando aparece fecha parêntese, o topo não combina. A expressão está desbalanceada.",
          "durationSeconds": 13,
          "avatarLive": true,
          "card": {
            "titulo": "Teste a ordem",
            "itens": [
              "Empilhe as aberturas",
              "Confira o topo",
              "Rejeite o par incorreto"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "( entra na pilha",
              "nota": "Primeira abertura",
              "item": 0
            },
            {
              "t": 4.7,
              "pose": "point",
              "text": "[ passa ao topo",
              "nota": "Último símbolo aberto",
              "item": 1
            },
            {
              "t": 9.3,
              "pose": "think",
              "text": ") não combina com [",
              "nota": "Expressão inválida",
              "item": 2
            }
          ],
          "audio": "audio/s05-c1.mp3",
          "words": "audio/s05-c1.words.json"
        }
      ],
      "durationSeconds": 13
    },
    {
      "id": "s06",
      "fase": "pratica",
      "title": "Resolva o caso sem consultar o gabarito",
      "layout": "quiz",
      "body": "Pilha vazia: Push(5), Push(8), Pop(), Push(2), Push(9), Pop()",
      "visual": {
        "pergunta": "Qual valor fica no topo depois dessas operações?",
        "opcoes": [
          {
            "texto": "2",
            "correta": true
          },
          {
            "texto": "5",
            "correta": false
          },
          {
            "texto": "8",
            "correta": false
          }
        ],
        "dica": "Desenhe a pilha após cada push e pop.",
        "explicacao": "O primeiro pop remove 8 e o segundo remove 9. Restam 5 e 2, com 2 no topo."
      },
      "clips": [
        {
          "speech": "Agora resolva sem olhar o passo a passo anterior. Faça uma pilha vazia, aplique push e pop na ordem indicada e acompanhe quem permanece no topo.",
          "durationSeconds": 10,
          "pausa": true,
          "avatarLive": true,
          "card": {
            "titulo": "Sua vez de rastrear",
            "itens": [
              "Siga a sequência",
              "Atualize o topo",
              "Escolha o valor final"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Siga cada operação",
              "nota": "Não pule nenhum passo",
              "item": 0
            },
            {
              "t": 4,
              "pose": "think",
              "text": "Atualize quem está no topo",
              "nota": "Pop remove o último que entrou",
              "item": 1
            },
            {
              "t": 8,
              "pose": "wave",
              "text": "Marque sua resposta",
              "nota": "Confira depois o feedback",
              "item": 2
            }
          ],
          "audio": "audio/s06-c1.mp3",
          "words": "audio/s06-c1.words.json"
        }
      ],
      "durationSeconds": 10
    },
    {
      "id": "s07",
      "fase": "sintese",
      "title": "Rastreie antes de responder",
      "layout": "recap",
      "body": "Pilha · Síntese dos exercícios",
      "visual": {
        "pontos": [
          "Acompanhe o topo após cada operação.",
          "Pop remove o último elemento inserido.",
          "Overflow depende de capacidade fixa; underflow, de pilha vazia.",
          "A escolha entre vetor e nós depende do requisito."
        ]
      },
      "clips": [
        {
          "speech": "Para resolver exercícios, atualize o topo a cada operação. Diferencie overflow de underflow, escolha a representação conforme o tamanho esperado e aplique LIFO às situações do problema.",
          "durationSeconds": 13,
          "avatarLive": true,
          "card": {
            "titulo": "Método de resolução",
            "itens": [
              "Rastreie o topo",
              "Classifique os limites",
              "Aplique LIFO"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Atualize o estado passo a passo",
              "nota": "Topo após cada operação",
              "item": 0
            },
            {
              "t": 4.7,
              "pose": "think",
              "text": "Nomeie o caso de limite",
              "nota": "Overflow ou underflow",
              "item": 1
            },
            {
              "t": 9.3,
              "pose": "wave",
              "text": "Use a regra LIFO",
              "nota": "Último entra, primeiro sai",
              "item": 2
            }
          ],
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json"
        }
      ],
      "durationSeconds": 13
    }
  ]
}
```
