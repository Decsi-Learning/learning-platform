```aula-narrada
{
  "tema": "Listas duplamente encadeadas",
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
      "ant": "ante",
      "prox": "próx",
      "struct": "istráct"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "conceito",
      "title": "Uma lista com dois sentidos",
      "layout": "definicao",
      "body": "Lista duplamente encadeada · Nós e navegação",
      "visual": {
        "termo": "Lista duplamente encadeada",
        "definicao": "Sequência dinâmica de nós; cada nó guarda um dado, uma referência ao anterior e outra ao próximo.",
        "exemplo": "Um histórico de páginas pode ser modelado para voltar à página anterior e avançar à seguinte.",
        "contraexemplo": "Não é apenas uma cadeia para a frente: cada ligação tem também uma referência de retorno."
      },
      "clips": [
        {
          "speech": "Uma lista duplamente encadeada é uma sequência de nós em que cada nó conhece o anterior e o próximo. Pense em um histórico simples de páginas: você pode voltar à página anterior ou avançar à seguinte.",
          "durationSeconds": 13,
          "avatarLive": true,
          "card": {
            "titulo": "Dois sentidos",
            "itens": [
              "Nós em sequência",
              "Voltar ao anterior",
              "Avançar ao próximo"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Cada nó tem duas referências",
              "nota": "Anterior e próximo",
              "item": 0
            },
            {
              "t": 5.2,
              "pose": "point",
              "text": "Volte no histórico",
              "nota": "Siga a referência anterior",
              "item": 1
            },
            {
              "t": 10.1,
              "pose": "point",
              "text": "Avance para a próxima página",
              "nota": "Siga a referência seguinte",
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
      "fase": "exemplo",
      "title": "Voltar e avançar entre páginas",
      "layout": "exemplo-resolvido",
      "body": "Modelo de navegação em um histórico",
      "visual": {
        "problema": "Modele as páginas Início, Busca e Artigo como uma lista duplamente encadeada. A página atual é Artigo.",
        "passos": [
          {
            "titulo": "Voltar",
            "detalhe": "Siga ant de Artigo e chegue à página Busca."
          },
          {
            "titulo": "Avançar",
            "detalhe": "Siga prox de Busca e retorne à página Artigo."
          },
          {
            "titulo": "Preservar os dois sentidos",
            "detalhe": "Cada página vizinha mantém referências coerentes entre si."
          }
        ],
        "resultado": "Início <-> Busca <-> Artigo"
      },
      "clips": [
        {
          "speech": "Modele três páginas visitadas: Início, Busca e Artigo. Com Artigo como página atual, voltar segue ant até Busca. Avançar segue prox e retorna a Artigo.",
          "durationSeconds": 13,
          "avatarLive": true,
          "card": {
            "titulo": "Exemplo · Histórico",
            "itens": [
              "Artigo é a página atual",
              "Voltar segue ant",
              "Avançar segue prox"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Três páginas conectadas",
              "nota": "Início, Busca e Artigo",
              "item": 0
            },
            {
              "t": 4.3,
              "pose": "point",
              "text": "Voltar de Artigo a Busca",
              "nota": "Percorra ant",
              "item": 1
            },
            {
              "t": 8.6,
              "pose": "wave",
              "text": "Avançar de Busca a Artigo",
              "nota": "Percorra prox",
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
      "title": "Cada nó liga os dois vizinhos",
      "layout": "diagrama",
      "body": "ant aponta para trás; prox aponta para frente",
      "visual": {
        "figura": "img/lista-duplamente-encadeada.svg",
        "legenda": "Os campos ant e prox conectam os nós nos dois sentidos; NULL marca as extremidades."
      },
      "clips": [
        {
          "speech": "Observe o nó do meio. Seu campo ante aponta para o nó anterior, e próx aponta para o seguinte. Nas pontas, não existe vizinho em uma das direções, então o ponteiro correspondente vale nul.",
          "durationSeconds": 14,
          "avatarLive": true,
          "card": {
            "titulo": "Anatomia e limites",
            "itens": [
              "ant: vizinho anterior",
              "prox: vizinho seguinte",
              "NULL marca cada ponta"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "ant aponta para trás",
              "nota": "Referência ao nó anterior",
              "item": 0
            },
            {
              "t": 5.1,
              "pose": "point",
              "text": "prox aponta para frente",
              "nota": "Referência ao próximo nó",
              "item": 1
            },
            {
              "t": 10.2,
              "pose": "think",
              "text": "As extremidades usam NULL",
              "nota": "Primeiro ant; último prox",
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
      "title": "Os dois elos devem concordar",
      "layout": "conceito",
      "body": "Atualize as referências de ida e volta",
      "visual": {
        "pontos": [
          "No primeiro nó, ant vale NULL.",
          "No último nó, prox vale NULL.",
          "Se A.prox aponta para B, B.ant aponta para A.",
          "Inserção e remoção precisam preservar os dois sentidos."
        ],
        "erroComum": "Atualizar apenas prox deixa as referências ant inconsistentes."
      },
      "clips": [
        {
          "speech": "A lista precisa manter uma regra nos dois sentidos. Se o próximo de A é B, o anterior de B deve ser A. Nas pontas, o elo que não tem vizinho continua como nul.",
          "durationSeconds": 12,
          "avatarLive": true,
          "card": {
            "titulo": "Invariante da lista",
            "itens": [
              "A.prox aponta para B",
              "B.ant aponta para A",
              "Atualize os dois elos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A aponta para B",
              "nota": "Relação pelo campo prox",
              "item": 0
            },
            {
              "t": 4.7,
              "pose": "point",
              "text": "B retorna para A",
              "nota": "Relação pelo campo ant",
              "item": 1
            },
            {
              "t": 9.3,
              "pose": "think",
              "text": "Não deixe um sentido para trás",
              "nota": "As duas referências devem concordar",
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
      "fase": "implementacao",
      "title": "A struct guarda dois ponteiros",
      "layout": "codigo",
      "body": "Um campo para cada direção da lista",
      "visual": {
        "linguagem": "c",
        "trecho": "typedef struct NoDuplo {\n    int info;\n    struct NoDuplo *ant;\n    struct NoDuplo *prox;\n} NoDuplo;",
        "explicacao": "info guarda o dado. ant e prox apontam para nós vizinhos ou valem NULL nas extremidades."
      },
      "clips": [
        {
          "speech": "Em C, a istráct NoDuplo guarda o dado em info e dois ponteiros para outros nós. Ant representa o anterior; próx representa o seguinte. Cada um pode valer nul em uma extremidade.",
          "durationSeconds": 13,
          "avatarLive": true,
          "card": {
            "titulo": "struct NoDuplo",
            "itens": [
              "info guarda o dado",
              "ant aponta para trás",
              "prox aponta para frente"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "info armazena o valor",
              "nota": "Campo de dado do nó",
              "item": 0,
              "linhas": [
                1,
                5
              ]
            },
            {
              "t": 4.7,
              "pose": "point",
              "text": "ant referencia o anterior",
              "nota": "Ponteiro de retorno",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 9.3,
              "pose": "point",
              "text": "prox referencia o próximo",
              "nota": "Ponteiro para seguir adiante",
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
      "durationSeconds": 13
    },
    {
      "id": "s06",
      "fase": "implementacao",
      "title": "Inserir no início atualiza dois nós",
      "layout": "codigo",
      "body": "O novo primeiro nó não tem anterior",
      "visual": {
        "linguagem": "c",
        "trecho": "NoDuplo* inserir_inicio(NoDuplo *head, int valor) {\n    NoDuplo *novo = malloc(sizeof(NoDuplo));\n    if (novo == NULL) return head;\n    novo->info = valor;\n    novo->ant = NULL;\n    novo->prox = head;\n    if (head != NULL) head->ant = novo;\n    return novo;\n}",
        "explicacao": "Após alocar, o novo nó aponta para o antigo início. Se ele existir, seu ant passa a apontar para novo. Retorne novo como head."
      },
      "clips": [
        {
          "speech": "Na inserção inicial, o novo nó não tem anterior. Seu próximo é o antigo head. Se a lista não estava vazia, atualize também o ant do antigo primeiro. A função retorna novo como início.",
          "durationSeconds": 15,
          "avatarLive": true,
          "card": {
            "titulo": "Inserção no início",
            "itens": [
              "Alocar e conferir",
              "Ligar novo ao head",
              "Atualizar o antigo head"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Confira malloc",
              "nota": "Em falha, preserve a lista",
              "item": 0,
              "linhas": [
                2,
                3
              ]
            },
            {
              "t": 5.3,
              "pose": "point",
              "text": "novo aponta para o antigo head",
              "nota": "novo ant vale NULL",
              "item": 1,
              "linhas": [
                5,
                6
              ]
            },
            {
              "t": 10.7,
              "pose": "think",
              "text": "Ligue o antigo primeiro de volta",
              "nota": "head seta ant recebe novo",
              "item": 2,
              "linhas": [
                7,
                8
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
      "fase": "implementacao",
      "title": "Inserir no meio preserva os vizinhos",
      "layout": "codigo",
      "body": "Trate o sucessor apenas quando ele existir",
      "visual": {
        "linguagem": "c",
        "trecho": "void inserir_apos(NoDuplo *ant, NoDuplo *novo) {\n    novo->ant = ant;\n    novo->prox = ant->prox;\n    if (ant->prox != NULL)\n        ant->prox->ant = novo;\n    ant->prox = novo;\n}",
        "explicacao": "Pré-condição: ant e novo são válidos. O teste evita acessar ant->prox->ant quando ant era o último nó."
      },
      "clips": [
        {
          "speech": "Para inserir depois de ant, ligue novo ao anterior e ao antigo sucessor. Se esse sucessor existir, faça seu ant apontar para novo. Por fim, ant aponta para novo. O teste protege a inserção no fim.",
          "durationSeconds": 16,
          "avatarLive": true,
          "card": {
            "titulo": "Quatro ligações",
            "itens": [
              "Ligue novo ao anterior",
              "Preserve o sucessor",
              "Atualize o sucessor se existir"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "novo ant recebe ant",
              "nota": "Primeira ligação",
              "item": 0,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 4.9,
              "pose": "point",
              "text": "novo prox guarda o sucessor",
              "nota": "Antes de alterar ant prox",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 9.8,
              "pose": "think",
              "text": "Só atualize o sucessor existente",
              "nota": "Evite desreferenciar NULL",
              "item": 2,
              "linhas": [
                4,
                6
              ]
            }
          ],
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json"
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s08",
      "fase": "implementacao",
      "title": "Remover costura os vizinhos",
      "layout": "codigo",
      "body": "Atualize head e trate cada extremidade",
      "visual": {
        "linguagem": "c",
        "trecho": "void remover_no(NoDuplo **head, NoDuplo *atual) {\n    if (atual == NULL) return;\n    if (atual->ant != NULL)\n        atual->ant->prox = atual->prox;\n    else *head = atual->prox;\n    if (atual->prox != NULL)\n        atual->prox->ant = atual->ant;\n    free(atual);\n}",
        "explicacao": "Com atual localizado, reconecte cada vizinho existente. Se não há anterior, atualize head; então libere atual."
      },
      "clips": [
        {
          "speech": "A remoção recebe head por referência e o nó atual. Se há anterior, ele passa a apontar para o próximo; caso contrário, head avança. Se há próximo, seu ant também é corrigido. Depois, libere atual.",
          "durationSeconds": 17,
          "avatarLive": true,
          "card": {
            "titulo": "Remoção segura",
            "itens": [
              "Anterior contorna atual",
              "Atualize head se preciso",
              "Corrija e libere"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Conecte o anterior ao próximo",
              "nota": "Apenas se anterior existir",
              "item": 0,
              "linhas": [
                3,
                4
              ]
            },
            {
              "t": 5.6,
              "pose": "think",
              "text": "Sem anterior, avance head",
              "nota": "Remoção do primeiro nó",
              "item": 1,
              "linhas": [
                5,
                6
              ]
            },
            {
              "t": 11.2,
              "pose": "point",
              "text": "Corrija o próximo e libere",
              "nota": "Não acesse um vizinho NULL",
              "item": 2,
              "linhas": [
                7,
                8
              ]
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
      "fase": "analise",
      "title": "Dois sentidos custam memória",
      "layout": "comparativo",
      "body": "A remoção é constante quando o nó já foi localizado",
      "visual": {
        "colunas": [
          "Aspecto",
          "Lista simples",
          "Lista dupla"
        ],
        "linhas": [
          [
            "Inserir no início",
            "O(1)",
            "O(1)"
          ],
          [
            "Remover nó conhecido",
            "O(n) para achar anterior",
            "O(1)"
          ],
          [
            "Percorrer para trás",
            "Não é possível",
            "O(n)"
          ],
          [
            "Referências por nó",
            "Uma",
            "Duas"
          ]
        ]
      },
      "clips": [
        {
          "speech": "A lista dupla facilita voltar e remover um nó já localizado em ordem de um. Encontrar um valor ainda pode exigir percurso linear. A vantagem tem um custo: cada nó guarda uma referência extra.",
          "durationSeconds": 14,
          "avatarLive": true,
          "card": {
            "titulo": "Custo e benefício",
            "itens": [
              "Navegação nos dois sentidos",
              "Remoção de nó conhecido",
              "Uma referência extra"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Voltar fica possível",
              "nota": "Percorra usando ant",
              "item": 0,
              "linhas": [
                4,
                4
              ]
            },
            {
              "t": 5.3,
              "pose": "point",
              "text": "Remova em O de um se localizado",
              "nota": "ant já identifica o vizinho",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 10.7,
              "pose": "think",
              "text": "Cada nó ocupa mais memória",
              "nota": "São dois ponteiros de ligação",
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
      "durationSeconds": 14
    },
    {
      "id": "s10",
      "fase": "pratica",
      "title": "Confira a ordem da inserção",
      "layout": "quiz",
      "body": "Preserve o antigo sucessor",
      "visual": {
        "pergunta": "Ao inserir novo depois de ant, por que ligamos novo->prox antes de alterar ant->prox?",
        "opcoes": [
          {
            "texto": "Para guardar o antigo sucessor antes de substituir a ligação de ant.",
            "correta": true
          },
          {
            "texto": "Para tornar novo o primeiro nó e atualizar head automaticamente.",
            "correta": false
          },
          {
            "texto": "Porque o campo ant só pode ser escrito depois de chamar free.",
            "correta": false
          }
        ],
        "dica": "Pense em qual endereço ant->prox guarda antes da inserção.",
        "explicacao": "Atribuir novo->prox primeiro preserva o antigo sucessor; depois os outros elos podem ser atualizados sem perder o restante da lista."
      },
      "clips": [
        {
          "speech": "Pense no endereço guardado em ant próx antes da inserção. Qual atribuição preserva esse sucessor dentro do novo nó antes que ant passe a apontar para novo?",
          "durationSeconds": 11,
          "avatarLive": true,
          "card": {
            "titulo": "Pense nos endereços",
            "itens": [
              "Ant aponta ao sucessor",
              "Guarde o endereço",
              "Escolha a ordem"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Qual endereço será sobrescrito?",
              "nota": "Observe ant prox",
              "item": 0
            },
            {
              "t": 4.3,
              "pose": "point",
              "text": "Guarde o sucessor em novo",
              "nota": "Faça isso antes da troca",
              "item": 1
            },
            {
              "t": 8.7,
              "pose": "wave",
              "text": "Escolha a resposta",
              "nota": "Depois confira a explicação",
              "item": 2
            }
          ],
          "audio": "audio/s10-c1.mp3",
          "words": "audio/s10-c1.words.json"
        }
      ],
      "durationSeconds": 11
    },
    {
      "id": "s11",
      "fase": "sintese",
      "title": "Mantenha os dois elos coerentes",
      "layout": "recap",
      "body": "Lista duplamente encadeada · Síntese",
      "visual": {
        "pontos": [
          "Cada nó guarda info, ant e prox.",
          "As ligações permitem avançar e voltar.",
          "Inserção e remoção atualizam os dois sentidos.",
          "A navegação reversa troca memória extra por flexibilidade."
        ]
      },
      "clips": [
        {
          "speech": "Para concluir, cada nó guarda o dado, o anterior e o próximo. Isso permite avançar e voltar. Em cada alteração, preserve os dois elos e trate as pontas com cuidado.",
          "durationSeconds": 12,
          "avatarLive": true,
          "card": {
            "titulo": "O essencial",
            "itens": [
              "Três campos no nó",
              "Navegação em dois sentidos",
              "Integridade dos ponteiros"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "info, ant e prox",
              "nota": "Anatomia do nó duplo",
              "item": 0
            },
            {
              "t": 4.7,
              "pose": "point",
              "text": "Avance ou volte pela lista",
              "nota": "Siga o ponteiro correspondente",
              "item": 1
            },
            {
              "t": 9.3,
              "pose": "wave",
              "text": "Atualize os dois sentidos",
              "nota": "Não esqueça as extremidades",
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
