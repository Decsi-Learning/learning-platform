```aula-narrada
{
  "tema": "Selection Sort",
  "config": {
    "personagem": "Rafa IA",
    "arquitetura": "avatarLive",
    "maxClipSeconds": 20,
    "maxSlides": 13,
    "maxClipes": 21,
    "charsPorSegundo": 14.5,
    "glossarioPronuncia": {
      "AEDS I": "AEDS um",
      "Selection Sort": "selécxion sort",
      "Bubble Sort": "bâbol sort",
      "Insertion Sort": "insértion sort",
      "min_idx": "min índice",
      "O(1)": "ordem de um",
      "O(n)": "ordem de ene",
      "O(n²)": "ordem de ene ao quadrado"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "Encontre o menor livro da parte livre",
      "layout": "gancho",
      "body": "Selecione o menor restante e leve-o à próxima posição definitiva",
      "pauseForActivity": true,
      "visual": {
        "cenario": "Imagine organizar livros por altura em uma prateleira. Em vez de trocar livros vizinhos muitas vezes, procure o mais baixo entre os que ainda estão fora de ordem e coloque-o na primeira posição livre. Depois, repita a busca no trecho restante.",
        "palpite": {
          "pergunta": "Na primeira iteração sobre [64, 25, 12, 22, 11], qual vetor resulta?",
          "opcoes": [
            {
              "texto": "[11, 25, 12, 22, 64]",
              "correta": true,
              "feedback": "Isso! O menor, 11, troca com o primeiro elemento. Os valores do meio não se deslocam."
            },
            {
              "texto": "[11, 12, 22, 25, 64]",
              "correta": false,
              "feedback": "Esse é o vetor ordenado ao final. Na primeira iteração, só acontece uma troca."
            },
            {
              "texto": "[64, 25, 12, 22, 11]",
              "correta": false,
              "feedback": "A busca encontra 11 no índice 4 e o leva para a posição 0."
            }
          ],
          "dica": "Procure o menor elemento de todo o vetor e troque somente com o elemento do índice zero.",
          "explicacao": "O menor valor é 11, na posição 4. Ele troca com 64, na posição 0, e o vetor fica [11, 25, 12, 22, 64]."
        }
      },
      "clips": [
        {
          "speech": "Imagine organizar livros por altura em uma prateleira. Você procura o mais baixo entre os que ainda estão fora de ordem, leva esse livro à primeira posição livre e deixa os demais no lugar. Depois, repete a busca a partir da posição seguinte.",
          "durationSeconds": 16,
          "avatarLive": true,
          "card": {
            "titulo": "Escolha e coloque",
            "itens": [
              "Procure no trecho ainda livre",
              "Leve o menor para a próxima posição",
              "Repita no restante"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Livros em uma prateleira",
              "nota": "Imagine a ordem por altura",
              "item": 0
            },
            {
              "t": 3.92,
              "pose": "point",
              "text": "Escolha o menor restante",
              "nota": "A busca percorre todo o trecho livre",
              "item": 1
            }
          ],
          "audio": "audio/s01-c1.mp3",
          "words": "audio/s01-c1.words.json"
        },
        {
          "speech": "Agora observe o vetor sessenta e quatro, vinte e cinco, doze, vinte e dois, onze. Na primeira iteração, o menor é onze. Antes de continuar, escolha o resultado: apenas o onze e o primeiro elemento trocam de posição.",
          "durationSeconds": 16,
          "avatarLive": true,
          "card": {
            "titulo": "Faça seu palpite",
            "itens": [
              "Vetor inicial: [64, 25, 12, 22, 11]",
              "Encontre o menor do trecho",
              "Uma única troca nesta iteração"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Acompanhe o menor valor",
              "nota": "Ele está no final do vetor",
              "item": 0
            },
            {
              "t": 9.28,
              "pose": "point",
              "text": "Escolha o vetor resultante",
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
          "speech": "Exato: onze, vinte e cinco, doze, vinte e dois e sessenta e quatro! O menor elemento, onze, troca diretamente com o primeiro valor sem deslocar quem está no meio.",
          "durationSeconds": 12,
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "Uma única troca",
            "itens": [
              "Menor valor encontrado: 11 (índice 4)",
              "Troca direta com V[0] = 64",
              "Resultado: [11, 25, 12, 22, 64]"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Resultado: [11, 25, 12, 22, 64]",
              "nota": "Apenas 11 e 64 trocam de lugar",
              "item": 0
            },
            {
              "t": 6,
              "pose": "wave",
              "text": "Sem deslocar o meio",
              "nota": "Os demais elementos ficam parados",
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
      "body": "Selection Sort: posição definitiva, índice do menor, custo e estabilidade",
      "visual": {
        "topicos": [
          "Explicar a seleção do menor elemento restante.",
          "Rastrear min_idx e as trocas de cada iteração.",
          "Distinguir comparações, trocas e posições definitivas.",
          "Analisar custo, espaço auxiliar e estabilidade."
        ]
      },
      "clips": [
        {
          "speech": "Nesta aula, vamos acompanhar o menor elemento restante até sua posição definitiva e entender o prefixo ordenado. Depois, rastrearemos min índice no vetor do tópico, contaremos comparações e trocas, analisaremos por que o método não é estável e o compararemos com Bubble Sort e Insertion Sort.",
          "durationSeconds": 19,
          "avatarLive": true,
          "card": {
            "titulo": "Roteiro da aula",
            "itens": [
              "Busca do menor restante",
              "Prefixo e trocas",
              "Complexidade e estabilidade"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Escolha do menor restante",
              "nota": "Cada iteração fixa uma posição",
              "item": 0
            },
            {
              "t": 7.2,
              "pose": "point",
              "text": "Rastreamento de min_idx",
              "nota": "Guarde o índice do menor",
              "item": 1
            },
            {
              "t": 12.96,
              "pose": "think",
              "text": "Custo e estabilidade",
              "nota": "Compararemos os três algoritmos",
              "item": 2
            }
          ],
          "audio": "audio/s02-c1.mp3",
          "words": "audio/s02-c1.words.json"
        }
      ],
      "durationSeconds": 19
    },
    {
      "id": "s03",
      "fase": "conceito",
      "title": "A ideia central: selecionar e fixar",
      "layout": "definicao",
      "body": "O menor do trecho restante ocupa a próxima posição do prefixo definitivo",
      "visual": {
        "termo": "Selection Sort",
        "definicao": "Em cada iteração i, procura o índice do menor elemento em V[i..n - 1] e troca esse elemento com V[i]. O prefixo V[0..i] passa a conter os menores elementos em suas posições definitivas.",
        "exemplo": "No vetor [64, 25, 12, 22, 11], a primeira busca encontra 11 no índice 4; a troca com V[0] produz [11, 25, 12, 22, 64].",
        "contraexemplo": "Uma iteração não ordena todo o vetor nem reduz necessariamente o número de comparações seguintes. Ela fixa apenas a posição i."
      },
      "clips": [
        {
          "speech": "O Selection Sort divide o vetor em um prefixo ordenado e uma parte ainda livre. Na posição i, procuramos o índice do menor valor restante. Esse índice é min índice; ele aponta para uma posição, não guarda o valor mínimo.",
          "durationSeconds": 16,
          "avatarLive": true,
          "focus": {
            "passo": 0
          },
          "card": {
            "titulo": "Um prefixo definitivo",
            "itens": [
              "V[0 até i menos um] já está fixo",
              "A busca começa em i",
              "min_idx guarda um índice"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Separe prefixo e trecho livre",
              "nota": "O prefixo não será alterado",
              "item": 0
            },
            {
              "t": 5.28,
              "pose": "think",
              "text": "Guarde a posição do menor",
              "nota": "min_idx é um índice",
              "item": 2
            }
          ],
          "audio": "audio/s03-c1.mp3",
          "words": "audio/s03-c1.words.json"
        },
        {
          "speech": "Quando a busca termina, trocamos V de i com o menor encontrado, se ele estiver em outra posição. Assim, o prefixo cresce uma posição. No exemplo, o onze sai do índice quatro e ocupa o lugar definitivo de sessenta e quatro.",
          "durationSeconds": 16,
          "avatarLive": true,
          "focus": {
            "passo": 2
          },
          "card": {
            "titulo": "Uma troca fixa a posição",
            "itens": [
              "Compare até o fim do trecho",
              "Troque V[i] com V[min_idx]",
              "A posição i fica definitiva"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Finalize a busca",
              "nota": "O menor já foi localizado",
              "item": 0
            },
            {
              "t": 6.4,
              "pose": "think",
              "text": "Fixe a posição i",
              "nota": "O prefixo aumenta em um",
              "item": 2
            }
          ],
          "audio": "audio/s03-c2.mp3",
          "words": "audio/s03-c2.words.json"
        }
      ],
      "durationSeconds": 32
    },
    {
      "id": "s04",
      "fase": "processo",
      "title": "Como a seleção avança pelo vetor",
      "layout": "processo",
      "body": "Cada busca percorre o trecho restante e faz no máximo uma troca",
      "visual": {
        "etapas": [
          {
            "titulo": "Inicie a iteração",
            "detalhe": "Defina min_idx como i, assumindo que V[i] é o menor do trecho."
          },
          {
            "titulo": "Percorra o restante",
            "detalhe": "Para cada j de i + 1 até n - 1, compare V[j] com V[min_idx]."
          },
          {
            "titulo": "Atualize o candidato",
            "detalhe": "Se V[j] for estritamente menor, atualize min_idx para j."
          },
          {
            "titulo": "Troque e aumente o prefixo",
            "detalhe": "Ao final, troque V[i] e V[min_idx] se os índices forem diferentes."
          }
        ]
      },
      "clips": [
        {
          "speech": "No começo da iteração, min índice recebe i. O primeiro elemento do trecho é o candidato a menor. O laço interno começa em i mais um e visita cada posição seguinte, sempre comparando o valor atual com o candidato guardado.",
          "durationSeconds": 15,
          "avatarLive": true,
          "focus": {
            "passo": 1
          },
          "card": {
            "titulo": "Busque no trecho livre",
            "itens": [
              "Comece com min_idx igual a i",
              "Percorra j de i mais um até n menos um",
              "Compare valores, não índices"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Inicialize o candidato",
              "nota": "Assuma que V[i] é o menor",
              "item": 0
            },
            {
              "t": 3.84,
              "pose": "think",
              "text": "Visite o trecho restante",
              "nota": "Nenhum elemento é ignorado",
              "item": 1
            }
          ],
          "audio": "audio/s04-c1.mp3",
          "words": "audio/s04-c1.words.json"
        },
        {
          "speech": "Se V de j for menor que V de min índice, guardamos j como novo índice mínimo. Terminada a busca, uma troca coloca o menor em V de i. Mesmo quando ele já está nessa posição, a busca completa foi feita e o prefixo avança.",
          "durationSeconds": 16,
          "avatarLive": true,
          "focus": {
            "passo": 3
          },
          "card": {
            "titulo": "Atualize e fixe",
            "itens": [
              "Atualize min_idx ao achar valor menor",
              "Faça no máximo uma troca",
              "Avance i para crescer o prefixo"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Atualize o índice mínimo",
              "nota": "O menor pode aparecer mais adiante",
              "item": 0
            },
            {
              "t": 5.76,
              "pose": "think",
              "text": "Uma troca no máximo",
              "nota": "Se min_idx já é i, não troque",
              "item": 1
            }
          ],
          "audio": "audio/s04-c2.mp3",
          "words": "audio/s04-c2.words.json"
        }
      ],
      "durationSeconds": 31
    },
    {
      "id": "s05",
      "fase": "diagrama",
      "title": "Quatro iterações no vetor do tópico",
      "layout": "diagrama",
      "body": "Acompanhe o prefixo definitivo crescer em [64, 25, 12, 22, 11]",
      "visual": {
        "figura": "img/passadas-selection-sort.svg",
        "legenda": "A cada iteração, o menor elemento do trecho livre troca com a posição i. O vetor termina em [11, 12, 22, 25, 64], após 10 comparações e 3 trocas."
      },
      "clips": [
        {
          "speech": "Na primeira iteração, o menor valor é onze, que estava no índice quatro. Ele troca com sessenta e quatro, no índice zero. O prefixo definitivo agora contém onze, e o restante fica vinte e cinco, doze, vinte e dois, sessenta e quatro.",
          "durationSeconds": 17,
          "avatarLive": true,
          "card": {
            "titulo": "Iteração i igual a zero",
            "itens": [
              "O menor é 11, no índice 4",
              "Troque 11 com 64",
              "Prefixo fixo: [11]"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Encontre o 11",
              "nota": "Ele é o menor do trecho inteiro",
              "item": 0
            },
            {
              "t": 4.96,
              "pose": "think",
              "text": "Troque com o primeiro",
              "nota": "Só os extremos da troca mudam",
              "item": 1
            }
          ],
          "audio": "audio/s05-c1.mp3",
          "words": "audio/s05-c1.words.json"
        },
        {
          "speech": "Na iteração seguinte, doze troca com vinte e cinco. Depois, vinte e dois troca com vinte e cinco. Na última busca, vinte e cinco já é o menor do trecho; não há troca. O resultado é ordenado, com dez comparações e três trocas.",
          "durationSeconds": 17,
          "avatarLive": true,
          "card": {
            "titulo": "Iterações seguintes",
            "itens": [
              "i igual a 1 fixa o 12",
              "i igual a 2 fixa o 22",
              "i igual a 3 não precisa trocar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "O prefixo cresce",
              "nota": "Doze e depois vinte e dois ficam fixos",
              "item": 0
            },
            {
              "t": 7.44,
              "pose": "think",
              "text": "A última busca não troca",
              "nota": "A comparação ainda acontece",
              "item": 2
            }
          ],
          "audio": "audio/s05-c2.mp3",
          "words": "audio/s05-c2.words.json"
        }
      ],
      "durationSeconds": 34
    },
    {
      "id": "s06",
      "fase": "exemplo",
      "title": "Rastreamento: min_idx, comparações e trocas",
      "layout": "exemplo-resolvido",
      "body": "Vetor inicial: [64, 25, 12, 22, 11]",
      "visual": {
        "problema": "Ordene [64, 25, 12, 22, 11] em ordem crescente usando Selection Sort.",
        "passos": [
          {
            "titulo": "Início · i igual a 0",
            "detalhe": "min_idx começa em 0. A busca compara os elementos seguintes para encontrar o menor em V[0..4]."
          },
          {
            "titulo": "Busca · primeiro candidato",
            "detalhe": "25 é menor que 64, então min_idx passa a 1; depois, 12 é menor que 25 e min_idx passa a 2."
          },
          {
            "titulo": "Busca · menor encontrado",
            "detalhe": "22 não supera 12 como menor; 11 é menor que 12, então min_idx termina em 4."
          },
          {
            "titulo": "Troca · primeira posição",
            "detalhe": "Troque V[0] com V[4]: [11, 25, 12, 22, 64]."
          },
          {
            "titulo": "Iterações · i igual a 1 e 2",
            "detalhe": "12 troca com 25; depois, 22 troca com 25. O vetor fica [11, 12, 22, 25, 64]."
          },
          {
            "titulo": "Última iteração e contagem",
            "detalhe": "Em i igual a 3, 25 já é o menor. São 10 comparações e 3 trocas."
          }
        ],
        "resultado": "Vetor ordenado: [11, 12, 22, 25, 64]. O algoritmo faz 10 comparações e 3 trocas."
      },
      "clips": [
        {
          "speech": "Vamos rastrear a primeira busca. min índice começa em zero, com sessenta e quatro como candidato. Vinte e cinco é menor, depois doze é menor que vinte e cinco, e vinte e dois não supera doze. Por fim, onze assume o índice mínimo.",
          "durationSeconds": 17,
          "avatarLive": true,
          "focus": {
            "passo": 2
          },
          "card": {
            "titulo": "Primeira busca",
            "itens": [
              "Comece com min_idx igual a 0",
              "O candidato passa de 64 para 25 e 12",
              "11 termina como menor"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Comece com 64",
              "nota": "min_idx começa em zero",
              "item": 0
            },
            {
              "t": 8.48,
              "pose": "think",
              "text": "12 vira candidato",
              "nota": "Compare cada valor com o mínimo atual",
              "item": 1
            },
            {
              "t": 13.2,
              "pose": "point",
              "text": "11 é o menor",
              "nota": "min_idx termina em quatro",
              "item": 2
            }
          ],
          "audio": "audio/s06-c1.mp3",
          "words": "audio/s06-c1.words.json"
        },
        {
          "speech": "Agora troque onze com sessenta e quatro: o prefixo começa. Na iteração um, doze troca com vinte e cinco; na iteração dois, vinte e dois troca com vinte e cinco. Na última busca, vinte e cinco já está no lugar. Contamos dez comparações e três trocas.",
          "durationSeconds": 19,
          "avatarLive": true,
          "focus": {
            "passo": 5
          },
          "card": {
            "titulo": "Trocas e resultado",
            "itens": [
              "Uma troca fixa cada posição",
              "A última iteração não troca",
              "Total: 10 comparações e 3 trocas"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "11 ocupa o índice zero",
              "nota": "A primeira posição fica definitiva",
              "item": 0
            },
            {
              "t": 4.48,
              "pose": "think",
              "text": "12 e 22 também se fixam",
              "nota": "O prefixo cresce a cada iteração",
              "item": 0
            },
            {
              "t": 15.12,
              "pose": "wave",
              "text": "10 comparações, 3 trocas",
              "nota": "A última busca não faz troca",
              "item": 2
            }
          ],
          "audio": "audio/s06-c2.mp3",
          "words": "audio/s06-c2.words.json"
        }
      ],
      "durationSeconds": 36
    },
    {
      "id": "s07",
      "fase": "aplicacao",
      "title": "Implementação em C",
      "layout": "codigo",
      "body": "Laços, índice do mínimo e poucas trocas",
      "erroComum": "min_idx guarda um índice, não o menor valor: compare V[j] com V[min_idx]. Mesmo que min_idx seja i e nenhuma troca ocorra, o laço interno percorre todo o trecho restante.",
      "visual": {
        "trecho": "#include <stdio.h>\n\nvoid trocar(int *a, int *b) {\n    int temp = *a;\n    *a = *b;\n    *b = temp;\n}\n\nvoid selection_sort(int V[], int n) {\n    for (int i = 0; i < n - 1; i++) {\n        int min_idx = i;\n        for (int j = i + 1; j < n; j++) {\n            if (V[j] < V[min_idx]) {\n                min_idx = j;\n            }\n        }\n        if (min_idx != i) trocar(&V[i], &V[min_idx]);\n    }\n}",
        "explicacao": "min_idx registra a posição do menor elemento visto. O laço interno completa a busca; ao final, no máximo uma troca coloca esse menor na posição i."
      },
      "clips": [
        {
          "speech": "Na função em linguagem C, o laço externo escolhe a posição i. min índice começa em i; o laço interno visita j a partir de i mais um. A condição compara o valor V de j com o valor guardado no índice mínimo.",
          "durationSeconds": 14,
          "avatarLive": true,
          "card": {
            "titulo": "Laços e candidato",
            "itens": [
              "i marca a próxima posição definitiva",
              "min_idx começa em i",
              "j percorre o trecho restante"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "O laço externo avança i",
              "nota": "Cada iteração fixa uma posição",
              "item": 0,
              "linhas": [
                10,
                11
              ]
            },
            {
              "t": 5.6,
              "pose": "think",
              "text": "O laço interno percorre j",
              "nota": "A busca não para ao achar um menor",
              "item": 2,
              "linhas": [
                12,
                12
              ]
            },
            {
              "t": 9.12,
              "pose": "point",
              "text": "Compare os valores",
              "nota": "min_idx é uma posição",
              "item": 1,
              "linhas": [
                13,
                14
              ]
            }
          ],
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json"
        },
        {
          "speech": "Quando encontra um valor estritamente menor, o programa atualiza min índice. Depois de percorrer todo o trecho, troca V de i com V de min índice, mas somente se forem posições diferentes. Assim, há no máximo uma troca por iteração.",
          "durationSeconds": 16,
          "avatarLive": true,
          "card": {
            "titulo": "Atualização e troca",
            "itens": [
              "Atualize min_idx ao encontrar menor",
              "Conclua todas as comparações",
              "Troque apenas se min_idx for diferente de i"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Atualize min_idx",
              "nota": "Use a comparação estrita",
              "item": 0,
              "linhas": [
                13,
                14
              ]
            },
            {
              "t": 4.96,
              "pose": "think",
              "text": "Termine a busca",
              "nota": "O mínimo pode surgir no fim",
              "item": 1,
              "linhas": [
                12,
                16
              ]
            },
            {
              "t": 12.4,
              "pose": "wave",
              "text": "Faça uma troca no máximo",
              "nota": "Evite trocar a posição consigo mesma",
              "item": 2,
              "linhas": [
                17,
                17
              ]
            }
          ],
          "audio": "audio/s07-c2.mp3",
          "words": "audio/s07-c2.words.json"
        }
      ],
      "durationSeconds": 30
    },
    {
      "id": "s08",
      "fase": "analise",
      "title": "Complexidade, trocas e estabilidade",
      "layout": "comparativo",
      "body": "Comparações quadráticas em todos os casos, com no máximo n menos um trocas",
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
            "O(n)",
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
            "Não"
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
          "speech": "O Selection Sort faz sempre ene vezes ene menos um, dividido por dois comparações. Isso vale até para um vetor já ordenado. O tempo é quadrático no melhor, no médio e no pior caso; o espaço extra é constante, pois a ordenação é no próprio vetor.",
          "durationSeconds": 18,
          "avatarLive": true,
          "card": {
            "titulo": "Custo do Selection Sort",
            "itens": [
              "Comparações: n vezes n menos 1, sobre 2",
              "Tempo: O(n²) em todos os casos",
              "Espaço extra: O(1)"
            ]
          },
          "beats": [
            {
              "t": 0.08,
              "pose": "point",
              "text": "Comparações sempre quadráticas",
              "nota": "A entrada não muda essa contagem",
              "item": 0
            },
            {
              "t": 6.16,
              "pose": "think",
              "text": "O melhor caso também é O(n²)",
              "nota": "Vetor ordenado não reduz a busca",
              "item": 1
            },
            {
              "t": 12.96,
              "pose": "wave",
              "text": "Memória extra constante",
              "nota": "O algoritmo é in-place",
              "item": 2
            }
          ],
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json"
        },
        {
          "speech": "A vantagem é fazer no máximo ene menos um trocas, mas o algoritmo padrão não é estável. No vetor três a, três b, dois, a troca distante produz dois, três b, três a, invertendo os iguais. Bubble e Insertion são estáveis e aproveitam melhor uma entrada quase ordenada.",
          "durationSeconds": 19,
          "avatarLive": true,
          "card": {
            "titulo": "Poucas trocas, sem estabilidade",
            "itens": [
              "No máximo n menos 1 trocas",
              "Uma troca distante pode inverter empates",
              "Bubble e Insertion são estáveis"
            ]
          },
          "beats": [
            {
              "t": 0.16,
              "pose": "point",
              "text": "No máximo n menos 1 trocas",
              "nota": "Uma por posição definitiva",
              "item": 0
            },
            {
              "t": 8.8,
              "pose": "think",
              "text": "A troca distante inverte 3a e 3b",
              "nota": "Por isso, Selection não é estável",
              "item": 1
            },
            {
              "t": 14.32,
              "pose": "wave",
              "text": "Compare com os outros métodos",
              "nota": "Bubble e Insertion preservam empates",
              "item": 2
            }
          ],
          "audio": "audio/s08-c2.mp3",
          "words": "audio/s08-c2.words.json"
        }
      ],
      "durationSeconds": 37
    },
    {
      "id": "s09",
      "fase": "verificacao",
      "title": "Mito ou realidade: vetor já ordenado",
      "layout": "mito-realidade",
      "body": "Sem trocas, o Selection Sort termina em tempo linear?",
      "pauseForActivity": true,
      "visual": {
        "afirmacao": "Se o vetor já estiver ordenado, o Selection Sort percebe que não há trocas e termina em O(n).",
        "mito": true,
        "dica": "Observe quantas posições o laço interno ainda precisa visitar.",
        "explicacao": "Mito. O algoritmo continua procurando o menor em cada trecho. Mesmo sem trocar elementos, realiza n vezes n menos um, dividido por dois comparações."
      },
      "clips": [
        {
          "speech": "Mito ou realidade: se o vetor já estiver ordenado, o Selection Sort percebe que não há trocas e termina em tempo linear? Faça seu palpite. Lembre-se: em cada posição, o laço procura o menor em todo o trecho restante.",
          "durationSeconds": 15,
          "avatarLive": true,
          "card": {
            "titulo": "Mito ou realidade?",
            "itens": [
              "Vetor já ordenado",
              "Nenhuma troca acontece",
              "As comparações continuam?"
            ]
          },
          "beats": [
            {
              "t": 0.08,
              "pose": "think",
              "text": "Vetor sem inversões",
              "nota": "O menor já pode estar no início",
              "item": 0
            },
            {
              "t": 9.76,
              "pose": "point",
              "text": "Nenhuma troca não significa parar",
              "nota": "Considere o laço interno",
              "item": 2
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
          "speech": "É mito! Mesmo quando o vetor já chega ordenado e nenhuma troca acontece, o laço interno continua percorrendo todo o restante para procurar o mínimo, mantendo o custo quadrático.",
          "durationSeconds": 11,
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "É mito!",
            "itens": [
              "Laço interno não para cedo",
              "Sempre faz n(n - 1) / 2 comparações",
              "Não é adaptativo: sempre O(n²)"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Mito! Continua em O(n²)",
              "nota": "0 trocas, mas todas as comparações ocorrem",
              "item": 0
            },
            {
              "t": 6,
              "pose": "think",
              "text": "Algoritmo não adaptativo",
              "nota": "Custo independe da ordem inicial",
              "item": 2
            }
          ],
          "audio": "audio/s09-c2.mp3",
          "words": "audio/s09-c2.words.json"
        }
      ],
      "durationSeconds": 26,
      "motivoClipeExtra": "Atividade interativa: clipe anterior pausa esperando a resposta e o clipe final comenta a opção correta."
    },
    {
      "id": "s10",
      "fase": "verificacao",
      "title": "Quiz: primeira iteração",
      "layout": "quiz",
      "body": "Rastreie a troca do menor elemento restante",
      "pauseForActivity": true,
      "visual": {
        "pergunta": "Qual é o vetor depois da primeira iteração do Selection Sort sobre [64, 25, 12, 22, 11]?",
        "opcoes": [
          {
            "texto": "[11, 25, 12, 22, 64]",
            "correta": true,
            "feedback": "Correto. O 11 troca com o 64; os elementos entre eles não se deslocam."
          },
          {
            "texto": "[11, 12, 22, 25, 64]",
            "correta": false,
            "feedback": "Esse é o resultado final, não o estado após apenas uma iteração."
          },
          {
            "texto": "[64, 11, 25, 12, 22]",
            "correta": false,
            "feedback": "O Selection Sort não move o mínimo uma posição de cada vez; ele faz uma troca direta com V[i]."
          },
          {
            "texto": "[11, 64, 25, 12, 22]",
            "correta": false,
            "feedback": "O 64 vai para o índice em que estava o 11, que é o índice quatro."
          }
        ],
        "dica": "Encontre 11 e troque apenas com o elemento em V[0].",
        "explicacao": "O menor valor é 11, na posição 4. Ao trocar V[0] com V[4], obtemos [11, 25, 12, 22, 64]."
      },
      "clips": [
        {
          "speech": "Aplique a regra ao vetor sessenta e quatro, vinte e cinco, doze, vinte e dois, onze. Qual será o estado depois da primeira iteração? Pause, encontre o menor valor do trecho e lembre-se de que os elementos intermediários não são deslocados.",
          "durationSeconds": 17,
          "avatarLive": true,
          "card": {
            "titulo": "Teste seu rastreamento",
            "itens": [
              "Encontre o menor elemento",
              "Troque com a posição zero",
              "Escolha o estado do vetor"
            ]
          },
          "beats": [
            {
              "t": 0.08,
              "pose": "point",
              "text": "Procure no vetor inteiro",
              "nota": "A primeira busca vai até o índice quatro",
              "item": 0
            },
            {
              "t": 6.32,
              "pose": "think",
              "text": "Qual estado sobra no final?",
              "nota": "Faça uma única troca",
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
          "speech": "Correto: onze, vinte e cinco, doze, vinte e dois e sessenta e quatro! Encontramos o onze no índice quatro e fazemos uma única troca com a posição zero.",
          "durationSeconds": 11,
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "Após a 1ª iteração",
            "itens": [
              "Mínimo do trecho: 11 em V[4]",
              "Troca V[0] ↔ V[4]",
              "Vetor: [11, 25, 12, 22, 64]"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Vetor: [11, 25, 12, 22, 64]",
              "nota": "11 vai para o índice 0 definitivo",
              "item": 0
            },
            {
              "t": 5.5,
              "pose": "wave",
              "text": "Prefixo definitivo cresce",
              "nota": "Próxima busca começa no índice 1",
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
      "body": "Revise seleção, prefixo definitivo, custo e estabilidade",
      "visual": {
        "cartoes": [
          {
            "frente": "O que cada iteração seleciona?",
            "verso": "O menor elemento do trecho ainda livre, para colocá-lo na posição i."
          },
          {
            "frente": "O que min_idx representa?",
            "verso": "O índice da posição onde está o menor elemento encontrado até o momento."
          },
          {
            "frente": "Qual é o custo de comparações?",
            "verso": "n vezes n menos um, sobre dois, em qualquer entrada; o tempo é O(n²)."
          },
          {
            "frente": "O Selection Sort padrão é estável?",
            "verso": "Não. Uma troca distante pode ultrapassar e inverter elementos iguais."
          }
        ]
      },
      "conexao": {
        "texto": "Próximo tópico: Insertion Sort, que constrói um prefixo ordenado inserindo cada chave e pode aproveitar vetores quase ordenados. Depois, a trilha conecta essa ideia ao Shellsort."
      },
      "clips": [
        {
          "speech": "Revise os quatro cartões: escolha o menor restante, guarde seu índice, faça todas as comparações e lembre que a troca distante pode quebrar a estabilidade. No próximo tópico, vamos inserir cada nova chave em um prefixo ordenado e descobrir por que isso ajuda em vetores quase ordenados.",
          "durationSeconds": 18,
          "avatarLive": true,
          "card": {
            "titulo": "Fechamento",
            "itens": [
              "Selecione o menor restante",
              "Fixe uma posição por iteração",
              "Agora: Insertion Sort"
            ]
          },
          "beats": [
            {
              "t": 0.16,
              "pose": "wave",
              "text": "Revise os quatro flashcards",
              "nota": "Seleção, índice, custo e estabilidade",
              "item": 0
            },
            {
              "t": 6.88,
              "pose": "think",
              "text": "Trocas distantes podem inverter empates",
              "nota": "Selection Sort padrão não é estável",
              "item": 2
            },
            {
              "t": 10,
              "pose": "point",
              "text": "Próximo: Insertion Sort",
              "nota": "Uma nova chave entra no prefixo ordenado",
              "item": 2
            }
          ],
          "audio": "audio/s11-c1.mp3",
          "words": "audio/s11-c1.words.json"
        }
      ],
      "durationSeconds": 18
    }
  ]
}
```
