```aula-narrada
{
  "tema": "Fila: conceito e TAD",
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
      "LIFO": "laifo",
      "O(1)": "ordem de um",
      "TAD": "tádi"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "Da pilha à fila de atendimento",
      "layout": "definicao",
      "body": "Fila · Conceito e TAD",
      "visual": {
        "termo": "Fila",
        "definicao": "Sequência que insere elementos no fim e remove elementos pela frente.",
        "exemplo": "Como no caixa: quem chega primeiro é atendido primeiro.",
        "contraexemplo": "Não é LIFO: o último a chegar não passa à frente."
      },
      "clips": [
        {
          "speech": "Na pilha, o elemento mais recente sai primeiro. Agora imagine a fila de um mercado: as pessoas entram no fim e quem chegou antes é atendido antes. Essa regra é FIFO.",
          "durationSeconds": 12,
          "avatarLive": true,
          "card": {
            "titulo": "A regra da fila",
            "itens": [
              "Pilha: LIFO",
              "Fila: FIFO",
              "Chegou antes, sai antes"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Pilha prioriza o mais recente",
              "nota": "LIFO",
              "item": 0
            },
            {
              "t": 4.7,
              "pose": "point",
              "text": "Fila atende pela chegada",
              "nota": "FIFO",
              "item": 1
            },
            {
              "t": 9.3,
              "pose": "wave",
              "text": "Primeiro a chegar, primeiro a sair",
              "nota": "Entra no fim; sai pela frente",
              "item": 2
            }
          ],
          "audio": "audio/s01-c1.mp3",
          "words": "audio/s01-c1.words.json"
        }
      ],
      "durationSeconds": 12
    },
    {
      "id": "s02",
      "fase": "conceito",
      "title": "FIFO preserva a ordem de chegada",
      "layout": "diagrama",
      "body": "Insira no fim; remova no início",
      "visual": {
        "figura": "img/fila-conceito.svg",
        "legenda": "10 chegou primeiro e está na frente; 30 chegou por último e está no fim."
      },
      "clips": [
        {
          "speech": "Observe a sequência dez, vinte e trinta. Dez está na frente porque entrou primeiro; trinta fica no fim. Ao desenfileirar, dez sai antes dos outros.",
          "durationSeconds": 12,
          "avatarLive": true,
          "card": {
            "titulo": "Frente e fim",
            "itens": [
              "10 na frente",
              "30 no fim",
              "Remova pela frente"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Dez chegou primeiro",
              "nota": "Está na frente",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Trinta chegou por último",
              "nota": "Está no fim",
              "item": 1
            },
            {
              "t": 8,
              "pose": "wave",
              "text": "Desenfileire dez primeiro",
              "nota": "A ordem FIFO permanece",
              "item": 2
            }
          ],
          "audio": "audio/s02-c1.mp3",
          "words": "audio/s02-c1.words.json"
        }
      ],
      "durationSeconds": 12
    },
    {
      "id": "s03",
      "fase": "conceito",
      "title": "O TAD define operações e limites",
      "layout": "comparativo",
      "body": "O contrato não determina como a fila é armazenada",
      "visual": {
        "colunas": [
          "Operação",
          "Comportamento",
          "Altera?"
        ],
        "linhas": [
          [
            "Enfileirar",
            "Insere no fim",
            "Sim"
          ],
          [
            "Desenfileirar",
            "Remove e devolve a frente",
            "Sim"
          ],
          [
            "Primeiro",
            "Consulta a frente",
            "Não"
          ],
          [
            "É vazia?",
            "Informa se não há itens",
            "Não"
          ]
        ]
      },
      "clips": [
        {
          "speech": "O TAD Fila define as operações sem especificar a representação. Enfileirar adiciona ao fim; desenfileirar remove a frente. Consultar o primeiro não altera a fila.",
          "durationSeconds": 12,
          "avatarLive": true,
          "card": {
            "titulo": "Operações da fila",
            "itens": [
              "Enfileirar no fim",
              "Desenfileirar a frente",
              "Primeiro só consulta"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Enfileirar acrescenta ao fim",
              "nota": "A fila muda",
              "item": 0,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 4.3,
              "pose": "point",
              "text": "Desenfileirar remove a frente",
              "nota": "A fila muda",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 8.6,
              "pose": "think",
              "text": "Primeiro consulta sem remover",
              "nota": "A fila permanece igual",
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
      "durationSeconds": 12
    },
    {
      "id": "s04",
      "fase": "conceito",
      "title": "Underflow e overflow são distintos",
      "layout": "comparativo",
      "body": "Vazia ao remover; cheia ao inserir",
      "visual": {
        "colunas": [
          "Erro",
          "Tentativa",
          "Condição"
        ],
        "linhas": [
          [
            "Underflow",
            "Desenfileirar ou consultar",
            "Fila vazia"
          ],
          [
            "Overflow",
            "Enfileirar",
            "Implementação fixa cheia"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Desenfileirar ou consultar uma fila vazia causa underflow: não existe frente para devolver. Overflow é tentar inserir numa implementação de capacidade fixa que já está cheia.",
          "durationSeconds": 12,
          "avatarLive": true,
          "card": {
            "titulo": "Trate os limites",
            "itens": [
              "Vazia: underflow",
              "Cheia: overflow",
              "Valide a operação"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Não há frente para remover",
              "nota": "Underflow",
              "item": 0,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 4.3,
              "pose": "point",
              "text": "Não há espaço para inserir",
              "nota": "Overflow com capacidade fixa",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 8.6,
              "pose": "point",
              "text": "Confira antes de operar",
              "nota": "Sinalize a falha",
              "item": 2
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
      "fase": "conceito",
      "title": "Fila, pilha e lista têm regras",
      "layout": "comparativo",
      "body": "A fila restringe a lista à entrada no fim e saída no início",
      "visual": {
        "colunas": [
          "Estrutura",
          "Regra",
          "Insere / remove"
        ],
        "linhas": [
          [
            "Lista",
            "Posição livre",
            "Qualquer posição"
          ],
          [
            "Pilha",
            "LIFO",
            "Topo / topo"
          ],
          [
            "Fila",
            "FIFO",
            "Fim / início"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Lista, pilha e fila podem usar vetores ou nós. A diferença está no contrato: lista permite escolher a posição, pilha restringe ao topo e fila insere no fim e remove no início.",
          "durationSeconds": 12,
          "avatarLive": true,
          "card": {
            "titulo": "Compare as regras",
            "itens": [
              "Lista: posição livre",
              "Pilha: LIFO",
              "Fila: FIFO"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Lista permite escolher posição",
              "nota": "Maior liberdade",
              "item": 0,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 5.1,
              "pose": "point",
              "text": "Pilha opera no topo",
              "nota": "Último a entrar sai primeiro",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 10.2,
              "pose": "point",
              "text": "Fila entra no fim e sai no início",
              "nota": "Primeiro a chegar sai primeiro",
              "item": 2,
              "linhas": [
                4,
                4
              ]
            }
          ],
          "audio": "audio/s05-c1.mp3",
          "words": "audio/s05-c1.words.json"
        }
      ],
      "durationSeconds": 12
    },
    {
      "id": "s06",
      "fase": "pratica",
      "title": "Escolha quem sai primeiro",
      "layout": "quiz",
      "body": "Enfileire 1, depois 2 e depois 3",
      "visual": {
        "pergunta": "Qual valor será removido primeiro?",
        "opcoes": [
          {
            "texto": "1, porque entrou primeiro.",
            "correta": true
          },
          {
            "texto": "3, porque entrou por último.",
            "correta": false
          },
          {
            "texto": "2, porque está no meio.",
            "correta": false
          }
        ],
        "dica": "Pense em quem está na frente da fila.",
        "explicacao": "A regra FIFO remove primeiro o valor que entrou primeiro: 1."
      },
      "clips": [
        {
          "speech": "Três valores entram nesta ordem: um, dois, três. A fila remove sempre pela frente. Qual valor sai primeiro? Escolha a resposta e confira o comentário.",
          "durationSeconds": 13,
          "avatarLive": true,
          "card": {
            "titulo": "Teste FIFO",
            "itens": [
              "Entrada: 1, 2, 3",
              "Remoção pela frente",
              "Escolha quem sai"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Observe a ordem de entrada",
              "nota": "Um, dois, três",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "A remoção ocorre na frente",
              "nota": "O mais antigo espera menos",
              "item": 1
            },
            {
              "t": 8,
              "pose": "wave",
              "text": "Marque sua resposta",
              "nota": "Aplique FIFO",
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
      "title": "FIFO define a fila de atendimento",
      "layout": "recap",
      "body": "Fila · Conceito e TAD",
      "visual": {
        "pontos": [
          "Enfileirar insere no fim; desenfileirar remove do início.",
          "FIFO: primeiro a entrar, primeiro a sair.",
          "Primeiro consulta sem remover.",
          "A próxima aula implementa a fila circular em vetor."
        ]
      },
      "clips": [
        {
          "speech": "A fila atende pela ordem de chegada: insere no fim e remove no início. O TAD também consulta a frente. Na próxima aula, vamos implementar essas regras num vetor circular.",
          "durationSeconds": 13,
          "avatarLive": true,
          "card": {
            "titulo": "Próximo passo",
            "itens": [
              "Regra FIFO",
              "Fim e início",
              "Vetor circular"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Primeiro a chegar sai primeiro",
              "nota": "FIFO",
              "item": 0
            },
            {
              "t": 4.7,
              "pose": "point",
              "text": "Insira no fim, remova no início",
              "nota": "Duas extremidades",
              "item": 1
            },
            {
              "t": 9.3,
              "pose": "wave",
              "text": "Agora, vetor circular",
              "nota": "Reaproveite posições",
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
