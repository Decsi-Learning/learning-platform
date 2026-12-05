```aula-narrada
{
  "tema": "Fila encadeada",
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
      "inicio": "início",
      "fim": "fim"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "Do vetor circular aos nós",
      "layout": "gancho",
      "body": "Fila encadeada · Memória dinâmica",
      "visual": {
        "cenario": "A fila circular reutiliza posições, mas ainda tem capacidade MAX. Nós alocados dinamicamente permitem crescer conforme a memória disponível.",
        "objetivos": [
          "Manter ponteiros inicio e fim",
          "Enfileirar sem percorrer",
          "Tratar casos de fila vazia",
          "Liberar os nós removidos"
        ]
      },
      "clips": [
        {
          "speech": "Na aula anterior, o vetor circular evitou deslocamentos, mas ainda tinha capacidade MAX. Agora vamos usar nós dinâmicos. Como fila insere no fim e remove no início, precisamos guardar os dois extremos.",
          "durationSeconds": 15,
          "avatarLive": true,
          "card": {
            "titulo": "Dois extremos acessíveis",
            "itens": [
              "Vetor tem MAX",
              "Nós alocados sob demanda",
              "inicio e fim"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A capacidade MAX permanece fixa",
              "nota": "Limite do vetor circular",
              "item": 0
            },
            {
              "t": 5.1,
              "pose": "point",
              "text": "Nós crescem sob demanda",
              "nota": "Alocação dinâmica",
              "item": 1
            },
            {
              "t": 10.2,
              "pose": "think",
              "text": "A fila precisa de dois ponteiros",
              "nota": "Início e fim",
              "item": 2
            }
          ],
          "audio": "audio/s01-c1.mp3",
          "words": "audio/s01-c1.words.json"
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s02",
      "fase": "conceito",
      "title": "Início e fim apontam os extremos",
      "layout": "diagrama",
      "body": "Enfileire pelo fim e desenfileire pelo início",
      "visual": {
        "figura": "img/fila-encadeada.svg",
        "legenda": "inicio aponta para a frente; fim aponta para o último nó."
      },
      "clips": [
        {
          "speech": "Início aponta para a frente da fila; fim aponta para o último nó. Ao enfileirar, ligamos o novo nó depois de fim. Ao desenfileirar, removemos o nó de início.",
          "durationSeconds": 12,
          "avatarLive": true,
          "card": {
            "titulo": "Os dois ponteiros",
            "itens": [
              "inicio: frente",
              "fim: último nó",
              "Entrada e saída separadas"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "inicio aponta para a frente",
              "nota": "Primeiro elemento a sair",
              "item": 0
            },
            {
              "t": 4.3,
              "pose": "point",
              "text": "fim aponta para o último",
              "nota": "Ponto de inserção direto",
              "item": 1
            },
            {
              "t": 8.6,
              "pose": "wave",
              "text": "Insira atrás; remova à frente",
              "nota": "Mantém FIFO",
              "item": 2
            }
          ],
          "audio": "audio/s02-c1.mp3",
          "words": "audio/s02-c1.words.json"
        }
      ],
      "durationSeconds": 12
    },
    {
      "id": "s03",
      "fase": "implementacao",
      "title": "Cada nó aponta para o seguinte",
      "layout": "codigo",
      "body": "inicio e fim pertencem à estrutura Fila",
      "visual": {
        "linguagem": "c",
        "trecho": "typedef struct No {\n    int info;\n    struct No *prox;\n} No;\n\ntypedef struct {\n    No *inicio;\n    No *fim;\n    int tamanho;\n} Fila;",
        "explicacao": "No guarda o dado e o próximo endereço. Fila mantém os ponteiros dos dois extremos e o tamanho."
      },
      "clips": [
        {
          "speech": "O nó guarda o valor e um ponteiro próx. A estrutura Fila acompanha início, fim e tamanho. Quando a fila está vazia, início e fim valem nul.",
          "durationSeconds": 11,
          "avatarLive": true,
          "card": {
            "titulo": "Representação em C",
            "itens": [
              "No guarda info",
              "prox encadeia",
              "inicio e fim"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "No armazena info",
              "nota": "Dado da fila",
              "item": 0,
              "linhas": [
                1,
                4
              ]
            },
            {
              "t": 4,
              "pose": "point",
              "text": "prox conecta os nós",
              "nota": "Próximo elemento",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 8,
              "pose": "point",
              "text": "Fila guarda os extremos",
              "nota": "E o contador tamanho",
              "item": 2,
              "linhas": [
                6,
                10
              ]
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
      "fase": "implementacao",
      "title": "Enfileirar liga ao fim atual",
      "layout": "codigo",
      "body": "A fila vazia precisa definir os dois extremos",
      "visual": {
        "linguagem": "c",
        "trecho": "int enfileira(Fila *f, int x) {\n    No *novo = malloc(sizeof(No));\n    if (novo == NULL) return 0;\n    novo->info = x;\n    novo->prox = NULL;\n    if (f->fim == NULL) f->inicio = novo;\n    else f->fim->prox = novo;\n    f->fim = novo;\n    f->tamanho++;\n    return 1;\n}",
        "explicacao": "Se a fila estava vazia, novo é início e fim. Caso contrário, o antigo fim aponta para novo; depois, fim é atualizado."
      },
      "clips": [
        {
          "speech": "Alocamos novo e verificamos a falha. Se fim for nul, a fila estava vazia e novo também será início. Senão, o fim antigo aponta para ele. Atualize fim e o tamanho.",
          "durationSeconds": 14,
          "avatarLive": true,
          "card": {
            "titulo": "Operação enfileira",
            "itens": [
              "Alocar e conferir",
              "Tratar fila vazia",
              "Atualizar fim"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Confira malloc",
              "nota": "Falha não altera a fila",
              "item": 0,
              "linhas": [
                2,
                3
              ]
            },
            {
              "t": 5.1,
              "pose": "think",
              "text": "Fila vazia: início também é novo",
              "nota": "Um único nó tem dois papéis",
              "item": 1,
              "linhas": [
                6,
                6
              ]
            },
            {
              "t": 10.2,
              "pose": "point",
              "text": "Conecte e atualize fim",
              "nota": "Sem percorrer a lista",
              "item": 2,
              "linhas": [
                7,
                9
              ]
            }
          ],
          "audio": "audio/s04-c1.mp3",
          "words": "audio/s04-c1.words.json"
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s05",
      "fase": "implementacao",
      "title": "Desenfileirar também corrige fim",
      "layout": "codigo",
      "body": "Ao remover o único nó, a fila fica vazia",
      "visual": {
        "linguagem": "c",
        "trecho": "int desenfileira(Fila *f, int *x) {\n    if (f->inicio == NULL) return 0;\n    No *remover = f->inicio;\n    *x = remover->info;\n    f->inicio = remover->prox;\n    if (f->inicio == NULL) f->fim = NULL;\n    free(remover);\n    f->tamanho--;\n    return 1;\n}",
        "explicacao": "Depois de avançar início, se ele ficou NULL, fim também deve voltar a NULL antes de a fila ser reutilizada."
      },
      "clips": [
        {
          "speech": "Se início for nul, não há elemento e ocorre underflow. Caso contrário, guarde o dado, avance início e, se a fila ficou vazia, redefina fim para nul. Só então libere o nó.",
          "durationSeconds": 14,
          "avatarLive": true,
          "card": {
            "titulo": "Remoção e caso vazio",
            "itens": [
              "Evite underflow",
              "Avance inicio",
              "Redefina fim se vazia"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Sem início, não há remoção",
              "nota": "Underflow",
              "item": 0,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 5.3,
              "pose": "point",
              "text": "Avance para o próximo nó",
              "nota": "Guarde o valor primeiro",
              "item": 1,
              "linhas": [
                3,
                5
              ]
            },
            {
              "t": 10.7,
              "pose": "point",
              "text": "Fila vazia: fim também é NULL",
              "nota": "Depois libere remover",
              "item": 2,
              "linhas": [
                6,
                7
              ]
            }
          ],
          "audio": "audio/s05-c1.mp3",
          "words": "audio/s05-c1.words.json"
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s06",
      "fase": "analise",
      "title": "Dois ponteiros mantêm enfileira constante",
      "layout": "comparativo",
      "body": "Acesso direto ao início e ao fim",
      "visual": {
        "colunas": [
          "Característica",
          "Circular por vetor",
          "Encadeada"
        ],
        "linhas": [
          [
            "Capacidade",
            "Fixa em MAX",
            "Depende da memória"
          ],
          [
            "Enfileirar / desenfileirar",
            "O(1)",
            "O(1)"
          ],
          [
            "Controle",
            "inicio e n",
            "inicio e fim"
          ],
          [
            "Cuidado",
            "Overflow",
            "malloc, free e fila vazia"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Com início e fim, enfileirar e desenfileirar custam ordem de um. O vetor circular tem capacidade MAX; a versão encadeada cresce com nós, mas exige conferir malloc, liberar memória e manter os dois extremos coerentes.",
          "durationSeconds": 15,
          "avatarLive": true,
          "card": {
            "titulo": "Compare as versões",
            "itens": [
              "Ambas são O de um",
              "Vetor tem MAX",
              "Nós exigem gerenciamento"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Acesso direto aos dois extremos",
              "nota": "Operações em O(1)",
              "item": 0,
              "linhas": [
                2,
                3
              ]
            },
            {
              "t": 5.3,
              "pose": "think",
              "text": "Vetor tem capacidade fixa",
              "nota": "MAX posições",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 10.7,
              "pose": "point",
              "text": "Encadeada gerencia memória",
              "nota": "malloc, free e extremos",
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
      "title": "Atualize os dois extremos",
      "layout": "quiz",
      "body": "Remova o único elemento da fila encadeada",
      "visual": {
        "pergunta": "Além de liberar o nó, o que fazer ao desenfileirar o último elemento?",
        "opcoes": [
          {
            "texto": "Definir fim como NULL quando inicio ficar NULL.",
            "correta": true
          },
          {
            "texto": "Deixar fim apontando para o nó removido.",
            "correta": false
          },
          {
            "texto": "Fazer fim apontar para o início antigo.",
            "correta": false
          }
        ],
        "dica": "Em fila vazia, nenhum dos dois ponteiros pode apontar para um nó liberado.",
        "explicacao": "Quando início fica NULL, fim também deve ser NULL. Caso contrário, ele aponta para memória já liberada."
      },
      "clips": [
        {
          "speech": "Imagine que resta apenas um nó. Ao removê-lo, início passa a nul. Qual ajuste impede que fim continue apontando para a memória liberada?",
          "durationSeconds": 11,
          "avatarLive": true,
          "card": {
            "titulo": "Caso de um elemento",
            "itens": [
              "Remova o nó",
              "inicio passa a NULL",
              "Corrija fim"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Há somente um nó",
              "nota": "inicio e fim apontam para ele",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "inicio fica NULL",
              "nota": "A fila está vazia",
              "item": 1
            },
            {
              "t": 8,
              "pose": "wave",
              "text": "Faça fim também NULL",
              "nota": "Evite ponteiro inválido",
              "item": 2
            }
          ],
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json"
        }
      ],
      "durationSeconds": 11
    },
    {
      "id": "s08",
      "fase": "sintese",
      "title": "A fila encadeada preserva FIFO",
      "layout": "recap",
      "body": "Fila encadeada · Síntese",
      "visual": {
        "pontos": [
          "inicio aponta para a frente e fim para o último nó.",
          "Enfileirar liga após fim; desenfileirar avança início.",
          "Fila vazia significa inicio e fim NULL.",
          "Agora, aplique FIFO a busca em largura e outros cenários."
        ]
      },
      "clips": [
        {
          "speech": "Início e fim dão acesso direto às duas pontas. Enfileire após fim, remova de início e mantenha ambos nul quando vazia. Agora vamos ver como FIFO organiza buscas e tarefas reais.",
          "durationSeconds": 13,
          "avatarLive": true,
          "card": {
            "titulo": "Próximo passo",
            "itens": [
              "Extremos diretos",
              "Casos vazios",
              "Aplicações FIFO"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "inicio e fim guardam extremos",
              "nota": "Acesso sem percurso",
              "item": 0
            },
            {
              "t": 5,
              "pose": "think",
              "text": "Fila vazia: ambos NULL",
              "nota": "Consistência dos ponteiros",
              "item": 1
            },
            {
              "t": 10,
              "pose": "wave",
              "text": "Agora, aplicações FIFO",
              "nota": "Busca em largura e tarefas",
              "item": 2
            }
          ],
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json"
        }
      ],
      "durationSeconds": 13
    }
  ]
}
```
