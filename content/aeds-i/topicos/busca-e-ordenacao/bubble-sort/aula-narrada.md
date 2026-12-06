```aula-narrada
{
  "tema": "Bubble Sort",
  "config": {
    "personagem": "Rafa IA",
    "arquitetura": "avatarLive",
    "maxClipSeconds": 20,
    "maxSlides": 13,
    "maxClipes": 21,
    "charsPorSegundo": 14.5,
    "glossarioPronuncia": {
      "AEDS I": "AEDS um",
      "Bubble Sort": "bâbol sort",
      "Selection Sort": "selécxion sort",
      "Insertion Sort": "insértion sort",
      "O(1)": "ordem de um",
      "O(n)": "ordem de ene",
      "O(n²)": "ordem de ene ao quadrado"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "Uma fila de cartões fora de ordem",
      "layout": "gancho",
      "body": "Compare vizinhos, troque quando preciso e observe o que chega ao final",
      "pauseForActivity": true,
      "visual": {
        "cenario": "Imagine cinco cartões numerados em uma fila. Em vez de escolher o menor de uma vez, você olha dois cartões vizinhos por vez e troca os que estão na ordem errada. Uma passada completa já garante uma coisa importante.",
        "palpite": {
          "pergunta": "Depois de uma passada da esquerda para a direita em [2, 4, 1, 3, 5], o que fica garantido?",
          "opcoes": [
            {
              "texto": "O maior valor restante chega à última posição ainda livre.",
              "correta": true,
              "feedback": "Isso! Ao comparar com o vizinho da direita, o maior vai avançando até o fim da parte ainda desordenada."
            },
            {
              "texto": "O vetor inteiro fica necessariamente ordenado.",
              "correta": false,
              "feedback": "Uma passada pode deixar pares fora de ordem no começo. Ela garante apenas a posição final do maior valor restante."
            },
            {
              "texto": "O menor valor chega à primeira posição.",
              "correta": false,
              "feedback": "O menor pode avançar para a esquerda, mas só uma posição por comparação. A garantia da passada é sobre o maior."
            }
          ],
          "dica": "Acompanhe o maior número sempre que ele é comparado com o próximo cartão.",
          "explicacao": "A cada comparação, se o valor à esquerda for maior, a troca move esse valor para a direita. Assim, o maior valor da parte não ordenada termina na última posição dessa parte."
        }
      },
      "clips": [
        {
          "speech": "Imagine uma fila de cartões com números. Você não reorganiza tudo de uma vez: compara o primeiro com o segundo, depois o segundo com o terceiro, e troca apenas quando o da esquerda é maior. Esse movimento local, repetido, já começa a ordenar a fila.",
          "durationSeconds": 17,
          "avatarLive": true,
          "card": {
            "titulo": "A regra dos vizinhos",
            "itens": [
              "Compare dois valores lado a lado",
              "Troque apenas se estão fora de ordem",
              "Avance uma posição por vez"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Uma fila de cartões",
              "nota": "Pense em valores enfileirados",
              "item": 0
            },
            {
              "t": 5.52,
              "pose": "point",
              "text": "Compare somente vizinhos",
              "nota": "Troque quando a esquerda é maior",
              "item": 1
            }
          ],
          "audio": "audio/s01-c1.mp3",
          "words": "audio/s01-c1.words.json"
        },
        {
          "speech": "Agora pense no vetor dois, quatro, um, três, cinco. Depois de uma passada da esquerda para a direita, qual propriedade você espera garantir? Faça seu palpite na tela antes de continuar; observe principalmente o caminho do maior valor.",
          "durationSeconds": 17,
          "avatarLive": true,
          "card": {
            "titulo": "Faça seu palpite",
            "itens": [
              "Vetor inicial: [2, 4, 1, 3, 5]",
              "Uma passada, da esquerda para a direita",
              "O que já fica garantido?"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Acompanhe o maior valor",
              "nota": "Ele é comparado com cada vizinho à direita",
              "item": 0
            },
            {
              "t": 10.64,
              "pose": "point",
              "text": "Escolha uma resposta",
              "nota": "Responda antes de avançar",
              "item": 2
            }
          ],
          "audio": "audio/s01-c2.mp3",
          "words": "audio/s01-c2.words.json",
          "pausa": true,
          "focus": {
            "mostrar": "pergunta e opções"
          }
        },
        {
          "speech": "Isso mesmo! A cada comparação com o vizinho, o maior valor restante avança para a direita e termina na última posição livre da parte ainda desordenada.",
          "durationSeconds": 10,
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "Garantia da passada",
            "itens": [
              "Trocas empurram o maior para a direita",
              "Maior restante chega ao fim livre",
              "Parte final cresce 1 posição por passada"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Maior restante vai para o fim",
              "nota": "Trocas locais levam o maior até a borda",
              "item": 0
            },
            {
              "t": 5.5,
              "pose": "wave",
              "text": "Posição final garantida!",
              "nota": "A parte ordenada cresce uma casa por vez",
              "item": 2
            }
          ],
          "audio": "audio/s01-c3.mp3",
          "words": "audio/s01-c3.words.json"
        }
      ],
      "durationSeconds": 44,
      "motivoClipeExtra": "Atividade interativa: clipe anterior pausa esperando a resposta e o clipe final comenta a opção correta."
    },
    {
      "id": "s02",
      "fase": "previo",
      "title": "O que você vai aprender",
      "layout": "abertura",
      "body": "Bubble Sort · objetivos da aula",
      "visual": {
        "topicos": [
          "Explicar as comparações e trocas entre elementos vizinhos.",
          "Rastrear as passadas e reconhecer o sufixo já ordenado.",
          "Entender a parada antecipada usando a variável trocou.",
          "Comparar complexidade, estabilidade e memória auxiliar."
        ]
      },
      "clips": [
        {
          "speech": "Nesta aula, vamos entender a regra do Bubble Sort e acompanhar o vetor dois, quatro, um, três, cinco. Depois veremos por que a parte final fica pronta, como a variável trocou evita trabalho desnecessário e quais são os custos, a estabilidade e os limites desse algoritmo.",
          "durationSeconds": 18,
          "avatarLive": true,
          "card": {
            "titulo": "Roteiro da aula",
            "itens": [
              "Comparar e trocar vizinhos",
              "Rastrear passadas e parada antecipada",
              "Analisar custo e estabilidade"
            ]
          },
          "beats": [
            {
              "t": 0.16,
              "pose": "point",
              "text": "A regra dos vizinhos",
              "nota": "Acompanhe o vetor de exemplo",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 7.84,
              "pose": "point",
              "text": "A parte final fica ordenada",
              "nota": "Veja o papel de trocou",
              "item": 1,
              "linhas": [
                2,
                3
              ]
            },
            {
              "t": 14.24,
              "pose": "think",
              "text": "Custo, memória e estabilidade",
              "nota": "Compare os algoritmos elementares",
              "item": 2,
              "linhas": [
                4,
                4
              ]
            }
          ],
          "audio": "audio/s02-c1.mp3",
          "words": "audio/s02-c1.words.json"
        }
      ],
      "durationSeconds": 18
    },
    {
      "id": "s03",
      "fase": "conceito",
      "title": "A ideia central: comparar pares vizinhos",
      "layout": "definicao",
      "body": "Uma troca local faz os valores maiores avançarem",
      "visual": {
        "termo": "Bubble Sort",
        "definicao": "Percorre o vetor comparando V[j] com V[j + 1]. Se V[j] > V[j + 1], troca os dois; caso contrário, deixa o par como está.",
        "exemplo": "No par (4, 1), quatro é maior que um, então a troca produz (1, 4). O quatro pode continuar avançando quando é comparado com o próximo vizinho.",
        "contraexemplo": "Uma passada não ordena necessariamente o vetor inteiro. Ela garante que o maior elemento da parte ainda desordenada terminou no seu limite à direita."
      },
      "clips": [
        {
          "speech": "O Bubble Sort percorre o vetor da esquerda para a direita e compara cada par vizinho. Se o valor da esquerda for maior que o da direita, troca as posições; se já estiverem em ordem, apenas avança. A cada passo, a decisão envolve somente dois elementos.",
          "durationSeconds": 17,
          "avatarLive": true,
          "focus": {
            "passo": 0
          },
          "card": {
            "titulo": "Uma comparação por vez",
            "itens": [
              "Observe V[j] e V[j + 1]",
              "Troque se V[j] > V[j + 1]",
              "Caso contrário, avance"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "O par é sempre vizinho",
              "nota": "j e j + 1",
              "item": 0
            },
            {
              "t": 5.04,
              "pose": "point",
              "text": "A comparação decide a troca",
              "nota": "Apenas quando a esquerda é maior",
              "item": 1
            }
          ],
          "audio": "audio/s03-c1.mp3",
          "words": "audio/s03-c1.words.json"
        },
        {
          "speech": "Por exemplo, no par quatro e um, quatro é maior e os valores trocam de lugar. O quatro passa uma posição à direita e pode avançar de novo no próximo par. Por isso, o maior valor restante chega ao fim da parte não ordenada durante a passada.",
          "durationSeconds": 16,
          "avatarLive": true,
          "focus": {
            "passo": 2
          },
          "card": {
            "titulo": "O que uma passada garante",
            "itens": [
              "4 > 1: o par é trocado",
              "Valores grandes avançam à direita",
              "Só o maior restante fica no fim"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Quatro e um trocam",
              "nota": "O par fica na ordem crescente",
              "item": 0
            },
            {
              "t": 10.24,
              "pose": "think",
              "text": "Uma passada não ordena tudo",
              "nota": "Ela fixa o maior restante no final",
              "item": 2
            }
          ],
          "audio": "audio/s03-c2.mp3",
          "words": "audio/s03-c2.words.json"
        }
      ],
      "durationSeconds": 33
    },
    {
      "id": "s04",
      "fase": "processo",
      "title": "Como as passadas reduzem o trabalho",
      "layout": "processo",
      "body": "Cada passada ordena um elemento a mais no sufixo",
      "visual": {
        "etapas": [
          {
            "titulo": "Comece uma passada",
            "detalhe": "Defina trocou como false e percorra os pares vizinhos da esquerda para a direita."
          },
          {
            "titulo": "Troque quando necessário",
            "detalhe": "Se V[j] > V[j + 1], troque os valores e marque trocou como true."
          },
          {
            "titulo": "Encurte a próxima passada",
            "detalhe": "O maior valor restante já está no fim; a próxima passada pode parar antes dele."
          },
          {
            "titulo": "Encerre se nada mudou",
            "detalhe": "Se trocou continuar false, nenhum par estava invertido e o vetor já está ordenado."
          }
        ]
      },
      "clips": [
        {
          "speech": "No início de cada passada, a variável trocou recebe falso. O laço percorre os vizinhos; quando encontra um par invertido, faz a troca e marca trocou como verdadeiro. Assim, o algoritmo registra se aquela varredura realmente modificou o vetor.",
          "durationSeconds": 17,
          "avatarLive": true,
          "focus": {
            "passo": 1
          },
          "card": {
            "titulo": "Uma passada",
            "itens": [
              "Comece com trocou igual a false",
              "Compare cada par vizinho",
              "Ao trocar, marque trocou como true"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Reinicie trocou em cada passada",
              "nota": "A flag pertence a esta varredura",
              "item": 0
            },
            {
              "t": 6.4,
              "pose": "point",
              "text": "Uma troca liga a flag",
              "nota": "Indica que o vetor mudou",
              "item": 2
            }
          ],
          "audio": "audio/s04-c1.mp3",
          "words": "audio/s04-c1.words.json"
        },
        {
          "speech": "Depois da passada, o maior elemento que ainda não estava no lugar fica no final da parte ativa. A próxima varredura compara um par a menos. Se nenhuma troca ocorreu, todos os pares já estavam em ordem e o break encerra o algoritmo antecipadamente.",
          "durationSeconds": 16,
          "avatarLive": true,
          "focus": {
            "passo": 3
          },
          "card": {
            "titulo": "Sufixo e parada antecipada",
            "itens": [
              "O maior restante fixa sua posição",
              "A próxima passada encurta",
              "Sem trocas, o vetor está ordenado"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "O sufixo cresce a cada passada",
              "nota": "A parte final não precisa ser revista",
              "item": 0
            },
            {
              "t": 9.12,
              "pose": "think",
              "text": "trocou false: pare",
              "nota": "Nenhum par vizinho estava invertido",
              "item": 2
            }
          ],
          "audio": "audio/s04-c2.mp3",
          "words": "audio/s04-c2.words.json"
        }
      ],
      "durationSeconds": 33
    },
    {
      "id": "s05",
      "fase": "diagrama",
      "title": "As passadas no vetor do tópico",
      "layout": "diagrama",
      "body": "Acompanhe [2, 4, 1, 3, 5] até a parada antecipada",
      "visual": {
        "figura": "img/passadas-bubble-sort.svg",
        "legenda": "No vetor [2, 4, 1, 3, 5], a primeira passada deixa [2, 1, 3, 4, 5], a segunda deixa [1, 2, 3, 4, 5] e a terceira não faz trocas."
      },
      "clips": [
        {
          "speech": "Na primeira passada, dois e quatro já estão em ordem. Depois, quatro troca com um e avança; em seguida, troca com três e chega à posição três. O cinco já estava no final. Ao concluir, a sequência fica dois, um, três, quatro, cinco.",
          "durationSeconds": 19,
          "avatarLive": true,
          "card": {
            "titulo": "Passada 1",
            "itens": [
              "2 e 4 não trocam",
              "4 troca com 1 e depois com 3",
              "Estado: [2, 1, 3, 4, 5]"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "2 e 4 já estão em ordem",
              "nota": "A varredura começa na esquerda",
              "item": 0
            },
            {
              "t": 3.92,
              "pose": "point",
              "text": "4 avança até o índice 3",
              "nota": "O 5 já ocupava o final",
              "item": 1
            },
            {
              "t": 13.04,
              "pose": "think",
              "text": "A primeira passada termina",
              "nota": "O vetor ainda não está todo ordenado",
              "item": 2
            }
          ],
          "audio": "audio/s05-c1.mp3",
          "words": "audio/s05-c1.words.json"
        },
        {
          "speech": "Na segunda passada, dois troca com um, formando um, dois, três, quatro, cinco. O quatro e o cinco já formam o sufixo ordenado. A terceira passada confere os pares restantes; como não troca nenhum, a flag permite parar.",
          "durationSeconds": 17,
          "avatarLive": true,
          "card": {
            "titulo": "Passadas 2 e 3",
            "itens": [
              "Na passada 2, 2 troca com 1",
              "Sufixo final: [4, 5]",
              "Passada 3 sem trocas: encerra"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "1 chega à primeira posição",
              "nota": "A segunda passada corrige o começo",
              "item": 0
            },
            {
              "t": 7.04,
              "pose": "point",
              "text": "4 e 5 já estão fixos",
              "nota": "O sufixo ordenado não é revisitado",
              "item": 1
            },
            {
              "t": 13.68,
              "pose": "wave",
              "text": "Nenhuma troca: pare",
              "nota": "A terceira passada confirma a ordem",
              "item": 2
            }
          ],
          "audio": "audio/s05-c2.mp3",
          "words": "audio/s05-c2.words.json"
        }
      ],
      "durationSeconds": 36
    },
    {
      "id": "s06",
      "fase": "exemplo",
      "title": "Rastreamento: comparações e trocas",
      "layout": "exemplo-resolvido",
      "body": "Vetor inicial: [2, 4, 1, 3, 5]",
      "visual": {
        "problema": "Ordene o vetor em ordem crescente usando o Bubble Sort com a flag trocou.",
        "passos": [
          {
            "titulo": "Passada 1 · início",
            "detalhe": "Compara (2, 4): não troca. Em (4, 1), troca e produz [2, 1, 4, 3, 5]."
          },
          {
            "titulo": "Passada 1 · fim",
            "detalhe": "Em (4, 3), troca; (4, 5) não troca. Resultado: [2, 1, 3, 4, 5], com 5 no final."
          },
          {
            "titulo": "Passada 2",
            "detalhe": "Troca (2, 1) e depois os pares restantes já estão em ordem. Resultado: [1, 2, 3, 4, 5]."
          },
          {
            "titulo": "Passada 3",
            "detalhe": "Compara (1, 2) e (2, 3). Não há trocas; trocou permanece false e o algoritmo para."
          },
          {
            "titulo": "Contagem final",
            "detalhe": "Foram 9 comparações e 3 trocas. A quarta passada foi evitada."
          }
        ],
        "resultado": "O vetor ordenado é [1, 2, 3, 4, 5]."
      },
      "clips": [
        {
          "speech": "Vamos rastrear cada mudança. Na passada um, dois com quatro não troca. Quatro com um troca, deixando dois, um, quatro, três, cinco. Depois quatro troca com três e para diante do cinco. A primeira passada termina em dois, um, três, quatro, cinco.",
          "durationSeconds": 21,
          "avatarLive": true,
          "focus": {
            "passo": 2
          },
          "card": {
            "titulo": "Passada 1 · da esquerda à direita",
            "itens": [
              "(2, 4): mantém",
              "(4, 1) e (4, 3): trocam",
              "Resultado: [2, 1, 3, 4, 5]"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Primeiro par: nenhuma troca",
              "nota": "2 não é maior que 4",
              "item": 0,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 6.08,
              "pose": "point",
              "text": "4 avança em duas trocas",
              "nota": "Primeiro passa por 1, depois por 3",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 15.6,
              "pose": "think",
              "text": "A primeira passada conclui",
              "nota": "5 permanece no final",
              "item": 2,
              "linhas": [
                3,
                3
              ]
            }
          ],
          "audio": "audio/s06-c1.mp3",
          "words": "audio/s06-c1.words.json"
        },
        {
          "speech": "Na segunda passada, dois troca com um, e os pares seguintes já estão em ordem. Na terceira, as duas comparações restantes também não trocam; por isso, trocou fica falso e o algoritmo termina. Ao todo, são nove comparações e três trocas.",
          "durationSeconds": 17,
          "avatarLive": true,
          "focus": {
            "passo": 6
          },
          "card": {
            "titulo": "Parada antecipada",
            "itens": [
              "Passada 2: [1, 2, 3, 4, 5]",
              "Passada 3: zero trocas",
              "Total: 9 comparações e 3 trocas"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A segunda passada corrige o início",
              "nota": "2 troca com 1",
              "item": 0,
              "linhas": [
                4,
                4
              ]
            },
            {
              "t": 5.44,
              "pose": "think",
              "text": "A terceira passada não troca",
              "nota": "trocou continua false",
              "item": 1,
              "linhas": [
                5,
                5
              ]
            },
            {
              "t": 9.28,
              "pose": "wave",
              "text": "Pare antes da quarta passada",
              "nota": "9 comparações e 3 trocas",
              "item": 2,
              "linhas": [
                6,
                7
              ]
            }
          ],
          "audio": "audio/s06-c2.mp3",
          "words": "audio/s06-c2.words.json"
        }
      ],
      "durationSeconds": 38
    },
    {
      "id": "s07",
      "fase": "aplicacao",
      "title": "Implementação em C",
      "layout": "codigo",
      "body": "Laços, limite decrescente e flag de parada",
      "erroComum": "O limite j < n - 1 - i protege o acesso V[j + 1] e evita revisitar o sufixo já ordenado. Não troque valores iguais com >=: o operador estrito > preserva a estabilidade.",
      "visual": {
        "trecho": "#include <stdbool.h>\n\nvoid trocar(int *a, int *b) {\n    int temp = *a;\n    *a = *b;\n    *b = temp;\n}\n\nvoid bubble_sort(int V[], int n) {\n    for (int i = 0; i < n - 1; i++) {\n        bool trocou = false;\n        for (int j = 0; j < n - 1 - i; j++) {\n            if (V[j] > V[j + 1]) {\n                trocar(&V[j], &V[j + 1]);\n                trocou = true;\n            }\n        }\n        if (!trocou) break;\n    }\n}",
        "explicacao": "O laço externo controla as passadas; o interno compara pares adjacentes até o limite da parte ainda desordenada. A flag trocou permite interromper após uma passada sem modificações."
      },
      "clips": [
        {
          "speech": "Na função em linguagem C, o laço externo controla as passadas. O laço interno percorre os índices j enquanto ainda existe um vizinho à direita. Se V de j for maior que V de j mais um, trocar inverte o par e o maior avança.",
          "durationSeconds": 16,
          "avatarLive": true,
          "card": {
            "titulo": "Laços e comparação",
            "itens": [
              "i controla as passadas",
              "j percorre pares vizinhos",
              "A condição usa V[j] > V[j + 1]"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "O laço externo faz as passadas",
              "nota": "i avança a cada varredura",
              "item": 0,
              "linhas": [
                9,
                10
              ]
            },
            {
              "t": 2,
              "pose": "point",
              "text": "O laço interno compara vizinhos",
              "nota": "O limite diminui com i",
              "item": 1,
              "linhas": [
                11,
                12
              ]
            },
            {
              "t": 9.84,
              "pose": "point",
              "text": "Troque se a esquerda for maior",
              "nota": "Assim o maior avança",
              "item": 2,
              "linhas": [
                12,
                14
              ]
            }
          ],
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json"
        },
        {
          "speech": "A flag trocou volta a falso no começo de cada passada e muda para verdadeiro quando há uma troca. Se continuar falsa até o fim, o break para. Além disso, usar maior estrito, e não maior ou igual, evita inverter elementos empatados e mantém a estabilidade.",
          "durationSeconds": 18,
          "avatarLive": true,
          "card": {
            "titulo": "Flag e estabilidade",
            "itens": [
              "Reinicie trocou em cada passada",
              "Sem trocas, execute break",
              "O operador > mantém empates"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A flag registra mudanças",
              "nota": "true ao trocar; false no início",
              "item": 0,
              "linhas": [
                10,
                15
              ]
            },
            {
              "t": 5.92,
              "pose": "think",
              "text": "Sem mudança, interrompa",
              "nota": "Evita passadas desnecessárias",
              "item": 1,
              "linhas": [
                18,
                18
              ]
            },
            {
              "t": 9.52,
              "pose": "point",
              "text": "Maior estrito: algoritmo estável",
              "nota": "Valores iguais não se cruzam",
              "item": 2,
              "linhas": [
                12,
                15
              ]
            }
          ],
          "audio": "audio/s07-c2.mp3",
          "words": "audio/s07-c2.words.json"
        }
      ],
      "durationSeconds": 34
    },
    {
      "id": "s08",
      "fase": "analise",
      "title": "Complexidade e comparação",
      "layout": "comparativo",
      "body": "A flag melhora o melhor caso, mas não elimina o custo quadrático geral",
      "visual": {
        "colunas": [
          "Algoritmo",
          "Melhor caso",
          "Caso médio",
          "Pior caso",
          "Memória extra",
          "Estável?"
        ],
        "linhas": [
          [
            "Bubble Sort",
            "O(n), com trocou",
            "O(n²)",
            "O(n²)",
            "O(1)",
            "Sim"
          ],
          [
            "Selection Sort",
            "O(n²)",
            "O(n²)",
            "O(n²)",
            "O(1)",
            "Não, na versão padrão"
          ],
          [
            "Insertion Sort",
            "O(n)",
            "O(n²)",
            "O(n²)",
            "O(1)",
            "Sim"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Com a flag, um vetor já ordenado precisa de uma passada: n menos um comparações e nenhuma troca, portanto o melhor caso é ordem de n. No caso médio e no pior, o Bubble Sort continua quadrático; além disso, usa memória auxiliar constante.",
          "durationSeconds": 17,
          "avatarLive": true,
          "card": {
            "titulo": "Custo do Bubble Sort",
            "itens": [
              "Melhor caso: O(n)",
              "Médio e pior: O(n²)",
              "Memória auxiliar: O(1)"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Vetor ordenado: O(n)",
              "nota": "Uma passada, n - 1 comparações",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 9.04,
              "pose": "think",
              "text": "Médio e pior: O(n²)",
              "nota": "A flag não muda esses limites",
              "item": 1,
              "linhas": [
                2,
                3
              ]
            },
            {
              "t": 13.12,
              "pose": "point",
              "text": "Ordena no próprio vetor",
              "nota": "Memória auxiliar O(1)",
              "item": 2,
              "linhas": [
                4,
                4
              ]
            }
          ],
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json"
        },
        {
          "speech": "Compare os três algoritmos elementares. Bubble e Insertion podem ser estáveis; o Selection Sort padrão não é, pois uma troca distante pode inverter empatados. O Selection reduz o número de trocas, enquanto o Insertion costuma aproveitar melhor vetores quase ordenados.",
          "durationSeconds": 18,
          "avatarLive": true,
          "card": {
            "titulo": "Três algoritmos elementares",
            "itens": [
              "Bubble e Insertion são estáveis",
              "Selection usa poucas trocas",
              "Todos usam O(1) de memória extra"
            ]
          },
          "beats": [
            {
              "t": 0.08,
              "pose": "point",
              "text": "Bubble e Insertion são estáveis",
              "nota": "O Selection padrão é instável",
              "item": 0,
              "linhas": [
                1,
                3
              ]
            },
            {
              "t": 10.88,
              "pose": "point",
              "text": "Selection reduz trocas",
              "nota": "No máximo n - 1 trocas",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 13.36,
              "pose": "think",
              "text": "Insertion aproveita quase ordem",
              "nota": "Compare o caso melhor na tabela",
              "item": 2,
              "linhas": [
                3,
                3
              ]
            }
          ],
          "audio": "audio/s08-c2.mp3",
          "words": "audio/s08-c2.words.json"
        }
      ],
      "durationSeconds": 35
    },
    {
      "id": "s09",
      "fase": "verificacao",
      "title": "Mito ou realidade: elementos pequenos",
      "layout": "mito-realidade",
      "body": "Uma passada também leva o menor valor até o começo?",
      "pauseForActivity": true,
      "visual": {
        "afirmacao": "Em uma única passada, um elemento pequeno que começa no fim do vetor consegue chegar até a primeira posição.",
        "mito": true,
        "dica": "Cada troca envolve apenas posições vizinhas.",
        "explicacao": "Mito. Um elemento pequeno no fim pode se mover no máximo uma posição à esquerda por passada. Por isso é chamado de tartaruga; já um valor grande pode avançar várias posições para a direita."
      },
      "clips": [
        {
          "speech": "Pense em um valor pequeno que começa no final do vetor. Será que uma passada o leva diretamente até o começo? Faça sua escolha na tela. Lembre-se de que o algoritmo só compara e troca posições vizinhas.",
          "durationSeconds": 15,
          "avatarLive": true,
          "card": {
            "titulo": "Mito ou realidade?",
            "itens": [
              "Um valor pequeno começa no fim",
              "As trocas são entre vizinhos",
              "Decida antes de ver a explicação"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Um valor pequeno no fim",
              "nota": "Ele quer chegar ao começo",
              "item": 0
            },
            {
              "t": 10.08,
              "pose": "point",
              "text": "Trocas somente entre vizinhos",
              "nota": "Escolha mito ou realidade",
              "item": 1
            }
          ],
          "audio": "audio/s09-c1.mp3",
          "words": "audio/s09-c1.words.json",
          "pausa": true,
          "focus": {
            "mostrar": "pergunta e opções"
          }
        },
        {
          "speech": "É mito! Como cada troca envolve apenas posições vizinhas, um valor pequeno lá no fim anda no máximo uma casa para a esquerda por passada — por isso é chamado de tartaruga.",
          "durationSeconds": 12,
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "É mito!",
            "itens": [
              "Só troca elementos vizinhos",
              "Valor pequeno anda 1 casa por passada",
              "Por isso é chamado de tartaruga"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Mito! Avança só 1 casa por passada",
              "nota": "Trocas adjacentes limitam o retorno",
              "item": 0
            },
            {
              "t": 6,
              "pose": "think",
              "text": "O efeito tartaruga",
              "nota": "Elementos pequenos demoram para voltar",
              "item": 2
            }
          ],
          "audio": "audio/s09-c2.mp3",
          "words": "audio/s09-c2.words.json"
        }
      ],
      "durationSeconds": 27,
      "motivoClipeExtra": "Atividade interativa: clipe anterior pausa esperando a resposta e o clipe final comenta a opção correta."
    },
    {
      "id": "s10",
      "fase": "verificacao",
      "title": "Quiz: resultado da primeira passada",
      "layout": "quiz",
      "body": "Rastreie os pares da esquerda para a direita",
      "pauseForActivity": true,
      "visual": {
        "pergunta": "Qual é o vetor depois da primeira passada do Bubble Sort sobre [2, 4, 1, 3, 5]?",
        "opcoes": [
          {
            "texto": "[1, 2, 3, 4, 5]",
            "correta": false,
            "feedback": "Esse é o vetor final, mas uma única passada não o ordena completamente."
          },
          {
            "texto": "[2, 1, 3, 4, 5]",
            "correta": true,
            "feedback": "Correto. Quatro troca com um e depois com três; os outros pares não trocam."
          },
          {
            "texto": "[2, 4, 1, 3, 5]",
            "correta": false,
            "feedback": "Há trocas: quatro é maior que um e também maior que três."
          },
          {
            "texto": "[1, 2, 4, 3, 5]",
            "correta": false,
            "feedback": "Acompanhe quatro: depois de trocar com um, ele ainda precisa ser comparado com três."
          }
        ],
        "dica": "Percorra (2, 4), (4, 1), (4, 3) e (4, 5), trocando apenas quando o primeiro valor for maior.",
        "explicacao": "A varredura mantém [2, 4], troca (4, 1), troca (4, 3) e mantém (4, 5). O estado final da passada é [2, 1, 3, 4, 5]."
      },
      "clips": [
        {
          "speech": "Agora aplique a regra ao vetor dois, quatro, um, três, cinco. Qual sequência resulta depois de uma passada completa? Pause a aula, percorra os pares na ordem e escolha uma alternativa. Depois, confira o feedback para comparar seu rastreamento.",
          "durationSeconds": 18,
          "avatarLive": true,
          "card": {
            "titulo": "Teste seu rastreamento",
            "itens": [
              "Comece em (2, 4)",
              "Siga da esquerda para a direita",
              "Troque apenas pares invertidos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Percorra os pares em sequência",
              "nota": "Não pule a comparação (4, 3)",
              "item": 0
            },
            {
              "t": 5.2,
              "pose": "think",
              "text": "Qual estado sobra no final?",
              "nota": "Responda antes de continuar",
              "item": 2
            }
          ],
          "audio": "audio/s10-c1.mp3",
          "words": "audio/s10-c1.words.json",
          "pausa": true,
          "focus": {
            "mostrar": "pergunta e opções"
          }
        },
        {
          "speech": "Correto: dois, um, três, quatro e cinco! O quatro troca com o um e depois com o três, enquanto os demais pares já estão em ordem.",
          "durationSeconds": 10,
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "Resultado da 1ª passada",
            "itens": [
              "(2, 4) mantém; (4, 1) troca",
              "(4, 3) troca; (4, 5) mantém",
              "Saída: [2, 1, 3, 4, 5]"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Saída: [2, 1, 3, 4, 5]",
              "nota": "O 4 troca com 1 e depois com 3",
              "item": 0
            },
            {
              "t": 5,
              "pose": "wave",
              "text": "Maior valor (5) já no fim",
              "nota": "Seguimos para a próxima passada",
              "item": 2
            }
          ],
          "audio": "audio/s10-c2.mp3",
          "words": "audio/s10-c2.words.json"
        }
      ],
      "durationSeconds": 28,
      "motivoClipeExtra": "Atividade interativa: clipe anterior pausa esperando a resposta e o clipe final comenta a opção correta."
    },
    {
      "id": "s11",
      "fase": "sintese",
      "title": "Quatro cartões e o próximo módulo",
      "layout": "recap",
      "body": "Revise as ideias essenciais do Bubble Sort",
      "visual": {
        "cartoes": [
          {
            "frente": "O que acontece em cada passada?",
            "verso": "Pares vizinhos são comparados; quando estão invertidos, trocam. O maior elemento ainda não ordenado termina no limite direito da parte ativa."
          },
          {
            "frente": "Quando o algoritmo pode parar antes?",
            "verso": "Quando uma passada completa não faz trocas: trocou permanece false e todos os pares vizinhos estão em ordem."
          },
          {
            "frente": "Por que o Bubble Sort padrão é estável?",
            "verso": "A condição usa > estrito. Valores iguais não são trocados entre si, então sua ordem relativa é preservada."
          },
          {
            "frente": "Quais são custo e memória auxiliar?",
            "verso": "Com a flag, o melhor caso é O(n); médio e pior são O(n²). A ordenação é in-place e usa O(1) de memória extra."
          }
        ]
      },
      "conexao": {
        "texto": "Próximo tópico: Selection Sort, que procura o menor valor restante e reduz as trocas. Depois estudaremos Insertion Sort e sua conexão com Shellsort."
      },
      "clips": [
        {
          "speech": "Revise os quatro cartões: a passada move o maior restante para o fim, a flag encerra quando não há trocas, o teste estrito mantém a estabilidade e a memória extra é constante. No próximo tópico, vamos comparar essa estratégia com a seleção direta do menor elemento.",
          "durationSeconds": 17,
          "avatarLive": true,
          "card": {
            "titulo": "Fechamento",
            "itens": [
              "Vizinhos e sufixo ordenado",
              "trocou permite parar",
              "Agora: Selection Sort"
            ]
          },
          "beats": [
            {
              "t": 0.16,
              "pose": "point",
              "text": "Revise os quatro flashcards",
              "nota": "Teste sua memória antes de avançar",
              "item": 0
            },
            {
              "t": 4.32,
              "pose": "think",
              "text": "Uma passada sem trocas encerra",
              "nota": "A flag evita trabalho extra",
              "item": 1
            },
            {
              "t": 10.88,
              "pose": "wave",
              "text": "Próximo: Selection Sort",
              "nota": "Depois, Insertion Sort e Shellsort",
              "item": 2
            }
          ],
          "audio": "audio/s11-c1.mp3",
          "words": "audio/s11-c1.words.json"
        }
      ],
      "durationSeconds": 17
    }
  ]
}
```
