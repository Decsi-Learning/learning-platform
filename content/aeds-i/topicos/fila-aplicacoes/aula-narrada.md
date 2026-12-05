```aula-narrada
{
  "tema": "Aplicações de filas",
  "config": {
    "personagem": "Rafa IA",
    "arquitetura": "avatarLive",
    "maxClipSeconds": 17,
    "maxSlides": 8,
    "maxClipes": 8,
    "charsPorSegundo": 14.5,
    "glossarioPronuncia": {
      "AEDS I": "AEDS um",
      "FIFO": "fífo",
      "O(n)": "ordem de ene",
      "round-robin": "ráund róbin"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "Das implementações às aplicações",
      "layout": "gancho",
      "body": "Aplicações de filas · FIFO em problemas reais",
      "visual": {
        "cenario": "Já implementamos FIFO por vetor circular e por nós. Agora, vejamos como essa ordem atende tarefas e organiza buscas.",
        "objetivos": [
          "Percorrer árvores por níveis",
          "Atender tarefas em ordem",
          "Usar buffers de comunicação",
          "Compreender escalonamento round-robin"
        ]
      },
      "clips": [
        {
          "speech": "Nas aulas anteriores, representamos FIFO com vetor circular e com nós. Agora vamos aplicar essa regra: explorar árvores por níveis, atender tarefas na ordem de chegada e dividir o processador entre processos.",
          "durationSeconds": 14,
          "avatarLive": true,
          "card": {
            "titulo": "FIFO em ação",
            "itens": [
              "Vetor ou nós",
              "Busca por níveis",
              "Tarefas por chegada"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Duas implementações, mesma regra",
              "nota": "FIFO",
              "item": 0
            },
            {
              "t": 5.1,
              "pose": "point",
              "text": "Visite primeiro os nós próximos",
              "nota": "Busca em largura",
              "item": 1
            },
            {
              "t": 10.2,
              "pose": "wave",
              "text": "Atenda tarefas na chegada",
              "nota": "Processos, impressão e buffers",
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
      "title": "Busca em largura visita por níveis",
      "layout": "processo",
      "body": "Enfileire a raiz e depois seus filhos",
      "visual": {
        "etapas": [
          {
            "titulo": "Comece pela raiz",
            "detalhe": "Enfileire o nó inicial."
          },
          {
            "titulo": "Retire pela frente",
            "detalhe": "Visite o nó que espera há mais tempo."
          },
          {
            "titulo": "Enfileire os filhos",
            "detalhe": "Coloque-os no fim da fila."
          },
          {
            "titulo": "Repita",
            "detalhe": "Os níveis mais próximos são visitados antes dos mais distantes."
          }
        ]
      },
      "clips": [
        {
          "speech": "Na busca em largura, enfileire a raiz. Retire o primeiro nó, visite-o e coloque seus filhos no fim. A regra FIFO mantém os nós do mesmo nível à frente dos mais distantes.",
          "durationSeconds": 13,
          "avatarLive": true,
          "card": {
            "titulo": "Busca em largura",
            "itens": [
              "Enfileire a raiz",
              "Visite pela frente",
              "Filhos entram no fim"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A raiz inicia a busca",
              "nota": "Primeiro elemento da fila",
              "item": 0
            },
            {
              "t": 4.7,
              "pose": "point",
              "text": "Retire e visite o primeiro",
              "nota": "FIFO",
              "item": 1
            },
            {
              "t": 9.3,
              "pose": "point",
              "text": "Filhos esperam no fim",
              "nota": "Percurso nível por nível",
              "item": 2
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
      "fase": "exemplo",
      "title": "A fila organiza a visita da árvore",
      "layout": "exemplo-resolvido",
      "body": "Raiz 1; filhos 2 e 3; filhos seguintes 4, 5 e 6",
      "visual": {
        "problema": "Visite por largura a árvore em que 1 tem filhos 2 e 3, 2 tem filhos 4 e 5, e 3 tem o filho 6.",
        "passos": [
          {
            "titulo": "Visite 1",
            "detalhe": "Enfileire 2 e 3: [2, 3]."
          },
          {
            "titulo": "Visite 2",
            "detalhe": "Enfileire 4 e 5: [3, 4, 5]."
          },
          {
            "titulo": "Visite 3",
            "detalhe": "Enfileire 6: [4, 5, 6]."
          }
        ],
        "resultado": "Ordem de visita: 1, 2, 3, 4, 5, 6"
      },
      "clips": [
        {
          "speech": "Depois de visitar um, a fila contém dois e três. Visitando dois, acrescentamos quatro e cinco atrás de três. Visitando três, acrescentamos seis. A ordem final percorre os níveis: um, dois, três, quatro, cinco, seis.",
          "durationSeconds": 19,
          "avatarLive": true,
          "card": {
            "titulo": "Rastreie a fila",
            "itens": [
              "Após 1: [2, 3]",
              "Após 2: [3, 4, 5]",
              "Visita por níveis"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Após visitar 1",
              "nota": "Fila: 2, 3",
              "item": 0
            },
            {
              "t": 5.7,
              "pose": "point",
              "text": "Após visitar 2",
              "nota": "Fila: 3, 4, 5",
              "item": 1
            },
            {
              "t": 11.3,
              "pose": "wave",
              "text": "A ordem segue os níveis",
              "nota": "1, 2, 3, 4, 5, 6",
              "item": 2
            }
          ],
          "audio": "audio/s03-c1.mp3",
          "words": "audio/s03-c1.words.json"
        }
      ],
      "durationSeconds": 19
    },
    {
      "id": "s04",
      "fase": "aplicacao",
      "title": "Fila atende tarefas por chegada",
      "layout": "conceito",
      "body": "A primeira solicitação aguarda há mais tempo",
      "visual": {
        "pontos": [
          "Impressão: documentos enviados entram no fim.",
          "Servidor: pedidos aguardam atendimento em ordem.",
          "Buffer: dados esperam até serem processados.",
          "FIFO preserva a ordem de chegada."
        ]
      },
      "clips": [
        {
          "speech": "Uma fila de impressão atende documentos na ordem de envio. Servidores podem organizar pedidos recebidos; buffers guardam dados até serem processados. Em todos esses exemplos, FIFO preserva a ordem de chegada.",
          "durationSeconds": 15,
          "avatarLive": true,
          "card": {
            "titulo": "Atendimento FIFO",
            "itens": [
              "Impressão",
              "Pedidos de servidor",
              "Buffers de dados"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Imprima pela ordem de envio",
              "nota": "O documento mais antigo primeiro",
              "item": 0
            },
            {
              "t": 5.1,
              "pose": "point",
              "text": "Atenda pedidos pela chegada",
              "nota": "Um por vez",
              "item": 1
            },
            {
              "t": 10.2,
              "pose": "think",
              "text": "Armazene dados até processar",
              "nota": "Buffer mantém a ordem",
              "item": 2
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
      "title": "Round-robin devolve processo ao fim",
      "layout": "processo",
      "body": "Cada processo recebe um quantum de CPU",
      "visual": {
        "etapas": [
          {
            "titulo": "Retire o primeiro",
            "detalhe": "Execute o processo por um quantum."
          },
          {
            "titulo": "Terminou?",
            "detalhe": "Se sim, remova-o definitivamente."
          },
          {
            "titulo": "Ainda precisa?",
            "detalhe": "Enfileire-o novamente no fim."
          },
          {
            "titulo": "Continue",
            "detalhe": "Os outros processos também recebem sua vez."
          }
        ]
      },
      "clips": [
        {
          "speech": "No round-robin, retire o primeiro processo e dê a ele um intervalo curto de CPU. Se terminar, sai da fila. Se precisar de mais tempo, volta ao fim para que os outros também tenham sua vez.",
          "durationSeconds": 14,
          "avatarLive": true,
          "card": {
            "titulo": "Escalonamento justo",
            "itens": [
              "Execute um quantum",
              "Remova se terminou",
              "Reenfileire se continua"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Retire o primeiro processo",
              "nota": "Conceda um quantum",
              "item": 0
            },
            {
              "t": 5.3,
              "pose": "think",
              "text": "Verifique se terminou",
              "nota": "Se sim, deixe a fila",
              "item": 1
            },
            {
              "t": 10.7,
              "pose": "wave",
              "text": "Se não, volte ao fim",
              "nota": "Todos recebem uma oportunidade",
              "item": 2
            }
          ],
          "audio": "audio/s05-c1.mp3",
          "words": "audio/s05-c1.words.json"
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s06",
      "fase": "analise",
      "title": "Estrutura define a ordem de visita",
      "layout": "comparativo",
      "body": "Busca em largura usa FIFO; profundidade segue outra estratégia",
      "visual": {
        "colunas": [
          "Estratégia",
          "Estrutura",
          "Comportamento"
        ],
        "linhas": [
          [
            "Largura",
            "Fila",
            "Nível por nível"
          ],
          [
            "Desfazer",
            "Pilha",
            "Ação mais recente primeiro"
          ],
          [
            "Atendimento",
            "Fila",
            "Ordem de chegada"
          ]
        ]
      },
      "clips": [
        {
          "speech": "A escolha da estrutura muda a ordem do trabalho. A fila visita nós em largura e atende pedidos pela chegada. Para desfazer a ação mais recente, a pilha é mais adequada.",
          "durationSeconds": 12,
          "avatarLive": true,
          "card": {
            "titulo": "Escolha pela regra",
            "itens": [
              "Largura: fila",
              "Desfazer: pilha",
              "Chegada: fila"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Largura usa FIFO",
              "nota": "Nível por nível",
              "item": 0,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 4.3,
              "pose": "point",
              "text": "Desfazer usa LIFO",
              "nota": "Ação mais recente primeiro",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 8.6,
              "pose": "wave",
              "text": "Atendimento segue a chegada",
              "nota": "FIFO",
              "item": 2,
              "linhas": [
                4,
                4
              ]
            }
          ],
          "audio": "audio/s06-c1.mp3",
          "words": "audio/s06-c1.words.json"
        }
      ],
      "durationSeconds": 12
    },
    {
      "id": "s07",
      "fase": "pratica",
      "title": "Mantenha os filhos atrás dos que esperam",
      "layout": "quiz",
      "body": "Busca em largura: fila atual [C, D]; C tem filho E",
      "visual": {
        "pergunta": "Depois de visitar C, qual será o conteúdo da fila?",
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
        "dica": "Remova C da frente; os filhos entram no fim.",
        "explicacao": "C sai da frente. E entra atrás de D, que já estava esperando: [D, E]."
      },
      "clips": [
        {
          "speech": "A fila contém cê e dê, com cê na frente. Ao visitar cê, remova-o e coloque seu filho ê no fim, atrás de dê. Qual estado resulta?",
          "durationSeconds": 11,
          "avatarLive": true,
          "card": {
            "titulo": "Rastreie FIFO",
            "itens": [
              "C sai da frente",
              "D já estava esperando",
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
              "text": "D continua na fila",
              "nota": "Já aguardava sua vez",
              "item": 1
            },
            {
              "t": 8,
              "pose": "wave",
              "text": "E entra depois de D",
              "nota": "Marque [D, E]",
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
      "title": "FIFO organiza busca e atendimento",
      "layout": "recap",
      "body": "Fila · Aplicações",
      "visual": {
        "pontos": [
          "Busca em largura visita nível por nível.",
          "Impressão, servidores e buffers atendem por chegada.",
          "Round-robin devolve processos não concluídos ao fim.",
          "A próxima etapa reúne exercícios de todos os tópicos."
        ]
      },
      "clips": [
        {
          "speech": "FIFO organiza a busca em largura, a impressão, os pedidos de servidores, os buffers e o round-robin. Agora vamos exercitar conceito, implementações e aplicações da fila.",
          "durationSeconds": 12,
          "avatarLive": true,
          "card": {
            "titulo": "Próximo passo",
            "itens": [
              "Percurso por níveis",
              "Tarefas por chegada",
              "Exercícios integrados"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Fila visita nível por nível",
              "nota": "Busca em largura",
              "item": 0
            },
            {
              "t": 4.3,
              "pose": "point",
              "text": "Atenda na ordem de chegada",
              "nota": "Fila de tarefas",
              "item": 1
            },
            {
              "t": 8.6,
              "pose": "wave",
              "text": "Vamos praticar tudo",
              "nota": "Exercícios de filas",
              "item": 2
            }
          ],
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json"
        }
      ],
      "durationSeconds": 12
    }
  ]
}
```
