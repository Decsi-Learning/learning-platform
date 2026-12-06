```aula-narrada
{
  "tema": "Árvore B*",
  "config": {
    "personagem": "Professor AEDS 2",
    "arquitetura": "avatarLive",
    "maxSlides": 22,
    "maxClipSeconds": 21,
    "charsPorSegundo": 14.5,
    "glossarioPronuncia": {
      "AEDS 2": "AEDS dois",
      "O(log n)": "ó de ene log de ene",
      "NIL": "nil"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "B* aproveita melhor cada página",
      "layout": "gancho",
      "body": "Módulo 1 · Contexto de indexação",
      "visual": {
        "cenario": "Índices em disco querem reduzir páginas pouco ocupadas e evitar acessos desnecessários.",
        "objetivos": [
          "Entender a ocupação da B*",
          "Redistribuir antes de dividir",
          "Explicar a divisão 2 para 3"
        ]
      },
      "clips": [
        {
          "speech": "Em índices grandes, cada página pouco ocupada pode representar espaço desperdiçado. A Árvore B* tenta preencher melhor os nós antes de criar novas páginas.",
          "durationSeconds": 12,
          "avatarLive": true,
          "card": {
            "titulo": "Motivação",
            "itens": [
              "Páginas em disco",
              "Maior ocupação",
              "Menos divisões"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Páginas ocupam espaço",
              "nota": "Acesso em disco é custoso",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "B* busca nós mais preenchidos",
              "nota": "Ocupação perto de dois terços",
              "item": 1
            },
            {
              "t": 8,
              "pose": "think",
              "text": "Redistribua antes do split",
              "nota": "Adie a criação de páginas",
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
      "fase": "previo",
      "title": "Objetivos da aula sobre B*",
      "layout": "abertura",
      "body": "Módulo 1 · Relação com dados em disco",
      "conexao": {
        "texto": "AEDS 2 estuda árvores balanceadas para organizar arquivos e índices em disco."
      },
      "visual": {
        "topicos": [
          "Comparar B* com Árvore B",
          "Interpretar ocupação aproximada",
          "Acompanhar redistribuição e split",
          "Preservar balanceamento"
        ]
      },
      "clips": [
        {
          "speech": "A Árvore B* parte da Árvore B e altera a política de ocupação. Vamos acompanhar quando redistribuir, quando dividir e como preservar o balanceamento.",
          "durationSeconds": 11,
          "avatarLive": true,
          "card": {
            "titulo": "Objetivos",
            "itens": [
              "Ocupação",
              "Inserção",
              "Balanceamento"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Comece pela Árvore B",
              "nota": "Nós com várias chaves",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Entenda a ocupação maior",
              "nota": "Aproximadamente dois terços",
              "item": 1
            },
            {
              "t": 8,
              "pose": "wave",
              "text": "Redistribua antes de dividir",
              "nota": "Mantenha folhas alinhadas",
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
      "title": "B* busca nós mais preenchidos",
      "layout": "definicao",
      "body": "Módulo 2 · Definição e terminologia",
      "visual": {
        "termo": "Árvore B*",
        "definicao": "Variação da Árvore B que busca maior ocupação dos nós não raiz por redistribuição antes da divisão.",
        "exemplo": "Ao inserir em um nó cheio, verifique primeiro se um irmão pode receber chaves.",
        "contraexemplo": "Não divida imediatamente todo nó cheio sem tentar redistribuir."
      },
      "clips": [
        {
          "speech": "A B* é uma variação balanceada da Árvore B. Sua ideia central é manter os nós mais ocupados, redistribuindo chaves com irmãos antes de dividir.",
          "durationSeconds": 11,
          "avatarLive": true,
          "card": {
            "titulo": "Definição",
            "itens": [
              "Baseada na B",
              "Mais ocupação",
              "Redistribuição primeiro"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A B* deriva da B",
              "nota": "Mantém nós com várias chaves",
              "item": 0
            },
            {
              "t": 4,
              "pose": "think",
              "text": "Busca maior ocupação",
              "nota": "Referência aproximada: dois terços",
              "item": 1
            },
            {
              "t": 8,
              "pose": "point",
              "text": "Tente redistribuir antes",
              "nota": "Só então avalie o split",
              "item": 2
            }
          ],
          "audio": "audio/s03-c1.mp3",
          "words": "audio/s03-c1.words.json"
        }
      ],
      "durationSeconds": 11
    },
    {
      "id": "s04",
      "fase": "conceito",
      "title": "O mínimo fica perto de dois terços",
      "layout": "conceito",
      "body": "Módulo 2 · Capacidade e ocupação",
      "visual": {
        "pontos": [
          "Nós comportam várias chaves ordenadas",
          "Não raiz: ocupação mínima aproximada de 2/3",
          "A raiz pode ter regra própria",
          "Todas as folhas ficam no mesmo nível"
        ]
      },
      "erroComum": "Aplicar às raízes a mesma ocupação mínima exigida dos demais nós.",
      "clips": [
        {
          "speech": "A referência da B* é manter os nós não raiz ocupados em cerca de dois terços da capacidade. A raiz pode ter uma regra especial, conforme a implementação.",
          "durationSeconds": 11,
          "avatarLive": true,
          "card": {
            "titulo": "Ocupação",
            "itens": [
              "Nós não raiz",
              "Aproximadamente 2/3",
              "Exceção para a raiz"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Observe nós não raiz",
              "nota": "A regra trata esses nós",
              "item": 0
            },
            {
              "t": 4,
              "pose": "think",
              "text": "O mínimo é aproximado",
              "nota": "Cerca de dois terços",
              "item": 1
            },
            {
              "t": 9,
              "pose": "point",
              "text": "A raiz pode ser especial",
              "nota": "Confira a implementação",
              "item": 2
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
      "title": "B* redistribui antes do split",
      "layout": "comparativo",
      "body": "Módulo 2 · Diferenças em relação à Árvore B",
      "visual": {
        "colunas": [
          "Situação",
          "Árvore B",
          "Árvore B*"
        ],
        "linhas": [
          [
            "Nó cheio",
            "Pode dividir",
            "Tenta redistribuir primeiro"
          ],
          [
            "Ocupação mínima",
            "Regra da ordem",
            "Aproximadamente 2/3"
          ],
          [
            "Irmãos cheios",
            "Split convencional",
            "Pode dividir 2 para 3"
          ]
        ]
      },
      "clips": [
        {
          "speech": "A diferença está na política de reorganização. A B* primeiro procura espaço no irmão; se ambos estão cheios, pode distribuir o conteúdo de dois nós em três.",
          "durationSeconds": 12,
          "avatarLive": true,
          "card": {
            "titulo": "B versus B*",
            "itens": [
              "Ocupação mínima",
              "Redistribuição",
              "Divisão 2 para 3"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "B* busca maior ocupação",
              "nota": "Cerca de dois terços",
              "item": 0,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Irmão com espaço pode receber",
              "nota": "Redistribua antes do split",
              "item": 1,
              "linhas": [
                1,
                3
              ]
            },
            {
              "t": 9,
              "pose": "think",
              "text": "Dois nós podem virar três",
              "nota": "Use a chave separadora do pai",
              "item": 2,
              "linhas": [
                3,
                3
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
      "fase": "conceito",
      "title": "Nós e filhos preservam intervalos",
      "layout": "conceito",
      "body": "Módulo 3 · Arquitetura da estrutura",
      "visual": {
        "pontos": [
          "Cada nó mantém chaves ordenadas",
          "Nós internos têm filhos para os intervalos",
          "Irmãos adjacentes podem redistribuir chaves",
          "O pai mantém as chaves separadoras"
        ]
      },
      "clips": [
        {
          "speech": "A estrutura continua organizada por intervalos. O pai separa os caminhos, e irmãos adjacentes podem trocar chaves para recuperar espaço sem criar outra página.",
          "durationSeconds": 11,
          "avatarLive": true,
          "card": {
            "titulo": "Componentes",
            "itens": [
              "Chaves ordenadas",
              "Filhos por intervalo",
              "Irmãos adjacentes"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Chaves separam intervalos",
              "nota": "A ordem guia a busca",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Filhos representam caminhos",
              "nota": "Nós internos direcionam",
              "item": 1
            },
            {
              "t": 8,
              "pose": "think",
              "text": "Irmãos podem trocar chaves",
              "nota": "Pai atualiza o separador",
              "item": 2
            }
          ],
          "audio": "audio/s06-c1.mp3",
          "words": "audio/s06-c1.words.json"
        }
      ],
      "durationSeconds": 11
    },
    {
      "id": "s07",
      "fase": "conceito",
      "title": "Maior ocupação pode reduzir a altura",
      "layout": "comparativo",
      "body": "Módulo 3 · Organização lógica e acesso em disco",
      "visual": {
        "colunas": [
          "Organização",
          "Efeito esperado"
        ],
        "linhas": [
          [
            "Nós mais preenchidos",
            "Mais chaves por página"
          ],
          [
            "Mais chaves por página",
            "Menos páginas por nível"
          ],
          [
            "Menos níveis",
            "Potencialmente menos acessos"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Com mais chaves por página, uma árvore pode precisar de menos níveis. Isso pode reduzir acessos ao armazenamento, embora o resultado dependa dos dados e da implementação.",
          "durationSeconds": 12,
          "avatarLive": true,
          "card": {
            "titulo": "Efeito da ocupação",
            "itens": [
              "Mais chaves",
              "Menos níveis",
              "Acessos potenciais"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Páginas mais ocupadas",
              "nota": "Armazenam mais chaves",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Podem reduzir níveis",
              "nota": "A altura tende a cair",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 9,
              "pose": "think",
              "text": "Menos níveis, potencialmente",
              "nota": "Depende do conjunto e da implementação",
              "item": 2,
              "linhas": [
                3,
                3
              ]
            }
          ],
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json"
        }
      ],
      "durationSeconds": 12
    },
    {
      "id": "s08",
      "fase": "conceito",
      "title": "Preserve ordem e balanceamento",
      "layout": "conceito",
      "body": "Módulo 3 · Invariantes após reorganizações",
      "visual": {
        "pontos": [
          "Chaves permanecem ordenadas",
          "Separadores continuam delimitando intervalos",
          "Nós não raiz respeitam a ocupação mínima",
          "Todas as folhas ficam no mesmo nível"
        ]
      },
      "erroComum": "Redistribuir chaves sem atualizar o separador correspondente no pai.",
      "clips": [
        {
          "speech": "Redistribuição e divisão só são corretas se preservarem a ordenação, os intervalos dos pais, a ocupação mínima e o mesmo nível de todas as folhas.",
          "durationSeconds": 10,
          "avatarLive": true,
          "card": {
            "titulo": "Invariantes",
            "itens": [
              "Ordem",
              "Separadores",
              "Ocupação e níveis"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Mantenha as chaves ordenadas",
              "nota": "Em cada nó",
              "item": 0
            },
            {
              "t": 4,
              "pose": "think",
              "text": "Atualize o separador do pai",
              "nota": "Após redistribuir",
              "item": 1
            },
            {
              "t": 8,
              "pose": "point",
              "text": "Confira ocupação e níveis",
              "nota": "Folhas seguem alinhadas",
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
      "title": "A busca segue a Árvore B",
      "layout": "processo",
      "body": "Módulo 4 · Busca em Árvore B*",
      "visual": {
        "etapas": [
          {
            "titulo": "Comece na raiz",
            "detalhe": "Compare a chave com as chaves ordenadas."
          },
          {
            "titulo": "Encontre o intervalo",
            "detalhe": "Escolha o filho correspondente."
          },
          {
            "titulo": "Continue a descida",
            "detalhe": "Repita nos nós seguintes."
          },
          {
            "titulo": "Encerre",
            "detalhe": "Pare ao encontrar a chave ou chegar à folha."
          }
        ]
      },
      "clips": [
        {
          "speech": "A busca na B* funciona como na Árvore B. Compare as chaves do nó, escolha o intervalo e continue até encontrar o valor ou alcançar uma folha.",
          "durationSeconds": 10,
          "avatarLive": true,
          "card": {
            "titulo": "Busca",
            "itens": [
              "Compare chaves",
              "Siga o intervalo",
              "Encerre na folha"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Compare no nó atual",
              "nota": "As chaves estão ordenadas",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Siga o intervalo correto",
              "nota": "Escolha um filho",
              "item": 1
            },
            {
              "t": 8,
              "pose": "wave",
              "text": "Encontre ou alcance uma folha",
              "nota": "Busca igual à da Árvore B",
              "item": 2
            }
          ],
          "audio": "audio/s09-c1.mp3",
          "words": "audio/s09-c1.words.json"
        }
      ],
      "durationSeconds": 10
    },
    {
      "id": "s10",
      "fase": "conceito",
      "title": "Inserção verifica o irmão primeiro",
      "layout": "processo",
      "body": "Módulo 4 · Redistribuição antes da divisão",
      "visual": {
        "etapas": [
          {
            "titulo": "Localize o nó",
            "detalhe": "Siga a busca até o local de inserção."
          },
          {
            "titulo": "Insira em ordem",
            "detalhe": "Mantenha as chaves ordenadas."
          },
          {
            "titulo": "Verifique um irmão",
            "detalhe": "Se houver espaço, redistribua e atualize o pai."
          },
          {
            "titulo": "Divida se necessário",
            "detalhe": "Se os irmãos estiverem cheios, considere o split 2 para 3."
          }
        ]
      },
      "clips": [
        {
          "speech": "Depois de localizar o nó e inserir a chave em ordem, verifique o irmão. Se houver espaço, redistribua; caso contrário, avalie a divisão 2 para 3.",
          "durationSeconds": 11,
          "avatarLive": true,
          "card": {
            "titulo": "Inserção",
            "itens": [
              "Localize e insira",
              "Tente redistribuir",
              "Divida se preciso"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Insira na posição correta",
              "nota": "Mantenha a ordenação",
              "item": 0
            },
            {
              "t": 4,
              "pose": "think",
              "text": "Confira o irmão adjacente",
              "nota": "Há espaço para receber?",
              "item": 1
            },
            {
              "t": 9,
              "pose": "point",
              "text": "Divida apenas se necessário",
              "nota": "Dois nós podem virar três",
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
      "fase": "conceito",
      "title": "Remoção recupera a ocupação mínima",
      "layout": "processo",
      "body": "Módulo 4 · Remoção e reorganização",
      "visual": {
        "etapas": [
          {
            "titulo": "Localize e remova",
            "detalhe": "Retire a chave e preserve a ordem."
          },
          {
            "titulo": "Confira a ocupação",
            "detalhe": "Verifique se o nó ainda atende ao mínimo."
          },
          {
            "titulo": "Redistribua com um irmão",
            "detalhe": "Transfira chaves e atualize separadores."
          },
          {
            "titulo": "Funda se necessário",
            "detalhe": "Reorganize o pai e os níveis superiores."
          }
        ]
      },
      "clips": [
        {
          "speech": "Após remover uma chave, confira a ocupação. Se houver underflow, redistribua com um irmão e ajuste o pai; se não for possível, funda os nós.",
          "durationSeconds": 11,
          "avatarLive": true,
          "card": {
            "titulo": "Remoção",
            "itens": [
              "Retire a chave",
              "Redistribua",
              "Funda se necessário"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Remova mantendo a ordem",
              "nota": "Depois confira o mínimo",
              "item": 0
            },
            {
              "t": 4,
              "pose": "think",
              "text": "Tente redistribuir",
              "nota": "Atualize a chave do pai",
              "item": 1
            },
            {
              "t": 9,
              "pose": "point",
              "text": "Funda se faltar espaço",
              "nota": "Reorganize níveis acima",
              "item": 2
            }
          ],
          "audio": "audio/s11-c1.mp3",
          "words": "audio/s11-c1.words.json"
        }
      ],
      "durationSeconds": 11
    },
    {
      "id": "s12",
      "fase": "exemplo",
      "title": "Uma página registra chaves e filhos",
      "layout": "codigo",
      "body": "Módulo 5 · Esboço de nó em C",
      "visual": {
        "linguagem": "c",
        "trecho": "#define ORDEM 7\n\ntypedef struct NoBStar {\n    int n;\n    int folha;\n    int chave[ORDEM];\n    struct NoBStar *filho[ORDEM + 1];\n} NoBStar;"
      },
      "clips": [
        {
          "speech": "Uma representação em C guarda a quantidade de chaves, a condição de folha, as chaves e os filhos. A implementação precisa reservar espaço para os casos temporários de overflow.",
          "durationSeconds": 12,
          "avatarLive": true,
          "card": {
            "titulo": "Nó B* em C",
            "itens": [
              "Quantidade e estado",
              "Vetor de chaves",
              "Ponteiros para filhos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Modele o nó em C",
              "nota": "Estrutura ilustrativa",
              "item": 0,
              "linhas": [
                1,
                10
              ]
            },
            {
              "t": 5,
              "pose": "point",
              "text": "Guarde chaves e estado",
              "nota": "n e folha",
              "item": 1,
              "linhas": [
                4,
                6
              ]
            },
            {
              "t": 9,
              "pose": "think",
              "text": "Planeje o overflow",
              "nota": "Evite exceder a capacidade",
              "item": 2,
              "linhas": [
                7,
                8
              ]
            }
          ],
          "audio": "audio/s12-c1.mp3",
          "words": "audio/s12-c1.words.json"
        }
      ],
      "durationSeconds": 12
    },
    {
      "id": "s13",
      "fase": "exemplo",
      "title": "Redistribuição atualiza o pai",
      "layout": "processo",
      "body": "Módulo 5 · Etapas seguras em C",
      "visual": {
        "etapas": [
          {
            "titulo": "Verifique irmão e capacidade",
            "detalhe": "Confirme espaço antes de mover chaves."
          },
          {
            "titulo": "Mova em ordem",
            "detalhe": "Desloque chaves e, quando necessário, filhos."
          },
          {
            "titulo": "Atualize a separadora",
            "detalhe": "Recalcule o intervalo mantido pelo pai."
          },
          {
            "titulo": "Valide invariantes",
            "detalhe": "Confira ocupação, ordem e balanceamento."
          }
        ]
      },
      "clips": [
        {
          "speech": "Em C, verifique os vetores antes de mover dados. A redistribuição deve preservar a ordem, ajustar os filhos correspondentes e atualizar a separadora no pai.",
          "durationSeconds": 11,
          "avatarLive": true,
          "card": {
            "titulo": "Redistribuir com segurança",
            "itens": [
              "Verifique capacidade",
              "Mova chaves e filhos",
              "Atualize o pai"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Confira limites dos vetores",
              "nota": "Antes de mover",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Mantenha chaves e filhos juntos",
              "nota": "Preserve a ordem",
              "item": 1
            },
            {
              "t": 8,
              "pose": "point",
              "text": "Atualize o separador",
              "nota": "Revise as invariantes",
              "item": 2
            }
          ],
          "audio": "audio/s13-c1.mp3",
          "words": "audio/s13-c1.words.json"
        }
      ],
      "durationSeconds": 11
    },
    {
      "id": "s14",
      "fase": "exemplo",
      "title": "Cheque alocação e ponteiros",
      "layout": "conceito",
      "body": "Módulo 5 · Integridade em C",
      "visual": {
        "pontos": [
          "Verifique limites antes de deslocar vetores",
          "Confira o retorno de malloc",
          "Inicialize e atualize ponteiros de filhos",
          "Preserve separadores e ocupação"
        ]
      },
      "erroComum": "Dividir nós e esquecer de atualizar a referência do pai.",
      "clips": [
        {
          "speech": "Uma divisão pode alocar um novo nó e alterar várias referências. Trate falhas de alocação e atualize todos os ponteiros antes de considerar a operação concluída.",
          "durationSeconds": 11,
          "avatarLive": true,
          "card": {
            "titulo": "Integridade",
            "itens": [
              "Alocação",
              "Ponteiros",
              "Estado consistente"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Confira malloc",
              "nota": "Não use um ponteiro inválido",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Atualize todos os filhos",
              "nota": "Sem referências antigas",
              "item": 1
            },
            {
              "t": 8,
              "pose": "wave",
              "text": "Valide o estado final",
              "nota": "Ordem e ocupação corretas",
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
      "title": "Irmão com espaço evita divisão",
      "layout": "exemplo-resolvido",
      "body": "Módulo 6 · Redistribuição",
      "visual": {
        "problema": "Um nó excede a capacidade, mas o irmão adjacente ainda tem espaço.",
        "passos": [
          {
            "titulo": "Considere os dois nós",
            "detalhe": "Reúna as chaves em ordem."
          },
          {
            "titulo": "Redistribua",
            "detalhe": "Mova chaves para ocupar os dois nós."
          },
          {
            "titulo": "Atualize o pai",
            "detalhe": "Ajuste a separadora ao novo limite."
          }
        ],
        "resultado": "A inserção prossegue sem criar uma nova página."
      },
      "clips": [
        {
          "speech": "O nó transbordou, mas o irmão ainda tem espaço. Redistribua as chaves entre eles e ajuste o separador do pai; não é necessário dividir agora.",
          "durationSeconds": 10,
          "avatarLive": true,
          "card": {
            "titulo": "Use o espaço do irmão",
            "itens": [
              "Junte em ordem",
              "Redistribua",
              "Ajuste o pai"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Um nó está cheio",
              "nota": "O irmão ainda tem espaço",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Distribua entre os dois",
              "nota": "Preserve as chaves em ordem",
              "item": 1
            },
            {
              "t": 8,
              "pose": "think",
              "text": "Atualize o separador",
              "nota": "A página nova foi evitada",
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
      "title": "Dois nós cheios podem virar três",
      "layout": "exemplo-resolvido",
      "body": "Módulo 6 · Divisão 2 para 3",
      "visual": {
        "problema": "O nó e o irmão adjacente estão cheios; a redistribuição não encontra espaço.",
        "passos": [
          {
            "titulo": "Reúna as chaves",
            "detalhe": "Considere os dois nós e a separadora do pai."
          },
          {
            "titulo": "Distribua em três nós",
            "detalhe": "Divida ordenadamente o conteúdo reunido."
          },
          {
            "titulo": "Atualize o pai",
            "detalhe": "Inclua a nova separadora necessária."
          }
        ],
        "resultado": "Dois nós cheios são reorganizados em três nós."
      },
      "clips": [
        {
          "speech": "Se os dois nós estão cheios, a B* reúne suas chaves e a separadora do pai. Depois distribui esse conteúdo em três nós e atualiza o pai.",
          "durationSeconds": 10,
          "avatarLive": true,
          "card": {
            "titulo": "Split 2 para 3",
            "itens": [
              "Dois nós cheios",
              "Redistribua em três",
              "Atualize o pai"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Os dois nós estão cheios",
              "nota": "Redistribuição não basta",
              "item": 0
            },
            {
              "t": 4,
              "pose": "think",
              "text": "Inclua a chave do pai",
              "nota": "Reúna o conteúdo ordenado",
              "item": 1
            },
            {
              "t": 8,
              "pose": "point",
              "text": "Distribua em três nós",
              "nota": "Atualize separadores",
              "item": 2
            }
          ],
          "audio": "audio/s16-c1.mp3",
          "words": "audio/s16-c1.words.json"
        }
      ],
      "durationSeconds": 10
    },
    {
      "id": "s17",
      "fase": "exemplo",
      "title": "A maior ocupação reduz a altura",
      "layout": "exemplo-resolvido",
      "body": "Módulo 6 · Consequências no índice",
      "visual": {
        "problema": "Compare duas árvores com o mesmo conjunto de registros e páginas mais preenchidas na B*.",
        "passos": [
          {
            "titulo": "Aumente as chaves por nó",
            "detalhe": "Cada página pode representar mais valores."
          },
          {
            "titulo": "Reduza a quantidade de páginas",
            "detalhe": "Há menos páginas por nível em muitos casos."
          },
          {
            "titulo": "Considere o efeito na altura",
            "detalhe": "Menos níveis podem reduzir acessos."
          }
        ],
        "resultado": "A B* busca melhor aproveitamento; o efeito exato depende dos dados."
      },
      "clips": [
        {
          "speech": "Ao manter páginas mais cheias, a B* pode precisar de menos nós para o mesmo conjunto. Isso tende a reduzir a altura, mas depende da distribuição dos dados.",
          "durationSeconds": 11,
          "avatarLive": true,
          "card": {
            "titulo": "Efeito esperado",
            "itens": [
              "Mais chaves por nó",
              "Potencialmente menos nós",
              "Altura pode cair"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Mais chaves em cada nó",
              "nota": "Maior ocupação",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Podem ser necessários menos nós",
              "nota": "O efeito depende dos dados",
              "item": 1
            },
            {
              "t": 8,
              "pose": "think",
              "text": "A altura pode diminuir",
              "nota": "Menos níveis, potencialmente",
              "item": 2
            }
          ],
          "audio": "audio/s17-c1.mp3",
          "words": "audio/s17-c1.words.json"
        }
      ],
      "durationSeconds": 11
    },
    {
      "id": "s18",
      "fase": "pratica",
      "title": "O que ocorre antes do split?",
      "layout": "quiz",
      "body": "Módulo 6 · Verifique a política da B*",
      "visual": {
        "pergunta": "Ao tentar inserir em um nó cheio, qual é a primeira alternativa na Árvore B*?",
        "opcoes": [
          {
            "texto": "Dividir o nó imediatamente.",
            "correta": false,
            "feedback": "A B* tenta redistribuir com um irmão antes de dividir."
          },
          {
            "texto": "Redistribuir com um irmão que tenha espaço.",
            "correta": true,
            "feedback": "Correto: a redistribuição é tentada antes do split."
          },
          {
            "texto": "Remover uma chave do pai.",
            "correta": false,
            "feedback": "A chave separadora não é descartada; o pai precisa permanecer consistente."
          }
        ],
        "dica": "Lembre a estratégia que busca maior ocupação.",
        "explicacao": "A B* tenta redistribuir chaves com um irmão. Se ambos estiverem cheios, pode aplicar a divisão 2 para 3."
      },
      "clips": [
        {
          "speech": "Pausa para responder: um nó cheio precisa receber uma nova chave. O que a Árvore B* tenta fazer antes de dividir?",
          "durationSeconds": 9,
          "pausa": true,
          "avatarLive": true,
          "focus": {
            "mostrar": "pergunta e opções"
          },
          "card": {
            "titulo": "Desafio · Inserção",
            "itens": [
              "Nó cheio",
              "Confira o irmão",
              "Escolha a ação"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "O nó atingiu a capacidade",
              "nota": "Uma chave será inserida",
              "item": 0
            },
            {
              "t": 3,
              "pose": "think",
              "text": "Verifique o irmão",
              "nota": "Pode haver espaço?",
              "item": 1
            },
            {
              "t": 7,
              "pose": "think",
              "text": "Escolha a primeira ação",
              "nota": "Pausa para responder",
              "item": 2
            }
          ],
          "audio": "audio/s18-c1.mp3",
          "words": "audio/s18-c1.words.json"
        },
        {
          "speech": "Primeiro, a B* tenta redistribuir com um irmão que tenha espaço. Se os dois estiverem cheios, pode reorganizar as chaves em três nós.",
          "durationSeconds": 10,
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "Correção comentada",
            "itens": [
              "Tente redistribuir",
              "Evite split imediato",
              "Dois para três"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Redistribua com um irmão",
              "nota": "Se houver espaço",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Não divida imediatamente",
              "nota": "Essa é a diferença central",
              "item": 1
            },
            {
              "t": 7,
              "pose": "point",
              "text": "Se cheios, use 2 para 3",
              "nota": "Atualize o nó pai",
              "item": 2
            }
          ],
          "audio": "audio/s18-c2.mp3",
          "words": "audio/s18-c2.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: o primeiro clipe pausa para a resposta; o segundo explica a política de inserção.",
      "durationSeconds": 19
    }
  ]
}
```
