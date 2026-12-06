```aula-narrada
{
  "tema": "Exercícios sobre filas",
  "config": {
    "personagem": "Rafa IA",
    "arquitetura": "avatarLive",
    "maxClipSeconds": 17,
    "maxSlides": 7,
    "maxClipes": 7,
    "charsPorSegundo": 14.5,
    "glossarioPronuncia": {
      "AEDS I": "AEDS um",
      "FIFO": "fífo",
      "MAX": "máx",
      "O(1)": "ordem de um"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "Da regra FIFO às decisões práticas",
      "layout": "gancho",
      "body": "Fila · Exercícios integrados",
      "visual": {
        "cenario": "Já estudamos FIFO, vetor circular, nós encadeados e aplicações. Agora vamos rastrear estados, calcular índices e escolher a estrutura certa.",
        "objetivos": [
          "Acompanhar enfileirar e desenfileirar",
          "Calcular posições com módulo",
          "Tratar casos de fila vazia",
          "Aplicar FIFO à busca em largura"
        ]
      },
      "clips": [
        {
          "speech": "Nas aulas anteriores, vimos o TAD Fila, as versões por vetor e por nós, e aplicações como busca em largura. Agora conecte tudo: acompanhe cada elemento, calcule os índices e respeite FIFO.",
          "durationSeconds": 14,
          "avatarLive": true,
          "card": {
            "titulo": "Desafio integrado",
            "itens": [
              "Conceito FIFO",
              "Duas representações",
              "Aplicações práticas"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "FIFO define quem sai",
              "nota": "Primeiro a chegar",
              "item": 0
            },
            {
              "t": 5.1,
              "pose": "point",
              "text": "Compare vetor e encadeada",
              "nota": "Índices ou ponteiros",
              "item": 1
            },
            {
              "t": 10.2,
              "pose": "wave",
              "text": "Aplique a fila aos problemas",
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
      "title": "Rastreie quem fica na frente",
      "layout": "exemplo-resolvido",
      "body": "Enfileira(5), Enfileira(8), Desenfileira(), Enfileira(2), Enfileira(9), Desenfileira()",
      "visual": {
        "problema": "Fila vazia. Qual elemento está na frente depois da sequência?",
        "passos": [
          {
            "titulo": "Enfileire 5 e 8",
            "detalhe": "Fila: [5, 8]."
          },
          {
            "titulo": "Desenfileire",
            "detalhe": "Sai 5; fila: [8]."
          },
          {
            "titulo": "Enfileire 2 e 9",
            "detalhe": "Fila: [8, 2, 9]."
          },
          {
            "titulo": "Desenfileire",
            "detalhe": "Sai 8; a frente passa a ser 2."
          }
        ],
        "resultado": "Fila final: [2, 9] · Frente: 2"
      },
      "clips": [
        {
          "speech": "Cinco e oito entram; o primeiro desenfileirar remove cinco. Dois e nove entram depois. O próximo desenfileirar remove oito. Restam dois e nove, com dois na frente.",
          "durationSeconds": 14,
          "avatarLive": true,
          "card": {
            "titulo": "Rastreie FIFO",
            "itens": [
              "Sai 5 primeiro",
              "Depois sai 8",
              "Frente final: 2"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A fila fica [5, 8]",
              "nota": "Cinco está na frente",
              "item": 0
            },
            {
              "t": 4.7,
              "pose": "point",
              "text": "Depois fica [8, 2, 9]",
              "nota": "Oito é o mais antigo",
              "item": 1
            },
            {
              "t": 9.3,
              "pose": "wave",
              "text": "Frente final é 2",
              "nota": "A fila termina [2, 9]",
              "item": 2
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
      "fase": "pratica",
      "title": "Use módulo ao dar a volta",
      "layout": "exemplo-resolvido",
      "body": "Fila circular: MAX = 4, inicio = 2, n = 3",
      "visual": {
        "problema": "Calcule a posição do próximo elemento.",
        "passos": [
          {
            "titulo": "Some os índices",
            "detalhe": "inicio + n = 2 + 3 = 5."
          },
          {
            "titulo": "Aplique módulo",
            "detalhe": "5 % 4 = 1."
          },
          {
            "titulo": "Verifique capacidade",
            "detalhe": "n = 3, então ainda há espaço."
          }
        ],
        "resultado": "O próximo elemento vai para dados[1]."
      },
      "clips": [
        {
          "speech": "A posição é início mais ene, módulo máx. Dois mais três é cinco; cinco módulo quatro é um. Como ene é três, ainda há uma posição livre, e o elemento entra no índice um.",
          "durationSeconds": 13,
          "avatarLive": true,
          "card": {
            "titulo": "Calcule a posição",
            "itens": [
              "Some 2 + 3",
              "Calcule 5 % 4",
              "Escreva no índice 1"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "inicio + n resulta em 5",
              "nota": "2 + 3",
              "item": 0
            },
            {
              "t": 5.1,
              "pose": "point",
              "text": "5 módulo 4 é 1",
              "nota": "A posição dá a volta",
              "item": 1
            },
            {
              "t": 10.2,
              "pose": "wave",
              "text": "Grave no índice 1",
              "nota": "Ainda há espaço",
              "item": 2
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
      "fase": "pratica",
      "title": "Corrija os ponteiros da fila vazia",
      "layout": "conceito",
      "body": "Remover o único nó também exige atualizar fim",
      "visual": {
        "pontos": [
          "Antes: inicio e fim apontam para o único nó.",
          "Desenfileirar avança inicio para NULL.",
          "Quando inicio fica NULL, fim também deve ser NULL.",
          "Libere o nó removido sem deixar ponteiros pendentes."
        ],
        "erroComum": "Deixar fim apontando para o nó liberado causa acesso inválido na próxima inserção."
      },
      "clips": [
        {
          "speech": "Em uma fila encadeada com um único nó, início e fim apontam para ele. Ao desenfileirar, início vira nul; nesse momento, fim também deve virar nul antes de a memória ser reutilizada.",
          "durationSeconds": 13,
          "avatarLive": true,
          "card": {
            "titulo": "Fila com um nó",
            "itens": [
              "inicio e fim coincidem",
              "inicio vira NULL",
              "fim também vira NULL"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Um nó é início e fim",
              "nota": "Ambos apontam para ele",
              "item": 0
            },
            {
              "t": 4.7,
              "pose": "point",
              "text": "A remoção esvazia a fila",
              "nota": "inicio recebe NULL",
              "item": 1
            },
            {
              "t": 9.3,
              "pose": "think",
              "text": "Corrija fim antes do free",
              "nota": "Evite ponteiro pendente",
              "item": 2
            }
          ],
          "audio": "audio/s04-c1.mp3",
          "words": "audio/s04-c1.words.json"
        }
      ],
      "durationSeconds": 13
    },
    {
      "id": "s05",
      "fase": "analise",
      "title": "Fila ou pilha depende da ordem",
      "layout": "comparativo",
      "body": "Escolha a estrutura pela ordem exigida",
      "visual": {
        "colunas": [
          "Problema",
          "Estrutura",
          "Regra"
        ],
        "linhas": [
          [
            "Atender pedido mais antigo",
            "Fila",
            "FIFO"
          ],
          [
            "Desfazer ação mais recente",
            "Pilha",
            "LIFO"
          ],
          [
            "Busca em largura",
            "Fila",
            "Por níveis"
          ],
          [
            "Impressão por envio",
            "Fila",
            "Ordem de chegada"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Pergunte qual elemento precisa sair primeiro. Atendimento e impressão seguem a ordem de chegada, então use fila. Desfazer prioriza a ação mais recente, então use pilha. Busca em largura também usa fila.",
          "durationSeconds": 16,
          "avatarLive": true,
          "card": {
            "titulo": "Escolha pela ordem",
            "itens": [
              "Mais antigo: fila",
              "Mais recente: pilha",
              "Largura: fila"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Atenda quem chegou primeiro",
              "nota": "Fila FIFO",
              "item": 0,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 5.1,
              "pose": "point",
              "text": "Desfaça a ação mais recente",
              "nota": "Pilha LIFO",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 10.2,
              "pose": "wave",
              "text": "Busca em largura usa fila",
              "nota": "Percurso por níveis",
              "item": 2,
              "linhas": [
                4,
                5
              ]
            }
          ],
          "audio": "audio/s05-c1.mp3",
          "words": "audio/s05-c1.words.json"
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s06",
      "fase": "pratica",
      "title": "Acompanhe a fila da busca",
      "layout": "quiz",
      "body": "Fila atual [C, D]; C tem o filho E",
      "visual": {
        "pergunta": "Depois de visitar C, qual fica sendo a fila?",
        "opcoes": [
          {
            "texto": "[D, E]",
            "correta": true
          },
          {
            "texto": "[E, D]",
            "correta": false
          },
          {
            "texto": "[E]",
            "correta": false
          }
        ],
        "dica": "C sai pela frente; E entra no fim.",
        "explicacao": "D já aguardava na fila. O filho E entra depois dele, resultando em [D, E]."
      },
      "clips": [
        {
          "speech": "D está esperando atrás de cê. Ao visitar cê, retire-o da frente e acrescente ê ao fim. D permanece antes de ê. Qual alternativa mostra essa ordem?",
          "durationSeconds": 13,
          "avatarLive": true,
          "card": {
            "titulo": "Fila após visitar C",
            "itens": [
              "C sai da frente",
              "D já aguardava",
              "E entra no fim"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Remova C",
              "nota": "A frente avança",
              "item": 0
            },
            {
              "t": 4,
              "pose": "think",
              "text": "D não muda de lugar",
              "nota": "Continua aguardando",
              "item": 1
            },
            {
              "t": 8,
              "pose": "wave",
              "text": "Coloque E depois de D",
              "nota": "Escolha [D, E]",
              "item": 2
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
      "fase": "sintese",
      "title": "Rastreie FIFO e os extremos",
      "layout": "recap",
      "body": "Fila · Síntese dos exercícios",
      "visual": {
        "pontos": [
          "O primeiro a entrar sai primeiro.",
          "Fila circular calcula índices com módulo.",
          "Fila encadeada atualiza inicio e fim.",
          "Busca em largura acrescenta filhos ao fim."
        ]
      },
      "clips": [
        {
          "speech": "Ao resolver, acompanhe sempre quem está na frente. Na fila circular, aplique módulo; na encadeada, mantenha início e fim coerentes. Para busca em largura, os filhos entram atrás dos nós que já esperam.",
          "durationSeconds": 15,
          "avatarLive": true,
          "card": {
            "titulo": "Método de resolução",
            "itens": [
              "Siga a frente",
              "Atualize índice ou ponteiros",
              "Acrescente ao fim"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Acompanhe a frente",
              "nota": "FIFO",
              "item": 0
            },
            {
              "t": 5.3,
              "pose": "point",
              "text": "Atualize a representação",
              "nota": "Módulo ou ponteiros",
              "item": 1
            },
            {
              "t": 10.7,
              "pose": "wave",
              "text": "Novos elementos vão ao fim",
              "nota": "Preserve a ordem",
              "item": 2
            }
          ],
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json"
        }
      ],
      "durationSeconds": 15
    }
  ]
}
```
