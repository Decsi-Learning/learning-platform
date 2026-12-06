```aula-narrada
{
  "tema": "Listas circulares",
  "config": {
    "personagem": "Rafa IA",
    "arquitetura": "avatarLive",
    "maxClipSeconds": 17,
    "maxSlides": 11,
    "maxClipes": 11,
    "charsPorSegundo": 14.5,
    "glossarioPronuncia": {
      "AEDS I": "AEDS um",
      "NULL": "nul",
      "malloc": "malóque",
      "O(1)": "ordem de um",
      "O(n)": "ordem de ene",
      "head": "réd",
      "ultimo": "último",
      "prox": "próx",
      "struct": "istráct"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "conceito",
      "title": "O último volta ao primeiro",
      "layout": "definicao",
      "body": "Lista circular · Ciclo sem nó final",
      "visual": {
        "termo": "Lista circular",
        "definicao": "Lista encadeada em que a referência do último nó aponta de volta para o primeiro, fechando um ciclo.",
        "exemplo": "Uma playlist em repetição pode voltar à primeira música depois da última.",
        "contraexemplo": "O último nó não aponta para NULL como em uma lista linear comum."
      },
      "clips": [
        {
          "speech": "Uma lista circular é uma sequência de nós cujo último aponta de volta para o primeiro. Pense em uma playlist em repetição: depois da última música, a próxima pode ser a primeira novamente.",
          "durationSeconds": 12,
          "avatarLive": true,
          "card": {
            "titulo": "A ideia do ciclo",
            "itens": [
              "Nós encadeados",
              "Último volta ao início",
              "Sem fim em NULL"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "O último aponta para o primeiro",
              "nota": "A cadeia fecha um ciclo",
              "item": 0
            },
            {
              "t": 4.7,
              "pose": "point",
              "text": "A playlist chega ao fim",
              "nota": "Última música da sequência",
              "item": 1
            },
            {
              "t": 9.3,
              "pose": "point",
              "text": "E recomeça pela primeira",
              "nota": "Não há NULL no último elo",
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
      "title": "O elo final fecha a cadeia",
      "layout": "diagrama",
      "body": "Em uma lista circular simples, prox retorna ao início",
      "visual": {
        "figura": "img/lista-circular.svg",
        "legenda": "O último nó aponta para o primeiro; não há ponteiro NULL no fim."
      },
      "clips": [
        {
          "speech": "Siga as setas pelo diagrama. Cada campo próx leva ao nó seguinte, até que o último retorna ao primeiro. Por isso, percorrer sem uma condição correta pode repetir o ciclo para sempre.",
          "durationSeconds": 13,
          "avatarLive": true,
          "card": {
            "titulo": "Fechamento do ciclo",
            "itens": [
              "Siga prox",
              "Último retorna ao início",
              "Não existe fim em NULL"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Siga cada campo prox",
              "nota": "Um nó leva ao seguinte",
              "item": 0
            },
            {
              "t": 5.1,
              "pose": "point",
              "text": "A seta retorna à cabeça",
              "nota": "O último aponta para o primeiro",
              "item": 1
            },
            {
              "t": 10.2,
              "pose": "think",
              "text": "O percurso precisa de outro limite",
              "nota": "NULL não marca o fim",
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
      "title": "Pare ao voltar ao início",
      "layout": "conceito",
      "body": "A cabeça substitui NULL como referência de parada",
      "visual": {
        "pontos": [
          "Comece o percurso em head.",
          "Avance seguindo prox.",
          "Pare quando atual voltar a head.",
          "Em lista vazia, head vale NULL e nada deve ser percorrido."
        ],
        "erroComum": "while (atual != NULL) não termina quando o ciclo está fechado."
      },
      "clips": [
        {
          "speech": "Como o último nó não vale nul, use a cabeça como referência de parada. Comece em head, avance pelos nós e encerre quando atual voltar ao ponto de partida. Primeiro trate a lista vazia.",
          "durationSeconds": 13,
          "avatarLive": true,
          "card": {
            "titulo": "Critério de parada",
            "itens": [
              "Comece em head",
              "Avance por prox",
              "Pare ao voltar a head"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Guarde o ponto de partida",
              "nota": "head identifica o primeiro nó",
              "item": 0
            },
            {
              "t": 5.1,
              "pose": "point",
              "text": "Avance seguindo prox",
              "nota": "Não espere encontrar NULL",
              "item": 1
            },
            {
              "t": 10.2,
              "pose": "think",
              "text": "Encerre ao voltar a head",
              "nota": "Teste a lista vazia antes",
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
      "fase": "implementacao",
      "title": "Do while visita a cabeça",
      "layout": "codigo",
      "body": "Teste o retorno depois de visitar o nó",
      "visual": {
        "linguagem": "c",
        "trecho": "#include <stdio.h>\ntypedef struct No {\n    int info;\n    struct No *prox;\n} No;\n\nvoid percorrer(No *head) {\n    if (head == NULL) return;\n    No *atual = head;\n    do {\n        printf(\"%d \", atual->info);\n        atual = atual->prox;\n    } while (atual != head);\n}",
        "explicacao": "A lista vazia é tratada antes. O do...while visita head e só encerra quando atual retorna a ele."
      },
      "clips": [
        {
          "speech": "A função retorna imediatamente se head for nul. Caso contrário, o laço do percorre e visita o nó antes de testar. Ele para quando atual volta a head, depois de uma volta completa.",
          "durationSeconds": 13,
          "avatarLive": true,
          "card": {
            "titulo": "Percurso em C",
            "itens": [
              "Trate a lista vazia",
              "Visite antes do teste",
              "Pare ao retornar a head"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Proteja o caso vazio",
              "nota": "Head NULL não tem nó para visitar",
              "item": 0,
              "linhas": [
                8,
                8
              ]
            },
            {
              "t": 5.1,
              "pose": "point",
              "text": "O corpo executa primeiro",
              "nota": "A cabeça também é visitada",
              "item": 1,
              "linhas": [
                9,
                12
              ]
            },
            {
              "t": 10.2,
              "pose": "think",
              "text": "Pare ao completar a volta",
              "nota": "Atual retornou a head",
              "item": 2,
              "linhas": [
                13,
                13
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
      "fase": "conceito",
      "title": "Use ciclos quando a sequência recomeça",
      "layout": "conceito",
      "body": "A próxima etapa pode seguir da última para a primeira",
      "visual": {
        "pontos": [
          "Escalonamento round-robin: processos recebem a vez em rodadas.",
          "Playlist em repetição: a próxima música retorna à primeira.",
          "Jogo por turnos: a vez passa ao próximo participante.",
          "Escolha a estrutura conforme o padrão de operações."
        ]
      },
      "clips": [
        {
          "speech": "Ciclos são úteis quando a sequência se repete. No escalonamento round-robin, a vez continua entre processos; em uma playlist repetida, a próxima música retorna ao início; em um jogo, o turno passa ao próximo participante.",
          "durationSeconds": 15,
          "avatarLive": true,
          "card": {
            "titulo": "Ciclos no cotidiano",
            "itens": [
              "Round-robin",
              "Playlist repetida",
              "Turnos de um jogo"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A vez circula entre processos",
              "nota": "Escalonamento round-robin",
              "item": 0
            },
            {
              "t": 5.7,
              "pose": "point",
              "text": "A música volta ao início",
              "nota": "Repetição da playlist",
              "item": 1
            },
            {
              "t": 11.3,
              "pose": "wave",
              "text": "O turno passa ao próximo",
              "nota": "Ciclo entre participantes",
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
      "fase": "exemplo",
      "title": "Último dá acesso às duas pontas",
      "layout": "processo",
      "body": "Com ultimo, a cabeça é ultimo->prox",
      "visual": {
        "etapas": [
          {
            "titulo": "Lista vazia",
            "detalhe": "Crie o ciclo inicial: novo->prox = novo; ultimo = novo."
          },
          {
            "titulo": "Ligue o novo nó",
            "detalhe": "novo->prox = ultimo->prox, que é a cabeça atual."
          },
          {
            "titulo": "Feche e atualize",
            "detalhe": "ultimo->prox = novo; depois, ultimo = novo."
          }
        ]
      },
      "clips": [
        {
          "speech": "Mantendo um ponteiro ultimo, a cabeça fica disponível em ultimo próx. Na lista vazia, o primeiro nó aponta para si mesmo. Nos demais casos, ligue novo à cabeça, conecte o antigo último e atualize ultimo.",
          "durationSeconds": 16,
          "avatarLive": true,
          "card": {
            "titulo": "Inserção no fim",
            "itens": [
              "Inicialize o ciclo",
              "Ligue novo à cabeça",
              "Atualize ultimo"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Um nó pode apontar para si",
              "nota": "Caso inicial da lista vazia",
              "item": 0
            },
            {
              "t": 5.7,
              "pose": "point",
              "text": "ultimo prox é a cabeça",
              "nota": "Acesse o primeiro sem percurso",
              "item": 1
            },
            {
              "t": 11.3,
              "pose": "point",
              "text": "Feche o elo e mova ultimo",
              "nota": "Inserção no fim em O de um",
              "item": 2
            }
          ],
          "audio": "audio/s06-c1.mp3",
          "words": "audio/s06-c1.words.json"
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s07",
      "fase": "implementacao",
      "title": "Inserção no fim em tempo constante",
      "layout": "codigo",
      "body": "A função devolve o novo ponteiro ultimo",
      "visual": {
        "linguagem": "c",
        "trecho": "#include <stdlib.h>\nNo* inserir_fim(No *ultimo, int valor) {\n    No *novo = (No*) malloc(sizeof(No));\n    if (novo == NULL) return ultimo;\n    novo->info = valor;\n    if (ultimo == NULL) {\n        novo->prox = novo;\n        return novo;\n    }\n    novo->prox = ultimo->prox;\n    ultimo->prox = novo;\n    return novo;\n}",
        "explicacao": "Em lista não vazia, o novo nó recebe o primeiro como prox; o último antigo aponta para novo. Retorne novo como último."
      },
      "clips": [
        {
          "speech": "A função aloca novo e preserva ultimo se a alocação falhar. Se a lista está vazia, cria um ciclo de um nó. Caso contrário, liga novo à cabeça e o antigo último a novo. Retorna novo como ultimo.",
          "durationSeconds": 15,
          "avatarLive": true,
          "card": {
            "titulo": "Função inserir_fim",
            "itens": [
              "Conferir malloc",
              "Tratar lista vazia",
              "Atualizar o último"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Não use novo se malloc falhar",
              "nota": "Preserve ultimo",
              "item": 0,
              "linhas": [
                3,
                4
              ]
            },
            {
              "t": 5.7,
              "pose": "point",
              "text": "O primeiro nó fecha em si",
              "nota": "Novo prox recebe novo",
              "item": 1,
              "linhas": [
                6,
                8
              ]
            },
            {
              "t": 11.3,
              "pose": "wave",
              "text": "Retorne o novo último",
              "nota": "A chamada atualiza ultimo",
              "item": 2,
              "linhas": [
                9,
                12
              ]
            }
          ],
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json"
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s08",
      "fase": "conceito",
      "title": "Circular simples ou dupla",
      "layout": "comparativo",
      "body": "A forma circular pode ter um ou dois sentidos",
      "visual": {
        "colunas": [
          "Variante",
          "Referências",
          "Percurso"
        ],
        "linhas": [
          [
            "Circular simples",
            "prox",
            "Avança e retorna ao início"
          ],
          [
            "Circular dupla",
            "ant e prox",
            "Avança e volta em ciclos"
          ],
          [
            "Simples",
            "Uma referência por nó",
            "Não percorre para trás"
          ],
          [
            "Dupla",
            "Duas referências por nó",
            "Usa memória extra"
          ]
        ]
      },
      "clips": [
        {
          "speech": "A lista circular pode ser simplesmente encadeada, com um elo próx que fecha o ciclo, ou duplamente encadeada, com ciclos nos dois sentidos. A segunda permite voltar, mas guarda uma referência extra por nó.",
          "durationSeconds": 14,
          "avatarLive": true,
          "card": {
            "titulo": "Duas variantes",
            "itens": [
              "Circular simples",
              "Circular dupla",
              "Trade-off de memória"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Simples: um elo fecha o ciclo",
              "nota": "Percurso só para frente",
              "item": 0,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 5.3,
              "pose": "point",
              "text": "Dupla: ciclos nos dois sentidos",
              "nota": "Avance e volte",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 10.7,
              "pose": "think",
              "text": "Mais navegação usa mais memória",
              "nota": "Uma referência extra por nó",
              "item": 2,
              "linhas": [
                4,
                5
              ]
            }
          ],
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json"
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s09",
      "fase": "analise",
      "title": "O custo depende do ponteiro mantido",
      "layout": "comparativo",
      "body": "A circularidade não elimina a necessidade de percorrer",
      "visual": {
        "colunas": [
          "Operação",
          "Custo",
          "Condição"
        ],
        "linhas": [
          [
            "Acesso por índice",
            "O(n)",
            "Percorre nós"
          ],
          [
            "Percorrer toda a lista",
            "O(n)",
            "Para ao voltar a head"
          ],
          [
            "Inserir no fim",
            "O(1)",
            "Mantém ponteiro ultimo"
          ],
          [
            "Inserir no fim",
            "O(n)",
            "Mantém somente head"
          ]
        ]
      },
      "clips": [
        {
          "speech": "A lista circular continua exigindo percurso para acessar um índice. Com ultimo, inserir no fim custa ordem de um, pois a cabeça é ultimo próx. Se guardar só head, ainda será preciso procurar o último.",
          "durationSeconds": 15,
          "avatarLive": true,
          "card": {
            "titulo": "Complexidade e estado",
            "itens": [
              "Acesso continua linear",
              "ultimo dá acesso à cabeça",
              "Só head exige percurso"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Índice exige caminhar",
              "nota": "Acesso em O de ene",
              "item": 0,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 5.3,
              "pose": "point",
              "text": "ultimo dá acesso às duas pontas",
              "nota": "Inserção final em O de um",
              "item": 1,
              "linhas": [
                4,
                4
              ]
            },
            {
              "t": 10.7,
              "pose": "think",
              "text": "Sem ultimo, procure o final",
              "nota": "Percurso em O de ene",
              "item": 2,
              "linhas": [
                5,
                5
              ]
            }
          ],
          "audio": "audio/s09-c1.mp3",
          "words": "audio/s09-c1.words.json"
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s10",
      "fase": "pratica",
      "title": "Identifique a parada correta",
      "layout": "quiz",
      "body": "Sem NULL, detecte a volta completa",
      "visual": {
        "pergunta": "Qual condição encerra o percurso de uma lista circular começando em head?",
        "opcoes": [
          {
            "texto": "Quando atual voltar a apontar para head.",
            "correta": true
          },
          {
            "texto": "Quando atual->prox for NULL.",
            "correta": false
          },
          {
            "texto": "Depois de uma comparação, mesmo que haja outros nós.",
            "correta": false
          }
        ],
        "dica": "O último nó aponta para o primeiro; não há NULL no final.",
        "explicacao": "O percurso termina quando atual retorna ao nó de partida. Antes de começar, trate head igual a NULL para a lista vazia."
      },
      "clips": [
        {
          "speech": "Qual condição detecta uma volta completa? Lembre-se: o último nó aponta para o primeiro, então o percurso não encontra nul. Escolha a condição que identifica o retorno ao ponto de partida.",
          "durationSeconds": 13,
          "avatarLive": true,
          "card": {
            "titulo": "Volta completa",
            "itens": [
              "Sem NULL no último",
              "Compare com head",
              "Marque sua resposta"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "O que não acontece no ciclo?",
              "nota": "O fim não vale NULL",
              "item": 0
            },
            {
              "t": 5.1,
              "pose": "point",
              "text": "Compare atual com head",
              "nota": "Detecte o retorno à origem",
              "item": 1
            },
            {
              "t": 10.2,
              "pose": "wave",
              "text": "Escolha sua resposta",
              "nota": "Depois confira a explicação",
              "item": 2
            }
          ],
          "audio": "audio/s10-c1.mp3",
          "words": "audio/s10-c1.words.json"
        }
      ],
      "durationSeconds": 13
    },
    {
      "id": "s11",
      "fase": "sintese",
      "title": "Feche o ciclo sem perder a parada",
      "layout": "recap",
      "body": "Lista circular · Síntese",
      "visual": {
        "pontos": [
          "O último nó aponta de volta para o primeiro.",
          "O percurso termina quando retorna à cabeça.",
          "do...while visita a cabeça antes de testar.",
          "Com ponteiro ultimo, a inserção no fim pode ser O(1)."
        ]
      },
      "clips": [
        {
          "speech": "Guarde quatro ideias: o último aponta para o primeiro; o percurso para ao retornar à cabeça; do...while visita esse primeiro nó; e manter ultimo permite inserir no fim em ordem de um.",
          "durationSeconds": 12,
          "avatarLive": true,
          "card": {
            "titulo": "O essencial",
            "itens": [
              "Último volta ao primeiro",
              "Pare ao voltar à cabeça",
              "ultimo permite O de um"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "O ciclo não termina em NULL",
              "nota": "Último aponta para o primeiro",
              "item": 0
            },
            {
              "t": 5.3,
              "pose": "point",
              "text": "Detecte a volta à cabeça",
              "nota": "Condição de parada do percurso",
              "item": 1
            },
            {
              "t": 10.7,
              "pose": "wave",
              "text": "ultimo acelera a inserção final",
              "nota": "Escolha a estrutura conforme o uso",
              "item": 2
            }
          ],
          "audio": "audio/s11-c1.mp3",
          "words": "audio/s11-c1.words.json"
        }
      ],
      "durationSeconds": 12
    }
  ]
}
```
