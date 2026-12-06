```aula-narrada
{
  "tema": "Pilha encadeada",
  "config": {
    "personagem": "Rafa IA",
    "arquitetura": "avatarLive",
    "maxClipSeconds": 17,
    "maxSlides": 8,
    "maxClipes": 8,
    "charsPorSegundo": 14.5,
    "glossarioPronuncia": {
      "AEDS I": "AEDS um",
      "NULL": "nul",
      "malloc": "malóque",
      "free": "frí",
      "O(1)": "ordem de um",
      "topo": "tôpo"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "Do vetor fixo aos nós dinâmicos",
      "layout": "gancho",
      "body": "Pilha encadeada · Alocação sob demanda",
      "visual": {
        "cenario": "A pilha por vetor executa as operações em O(1), mas tem capacidade fixa. Nós dinâmicos removem esse limite previamente definido.",
        "objetivos": [
          "Representar cada elemento em um nó",
          "Manter topo no primeiro nó",
          "Usar malloc e free corretamente",
          "Comparar com a pilha por vetor"
        ]
      },
      "clips": [
        {
          "speech": "Na aula anterior, o vetor tornou empilhar e desempilhar simples, mas limitou a capacidade a MAX. Agora vamos manter o mesmo comportamento LIFO usando nós alocados conforme a pilha cresce.",
          "durationSeconds": 13,
          "avatarLive": true,
          "card": {
            "titulo": "Da capacidade ao dinamismo",
            "itens": [
              "Vetor: limite MAX",
              "Mesmo comportamento LIFO",
              "Nós sob demanda"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "O vetor tem limite fixo",
              "nota": "MAX define a capacidade",
              "item": 0
            },
            {
              "t": 4.7,
              "pose": "point",
              "text": "O TAD continua o mesmo",
              "nota": "Empilha e desempilha no topo",
              "item": 1
            },
            {
              "t": 9.3,
              "pose": "wave",
              "text": "Alocamos nós conforme necessário",
              "nota": "Memória dinâmica",
              "item": 2
            }
          ],
          "audio": "audio/s01-c1.mp3",
          "words": "audio/s01-c1.words.json"
        }
      ],
      "durationSeconds": 13
    },
    {
      "id": "s02",
      "fase": "conceito",
      "title": "Topo aponta para o primeiro nó",
      "layout": "diagrama",
      "body": "O campo prox liga cada nó ao que está abaixo",
      "visual": {
        "figura": "img/pilha-encadeada.svg",
        "legenda": "topo aponta para o nó superior; cada prox aponta para o nó de baixo."
      },
      "clips": [
        {
          "speech": "O ponteiro topo guarda o primeiro nó, que contém o elemento mais recente. Cada nó aponta para o que está abaixo. A pilha vazia é representada por topo igual a nul.",
          "durationSeconds": 11,
          "avatarLive": true,
          "card": {
            "titulo": "Representação encadeada",
            "itens": [
              "topo aponta ao primeiro",
              "prox liga ao de baixo",
              "NULL indica vazia"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "topo aponta ao nó superior",
              "nota": "Elemento mais recente",
              "item": 0
            },
            {
              "t": 4.3,
              "pose": "point",
              "text": "prox aponta para baixo",
              "nota": "A cadeia continua",
              "item": 1
            },
            {
              "t": 8.6,
              "pose": "think",
              "text": "NULL representa pilha vazia",
              "nota": "Nenhum nó alocado",
              "item": 2
            }
          ],
          "audio": "audio/s02-c1.mp3",
          "words": "audio/s02-c1.words.json"
        }
      ],
      "durationSeconds": 11
    },
    {
      "id": "s03",
      "fase": "implementacao",
      "title": "O nó guarda valor e elo",
      "layout": "codigo",
      "body": "Pilha mantém topo e quantidade de elementos",
      "visual": {
        "linguagem": "c",
        "trecho": "typedef struct No {\n    int info;\n    struct No *prox;\n} No;\n\ntypedef struct {\n    No *topo;\n    int tamanho;\n} Pilha;",
        "explicacao": "Cada nó armazena info e prox. A estrutura Pilha guarda o endereço do topo e um contador."
      },
      "clips": [
        {
          "speech": "Cada nó contém o valor info e um ponteiro próx para o nó de baixo. A estrutura Pilha guarda o topo e, neste exemplo, também o tamanho atual.",
          "durationSeconds": 10,
          "avatarLive": true,
          "card": {
            "titulo": "Estruturas em C",
            "itens": [
              "info guarda o valor",
              "prox liga os nós",
              "Pilha guarda topo"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "O nó guarda o elemento",
              "nota": "Campo info",
              "item": 0,
              "linhas": [
                1,
                4
              ]
            },
            {
              "t": 4,
              "pose": "point",
              "text": "prox liga ao nó de baixo",
              "nota": "Encadeamento",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 8,
              "pose": "point",
              "text": "Pilha conserva o topo",
              "nota": "E o contador tamanho",
              "item": 2,
              "linhas": [
                6,
                9
              ]
            }
          ],
          "audio": "audio/s03-c1.mp3",
          "words": "audio/s03-c1.words.json"
        }
      ],
      "durationSeconds": 10
    },
    {
      "id": "s04",
      "fase": "implementacao",
      "title": "Empilhar liga antes de atualizar topo",
      "layout": "codigo",
      "body": "Crie o nó e conecte-o à pilha existente",
      "visual": {
        "linguagem": "c",
        "trecho": "int empilha(Pilha *p, int x) {\n    No *novo = malloc(sizeof(No));\n    if (novo == NULL) return 0;\n    novo->info = x;\n    novo->prox = p->topo;\n    p->topo = novo;\n    p->tamanho++;\n    return 1;\n}",
        "explicacao": "Se malloc falhar, não altere a pilha. Caso contrário, conecte novo ao topo antigo e só então atualize p->topo."
      },
      "clips": [
        {
          "speech": "Empilhar começa com malóque. Se a alocação falhar, a pilha permanece intacta. Depois gravamos o valor, ligamos novo ao antigo topo e atualizamos topo para o novo nó.",
          "durationSeconds": 13,
          "avatarLive": true,
          "card": {
            "titulo": "Empilhar com nós",
            "itens": [
              "Alocar e testar",
              "Ligar ao antigo topo",
              "Atualizar topo"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Teste a alocação",
              "nota": "malloc pode falhar",
              "item": 0,
              "linhas": [
                2,
                3
              ]
            },
            {
              "t": 5.1,
              "pose": "point",
              "text": "novo aponta ao antigo topo",
              "nota": "Preserve o restante da pilha",
              "item": 1,
              "linhas": [
                4,
                5
              ]
            },
            {
              "t": 10.2,
              "pose": "wave",
              "text": "Agora atualize topo",
              "nota": "Novo nó assume o topo",
              "item": 2,
              "linhas": [
                6,
                7
              ]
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
      "fase": "implementacao",
      "title": "Desempilhar libera o nó removido",
      "layout": "codigo",
      "body": "Avance topo antes de chamar free",
      "visual": {
        "linguagem": "c",
        "trecho": "int desempilha(Pilha *p, int *x) {\n    if (p->topo == NULL) return 0;\n    No *remover = p->topo;\n    *x = remover->info;\n    p->topo = remover->prox;\n    free(remover);\n    p->tamanho--;\n    return 1;\n}",
        "explicacao": "Em pilha vazia, retorne falha. Guarde o valor e o nó, avance topo para prox e só então libere a memória."
      },
      "clips": [
        {
          "speech": "Se topo for nul, desempilhar falha por underflow. Caso contrário, guarde o nó e seu valor. Faça topo avançar para próx antes de liberar o nó com frí e reduzir o tamanho.",
          "durationSeconds": 13,
          "avatarLive": true,
          "card": {
            "titulo": "Desempilhar com segurança",
            "itens": [
              "Verifique underflow",
              "Guarde valor e nó",
              "Avance e libere"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Pilha vazia: retorne falha",
              "nota": "topo é NULL",
              "item": 0,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 5.1,
              "pose": "point",
              "text": "Guarde antes de remover",
              "nota": "Valor e endereço do nó",
              "item": 1,
              "linhas": [
                3,
                4
              ]
            },
            {
              "t": 10.2,
              "pose": "point",
              "text": "Avance topo e libere memória",
              "nota": "free do nó removido",
              "item": 2,
              "linhas": [
                5,
                7
              ]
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
      "fase": "analise",
      "title": "Vetor e nós atendem ao mesmo TAD",
      "layout": "comparativo",
      "body": "Escolha conforme capacidade e custo de memória",
      "visual": {
        "colunas": [
          "Característica",
          "Vetor",
          "Encadeada"
        ],
        "linhas": [
          [
            "Capacidade",
            "Fixa em MAX",
            "Depende da memória"
          ],
          [
            "Empilhar e desempilhar",
            "O(1)",
            "O(1)"
          ],
          [
            "Memória por item",
            "Dado",
            "Dado e ponteiro"
          ],
          [
            "Cuidados",
            "Overflow",
            "malloc e free"
          ]
        ]
      },
      "clips": [
        {
          "speech": "As duas implementações preservam o mesmo TAD e executam as operações no topo em ordem de um. O vetor é simples, mas tem capacidade fixa. A encadeada cresce por nós e exige gerenciar malloc e free.",
          "durationSeconds": 15,
          "avatarLive": true,
          "card": {
            "titulo": "Compare as opções",
            "itens": [
              "Mesmo TAD",
              "Vetor: capacidade fixa",
              "Nós: gerencie memória"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "O comportamento permanece igual",
              "nota": "Empilhar e desempilhar em O(1)",
              "item": 0,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 5.3,
              "pose": "think",
              "text": "O vetor tem capacidade MAX",
              "nota": "Pode ocorrer overflow",
              "item": 1,
              "linhas": [
                2,
                4
              ]
            },
            {
              "t": 10.7,
              "pose": "point",
              "text": "Nós exigem alocar e liberar",
              "nota": "Use malloc e free corretamente",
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
      "durationSeconds": 15
    },
    {
      "id": "s07",
      "fase": "pratica",
      "title": "A ordem evita perder a pilha",
      "layout": "quiz",
      "body": "Conecte novo ao antigo topo primeiro",
      "visual": {
        "pergunta": "Qual ordem de atribuições preserva a pilha ao empilhar um nó?",
        "opcoes": [
          {
            "texto": "novo->prox = topo; depois topo = novo.",
            "correta": true
          },
          {
            "texto": "topo = novo; depois novo->prox = topo.",
            "correta": false
          },
          {
            "texto": "free(topo); depois topo = novo.",
            "correta": false
          }
        ],
        "dica": "Guarde o endereço do antigo topo antes de substituir o ponteiro.",
        "explicacao": "Primeiro novo aponta para o antigo topo; então topo passa a apontar para novo."
      },
      "clips": [
        {
          "speech": "Antes de mudar topo, precisamos preservar o endereço do nó que já estava no alto. Qual ordem liga novo à pilha antiga sem perder os demais elementos?",
          "durationSeconds": 10,
          "avatarLive": true,
          "card": {
            "titulo": "Ordem das ligações",
            "itens": [
              "Preserve o topo antigo",
              "Ligue novo primeiro",
              "Troque o topo depois"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Qual ponteiro guarda a pilha?",
              "nota": "topo aponta ao primeiro nó",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Ligue novo ao topo antigo",
              "nota": "novo prox recebe topo",
              "item": 1
            },
            {
              "t": 8,
              "pose": "wave",
              "text": "Agora mova topo",
              "nota": "Escolha a ordem correta",
              "item": 2
            }
          ],
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json"
        }
      ],
      "durationSeconds": 10
    },
    {
      "id": "s08",
      "fase": "sintese",
      "title": "A pilha cresce, mas exige cuidado",
      "layout": "recap",
      "body": "Pilha encadeada · Síntese",
      "visual": {
        "pontos": [
          "topo aponta para o primeiro nó.",
          "Empilhar conecta novo antes de atualizar topo.",
          "Desempilhar avança topo e libera o nó.",
          "A seguir, vamos aplicar pilhas a problemas reais."
        ]
      },
      "clips": [
        {
          "speech": "Na pilha encadeada, topo aponta ao primeiro nó. Empilhar liga novo antes de trocar topo; desempilhar avança e libera o nó antigo. Com as duas implementações, vamos agora observar aplicações práticas.",
          "durationSeconds": 15,
          "avatarLive": true,
          "card": {
            "titulo": "Próximo passo",
            "itens": [
              "Topo no primeiro nó",
              "malloc e free",
              "Aplicações de LIFO"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "topo marca o primeiro nó",
              "nota": "Pilha encadeada",
              "item": 0
            },
            {
              "t": 5.1,
              "pose": "point",
              "text": "Gerencie a memória",
              "nota": "Alocar ao entrar, liberar ao sair",
              "item": 1
            },
            {
              "t": 10.2,
              "pose": "wave",
              "text": "Agora, aplicações de pilha",
              "nota": "Balanceamento, desfazer e expressões",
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
