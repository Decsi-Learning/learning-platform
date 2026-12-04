```aula-narrada
{
  "tema": "Lista — Conceito e TAD",
  "config": {
    "personagem": "Rafa IA",
    "arquitetura": "avatarLive",
    "maxSlides": 18,
    "maxClipes": 18,
    "charsPorSegundo": 14.5,
    "glossarioPronuncia": {
      "TAD": "tê a dê",
      "LIFO": "laifo",
      "FIFO": "faifo"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "A ordem muda o plano",
      "layout": "gancho",
      "body": "Lista · Conceito e TAD",
      "visual": {
        "cenario": "Compare dois planos com as mesmas tarefas: Ler, Revisar e Praticar. Ao trocar a ordem, também muda o que vem depois de cada tarefa.",
        "objetivos": [
          "Descrever uma lista linear",
          "Reconhecer as operações do TAD Lista",
          "Distinguir contrato de implementação",
          "Relacionar lista, pilha e fila"
        ]
      },
      "clips": [
        {
          "speech": "Você tem as mesmas tarefas nos dois planos, mas a ordem mudou. Isso muda qual tarefa vem depois de ler. Nesta aula, vamos entender como uma lista representa essa sequência e o que significa descrevê-la como um TAD.",
          "durationSeconds": 15,
          "avatarLive": true,
          "audio": "audio/s01-c1.mp3",
          "words": "audio/s01-c1.words.json",
          "card": {
            "titulo": "A ideia da lista",
            "itens": [
              "Ordem",
              "Operações",
              "Representação"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "As tarefas continuam as mesmas",
              "nota": "O que mudou foi a ordem",
              "item": 0
            },
            {
              "t": 5,
              "pose": "point",
              "text": "A posição dá sentido",
              "nota": "Quem vem depois de quem?",
              "item": 1
            },
            {
              "t": 10,
              "pose": "think",
              "text": "O que a lista oferece?",
              "nota": "E como ela pode ser feita?",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s02",
      "fase": "conceito",
      "title": "Uma lista é uma sequência ordenada",
      "layout": "definicao",
      "body": "A posição determina a relação entre os elementos",
      "visual": {
        "termo": "Lista linear",
        "definicao": "Sequência de elementos em que cada elemento, exceto o último, tem exatamente um sucessor.",
        "exemplo": "Ler → Revisar → Praticar. Revisar é sucessor de Ler; Praticar é o último.",
        "contraexemplo": "Um conjunto, por si só, não preserva a posição das tarefas."
      },
      "clips": [
        {
          "speech": "Numa lista, não basta saber quais tarefas existem. Também importa a posição de cada uma. Se partimos de ler e avançamos uma posição, chegamos a revisar; essa relação é a ideia de sucessor.",
          "durationSeconds": 14,
          "avatarLive": true,
          "audio": "audio/s02-c1.mp3",
          "words": "audio/s02-c1.words.json",
          "card": {
            "titulo": "Sequência linear",
            "itens": [
              "Posição",
              "Sucessor",
              "Último item"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A ordem faz parte da lista",
              "nota": "Não é só uma coleção",
              "item": 0
            },
            {
              "t": 4.7,
              "pose": "point",
              "text": "Ler tem um sucessor",
              "nota": "A próxima tarefa é Revisar",
              "item": 1
            },
            {
              "t": 9.3,
              "pose": "think",
              "text": "O último não tem sucessor",
              "nota": "Praticar encerra a sequência",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s03",
      "fase": "conceito",
      "title": "O TAD define o contrato",
      "layout": "definicao",
      "body": "TAD significa tipo abstrato de dados",
      "visual": {
        "termo": "TAD Lista",
        "definicao": "Especifica as operações disponíveis e o comportamento esperado, sem escolher como os dados serão organizados na memória.",
        "exemplo": "Pedir a remoção de uma posição indica qual elemento deve sair.",
        "contraexemplo": "O TAD não determina se a lista usa vetor ou nós."
      },
      "clips": [
        {
          "speech": "O tipo abstrato de dados descreve o que podemos pedir à lista e qual resultado esperar. Ele não decide como guardar os elementos. Essa separação permite pensar primeiro no comportamento e depois na representação.",
          "durationSeconds": 14,
          "avatarLive": true,
          "audio": "audio/s03-c1.mp3",
          "words": "audio/s03-c1.words.json",
          "card": {
            "titulo": "Contrato abstrato",
            "itens": [
              "O que faz",
              "Resultado",
              "Sem escolher memória"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "O TAD descreve operações",
              "nota": "O que podemos solicitar",
              "item": 0
            },
            {
              "t": 4.7,
              "pose": "think",
              "text": "Cada operação tem um resultado",
              "nota": "Comportamento esperado",
              "item": 1
            },
            {
              "t": 9.3,
              "pose": "point",
              "text": "A memória vem depois",
              "nota": "Vetor ou nós são escolhas",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s04",
      "fase": "conceito",
      "title": "Consulte o estado da lista",
      "layout": "codigo",
      "body": "Operações de inicialização e consulta",
      "visual": {
        "linguagem": "text",
        "trecho": "Lista_Inicia(Lista)\nLista_EhVazia(Lista)\nLista_Tamanho(Lista)",
        "explicacao": "Iniciar cria uma lista vazia; as outras operações consultam se está vazia e quantos itens contém."
      },
      "clips": [
        {
          "speech": "Começamos inicializando a lista. Em seguida, podemos perguntar se ela está vazia ou consultar seu tamanho. Logo após a inicialização, a resposta é sim para lista vazia e zero para o tamanho.",
          "durationSeconds": 14,
          "avatarLive": true,
          "audio": "audio/s04-c1.mp3",
          "words": "audio/s04-c1.words.json",
          "card": {
            "titulo": "Estado e consulta",
            "itens": [
              "Iniciar",
              "Vazia?",
              "Tamanho"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Inicialize a lista",
              "nota": "O estado inicial é vazio",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 4.7,
              "pose": "point",
              "text": "Pergunte se está vazia",
              "nota": "Resposta verdadeira no início",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 9.3,
              "pose": "think",
              "text": "Consulte quantos itens há",
              "nota": "O tamanho inicial é zero",
              "item": 2,
              "linhas": [
                3,
                3
              ]
            }
          ]
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s05",
      "fase": "conceito",
      "title": "Insira, remova e busque",
      "layout": "codigo",
      "body": "Operações centrais do TAD Lista",
      "visual": {
        "linguagem": "text",
        "trecho": "Lista_Insere(Lista, x, pos)\nLista_Remove(Lista, pos)\nLista_Busca(Lista, x)",
        "explicacao": "Inserir recebe item e posição; remover devolve o item removido; buscar devolve a posição quando o item existe."
      },
      "clips": [
        {
          "speech": "As operações centrais trabalham com itens e posições. Inserir recebe o elemento e o lugar desejado. Remover recebe a posição e devolve o item que saiu. Buscar recebe um item e retorna sua posição, se ele existir.",
          "durationSeconds": 16,
          "avatarLive": true,
          "audio": "audio/s05-c1.mp3",
          "words": "audio/s05-c1.words.json",
          "card": {
            "titulo": "Operações centrais",
            "itens": [
              "Inserir",
              "Remover",
              "Buscar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Escolha onde inserir",
              "nota": "Informe item e posição",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 5.3,
              "pose": "point",
              "text": "Remover também devolve",
              "nota": "Retorna o item que saiu",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 10.7,
              "pose": "think",
              "text": "Buscar informa a posição",
              "nota": "Se o item estiver na lista",
              "item": 2,
              "linhas": [
                3,
                3
              ]
            }
          ]
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s06",
      "fase": "exemplo",
      "title": "Inserir preserva os outros itens",
      "layout": "exemplo-resolvido",
      "body": "Inclua Revisar entre Ler e Praticar",
      "visual": {
        "problema": "A lista começa com Ler → Praticar. Insira Revisar entre as duas tarefas.",
        "passos": [
          {
            "titulo": "Escolha o item",
            "detalhe": "Revisar é o novo elemento."
          },
          {
            "titulo": "Informe a posição",
            "detalhe": "Escolha o espaço entre Ler e Praticar."
          },
          {
            "titulo": "Atualize a sequência",
            "detalhe": "Praticar permanece depois de Revisar."
          }
        ],
        "resultado": "Ler → Revisar → Praticar"
      },
      "clips": [
        {
          "speech": "Queremos revisar antes de praticar. A operação recebe a nova tarefa e a posição escolhida. A lista passa a ter três elementos, e praticar continua presente, agora depois de revisar.",
          "durationSeconds": 14,
          "avatarLive": true,
          "audio": "audio/s06-c1.mp3",
          "words": "audio/s06-c1.words.json",
          "card": {
            "titulo": "Inserção na sequência",
            "itens": [
              "Novo item",
              "Posição",
              "Resultado"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "O novo item é Revisar",
              "nota": "Ele ainda não está na lista",
              "item": 0
            },
            {
              "t": 4.7,
              "pose": "point",
              "text": "Escolha onde inserir",
              "nota": "Entre Ler e Praticar",
              "item": 1
            },
            {
              "t": 9.3,
              "pose": "wave",
              "text": "Praticar continua na lista",
              "nota": "Agora vem depois de Revisar",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s07",
      "fase": "exemplo",
      "title": "Buscar e remover usam posições",
      "layout": "exemplo-resolvido",
      "body": "A posição encontrada pode orientar uma remoção",
      "visual": {
        "problema": "A lista contém Ler → Revisar → Praticar. Encontre Revisar e remova-o.",
        "passos": [
          {
            "titulo": "Busque Revisar",
            "detalhe": "A operação retorna sua posição, se existir."
          },
          {
            "titulo": "Remova nessa posição",
            "detalhe": "A operação devolve o item removido."
          },
          {
            "titulo": "Observe a sequência",
            "detalhe": "Ler passa a ter Praticar como sucessor."
          }
        ],
        "resultado": "Item devolvido: Revisar · Lista: Ler → Praticar"
      },
      "clips": [
        {
          "speech": "Primeiro, a busca recebe revisar e retorna sua posição. Depois, pedimos a remoção nessa posição e recebemos de volta o item removido. Ler e praticar continuam na lista, agora lado a lado.",
          "durationSeconds": 14,
          "avatarLive": true,
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json",
          "card": {
            "titulo": "Busca e remoção",
            "itens": [
              "Encontrar",
              "Remover",
              "Rever a ordem"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Encontre Revisar",
              "nota": "A busca devolve uma posição",
              "item": 0
            },
            {
              "t": 5,
              "pose": "point",
              "text": "Remova nessa posição",
              "nota": "O item removido é retornado",
              "item": 1
            },
            {
              "t": 10,
              "pose": "think",
              "text": "Ler agora vem antes de Praticar",
              "nota": "A ordem restante é preservada",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s08",
      "fase": "conceito",
      "title": "O contrato não escolhe a memória",
      "layout": "comparativo",
      "body": "O TAD descreve o que; a implementação descreve como",
      "visual": {
        "colunas": [
          "Aspecto",
          "TAD Lista",
          "Implementação"
        ],
        "linhas": [
          [
            "Define",
            "Operações e resultados",
            "Organização dos dados"
          ],
          [
            "Exemplo",
            "Buscar um item",
            "Vetor ou nós"
          ],
          [
            "Pergunta",
            "O que a lista faz?",
            "Como ela é representada?"
          ]
        ]
      },
      "clips": [
        {
          "speech": "O TAD mantém o mesmo contrato mesmo quando a representação muda. Quem pede uma busca continua solicitando a mesma operação. Já a implementação decide onde os elementos ficam e como chegar até eles.",
          "durationSeconds": 14,
          "avatarLive": true,
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json",
          "card": {
            "titulo": "Contrato e realização",
            "itens": [
              "O que",
              "Como",
              "Mesmo comportamento"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "TAD: operações disponíveis",
              "nota": "O que a lista oferece",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 4.7,
              "pose": "point",
              "text": "Implementação: dados na memória",
              "nota": "Como cumprir o contrato",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 9.3,
              "pose": "think",
              "text": "A representação pode mudar",
              "nota": "O comportamento esperado permanece",
              "item": 2,
              "linhas": [
                3,
                3
              ]
            }
          ]
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s09",
      "fase": "conceito",
      "title": "Vetor e nós organizam diferentemente",
      "layout": "comparativo",
      "body": "Duas implementações comuns da lista",
      "visual": {
        "colunas": [
          "Aspecto",
          "Vetor",
          "Nós encadeados"
        ],
        "linhas": [
          [
            "Memória",
            "Posições contíguas",
            "Um item por nó"
          ],
          [
            "Chegar a uma posição",
            "Acesso direto por índice",
            "Percorrer os nós"
          ],
          [
            "Inserir ou remover no meio",
            "Deslocar elementos",
            "Ajustar referências"
          ]
        ]
      },
      "clips": [
        {
          "speech": "No vetor, os itens ficam em posições contíguas e podemos acessar uma posição pelo índice. No meio da sequência, inserir ou remover exige deslocar elementos. Com nós, percorremos a lista e ajustamos referências, sem deslocar os demais itens.",
          "durationSeconds": 17,
          "avatarLive": true,
          "audio": "audio/s09-c1.mp3",
          "words": "audio/s09-c1.words.json",
          "card": {
            "titulo": "Duas representações",
            "itens": [
              "Vetor",
              "Percurso",
              "Referências"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Vetor: itens contíguos",
              "nota": "Acesso direto por índice",
              "item": 0,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 5.3,
              "pose": "think",
              "text": "No meio, pode haver deslocamento",
              "nota": "Abrir ou fechar espaço",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 10.7,
              "pose": "point",
              "text": "Nós: ajuste as referências",
              "nota": "A posição exige percurso",
              "item": 2,
              "linhas": [
                2,
                3
              ]
            }
          ]
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s10",
      "fase": "conceito",
      "title": "Cada nó aponta para o próximo",
      "layout": "definicao",
      "body": "Uma ideia básica da representação encadeada",
      "visual": {
        "termo": "Nó encadeado",
        "definicao": "Unidade que guarda um item e uma referência para o próximo nó.",
        "exemplo": "Ler → Revisar → Praticar: a referência de cada nó conduz ao seguinte.",
        "contraexemplo": "Os itens não precisam ocupar posições contíguas como num vetor."
      },
      "clips": [
        {
          "speech": "Na representação encadeada, cada tarefa fica num nó junto com uma referência para o próximo. Para chegar a um item mais adiante, seguimos essas referências pela sequência.",
          "durationSeconds": 11,
          "avatarLive": true,
          "audio": "audio/s10-c1.mp3",
          "words": "audio/s10-c1.words.json",
          "card": {
            "titulo": "Estrutura encadeada",
            "itens": [
              "Item",
              "Referência",
              "Próximo nó"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "O nó guarda um item",
              "nota": "Uma tarefa da lista",
              "item": 0
            },
            {
              "t": 4.3,
              "pose": "point",
              "text": "A referência liga os nós",
              "nota": "Aponta para o próximo",
              "item": 1
            },
            {
              "t": 8.7,
              "pose": "think",
              "text": "Percorra para avançar",
              "nota": "Siga a cadeia de referências",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 11
    },
    {
      "id": "s11",
      "fase": "conceito",
      "title": "Pilha e fila restringem a lista",
      "layout": "comparativo",
      "body": "A lista é o caso mais geral",
      "visual": {
        "colunas": [
          "Estrutura",
          "Inserção",
          "Remoção"
        ],
        "linhas": [
          [
            "Lista",
            "Posição escolhida",
            "Posição escolhida"
          ],
          [
            "Pilha · LIFO",
            "Topo",
            "Topo"
          ],
          [
            "Fila · FIFO",
            "Fim",
            "Início"
          ]
        ]
      },
      "clips": [
        {
          "speech": "A lista permite escolher a posição para inserir ou remover. A pilha limita as duas operações ao topo: o último item que entra sai primeiro. A fila insere no fim e remove do início, preservando a ordem de chegada.",
          "durationSeconds": 15,
          "avatarLive": true,
          "audio": "audio/s11-c1.mp3",
          "words": "audio/s11-c1.words.json",
          "card": {
            "titulo": "Regras de acesso",
            "itens": [
              "Lista",
              "Pilha",
              "Fila"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Lista: escolha a posição",
              "nota": "Sem restrição às pontas",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 5.3,
              "pose": "think",
              "text": "Pilha: entra e sai pelo topo",
              "nota": "Último a entrar, primeiro a sair",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 10.7,
              "pose": "point",
              "text": "Fila: entrada e saída distintas",
              "nota": "Fim para entrar, início para sair",
              "item": 2,
              "linhas": [
                3,
                3
              ]
            }
          ]
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s12",
      "fase": "pratica",
      "title": "Confira o contrato do TAD",
      "layout": "quiz",
      "body": "Escolha a afirmação correta",
      "visual": {
        "pergunta": "Se uma lista troca vetor por nós, o que o TAD preserva?",
        "opcoes": [
          {
            "texto": "As operações e os resultados esperados",
            "correta": true
          },
          {
            "texto": "A posição física de cada elemento",
            "correta": false
          },
          {
            "texto": "O acesso direto por índice",
            "correta": false
          }
        ],
        "dica": "Lembre-se: o TAD especifica o comportamento, não a memória.",
        "explicacao": "A implementação pode mudar, mas o contrato do TAD define as operações e seus resultados."
      },
      "clips": [
        {
          "speech": "Imagine que a lista passou de vetor para nós encadeados. Quem usa a operação de busca ainda pode esperar o mesmo tipo de resultado? Pense na diferença entre o contrato e a forma de armazenar.",
          "durationSeconds": 13,
          "avatarLive": true,
          "audio": "audio/s12-c1.mp3",
          "words": "audio/s12-c1.words.json",
          "card": {
            "titulo": "Pense antes de escolher",
            "itens": [
              "Comportamento",
              "Implementação",
              "Resposta"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "O que permanece igual?",
              "nota": "O vetor foi substituído",
              "item": 0
            },
            {
              "t": 4.7,
              "pose": "point",
              "text": "Separe contrato e memória",
              "nota": "O que faz versus como faz",
              "item": 1
            },
            {
              "t": 9.3,
              "pose": "wave",
              "text": "Agora escolha sua resposta",
              "nota": "Use as opções do slide",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 13
    },
    {
      "id": "s13",
      "fase": "pratica",
      "title": "Reconheça as restrições",
      "layout": "quiz",
      "body": "Pilha e fila são casos particulares de lista",
      "visual": {
        "pergunta": "O que diferencia pilha e fila da lista geral?",
        "opcoes": [
          {
            "texto": "As duas precisam ser implementadas com vetores.",
            "correta": false
          },
          {
            "texto": "Elas restringem onde inserir e remover.",
            "correta": true
          },
          {
            "texto": "Elas não mantêm uma ordem entre elementos.",
            "correta": false
          }
        ],
        "dica": "Compare as regras para as posições de entrada e saída.",
        "explicacao": "A pilha usa o topo; a fila separa entrada no fim e saída no início."
      },
      "clips": [
        {
          "speech": "Na lista geral, podemos escolher a posição. Na pilha e na fila, há regras sobre onde cada operação acontece. Qual alternativa explica essa diferença? Selecione sua resposta e confira o comentário.",
          "durationSeconds": 15,
          "avatarLive": true,
          "audio": "audio/s13-c1.mp3",
          "words": "audio/s13-c1.words.json",
          "card": {
            "titulo": "Lista, pilha e fila",
            "itens": [
              "Escolha",
              "Restrições",
              "Verificação"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A lista permite escolher",
              "nota": "Posição de inserir ou remover",
              "item": 0
            },
            {
              "t": 4.3,
              "pose": "think",
              "text": "Pilha e fila têm regras",
              "nota": "Observe as extremidades",
              "item": 1
            },
            {
              "t": 8.7,
              "pose": "wave",
              "text": "Marque a alternativa",
              "nota": "Depois confira a explicação",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s14",
      "fase": "sintese",
      "title": "Três ideias para levar",
      "layout": "recap",
      "body": "Lista — conceito e TAD",
      "visual": {
        "pontos": [
          "A posição dá sentido à sequência.",
          "O TAD define operações e resultados.",
          "Vetor e nós são representações diferentes.",
          "Pilha e fila restringem as posições."
        ]
      },
      "clips": [
        {
          "speech": "Uma lista organiza elementos em sequência. O TAD descreve suas operações sem fixar a representação. Vetores e nós implementam esse contrato de formas diferentes, enquanto pilhas e filas limitam as posições de acesso.",
          "durationSeconds": 15,
          "avatarLive": true,
          "audio": "audio/s14-c1.mp3",
          "words": "audio/s14-c1.words.json",
          "card": {
            "titulo": "Síntese da aula",
            "itens": [
              "Sequência",
              "Contrato",
              "Representações"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A ordem define a sequência",
              "nota": "Cada posição tem significado",
              "item": 0
            },
            {
              "t": 5,
              "pose": "think",
              "text": "O TAD descreve o contrato",
              "nota": "Operações e resultados",
              "item": 1
            },
            {
              "t": 10,
              "pose": "wave",
              "text": "A implementação pode variar",
              "nota": "Vetor, nós, pilha e fila",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 15
    }
  ]
}
```
