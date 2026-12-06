```aula-narrada
{
  "tema": "Árvores Binárias e Árvores Binárias de Busca",
  "config": {
    "personagem": "Rafa IA",
    "arquitetura": "avatarLive",
    "maxClipSeconds": 15,
    "maxSlides": 11,
    "maxClipes": 12,
    "charsPorSegundo": 14.5,
    "glossarioPronuncia": {
      "AEDS I": "AEDS um",
      "BST": "bê ésse tê",
      "AVL": "a vê éle",
      "O(log n)": "ordem logarítmica",
      "O(n)": "ordem linear"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "previo",
      "title": "Como os dados se organizam em uma árvore?",
      "layout": "abertura",
      "body": "Árvores binárias · conceitos, percursos e operações",
      "visual": {
        "topicos": [
          "Identificar os elementos e as relações entre nós",
          "Percorrer e pesquisar uma árvore",
          "Entender como o balanceamento afeta o desempenho"
        ]
      },
      "clips": [
        {
          "speech": "Nesta aula, vamos sair das estruturas lineares e explorar dados organizados em ramificações. Você vai reconhecer os nós, percorrer árvores e entender como a organização influencia buscas e atualizações.",
          "durationSeconds": 14,
          "direction": "warm smile, welcoming",
          "avatarLive": true,
          "card": {
            "titulo": "Roteiro da aula",
            "itens": [
              "Estrutura e elementos",
              "Percursos e operações",
              "Balanceamento e desempenho"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Vamos explorar estruturas ramificadas",
              "nota": "Árvores organizam dados hierarquicamente",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Conheça os percursos e as operações",
              "nota": "Visitar, buscar e atualizar nós",
              "item": 1
            },
            {
              "t": 9,
              "pose": "think",
              "text": "A forma da árvore afeta o custo",
              "nota": "Balanceamento importa",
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
      "fase": "gancho",
      "title": "Uma estrutura pode se ramificar",
      "layout": "gancho",
      "body": "Árvores representam relações hierárquicas",
      "visual": {
        "cenario": "Em uma lista, cada elemento segue uma sequência. Em uma árvore, um elemento pode se ligar a outros e criar caminhos diferentes.",
        "objetivos": [
          "Cada nó de uma árvore binária tem no máximo dois filhos",
          "Uma árvore binária comum não exige ordem entre os valores",
          "Uma árvore de busca acrescenta uma regra de ordenação"
        ]
      },
      "clips": [
        {
          "speech": "Uma lista organiza seus elementos em sequência. Já uma árvore permite ramificações. Na árvore binária, cada nó pode ter até dois filhos: um à esquerda e outro à direita.",
          "durationSeconds": 13,
          "direction": "curious expression, then explanatory",
          "avatarLive": true,
          "card": {
            "titulo": "Da sequência à hierarquia",
            "itens": [
              "Lista: sequência",
              "Árvore: ramificações",
              "Até dois filhos por nó"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A lista segue uma sequência",
              "nota": "Uma relação linear",
              "item": 0
            },
            {
              "t": 4,
              "pose": "think",
              "text": "A árvore cria caminhos",
              "nota": "Uma estrutura hierárquica",
              "item": 1
            },
            {
              "t": 8,
              "pose": "point",
              "text": "No máximo dois filhos",
              "nota": "Esquerda e direita",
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
      "title": "Raiz, filhos e folhas formam a árvore",
      "layout": "diagrama",
      "body": "Os nomes descrevem as relações entre os nós",
      "visual": {
        "figura": "img/elementos_arvore.jpeg",
        "legenda": "Identifique a raiz, os nós pais e filhos, as folhas e uma subárvore."
      },
      "clips": [
        {
          "speech": "A raiz é o ponto inicial da árvore. Cada elemento é um nó; um nó ligado diretamente abaixo de outro é seu filho. Nós sem filhos são folhas, e um nó com seus descendentes forma uma subárvore.",
          "durationSeconds": 14,
          "direction": "calm and explanatory, glances briefly toward the diagram",
          "avatarLive": true,
          "card": {
            "titulo": "Vocabulário da árvore",
            "itens": [
              "Raiz: início da estrutura",
              "Pai e filho: ligação direta",
              "Folha e subárvore"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A raiz inicia a árvore",
              "nota": "Ponto de partida para os caminhos",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Nós ligados são pai e filho",
              "nota": "Uma relação direta",
              "item": 1
            },
            {
              "t": 9,
              "pose": "think",
              "text": "Folhas não têm filhos",
              "nota": "Subárvore reúne um nó e seus descendentes",
              "item": 2
            }
          ],
          "audio": "audio/s03-c1.mp3",
          "words": "audio/s03-c1.words.json"
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s04",
      "fase": "conceito",
      "title": "A árvore de busca acrescenta uma regra",
      "layout": "comparativo",
      "body": "Nem toda árvore binária organiza os valores da mesma forma",
      "visual": {
        "colunas": [
          "Estrutura",
          "Filhos por nó",
          "Regra para os valores"
        ],
        "linhas": [
          [
            "Árvore binária comum",
            "Até dois",
            "Não há ordem obrigatória"
          ],
          [
            "Árvore binária de busca",
            "Até dois",
            "Menores à esquerda; maiores à direita"
          ]
        ]
      },
      "clips": [
        {
          "speech": "A regra de até dois filhos define uma árvore binária, mas não ordena os valores. Na árvore binária de busca, valores menores ficam à esquerda e valores maiores ficam à direita.",
          "durationSeconds": 12,
          "direction": "clear explanatory tone, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Duas ideias diferentes",
            "itens": [
              "Binária: limite de filhos",
              "Busca: também ordena",
              "Menor à esquerda, maior à direita"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Binária limita os filhos",
              "nota": "Não determina a ordem dos valores",
              "item": 0
            },
            {
              "t": 4,
              "pose": "think",
              "text": "A árvore de busca ordena",
              "nota": "A regra orienta a navegação",
              "item": 1
            },
            {
              "t": 8,
              "pose": "point",
              "text": "Menores à esquerda",
              "nota": "Maiores à direita",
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
      "title": "Profundidade olha para cima; altura olha para baixo",
      "layout": "definicao",
      "body": "Nível, profundidade e altura contam distâncias diferentes",
      "visual": {
        "termo": "Posição e tamanho da árvore",
        "definicao": "Nível e profundidade indicam a distância da raiz até um nó. A altura mede a maior distância desse nó até uma folha.",
        "exemplo": "A raiz tem profundidade zero. Uma folha tem altura zero. A altura da árvore é a altura da raiz.",
        "contraexemplo": "Profundidade e altura não medem o mesmo caminho: uma começa na raiz e a outra termina na folha mais distante."
      },
      "clips": [
        {
          "speech": "O nível da raiz é zero, e a profundidade conta quantas arestas se percorrem da raiz até um nó. A altura olha na direção oposta: até a folha descendente mais distante.",
          "durationSeconds": 12,
          "direction": "calm and explanatory, emphasizes the contrast",
          "avatarLive": true,
          "card": {
            "titulo": "Dois sentidos de medida",
            "itens": [
              "Nível da raiz: zero",
              "Profundidade: raiz até o nó",
              "Altura: nó até a folha mais distante"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A raiz está no nível zero",
              "nota": "As posições avançam para baixo",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Profundidade parte da raiz",
              "nota": "Conte as arestas até o nó",
              "item": 1
            },
            {
              "t": 8,
              "pose": "think",
              "text": "Altura segue até uma folha",
              "nota": "Use o descendente mais distante",
              "item": 2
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
      "fase": "conceito",
      "title": "Cada percurso visita os nós em outra ordem",
      "layout": "comparativo",
      "body": "Considere uma busca com raiz 50 e os valores 25, 30, 75, 63 e 88",
      "visual": {
        "colunas": [
          "Percurso",
          "Regra de visita",
          "Sequência"
        ],
        "linhas": [
          [
            "Pré-ordem",
            "Raiz, esquerda, direita",
            "50, 25, 30, 75, 63, 88"
          ],
          [
            "Em ordem",
            "Esquerda, raiz, direita",
            "25, 30, 50, 63, 75, 88"
          ],
          [
            "Pós-ordem",
            "Esquerda, direita, raiz",
            "30, 25, 63, 88, 75, 50"
          ],
          [
            "Em largura",
            "Nível por nível",
            "50, 25, 75, 30, 63, 88"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Pré-ordem visita a raiz antes das subárvores; em ordem visita a esquerda, a raiz e a direita; pós-ordem deixa a raiz para o fim. Em largura, a visita acontece por níveis.",
          "durationSeconds": 12,
          "direction": "explaining while glancing at the table",
          "avatarLive": true,
          "card": {
            "titulo": "Quatro formas de percorrer",
            "itens": [
              "Pré-ordem: raiz primeiro",
              "Em ordem: raiz no meio",
              "Pós-ordem: raiz por último"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Pré-ordem começa pela raiz",
              "nota": "Depois visita esquerda e direita",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Em ordem visita esquerda primeiro",
              "nota": "Na busca, produz valores crescentes",
              "item": 1
            },
            {
              "t": 9,
              "pose": "point",
              "text": "Pós-ordem termina na raiz",
              "nota": "Largura visita por níveis",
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
      "fase": "conceito",
      "title": "O balanceamento influencia o custo da busca",
      "layout": "diagrama",
      "body": "Compare uma árvore com alturas próximas e outra inclinada",
      "visual": {
        "figura": "img/arvr_desbalanceada.jpeg",
        "legenda": "Uma árvore desbalanceada pode se aproximar de uma sequência linear."
      },
      "clips": [
        {
          "speech": "Quando os nós se concentram em um lado, a árvore pode ficar parecida com uma lista. Em uma árvore de busca balanceada, a busca pode ser logarítmica; em uma forma inclinada, pode chegar a linear.",
          "durationSeconds": 13,
          "direction": "serious explanatory tone, gestures toward the diagram",
          "avatarLive": true,
          "card": {
            "titulo": "Formato e desempenho",
            "itens": [
              "Balanceada: busca pode ser O(log n)",
              "Desbalanceada: pode chegar a O(n)",
              "Avalie todos os nós"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Um lado muito mais alto preocupa",
              "nota": "A árvore pode parecer uma lista",
              "item": 0
            },
            {
              "t": 5,
              "pose": "point",
              "text": "Balanceamento reduz níveis",
              "nota": "A busca pode ter custo logarítmico",
              "item": 1
            },
            {
              "t": 10,
              "pose": "think",
              "text": "Confira cada nó",
              "nota": "No critério AVL, alturas diferem no máximo um",
              "item": 2
            }
          ],
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json"
        }
      ],
      "durationSeconds": 13
    },
    {
      "id": "s08",
      "fase": "exemplo",
      "title": "Inserção e busca seguem as comparações",
      "layout": "processo",
      "body": "Insira 30 na árvore cuja raiz é 50 e cujo filho esquerdo é 25",
      "visual": {
        "etapas": [
          {
            "titulo": "Compare com a raiz 50",
            "detalhe": "30 é menor que 50: siga para a subárvore esquerda."
          },
          {
            "titulo": "Compare com 25",
            "detalhe": "30 é maior que 25: siga para a direita."
          },
          {
            "titulo": "Encontre a posição vazia",
            "detalhe": "Insira 30 ali. Uma busca usa as mesmas comparações e para ao encontrar o valor ou uma posição vazia."
          }
        ]
      },
      "clips": [
        {
          "speech": "Para inserir 30, começamos na raiz 50. Como 30 é menor, seguimos à esquerda, até 25. Como é maior que 25, seguimos à direita e inserimos na posição vazia. A busca compara do mesmo jeito.",
          "durationSeconds": 17,
          "direction": "clear step-by-step explanation",
          "avatarLive": true,
          "card": {
            "titulo": "Inserir e pesquisar",
            "itens": [
              "Compare com 50",
              "Siga à esquerda até 25",
              "Insira 30 à direita"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "30 é menor que 50",
              "nota": "Desça à esquerda",
              "item": 0
            },
            {
              "t": 5,
              "pose": "point",
              "text": "30 é maior que 25",
              "nota": "Desça à direita",
              "item": 1
            },
            {
              "t": 10,
              "pose": "wave",
              "text": "A posição vazia recebe 30",
              "nota": "A busca segue as mesmas comparações",
              "item": 2
            }
          ],
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json"
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s09",
      "fase": "conceito",
      "title": "A remoção depende dos filhos do nó",
      "layout": "comparativo",
      "body": "Remova mantendo a regra de ordenação da árvore de busca",
      "visual": {
        "colunas": [
          "Caso",
          "Como reorganizar"
        ],
        "linhas": [
          [
            "Folha",
            "Remova o nó: ele não tem filhos"
          ],
          [
            "Um filho",
            "Ligue o filho ao lugar do nó removido"
          ],
          [
            "Dois filhos",
            "Use o sucessor ou antecessor e remova-o da posição original"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Remover uma folha é direto. Com um filho, o filho ocupa o lugar do nó. Com dois filhos, substituímos o valor pelo sucessor, o menor da direita, ou pelo antecessor, o maior da esquerda.",
          "durationSeconds": 14,
          "direction": "measured explanatory tone",
          "avatarLive": true,
          "card": {
            "titulo": "Três casos de remoção",
            "itens": [
              "Folha: retirar",
              "Um filho: reconectar",
              "Dois filhos: substituir e retirar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Folha não tem filhos",
              "nota": "Pode ser removida diretamente",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Com um filho, reconecte",
              "nota": "O filho ocupa o lugar do nó",
              "item": 1
            },
            {
              "t": 8,
              "pose": "think",
              "text": "Com dois filhos, preserve a ordem",
              "nota": "Sucessor ou antecessor substitui o valor",
              "item": 2
            }
          ],
          "audio": "audio/s09-c1.mp3",
          "words": "audio/s09-c1.words.json"
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s10",
      "fase": "pratica",
      "title": "Qual sequência resulta do percurso em ordem?",
      "layout": "quiz",
      "body": "Use a árvore de busca construída com 50, 25, 75, 30, 63 e 88",
      "visual": {
        "pergunta": "Qual é a sequência visitada em ordem: esquerda, raiz e direita?",
        "opcoes": [
          {
            "texto": "50, 25, 30, 75, 63, 88",
            "correta": false,
            "feedback": "Essa sequência começa pela raiz e corresponde à pré-ordem."
          },
          {
            "texto": "25, 30, 50, 63, 75, 88",
            "correta": true,
            "feedback": "Correto. Em uma árvore de busca, o percurso em ordem visita os valores em ordem crescente."
          },
          {
            "texto": "30, 25, 63, 88, 75, 50",
            "correta": false,
            "feedback": "Essa sequência deixa a raiz para o final e corresponde à pós-ordem."
          }
        ],
        "dica": "Comece pela subárvore esquerda da raiz e só depois visite a raiz.",
        "explicacao": "O percurso em ordem visita esquerda, raiz e direita. Como a árvore é de busca, os valores aparecem em ordem crescente."
      },
      "clips": [
        {
          "speech": "Agora é sua vez. Na árvore de busca formada por 50, 25, 75, 30, 63 e 88, qual sequência aparece no percurso em ordem? Escolha uma opção. Vou pausar para você pensar.",
          "durationSeconds": 17,
          "direction": "looks expectantly at the camera, encouraging smile",
          "pausa": true,
          "avatarLive": true,
          "focus": {
            "mostrar": "pergunta e opções"
          },
          "card": {
            "titulo": "Desafio · Percurso em ordem",
            "itens": [
              "Lembre da ordem de visita",
              "Esquerda, raiz, direita",
              "Escolha uma sequência"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Observe os valores da árvore",
              "nota": "A raiz é 50",
              "item": 0
            },
            {
              "t": 5,
              "pose": "think",
              "text": "Esquerda, raiz, direita",
              "nota": "Esse é o percurso em ordem",
              "item": 1
            },
            {
              "t": 10,
              "pose": "think",
              "text": "Escolha sua resposta",
              "nota": "Pausa para responder",
              "item": 2
            }
          ],
          "audio": "audio/s10-c1.mp3",
          "words": "audio/s10-c1.words.json"
        },
        {
          "speech": "A resposta é 25, 30, 50, 63, 75 e 88. O percurso visita primeiro a esquerda, depois a raiz e, por fim, a direita. Em uma árvore de busca, isso produz ordem crescente.",
          "durationSeconds": 17,
          "direction": "satisfied smile, confident tone",
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "Gabarito comentado",
            "itens": [
              "Esquerda primeiro",
              "Raiz depois",
              "Direita por último"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "A sequência começa em 25",
              "nota": "Primeiro, percorra a esquerda",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Depois visite a raiz 50",
              "nota": "A raiz vem após a esquerda",
              "item": 1
            },
            {
              "t": 8,
              "pose": "point",
              "text": "Termine à direita",
              "nota": "A sequência fica crescente",
              "item": 2
            }
          ],
          "audio": "audio/s10-c2.mp3",
          "words": "audio/s10-c2.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: o primeiro clipe pausa para a resposta; o segundo comenta a alternativa correta.",
      "durationSeconds": 34
    },
    {
      "id": "s11",
      "fase": "pratica",
      "title": "A forma hierárquica permite várias aplicações",
      "layout": "recap",
      "body": "Árvores organizam, pesquisam e representam relações",
      "visual": {
        "pontos": [
          "Raiz, filhos, folhas e subárvores descrevem a estrutura",
          "Percursos diferentes visitam os nós em ordens diferentes",
          "Busca, inserção e remoção dependem das regras e do balanceamento",
          "Rotações ajudam estruturas AVL a manter o balanceamento"
        ]
      },
      "clips": [
        {
          "speech": "Árvores binárias aparecem em sistemas de busca, bancos de dados, expressões e inteligência artificial. Guarde a diferença entre árvore binária e árvore de busca, e lembre: balanceamento influencia o desempenho.",
          "durationSeconds": 14,
          "direction": "warm concluding tone, confident nod",
          "avatarLive": true,
          "card": {
            "titulo": "Para levar da aula",
            "itens": [
              "Estrutura hierárquica",
              "Percursos e operações",
              "Balanceamento e desempenho"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Árvores representam relações",
              "nota": "Busca, dados e expressões",
              "item": 0
            },
            {
              "t": 5,
              "pose": "think",
              "text": "A regra define a navegação",
              "nota": "Binária não significa automaticamente ordenada",
              "item": 1
            },
            {
              "t": 10,
              "pose": "wave",
              "text": "Balanceamento prepara o próximo tema",
              "nota": "AVL usa rotações para se reorganizar",
              "item": 2
            }
          ],
          "audio": "audio/s11-c1.mp3",
          "words": "audio/s11-c1.words.json"
        }
      ],
      "durationSeconds": 14
    }
  ]
}
```