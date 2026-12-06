```aula-narrada
{
  "tema": "Tipos Abstratos de Dados (TADs)",
  "config": {
    "personagem": "Professor AEDS 1",
    "arquitetura": "avatarLive",
    "maxSlides": 30,
    "charsPorSegundo": 14.5,
    "duracaoAlvoClipe": 24,
    "glossarioPronuncia": {
      "AEDS 1": "AEDS um",
      "TAD": "tá de",
      "TADs": "tá des",
      "LIFO": "laifo",
      "FIFO": "faifo",
      "O(1)": "ó de um"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "conceito",
      "title": "O que vamos estudar",
      "layout": "gancho",
      "body": "Módulo 1 · Fundamentos dos TADs",
      "visual": {
        "cenario": "Como modelar um atendimento por ordem de chegada?",
        "objetivos": [
          "Definir TADs",
          "Reconhecer operações",
          "Comparar implementações"
        ]
      },
      "clips": [
        {
          "speech": "Imagine um sistema de atendimento. Antes de escolher como guardar os dados, precisamos decidir como as pessoas serão atendidas. Nesta aula vamos aprender a especificar tipos abstratos de dados, reconhecer suas operações e comparar implementações sem confundir o comportamento com a representação interna.",
          "durationSeconds": 20,
          "avatarLive": true,
          "audio": "audio/s01-c1.mp3",
          "words": "audio/s01-c1.words.json",
          "card": {
            "titulo": "O que vamos estudar",
            "itens": [
              "Comportamento",
              "Interface e contrato",
              "Implementações"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Comportamento",
              "nota": "Imagine um sistema de atendimento.",
              "item": 0
            },
            {
              "t": 7,
              "pose": "think",
              "text": "Interface e contrato",
              "nota": "Antes de escolher como guardar os dados, precisamos decidir como as pessoas serão atendidas.",
              "item": 1
            },
            {
              "t": 14,
              "pose": "wave",
              "text": "Implementações",
              "nota": "Nesta aula vamos aprender a especificar tipos abstratos de dados, reconhecer suas operações e comparar implementações sem confundir o comportamento com a representação interna.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 20
    },
    {
      "id": "s02",
      "fase": "conceito",
      "title": "O que é um TAD?",
      "layout": "conceito",
      "body": "Módulo 1 · Fundamentos dos TADs",
      "visual": {
        "pontos": [
          "Valores",
          "Operações",
          "Regras de comportamento"
        ],
        "destaque": "Regras de comportamento"
      },
      "clips": [
        {
          "speech": "Um tipo abstrato de dados especifica um conjunto de valores e as operações permitidas sobre esses valores. Também estabelece regras para o comportamento dessas operações. A palavra abstrato indica que não precisamos escolher uma representação concreta para definir o tipo.",
          "durationSeconds": 18,
          "avatarLive": true,
          "audio": "audio/s02-c1.mp3",
          "words": "audio/s02-c1.words.json",
          "card": {
            "titulo": "O que é um TAD?",
            "itens": [
              "Valores",
              "Operações",
              "Regras de comportamento"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Valores",
              "nota": "Um tipo abstrato de dados especifica um conjunto de valores e as operações permitidas sobre esses valores.",
              "item": 0
            },
            {
              "t": 6.3,
              "pose": "think",
              "text": "Operações",
              "nota": "Também estabelece regras para o comportamento dessas operações.",
              "item": 1
            },
            {
              "t": 12.5,
              "pose": "wave",
              "text": "Regras de comportamento",
              "nota": "A palavra abstrato indica que não precisamos escolher uma representação concreta para definir o tipo.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 18
    },
    {
      "id": "s03",
      "fase": "conceito",
      "title": "Operações de uma pilha",
      "layout": "conceito",
      "body": "Módulo 1 · Fundamentos dos TADs",
      "visual": {
        "pontos": [
          "criar e estaVazia",
          "empilhar e desempilhar",
          "topo sem remoção"
        ],
        "destaque": "topo sem remoção"
      },
      "clips": [
        {
          "speech": "Uma pilha de inteiros pode oferecer operações para criar uma pilha vazia, verificar se ela está vazia, inserir e retirar elementos pelo topo. Consultar o topo não remove o elemento. O contrato também deve esclarecer como tratar uma tentativa de consultar ou retirar de uma pilha vazia.",
          "durationSeconds": 19,
          "avatarLive": true,
          "audio": "audio/s03-c1.mp3",
          "words": "audio/s03-c1.words.json",
          "card": {
            "titulo": "Operações de uma pilha",
            "itens": [
              "criar e estaVazia",
              "empilhar e desempilhar",
              "topo sem remoção"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "criar e estaVazia",
              "nota": "Uma pilha de inteiros pode oferecer operações para criar uma pilha vazia, verificar se ela está vazia, inserir e retirar elementos pelo topo.",
              "item": 0
            },
            {
              "t": 6.6,
              "pose": "think",
              "text": "empilhar e desempilhar",
              "nota": "Consultar o topo não remove o elemento.",
              "item": 1
            },
            {
              "t": 13.1,
              "pose": "wave",
              "text": "topo sem remoção",
              "nota": "O contrato também deve esclarecer como tratar uma tentativa de consultar ou retirar de uma pilha vazia.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 19
    },
    {
      "id": "s04",
      "fase": "conceito",
      "title": "Abstração e representação",
      "layout": "conceito",
      "body": "Módulo 1 · Fundamentos dos TADs",
      "visual": {
        "pontos": [
          "TAD: o que faz",
          "Estrutura: como armazena",
          "Mesmo contrato"
        ],
        "destaque": "Mesmo contrato"
      },
      "clips": [
        {
          "speech": "O tipo abstrato descreve o comportamento lógico. A estrutura de dados é a organização concreta utilizada na memória. Uma pilha pode ser implementada com vetor ou lista encadeada. Se ambas preservam as mesmas regras, podem realizar o mesmo tipo abstrato.",
          "durationSeconds": 18,
          "avatarLive": true,
          "audio": "audio/s04-c1.mp3",
          "words": "audio/s04-c1.words.json",
          "card": {
            "titulo": "Abstração e representação",
            "itens": [
              "TAD: o que faz",
              "Estrutura: como armazena",
              "Mesmo contrato"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "TAD: o que faz",
              "nota": "O tipo abstrato descreve o comportamento lógico.",
              "item": 0
            },
            {
              "t": 5.8,
              "pose": "think",
              "text": "Estrutura: como armazena",
              "nota": "A estrutura de dados é a organização concreta utilizada na memória.",
              "item": 1
            },
            {
              "t": 11.6,
              "pose": "wave",
              "text": "Mesmo contrato",
              "nota": "Uma pilha pode ser implementada com vetor ou lista encadeada.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 18
    },
    {
      "id": "s05",
      "fase": "conceito",
      "title": "Por que usar TADs?",
      "layout": "conceito",
      "body": "Módulo 1 · Fundamentos dos TADs",
      "visual": {
        "pontos": [
          "Menor acoplamento",
          "Organização modular",
          "Testes isolados"
        ],
        "destaque": "Testes isolados"
      },
      "clips": [
        {
          "speech": "Separar comportamento e implementação reduz a dependência do código cliente em relação aos detalhes internos. Isso facilita a organização em módulos, a realização de testes isolados e a troca de representação quando o contrato é preservado. Primeiro raciocinamos sobre o problema, depois escrevemos o código.",
          "durationSeconds": 20,
          "avatarLive": true,
          "audio": "audio/s05-c1.mp3",
          "words": "audio/s05-c1.words.json",
          "card": {
            "titulo": "Por que usar TADs?",
            "itens": [
              "Menor acoplamento",
              "Organização modular",
              "Testes isolados"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Menor acoplamento",
              "nota": "Separar comportamento e implementação reduz a dependência do código cliente em relação aos detalhes internos.",
              "item": 0
            },
            {
              "t": 7.1,
              "pose": "think",
              "text": "Organização modular",
              "nota": "Isso facilita a organização em módulos, a realização de testes isolados e a troca de representação quando o contrato é preservado.",
              "item": 1
            },
            {
              "t": 14.1,
              "pose": "wave",
              "text": "Testes isolados",
              "nota": "Primeiro raciocinamos sobre o problema, depois escrevemos o código.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 20
    },
    {
      "id": "s06",
      "fase": "pratica",
      "title": "Desafio do módulo",
      "layout": "quiz",
      "body": "Módulo 1 · Fundamentos dos TADs",
      "visual": {
        "pergunta": "Um programa consulta o topo de uma pilha sem saber como ela armazena os dados. De que depende esse programa?",
        "opcoes": [
          {
            "texto": "Do endereço de cada nó",
            "correta": false,
            "feedback": "Reveja as regras apresentadas no módulo."
          },
          {
            "texto": "Do contrato da pilha",
            "correta": true,
            "feedback": "O programa depende do contrato da pilha, que descreve as operações e suas regras. Ele não precisa conhecer endereços de nós ou detalhes de armazenamento."
          },
          {
            "texto": "Da capacidade física do vetor",
            "correta": false,
            "feedback": "Reveja as regras apresentadas no módulo."
          }
        ],
        "dica": "Considere o comportamento e as operações.",
        "explicacao": "O programa depende do contrato da pilha, que descreve as operações e suas regras. Ele não precisa conhecer endereços de nós ou detalhes de armazenamento."
      },
      "motivoClipeExtra": "Pausa para resposta e comentário do professor.",
      "clips": [
        {
          "speech": "Agora é sua vez. Analise a situação apresentada e escolha a alternativa que melhor representa o conceito estudado. Vou pausar para você responder.",
          "durationSeconds": 11,
          "avatarLive": true,
          "audio": "audio/s06-c1.mp3",
          "words": "audio/s06-c1.words.json",
          "card": {
            "titulo": "Desafio do módulo",
            "itens": [
              "Leia a questão",
              "Escolha uma alternativa"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Leia a questão",
              "nota": "Agora é sua vez.",
              "item": 0
            },
            {
              "t": 5,
              "pose": "think",
              "text": "Escolha uma alternativa",
              "nota": "Analise a situação apresentada e escolha a alternativa que melhor representa o conceito estudado.",
              "item": 1
            }
          ],
          "pausa": true
        },
        {
          "speech": "O programa depende do contrato da pilha, que descreve as operações e suas regras. Ele não precisa conhecer endereços de nós ou detalhes de armazenamento.",
          "durationSeconds": 10,
          "avatarLive": true,
          "audio": "audio/s06-c2.mp3",
          "words": "audio/s06-c2.words.json",
          "card": {
            "titulo": "Gabarito comentado",
            "itens": [
              "Do contrato da pilha",
              "Revise o conceito"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Do contrato da pilha",
              "nota": "O programa depende do contrato da pilha, que descreve as operações e suas regras.",
              "item": 0
            },
            {
              "t": 5.3,
              "pose": "think",
              "text": "Revise o conceito",
              "nota": "Ele não precisa conhecer endereços de nós ou detalhes de armazenamento.",
              "item": 1
            }
          ]
        }
      ],
      "durationSeconds": 21
    },
    {
      "id": "s07",
      "fase": "conceito",
      "title": "Do problema ao contrato",
      "layout": "conceito",
      "body": "Módulo 2 · Especificação e interface",
      "visual": {
        "pontos": [
          "Identificar dados",
          "Identificar operações",
          "Documentar regras"
        ],
        "destaque": "Documentar regras"
      },
      "clips": [
        {
          "speech": "Projetar um tipo abstrato começa pela compreensão do problema. Identificamos os dados manipulados, as ações necessárias e as regras que precisam ser respeitadas. A especificação pode ser escrita em linguagem natural, tabelas ou pseudocódigo. Ela descreve entradas, resultados e comportamento.",
          "durationSeconds": 21,
          "avatarLive": true,
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json",
          "card": {
            "titulo": "Do problema ao contrato",
            "itens": [
              "Identificar dados",
              "Identificar operações",
              "Documentar regras"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Identificar dados",
              "nota": "Projetar um tipo abstrato começa pela compreensão do problema.",
              "item": 0
            },
            {
              "t": 6.7,
              "pose": "think",
              "text": "Identificar operações",
              "nota": "Identificamos os dados manipulados, as ações necessárias e as regras que precisam ser respeitadas.",
              "item": 1
            },
            {
              "t": 13.4,
              "pose": "wave",
              "text": "Documentar regras",
              "nota": "A especificação pode ser escrita em linguagem natural, tabelas ou pseudocódigo.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 21
    },
    {
      "id": "s08",
      "fase": "conceito",
      "title": "Interface de uma fila",
      "layout": "codigo",
      "body": "Módulo 2 · Especificação e interface",
      "visual": {
        "linguagem": "c",
        "trecho": "typedef struct Fila Fila;\nFila *criar(void);\nint enfileirar(Fila *f, int x);\nint desenfileirar(Fila *f, int *x);\nint primeiro(Fila *f, int *x);\nint estaVazia(Fila *f);"
      },
      "clips": [
        {
          "speech": "Este exemplo ilustrativo em C apresenta assinaturas de uma interface de fila de inteiros. O tipo Fila é declarado sem expor seus campos. A operação de remoção usa um ponteiro de saída e um retorno que pode indicar sucesso ou erro, conforme a convenção documentada. O cliente utiliza as funções sem conhecer a representação.",
          "durationSeconds": 22,
          "avatarLive": true,
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json",
          "card": {
            "titulo": "Interface de uma fila",
            "itens": [
              "Tipo opaco",
              "Operações públicas",
              "Representação escondida"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Tipo opaco",
              "nota": "Este exemplo ilustrativo em C apresenta assinaturas de uma interface de fila de inteiros.",
              "item": 0
            },
            {
              "t": 7.4,
              "pose": "think",
              "text": "Operações públicas",
              "nota": "O tipo Fila é declarado sem expor seus campos.",
              "item": 1
            },
            {
              "t": 14.9,
              "pose": "wave",
              "text": "Representação escondida",
              "nota": "A operação de remoção usa um ponteiro de saída e um retorno que pode indicar sucesso ou erro, conforme a convenção documentada.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 22
    },
    {
      "id": "s09",
      "fase": "conceito",
      "title": "Antes e depois da operação",
      "layout": "conceito",
      "body": "Módulo 2 · Especificação e interface",
      "visual": {
        "pontos": [
          "Pré: fila não vazia",
          "Pós: primeiro removido",
          "Erros documentados"
        ],
        "destaque": "Erros documentados"
      },
      "clips": [
        {
          "speech": "Uma pré-condição estabelece o estado necessário antes da operação. Uma pós-condição estabelece o resultado esperado após sua conclusão correta. Para desenfileirar, a fila deve ter um elemento disponível e a primeira ocorrência deve ser retirada e retornada. Chamadas inválidas precisam de tratamento documentado.",
          "durationSeconds": 21,
          "avatarLive": true,
          "audio": "audio/s09-c1.mp3",
          "words": "audio/s09-c1.words.json",
          "card": {
            "titulo": "Antes e depois da operação",
            "itens": [
              "Pré: fila não vazia",
              "Pós: primeiro removido",
              "Erros documentados"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Pré: fila não vazia",
              "nota": "Uma pré-condição estabelece o estado necessário antes da operação.",
              "item": 0
            },
            {
              "t": 7.2,
              "pose": "think",
              "text": "Pós: primeiro removido",
              "nota": "Uma pós-condição estabelece o resultado esperado após sua conclusão correta.",
              "item": 1
            },
            {
              "t": 14.3,
              "pose": "wave",
              "text": "Erros documentados",
              "nota": "Para desenfileirar, a fila deve ter um elemento disponível e a primeira ocorrência deve ser retirada e retornada.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 21
    },
    {
      "id": "s10",
      "fase": "conceito",
      "title": "Encapsulamento e invariantes",
      "layout": "conceito",
      "body": "Módulo 2 · Especificação e interface",
      "visual": {
        "pontos": [
          "Acesso pela interface",
          "Estados válidos",
          "Proteção dos campos"
        ],
        "destaque": "Proteção dos campos"
      },
      "clips": [
        {
          "speech": "O encapsulamento orienta o acesso por meio das operações públicas. Um invariante é uma propriedade que deve valer nos estados válidos da estrutura. Em um vetor circular, os índices e a ocupação devem respeitar a capacidade. Alterar diretamente os campos internos pode quebrar essas regras.",
          "durationSeconds": 20,
          "avatarLive": true,
          "audio": "audio/s10-c1.mp3",
          "words": "audio/s10-c1.words.json",
          "card": {
            "titulo": "Encapsulamento e invariantes",
            "itens": [
              "Acesso pela interface",
              "Estados válidos",
              "Proteção dos campos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Acesso pela interface",
              "nota": "O encapsulamento orienta o acesso por meio das operações públicas.",
              "item": 0
            },
            {
              "t": 6.6,
              "pose": "think",
              "text": "Estados válidos",
              "nota": "Um invariante é uma propriedade que deve valer nos estados válidos da estrutura.",
              "item": 1
            },
            {
              "t": 13.3,
              "pose": "wave",
              "text": "Proteção dos campos",
              "nota": "Em um vetor circular, os índices e a ocupação devem respeitar a capacidade.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 20
    },
    {
      "id": "s11",
      "fase": "conceito",
      "title": "Troca e testes de implementação",
      "layout": "conceito",
      "body": "Módulo 2 · Especificação e interface",
      "visual": {
        "pontos": [
          "Preservar o contrato",
          "Testar FIFO",
          "Testar fila vazia"
        ],
        "destaque": "Testar fila vazia"
      },
      "clips": [
        {
          "speech": "Uma fila pode trocar o vetor circular por uma lista encadeada sem alterar o cliente, se a interface e o comportamento forem preservados. Os testes devem verificar a criação vazia, a inserção, a consulta do primeiro, a ordem de remoção e o tratamento de chamadas sobre a fila vazia.",
          "durationSeconds": 18,
          "avatarLive": true,
          "audio": "audio/s11-c1.mp3",
          "words": "audio/s11-c1.words.json",
          "card": {
            "titulo": "Troca e testes de implementação",
            "itens": [
              "Preservar o contrato",
              "Testar FIFO",
              "Testar fila vazia"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Preservar o contrato",
              "nota": "Uma fila pode trocar o vetor circular por uma lista encadeada sem alterar o cliente, se a interface e o comportamento forem preservados.",
              "item": 0
            },
            {
              "t": 6.5,
              "pose": "think",
              "text": "Testar FIFO",
              "nota": "Os testes devem verificar a criação vazia, a inserção, a consulta do primeiro, a ordem de remoção e o tratamento de chamadas sobre a fila vazia.",
              "item": 1
            },
            {
              "t": 12.9,
              "pose": "wave",
              "text": "Testar fila vazia",
              "nota": "Os testes devem verificar a criação vazia, a inserção, a consulta do primeiro, a ordem de remoção e o tratamento de chamadas sobre a fila vazia.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 18
    },
    {
      "id": "s12",
      "fase": "pratica",
      "title": "Desafio do módulo",
      "layout": "quiz",
      "body": "Módulo 2 · Especificação e interface",
      "visual": {
        "pergunta": "Uma fila circular exige que a ocupação permaneça entre zero e sua capacidade em todos os estados válidos. Que propriedade é essa?",
        "opcoes": [
          {
            "texto": "Pós-condição exclusiva da remoção",
            "correta": false,
            "feedback": "Reveja as regras apresentadas no módulo."
          },
          {
            "texto": "Assinatura de função",
            "correta": false,
            "feedback": "Reveja as regras apresentadas no módulo."
          },
          {
            "texto": "Invariante",
            "correta": true,
            "feedback": "Essa propriedade é um invariante. Ela deve ser preservada nos estados válidos da estrutura, não apenas após uma operação específica."
          }
        ],
        "dica": "Considere o comportamento e as operações.",
        "explicacao": "Essa propriedade é um invariante. Ela deve ser preservada nos estados válidos da estrutura, não apenas após uma operação específica."
      },
      "motivoClipeExtra": "Pausa para resposta e comentário do professor.",
      "clips": [
        {
          "speech": "Agora é sua vez. Analise a situação apresentada e escolha a alternativa que melhor representa o conceito estudado. Vou pausar para você responder.",
          "durationSeconds": 11,
          "avatarLive": true,
          "audio": "audio/s12-c1.mp3",
          "words": "audio/s12-c1.words.json",
          "card": {
            "titulo": "Desafio do módulo",
            "itens": [
              "Leia a questão",
              "Escolha uma alternativa"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Leia a questão",
              "nota": "Agora é sua vez.",
              "item": 0
            },
            {
              "t": 5,
              "pose": "think",
              "text": "Escolha uma alternativa",
              "nota": "Analise a situação apresentada e escolha a alternativa que melhor representa o conceito estudado.",
              "item": 1
            }
          ],
          "pausa": true
        },
        {
          "speech": "Essa propriedade é um invariante. Ela deve ser preservada nos estados válidos da estrutura, não apenas após uma operação específica.",
          "durationSeconds": 9,
          "avatarLive": true,
          "audio": "audio/s12-c2.mp3",
          "words": "audio/s12-c2.words.json",
          "card": {
            "titulo": "Gabarito comentado",
            "itens": [
              "Invariante",
              "Revise o conceito"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Invariante",
              "nota": "Essa propriedade é um invariante.",
              "item": 0
            },
            {
              "t": 4.5,
              "pose": "think",
              "text": "Revise o conceito",
              "nota": "Ela deve ser preservada nos estados válidos da estrutura, não apenas após uma operação específica.",
              "item": 1
            }
          ]
        }
      ],
      "durationSeconds": 20
    },
    {
      "id": "s13",
      "fase": "conceito",
      "title": "Pilha: política LIFO",
      "layout": "conceito",
      "body": "Módulo 3 · TADs na prática",
      "visual": {
        "pontos": [
          "Último a entrar",
          "Primeiro a sair",
          "Operações pelo topo"
        ],
        "destaque": "Operações pelo topo"
      },
      "clips": [
        {
          "speech": "A pilha segue a política LIFO: o último elemento inserido é o primeiro removido. Empilhar insere no topo, desempilhar retira do topo e consultar o topo não altera a pilha. Um exemplo de aplicação é o histórico de chamadas de funções durante a execução de um programa.",
          "durationSeconds": 18,
          "avatarLive": true,
          "audio": "audio/s13-c1.mp3",
          "words": "audio/s13-c1.words.json",
          "card": {
            "titulo": "Pilha: política LIFO",
            "itens": [
              "Último a entrar",
              "Primeiro a sair",
              "Operações pelo topo"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Último a entrar",
              "nota": "A pilha segue a política LIFO: o último elemento inserido é o primeiro removido.",
              "item": 0
            },
            {
              "t": 6.1,
              "pose": "think",
              "text": "Primeiro a sair",
              "nota": "Empilhar insere no topo, desempilhar retira do topo e consultar o topo não altera a pilha.",
              "item": 1
            },
            {
              "t": 12.3,
              "pose": "wave",
              "text": "Operações pelo topo",
              "nota": "Um exemplo de aplicação é o histórico de chamadas de funções durante a execução de um programa.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 18
    },
    {
      "id": "s14",
      "fase": "conceito",
      "title": "Exemplo de pilha",
      "layout": "conceito",
      "body": "Módulo 3 · TADs na prática",
      "visual": {
        "pontos": [
          "Empilhar 10, 20, 30",
          "Desempilhar retorna 30",
          "Topo passa a ser 20"
        ],
        "destaque": "Topo passa a ser 20"
      },
      "clips": [
        {
          "speech": "Imagine uma pilha inicialmente vazia. Inserimos dez, vinte e trinta nessa ordem. O topo passa a ser trinta. Ao desempilhar, retiramos trinta e o novo topo é vinte. O resultado depende da regra LIFO, independentemente de a pilha usar vetor ou nós encadeados.",
          "durationSeconds": 19,
          "avatarLive": true,
          "audio": "audio/s14-c1.mp3",
          "words": "audio/s14-c1.words.json",
          "card": {
            "titulo": "Exemplo de pilha",
            "itens": [
              "Empilhar 10, 20, 30",
              "Desempilhar retorna 30",
              "Topo passa a ser 20"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Empilhar 10, 20, 30",
              "nota": "Imagine uma pilha inicialmente vazia.",
              "item": 0
            },
            {
              "t": 5.9,
              "pose": "think",
              "text": "Desempilhar retorna 30",
              "nota": "Inserimos dez, vinte e trinta nessa ordem.",
              "item": 1
            },
            {
              "t": 11.8,
              "pose": "wave",
              "text": "Topo passa a ser 20",
              "nota": "O topo passa a ser trinta.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 19
    },
    {
      "id": "s15",
      "fase": "conceito",
      "title": "Fila: política FIFO",
      "layout": "conceito",
      "body": "Módulo 3 · TADs na prática",
      "visual": {
        "pontos": [
          "Primeiro a entrar",
          "Primeiro a sair",
          "Inserção no final"
        ],
        "destaque": "Inserção no final"
      },
      "clips": [
        {
          "speech": "A fila segue a política FIFO. Enfileirar insere no final, desenfileirar remove e retorna o primeiro, e a operação primeiro consulta a frente sem remover. Um sistema de atendimento por ordem de chegada é um exemplo natural desse comportamento.",
          "durationSeconds": 16,
          "avatarLive": true,
          "audio": "audio/s15-c1.mp3",
          "words": "audio/s15-c1.words.json",
          "card": {
            "titulo": "Fila: política FIFO",
            "itens": [
              "Primeiro a entrar",
              "Primeiro a sair",
              "Inserção no final"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Primeiro a entrar",
              "nota": "A fila segue a política FIFO.",
              "item": 0
            },
            {
              "t": 5.6,
              "pose": "think",
              "text": "Primeiro a sair",
              "nota": "Enfileirar insere no final, desenfileirar remove e retorna o primeiro, e a operação primeiro consulta a frente sem remover.",
              "item": 1
            },
            {
              "t": 11.1,
              "pose": "wave",
              "text": "Inserção no final",
              "nota": "Um sistema de atendimento por ordem de chegada é um exemplo natural desse comportamento.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s16",
      "fase": "conceito",
      "title": "Exemplo de fila",
      "layout": "conceito",
      "body": "Módulo 3 · TADs na prática",
      "visual": {
        "pontos": [
          "Enfileirar 10, 20, 30",
          "Desenfileirar retorna 10",
          "Primeiro passa a ser 20"
        ],
        "destaque": "Primeiro passa a ser 20"
      },
      "clips": [
        {
          "speech": "Começamos com uma fila vazia e inserimos dez, vinte e trinta. A primeira remoção retorna dez, pois ele chegou antes dos demais. Depois disso, vinte passa a ocupar a frente. Compare esse resultado com a pilha: a mesma sequência de inserções produz uma ordem de remoção diferente.",
          "durationSeconds": 20,
          "avatarLive": true,
          "audio": "audio/s16-c1.mp3",
          "words": "audio/s16-c1.words.json",
          "card": {
            "titulo": "Exemplo de fila",
            "itens": [
              "Enfileirar 10, 20, 30",
              "Desenfileirar retorna 10",
              "Primeiro passa a ser 20"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Enfileirar 10, 20, 30",
              "nota": "Começamos com uma fila vazia e inserimos dez, vinte e trinta.",
              "item": 0
            },
            {
              "t": 6.4,
              "pose": "think",
              "text": "Desenfileirar retorna 10",
              "nota": "A primeira remoção retorna dez, pois ele chegou antes dos demais.",
              "item": 1
            },
            {
              "t": 12.8,
              "pose": "wave",
              "text": "Primeiro passa a ser 20",
              "nota": "Depois disso, vinte passa a ocupar a frente.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 20
    },
    {
      "id": "s17",
      "fase": "conceito",
      "title": "Lista: sequência de elementos",
      "layout": "conceito",
      "body": "Módulo 3 · TADs na prática",
      "visual": {
        "pontos": [
          "Inserir por posição",
          "Remover e consultar",
          "Definir índices válidos"
        ],
        "destaque": "Definir índices válidos"
      },
      "clips": [
        {
          "speech": "Uma lista representa uma sequência de elementos. Seu contrato pode permitir inserir, remover e consultar por posição, além de informar o tamanho. É importante definir se os índices começam em zero ou um e como tratar posições inválidas. Vetores e listas encadeadas são possíveis representações.",
          "durationSeconds": 21,
          "avatarLive": true,
          "audio": "audio/s17-c1.mp3",
          "words": "audio/s17-c1.words.json",
          "card": {
            "titulo": "Lista: sequência de elementos",
            "itens": [
              "Inserir por posição",
              "Remover e consultar",
              "Definir índices válidos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Inserir por posição",
              "nota": "Uma lista representa uma sequência de elementos.",
              "item": 0
            },
            {
              "t": 6.8,
              "pose": "think",
              "text": "Remover e consultar",
              "nota": "Seu contrato pode permitir inserir, remover e consultar por posição, além de informar o tamanho.",
              "item": 1
            },
            {
              "t": 13.5,
              "pose": "wave",
              "text": "Definir índices válidos",
              "nota": "É importante definir se os índices começam em zero ou um e como tratar posições inválidas.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 21
    },
    {
      "id": "s18",
      "fase": "conceito",
      "title": "Conjunto: elementos únicos",
      "layout": "conceito",
      "body": "Módulo 3 · TADs na prática",
      "visual": {
        "pontos": [
          "Inserir e remover",
          "Consultar pertinência",
          "União e interseção"
        ],
        "destaque": "União e interseção"
      },
      "clips": [
        {
          "speech": "Um conjunto representa uma coleção sem elementos repetidos. Podemos inserir, remover, verificar se um valor pertence ao conjunto e realizar operações de união e interseção. Inserir novamente um valor já presente não deve criar outra ocorrência, de acordo com a semântica usual.",
          "durationSeconds": 19,
          "avatarLive": true,
          "audio": "audio/s18-c1.mp3",
          "words": "audio/s18-c1.words.json",
          "card": {
            "titulo": "Conjunto: elementos únicos",
            "itens": [
              "Inserir e remover",
              "Consultar pertinência",
              "União e interseção"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Inserir e remover",
              "nota": "Um conjunto representa uma coleção sem elementos repetidos.",
              "item": 0
            },
            {
              "t": 6.4,
              "pose": "think",
              "text": "Consultar pertinência",
              "nota": "Podemos inserir, remover, verificar se um valor pertence ao conjunto e realizar operações de união e interseção.",
              "item": 1
            },
            {
              "t": 12.7,
              "pose": "wave",
              "text": "União e interseção",
              "nota": "Inserir novamente um valor já presente não deve criar outra ocorrência, de acordo com a semântica usual.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 19
    },
    {
      "id": "s19",
      "fase": "conceito",
      "title": "Operações entre conjuntos",
      "layout": "conceito",
      "body": "Módulo 3 · TADs na prática",
      "visual": {
        "pontos": [
          "A = {2, 4}",
          "B = {4, 6}",
          "União: {2, 4, 6}"
        ],
        "destaque": "União: {2, 4, 6}"
      },
      "clips": [
        {
          "speech": "Considere o conjunto A com dois e quatro, e o conjunto B com quatro e seis. A união reúne os elementos dos dois conjuntos sem duplicar o quatro. A interseção contém apenas os elementos comuns, neste caso o quatro. A representação interna não determina esse resultado.",
          "durationSeconds": 19,
          "avatarLive": true,
          "audio": "audio/s19-c1.mp3",
          "words": "audio/s19-c1.words.json",
          "card": {
            "titulo": "Operações entre conjuntos",
            "itens": [
              "A = {2, 4}",
              "B = {4, 6}",
              "União: {2, 4, 6}"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A = {2, 4}",
              "nota": "Considere o conjunto A com dois e quatro, e o conjunto B com quatro e seis.",
              "item": 0
            },
            {
              "t": 6.1,
              "pose": "think",
              "text": "B = {4, 6}",
              "nota": "A união reúne os elementos dos dois conjuntos sem duplicar o quatro.",
              "item": 1
            },
            {
              "t": 12.3,
              "pose": "wave",
              "text": "União: {2, 4, 6}",
              "nota": "A interseção contém apenas os elementos comuns, neste caso o quatro.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 19
    },
    {
      "id": "s20",
      "fase": "conceito",
      "title": "Comparando os quatro TADs",
      "layout": "conceito",
      "body": "Módulo 3 · TADs na prática",
      "visual": {
        "pontos": [
          "Pilha: LIFO",
          "Fila: FIFO",
          "Lista: posições",
          "Conjunto: unicidade"
        ],
        "destaque": "Conjunto: unicidade"
      },
      "clips": [
        {
          "speech": "Escolha o tipo abstrato de acordo com o comportamento necessário. Uma pilha favorece a remoção do último elemento inserido. Uma fila respeita a ordem de chegada. Uma lista mantém uma sequência com posições, e um conjunto representa elementos únicos. Depois avaliamos a implementação.",
          "durationSeconds": 20,
          "avatarLive": true,
          "audio": "audio/s20-c1.mp3",
          "words": "audio/s20-c1.words.json",
          "card": {
            "titulo": "Comparando os quatro TADs",
            "itens": [
              "Pilha: LIFO",
              "Fila: FIFO",
              "Lista: posições",
              "Conjunto: unicidade"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Pilha: LIFO",
              "nota": "Escolha o tipo abstrato de acordo com o comportamento necessário.",
              "item": 0
            },
            {
              "t": 4.9,
              "pose": "think",
              "text": "Fila: FIFO",
              "nota": "Uma pilha favorece a remoção do último elemento inserido.",
              "item": 1
            },
            {
              "t": 9.8,
              "pose": "wave",
              "text": "Lista: posições",
              "nota": "Uma fila respeita a ordem de chegada.",
              "item": 2
            },
            {
              "t": 14.6,
              "pose": "rest",
              "text": "Conjunto: unicidade",
              "nota": "Uma lista mantém uma sequência com posições, e um conjunto representa elementos únicos.",
              "item": 3
            }
          ]
        }
      ],
      "durationSeconds": 20
    },
    {
      "id": "s21",
      "fase": "pratica",
      "title": "Desafio do módulo",
      "layout": "quiz",
      "body": "Módulo 3 · TADs na prática",
      "visual": {
        "pergunta": "Um catálogo contém as etiquetas azul e verde. Inserimos azul novamente em um conjunto. Quantas etiquetas distintas ficam?",
        "opcoes": [
          {
            "texto": "Três",
            "correta": false,
            "feedback": "Reveja as regras apresentadas no módulo."
          },
          {
            "texto": "Duas",
            "correta": true,
            "feedback": "Ficam duas etiquetas distintas. O conjunto não cria uma segunda ocorrência de azul. Essa regra faz parte do comportamento abstrato, independentemente de como os elementos são armazenados."
          },
          {
            "texto": "Uma",
            "correta": false,
            "feedback": "Reveja as regras apresentadas no módulo."
          }
        ],
        "dica": "Considere o comportamento e as operações.",
        "explicacao": "Ficam duas etiquetas distintas. O conjunto não cria uma segunda ocorrência de azul. Essa regra faz parte do comportamento abstrato, independentemente de como os elementos são armazenados."
      },
      "motivoClipeExtra": "Pausa para resposta e comentário do professor.",
      "clips": [
        {
          "speech": "Agora é sua vez. Analise a situação apresentada e escolha a alternativa que melhor representa o conceito estudado. Vou pausar para você responder.",
          "durationSeconds": 11,
          "avatarLive": true,
          "audio": "audio/s21-c1.mp3",
          "words": "audio/s21-c1.words.json",
          "card": {
            "titulo": "Desafio do módulo",
            "itens": [
              "Leia a questão",
              "Escolha uma alternativa"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Leia a questão",
              "nota": "Agora é sua vez.",
              "item": 0
            },
            {
              "t": 5,
              "pose": "think",
              "text": "Escolha uma alternativa",
              "nota": "Analise a situação apresentada e escolha a alternativa que melhor representa o conceito estudado.",
              "item": 1
            }
          ],
          "pausa": true
        },
        {
          "speech": "Ficam duas etiquetas distintas. O conjunto não cria uma segunda ocorrência de azul. Essa regra faz parte do comportamento abstrato, independentemente de como os elementos são armazenados.",
          "durationSeconds": 13,
          "avatarLive": true,
          "audio": "audio/s21-c2.mp3",
          "words": "audio/s21-c2.words.json",
          "card": {
            "titulo": "Gabarito comentado",
            "itens": [
              "Duas",
              "Revise o conceito"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Duas",
              "nota": "Ficam duas etiquetas distintas.",
              "item": 0
            },
            {
              "t": 6.5,
              "pose": "think",
              "text": "Revise o conceito",
              "nota": "O conjunto não cria uma segunda ocorrência de azul.",
              "item": 1
            }
          ]
        }
      ],
      "durationSeconds": 24
    },
    {
      "id": "s22",
      "fase": "conceito",
      "title": "Pilha implementada por vetor",
      "layout": "conceito",
      "body": "Módulo 4 · Implementação e complexidade",
      "visual": {
        "pontos": [
          "Posições contíguas",
          "Topo por índice",
          "Capacidade e crescimento"
        ],
        "destaque": "Capacidade e crescimento"
      },
      "clips": [
        {
          "speech": "Uma pilha pode usar um vetor com um índice indicando o topo. Consultar e remover o topo normalmente têm custo constante. Em um vetor dinâmico com crescimento adequado, empilhar tem custo constante amortizado, embora uma expansão possa exigir copiar elementos. Um vetor fixo precisa respeitar sua capacidade.",
          "durationSeconds": 21,
          "avatarLive": true,
          "audio": "audio/s22-c1.mp3",
          "words": "audio/s22-c1.words.json",
          "card": {
            "titulo": "Pilha implementada por vetor",
            "itens": [
              "Posições contíguas",
              "Topo por índice",
              "Capacidade e crescimento"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Posições contíguas",
              "nota": "Uma pilha pode usar um vetor com um índice indicando o topo.",
              "item": 0
            },
            {
              "t": 7.1,
              "pose": "think",
              "text": "Topo por índice",
              "nota": "Consultar e remover o topo normalmente têm custo constante.",
              "item": 1
            },
            {
              "t": 14.1,
              "pose": "wave",
              "text": "Capacidade e crescimento",
              "nota": "Em um vetor dinâmico com crescimento adequado, empilhar tem custo constante amortizado, embora uma expansão possa exigir copiar elementos.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 21
    },
    {
      "id": "s23",
      "fase": "conceito",
      "title": "Pilha por lista encadeada",
      "layout": "conceito",
      "body": "Módulo 4 · Implementação e complexidade",
      "visual": {
        "pontos": [
          "Nós ligados",
          "Ponteiro para o topo",
          "Inserção e remoção O(1)"
        ],
        "destaque": "Inserção e remoção O(1)"
      },
      "clips": [
        {
          "speech": "Em uma pilha encadeada, o topo pode apontar para o primeiro nó. Inserir ou remover nesse início exige uma quantidade constante de operações, mantendo o ponteiro disponível. Cada nó também precisa armazenar uma ligação. A capacidade depende da memória disponível, e há custos de alocação.",
          "durationSeconds": 20,
          "avatarLive": true,
          "audio": "audio/s23-c1.mp3",
          "words": "audio/s23-c1.words.json",
          "card": {
            "titulo": "Pilha por lista encadeada",
            "itens": [
              "Nós ligados",
              "Ponteiro para o topo",
              "Inserção e remoção O(1)"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Nós ligados",
              "nota": "Em uma pilha encadeada, o topo pode apontar para o primeiro nó.",
              "item": 0
            },
            {
              "t": 6.6,
              "pose": "think",
              "text": "Ponteiro para o topo",
              "nota": "Inserir ou remover nesse início exige uma quantidade constante de operações, mantendo o ponteiro disponível.",
              "item": 1
            },
            {
              "t": 13.2,
              "pose": "wave",
              "text": "Inserção e remoção O(1)",
              "nota": "Cada nó também precisa armazenar uma ligação.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 20
    },
    {
      "id": "s24",
      "fase": "conceito",
      "title": "Fila: duas implementações",
      "layout": "conceito",
      "body": "Módulo 4 · Implementação e complexidade",
      "visual": {
        "pontos": [
          "Vetor circular",
          "Índices circulares",
          "Nós com início e fim"
        ],
        "destaque": "Nós com início e fim"
      },
      "clips": [
        {
          "speech": "Uma fila com vetor circular evita deslocar todos os elementos a cada remoção, avançando seus índices de forma circular. Uma fila encadeada pode manter ponteiros para o primeiro e o último nó. Com essas representações, inserir no final e remover do início podem ter custo constante, conforme os detalhes da implementação.",
          "durationSeconds": 21,
          "avatarLive": true,
          "audio": "audio/s24-c1.mp3",
          "words": "audio/s24-c1.words.json",
          "card": {
            "titulo": "Fila: duas implementações",
            "itens": [
              "Vetor circular",
              "Índices circulares",
              "Nós com início e fim"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Vetor circular",
              "nota": "Uma fila com vetor circular evita deslocar todos os elementos a cada remoção, avançando seus índices de forma circular.",
              "item": 0
            },
            {
              "t": 7.4,
              "pose": "think",
              "text": "Índices circulares",
              "nota": "Uma fila encadeada pode manter ponteiros para o primeiro e o último nó.",
              "item": 1
            },
            {
              "t": 14.7,
              "pose": "wave",
              "text": "Nós com início e fim",
              "nota": "Com essas representações, inserir no final e remover do início podem ter custo constante, conforme os detalhes da implementação.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 21
    },
    {
      "id": "s25",
      "fase": "conceito",
      "title": "Complexidade e contrato",
      "layout": "conceito",
      "body": "Módulo 4 · Implementação e complexidade",
      "visual": {
        "pontos": [
          "Mesmo comportamento",
          "Custos podem variar",
          "Comparar tempo e memória"
        ],
        "destaque": "Comparar tempo e memória"
      },
      "clips": [
        {
          "speech": "A complexidade permite comparar implementações, mas não define sozinha o tipo abstrato. Dois conjuntos podem oferecer as mesmas operações e ter custos diferentes de busca. Da mesma forma, duas pilhas podem respeitar LIFO e consumir quantidades diferentes de memória. Os custos dependem da representação e dos algoritmos.",
          "durationSeconds": 22,
          "avatarLive": true,
          "audio": "audio/s25-c1.mp3",
          "words": "audio/s25-c1.words.json",
          "card": {
            "titulo": "Complexidade e contrato",
            "itens": [
              "Mesmo comportamento",
              "Custos podem variar",
              "Comparar tempo e memória"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Mesmo comportamento",
              "nota": "A complexidade permite comparar implementações, mas não define sozinha o tipo abstrato.",
              "item": 0
            },
            {
              "t": 7.4,
              "pose": "think",
              "text": "Custos podem variar",
              "nota": "Dois conjuntos podem oferecer as mesmas operações e ter custos diferentes de busca.",
              "item": 1
            },
            {
              "t": 14.7,
              "pose": "wave",
              "text": "Comparar tempo e memória",
              "nota": "Da mesma forma, duas pilhas podem respeitar LIFO e consumir quantidades diferentes de memória.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 22
    },
    {
      "id": "s26",
      "fase": "conceito",
      "title": "Escolhendo uma implementação",
      "layout": "conceito",
      "body": "Módulo 4 · Implementação e complexidade",
      "visual": {
        "pontos": [
          "Operações frequentes",
          "Volume e capacidade",
          "Memória e desempenho"
        ],
        "destaque": "Memória e desempenho"
      },
      "clips": [
        {
          "speech": "Antes de escolher, analise as operações mais frequentes, a necessidade de acesso por posição, o volume esperado e os limites de memória. Em um atendimento, tanto o vetor circular quanto a fila encadeada podem cumprir o contrato. Não existe uma representação universalmente superior. Escolha conforme os requisitos.",
          "durationSeconds": 22,
          "avatarLive": true,
          "audio": "audio/s26-c1.mp3",
          "words": "audio/s26-c1.words.json",
          "card": {
            "titulo": "Escolhendo uma implementação",
            "itens": [
              "Operações frequentes",
              "Volume e capacidade",
              "Memória e desempenho"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Operações frequentes",
              "nota": "Antes de escolher, analise as operações mais frequentes, a necessidade de acesso por posição, o volume esperado e os limites de memória.",
              "item": 0
            },
            {
              "t": 7.2,
              "pose": "think",
              "text": "Volume e capacidade",
              "nota": "Em um atendimento, tanto o vetor circular quanto a fila encadeada podem cumprir o contrato.",
              "item": 1
            },
            {
              "t": 14.5,
              "pose": "wave",
              "text": "Memória e desempenho",
              "nota": "Não existe uma representação universalmente superior.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 22
    },
    {
      "id": "s27",
      "fase": "pratica",
      "title": "Desafio do módulo",
      "layout": "quiz",
      "body": "Módulo 4 · Implementação e complexidade",
      "visual": {
        "pergunta": "Um sistema de fila tem capacidade máxima conhecida e precisa evitar deslocamentos a cada remoção. Qual alternativa atende a esses requisitos?",
        "opcoes": [
          {
            "texto": "Vetor circular com índices",
            "correta": true,
            "feedback": "O vetor circular permite avançar os índices sem deslocar todos os elementos, respeitando a capacidade definida. A política continua sendo FIFO. Uma fila encadeada também pode ser adequada em outros cenários."
          },
          {
            "texto": "Vetor que desloca todos os elementos",
            "correta": false,
            "feedback": "Reveja as regras apresentadas no módulo."
          },
          {
            "texto": "Pilha com remoção pelo topo",
            "correta": false,
            "feedback": "Reveja as regras apresentadas no módulo."
          }
        ],
        "dica": "Considere o comportamento e as operações.",
        "explicacao": "O vetor circular permite avançar os índices sem deslocar todos os elementos, respeitando a capacidade definida. A política continua sendo FIFO. Uma fila encadeada também pode ser adequada em outros cenários."
      },
      "motivoClipeExtra": "Pausa para resposta e comentário do professor.",
      "clips": [
        {
          "speech": "Agora é sua vez. Analise a situação apresentada e escolha a alternativa que melhor representa o conceito estudado. Vou pausar para você responder.",
          "durationSeconds": 11,
          "avatarLive": true,
          "audio": "audio/s27-c1.mp3",
          "words": "audio/s27-c1.words.json",
          "card": {
            "titulo": "Desafio do módulo",
            "itens": [
              "Leia a questão",
              "Escolha uma alternativa"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Leia a questão",
              "nota": "Agora é sua vez.",
              "item": 0
            },
            {
              "t": 5,
              "pose": "think",
              "text": "Escolha uma alternativa",
              "nota": "Analise a situação apresentada e escolha a alternativa que melhor representa o conceito estudado.",
              "item": 1
            }
          ],
          "pausa": true
        },
        {
          "speech": "O vetor circular permite avançar os índices sem deslocar todos os elementos, respeitando a capacidade definida. A política continua sendo FIFO. Uma fila encadeada também pode ser adequada em outros cenários.",
          "durationSeconds": 15,
          "avatarLive": true,
          "audio": "audio/s27-c2.mp3",
          "words": "audio/s27-c2.words.json",
          "card": {
            "titulo": "Gabarito comentado",
            "itens": [
              "Vetor circular com índices",
              "Revise o conceito"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Vetor circular com índices",
              "nota": "O vetor circular permite avançar os índices sem deslocar todos os elementos, respeitando a capacidade definida.",
              "item": 0
            },
            {
              "t": 7.2,
              "pose": "think",
              "text": "Revise o conceito",
              "nota": "A política continua sendo FIFO.",
              "item": 1
            }
          ]
        }
      ],
      "durationSeconds": 26
    }
  ]
}
```