```aula-narrada
{
  "tema": "Heaps Binários",
  "config": {
    "personagem": "Rafa IA",
    "arquitetura": "avatarLive",
    "maxClipSeconds": 15,
    "maxSlides": 10,
    "maxClipes": 11,
    "charsPorSegundo": 14.5,
    "glossarioPronuncia": {
      "Heap": "ríp",
      "Max-Heap": "méx ríp",
      "Min-Heap": "mín ríp",
      "sift-up": "sift áp",
      "sift-down": "sift dáun",
      "O(log n)": "ordem logarítmica",
      "O(n)": "ordem linear",
      "O(1)": "ordem de um"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "previo",
      "title": "Como encontrar rapidamente a maior prioridade?",
      "layout": "abertura",
      "body": "Heaps Binários · prioridade, vetor e operações",
      "visual": {
        "topicos": [
          "Diferenciar Max-Heap e Min-Heap",
          "Mapear a árvore em um vetor",
          "Inserir, extrair e construir heaps"
        ]
      },
      "clips": [
        {
          "speech": "Um Heap mantém o maior ou o menor elemento na raiz, de acordo com a prioridade escolhida. Vamos ver como essa árvore quase completa cabe em um vetor e como suas operações funcionam.",
          "durationSeconds": 12,
          "direction": "warm smile, welcoming",
          "avatarLive": true,
          "card": {
            "titulo": "Roteiro da aula",
            "itens": [
              "Prioridade na raiz",
              "Árvore e vetor",
              "Operações e custos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "A raiz guarda a prioridade do momento",
              "nota": "Máximo ou mínimo, conforme o Heap",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "A árvore cabe em um vetor",
              "nota": "A forma quase completa evita lacunas",
              "item": 1
            },
            {
              "t": 8,
              "pose": "think",
              "text": "Subir e descer restauram a regra",
              "nota": "Sift-up, sift-down e build-heap",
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
      "fase": "conceito",
      "title": "Heap ordena pai e filhos, não todos os valores",
      "layout": "diagrama",
      "body": "A árvore quase completa pode ser representada em um vetor",
      "visual": {
        "figura": "../imagens/heap-estrutura.svg",
        "legenda": "A forma da árvore define as posições do vetor; a prioridade compara cada pai com seus filhos."
      },
      "clips": [
        {
          "speech": "Um Heap é uma árvore binária quase completa: o último nível pode estar incompleto, mas é preenchido da esquerda para a direita. No Max-Heap, cada pai é maior ou igual aos filhos.",
          "durationSeconds": 12,
          "direction": "calm and explanatory, gestures toward the diagram",
          "avatarLive": true,
          "card": {
            "titulo": "Forma e propriedade",
            "itens": [
              "Quase completo",
              "Último nível à esquerda",
              "Max-Heap: pai maior ou igual aos filhos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A forma é quase completa",
              "nota": "O último nível cresce da esquerda",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Não deixe lacunas no vetor",
              "nota": "A forma mantém os índices contíguos",
              "item": 1
            },
            {
              "t": 9,
              "pose": "think",
              "text": "Compare pai e filhos",
              "nota": "No Max-Heap, o pai não é menor",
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
      "fase": "conceito",
      "title": "Índices calculam pai e filhos",
      "layout": "comparativo",
      "body": "Vetor indexado a partir de zero · i é a posição do nó",
      "visual": {
        "colunas": [
          "Relação",
          "Fórmula do índice"
        ],
        "linhas": [
          [
            "Pai",
            "⌊(i − 1) / 2⌋"
          ],
          [
            "Filho esquerdo",
            "2i + 1"
          ],
          [
            "Filho direito",
            "2i + 2"
          ],
          [
            "Exemplo para i = 4",
            "Pai 1 · esquerdo 9 · direito 10"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Com índices começando em zero, o pai de i fica em piso de i menos um sobre dois. Os filhos ficam em dois i mais um e dois i mais dois.",
          "durationSeconds": 9,
          "direction": "clear explanatory tone",
          "avatarLive": true,
          "card": {
            "titulo": "Aritmética de índices",
            "itens": [
              "Pai: piso de (i − 1) / 2",
              "Esquerdo: 2i + 1",
              "Direito: 2i + 2"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Comece com índice zero",
              "nota": "A raiz fica em V[0]",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Calcule o pai com i menos um",
              "nota": "Divida por dois usando inteiro",
              "item": 1
            },
            {
              "t": 8,
              "pose": "wave",
              "text": "Os filhos ficam em 2i mais 1 e 2",
              "nota": "Sem ponteiros entre nós",
              "item": 2
            }
          ],
          "audio": "audio/s03-c1.mp3",
          "words": "audio/s03-c1.words.json"
        }
      ],
      "durationSeconds": 9
    },
    {
      "id": "s04",
      "fase": "exemplo",
      "title": "Sift-up sobe enquanto o filho tem prioridade",
      "layout": "diagrama",
      "body": "Inserção em Max-Heap · acrescente 95 ao final",
      "visual": {
        "figura": "../imagens/heap-sift-up.svg",
        "legenda": "O novo valor sobe trocando de posição com o pai enquanto for maior."
      },
      "clips": [
        {
          "speech": "Para inserir, coloque o valor na primeira posição livre. No Max-Heap, compare-o com o pai e troque enquanto for maior. Ao inserir 95, ele sobe até a raiz.",
          "durationSeconds": 12,
          "direction": "step-by-step explanation, gestures upward",
          "avatarLive": true,
          "card": {
            "titulo": "Inserir com sift-up",
            "itens": [
              "Acrescente no fim",
              "Compare com o pai",
              "Troque enquanto for maior"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Preserve a forma da árvore",
              "nota": "Coloque 95 na primeira posição livre",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Compare 95 com o pai",
              "nota": "O filho tem prioridade maior",
              "item": 1
            },
            {
              "t": 8,
              "pose": "wave",
              "text": "Troque até a regra valer",
              "nota": "95 pode alcançar a raiz",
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
      "fase": "exemplo",
      "title": "Sift-down restaura o Heap após extrair a raiz",
      "layout": "processo",
      "body": "Max-Heap · retire o maior valor da raiz",
      "visual": {
        "etapas": [
          {
            "titulo": "Guarde a raiz",
            "detalhe": "A raiz contém o maior valor."
          },
          {
            "titulo": "Mova o último valor",
            "detalhe": "Coloque o último elemento do vetor na raiz e reduza o tamanho."
          },
          {
            "titulo": "Desça pelo maior filho",
            "detalhe": "Troque com o maior filho enquanto o pai for menor que ele."
          }
        ]
      },
      "clips": [
        {
          "speech": "Para extrair o máximo, guarde a raiz, mova o último elemento para V zero e diminua o tamanho. Depois, troque-o com o maior filho até restaurar a propriedade.",
          "durationSeconds": 11,
          "direction": "clear step-by-step explanation",
          "avatarLive": true,
          "card": {
            "titulo": "Extrair com sift-down",
            "itens": [
              "Guarde o máximo",
              "Último elemento vai à raiz",
              "Desça trocando com o maior filho"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A raiz é o máximo",
              "nota": "Guarde esse valor para retornar",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Leve o último à raiz",
              "nota": "Reduza o tamanho do vetor",
              "item": 1
            },
            {
              "t": 8,
              "pose": "think",
              "text": "Desça pelo maior filho",
              "nota": "Pare quando a propriedade for restaurada",
              "item": 2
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
      "fase": "conceito",
      "title": "Build-heap transforma um vetor em O(n)",
      "layout": "processo",
      "body": "Aplique sift-down dos nós internos até a raiz",
      "visual": {
        "etapas": [
          {
            "titulo": "Encontre o último nó interno",
            "detalhe": "Comece no índice piso de n sobre 2 menos 1."
          },
          {
            "titulo": "Processe de trás para frente",
            "detalhe": "Aplique sift-down em cada índice até chegar à raiz."
          },
          {
            "titulo": "Ordene extraindo raízes",
            "detalhe": "HeapSort extrai n menos 1 raízes e custa O(n log n), com memória auxiliar O(1)."
          }
        ]
      },
      "clips": [
        {
          "speech": "Build-heap aplica sift-down de trás para frente, do último nó interno até a raiz. Apesar de chamar sift-down várias vezes, a construção total custa ordem linear.",
          "durationSeconds": 12,
          "direction": "explanatory tone, indicating a bottom-up sequence",
          "avatarLive": true,
          "card": {
            "titulo": "Construir e ordenar",
            "itens": [
              "Comece no último nó interno",
              "Aplique sift-down até a raiz",
              "Build-heap custa O(n)"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Comece no último nó interno",
              "nota": "Piso de n sobre dois menos um",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Suba os índices até zero",
              "nota": "Aplique sift-down em cada posição",
              "item": 1
            },
            {
              "t": 8,
              "pose": "wave",
              "text": "A construção total é linear",
              "nota": "HeapSort depois custa O(n log n)",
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
      "title": "A raiz é rápida; buscar qualquer valor não",
      "layout": "comparativo",
      "body": "O Heap garante prioridade vertical, não ordenação horizontal",
      "visual": {
        "colunas": [
          "Operação",
          "Custo"
        ],
        "linhas": [
          [
            "Consultar a raiz",
            "O(1)"
          ],
          [
            "Inserir",
            "O(log n)"
          ],
          [
            "Extrair a raiz",
            "O(log n)"
          ],
          [
            "Construir Heap",
            "O(n)"
          ],
          [
            "Buscar um valor qualquer",
            "O(n)"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Consultar a raiz custa ordem de um. Inserção e extração percorrem no máximo a altura, então custam ordem logarítmica. Buscar um valor arbitrário pode exigir varredura linear.",
          "durationSeconds": 13,
          "direction": "clear explanatory tone",
          "avatarLive": true,
          "card": {
            "titulo": "Complexidades principais",
            "itens": [
              "Raiz: O(1)",
              "Inserir e extrair: O(log n)",
              "Busca arbitrária: O(n)"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A raiz está em V zero",
              "nota": "Consulta em tempo constante",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Subir ou descer segue a altura",
              "nota": "Operações logarítmicas",
              "item": 1
            },
            {
              "t": 8,
              "pose": "think",
              "text": "Não há ordem entre irmãos",
              "nota": "Busca arbitrária pode ser linear",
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
      "fase": "aplicacao",
      "title": "Heaps atendem filas de prioridade",
      "layout": "comparativo",
      "body": "Escolha Max-Heap ou Min-Heap de acordo com a prioridade desejada",
      "visual": {
        "colunas": [
          "Estrutura",
          "Raiz",
          "Exemplo de uso"
        ],
        "linhas": [
          [
            "Max-Heap",
            "Maior chave",
            "Selecionar a maior prioridade"
          ],
          [
            "Min-Heap",
            "Menor chave",
            "Selecionar a menor prioridade"
          ],
          [
            "HeapSort",
            "Extrai raízes repetidamente",
            "Ordenar em O(n log n)"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Use um Max-Heap para consultar a maior prioridade ou um Min-Heap para consultar a menor. Heaps aparecem em escalonamento, no algoritmo de Dijkstra e no HeapSort.",
          "durationSeconds": 11,
          "direction": "engaging explanatory tone",
          "avatarLive": true,
          "card": {
            "titulo": "Onde os Heaps ajudam?",
            "itens": [
              "Filas de prioridade",
              "Escalonamento e Dijkstra",
              "HeapSort"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Max-Heap prioriza o maior",
              "nota": "A raiz traz o máximo",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Min-Heap prioriza o menor",
              "nota": "A raiz traz o mínimo",
              "item": 1
            },
            {
              "t": 8,
              "pose": "wave",
              "text": "Também aparece no HeapSort",
              "nota": "E em algoritmos de prioridade",
              "item": 2
            }
          ],
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json"
        }
      ],
      "durationSeconds": 11
    },
    {
      "id": "s09",
      "fase": "pratica",
      "title": "Calcule as posições a partir do índice",
      "layout": "quiz",
      "body": "Vetor de Heap indexado a partir de zero",
      "visual": {
        "pergunta": "Para um nó no índice i = 4, quais são os índices do pai, do filho esquerdo e do filho direito?",
        "opcoes": [
          {
            "texto": "Pai 1, esquerdo 9, direito 10.",
            "correta": true,
            "feedback": "Correto: piso de (4 − 1) / 2 = 1; os filhos são 2 × 4 + 1 = 9 e 2 × 4 + 2 = 10."
          },
          {
            "texto": "Pai 2, esquerdo 8, direito 9.",
            "correta": false,
            "feedback": "Reaplique as fórmulas para índice base zero."
          },
          {
            "texto": "Pai 1, esquerdo 8, direito 10.",
            "correta": false,
            "feedback": "O índice do filho esquerdo é 2i + 1."
          }
        ],
        "dica": "Use pai = piso de (i − 1) / 2; esquerdo = 2i + 1; direito = 2i + 2.",
        "explicacao": "Para i igual a 4, o pai está no índice 1, o filho esquerdo no 9 e o direito no 10."
      },
      "clips": [
        {
          "speech": "Desafio: em um vetor indexado a partir de zero, um nó está no índice quatro. Quais são os índices de seu pai, de seu filho esquerdo e do direito?",
          "durationSeconds": 10,
          "direction": "looks expectantly at the camera, encouraging smile",
          "pausa": true,
          "avatarLive": true,
          "focus": {
            "mostrar": "pergunta e opções"
          },
          "card": {
            "titulo": "Desafio · Índices do Heap",
            "itens": [
              "Use as três fórmulas",
              "Substitua i por quatro",
              "Escolha a resposta"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "O índice atual é quatro",
              "nota": "A indexação começa em zero",
              "item": 0
            },
            {
              "t": 4,
              "pose": "think",
              "text": "Calcule pai e dois filhos",
              "nota": "Use as fórmulas do vetor",
              "item": 1
            },
            {
              "t": 8,
              "pose": "think",
              "text": "Escolha os três índices",
              "nota": "Pausa para responder",
              "item": 2
            }
          ],
          "audio": "audio/s09-c1.mp3",
          "words": "audio/s09-c1.words.json"
        },
        {
          "speech": "A resposta é pai um, filho esquerdo nove e filho direito dez. O pai usa piso de i menos um sobre dois; os filhos usam dois i mais um e dois i mais dois.",
          "durationSeconds": 11,
          "direction": "satisfied smile, confident tone",
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "Gabarito comentado",
            "itens": [
              "Pai: índice 1",
              "Esquerdo: índice 9",
              "Direito: índice 10"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "O pai está no índice um",
              "nota": "Piso de três sobre dois",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "O filho esquerdo está no nove",
              "nota": "Dois vezes quatro mais um",
              "item": 1
            },
            {
              "t": 8,
              "pose": "point",
              "text": "O filho direito está no dez",
              "nota": "Dois vezes quatro mais dois",
              "item": 2
            }
          ],
          "audio": "audio/s09-c2.mp3",
          "words": "audio/s09-c2.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: o primeiro clipe pausa para a resposta; o segundo comenta os cálculos.",
      "durationSeconds": 21
    },
    {
      "id": "s10",
      "fase": "pratica",
      "title": "Prioridade, estrutura e vetor resumem o Heap",
      "layout": "recap",
      "body": "Um Heap é uma fila de prioridade eficiente, não uma ABB",
      "visual": {
        "pontos": [
          "Árvore quase completa, preenchida da esquerda para a direita",
          "Max-Heap e Min-Heap ordenam apenas pai e filhos",
          "Vetor permite calcular pai e filhos por índice",
          "Sift-up, sift-down e build-heap restauram a propriedade"
        ]
      },
      "clips": [
        {
          "speech": "Lembre: a forma quase completa permite guardar o Heap em vetor. A raiz dá acesso rápido à prioridade; sift-up, sift-down e build-heap mantêm a regra entre pais e filhos.",
          "durationSeconds": 12,
          "direction": "warm concluding tone, confident nod",
          "avatarLive": true,
          "card": {
            "titulo": "Síntese · Heaps",
            "itens": [
              "Forma quase completa",
              "Prioridade na raiz",
              "Operações restauram a propriedade"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A forma permite usar vetor",
              "nota": "Índices substituem ponteiros",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "A raiz mostra a prioridade",
              "nota": "Maior no Max-Heap, menor no Min-Heap",
              "item": 1
            },
            {
              "t": 8,
              "pose": "wave",
              "text": "Suba, desça ou construa",
              "nota": "Sift-up, sift-down e build-heap",
              "item": 2
            }
          ],
          "audio": "audio/s10-c1.mp3",
          "words": "audio/s10-c1.words.json"
        }
      ],
      "durationSeconds": 12
    }
  ]
}
```
