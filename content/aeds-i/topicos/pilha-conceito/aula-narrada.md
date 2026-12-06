```aula-narrada
{
  "tema": "Pilha: conceito e TAD",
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
      "O(1)": "ordem de um",
      "TAD": "tádi"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "Da lista livre ao topo",
      "layout": "definicao",
      "body": "Pilha · Conceito e TAD",
      "visual": {
        "termo": "Pilha",
        "definicao": "Sequência em que inserções e remoções acontecem em uma única extremidade: o topo.",
        "exemplo": "Como pratos empilhados: colocamos e retiramos o prato que está por cima.",
        "contraexemplo": "Não se acessa diretamente um item no meio sem retirar os que estão acima."
      },
      "clips": [
        {
          "speech": "Nas listas, podemos escolher várias posições para inserir ou remover. A pilha restringe essas operações ao topo. Imagine pratos empilhados: o último colocado é o primeiro que você consegue retirar.",
          "durationSeconds": 14,
          "avatarLive": true,
          "card": {
            "titulo": "A regra da pilha",
            "itens": [
              "Lista: várias posições",
              "Pilha: só o topo",
              "Prato de cima sai primeiro"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A lista permite escolher a posição",
              "nota": "Uma estrutura mais geral",
              "item": 0
            },
            {
              "t": 5.1,
              "pose": "point",
              "text": "A pilha restringe ao topo",
              "nota": "Uma única extremidade",
              "item": 1
            },
            {
              "t": 10.2,
              "pose": "wave",
              "text": "O último prato sai primeiro",
              "nota": "A intuição do comportamento LIFO",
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
      "title": "LIFO define a ordem de saída",
      "layout": "exemplo-resolvido",
      "body": "Last In, First Out · Último a entrar, primeiro a sair",
      "visual": {
        "problema": "Uma pilha vazia recebe 10, 20 e 30, nessa ordem.",
        "passos": [
          {
            "titulo": "Empilhe 10",
            "detalhe": "10 fica na base e também no topo."
          },
          {
            "titulo": "Empilhe 20 e 30",
            "detalhe": "Cada novo valor ocupa o topo."
          },
          {
            "titulo": "Desempilhe",
            "detalhe": "30 sai primeiro; 20 fica no novo topo."
          }
        ],
        "resultado": "Entrada: 10, 20, 30 · Saída: 30, 20, 10"
      },
      "clips": [
        {
          "speech": "Empilhamos dez, depois vinte, depois trinta. Como cada valor novo fica por cima, o primeiro desempilhado é trinta. Essa regra se chama LIFO: último a entrar, primeiro a sair.",
          "durationSeconds": 13,
          "avatarLive": true,
          "card": {
            "titulo": "Last In, First Out",
            "itens": [
              "Entram: 10, 20, 30",
              "30 está no topo",
              "30 sai primeiro"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Empilhe nesta ordem",
              "nota": "Dez, vinte e trinta",
              "item": 0
            },
            {
              "t": 4.7,
              "pose": "point",
              "text": "Trinta fica por cima",
              "nota": "É o elemento do topo",
              "item": 1
            },
            {
              "t": 9.3,
              "pose": "wave",
              "text": "Trinta sai antes dos outros",
              "nota": "Último a entrar, primeiro a sair",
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
      "fase": "conceito",
      "title": "O TAD define as operações",
      "layout": "comparativo",
      "body": "O contrato não depende da implementação",
      "visual": {
        "colunas": [
          "Operação",
          "Comportamento",
          "Altera?"
        ],
        "linhas": [
          [
            "Empilha",
            "Insere no topo",
            "Sim"
          ],
          [
            "Desempilha",
            "Remove e devolve o topo",
            "Sim"
          ],
          [
            "Topo",
            "Consulta o elemento do topo",
            "Não"
          ],
          [
            "É vazia?",
            "Informa se não há elementos",
            "Não"
          ]
        ]
      },
      "clips": [
        {
          "speech": "O TAD descreve o que a pilha oferece, sem escolher como armazenar os dados. Empilhar e desempilhar alteram a pilha. Consultar o topo apenas lê; a estrutura não muda.",
          "durationSeconds": 12,
          "avatarLive": true,
          "card": {
            "titulo": "Contrato da pilha",
            "itens": [
              "Empilha e desempilha",
              "Topo consulta",
              "Vetor ou nós"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Empilhar e desempilhar alteram",
              "nota": "Inserção e remoção no topo",
              "item": 0,
              "linhas": [
                2,
                3
              ]
            },
            {
              "t": 4.7,
              "pose": "point",
              "text": "Topo apenas consulta",
              "nota": "Não remove o valor",
              "item": 1,
              "linhas": [
                4,
                4
              ]
            },
            {
              "t": 9.3,
              "pose": "think",
              "text": "O TAD aceita várias formas",
              "nota": "Vetor ou lista encadeada",
              "item": 2,
              "linhas": [
                1,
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
      "title": "Vazia e cheia são casos diferentes",
      "layout": "comparativo",
      "body": "Underflow não é o mesmo que overflow",
      "visual": {
        "colunas": [
          "Situação",
          "Operação impossível",
          "Quando ocorre"
        ],
        "linhas": [
          [
            "Underflow",
            "Desempilhar ou consultar",
            "Pilha vazia"
          ],
          [
            "Overflow",
            "Empilhar",
            "Implementação fixa cheia"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Se tentar desempilhar uma pilha vazia, ocorre underflow: não existe topo para devolver. Overflow é diferente: acontece ao tentar empilhar quando uma implementação de capacidade fixa está cheia.",
          "durationSeconds": 13,
          "avatarLive": true,
          "card": {
            "titulo": "Trate os limites",
            "itens": [
              "Underflow: vazia",
              "Overflow: cheia",
              "Verifique antes da operação"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Vazia: não há topo para retirar",
              "nota": "Underflow",
              "item": 0,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 4.7,
              "pose": "point",
              "text": "Cheia: não cabe outro valor",
              "nota": "Overflow em capacidade fixa",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 9.3,
              "pose": "point",
              "text": "Valide antes de alterar",
              "nota": "Evite estado inválido",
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
      "fase": "conceito",
      "title": "Pilha é uma lista com restrição",
      "layout": "conceito",
      "body": "A restrição torna as operações diretas",
      "visual": {
        "pontos": [
          "Uma pilha é um caso particular de lista.",
          "Inserção e remoção só acontecem no topo.",
          "O elemento do meio não é acessado diretamente.",
          "Empilhar e desempilhar custam O(1) nas implementações estudadas."
        ]
      },
      "clips": [
        {
          "speech": "A pilha é uma lista com uma regra mais restrita: só opera em uma extremidade. Por isso, não precisa procurar um índice ou deslocar outros itens para empilhar e desempilhar.",
          "durationSeconds": 11,
          "avatarLive": true,
          "card": {
            "titulo": "Restrição útil",
            "itens": [
              "Lista especializada",
              "Acesso só pelo topo",
              "Operações em O de um"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "É uma lista especializada",
              "nota": "Menos operações permitidas",
              "item": 0
            },
            {
              "t": 4.3,
              "pose": "think",
              "text": "O meio fica protegido",
              "nota": "Só alcança o topo",
              "item": 1
            },
            {
              "t": 8.6,
              "pose": "wave",
              "text": "Menos deslocamento, custo constante",
              "nota": "Empilhar e desempilhar em O(1)",
              "item": 2
            }
          ],
          "audio": "audio/s05-c1.mp3",
          "words": "audio/s05-c1.words.json"
        }
      ],
      "durationSeconds": 11
    },
    {
      "id": "s06",
      "fase": "pratica",
      "title": "Confira a regra LIFO",
      "layout": "quiz",
      "body": "A ordem de entrada determina o primeiro a sair",
      "visual": {
        "pergunta": "Uma pilha vazia recebe 1, depois 2 e depois 3. Qual valor sai primeiro?",
        "opcoes": [
          {
            "texto": "1, porque entrou primeiro.",
            "correta": false
          },
          {
            "texto": "2, porque está no meio.",
            "correta": false
          },
          {
            "texto": "3, porque foi o último a entrar.",
            "correta": true
          }
        ],
        "dica": "Pense no prato que está por cima da pilha.",
        "explicacao": "O valor 3 está no topo e é o último a entrar; por LIFO, ele sai primeiro."
      },
      "clips": [
        {
          "speech": "Teste a regra: entram um, dois e três. Sem retirar os valores do topo, qual deles pode sair primeiro? Escolha a alternativa e depois confira a explicação.",
          "durationSeconds": 12,
          "avatarLive": true,
          "card": {
            "titulo": "Sua vez",
            "itens": [
              "Observe a ordem",
              "Identifique o topo",
              "Escolha a resposta"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Observe a sequência de entrada",
              "nota": "Um, depois dois, depois três",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Qual valor está no topo?",
              "nota": "Só uma extremidade é acessível",
              "item": 1
            },
            {
              "t": 8,
              "pose": "wave",
              "text": "Marque sua resposta",
              "nota": "A regra é LIFO",
              "item": 2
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
      "fase": "sintese",
      "title": "O topo concentra as operações",
      "layout": "recap",
      "body": "Pilha · Conceito e TAD",
      "visual": {
        "pontos": [
          "LIFO: o último a entrar é o primeiro a sair.",
          "Empilha insere; desempilha remove e devolve.",
          "Topo consulta sem remover.",
          "A restrição permite empilhar e desempilhar em O(1)."
        ]
      },
      "clips": [
        {
          "speech": "A pilha segue LIFO e concentra inserção e remoção no topo. Agora que conhecemos o contrato, na próxima aula vamos representá-lo com um vetor e um índice chamado topo.",
          "durationSeconds": 11,
          "avatarLive": true,
          "card": {
            "titulo": "Próximo passo",
            "itens": [
              "LIFO",
              "Operações no topo",
              "Implementação por vetor"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Último entra, primeiro sai",
              "nota": "LIFO",
              "item": 0
            },
            {
              "t": 4.7,
              "pose": "point",
              "text": "Operações ficam no topo",
              "nota": "Sem acesso direto ao meio",
              "item": 1
            },
            {
              "t": 9.3,
              "pose": "wave",
              "text": "Agora vamos ao vetor",
              "nota": "Índice topo e capacidade fixa",
              "item": 2
            }
          ],
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json"
        }
      ],
      "durationSeconds": 11
    }
  ]
}
```
