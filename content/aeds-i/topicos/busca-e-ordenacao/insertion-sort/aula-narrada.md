```aula-narrada
{
  "tema": "Insertion Sort",
  "config": {
    "personagem": "Rafa IA",
    "arquitetura": "avatarLive",
    "maxClipSeconds": 20,
    "maxSlides": 13,
    "maxClipes": 21,
    "charsPorSegundo": 14.5,
    "glossarioPronuncia": {
      "AEDS I": "AEDS um",
      "Insertion Sort": "insértion sort",
      "Shellsort": "shell sort",
      "Bubble Sort": "bâbol sort",
      "Selection Sort": "selécxion sort",
      "O(1)": "ordem de um",
      "O(n)": "ordem de ene",
      "O(n²)": "ordem de ene ao quadrado"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "Insira cada carta na posição certa",
      "layout": "gancho",
      "body": "Mantenha a mão ordenada e encaixe cada nova carta",
      "pauseForActivity": true,
      "visual": {
        "cenario": "Imagine que você segura cartas já ordenadas na mão e recebe uma nova. Guarde essa carta, abra espaço deslocando as maiores para a direita e encaixe-a onde a ordem volta a ficar correta. A cada carta, a mão ordenada cresce.",
        "palpite": {
          "pergunta": "No vetor [5, 2, 4, 6, 1, 3], qual fica sendo o prefixo após inserir a chave 4?",
          "opcoes": [
            {
              "texto": "[2, 4, 5]",
              "correta": true,
              "feedback": "Isso! O 5 é deslocado uma posição e a chave 4 entra antes dele."
            },
            {
              "texto": "[4, 2, 5]",
              "correta": false,
              "feedback": "A ordem do prefixo precisa continuar crescente: 2 vem antes de 4."
            },
            {
              "texto": "[2, 5, 4]",
              "correta": false,
              "feedback": "A chave 4 ainda precisa ser inserida entre 2 e 5."
            }
          ],
          "dica": "Antes de inserir 4, o prefixo é [2, 5].",
          "explicacao": "A chave 4 desloca o 5 para a direita e ocupa a posição livre logo depois do 2. O prefixo resultante é [2, 4, 5]."
        }
      },
      "clips": [
        {
          "speech": "Imagine que você organiza cartas na mão. As cartas que já estão à esquerda ficam em ordem. Ao receber uma nova, guarde-a, empurre para a direita as cartas maiores e encaixe a nova no espaço livre. É essa a ideia do Insertion Sort.",
          "durationSeconds": 17,
          "avatarLive": true,
          "card": {
            "titulo": "Uma carta de cada vez",
            "itens": [
              "Mantenha um prefixo ordenado",
              "Abra espaço deslocando as maiores",
              "Insira a chave na posição livre"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Cartas na mão",
              "nota": "Pense nas cartas já ordenadas",
              "item": 0
            },
            {
              "t": 9.04,
              "pose": "point",
              "text": "Desloque para abrir espaço",
              "nota": "A chave fica guardada",
              "item": 1
            }
          ],
          "audio": "audio/s01-c1.mp3",
          "words": "audio/s01-c1.words.json"
        },
        {
          "speech": "Observe o vetor cinco, dois, quatro, seis, um, três. Depois de inserir o dois, o prefixo é dois, cinco. Agora imagine a próxima iteração: guarde o quatro, desloque o cinco e escolha onde o quatro deve entrar.",
          "durationSeconds": 17,
          "avatarLive": true,
          "card": {
            "titulo": "Faça seu palpite",
            "itens": [
              "Prefixo atual: [2, 5]",
              "Chave da vez: 4",
              "Qual prefixo fica ordenado?"
            ]
          },
          "beats": [
            {
              "t": 0.16,
              "pose": "think",
              "text": "A chave é 4",
              "nota": "O prefixo já contém 2 e 5",
              "item": 1
            },
            {
              "t": 10.08,
              "pose": "point",
              "text": "Escolha onde inserir",
              "nota": "Mantenha a ordem crescente",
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
          "speech": "Isso mesmo: dois, quatro e cinco! A chave quatro desloca o cinco uma posição para a direita e ocupa o espaço livre logo depois do dois.",
          "durationSeconds": 10,
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "Inserção no prefixo",
            "itens": [
              "Prefixo anterior: [2, 5]",
              "Chave 4 desloca 5 para a direita",
              "Novo prefixo: [2, 4, 5]"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Novo prefixo: [2, 4, 5]",
              "nota": "5 desliza para a direita e abre espaço",
              "item": 0
            },
            {
              "t": 5,
              "pose": "wave",
              "text": "Prefixo ordenado cresce",
              "nota": "Agora a próxima chave entra no processo",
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
      "body": "Insertion Sort: chave, deslocamentos, adaptatividade e estabilidade",
      "visual": {
        "topicos": [
          "Explicar a construção progressiva do prefixo ordenado.",
          "Rastrear a chave, os deslocamentos e a posição de inserção.",
          "Entender por que deslocar evita trocas sucessivas.",
          "Analisar custo, adaptatividade, estabilidade e memória."
        ]
      },
      "clips": [
        {
          "speech": "Nesta aula, vamos acompanhar a chave enquanto os elementos maiores se deslocam para a direita. Você verá como a posição livre recebe a chave, por que o prefixo ordenado ainda pode mudar, e como o número de inversões explica o desempenho, a estabilidade e o uso de memória.",
          "durationSeconds": 17,
          "avatarLive": true,
          "card": {
            "titulo": "Roteiro da aula",
            "itens": [
              "Chave e prefixo ordenado",
              "Deslocamentos e inserção",
              "Custo e propriedades"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "A chave entra no prefixo",
              "nota": "Uma iteração por novo elemento",
              "item": 0
            },
            {
              "t": 5.84,
              "pose": "point",
              "text": "Acompanhe os deslocamentos",
              "nota": "Abra espaço à esquerda",
              "item": 1
            },
            {
              "t": 12,
              "pose": "think",
              "text": "Analise as propriedades",
              "nota": "Inversões, estabilidade e memória",
              "item": 2
            }
          ],
          "audio": "audio/s02-c1.mp3",
          "words": "audio/s02-c1.words.json"
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s03",
      "fase": "conceito",
      "title": "A ideia central: inserir a chave",
      "layout": "definicao",
      "body": "Desloque os maiores do prefixo e insira a chave no espaço livre",
      "visual": {
        "termo": "Insertion Sort",
        "definicao": "Em cada iteração i, guarda V[i] como chave e percorre o prefixo ordenado da direita para a esquerda. Desloca uma posição à direita cada valor maior que a chave e a insere em V[j + 1].",
        "exemplo": "Com o prefixo [2, 5] e chave 4, o 5 vai para a direita e o 4 entra na posição que ficou livre: [2, 4, 5].",
        "contraexemplo": "O prefixo está ordenado entre si, mas seus elementos não têm posições definitivas. Uma chave menor que chegar depois ainda pode deslocá-los."
      },
      "clips": [
        {
          "speech": "O primeiro elemento, sozinho, já forma um prefixo ordenado. A partir de i igual a um, cada iteração guarda V de i como chave e compara com o prefixo, começando pelo elemento imediatamente à esquerda. Esse prefixo ainda pode mudar quando uma chave menor chegar depois.",
          "durationSeconds": 18,
          "avatarLive": true,
          "focus": {
            "passo": 0
          },
          "card": {
            "titulo": "Comece pelo prefixo",
            "itens": [
              "Um elemento já está ordenado",
              "A chave é V[i]",
              "A busca começa à esquerda"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "O prefixo começa com um",
              "nota": "V[0] não precisa de busca",
              "item": 0
            },
            {
              "t": 4.48,
              "pose": "think",
              "text": "Guarde a chave",
              "nota": "Sua posição será sobrescrita",
              "item": 1
            }
          ],
          "audio": "audio/s03-c1.mp3",
          "words": "audio/s03-c1.words.json"
        },
        {
          "speech": "Enquanto o elemento à esquerda for maior que a chave, copie-o uma posição à direita e recue j. Quando encontrar um menor ou igual, ou chegar antes do início, a posição j mais um está livre para receber a chave.",
          "durationSeconds": 14,
          "avatarLive": true,
          "focus": {
            "passo": 2
          },
          "card": {
            "titulo": "Desloque e insira",
            "itens": [
              "Desloque somente valores maiores",
              "Recue j uma posição",
              "Insira em V[j + 1]"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Desloque os maiores",
              "nota": "A chave permanece guardada",
              "item": 0
            },
            {
              "t": 6.24,
              "pose": "think",
              "text": "Encontre o espaço correto",
              "nota": "A posição livre é j mais um",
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
      "title": "Como o prefixo cresce",
      "layout": "processo",
      "body": "Guarde a chave, desloque maiores e insira na posição livre",
      "visual": {
        "etapas": [
          {
            "titulo": "Escolha a próxima chave",
            "detalhe": "Em cada i, salve V[i] em chave e inicialize j como i - 1."
          },
          {
            "titulo": "Compare da direita para a esquerda",
            "detalhe": "Enquanto j for válido e V[j] > chave, desloque V[j] para V[j + 1]."
          },
          {
            "titulo": "Recue j",
            "detalhe": "Após cada deslocamento, decremente j e continue enquanto houver valor maior."
          },
          {
            "titulo": "Insira e amplie o prefixo",
            "detalhe": "Quando o laço termina, escreva chave em V[j + 1]; V[0..i] fica ordenado."
          }
        ]
      },
      "clips": [
        {
          "speech": "Escolha a chave em V de i e comece j uma posição antes. O prefixo à esquerda já está ordenado. Compare seu último elemento com a chave; se for maior, copie-o para a posição seguinte e recue j.",
          "durationSeconds": 15,
          "avatarLive": true,
          "focus": {
            "passo": 1
          },
          "card": {
            "titulo": "Guarde e compare",
            "itens": [
              "chave recebe V[i]",
              "j começa em i menos um",
              "O prefixo é percorrido para trás"
            ]
          },
          "beats": [
            {
              "t": 0.16,
              "pose": "point",
              "text": "Guarde a chave",
              "nota": "Não perca o valor de V[i]",
              "item": 0
            },
            {
              "t": 7.44,
              "pose": "think",
              "text": "Compare o último do prefixo",
              "nota": "Desloque se ele for maior",
              "item": 2
            }
          ],
          "audio": "audio/s04-c1.mp3",
          "words": "audio/s04-c1.words.json"
        },
        {
          "speech": "O deslocamento abre uma posição, mas a chave continua guardada. O laço para quando j chega a menos um ou encontra um valor menor ou igual. Então escrevemos a chave em j mais um e o prefixo cresce, sem fixar definitivamente os elementos.",
          "durationSeconds": 17,
          "avatarLive": true,
          "focus": {
            "passo": 3
          },
          "card": {
            "titulo": "Insira e continue",
            "itens": [
              "Recue j a cada cópia",
              "Coloque chave em j mais um",
              "O prefixo ordenado cresce"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A chave continua guardada",
              "nota": "Deslocar não perde o valor",
              "item": 0
            },
            {
              "t": 10,
              "pose": "think",
              "text": "Insira no espaço livre",
              "nota": "O prefixo passa a incluir i",
              "item": 2
            }
          ],
          "audio": "audio/s04-c2.mp3",
          "words": "audio/s04-c2.words.json"
        }
      ],
      "durationSeconds": 32
    },
    {
      "id": "s05",
      "fase": "diagrama",
      "title": "As inserções no vetor do tópico",
      "layout": "diagrama",
      "body": "Acompanhe as chaves 2, 4, 6, 1 e 3 no vetor [5, 2, 4, 6, 1, 3]",
      "visual": {
        "figura": "img/passadas-insertion-sort.svg",
        "legenda": "O prefixo cresce até [1, 2, 3, 4, 5, 6]. As cinco chaves produzem 1, 1, 0, 4 e 3 deslocamentos: nove ao todo."
      },
      "clips": [
        {
          "speech": "A primeira chave é dois: ela desloca o cinco e entra antes dele. A chave quatro desloca o cinco uma posição e entra depois do dois. Quando chega o seis, ele já é maior que o fim do prefixo e não desloca ninguém.",
          "durationSeconds": 15,
          "avatarLive": true,
          "card": {
            "titulo": "As primeiras chaves",
            "itens": [
              "2 desloca 5",
              "4 desloca 5",
              "6 não desloca"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Insira a chave 2",
              "nota": "O 5 vai para a direita",
              "item": 0
            },
            {
              "t": 9.6,
              "pose": "think",
              "text": "A chave 6 já está no lugar",
              "nota": "Nenhum deslocamento nesta iteração",
              "item": 2
            }
          ],
          "audio": "audio/s05-c1.mp3",
          "words": "audio/s05-c1.words.json"
        },
        {
          "speech": "A chave um desloca quatro elementos e vai para o início. Depois, a chave três desloca seis, cinco e quatro, mas para depois do dois. São nove deslocamentos, exatamente o número de inversões desse vetor.",
          "durationSeconds": 15,
          "avatarLive": true,
          "card": {
            "titulo": "Chaves 1 e 3",
            "itens": [
              "1 desloca quatro valores",
              "3 desloca três valores",
              "Total: 9 deslocamentos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A chave 1 vai ao início",
              "nota": "Quatro elementos abrem espaço",
              "item": 0
            },
            {
              "t": 3.92,
              "pose": "think",
              "text": "A chave 3 para depois do 2",
              "nota": "O prefixo final fica ordenado",
              "item": 1
            }
          ],
          "audio": "audio/s05-c2.mp3",
          "words": "audio/s05-c2.words.json"
        }
      ],
      "durationSeconds": 30
    },
    {
      "id": "s06",
      "fase": "exemplo",
      "title": "Rastreamento: chave e deslocamentos",
      "layout": "exemplo-resolvido",
      "body": "Vetor inicial: [5, 2, 4, 6, 1, 3]",
      "visual": {
        "problema": "Ordene [5, 2, 4, 6, 1, 3] em ordem crescente usando Insertion Sort.",
        "passos": [
          {
            "titulo": "Prefixo inicial",
            "detalhe": "V[0] = 5, sozinho, já é um prefixo ordenado."
          },
          {
            "titulo": "i igual a 1 · chave 2",
            "detalhe": "Desloque 5 uma posição e insira 2 em V[0]: [2, 5, 4, 6, 1, 3]."
          },
          {
            "titulo": "i igual a 2 · chave 4",
            "detalhe": "Desloque 5 e insira 4 em V[1]: [2, 4, 5, 6, 1, 3]."
          },
          {
            "titulo": "i igual a 3 · chave 6",
            "detalhe": "5 não é maior que 6. Não há deslocamento e o prefixo fica [2, 4, 5, 6]."
          },
          {
            "titulo": "i igual a 4 · chave 1",
            "detalhe": "Desloque 6, 5, 4 e 2; insira 1 no início: [1, 2, 4, 5, 6, 3]."
          },
          {
            "titulo": "i igual a 5 · chave 3",
            "detalhe": "Desloque 6, 5 e 4; insira 3 depois de 2. São 9 deslocamentos e 12 comparações."
          }
        ],
        "resultado": "Vetor ordenado: [1, 2, 3, 4, 5, 6]. Foram 9 deslocamentos e 12 comparações."
      },
      "clips": [
        {
          "speech": "No início, cinco forma sozinho o prefixo. Em i igual a um, a chave dois desloca o cinco e entra na posição zero. Depois, a chave quatro desloca o cinco, mas para quando encontra o dois, formando o prefixo dois, quatro, cinco.",
          "durationSeconds": 17,
          "avatarLive": true,
          "focus": {
            "passo": 2
          },
          "card": {
            "titulo": "Chaves 2 e 4",
            "itens": [
              "O prefixo inicial é [5]",
              "2 desloca 5",
              "4 entra entre 2 e 5"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Comece com [5]",
              "nota": "O primeiro elemento já está ordenado",
              "item": 0
            },
            {
              "t": 3.6,
              "pose": "think",
              "text": "A chave 2 abre espaço",
              "nota": "Desloque 5 uma posição",
              "item": 1
            },
            {
              "t": 8.96,
              "pose": "point",
              "text": "A chave 4 entra no meio",
              "nota": "O prefixo agora é [2, 4, 5]",
              "item": 2
            }
          ],
          "audio": "audio/s06-c1.mp3",
          "words": "audio/s06-c1.words.json"
        },
        {
          "speech": "A chave seis não desloca o cinco. Mais adiante, a chave um desloca quatro elementos e entra no início; a chave três desloca três e para depois do dois. O vetor termina ordenado, com nove deslocamentos e doze comparações.",
          "durationSeconds": 16,
          "avatarLive": true,
          "focus": {
            "passo": 5
          },
          "card": {
            "titulo": "Chaves 6, 1 e 3",
            "itens": [
              "6 não desloca",
              "1 desloca quatro elementos",
              "3 desloca três elementos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "6 fica no lugar",
              "nota": "Uma comparação, nenhum deslocamento",
              "item": 0
            },
            {
              "t": 2.8,
              "pose": "think",
              "text": "1 desloca o prefixo",
              "nota": "A chave chega ao início",
              "item": 1
            },
            {
              "t": 10.8,
              "pose": "wave",
              "text": "9 deslocamentos no total",
              "nota": "O resultado é [1, 2, 3, 4, 5, 6]",
              "item": 2
            }
          ],
          "audio": "audio/s06-c2.mp3",
          "words": "audio/s06-c2.words.json"
        }
      ],
      "durationSeconds": 33
    },
    {
      "id": "s07",
      "fase": "aplicacao",
      "title": "Implementação em C",
      "layout": "codigo",
      "body": "A chave é guardada enquanto os maiores são deslocados",
      "erroComum": "Mantenha a ordem do teste while: j >= 0 deve ser avaliado antes de V[j] > chave, para não acessar V[-1]. Use > estrito, não >=, para que uma chave pare depois dos iguais e preserve a estabilidade.",
      "visual": {
        "trecho": "#include <stdio.h>\n\nvoid insertion_sort(int V[], int n) {\n    for (int i = 1; i < n; i++) {\n        int chave = V[i];\n        int j = i - 1;\n        while (j >= 0 && V[j] > chave) {\n            V[j + 1] = V[j];\n            j--;\n        }\n        V[j + 1] = chave;\n    }\n}",
        "explicacao": "chave preserva V[i]; o while desloca para a direita cada valor maior e recua j. Quando a condição falha, V[j + 1] é a posição correta de inserção."
      },
      "clips": [
        {
          "speech": "Na função em linguagem C, o laço externo escolhe a chave e inicia j no elemento anterior. Enquanto j for válido e V de j for maior que a chave, o programa copia esse valor para a posição seguinte e recua.",
          "durationSeconds": 14,
          "avatarLive": true,
          "card": {
            "titulo": "Chave e deslocamento",
            "itens": [
              "chave recebe V[i]",
              "j começa em i menos um",
              "Copie maiores para a direita"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Guarde V[i] como chave",
              "nota": "Não perca o valor a inserir",
              "item": 0,
              "linhas": [
                4,
                6
              ]
            },
            {
              "t": 6.16,
              "pose": "think",
              "text": "Teste antes de acessar",
              "nota": "j precisa ser válido",
              "item": 1,
              "linhas": [
                7,
                7
              ]
            },
            {
              "t": 10.64,
              "pose": "point",
              "text": "Desloque e recue j",
              "nota": "Uma atribuição por elemento movido",
              "item": 2,
              "linhas": [
                8,
                9
              ]
            }
          ],
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json"
        },
        {
          "speech": "Quando o laço para, j mais um indica o espaço livre. A chave é escrita ali e o prefixo aumenta. Com o teste estrito maior que, valores iguais não são deslocados à frente da chave, o que mantém sua ordem relativa.",
          "durationSeconds": 15,
          "avatarLive": true,
          "card": {
            "titulo": "Insira e preserve a ordem",
            "itens": [
              "Insira em V[j + 1]",
              "O laço para no menor ou igual",
              "O operador > mantém estabilidade"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Encontre V[j + 1]",
              "nota": "Essa é a posição livre",
              "item": 0,
              "linhas": [
                11,
                11
              ]
            },
            {
              "t": 4.16,
              "pose": "think",
              "text": "Insira e amplie o prefixo",
              "nota": "A posição livre recebe a chave",
              "item": 0,
              "linhas": [
                7,
                7
              ]
            },
            {
              "t": 7.28,
              "pose": "wave",
              "text": "Preserve a estabilidade",
              "nota": "A chave passa depois dos iguais",
              "item": 2,
              "linhas": [
                7,
                7
              ]
            }
          ],
          "audio": "audio/s07-c2.mp3",
          "words": "audio/s07-c2.words.json"
        }
      ],
      "durationSeconds": 29
    },
    {
      "id": "s08",
      "fase": "analise",
      "title": "Complexidade e comparação",
      "layout": "comparativo",
      "body": "Poucas inversões significam menos deslocamentos e melhor desempenho",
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
          "speech": "No melhor caso, já ordenado, cada chave faz uma comparação e nenhum deslocamento: o custo é linear. Em geral, o custo é ordem de ene mais dê, onde dê é o número de inversões; no pior caso, chega a ordem de ene ao quadrado.",
          "durationSeconds": 16,
          "avatarLive": true,
          "card": {
            "titulo": "Custo adaptativo",
            "itens": [
              "Melhor caso: O(n)",
              "Custo cresce com as inversões",
              "Pior caso: O(n²)"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Vetor ordenado: O(n)",
              "nota": "Uma comparação por chave",
              "item": 0
            },
            {
              "t": 7.2,
              "pose": "think",
              "text": "Conte as inversões",
              "nota": "Cada deslocamento desfaz uma",
              "item": 1
            },
            {
              "t": 12.48,
              "pose": "wave",
              "text": "Pior caso quadrático",
              "nota": "A ordem inversa desloca muitos elementos",
              "item": 2
            }
          ],
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json"
        },
        {
          "speech": "Insertion Sort é estável, adaptativo e usa espaço extra constante. Ao contrário do Selection Sort, seu número de comparações pode cair quando o vetor está quase ordenado. E, em vez de trocar cada par como no Bubble Sort, desloca cada elemento maior uma posição.",
          "durationSeconds": 19,
          "avatarLive": true,
          "card": {
            "titulo": "Propriedades e vizinhos",
            "itens": [
              "Estável e adaptativo",
              "Espaço extra: O(1)",
              "Desloca em vez de trocar"
            ]
          },
          "beats": [
            {
              "t": 0.16,
              "pose": "point",
              "text": "Estável e adaptativo",
              "nota": "Bom para vetores quase ordenados",
              "item": 0
            },
            {
              "t": 3.2,
              "pose": "think",
              "text": "Memória extra constante",
              "nota": "Ordena no próprio vetor",
              "item": 1
            },
            {
              "t": 12.08,
              "pose": "wave",
              "text": "Desloque, não troque",
              "nota": "Menos atribuições que trocas sucessivas",
              "item": 2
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
      "title": "Mito ou realidade: prefixo definitivo",
      "layout": "mito-realidade",
      "body": "Os elementos do prefixo já estão em suas posições finais?",
      "pauseForActivity": true,
      "visual": {
        "afirmacao": "Depois de cada iteração, todos os elementos do prefixo ordenado já estão em suas posições definitivas.",
        "mito": true,
        "dica": "Pense no que acontece quando uma chave menor aparece mais tarde.",
        "explicacao": "Mito. O prefixo fica ordenado entre si, mas ainda pode mudar de posição. Uma chave menor desloca para a direita os elementos maiores, ao contrário do prefixo definitivo do Selection Sort."
      },
      "clips": [
        {
          "speech": "Mito ou realidade: depois de cada iteração, todos os elementos do prefixo ordenado já estão em suas posições definitivas? Faça seu palpite. Imagine que uma chave menor apareça depois: os elementos maiores à esquerda ainda podem ser deslocados.",
          "durationSeconds": 18,
          "avatarLive": true,
          "card": {
            "titulo": "Mito ou realidade?",
            "itens": [
              "O prefixo está ordenado",
              "Suas posições já são definitivas?",
              "Uma chave menor pode chegar depois"
            ]
          },
          "beats": [
            {
              "t": 0.08,
              "pose": "think",
              "text": "Prefixo em ordem",
              "nota": "Observe se isso significa posição final",
              "item": 0
            },
            {
              "t": 10.48,
              "pose": "point",
              "text": "Uma chave menor aparece",
              "nota": "Os maiores ainda podem se mover",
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
          "speech": "É mito! O prefixo fica ordenado entre si, mas seus elementos ainda podem mudar de posição sempre que uma chave menor aparecer depois e empurrar os maiores para a direita.",
          "durationSeconds": 11,
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "É mito!",
            "itens": [
              "Prefixo é ordenado entre si",
              "Posições ainda não são definitivas",
              "Chaves menores futuras deslocam o prefixo"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Mito! Posições ainda mudam",
              "nota": "Diferente da seleção direta",
              "item": 0
            },
            {
              "t": 6,
              "pose": "think",
              "text": "Chave menor empurra os maiores",
              "nota": "Só no fim do algoritmo tudo fixa",
              "item": 2
            }
          ],
          "audio": "audio/s09-c2.mp3",
          "words": "audio/s09-c2.words.json"
        }
      ],
      "durationSeconds": 29,
      "motivoClipeExtra": "Atividade interativa: clipe anterior pausa esperando a resposta e o clipe final comenta a opção correta."
    },
    {
      "id": "s10",
      "fase": "verificacao",
      "title": "Quiz: estado após i igual a 2",
      "layout": "quiz",
      "body": "Rastreie a inserção da chave 4 no prefixo [2, 5]",
      "pauseForActivity": true,
      "visual": {
        "pergunta": "Após as iterações i = 1 e i = 2 do Insertion Sort em [5, 2, 4, 6, 1, 3], qual é o vetor?",
        "opcoes": [
          {
            "texto": "[2, 4, 5, 6, 1, 3]",
            "correta": true,
            "feedback": "Correto. A chave 2 desloca 5; depois, a chave 4 desloca 5 e entra após o 2."
          },
          {
            "texto": "[2, 5, 4, 6, 1, 3]",
            "correta": false,
            "feedback": "A iteração i = 2 ainda precisa inserir a chave 4 dentro do prefixo [2, 5]."
          },
          {
            "texto": "[4, 2, 5, 6, 1, 3]",
            "correta": false,
            "feedback": "A chave 4 não passa pelo 2; ela é inserida depois dele."
          },
          {
            "texto": "[1, 2, 4, 5, 6, 3]",
            "correta": false,
            "feedback": "O elemento 1 ainda não foi tratado: ele entra somente na iteração i = 4."
          }
        ],
        "dica": "Após i = 1, o prefixo é [2, 5]. Agora insira 4 nele.",
        "explicacao": "A chave 4 desloca 5 uma posição à direita e para depois do 2. O vetor após i = 2 é [2, 4, 5, 6, 1, 3]."
      },
      "clips": [
        {
          "speech": "Aplique as iterações ao vetor cinco, dois, quatro, seis, um, três. Depois de inserir o dois, o prefixo é dois, cinco. Agora a chave quatro desloca o cinco e entra depois do dois. Pause e escolha o vetor completo.",
          "durationSeconds": 18,
          "avatarLive": true,
          "card": {
            "titulo": "Teste seu rastreamento",
            "itens": [
              "Após i igual a 1: [2, 5]",
              "Insira a chave 4",
              "Escolha o vetor completo"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Comece pelo prefixo [2, 5]",
              "nota": "O restante ainda não é processado",
              "item": 0
            },
            {
              "t": 10.64,
              "pose": "think",
              "text": "Onde entra a chave 4?",
              "nota": "Desloque somente o 5",
              "item": 1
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
          "speech": "Correto: dois, quatro, cinco, seis, um e três! Na primeira iteração o dois passa o cinco, e na segunda o quatro desloca o cinco e entra logo depois do dois.",
          "durationSeconds": 12,
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "Após i = 1 e i = 2",
            "itens": [
              "i = 1: chave 2 → [2, 5, ...]",
              "i = 2: chave 4 → [2, 4, 5, ...]",
              "Vetor: [2, 4, 5, 6, 1, 3]"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Vetor: [2, 4, 5, 6, 1, 3]",
              "nota": "Prefixo V[0..2] já está ordenado",
              "item": 0
            },
            {
              "t": 5.5,
              "pose": "wave",
              "text": "6, 1 e 3 ainda virão depois",
              "nota": "Cada iteração trata um novo elemento",
              "item": 2
            }
          ],
          "audio": "audio/s10-c2.mp3",
          "words": "audio/s10-c2.words.json"
        }
      ],
      "durationSeconds": 30,
      "motivoClipeExtra": "Atividade interativa: clipe anterior pausa esperando a resposta e o clipe final comenta a opção correta."
    },
    {
      "id": "s11",
      "fase": "sintese",
      "title": "Quatro cartões e o próximo módulo",
      "layout": "recap",
      "body": "Revise chave, deslocamentos, adaptatividade e estabilidade",
      "visual": {
        "cartoes": [
          {
            "frente": "O que é a chave?",
            "verso": "V[i], guardado antes de deslocar os elementos maiores do prefixo."
          },
          {
            "frente": "Onde a chave é inserida?",
            "verso": "Em V[j + 1], depois que os maiores foram deslocados para a direita."
          },
          {
            "frente": "Quando o algoritmo é adaptativo?",
            "verso": "Quando há poucas inversões: o custo cresce com n mais d, sendo d o número de pares fora de ordem."
          },
          {
            "frente": "Por que é estável?",
            "verso": "A condição usa > estrito; elementos iguais não são deslocados para além da chave."
          }
        ]
      },
      "conexao": {
        "texto": "Próximo tópico: Shellsort, uma generalização do Insertion Sort que usa saltos maiores para reduzir deslocamentos antes da passada final."
      },
      "clips": [
        {
          "speech": "Revise os cartões: guarde a chave, desloque os maiores, insira no espaço livre e aproveite entradas com poucas inversões. O teste estrito mantém a estabilidade. No próximo módulo, veremos o Shellsort, que compara elementos distantes para reduzir deslocamentos.",
          "durationSeconds": 19,
          "avatarLive": true,
          "card": {
            "titulo": "Fechamento",
            "itens": [
              "Guarde a chave",
              "Desloque para abrir espaço",
              "Agora: Shellsort"
            ]
          },
          "beats": [
            {
              "t": 0.08,
              "pose": "wave",
              "text": "Revise os quatro flashcards",
              "nota": "Chave, posição, adaptatividade e estabilidade",
              "item": 0
            },
            {
              "t": 6.72,
              "pose": "think",
              "text": "Poucas inversões, menos deslocamentos",
              "nota": "O custo acompanha a entrada",
              "item": 2
            },
            {
              "t": 11.6,
              "pose": "point",
              "text": "Próximo: Shellsort",
              "nota": "Use saltos para reduzir deslocamentos",
              "item": 2
            }
          ],
          "audio": "audio/s11-c1.mp3",
          "words": "audio/s11-c1.words.json"
        }
      ],
      "durationSeconds": 19
    }
  ]
}
```
