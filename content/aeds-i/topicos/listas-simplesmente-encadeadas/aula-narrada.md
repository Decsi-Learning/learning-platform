```aula-narrada
{
  "tema": "Listas simplesmente encadeadas",
  "config": {
    "personagem": "Rafa IA",
    "arquitetura": "avatarLive",
    "maxClipSeconds": 17,
    "maxSlides": 12,
    "maxClipes": 12,
    "charsPorSegundo": 14.5,
    "glossarioPronuncia": {
      "AEDS I": "AEDS um",
      "NULL": "nul",
      "malloc": "malóque",
      "O(1)": "ordem de um",
      "O(n)": "ordem de ene",
      "head": "réd",
      "prox": "próx",
      "struct": "istráct"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "Crescer sem deslocar blocos",
      "layout": "gancho",
      "body": "Lista simplesmente encadeada · Alocação dinâmica",
      "visual": {
        "cenario": "Em um vetor, inserir no meio pode deslocar vários elementos. Em uma lista encadeada, os nós podem ocupar posições diferentes da memória.",
        "objetivos": [
          "Entender nós, ponteiros e head",
          "Percorrer a cadeia com segurança",
          "Inserir, buscar e remover em C",
          "Comparar custos com o vetor"
        ]
      },
      "clips": [
        {
          "speech": "Imagine inserir um elemento no meio de uma longa sequência. No vetor, vários itens podem precisar mudar de lugar. Hoje veremos uma alternativa: ligar nós distribuídos na memória por meio de ponteiros.",
          "durationSeconds": 14,
          "avatarLive": true,
          "card": {
            "titulo": "A ideia central",
            "itens": [
              "Nós em qualquer posição",
              "Elos com ponteiros",
              "Crescer sob demanda"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Inserir pode deslocar elementos",
              "nota": "Esse custo aparece no vetor",
              "item": 0
            },
            {
              "t": 5.1,
              "pose": "point",
              "text": "Nós não precisam ser vizinhos",
              "nota": "Cada nó guarda um elo",
              "item": 1
            },
            {
              "t": 9.8,
              "pose": "wave",
              "text": "A estrutura cresce sob demanda",
              "nota": "A memória é alocada conforme necessário",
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
      "title": "Cada nó guarda dado e próximo",
      "layout": "definicao",
      "body": "Estrutura linear dinâmica formada por nós",
      "visual": {
        "termo": "Lista simplesmente encadeada",
        "definicao": "Sequência de nós em que cada elemento guarda um dado útil e uma referência somente para o próximo nó.",
        "exemplo": "head aponta para o primeiro nó; o último campo prox aponta para NULL.",
        "naoExemplo": "Não é um vetor: os nós não precisam ocupar posições contíguas.",
        "glossario": {
          "nó": "Registro armazenado dinamicamente",
          "info": "Dado útil guardado no nó",
          "prox": "Ponteiro para o próximo nó"
        }
      },
      "clips": [
        {
          "speech": "Uma lista simplesmente encadeada é formada por nós. Cada nó contém a informação útil e um ponteiro chamado próx, que aponta para o próximo nó da sequência.",
          "durationSeconds": 11,
          "avatarLive": true,
          "card": {
            "titulo": "Anatomia do nó",
            "itens": [
              "info guarda o dado",
              "prox aponta adiante",
              "Nós podem estar separados"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "O nó guarda o dado útil",
              "nota": "Campo info",
              "item": 0
            },
            {
              "t": 4.2,
              "pose": "point",
              "text": "O campo prox liga o próximo",
              "nota": "Uma referência em uma direção",
              "item": 1
            },
            {
              "t": 8.2,
              "pose": "think",
              "text": "Memória não precisa ser contígua",
              "nota": "Cada nó pode ficar em outro endereço",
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
      "title": "Head e NULL delimitam a cadeia",
      "layout": "diagrama",
      "body": "head começa o percurso; NULL marca o fim",
      "visual": {
        "figura": "img/lista-simplesmente-encadeada.svg",
        "legenda": "Os nós 10, 25 e 7 estão ligados até o marcador NULL."
      },
      "clips": [
        {
          "speech": "Acesso externo começa pelo ponteiro head, que guarda o endereço do primeiro nó. Seguimos próx de nó em nó até encontrar nul, que indica o fim da cadeia.",
          "durationSeconds": 11,
          "avatarLive": true,
          "card": {
            "titulo": "Início e fim",
            "itens": [
              "head é o primeiro endereço",
              "prox segue adiante",
              "NULL encerra a lista"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "head aponta para o primeiro nó",
              "nota": "Ponto de entrada da lista",
              "item": 0
            },
            {
              "t": 4.6,
              "pose": "point",
              "text": "Acompanhe cada campo prox",
              "nota": "Siga um elo por vez",
              "item": 1
            },
            {
              "t": 9.1,
              "pose": "think",
              "text": "NULL informa que acabou",
              "nota": "Não há próximo nó",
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
      "title": "Nunca perca o ponteiro head",
      "layout": "conceito",
      "body": "head identifica a entrada; atual conduz o percurso",
      "visual": {
        "pontos": [
          "head permanece ligado ao primeiro nó.",
          "Um ponteiro auxiliar atual avança pela lista.",
          "Atual vale NULL quando o percurso chegou ao fim.",
          "Atual não substitui head.",
          "Usar head sem proteção pode tornar a lista perdida."
        ]
      },
      "clips": [
        {
          "speech": "Durante uma busca ou uma remoção, use um ponteiro auxiliar chamado atual. Assim você avança sem modificar head. Quando atual virar nul, o percurso terminou.",
          "durationSeconds": 12,
          "avatarLive": true,
          "card": {
            "titulo": "Regra de percurso",
            "itens": [
              "Preserve head",
              "Percorra com atual",
              "Pare em NULL"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "head continua na entrada",
              "nota": "É o endereço inicial da lista",
              "item": 0
            },
            {
              "t": 4.7,
              "pose": "point",
              "text": "atual avança pelos nós",
              "nota": "Atual recebe atual seta próx",
              "item": 1
            },
            {
              "t": 9.7,
              "pose": "think",
              "text": "Nul significa fim do percurso",
              "nota": "Não siga além dele",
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
      "title": "A struct representa um nó",
      "layout": "codigo",
      "body": "Dois campos e uma alocação dinâmica",
      "visual": {
        "linguagem": "c",
        "trecho": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct No {\n    int info;\n    struct No *prox;\n} No;",
        "explicacao": "info guarda o dado. prox aponta para outro No ou para NULL."
      },
      "clips": [
        {
          "speech": "Em C, usamos uma istráct chamada Nó. Ela guarda um inteiro em info e um ponteiro para outro nó em próx. Agora podemos alocar nós com malóque.",
          "durationSeconds": 11,
          "avatarLive": true,
          "card": {
            "titulo": "Implementação · struct No",
            "itens": [
              "int info",
              "struct No *prox",
              "malloc cria nós"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A struct define o nó",
              "nota": "Dado e ponteiro",
              "item": 0,
              "linhas": [
                4,
                7
              ]
            },
            {
              "t": 4.5,
              "pose": "point",
              "text": "info guarda o valor",
              "nota": "Aqui usamos inteiro",
              "item": 0,
              "linhas": [
                5,
                5
              ]
            },
            {
              "t": 8.7,
              "pose": "think",
              "text": "prox aponta para outro nó",
              "nota": "Pode valer NULL",
              "item": 1,
              "linhas": [
                6,
                6
              ]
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
      "fase": "exemplo",
      "title": "Inserir no início encadeia primeiro",
      "layout": "processo",
      "body": "Novo nó conectado antes de atualizar head",
      "visual": {
        "etapas": [
          {
            "titulo": "Alocar",
            "detalhe": "Crie novo e confira se malloc não devolveu NULL."
          },
          {
            "titulo": "Ligar",
            "detalhe": "Faça novo->prox apontar para o antigo head."
          },
          {
            "titulo": "Atualizar",
            "detalhe": "Faça head apontar para novo."
          }
        ]
      },
      "clips": [
        {
          "speech": "Para inserir no início, aloque o nó e confira o retorno de malóque. Depois ligue próx ao antigo head e, por último, redirecione head para o novo nó.",
          "durationSeconds": 11,
          "avatarLive": true,
          "card": {
            "titulo": "Inserção no início",
            "itens": [
              "Alocar e testar",
              "Ligação primeiro",
              "head por último"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Crie novo com malloc",
              "nota": "Falha pode devolver NULL",
              "item": 0
            },
            {
              "t": 5.2,
              "pose": "point",
              "text": "novo seta próx para head",
              "nota": "Preserva o antigo primeiro nó",
              "item": 1
            },
            {
              "t": 10.1,
              "pose": "wave",
              "text": "Redirecione head",
              "nota": "Novo passa a ser o início",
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
      "fase": "implementacao",
      "title": "Implementação da inserção no início",
      "layout": "codigo",
      "body": "A função devolve o novo ponteiro head",
      "visual": {
        "linguagem": "c",
        "trecho": "No* inserir_inicio(No *head, int valor) {\n    No *novo = (No*) malloc(sizeof(No));\n    if (novo == NULL) return head;\n\n    novo->info = valor;\n    novo->prox = head;\n    return novo;\n}",
        "explicacao": "Se a alocação falhar, preserve head. Caso contrário, ligue primeiro e devolva o novo início."
      },
      "clips": [
        {
          "speech": "A função recebe head e o valor. Se malóque falhar, ela devolve o mesmo head. Caso contrário, grava o valor, liga próx ao início antigo e devolve novo como novo head.",
          "durationSeconds": 13,
          "avatarLive": true,
          "card": {
            "titulo": "Função inserir_inicio",
            "itens": [
              "Alocar",
              "Gravar",
              "Retornar novo head"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Teste o retorno de malloc",
              "nota": "Não avance com ponteiro nulo",
              "item": 0,
              "linhas": [
                2,
                3
              ]
            },
            {
              "t": 5.2,
              "pose": "point",
              "text": "Grave info e ligue prox",
              "nota": "Preserve o antigo começo",
              "item": 1,
              "linhas": [
                5,
                6
              ]
            },
            {
              "t": 10.6,
              "pose": "wave",
              "text": "Devolva novo como head",
              "nota": "Quem chama atualiza head",
              "item": 2,
              "linhas": [
                7,
                7
              ]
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
      "title": "Inserir após um nó exige duas ligações",
      "layout": "processo",
      "body": "Salve o sucessor antes de sobrescrever ant",
      "visual": {
        "etapas": [
          {
            "titulo": "Primeiro elo",
            "detalhe": "novo->prox = ant->prox."
          },
          {
            "titulo": "Segundo elo",
            "detalhe": "ant->prox = novo."
          },
          {
            "titulo": "Resultado",
            "detalhe": "O antigo sucessor continua ligado depois de novo."
          }
        ]
      },
      "clips": [
        {
          "speech": "Ao inserir depois de um nó conhecido, faça novo próx apontar primeiro para o antigo sucessor. Só depois sobrescreva ant próx com novo. Essa ordem preserva o restante da lista.",
          "durationSeconds": 13,
          "avatarLive": true,
          "card": {
            "titulo": "Ordem das atribuições",
            "itens": [
              "Novo aponta para sucessor",
              "Ant aponta para novo",
              "Não perca a sublista"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Salve o antigo sucessor",
              "nota": "novo seta próx igual a ant próx",
              "item": 0
            },
            {
              "t": 5.2,
              "pose": "point",
              "text": "Agora ligue ant a novo",
              "nota": "Sobrescrever ant agora é seguro",
              "item": 1
            },
            {
              "t": 10.1,
              "pose": "think",
              "text": "Sem essa ordem, dá perda ou ciclo",
              "nota": "Ordem é parte da integridade",
              "item": 2
            }
          ],
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json"
        }
      ],
      "durationSeconds": 13
    },
    {
      "id": "s09",
      "fase": "implementacao",
      "title": "Busca compara até encontrar ou chegar ao fim",
      "layout": "codigo",
      "body": "Percurso com atual desde head",
      "visual": {
        "linguagem": "c",
        "trecho": "No* buscar(No *head, int valor) {\n    No *atual = head;\n\n    while (atual != NULL) {\n        if (atual->info == valor) return atual;\n        atual = atual->prox;\n    }\n    return NULL;\n}",
        "explicacao": "A busca devolve o nó encontrado ou NULL quando percorreu toda a lista sem encontrar o valor."
      },
      "clips": [
        {
          "speech": "A busca começa em head e avança por atual. Cada nó compara seu info com o valor procurado. Ao encontrar, devolve atual; ao chegar em nul, devolve nul.",
          "durationSeconds": 12,
          "avatarLive": true,
          "card": {
            "titulo": "Função buscar",
            "itens": [
              "Começar em head",
              "Comparar info",
              "Devolver nó ou NULL"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "atual começa em head",
              "nota": "Preserve o início da lista",
              "item": 0,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 5.1,
              "pose": "point",
              "text": "Compare o dado em cada nó",
              "nota": "Termine ao encontrar",
              "item": 1,
              "linhas": [
                4,
                5
              ]
            },
            {
              "t": 10.3,
              "pose": "think",
              "text": "Chegou em NULL: não encontrou",
              "nota": "Devolva NULL",
              "item": 2,
              "linhas": [
                6,
                7
              ]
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
      "fase": "implementacao",
      "title": "Remover precisa ligar o antecessor",
      "layout": "codigo",
      "body": "Mantenha ant atualizado e libere apenas o nó removido",
      "visual": {
        "linguagem": "c",
        "trecho": "No* remover(No *head, int valor) {\n    No *ant = NULL;\n    No *atual = head;\n\n    while (atual != NULL && atual->info != valor) {\n        ant = atual;\n        atual = atual->prox;\n    }\n    if (atual == NULL) return head;\n\n    if (ant == NULL) head = atual->prox;\n    else ant->prox = atual->prox;\n\n    free(atual);\n    return head;\n}",
        "explicacao": "Remover o primeiro exige avançar head. Nos demais nós, ant->prox deve substituir atual pelo sucessor."
      },
      "clips": [
        {
          "speech": "Na remoção, atual procura o valor e ant acompanha o nó anterior. Se não encontrar, devolve o mesmo head. No primeiro nó, head avança. Nos demais, ant próx pula atual. Por fim, liberamos atual.",
          "durationSeconds": 17,
          "avatarLive": true,
          "card": {
            "titulo": "Função remover",
            "itens": [
              "Rastrear atual e ant",
              "Ligar ao redor de atual",
              "Liberar só o nó removido"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Encontre atual e ant",
              "nota": "Percorra até o valor ou NULL",
              "item": 0,
              "linhas": [
                2,
                8
              ]
            },
            {
              "t": 5.7,
              "pose": "point",
              "text": "Atualize head ou ant",
              "nota": "Pule o nó removido",
              "item": 1,
              "linhas": [
                10,
                11
              ]
            },
            {
              "t": 11.1,
              "pose": "think",
              "text": "Libere atual com free",
              "nota": "Não perca o novo encadeamento",
              "item": 2,
              "linhas": [
                13,
                14
              ]
            }
          ],
          "audio": "audio/s10-c1.mp3",
          "words": "audio/s10-c1.words.json"
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s11",
      "fase": "analise",
      "title": "Os custos dependem do acesso",
      "layout": "comparativo",
      "body": "Lista encadeada não oferece acesso direto por índice",
      "visual": {
        "colunas": [
          "Operação",
          "Custo",
          "Motivo"
        ],
        "linhas": [
          [
            "Inserir no início",
            "O(1)",
            "Liga novo ao head"
          ],
          [
            "Remover no início",
            "O(1)",
            "Avança head e libera"
          ],
          [
            "Acessar por índice",
            "O(n)",
            "Percorre desde head"
          ],
          [
            "Buscar por valor",
            "O(n)",
            "Compara até encontrar"
          ],
          [
            "Inserir ou remover no fim",
            "O(n)",
            "Percorre até o último"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Inserir ou remover no início pode ser ordem de um, porque não percorremos a lista. Acesso por índice e busca são ordem de ene. Inserir ou remover no fim também é linear quando mantemos apenas head.",
          "durationSeconds": 14,
          "avatarLive": true,
          "card": {
            "titulo": "Complexidade",
            "itens": [
              "Início: O de um",
              "Índice e busca: O de ene",
              "Fim sem tail: O de ene"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Operações no início são constantes",
              "nota": "Não percorrem todos os nós",
              "item": 0,
              "linhas": [
                2,
                3
              ]
            },
            {
              "t": 5.3,
              "pose": "point",
              "text": "Índice exige percurso desde head",
              "nota": "Não há endereços contíguos",
              "item": 1,
              "linhas": [
                4,
                5
              ]
            },
            {
              "t": 10.8,
              "pose": "think",
              "text": "Fim exige caminhar até NULL",
              "nota": "Um ponteiro tail mudaria isso",
              "item": 2,
              "linhas": [
                6,
                6
              ]
            }
          ],
          "audio": "audio/s11-c1.mp3",
          "words": "audio/s11-c1.words.json"
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s12",
      "fase": "pratica",
      "title": "Confira a integridade dos ponteiros",
      "layout": "quiz",
      "body": "Escolha a sequência correta",
      "visual": {
        "pergunta": "Ao inserir novo logo após ant, qual sequência preserva o restante da lista?",
        "opcoes": [
          {
            "texto": "novo->prox = ant->prox; ant->prox = novo.",
            "correta": true
          },
          {
            "texto": "ant->prox = novo; novo->prox = ant->prox.",
            "correta": false
          },
          {
            "texto": "head = novo; novo->prox = NULL.",
            "correta": false
          }
        ],
        "dica": "Ligue o novo ao antigo sucessor antes de substituir ant->prox.",
        "explicacao": "A primeira atribuição salva o caminho seguinte em novo->prox. Só depois ant passa a apontar para novo."
      },
      "clips": [
        {
          "speech": "Antes de terminar, escolha a sequência que preserva o antigo sucessor de ant. Qual alternativa liga novo ao restante da lista antes de alterar ant?",
          "durationSeconds": 11,
          "avatarLive": true,
          "card": {
            "titulo": "Atenção à ordem",
            "itens": [
              "Preserve o sucessor",
              "Ligue novo",
              "Evite ciclo ou perda"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Observe o ponteiro ant",
              "nota": "Seu campo prox será sobrescrito",
              "item": 0
            },
            {
              "t": 4.4,
              "pose": "point",
              "text": "Salve o antigo sucessor em novo",
              "nota": "A primeira atribuição é decisiva",
              "item": 1
            },
            {
              "t": 8.8,
              "pose": "wave",
              "text": "Escolha a sequência correta",
              "nota": "Depois confira a explicação",
              "item": 2
            }
          ],
          "audio": "audio/s12-c1.mp3",
          "words": "audio/s12-c1.words.json"
        }
      ],
      "durationSeconds": 11
    }
  ]
}
```
