```aula-narrada
{
  "tema": "Compressão de dados: Código de Huffman",
  "config": {
    "personagem": "Professor AEDS 2",
    "arquitetura": "avatarLive",
    "audioSubdir": "huffman",
    "maxSlides": 24,
    "charsPorSegundo": 14.5,
    "glossarioPronuncia": {
      "AEDS 2": "AEDS dois",
      "Huffman": "Rúfman",
      "Min-Heap": "min hip",
      "O(n)": "ó de ene",
      "O(σ log σ)": "ó de sigma log de sigma"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "Frequências diferentes, códigos diferentes",
      "layout": "gancho",
      "body": "Módulo 1 · Por que comprimir símbolos repetidos?",
      "visual": {
        "cenario": "Em um texto, alguns símbolos aparecem muito mais que outros. Usar o mesmo número de bits para todos pode desperdiçar espaço.",
        "objetivos": [
          "Entender códigos de prefixo",
          "Construir uma árvore de Huffman",
          "Calcular bits e decodificar uma mensagem"
        ]
      },
      "clips": [
        {
          "speech": "Imagine armazenar uma mensagem em que algumas letras aparecem o tempo todo e outras quase nunca. Se todas usarem códigos do mesmo tamanho, ignoramos essa diferença. Huffman aproveita as frequências para reduzir o total de bits sem perder informação.",
          "durationSeconds": 16,
          "avatarLive": true,
          "audio": "audio/huffman/s01-c1.mp3",
          "words": "audio/huffman/s01-c1.words.json",
          "card": {
            "titulo": "A motivação",
            "itens": [
              "Frequências desiguais",
              "Menos bits",
              "Sem perda"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Uma mensagem, muitas frequências",
              "nota": "Símbolos não aparecem igualmente",
              "item": 0
            },
            {
              "t": 6,
              "pose": "point",
              "text": "Códigos curtos para os frequentes",
              "nota": "Tamanho variável",
              "item": 1
            },
            {
              "t": 12,
              "pose": "think",
              "text": "Recuperar a mensagem original",
              "nota": "Compressão sem perdas",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s02",
      "fase": "previo",
      "title": "Objetivos da aula",
      "layout": "gancho",
      "body": "Módulo 1 · Da frequência ao texto decodificado",
      "visual": {
        "cenario": "A aula conecta contagem de símbolos, fila de prioridade e árvores binárias para explicar uma codificação sem separadores.",
        "objetivos": [
          "Explicar a propriedade de prefixo",
          "Montar a árvore com um Min-Heap",
          "Codificar e decodificar ABRACADABRA",
          "Comparar custos em bits"
        ]
      },
      "clips": [
        {
          "speech": "Em AEDS dois, vamos transformar frequências em uma árvore binária e os caminhos em códigos. Ao final, você vai acompanhar a construção para ABRACADABRA, calcular seu custo e recuperar símbolos a partir dos bits.",
          "durationSeconds": 14,
          "avatarLive": true,
          "audio": "audio/huffman/s02-c1.mp3",
          "words": "audio/huffman/s02-c1.words.json",
          "card": {
            "titulo": "Roteiro",
            "itens": [
              "Árvore",
              "Codificação",
              "Decodificação"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Da contagem à árvore",
              "nota": "AEDS dois · compressão",
              "item": 0
            },
            {
              "t": 6,
              "pose": "point",
              "text": "Caminhos viram códigos",
              "nota": "Esquerda é zero",
              "item": 1
            },
            {
              "t": 11,
              "pose": "think",
              "text": "Bits voltam a ser símbolos",
              "nota": "Percurso da raiz às folhas",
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
      "title": "Código de tamanho variável",
      "layout": "definicao",
      "body": "Módulo 2 · Conceito central de Huffman",
      "visual": {
        "termo": "Código de Huffman",
        "definicao": "Código binário de prefixo que atribui comprimentos diferentes aos símbolos conforme suas frequências.",
        "exemplo": "No exemplo, A aparece cinco vezes e recebe o código 0, com apenas um bit.",
        "contraexemplo": "Não é um código de tamanho fixo igual para todos os símbolos."
      },
      "clips": [
        {
          "speech": "Huffman é uma codificação binária de tamanho variável. Símbolos frequentes tendem a receber caminhos curtos na árvore; símbolos raros, caminhos mais longos. O objetivo é reduzir o custo total da mensagem sem alterar seu conteúdo.",
          "durationSeconds": 16,
          "avatarLive": true,
          "audio": "audio/huffman/s03-c1.mp3",
          "words": "audio/huffman/s03-c1.words.json",
          "card": {
            "titulo": "Tamanho variável",
            "itens": [
              "Símbolos",
              "Frequências",
              "Comprimentos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Uma palavra binária por símbolo",
              "nota": "Código de Huffman",
              "item": 0
            },
            {
              "t": 6,
              "pose": "think",
              "text": "A frequência orienta o tamanho",
              "nota": "Mais frequente tende a ser curto",
              "item": 1
            },
            {
              "t": 11,
              "pose": "point",
              "text": "Menos bits no texto completo",
              "nota": "O custo é somado",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s04",
      "fase": "conceito",
      "title": "Folhas garantem prefixos livres",
      "layout": "conceito",
      "body": "Módulo 2 · Uma propriedade que permite decodificar",
      "visual": {
        "pontos": [
          "Cada símbolo ocupa uma folha da árvore",
          "O código é o caminho da raiz até a folha",
          "Nenhum código completo inicia outro código",
          "A leitura não precisa de separadores"
        ]
      },
      "clips": [
        {
          "speech": "O detalhe decisivo está em guardar símbolos somente nas folhas. Quando o percurso chega a uma folha, um código terminou. Nenhum outro código pode ser seu prefixo, então a sequência de bits é decodificada sem separadores.",
          "durationSeconds": 15,
          "avatarLive": true,
          "audio": "audio/huffman/s04-c1.mp3",
          "words": "audio/huffman/s04-c1.words.json",
          "card": {
            "titulo": "Livre de prefixo",
            "itens": [
              "Símbolos nas folhas",
              "Fim inequívoco",
              "Sem separadores"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Símbolos ficam nas folhas",
              "nota": "Nós internos não encerram códigos",
              "item": 0
            },
            {
              "t": 6,
              "pose": "think",
              "text": "A folha marca o fim",
              "nota": "A decodificação é inequívoca",
              "item": 1
            },
            {
              "t": 11,
              "pose": "point",
              "text": "Não precisamos de delimitadores",
              "nota": "Prefix-free",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s05",
      "fase": "conceito",
      "title": "Compare os custos em bits",
      "layout": "comparativo",
      "body": "Módulo 2 · Bits do payload, sem árvore ou cabeçalho",
      "visual": {
        "colunas": [
          "Representação",
          "Custo para 11 símbolos"
        ],
        "linhas": [
          [
            "Huffman (payload)",
            "23 bits"
          ],
          [
            "Código fixo de 3 bits (payload)",
            "33 bits"
          ],
          [
            "Representação de 8 bits",
            "88 bits"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Para cinco símbolos, o código fixo de três bits custa trinta e três bits no payload. Huffman usa vinte e três; oito bits por símbolo dão oitenta e oito. Essas contas não incluem árvore nem cabeçalho.",
          "durationSeconds": 14,
          "avatarLive": true,
          "audio": "audio/huffman/s05-c1.mp3",
          "words": "audio/huffman/s05-c1.words.json",
          "card": {
            "titulo": "Comparação",
            "itens": [
              "Huffman",
              "Fixo",
              "8 bits/símbolo"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Vinte e três bits",
              "nota": "Código de Huffman",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 5.92,
              "pose": "point",
              "text": "Trinta e três bits",
              "nota": "Três bits por símbolo",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 10.72,
              "pose": "think",
              "text": "Oitenta e oito bits",
              "nota": "Oito bits por símbolo",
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
      "id": "s06",
      "fase": "conceito",
      "title": "Frequência vezes profundidade",
      "layout": "conceito",
      "body": "Módulo 2 · Fórmula do custo total da codificação",
      "visual": {
        "pontos": [
          "Bits = Σ frequência(s) × profundidade(s)",
          "A profundidade da folha é o tamanho do código",
          "Somamos a contribuição de cada símbolo",
          "Huffman minimiza esse custo entre códigos de prefixo"
        ]
      },
      "clips": [
        {
          "speech": "Para cada símbolo, multiplicamos sua frequência pelo comprimento do código, que é a profundidade da folha. Somamos essas parcelas. O algoritmo de Huffman minimiza esse custo entre códigos de prefixo símbolo a símbolo.",
          "durationSeconds": 15,
          "avatarLive": true,
          "audio": "audio/huffman/s06-c1.mp3",
          "words": "audio/huffman/s06-c1.words.json",
          "card": {
            "titulo": "Custo total",
            "itens": [
              "Frequência",
              "Profundidade",
              "Soma"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Quantas vezes aparece?",
              "nota": "Frequência do símbolo",
              "item": 0
            },
            {
              "t": 5,
              "pose": "point",
              "text": "Quantos bits tem o código?",
              "nota": "Profundidade da folha",
              "item": 1
            },
            {
              "t": 10,
              "pose": "think",
              "text": "Some todas as contribuições",
              "nota": "Custo medido em bits",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s07",
      "fase": "conceito",
      "title": "A árvore representa os códigos",
      "layout": "diagrama",
      "body": "Módulo 3 · Símbolos nas folhas, somas nos nós",
      "visual": {
        "figura": "../img-Top10/huffman-arvore.svg",
        "legenda": "Árvore de Huffman para ABRACADABRA"
      },
      "clips": [
        {
          "speech": "Observe a árvore do exemplo. A está perto da raiz, enquanto C, D, B e R ficam em folhas mais profundas. Cada caminho identifica um símbolo; os rótulos zero e um nas arestas formam seu código.",
          "durationSeconds": 15,
          "avatarLive": true,
          "audio": "audio/huffman/s07-c1.mp3",
          "words": "audio/huffman/s07-c1.words.json",
          "card": {
            "titulo": "Lendo a árvore",
            "itens": [
              "Raiz",
              "Arestas",
              "Folhas"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Comece pela raiz",
              "nota": "Frequência total: onze",
              "item": 0
            },
            {
              "t": 6,
              "pose": "point",
              "text": "Esquerda vale zero",
              "nota": "Direita vale um",
              "item": 1
            },
            {
              "t": 12,
              "pose": "think",
              "text": "O caminho identifica a folha",
              "nota": "Um código por símbolo",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s08",
      "fase": "conceito",
      "title": "O Min-Heap escolhe os menores",
      "layout": "conceito",
      "body": "Módulo 3 · Estrutura auxiliar da construção",
      "visual": {
        "pontos": [
          "Cada símbolo começa como uma folha",
          "As folhas entram em uma fila de prioridade",
          "O Min-Heap entrega a menor frequência",
          "Nós combinados também voltam para a fila"
        ]
      },
      "clips": [
        {
          "speech": "A fila de prioridade organiza as árvores parciais pela frequência. Com um Min-Heap, retiramos eficientemente um nó de menor frequência. Depois de combinar dois nós, reinserimos o novo nó na mesma fila.",
          "durationSeconds": 14,
          "avatarLive": true,
          "audio": "audio/huffman/s08-c1.mp3",
          "words": "audio/huffman/s08-c1.words.json",
          "card": {
            "titulo": "Estrutura auxiliar",
            "itens": [
              "Folhas",
              "Menor frequência",
              "Reinserção"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Uma folha por símbolo",
              "nota": "A frequência acompanha o nó",
              "item": 0
            },
            {
              "t": 5,
              "pose": "think",
              "text": "Retire os dois menores",
              "nota": "Min-Heap",
              "item": 1
            },
            {
              "t": 10,
              "pose": "point",
              "text": "Reinsira a soma",
              "nota": "A fila volta a crescer",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s09",
      "fase": "conceito",
      "title": "Árvore ou frequências para decodificar",
      "layout": "conceito",
      "body": "Módulo 3 · Informação necessária ao decodificador",
      "visual": {
        "pontos": [
          "Folhas guardam os símbolos",
          "Nós internos guardam a soma das frequências",
          "Os filhos definem os caminhos binários",
          "A árvore ou a tabela precisa acompanhar os dados"
        ]
      },
      "clips": [
        {
          "speech": "A sequência de bits, sozinha, não informa qual árvore foi usada. O decodificador precisa receber a árvore ou a tabela de frequências correspondente. Sem essa informação, os caminhos não podem ser associados aos símbolos originais.",
          "durationSeconds": 16,
          "avatarLive": true,
          "audio": "audio/huffman/s09-c1.mp3",
          "words": "audio/huffman/s09-c1.words.json",
          "card": {
            "titulo": "Decodificação",
            "itens": [
              "Símbolos",
              "Estrutura",
              "Dados auxiliares"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Símbolos nas folhas",
              "nota": "Nós internos combinam frequências",
              "item": 0
            },
            {
              "t": 6,
              "pose": "think",
              "text": "Bits precisam de uma árvore",
              "nota": "Ou da tabela correspondente",
              "item": 1
            },
            {
              "t": 12,
              "pose": "point",
              "text": "Guarde a informação auxiliar",
              "nota": "O decodificador depende dela",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s10",
      "fase": "conceito",
      "title": "Construção da árvore de Huffman",
      "layout": "processo",
      "body": "Módulo 4 · Da contagem à raiz",
      "visual": {
        "etapas": [
          "Contar quantas vezes cada símbolo aparece",
          "Criar uma folha por símbolo e inserir no Min-Heap",
          "Retirar os dois nós de menor frequência",
          "Criar o pai com a soma e reinseri-lo",
          "Repetir até restar somente a raiz"
        ]
      },
      "clips": [
        {
          "speech": "A construção segue um ciclo guloso. Começamos com uma folha por símbolo. Em cada rodada, juntamos os dois nós menos frequentes e devolvemos o pai à fila. Quando sobra um nó, encontramos a raiz da árvore.",
          "durationSeconds": 16,
          "avatarLive": true,
          "audio": "audio/huffman/s10-c1.mp3",
          "words": "audio/huffman/s10-c1.words.json",
          "card": {
            "titulo": "Ciclo de construção",
            "itens": [
              "Contar",
              "Combinar",
              "Parar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Conte e crie as folhas",
              "nota": "Uma por símbolo distinto",
              "item": 0
            },
            {
              "t": 6,
              "pose": "think",
              "text": "Combine sempre os dois menores",
              "nota": "Escolha gulosa",
              "item": 1
            },
            {
              "t": 12,
              "pose": "wave",
              "text": "Um nó restante: a raiz",
              "nota": "Fim do ciclo",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s11",
      "fase": "conceito",
      "title": "A frequência do pai é uma soma",
      "layout": "processo",
      "body": "Módulo 4 · Cada junção reduz a quantidade de árvores",
      "visual": {
        "etapas": [
          "Remover dois nós mínimos da fila",
          "Criar um nó interno como pai",
          "Somar as frequências dos filhos",
          "Ligar os filhos e reinserir o pai"
        ]
      },
      "clips": [
        {
          "speech": "O nó interno não representa um símbolo da mensagem. Sua frequência é a soma das frequências dos dois filhos. A cada junção, duas árvores viram uma, e o Min-Heap passa a conter um nó a menos.",
          "durationSeconds": 14,
          "avatarLive": true,
          "audio": "audio/huffman/s11-c1.mp3",
          "words": "audio/huffman/s11-c1.words.json",
          "card": {
            "titulo": "Uma junção",
            "itens": [
              "Dois nós",
              "Soma",
              "Novo pai"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Retire dois nós",
              "nota": "Os menores da fila",
              "item": 0
            },
            {
              "t": 5,
              "pose": "think",
              "text": "Some as frequências",
              "nota": "Pai = filho esquerdo + direito",
              "item": 1
            },
            {
              "t": 10,
              "pose": "point",
              "text": "Reinsira a nova árvore",
              "nota": "Uma árvore a menos",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s12",
      "fase": "conceito",
      "title": "Caminhos geram códigos binários",
      "layout": "processo",
      "body": "Módulo 4 · Convenção de arestas e leitura",
      "visual": {
        "etapas": [
          "Começar na raiz",
          "Acrescentar zero ao descer à esquerda",
          "Acrescentar um ao descer à direita",
          "Parar na folha do símbolo"
        ]
      },
      "clips": [
        {
          "speech": "Com a árvore pronta, definimos zero para a aresta esquerda e um para a direita. O código de cada símbolo é a sequência desses rótulos, da raiz até sua folha. Outra convenção também seria possível, desde que usada consistentemente.",
          "durationSeconds": 16,
          "avatarLive": true,
          "audio": "audio/huffman/s12-c1.mp3",
          "words": "audio/huffman/s12-c1.words.json",
          "card": {
            "titulo": "Leitura dos caminhos",
            "itens": [
              "Raiz",
              "Zero ou um",
              "Folha"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Inicie na raiz",
              "nota": "Todos os códigos começam aqui",
              "item": 0
            },
            {
              "t": 6,
              "pose": "point",
              "text": "Anote cada direção",
              "nota": "Esquerda zero, direita um",
              "item": 1
            },
            {
              "t": 12,
              "pose": "think",
              "text": "Termine ao chegar à folha",
              "nota": "O caminho é o código",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s13",
      "fase": "conceito",
      "title": "Empates mudam a árvore",
      "layout": "mito-realidade",
      "body": "Módulo 4 · Empates não alteram a otimalidade",
      "visual": {
        "afirmacao": "Se duas frequências empatam, existe uma única árvore de Huffman possível.",
        "mito": true,
        "dica": "Mais de uma ordem de desempate pode produzir códigos diferentes.",
        "explicacao": "Empates podem gerar árvores distintas; o custo total ótimo permanece igual."
      },
      "clips": [
        {
          "speech": "A afirmação é falsa. Quando frequências empatam, a ordem de retirada pode variar e os códigos individuais podem mudar. Ainda assim, as árvores obtidas têm o mesmo custo total ótimo para essas frequências.",
          "durationSeconds": 15,
          "avatarLive": true,
          "audio": "audio/huffman/s13-c1.mp3",
          "words": "audio/huffman/s13-c1.words.json",
          "card": {
            "titulo": "Desempate",
            "itens": [
              "Ordem",
              "Códigos",
              "Custo ótimo"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Não há sempre uma árvore única",
              "nota": "Empates permitem alternativas",
              "item": 0
            },
            {
              "t": 6,
              "pose": "point",
              "text": "Os códigos podem ser diferentes",
              "nota": "A árvore pode mudar",
              "item": 1
            },
            {
              "t": 11,
              "pose": "wave",
              "text": "O custo ótimo permanece",
              "nota": "Mesmas frequências",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s14",
      "fase": "exemplo",
      "title": "Representando um nó em C",
      "layout": "codigo",
      "body": "Módulo 5 · Folhas guardam símbolos; pais ligam filhos",
      "visual": {
        "linguagem": "c",
        "trecho": "typedef struct NoHuffman {\n  unsigned int frequencia;\n  unsigned char simbolo;\n  struct NoHuffman *esq;\n  struct NoHuffman *dir;\n} NoHuffman;",
        "explicacao": "O símbolo é relevante nas folhas; nós internos conectam as árvores e registram a soma."
      },
      "clips": [
        {
          "speech": "Uma representação em C pode guardar a frequência, o símbolo e ponteiros para os filhos. Nas folhas, o campo símbolo identifica o dado original. Nos nós internos, os ponteiros representam as árvores combinadas.",
          "durationSeconds": 15,
          "avatarLive": true,
          "audio": "audio/huffman/s14-c1.mp3",
          "words": "audio/huffman/s14-c1.words.json",
          "card": {
            "titulo": "Estrutura em C",
            "itens": [
              "Frequência",
              "Símbolo",
              "Filhos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Cada nó carrega uma frequência",
              "nota": "Contagem ou soma dos filhos",
              "item": 0,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 5,
              "pose": "point",
              "text": "A folha identifica o símbolo",
              "nota": "Um caractere da entrada",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 10,
              "pose": "think",
              "text": "Nós internos ligam duas árvores",
              "nota": "Ponteiros esquerdo e direito",
              "item": 2,
              "linhas": [
                4,
                5
              ]
            }
          ]
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s15",
      "fase": "exemplo",
      "title": "Esqueleto do ciclo guloso",
      "layout": "codigo",
      "body": "Módulo 5 · Extração, junção e reinserção",
      "visual": {
        "linguagem": "c",
        "trecho": "while (heap->tamanho > 1) {\n  NoHuffman *esq = heap_extrair_min(heap);\n  NoHuffman *dir = heap_extrair_min(heap);\n  NoHuffman *pai = criar_no();\n  pai->frequencia = esq->frequencia + dir->frequencia;\n  pai->esq = esq;\n  pai->dir = dir;\n  heap_inserir(heap, pai);\n}",
        "explicacao": "Esqueleto didático: operações do heap e alocação do nó são funções auxiliares."
      },
      "clips": [
        {
          "speech": "Este esqueleto mostra a lógica central, não uma implementação completa do Min-Heap. A cada iteração, extraímos os dois mínimos, somamos suas frequências, ligamos os filhos e reinserimos o pai. O laço termina com a raiz.",
          "durationSeconds": 16,
          "avatarLive": true,
          "audio": "audio/huffman/s15-c1.mp3",
          "words": "audio/huffman/s15-c1.words.json",
          "card": {
            "titulo": "Ciclo no código",
            "itens": [
              "Extrair",
              "Juntar",
              "Reinserir"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Retire os dois menores",
              "nota": "Duas extrações do Min-Heap",
              "item": 0,
              "linhas": [
                1,
                3
              ]
            },
            {
              "t": 6,
              "pose": "think",
              "text": "Crie o pai com a soma",
              "nota": "Ligue os dois filhos",
              "item": 1,
              "linhas": [
                4,
                7
              ]
            },
            {
              "t": 12,
              "pose": "point",
              "text": "Devolva o pai ao heap",
              "nota": "Repita até sobrar a raiz",
              "item": 2,
              "linhas": [
                8,
                8
              ]
            }
          ]
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s16",
      "fase": "exemplo",
      "title": "Detectando uma folha",
      "layout": "codigo",
      "body": "Módulo 5 · A folha marca um símbolo decodificado",
      "visual": {
        "linguagem": "c",
        "trecho": "int eh_folha(const NoHuffman *no) {\n  return no != NULL &&\n         no->esq == NULL &&\n         no->dir == NULL;\n}",
        "explicacao": "Ao decodificar, emita o símbolo da folha e retorne à raiz."
      },
      "clips": [
        {
          "speech": "Na decodificação, precisamos reconhecer quando o percurso chegou a uma folha. Aqui, isso ocorre quando os dois ponteiros são nulos. Depois de emitir o símbolo, o percurso recomeça na raiz para ler o próximo código.",
          "durationSeconds": 15,
          "avatarLive": true,
          "audio": "audio/huffman/s16-c1.mp3",
          "words": "audio/huffman/s16-c1.words.json",
          "card": {
            "titulo": "Teste de folha",
            "itens": [
              "Ponteiro válido",
              "Sem filho esquerdo",
              "Sem filho direito"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Proteja a leitura do ponteiro",
              "nota": "O nó pode ser nulo",
              "item": 0,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 6,
              "pose": "point",
              "text": "Confira os dois filhos",
              "nota": "Ambos devem ser nulos",
              "item": 1,
              "linhas": [
                3,
                4
              ]
            },
            {
              "t": 12,
              "pose": "wave",
              "text": "Emita e volte à raiz",
              "nota": "Continue com os próximos bits",
              "item": 2,
              "linhas": [
                2,
                4
              ]
            }
          ]
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s17",
      "fase": "exemplo",
      "title": "Conte ABRACADABRA",
      "layout": "tabela",
      "body": "Módulo 6 · Exemplo completo com onze símbolos",
      "visual": {
        "colunas": [
          "Símbolo",
          "Frequência"
        ],
        "linhas": [
          [
            "A",
            "5"
          ],
          [
            "B",
            "2"
          ],
          [
            "C",
            "1"
          ],
          [
            "D",
            "1"
          ],
          [
            "R",
            "2"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Começamos contando ABRACADABRA. A aparece cinco vezes; B e R, duas vezes cada; C e D, uma vez cada. A soma das frequências é onze, que confere com o tamanho do texto.",
          "durationSeconds": 15,
          "avatarLive": true,
          "audio": "audio/huffman/s17-c1.mp3",
          "words": "audio/huffman/s17-c1.words.json",
          "card": {
            "titulo": "Frequências",
            "itens": [
              "A: cinco",
              "B e R: duas",
              "C e D: uma"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A aparece cinco vezes",
              "nota": "Símbolo mais frequente",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 5,
              "pose": "point",
              "text": "B e R aparecem duas vezes",
              "nota": "Frequências empatadas",
              "item": 1,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 10,
              "pose": "think",
              "text": "C e D aparecem uma vez",
              "nota": "Onze ocorrências no total",
              "item": 2,
              "linhas": [
                1,
                1
              ]
            }
          ]
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s18",
      "fase": "exemplo",
      "title": "Primeiras duas combinações",
      "layout": "tabela",
      "body": "Módulo 6 · Ordem de desempate do exemplo",
      "visual": {
        "colunas": [
          "Retirados",
          "Novo nó",
          "Frequência"
        ],
        "linhas": [
          [
            "C(1) + D(1)",
            "N1",
            "2"
          ],
          [
            "B(2) + R(2)",
            "N2",
            "4"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Primeiro juntamos C e D, cada um com frequência um, formando N1 de frequência dois. Em seguida, retiramos B e R, ambos com frequência dois, e formamos N2 de frequência quatro, conforme o desempate do exemplo.",
          "durationSeconds": 16,
          "avatarLive": true,
          "audio": "audio/huffman/s18-c1.mp3",
          "words": "audio/huffman/s18-c1.words.json",
          "card": {
            "titulo": "Duas junções",
            "itens": [
              "C com D",
              "B com R",
              "Resultado"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "C e D formam N1",
              "nota": "Um mais um resulta em dois",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 6,
              "pose": "think",
              "text": "B e R empatam com N1",
              "nota": "A ordem segue o exemplo",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 12,
              "pose": "point",
              "text": "N2 tem frequência quatro",
              "nota": "Dois mais dois",
              "item": 2,
              "linhas": [
                2,
                2
              ]
            }
          ]
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s19",
      "fase": "exemplo",
      "title": "Complete a raiz",
      "layout": "tabela",
      "body": "Módulo 6 · Duas junções até restar um nó",
      "visual": {
        "colunas": [
          "Retirados",
          "Novo nó",
          "Frequência"
        ],
        "linhas": [
          [
            "N1(2) + N2(4)",
            "N3",
            "6"
          ],
          [
            "A(5) + N3(6)",
            "Raiz",
            "11"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Agora combinamos N1, de frequência dois, com N2, de frequência quatro. N3 recebe seis. Por fim, A, com cinco, une-se a N3. A raiz soma onze e é o único nó que resta.",
          "durationSeconds": 16,
          "avatarLive": true,
          "audio": "audio/huffman/s19-c1.mp3",
          "words": "audio/huffman/s19-c1.words.json",
          "card": {
            "titulo": "Raiz completa",
            "itens": [
              "N1 com N2",
              "A com N3",
              "Uma árvore"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "N1 e N2 formam N3",
              "nota": "Dois mais quatro resulta em seis",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 6,
              "pose": "think",
              "text": "A une-se ao nó N3",
              "nota": "Cinco mais seis resulta em onze",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 12,
              "pose": "wave",
              "text": "A raiz é o nó restante",
              "nota": "Fim das combinações",
              "item": 2,
              "linhas": [
                2,
                2
              ]
            }
          ]
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s20",
      "fase": "exemplo",
      "title": "Leia os caminhos até as folhas",
      "layout": "tabela",
      "body": "Módulo 6 · Zero à esquerda e um à direita",
      "visual": {
        "colunas": [
          "Símbolo",
          "Código",
          "Frequência"
        ],
        "linhas": [
          [
            "A",
            "0",
            "5"
          ],
          [
            "C",
            "100",
            "1"
          ],
          [
            "D",
            "101",
            "1"
          ],
          [
            "B",
            "110",
            "2"
          ],
          [
            "R",
            "111",
            "2"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Percorrendo a árvore, A recebe zero. C e D ficam no ramo esquerdo de N1, então seus códigos são cem e cento e um. B e R ficam em N2 e recebem cento e dez e cento e onze.",
          "durationSeconds": 14,
          "avatarLive": true,
          "audio": "audio/huffman/s20-c1.mp3",
          "words": "audio/huffman/s20-c1.words.json",
          "card": {
            "titulo": "Tabela de códigos",
            "itens": [
              "A: zero",
              "C e D",
              "B e R"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A recebe um bit",
              "nota": "Código zero",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 6,
              "pose": "point",
              "text": "C e D têm três bits",
              "nota": "Cem e cento e um",
              "item": 1,
              "linhas": [
                2,
                3
              ]
            },
            {
              "t": 12,
              "pose": "think",
              "text": "B e R também têm três",
              "nota": "Cento e dez, cento e onze",
              "item": 2,
              "linhas": [
                4,
                5
              ]
            }
          ]
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s21",
      "fase": "exemplo",
      "title": "Codifique o texto completo",
      "layout": "exemplo-resolvido",
      "body": "Módulo 6 · Concatene os códigos na ordem original",
      "visual": {
        "problema": "Codificar ABRACADABRA com os códigos encontrados.",
        "passos": [
          "Substituir cada A por 0",
          "Substituir B por 110 e R por 111",
          "Substituir C por 100 e D por 101",
          "Manter a ordem dos onze símbolos"
        ],
        "resultado": "0 110 111 0 100 0 101 0 110 111 0 — 23 bits"
      },
      "clips": [
        {
          "speech": "Para codificar o texto, substituímos cada símbolo pelo seu código sem mudar a ordem. Os espaços exibidos apenas separam os grupos para facilitar a leitura. Na sequência armazenada, os grupos são concatenados.",
          "durationSeconds": 15,
          "avatarLive": true,
          "audio": "audio/huffman/s21-c1.mp3",
          "words": "audio/huffman/s21-c1.words.json",
          "card": {
            "titulo": "Codificação",
            "itens": [
              "Substituir",
              "Preservar a ordem",
              "Concatenar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Troque cada símbolo pelo código",
              "nota": "Use a tabela da árvore",
              "item": 0
            },
            {
              "t": 5,
              "pose": "think",
              "text": "Mantenha a ordem do texto",
              "nota": "ABRACADABRA",
              "item": 1
            },
            {
              "t": 10,
              "pose": "wave",
              "text": "Os grupos viram uma sequência",
              "nota": "Os espaços são apenas visuais",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s22",
      "fase": "exemplo",
      "title": "Decodifique sem separadores",
      "layout": "exemplo-resolvido",
      "body": "Módulo 6 · Percorra a árvore e retorne à raiz",
      "visual": {
        "problema": "Decodificar a sequência 0110111.",
        "passos": [
          "0 chega à folha A; emita A e volte à raiz",
          "110 chega à folha B; emita B e volte à raiz",
          "111 chega à folha R; emita R"
        ],
        "resultado": "A sequência decodificada é ABR."
      },
      "clips": [
        {
          "speech": "Lemos o primeiro zero e chegamos à folha A. Depois, os bits um, um, zero levam a B. Os três bits um seguintes levam a R. O resultado é ABR, sem precisar de separadores.",
          "durationSeconds": 15,
          "avatarLive": true,
          "audio": "audio/huffman/s22-c1.mp3",
          "words": "audio/huffman/s22-c1.words.json",
          "card": {
            "titulo": "Decodificação",
            "itens": [
              "A",
              "B",
              "R"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Zero termina em A",
              "nota": "Emita e volte à raiz",
              "item": 0
            },
            {
              "t": 6,
              "pose": "point",
              "text": "Um, um, zero termina em B",
              "nota": "Novo percurso desde a raiz",
              "item": 1
            },
            {
              "t": 12,
              "pose": "wave",
              "text": "Um, um, um termina em R",
              "nota": "A mensagem é ABR",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s23",
      "fase": "sintese",
      "title": "Custo e limites da abordagem",
      "layout": "tabela",
      "body": "Módulo 6 · Contagem, construção e decodificação",
      "visual": {
        "colunas": [
          "Etapa",
          "Custo"
        ],
        "linhas": [
          [
            "Contar frequências",
            "O(n)"
          ],
          [
            "Construir com Min-Heap",
            "O(σ log σ)"
          ],
          [
            "Gerar os códigos",
            "O(σ)"
          ],
          [
            "Codificar a entrada",
            "O(n)"
          ],
          [
            "Decodificar",
            "O(bits)"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Contagem e codificação percorrem a entrada; a construção depende dos símbolos distintos. Frequências desiguais podem reduzir o payload. Com frequências iguais, o resultado depende do alfabeto e do código de referência. Para o arquivo, some também árvore e cabeçalho.",
          "durationSeconds": 19,
          "avatarLive": true,
          "audio": "audio/huffman/s23-c1.mp3",
          "words": "audio/huffman/s23-c1.words.json",
          "card": {
            "titulo": "Eficiência",
            "itens": [
              "Entrada",
              "Alfabeto",
              "Distribuição",
              "Dados auxiliares"
            ]
          },
          "beats": [
            {
              "t": 0.16,
              "pose": "point",
              "text": "Percorrer a entrada custa O(n)",
              "nota": "Contagem e codificação",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 6.16,
              "pose": "point",
              "text": "A construção depende de sigma",
              "nota": "Símbolos distintos",
              "item": 1,
              "linhas": [
                2,
                3
              ]
            },
            {
              "t": 9.68,
              "pose": "think",
              "text": "Compare frequências iguais",
              "nota": "Considere o código de referência",
              "item": 2,
              "linhas": [
                1,
                5
              ]
            },
            {
              "t": 15.28,
              "pose": "think",
              "text": "Some árvore e cabeçalho",
              "nota": "Avalie o arquivo completo",
              "item": 3,
              "linhas": [
                1,
                5
              ]
            }
          ]
        }
      ],
      "durationSeconds": 19
    },
    {
      "id": "s24",
      "fase": "pratica",
      "title": "Verifique a propriedade de prefixo",
      "layout": "quiz",
      "body": "Módulo 6 · Explique por que a leitura é inequívoca",
      "visual": {
        "pergunta": "Por que não precisamos de separadores entre os códigos de Huffman?",
        "opcoes": [
          {
            "texto": "Os símbolos ficam nas folhas; nenhum código é prefixo de outro.",
            "correta": true,
            "feedback": "Correto. Ao chegar a uma folha, emitimos o símbolo e voltamos à raiz."
          },
          {
            "texto": "Todos os símbolos usam códigos de mesmo comprimento.",
            "feedback": "Huffman usa comprimentos variáveis; a propriedade de prefixo evita a ambiguidade."
          },
          {
            "texto": "Cada código termina com um separador especial.",
            "feedback": "A sequência contém apenas os bits dos caminhos, sem separadores."
          }
        ],
        "dica": "Observe onde os símbolos são armazenados na árvore."
      },
      "clips": [
        {
          "speech": "Pause a aula e escolha a justificativa correta. Pense no papel das folhas e no que acontece quando o percurso chega a um símbolo. Depois, continue para ouvir a explicação.",
          "durationSeconds": 12,
          "pausa": true,
          "avatarLive": true,
          "audio": "audio/huffman/s24-c1.mp3",
          "words": "audio/huffman/s24-c1.words.json",
          "card": {
            "titulo": "Sua vez",
            "itens": [
              "Observe a árvore",
              "Escolha",
              "Continue"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Escolha uma justificativa",
              "nota": "Pense nas folhas",
              "item": 0
            },
            {
              "t": 6,
              "pose": "think",
              "text": "Pause e responda",
              "nota": "Depois retome a aula",
              "item": 1
            }
          ]
        },
        {
          "speech": "A resposta correta é que os símbolos ficam somente nas folhas. Assim, nenhum código completo é prefixo de outro. Ao chegar a uma folha, sabemos que o símbolo terminou e podemos voltar à raiz.",
          "durationSeconds": 14,
          "avatarLive": true,
          "audio": "audio/huffman/s24-c2.mp3",
          "words": "audio/huffman/s24-c2.words.json",
          "card": {
            "titulo": "Solução comentada",
            "itens": [
              "Folhas",
              "Sem prefixos",
              "Voltar à raiz"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Símbolos somente nas folhas",
              "nota": "Essa é a propriedade-chave",
              "item": 0
            },
            {
              "t": 6,
              "pose": "point",
              "text": "Nenhum código é prefixo",
              "nota": "Leitura sem ambiguidade",
              "item": 1
            },
            {
              "t": 11,
              "pose": "point",
              "text": "Emita e volte à raiz",
              "nota": "Pronto para o próximo código",
              "item": 2
            }
          ]
        }
      ],
      "motivoClipeExtra": "Atividade de verificação: o primeiro clipe pausa para a resposta e o segundo explica a propriedade de prefixo.",
      "durationSeconds": 26
    }
  ]
}
```
