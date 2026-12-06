```aula-narrada
{
  "tema": "Árvore B",
  "config": {
    "personagem": "Professor AEDS 2",
    "arquitetura": "avatarLive",
    "maxSlides": 22,
    "maxClipSeconds": 21,
    "charsPorSegundo": 14.5,
    "glossarioPronuncia": {
      "AEDS 2": "AEDS dois",
      "O(log n)": "ó de ene log de ene",
      "O(n)": "ó de ene",
      "NIL": "nil"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "Índices aceleram buscas em disco",
      "layout": "gancho",
      "body": "Módulo 1 · Contextualização e motivação",
      "visual": {
        "cenario": "Índices em disco precisam localizar registros sem percorrer um arquivo inteiro.",
        "objetivos": [
          "Entender nós com várias chaves",
          "Buscar, inserir e remover",
          "Preservar ocupação e balanceamento"
        ]
      },
      "clips": [
        {
          "speech": "Quando os dados crescem, percorrer um arquivo inteiro custa caro. A Árvore B organiza várias chaves por nó para reduzir níveis e acessos ao armazenamento.",
          "durationSeconds": 10,
          "avatarLive": true,
          "card": {
            "titulo": "Motivação",
            "itens": [
              "Grandes arquivos",
              "Menos níveis",
              "Índices em disco"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "O arquivo pode ser enorme",
              "nota": "Percorrer tudo é custoso",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Um nó guarda várias chaves",
              "nota": "A árvore fica mais baixa",
              "item": 1
            },
            {
              "t": 8,
              "pose": "think",
              "text": "Menos níveis, menos acessos",
              "nota": "Motivação para a Árvore B",
              "item": 2
            }
          ],
          "audio": "audio/s01-c1.mp3",
          "words": "audio/s01-c1.words.json"
        }
      ],
      "durationSeconds": 10
    },
    {
      "id": "s02",
      "fase": "previo",
      "title": "Objetivos da aula sobre Árvore B",
      "layout": "abertura",
      "body": "Módulo 1 · Relação com memória secundária",
      "conexao": {
        "texto": "AEDS 2 estuda estruturas que organizam grandes arquivos e índices em disco."
      },
      "visual": {
        "topicos": [
          "Interpretar ordem e ocupação",
          "Seguir buscas por intervalos",
          "Entender split, redistribuição e merge",
          "Relacionar altura e acessos"
        ]
      },
      "clips": [
        {
          "speech": "Vamos conectar as estruturas de busca ao armazenamento em disco. Ao final, você saberá seguir uma busca e explicar como divisões e fusões preservam a Árvore B.",
          "durationSeconds": 11,
          "avatarLive": true,
          "card": {
            "titulo": "Objetivos",
            "itens": [
              "Propriedades",
              "Operações",
              "Acessos a disco"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Leia a ocupação dos nós",
              "nota": "Ordem define capacidade",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Siga o intervalo da chave",
              "nota": "Busca escolhe um filho",
              "item": 1
            },
            {
              "t": 8,
              "pose": "wave",
              "text": "Preserve o balanceamento",
              "nota": "Split, redistribuição e merge",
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
      "fase": "conceito",
      "title": "Um nó reúne chaves ordenadas",
      "layout": "definicao",
      "body": "Módulo 2 · Definição e terminologia",
      "visual": {
        "termo": "Árvore B de ordem m",
        "definicao": "Árvore de busca balanceada em que cada nó pode armazenar várias chaves ordenadas e possuir vários filhos.",
        "exemplo": "Na ordem quatro, um nó comporta até três chaves e quatro filhos.",
        "contraexemplo": "Não é uma árvore binária: um nó pode ter mais de dois filhos."
      },
      "clips": [
        {
          "speech": "A Árvore B generaliza a busca em árvore. Cada nó mantém várias chaves em ordem e usa seus intervalos para direcionar a busca a um entre vários filhos.",
          "durationSeconds": 10,
          "avatarLive": true,
          "card": {
            "titulo": "Definição",
            "itens": [
              "Várias chaves",
              "Vários filhos",
              "Busca balanceada"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "As chaves ficam ordenadas",
              "nota": "Compare dentro do nó",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Um nó pode ter vários filhos",
              "nota": "Não é binária",
              "item": 1
            },
            {
              "t": 8,
              "pose": "think",
              "text": "Os intervalos escolhem o caminho",
              "nota": "A busca desce por níveis",
              "item": 2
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
      "fase": "conceito",
      "title": "A ordem define limites por nó",
      "layout": "comparativo",
      "body": "Módulo 2 · Propriedades para ordem m",
      "visual": {
        "colunas": [
          "Regra",
          "Limite"
        ],
        "linhas": [
          [
            "Máximo de filhos",
            "m"
          ],
          [
            "Máximo de chaves",
            "m − 1"
          ],
          [
            "Mínimo de chaves não raiz",
            "⌈m/2⌉ − 1"
          ],
          [
            "Filhos de nó interno com k chaves",
            "k + 1"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Na ordem eme, cada nó aceita no máximo eme menos um chaves. Um nó interno com cá chaves tem cá mais um filhos; os nós não raiz também respeitam um mínimo.",
          "durationSeconds": 11,
          "avatarLive": true,
          "card": {
            "titulo": "Limites da ordem m",
            "itens": [
              "Até m filhos",
              "Até m−1 chaves",
              "Mínimo nos não raiz"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Ordem m limita filhos",
              "nota": "No máximo m",
              "item": 0,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Chaves máximas: m menos um",
              "nota": "Uma chave separa intervalos",
              "item": 1,
              "linhas": [
                2,
                3
              ]
            },
            {
              "t": 9,
              "pose": "think",
              "text": "k chaves separam k mais um filhos",
              "nota": "Confira a ocupação mínima",
              "item": 2,
              "linhas": [
                3,
                4
              ]
            }
          ],
          "audio": "audio/s04-c1.mp3",
          "words": "audio/s04-c1.words.json"
        }
      ],
      "durationSeconds": 11
    },
    {
      "id": "s05",
      "fase": "conceito",
      "title": "Folhas no mesmo nível mantêm equilíbrio",
      "layout": "conceito",
      "body": "Módulo 2 · Raiz, folhas e armazenamento",
      "visual": {
        "pontos": [
          "Todas as folhas ficam no mesmo nível",
          "A raiz tem regras especiais de ocupação",
          "Registros podem estar em nós internos ou folhas"
        ]
      },
      "erroComum": "Tratar a raiz como se tivesse exatamente o mínimo de chaves dos outros nós.",
      "clips": [
        {
          "speech": "O balanceamento é estrutural: todas as folhas ficam no mesmo nível. A raiz tem exceções de ocupação, e registros podem aparecer tanto em nós internos quanto em folhas.",
          "durationSeconds": 12,
          "avatarLive": true,
          "card": {
            "titulo": "Balanceamento",
            "itens": [
              "Folhas alinhadas",
              "Raiz especial",
              "Registros em vários níveis"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Todas as folhas se alinham",
              "nota": "Nenhum ramo termina antes",
              "item": 0
            },
            {
              "t": 4,
              "pose": "think",
              "text": "A raiz tem exceções",
              "nota": "Não aplique a regra mínima cegamente",
              "item": 1
            },
            {
              "t": 8,
              "pose": "point",
              "text": "Dados podem estar no interior",
              "nota": "Busca pode terminar antes da folha",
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
      "title": "Ordem quatro admite quatro filhos",
      "layout": "comparativo",
      "body": "Módulo 3 · Arquitetura de um nó",
      "visual": {
        "colunas": [
          "Chaves do nó",
          "Intervalo do filho"
        ],
        "linhas": [
          [
            "[20 | 40]",
            "x < 20"
          ],
          [
            "[20 | 40]",
            "20 < x < 40"
          ],
          [
            "[20 | 40]",
            "x > 40"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Veja um nó com as chaves vinte e quarenta. Ele separa os valores em intervalos; cada intervalo corresponde a um filho diferente.",
          "durationSeconds": 9,
          "avatarLive": true,
          "card": {
            "titulo": "Intervalos e filhos",
            "itens": [
              "Abaixo de 20",
              "Entre 20 e 40",
              "Acima de 40"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Chaves ordenadas no nó",
              "nota": "Vinte e quarenta",
              "item": 0
            },
            {
              "t": 3,
              "pose": "point",
              "text": "O intervalo escolhe o filho",
              "nota": "Compare a chave procurada",
              "item": 1
            },
            {
              "t": 7,
              "pose": "wave",
              "text": "Quatro filhos no máximo",
              "nota": "Ordem quatro",
              "item": 2
            }
          ],
          "audio": "audio/s06-c1.mp3",
          "words": "audio/s06-c1.words.json"
        }
      ],
      "durationSeconds": 9
    },
    {
      "id": "s07",
      "fase": "conceito",
      "title": "Busca compara chaves dentro do nó",
      "layout": "exemplo-resolvido",
      "body": "Módulo 3 · Representação lógica da busca",
      "visual": {
        "problema": "Na árvore com raiz [20 | 40], encontre 30 no filho [25 | 30].",
        "passos": [
          {
            "titulo": "Compare com 20 e 40",
            "detalhe": "30 está entre as duas chaves."
          },
          {
            "titulo": "Escolha o filho central",
            "detalhe": "Siga para o intervalo entre 20 e 40."
          },
          {
            "titulo": "Compare na página",
            "detalhe": "A chave 30 está no nó [25 | 30]."
          }
        ],
        "resultado": "A busca termina no próprio nó, que pode ser interno ou folha."
      },
      "clips": [
        {
          "speech": "Para buscar trinta, compare com vinte e quarenta na raiz. Como está entre elas, siga o filho central e encontre trinta no nó seguinte.",
          "durationSeconds": 9,
          "avatarLive": true,
          "card": {
            "titulo": "Busca por 30",
            "itens": [
              "Compare",
              "Siga o intervalo",
              "Confirme no nó"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Compare com 20 e 40",
              "nota": "Trinta está no meio",
              "item": 0
            },
            {
              "t": 3,
              "pose": "point",
              "text": "Desça pelo filho central",
              "nota": "Siga o intervalo correto",
              "item": 1
            },
            {
              "t": 7,
              "pose": "wave",
              "text": "Encontre 30 no próximo nó",
              "nota": "Pode parar em nó interno",
              "item": 2
            }
          ],
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json"
        }
      ],
      "durationSeconds": 9
    },
    {
      "id": "s08",
      "fase": "conceito",
      "title": "Nós largos reduzem níveis de acesso",
      "layout": "comparativo",
      "body": "Módulo 3 · Visão lógica e armazenamento",
      "visual": {
        "colunas": [
          "Visão",
          "Organização"
        ],
        "linhas": [
          [
            "Lógica",
            "Chaves separadas por intervalos"
          ],
          [
            "Nó",
            "Várias chaves e vários filhos"
          ],
          [
            "Conjunto",
            "Todas as folhas no mesmo nível"
          ],
          [
            "Armazenamento",
            "Menos níveis podem reduzir acessos"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Em vez de visitar muitos nós estreitos, a Árvore B reúne chaves em cada nó. Isso reduz a altura e pode diminuir a quantidade de acessos ao disco.",
          "durationSeconds": 10,
          "avatarLive": true,
          "card": {
            "titulo": "Estrutura e acesso",
            "itens": [
              "Chaves por nó",
              "Altura menor",
              "Menos acessos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Várias chaves por nó",
              "nota": "Cada uma delimita um intervalo",
              "item": 0
            },
            {
              "t": 4,
              "pose": "think",
              "text": "Mais filhos por nível",
              "nota": "A altura tende a cair",
              "item": 1
            },
            {
              "t": 8,
              "pose": "wave",
              "text": "Menos níveis visitados",
              "nota": "Menos acessos ao armazenamento",
              "item": 2
            }
          ],
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json"
        }
      ],
      "durationSeconds": 10
    },
    {
      "id": "s09",
      "fase": "conceito",
      "title": "A busca desce pelo intervalo correto",
      "layout": "processo",
      "body": "Módulo 4 · Funcionamento da busca",
      "visual": {
        "etapas": [
          {
            "titulo": "Leia o nó atual",
            "detalhe": "Compare a chave com as chaves ordenadas."
          },
          {
            "titulo": "Pare se encontrar",
            "detalhe": "A busca pode terminar em um nó interno."
          },
          {
            "titulo": "Escolha um filho",
            "detalhe": "Se não encontrou, desça pelo intervalo correspondente."
          },
          {
            "titulo": "Termine na folha",
            "detalhe": "Uma folha sem a chave confirma ausência."
          }
        ]
      },
      "clips": [
        {
          "speech": "Em cada nó, procure uma correspondência entre as chaves. Se não existir, o intervalo determina o filho. Repita até encontrar o valor ou chegar a uma folha.",
          "durationSeconds": 12,
          "avatarLive": true,
          "card": {
            "titulo": "Passos da busca",
            "itens": [
              "Compare",
              "Encontre ou desça",
              "Pare na folha"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Compare dentro do nó",
              "nota": "As chaves estão ordenadas",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Escolha o intervalo",
              "nota": "Cada intervalo aponta a um filho",
              "item": 1
            },
            {
              "t": 8,
              "pose": "think",
              "text": "Folha sem chave encerra",
              "nota": "A busca não encontrou o valor",
              "item": 2
            }
          ],
          "audio": "audio/s09-c1.mp3",
          "words": "audio/s09-c1.words.json"
        }
      ],
      "durationSeconds": 12
    },
    {
      "id": "s10",
      "fase": "conceito",
      "title": "Split promove a chave mediana",
      "layout": "processo",
      "body": "Módulo 4 · Inserção e divisão",
      "visual": {
        "etapas": [
          {
            "titulo": "Encontre a folha",
            "detalhe": "Siga os intervalos como em uma busca."
          },
          {
            "titulo": "Insira em ordem",
            "detalhe": "Coloque a nova chave na posição correta."
          },
          {
            "titulo": "Divida se houver overflow",
            "detalhe": "Promova a mediana ao pai e distribua as demais chaves."
          },
          {
            "titulo": "Propague se necessário",
            "detalhe": "Divida o pai; uma divisão da raiz cria nova raiz."
          }
        ]
      },
      "clips": [
        {
          "speech": "A inserção chega primeiro à folha correta. Se ela exceder a capacidade, divida as chaves, promova a mediana ao pai e continue se o pai também transbordar.",
          "durationSeconds": 10,
          "avatarLive": true,
          "card": {
            "titulo": "Inserção e split",
            "itens": [
              "Insira na folha",
              "Promova a mediana",
              "Propague ao pai"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Encontre a folha correta",
              "nota": "Use a busca por intervalos",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Overflow exige divisão",
              "nota": "A mediana sobe ao pai",
              "item": 1
            },
            {
              "t": 8,
              "pose": "think",
              "text": "A divisão pode subir",
              "nota": "A raiz pode gerar nova raiz",
              "item": 2
            }
          ],
          "audio": "audio/s10-c1.mp3",
          "words": "audio/s10-c1.words.json"
        }
      ],
      "durationSeconds": 10
    },
    {
      "id": "s11",
      "fase": "conceito",
      "title": "Remover pode redistribuir ou fundir",
      "layout": "processo",
      "body": "Módulo 4 · Remoção e reorganização",
      "visual": {
        "etapas": [
          {
            "titulo": "Localize a chave",
            "detalhe": "Busque o valor na árvore."
          },
          {
            "titulo": "Retire ou substitua",
            "detalhe": "Em nó interno, use predecessor ou sucessor em ordem."
          },
          {
            "titulo": "Corrija underflow",
            "detalhe": "Empreste do irmão quando ele exceder o mínimo."
          },
          {
            "titulo": "Faça merge se necessário",
            "detalhe": "Una nós e separador; reduza a raiz se ela ficar vazia."
          }
        ]
      },
      "clips": [
        {
          "speech": "Ao remover, preserve a ocupação mínima. Se um irmão puder emprestar, redistribua por meio do pai; caso contrário, funda os nós e reorganize os níveis acima.",
          "durationSeconds": 12,
          "avatarLive": true,
          "card": {
            "titulo": "Reparar underflow",
            "itens": [
              "Localize e remova",
              "Redistribua",
              "Funda se preciso"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Remova a chave localizada",
              "nota": "Nó interno usa antecessor ou sucessor",
              "item": 0
            },
            {
              "t": 4,
              "pose": "think",
              "text": "Irmão com sobra pode emprestar",
              "nota": "Atualize o separador do pai",
              "item": 1
            },
            {
              "t": 8,
              "pose": "point",
              "text": "Sem sobra, faça merge",
              "nota": "A raiz pode encolher",
              "item": 2
            }
          ],
          "audio": "audio/s11-c1.mp3",
          "words": "audio/s11-c1.words.json"
        }
      ],
      "durationSeconds": 12
    },
    {
      "id": "s12",
      "fase": "exemplo",
      "title": "Uma página representa várias chaves",
      "layout": "codigo",
      "body": "Módulo 5 · Representação didática em C",
      "visual": {
        "linguagem": "c",
        "trecho": "#define ORDEM 4\n\ntypedef struct NoB {\n    int n, folha;\n    int chave[ORDEM];\n    struct NoB *filho[ORDEM + 1];\n} NoB;"
      },
      "clips": [
        {
          "speech": "Esta estrutura mostra uma página de ordem quatro. Ela guarda a quantidade de chaves, se é folha, as chaves e até cinco ponteiros temporários para filhos durante um overflow.",
          "durationSeconds": 11,
          "avatarLive": true,
          "card": {
            "titulo": "Página B em C",
            "itens": [
              "Chaves",
              "Estado de folha",
              "Ponteiros para filhos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Da página para a struct",
              "nota": "Ordem quatro no exemplo",
              "item": 0,
              "linhas": [
                1,
                8
              ]
            },
            {
              "t": 5,
              "pose": "point",
              "text": "n conta chaves ativas",
              "nota": "folha distingue nó terminal",
              "item": 1,
              "linhas": [
                4,
                5
              ]
            },
            {
              "t": 10,
              "pose": "think",
              "text": "Reserve espaço para overflow",
              "nota": "Depois divida e promova",
              "item": 2,
              "linhas": [
                6,
                7
              ]
            }
          ],
          "audio": "audio/s12-c1.mp3",
          "words": "audio/s12-c1.words.json"
        }
      ],
      "durationSeconds": 11
    },
    {
      "id": "s13",
      "fase": "exemplo",
      "title": "A comparação escolhe o filho",
      "layout": "codigo",
      "body": "Módulo 5 · Localize o primeiro intervalo possível",
      "visual": {
        "linguagem": "c",
        "trecho": "int i = 0;\nwhile (i < n && chave > chaves[i]) {\n    i++;\n}\nif (i < n && chave == chaves[i]) {\n    /* encontrada neste nó */\n}\n/* caso contrário, siga filho[i] */"
      },
      "clips": [
        {
          "speech": "O índice i avança enquanto a chave procurada for maior. Se houver igualdade, o valor está neste nó; caso contrário, i indica qual filho seguir.",
          "durationSeconds": 10,
          "avatarLive": true,
          "card": {
            "titulo": "Escolha do intervalo",
            "itens": [
              "Compare em ordem",
              "Pare na igualdade",
              "Desça pelo filho i"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Avance pelo vetor de chaves",
              "nota": "Enquanto a busca passa delas",
              "item": 0,
              "linhas": [
                1,
                3
              ]
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Igualdade encerra a busca",
              "nota": "A chave pode estar no nó",
              "item": 1,
              "linhas": [
                4,
                6
              ]
            },
            {
              "t": 8,
              "pose": "think",
              "text": "Sem igualdade, siga filho i",
              "nota": "i identifica o intervalo",
              "item": 2,
              "linhas": [
                7,
                7
              ]
            }
          ],
          "audio": "audio/s13-c1.mp3",
          "words": "audio/s13-c1.words.json"
        }
      ],
      "durationSeconds": 10
    },
    {
      "id": "s14",
      "fase": "exemplo",
      "title": "Overflow exige escrita controlada",
      "layout": "conceito",
      "body": "Módulo 5 · Integridade da implementação",
      "visual": {
        "pontos": [
          "Valide a capacidade antes de gravar uma chave",
          "Atualize chaves e filhos juntos ao dividir",
          "Preserve os intervalos ao promover a mediana",
          "Confira alocações e ponteiros antes de usá-los"
        ]
      },
      "erroComum": "Mover chaves sem mover os filhos correspondentes pode corromper os intervalos da árvore.",
      "clips": [
        {
          "speech": "Em C, um split move chaves e filhos. Valide o espaço auxiliar e atualize cada ligação junto com seu intervalo para não perder registros nem corromper a busca.",
          "durationSeconds": 11,
          "avatarLive": true,
          "card": {
            "titulo": "Integridade em C",
            "itens": [
              "Valide capacidade",
              "Mova filhos com chaves",
              "Confira ponteiros"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Confira espaço antes de gravar",
              "nota": "Overflow exige tratamento",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Chaves e filhos andam juntos",
              "nota": "Preserve cada intervalo",
              "item": 1
            },
            {
              "t": 8,
              "pose": "think",
              "text": "Verifique ponteiros alocados",
              "nota": "Evite acesso inválido",
              "item": 2
            }
          ],
          "audio": "audio/s14-c1.mp3",
          "words": "audio/s14-c1.words.json"
        }
      ],
      "durationSeconds": 11
    },
    {
      "id": "s15",
      "fase": "exemplo",
      "title": "Siga o intervalo para encontrar 30",
      "layout": "exemplo-resolvido",
      "body": "Módulo 6 · Exemplo introdutório de busca",
      "visual": {
        "problema": "Busque 30 na árvore com raiz [20 | 40] e filho central [25 | 30].",
        "passos": [
          {
            "titulo": "Leia a raiz",
            "detalhe": "20 < 30 < 40."
          },
          {
            "titulo": "Siga ao meio",
            "detalhe": "Escolha o filho entre as separadoras."
          },
          {
            "titulo": "Confirme a chave",
            "detalhe": "30 está no nó [25 | 30]."
          }
        ],
        "resultado": "A chave foi encontrada em duas páginas visitadas."
      },
      "clips": [
        {
          "speech": "A raiz separa valores menores que vinte, entre vinte e quarenta, e maiores que quarenta. Trinta segue pelo meio e é encontrado na página seguinte.",
          "durationSeconds": 10,
          "avatarLive": true,
          "card": {
            "titulo": "Busca guiada",
            "itens": [
              "Raiz [20 | 40]",
              "Filho central",
              "Chave 30"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Trinta está entre 20 e 40",
              "nota": "Escolha o intervalo do meio",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Desça para o filho central",
              "nota": "Evite os outros ramos",
              "item": 1
            },
            {
              "t": 8,
              "pose": "wave",
              "text": "Encontre 30 na página",
              "nota": "A busca pode parar aqui",
              "item": 2
            }
          ],
          "audio": "audio/s15-c1.mp3",
          "words": "audio/s15-c1.words.json"
        }
      ],
      "durationSeconds": 10
    },
    {
      "id": "s16",
      "fase": "exemplo",
      "title": "A mediana sobe durante o split",
      "layout": "exemplo-resolvido",
      "body": "Módulo 6 · Ordem quatro, inserção de 40",
      "visual": {
        "problema": "Insira 40 no nó [10 | 20 | 30], que já está cheio.",
        "passos": [
          {
            "titulo": "Forme o overflow",
            "detalhe": "[10 | 20 | 30 | 40]."
          },
          {
            "titulo": "Promova 20",
            "detalhe": "A chave mediana passa ao pai, que vira raiz."
          },
          {
            "titulo": "Distribua o restante",
            "detalhe": "Filho esquerdo [10]; filho direito [30 | 40]."
          }
        ],
        "resultado": "A nova raiz [20] mantém as chaves ordenadas e as folhas no mesmo nível."
      },
      "clips": [
        {
          "speech": "Com ordem quatro, três chaves já ocupam a capacidade estável. Ao inserir quarenta, promovemos vinte e distribuímos dez e trinta, quarenta entre os novos nós.",
          "durationSeconds": 11,
          "avatarLive": true,
          "card": {
            "titulo": "Exemplo de split",
            "itens": [
              "Overflow",
              "Promova 20",
              "Divida as chaves"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Quatro chaves causam overflow",
              "nota": "Ordem quatro permite três",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Promova a mediana 20",
              "nota": "O pai recebe a separadora",
              "item": 1
            },
            {
              "t": 8,
              "pose": "wave",
              "text": "Distribua os outros valores",
              "nota": "Esquerda [10], direita [30 | 40]",
              "item": 2
            }
          ],
          "audio": "audio/s16-c1.mp3",
          "words": "audio/s16-c1.words.json"
        }
      ],
      "durationSeconds": 11
    },
    {
      "id": "s17",
      "fase": "exemplo",
      "title": "Merge pode reduzir a altura",
      "layout": "exemplo-resolvido",
      "body": "Módulo 6 · Remova 10 de uma árvore de ordem quatro",
      "visual": {
        "problema": "A raiz [20] separa folhas [10] e [30]. Remova 10.",
        "passos": [
          {
            "titulo": "A folha fica abaixo do mínimo",
            "detalhe": "Não há outra chave para emprestar."
          },
          {
            "titulo": "Una com o irmão",
            "detalhe": "Combine a chave separadora 20 e a folha [30]."
          },
          {
            "titulo": "Rebaixe a raiz",
            "detalhe": "A página resultante [20 | 30] vira a nova raiz."
          }
        ],
        "resultado": "A árvore continua balanceada, agora com um nível a menos."
      },
      "clips": [
        {
          "speech": "Depois de remover dez, a folha fica vazia e não pode emprestar. Una-a com o irmão e a separadora vinte; a raiz antiga desaparece.",
          "durationSeconds": 10,
          "avatarLive": true,
          "card": {
            "titulo": "Exemplo de merge",
            "itens": [
              "Underflow",
              "Una com separador",
              "Raiz diminui"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "A folha ficou vazia",
              "nota": "Abaixo da ocupação mínima",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Una usando a chave 20",
              "nota": "Inclua o irmão [30]",
              "item": 1
            },
            {
              "t": 8,
              "pose": "wave",
              "text": "A nova raiz é [20 | 30]",
              "nota": "A altura caiu um nível",
              "item": 2
            }
          ],
          "audio": "audio/s17-c1.mp3",
          "words": "audio/s17-c1.words.json"
        }
      ],
      "durationSeconds": 10
    },
    {
      "id": "s18",
      "fase": "pratica",
      "title": "Qual é o máximo em ordem quatro?",
      "layout": "quiz",
      "body": "Módulo 6 · Verifique a capacidade de um nó",
      "visual": {
        "pergunta": "Quantas chaves um nó de ordem quatro pode armazenar no máximo?",
        "opcoes": [
          {
            "texto": "Duas chaves.",
            "correta": false,
            "feedback": "A ordem limita filhos, não é o máximo de chaves."
          },
          {
            "texto": "Três chaves.",
            "correta": true,
            "feedback": "Correto: uma ordem m permite até m menos um chaves."
          },
          {
            "texto": "Quatro chaves em estado estável.",
            "correta": false,
            "feedback": "Quatro filhos correspondem a no máximo três chaves."
          }
        ],
        "dica": "Relacione o máximo de filhos com o máximo de chaves.",
        "explicacao": "Uma ordem quatro admite quatro filhos e, portanto, até três chaves por nó."
      },
      "clips": [
        {
          "speech": "Pausa para responder: em uma Árvore B de ordem quatro, quantas chaves cabem em um nó antes de ocorrer overflow?",
          "durationSeconds": 7,
          "pausa": true,
          "avatarLive": true,
          "focus": {
            "mostrar": "pergunta e opções"
          },
          "card": {
            "titulo": "Desafio · Capacidade",
            "itens": [
              "Ordem quatro",
              "Conte os filhos",
              "Escolha o máximo"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A ordem é quatro",
              "nota": "Ela limita os filhos",
              "item": 0
            },
            {
              "t": 3,
              "pose": "think",
              "text": "Quantas chaves separam quatro filhos?",
              "nota": "Use m menos um",
              "item": 1
            },
            {
              "t": 7,
              "pose": "think",
              "text": "Escolha sua resposta",
              "nota": "Pausa para responder",
              "item": 2
            }
          ],
          "audio": "audio/s18-c1.mp3",
          "words": "audio/s18-c1.words.json"
        },
        {
          "speech": "A resposta é três chaves. Em uma ordem eme, cada nó tem no máximo eme menos um chaves e pode direcionar para até eme filhos.",
          "durationSeconds": 9,
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "Correção comentada",
            "itens": [
              "m filhos",
              "m−1 chaves",
              "Overflow acima do limite"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "São três chaves",
              "nota": "Quatro menos um",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Quatro filhos, três separadores",
              "nota": "A regra vale para cada nó",
              "item": 1
            },
            {
              "t": 8,
              "pose": "think",
              "text": "Overflow exige split",
              "nota": "A mediana sobe ao pai",
              "item": 2
            }
          ],
          "audio": "audio/s18-c2.mp3",
          "words": "audio/s18-c2.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: o primeiro clipe pausa para a resposta; o segundo comenta a regra.",
      "durationSeconds": 16
    }
  ]
}
```
