```aula-narrada
{
  "tema": "Árvore B+",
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
      "title": "Folhas ligadas aceleram intervalos",
      "layout": "gancho",
      "body": "Módulo 1 · Contexto de indexação",
      "visual": {
        "cenario": "Um banco precisa localizar a primeira chave de um intervalo e ler muitos registros em sequência.",
        "objetivos": [
          "Separar índice e registros",
          "Buscar sempre até as folhas",
          "Percorrer intervalos em sequência"
        ]
      },
      "clips": [
        {
          "speech": "Para consultar muitos registros consecutivos, descer pela árvore uma vez por chave seria desperdício. A Árvore B+ mantém as folhas ligadas para tornar a leitura por intervalo direta.",
          "durationSeconds": 12,
          "avatarLive": true,
          "card": {
            "titulo": "Motivação",
            "itens": [
              "Grandes índices",
              "Folhas encadeadas",
              "Consultas por faixa"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Encontre o início da faixa",
              "nota": "Uma busca chega à folha",
              "item": 0
            },
            {
              "t": 5,
              "pose": "point",
              "text": "As folhas ficam ligadas",
              "nota": "Percorra em sequência",
              "item": 1
            },
            {
              "t": 10,
              "pose": "think",
              "text": "Intervalos ficam eficientes",
              "nota": "Menos retornos à raiz",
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
      "title": "Objetivos da aula sobre B+",
      "layout": "abertura",
      "body": "Módulo 1 · Relação com dados em disco",
      "conexao": {
        "texto": "AEDS 2 aplica estruturas balanceadas à indexação e à consulta de arquivos."
      },
      "visual": {
        "topicos": [
          "Distinguir folhas e nós internos",
          "Seguir buscas até a folha",
          "Entender split e reorganização",
          "Percorrer uma faixa ordenada"
        ]
      },
      "clips": [
        {
          "speech": "Nesta aula, você vai distinguir os nós que direcionam a busca das folhas que guardam os registros. Depois, vamos acompanhar divisões e uma consulta por intervalo.",
          "durationSeconds": 11,
          "avatarLive": true,
          "card": {
            "titulo": "Objetivos",
            "itens": [
              "Arquitetura",
              "Operações",
              "Intervalos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Índice nos nós internos",
              "nota": "Eles direcionam a descida",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Registros nas folhas",
              "nota": "Toda busca termina nelas",
              "item": 1
            },
            {
              "t": 8,
              "pose": "wave",
              "text": "Leia folhas em sequência",
              "nota": "Consultas por intervalo",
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
      "title": "Registros ficam somente nas folhas",
      "layout": "definicao",
      "body": "Módulo 2 · Definição da Árvore B+",
      "visual": {
        "termo": "Árvore B+",
        "definicao": "Árvore de busca balanceada em que os nós internos indexam os caminhos e todas as chaves e registros ficam nas folhas.",
        "exemplo": "Uma chave separadora pode aparecer no pai e também como primeira chave da folha à direita.",
        "contraexemplo": "Encontrar uma separadora interna não encerra a busca pelo registro."
      },
      "clips": [
        {
          "speech": "A B+ é uma variação balanceada da Árvore B. Os nós internos funcionam como índices; os dados ficam nas folhas, que permanecem no mesmo nível.",
          "durationSeconds": 11,
          "avatarLive": true,
          "card": {
            "titulo": "Definição",
            "itens": [
              "Índice no interior",
              "Dados nas folhas",
              "Folhas no mesmo nível"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Nós internos direcionam",
              "nota": "Guardam separadores",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Registros ficam nas folhas",
              "nota": "Busca sempre chega ao dado",
              "item": 1
            },
            {
              "t": 8,
              "pose": "think",
              "text": "Todas as folhas se alinham",
              "nota": "A árvore permanece balanceada",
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
      "title": "Separadores guiam sem retirar dados",
      "layout": "conceito",
      "body": "Módulo 2 · Chaves duplicadas como referências",
      "visual": {
        "pontos": [
          "Nós internos contêm chaves separadoras",
          "Folhas armazenam chaves e registros",
          "Uma separadora pode se repetir na folha",
          "Folhas apontam para a próxima folha"
        ]
      },
      "erroComum": "Tratar uma separadora interna como se fosse o único local do registro.",
      "clips": [
        {
          "speech": "Uma chave copiada para um nó interno continua armazenada na folha. O separador serve para escolher o caminho; a busca ainda precisa chegar ao registro.",
          "durationSeconds": 10,
          "avatarLive": true,
          "card": {
            "titulo": "Índice não é registro",
            "itens": [
              "Separador orienta",
              "Folha guarda",
              "Próxima folha ligada"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "O separador direciona",
              "nota": "Não substitui o registro",
              "item": 0
            },
            {
              "t": 4,
              "pose": "think",
              "text": "A chave permanece na folha",
              "nota": "Pode aparecer em dois níveis",
              "item": 1
            },
            {
              "t": 8,
              "pose": "wave",
              "text": "A folha aponta para a próxima",
              "nota": "Base da leitura sequencial",
              "item": 2
            }
          ],
          "audio": "audio/s04-c1.mp3",
          "words": "audio/s04-c1.words.json"
        }
      ],
      "durationSeconds": 10
    },
    {
      "id": "s05",
      "fase": "conceito",
      "title": "B+ concentra dados nas folhas",
      "layout": "comparativo",
      "body": "Módulo 2 · Diferenças em relação à Árvore B",
      "visual": {
        "colunas": [
          "Aspecto",
          "Árvore B",
          "Árvore B+"
        ],
        "linhas": [
          [
            "Dados",
            "Podem estar no interior ou folhas",
            "Somente nas folhas"
          ],
          [
            "Busca",
            "Pode terminar no interior",
            "Sempre chega à folha"
          ],
          [
            "Intervalos",
            "Sem encadeamento obrigatório",
            "Folhas ligadas em sequência"
          ]
        ]
      },
      "clips": [
        {
          "speech": "A diferença decisiva é onde ficam os dados. Na B, uma chave pode estar em um nó interno; na B+, o registro fica na folha e a busca sempre continua até lá.",
          "durationSeconds": 12,
          "avatarLive": true,
          "card": {
            "titulo": "B versus B+",
            "itens": [
              "Local dos dados",
              "Ponto final da busca",
              "Leitura por faixa"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "B permite dados no interior",
              "nota": "A busca pode parar antes",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 5,
              "pose": "point",
              "text": "B+ busca até a folha",
              "nota": "Registro fica no nível final",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 10,
              "pose": "wave",
              "text": "Folhas ligadas servem a intervalos",
              "nota": "Siga o próximo ponteiro",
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
      "title": "A página separa índice e registros",
      "layout": "comparativo",
      "body": "Módulo 3 · Arquitetura física e lógica",
      "visual": {
        "colunas": [
          "Tipo de página",
          "Chaves",
          "Referências"
        ],
        "linhas": [
          [
            "Interna",
            "Separadores",
            "Filhos"
          ],
          [
            "Folha",
            "Chaves e dados",
            "Próxima folha"
          ],
          [
            "Toda a árvore",
            "Ordenação preservada",
            "Folhas no mesmo nível"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Pense em cada nó como uma página de índice. A página interna direciona para filhos; a folha reúne os registros e mantém uma ligação para a próxima.",
          "durationSeconds": 10,
          "avatarLive": true,
          "card": {
            "titulo": "Tipos de página",
            "itens": [
              "Interna indexa",
              "Folha armazena",
              "Próxima mantém sequência"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Página interna aponta para filhos",
              "nota": "Chaves funcionam como separadores",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Folha guarda chaves e dados",
              "nota": "Aqui a busca confirma o registro",
              "item": 1
            },
            {
              "t": 8,
              "pose": "wave",
              "text": "Folhas formam uma sequência",
              "nota": "Ligações facilitam varreduras",
              "item": 2
            }
          ],
          "audio": "audio/s06-c1.mp3",
          "words": "audio/s06-c1.words.json"
        }
      ],
      "durationSeconds": 10
    },
    {
      "id": "s07",
      "fase": "conceito",
      "title": "A B+ separa busca pontual e faixa",
      "layout": "conceito",
      "body": "Módulo 3 · Organização para acesso em disco",
      "visual": {
        "pontos": [
          "A raiz inicia a navegação",
          "Nós internos reduzem os caminhos possíveis",
          "Folhas contêm todos os registros",
          "Folhas ligadas evitam voltar à raiz"
        ]
      },
      "clips": [
        {
          "speech": "A árvore mantém a busca pontual em altura logarítmica. Para uma faixa, encontre a primeira folha e continue pelas ligações entre folhas.",
          "durationSeconds": 10,
          "avatarLive": true,
          "card": {
            "titulo": "Do índice à sequência",
            "itens": [
              "Desça pela raiz",
              "Ache a primeira folha",
              "Continue pela ligação"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A raiz inicia a navegação",
              "nota": "Cada nível reduz opções",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Encontre a folha inicial",
              "nota": "Busca pontual é logarítmica",
              "item": 1
            },
            {
              "t": 7,
              "pose": "wave",
              "text": "Siga a próxima folha",
              "nota": "Leia o intervalo em sequência",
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
      "fase": "conceito",
      "title": "Preserve ordenação e nível das folhas",
      "layout": "conceito",
      "body": "Módulo 3 · Invariantes da B+",
      "visual": {
        "pontos": [
          "Chaves de cada página permanecem ordenadas",
          "Todas as folhas ficam no mesmo nível",
          "Registros ficam nas folhas",
          "Separadores devem apontar ao intervalo correto"
        ]
      },
      "erroComum": "Remover uma chave separadora sem atualizar a folha ou a referência do pai.",
      "clips": [
        {
          "speech": "Após qualquer atualização, mantenha as folhas no mesmo nível e as chaves ordenadas. Separadores e ligações entre folhas precisam continuar apontando para os intervalos corretos.",
          "durationSeconds": 12,
          "avatarLive": true,
          "card": {
            "titulo": "Invariantes",
            "itens": [
              "Chaves ordenadas",
              "Folhas alinhadas",
              "Índices atualizados"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Mantenha chaves ordenadas",
              "nota": "Em páginas internas e folhas",
              "item": 0
            },
            {
              "t": 4,
              "pose": "think",
              "text": "Não mude o nível das folhas",
              "nota": "A altura permanece balanceada",
              "item": 1
            },
            {
              "t": 8,
              "pose": "point",
              "text": "Atualize separadores e ligações",
              "nota": "Preserve cada intervalo",
              "item": 2
            }
          ],
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json"
        }
      ],
      "durationSeconds": 12
    },
    {
      "id": "s09",
      "fase": "conceito",
      "title": "Busca sempre confirma o registro na folha",
      "layout": "processo",
      "body": "Módulo 4 · Busca em Árvore B+",
      "visual": {
        "etapas": [
          {
            "titulo": "Comece pela raiz",
            "detalhe": "Compare a chave com os separadores."
          },
          {
            "titulo": "Escolha o filho",
            "detalhe": "Siga o intervalo correspondente."
          },
          {
            "titulo": "Continue até uma folha",
            "detalhe": "Mesmo que a chave apareça como separador."
          },
          {
            "titulo": "Confirme o registro",
            "detalhe": "Procure a chave na folha alcançada."
          }
        ]
      },
      "clips": [
        {
          "speech": "Em cada nó interno, escolha o filho pelo intervalo. Mesmo que a chave seja igual a um separador, continue até a folha para confirmar o registro.",
          "durationSeconds": 10,
          "avatarLive": true,
          "card": {
            "titulo": "Busca na B+",
            "itens": [
              "Compare separadores",
              "Desça ao filho",
              "Confirme na folha"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Compare com os separadores",
              "nota": "Escolha o intervalo",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Continue descendo",
              "nota": "Não pare no nó interno",
              "item": 1
            },
            {
              "t": 8,
              "pose": "think",
              "text": "Confirme o dado na folha",
              "nota": "Todos os registros ficam ali",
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
      "title": "Split copia a primeira chave da folha",
      "layout": "processo",
      "body": "Módulo 4 · Inserção e divisão",
      "visual": {
        "etapas": [
          {
            "titulo": "Encontre a folha correta",
            "detalhe": "Desça pelos separadores."
          },
          {
            "titulo": "Insira em ordem",
            "detalhe": "Os registros são adicionados nas folhas."
          },
          {
            "titulo": "Divida se houver overflow",
            "detalhe": "Distribua as chaves entre duas folhas."
          },
          {
            "titulo": "Copie a primeira chave",
            "detalhe": "A primeira chave da nova folha vira separador no pai."
          }
        ]
      },
      "clips": [
        {
          "speech": "A inserção acontece na folha. Se ela transbordar, divida seus valores e copie a primeira chave da nova folha ao pai como separador.",
          "durationSeconds": 9,
          "avatarLive": true,
          "card": {
            "titulo": "Inserção e split",
            "itens": [
              "Insira na folha",
              "Divida em duas",
              "Copie o separador"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Localize a folha",
              "nota": "Use os separadores internos",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Overflow divide a folha",
              "nota": "Distribua as chaves ordenadas",
              "item": 1
            },
            {
              "t": 8,
              "pose": "think",
              "text": "Copie a primeira chave ao pai",
              "nota": "Ela continua na folha",
              "item": 2
            }
          ],
          "audio": "audio/s10-c1.mp3",
          "words": "audio/s10-c1.words.json"
        }
      ],
      "durationSeconds": 9
    },
    {
      "id": "s11",
      "fase": "conceito",
      "title": "Remoção corrige a ocupação",
      "layout": "processo",
      "body": "Módulo 4 · Remoção nas folhas",
      "visual": {
        "etapas": [
          {
            "titulo": "Encontre e retire",
            "detalhe": "A chave de dado é removida da folha."
          },
          {
            "titulo": "Confira o mínimo",
            "detalhe": "Se a folha ainda tem ocupação suficiente, termine."
          },
          {
            "titulo": "Redistribua se possível",
            "detalhe": "Pegue uma chave de um irmão e atualize o separador."
          },
          {
            "titulo": "Funda se necessário",
            "detalhe": "Remova a referência do pai e reorganize níveis acima."
          }
        ]
      },
      "clips": [
        {
          "speech": "A remoção também ocorre na folha. Se houver underflow, redistribua com um irmão e atualize o pai; sem sobra, funda páginas e corrija os níveis superiores.",
          "durationSeconds": 11,
          "avatarLive": true,
          "card": {
            "titulo": "Reorganizar após remoção",
            "itens": [
              "Remova na folha",
              "Redistribua",
              "Funda se necessário"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Retire o dado da folha",
              "nota": "A chave fica ordenada",
              "item": 0
            },
            {
              "t": 4,
              "pose": "think",
              "text": "Irmão pode emprestar",
              "nota": "Atualize o separador do pai",
              "item": 1
            },
            {
              "t": 8,
              "pose": "point",
              "text": "Sem sobra, faça merge",
              "nota": "A raiz pode perder um nível",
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
      "title": "Uma página B+ separa papéis",
      "layout": "codigo",
      "body": "Módulo 5 · Esboço de página em C",
      "visual": {
        "linguagem": "c",
        "trecho": "#define ORDEM 4\n\ntypedef struct Pagina {\n    int n, folha;\n    int chave[ORDEM];\n    void *registro[ORDEM];\n    struct Pagina *filho[ORDEM + 1];\n    struct Pagina *prox;\n} Pagina;"
      },
      "clips": [
        {
          "speech": "A página guarda quantidade e chaves. Nas folhas, os registros e o ponteiro prox ligam a sequência; nos nós internos, os ponteiros filho direcionam a busca.",
          "durationSeconds": 11,
          "avatarLive": true,
          "card": {
            "titulo": "Página B+ em C",
            "itens": [
              "Chaves e quantidade",
              "Dados na folha",
              "Filhos e próxima folha"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Modele uma página",
              "nota": "Módulo cinco, em C",
              "item": 0,
              "linhas": [
                1,
                10
              ]
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Registros ficam nas folhas",
              "nota": "Nós internos usam separadores",
              "item": 1,
              "linhas": [
                6,
                7
              ]
            },
            {
              "t": 9,
              "pose": "point",
              "text": "prox encadeia as folhas",
              "nota": "filho aponta aos descendentes",
              "item": 2,
              "linhas": [
                8,
                9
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
      "title": "Desça até a folha antes de confirmar",
      "layout": "codigo",
      "body": "Módulo 5 · Roteamento por separadores",
      "visual": {
        "linguagem": "c",
        "trecho": "while (!no->folha) {\n    int i = 0;\n    while (i < no->n && chave >= no->chave[i]) {\n        i++;\n    }\n    no = no->filho[i];\n}\n/* procurar chave na folha */"
      },
      "clips": [
        {
          "speech": "O laço percorre os separadores e escolhe um filho. Ele só termina na folha; então a busca confirma ali se o registro existe.",
          "durationSeconds": 9,
          "avatarLive": true,
          "card": {
            "titulo": "Roteamento",
            "itens": [
              "Leia separadores",
              "Escolha um filho",
              "Confirme na folha"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Enquanto não for folha",
              "nota": "O caminho ainda continua",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Escolha o filho pelo intervalo",
              "nota": "i seleciona a página seguinte",
              "item": 1,
              "linhas": [
                2,
                6
              ]
            },
            {
              "t": 8,
              "pose": "think",
              "text": "Busque a chave na folha",
              "nota": "Separador não encerra a busca",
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
      "durationSeconds": 9
    },
    {
      "id": "s14",
      "fase": "exemplo",
      "title": "Atualize registros e ligações juntos",
      "layout": "conceito",
      "body": "Módulo 5 · Integridade em C",
      "visual": {
        "pontos": [
          "Não grave além da capacidade do vetor",
          "Ao dividir folhas, atualize prox",
          "Ao mover separadores, atualize o pai",
          "Valide ponteiros antes de percorrê-los"
        ]
      },
      "erroComum": "Dividir uma folha sem ligar a nova página na sequência.",
      "clips": [
        {
          "speech": "Uma divisão precisa preservar dois caminhos: os índices internos e a sequência das folhas. Em C, atualize vetores e ponteiros como parte da mesma operação.",
          "durationSeconds": 11,
          "avatarLive": true,
          "card": {
            "titulo": "Cuidados de implementação",
            "itens": [
              "Limites do vetor",
              "Separadores do pai",
              "prox atualizado"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Confira os limites da página",
              "nota": "Evite escrever fora do vetor",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Ajuste o pai após o split",
              "nota": "Mantenha intervalos corretos",
              "item": 1
            },
            {
              "t": 8,
              "pose": "point",
              "text": "Religue as folhas",
              "nota": "prox mantém a sequência",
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
      "title": "Igualar um separador ainda exige descer",
      "layout": "exemplo-resolvido",
      "body": "Módulo 6 · Busca pontual",
      "visual": {
        "problema": "O separador 30 aponta para a folha da direita, que contém 30 e 40.",
        "passos": [
          {
            "titulo": "Compare na raiz",
            "detalhe": "A chave coincide com o separador 30."
          },
          {
            "titulo": "Siga para a direita",
            "detalhe": "A separadora representa a primeira chave da folha."
          },
          {
            "titulo": "Confirme na folha",
            "detalhe": "O registro 30 está armazenado ali."
          }
        ],
        "resultado": "A busca termina na folha, não no nó interno."
      },
      "clips": [
        {
          "speech": "Mesmo quando a chave procurada é igual a um separador, não pare no nó interno. Desça para a folha indicada e confirme o registro.",
          "durationSeconds": 9,
          "avatarLive": true,
          "card": {
            "titulo": "Busca até a folha",
            "itens": [
              "Compare 30",
              "Siga à direita",
              "Confirme o registro"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "30 aparece como separador",
              "nota": "Ele indica um intervalo",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Desça para a folha direita",
              "nota": "A busca continua",
              "item": 1
            },
            {
              "t": 8,
              "pose": "wave",
              "text": "O registro está na folha",
              "nota": "Ali termina a busca",
              "item": 2
            }
          ],
          "audio": "audio/s15-c1.mp3",
          "words": "audio/s15-c1.words.json"
        }
      ],
      "durationSeconds": 9
    },
    {
      "id": "s16",
      "fase": "exemplo",
      "title": "Split mantém a chave na folha",
      "layout": "exemplo-resolvido",
      "body": "Módulo 6 · Divida uma folha cheia",
      "visual": {
        "problema": "Insira 40 na folha [10 | 20 | 30] de uma árvore B+ de ordem quatro.",
        "passos": [
          {
            "titulo": "Ordene a nova chave",
            "detalhe": "[10 | 20 | 30 | 40]."
          },
          {
            "titulo": "Divida os valores",
            "detalhe": "Folhas resultantes: [10 | 20] e [30 | 40]."
          },
          {
            "titulo": "Copie o separador",
            "detalhe": "Copie 30 ao pai e mantenha 30 na folha."
          }
        ],
        "resultado": "As folhas mantêm os registros e permanecem ligadas."
      },
      "clips": [
        {
          "speech": "Ao inserir quarenta, a folha excede três chaves. Divida em duas folhas e copie trinta ao pai como separador; trinta continua na folha.",
          "durationSeconds": 10,
          "avatarLive": true,
          "card": {
            "titulo": "Split de folha",
            "itens": [
              "Ordene quatro chaves",
              "Divida em duas folhas",
              "Copie, não remova 30"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Quarenta causa overflow",
              "nota": "A folha excedeu a capacidade",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Divida os valores ordenados",
              "nota": "[10 | 20] e [30 | 40]",
              "item": 1
            },
            {
              "t": 8,
              "pose": "think",
              "text": "Copie 30 para o pai",
              "nota": "O registro segue na folha",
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
      "title": "Folhas ligadas percorrem um intervalo",
      "layout": "processo",
      "body": "Módulo 6 · Consulta sequencial",
      "visual": {
        "etapas": [
          {
            "titulo": "Busque o primeiro valor",
            "detalhe": "Desça até a folha que contém o início da faixa."
          },
          {
            "titulo": "Leia em ordem",
            "detalhe": "Processe as chaves até ultrapassar o limite."
          },
          {
            "titulo": "Avance pela ligação",
            "detalhe": "Use o ponteiro para a próxima folha."
          },
          {
            "titulo": "Pare ao sair da faixa",
            "detalhe": "Não volte aos nós internos a cada registro."
          }
        ]
      },
      "clips": [
        {
          "speech": "Para consultar uma faixa, encontre sua primeira chave pela raiz. Depois percorra as folhas ligadas, em ordem, até ultrapassar o limite desejado.",
          "durationSeconds": 10,
          "avatarLive": true,
          "card": {
            "titulo": "Consulta por faixa",
            "itens": [
              "Encontre o início",
              "Leia a folha",
              "Siga prox"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Busque o início da faixa",
              "nota": "Desça pela árvore",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Leia as chaves em ordem",
              "nota": "Processe os registros",
              "item": 1
            },
            {
              "t": 8,
              "pose": "wave",
              "text": "Avance pelo ponteiro prox",
              "nota": "Pare após o limite",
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
      "title": "Onde ficam os registros?",
      "layout": "quiz",
      "body": "Módulo 6 · Verifique a arquitetura B+",
      "visual": {
        "pergunta": "Em uma Árvore B+, onde a busca confirma o registro?",
        "opcoes": [
          {
            "texto": "Em qualquer nó interno.",
            "correta": false,
            "feedback": "Nós internos direcionam a busca; não guardam os registros."
          },
          {
            "texto": "Nas folhas.",
            "correta": true,
            "feedback": "Correto: os dados ficam nas folhas e a busca sempre chega até elas."
          },
          {
            "texto": "Somente na raiz.",
            "correta": false,
            "feedback": "A raiz é um índice, não o único local de armazenamento."
          }
        ],
        "dica": "Lembre a diferença entre separador e registro.",
        "explicacao": "Nós internos indexam os caminhos. Os registros ficam nas folhas, que também estão ligadas em sequência."
      },
      "clips": [
        {
          "speech": "Pausa para responder: os nós internos direcionam a busca. Em qual nível a Árvore B+ armazena e confirma os registros?",
          "durationSeconds": 9,
          "pausa": true,
          "avatarLive": true,
          "focus": {
            "mostrar": "pergunta e opções"
          },
          "card": {
            "titulo": "Desafio · Registros",
            "itens": [
              "Separe índice e dado",
              "Lembre do nível final",
              "Escolha a resposta"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Internos direcionam",
              "nota": "Eles guardam separadores",
              "item": 0
            },
            {
              "t": 3,
              "pose": "think",
              "text": "Onde estão os registros?",
              "nota": "A busca sempre continua",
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
          "speech": "A resposta são as folhas. Os nós internos funcionam como índices; as folhas guardam os registros e suas ligações facilitam consultas por intervalo.",
          "durationSeconds": 11,
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "Correção comentada",
            "itens": [
              "Índice no interior",
              "Dados nas folhas",
              "Faixas em sequência"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Os registros ficam nas folhas",
              "nota": "A busca confirma ali",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Nós internos são índices",
              "nota": "Eles escolhem o caminho",
              "item": 1
            },
            {
              "t": 8,
              "pose": "wave",
              "text": "As folhas ajudam em intervalos",
              "nota": "Siga a próxima ligação",
              "item": 2
            }
          ],
          "audio": "audio/s18-c2.mp3",
          "words": "audio/s18-c2.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: o primeiro clipe pausa para a resposta; o segundo comenta a arquitetura.",
      "durationSeconds": 20
    }
  ]
}
```
