```aula-narrada
{
  "tema": "Quicksort",
  "config": {
    "personagem": "Rafa IA",
    "arquitetura": "avatarLive",
    "maxClipSeconds": 18,
    "charsPorSegundo": 14.5,
    "maxSlides": 14,
    "maxClipes": 24,
    "glossarioPronuncia": {
      "AEDS I": "Aédes um",
      "AEDS": "Aédes",
      "linguagem C": "linguagem Cê",
      "em C": "em Cê",
      "Mergesort": "Mérge sórte",
      "merge": "mérge",
      "Quicksort": "Quíqui sórte",
      "qsort": "quê sórte",
      "Hoare": "Róar",
      "Lomuto": "Lomúto",
      "in-place": "in plêice",
      "aux": "áux",
      "overflow": "ouverflôu",
      "O(1)": "ordem de um",
      "O(n)": "ordem de êne",
      "O(log n)": "ordem de lóg de êne",
      "O(n log n)": "ordem de êne lóg de êne"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "Separar primeiro, conquistar depois",
      "layout": "gancho",
      "body": "A sacada de Tony Hoare (1960) que domina bibliotecas reais",
      "visual": {
        "cenario": "Imagine organizar uma pilha de provas escolhendo uma nota de referência (o pivô): todas as notas menores ou iguais vão para a esquerda, e todas as maiores vão para a direita.",
        "palpite": {
          "pergunta": "Ao terminar essa separação (particionamento), o que podemos garantir sobre o elemento escolhido como pivô?",
          "opcoes": [
            {
              "texto": "Ele já ocupa sua posição definitiva no vetor ordenado e não precisará mais ser movido.",
              "correta": true,
              "feedback": "Exato! Com todos os menores ou iguais à esquerda e todos os maiores à direita, o pivô já está no índice final exato."
            },
            {
              "texto": "Ele sempre cai exatamente no índice n / 2 do vetor.",
              "correta": false,
              "feedback": "Ele só cai no meio se for a mediana do intervalo; se for um valor extremo, pode cair perto das pontas."
            },
            {
              "texto": "Ele ainda precisará ser movido nas chamadas recursivas seguintes.",
              "correta": false,
              "feedback": "Não! Justamente por já estar no lugar definitivo, o pivô fica de fora das duas chamadas recursivas."
            }
          ],
          "dica": "Se ninguém à esquerda é maior que o pivô e ninguém à direita é menor, ele ainda precisa trocar de posição?"
        }
      },
      "clips": [
        {
          "speech": "Chegamos a um dos algoritmos mais famosos da computação: o Quicksort, criado por Tony Hoare em mil novecentos e sessenta! Ele é tão rápido na prática que serve de base para rotinas clássicas como o qsort da biblioteca padrão da linguagem C.",
          "durationSeconds": 16,
          "avatarLive": true,
          "card": {
            "titulo": "Por que o Quicksort brilha?",
            "itens": [
              "Criado por Tony Hoare (1960)",
              "Divisão e Conquista in-place",
              "Base de bibliotecas como qsort"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Quicksort: velocidade em O(n log n)",
              "nota": "Um dos métodos mais usados na prática",
              "item": 0
            },
            {
              "t": 8.4,
              "pose": "point",
              "text": "Organiza em torno de um pivô",
              "nota": "Divide o problema sem vetor auxiliar",
              "item": 1
            }
          ],
          "audio": "audio/s01-c1.mp3",
          "words": "audio/s01-c1.words.json"
        },
        {
          "speech": "A ideia central é escolher um elemento como pivô e separar o vetor em dois lados: menores ou iguais à esquerda e maiores à direita. Antes de avançar, dê o seu palpite na tela: o que podemos garantir sobre esse pivô assim que a separação termina?",
          "durationSeconds": 16,
          "pausa": true,
          "avatarLive": true,
          "focus": {
            "mostrar": "pergunta e opções"
          },
          "card": {
            "titulo": "Dê seu palpite",
            "itens": [
              "Esquerda: elementos ≤ pivô",
              "Direita: elementos > pivô",
              "Responda na tela para continuar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Separa em menores e maiores",
              "nota": "Operação chamada de particionamento",
              "item": 0
            },
            {
              "t": 8.08,
              "pose": "think",
              "text": "Qual a garantia sobre o pivô?",
              "nota": "Pausa aguardando sua resposta",
              "item": 2
            }
          ],
          "audio": "audio/s01-c2.mp3",
          "words": "audio/s01-c2.words.json"
        },
        {
          "speech": "Isso mesmo! Como todo mundo menor ou igual já está à esquerda e todo mundo maior já está à direita, o pivô já ocupa sua posição definitiva no vetor ordenado e nunca mais precisa ser movido!",
          "durationSeconds": 13,
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "Resposta do palpite",
            "itens": [
              "Pivô já está no índice final!",
              "Não entra nas próximas chamadas",
              "Cada etapa fixa um elemento"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "O pivô já está na posição final!",
              "nota": "E fica fora das chamadas recursivas",
              "item": 0
            },
            {
              "t": 6.2,
              "pose": "point",
              "text": "Vamos ver como particionar in-place",
              "nota": "O coração do Quicksort",
              "item": 2
            }
          ],
          "audio": "audio/s01-c3.mp3",
          "words": "audio/s01-c3.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: clipe 2 pausa esperando a resposta do palpite e clipe 3 comenta a opção correta.",
      "durationSeconds": 45
    },
    {
      "id": "s02",
      "fase": "previo",
      "title": "O percurso desta aula",
      "layout": "abertura",
      "body": "Quicksort · Objetivos de aprendizagem",
      "visual": {
        "topicos": [
          "Entender Divisão e Conquista no Quicksort e o papel do particionamento",
          "Executar manualmente o particionamento de Lomuto em um vetor de 6 elementos",
          "Implementar o Quicksort em C com a heurística da Mediana de Três",
          "Analisar tempo médio O(n log n), pior caso O(n²), pilha e instabilidade"
        ]
      },
      "clips": [
        {
          "speech": "Nesta aula, vamos entender como o Quicksort aplica divisão e conquista, rastrear passo a passo o particionamento de Lomuto, escrever o código em linguagem C protegido pela Mediana de Três e analisar quando o desempenho brilha em n log n ou cai para n ao quadrado.",
          "durationSeconds": 16,
          "avatarLive": true,
          "card": {
            "titulo": "Roteiro da aula",
            "itens": [
              "Particionamento de Lomuto",
              "Código em C + Mediana de Três",
              "Análise: O(n log n) vs. O(n²)"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Divisão e Conquista + Lomuto",
              "nota": "Entender e rastrear o particionamento",
              "item": 0,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 7.28,
              "pose": "point",
              "text": "Implementação segura em C",
              "nota": "Heurística da Mediana de Três",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 10.72,
              "pose": "think",
              "text": "Casos, memória de pilha e chaves iguais",
              "nota": "Inclui nota sobre Hoare e 3 vias",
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
      "durationSeconds": 16
    },
    {
      "id": "s03",
      "fase": "conceito",
      "title": "As 3 etapas do Quicksort",
      "layout": "processo",
      "body": "Trabalho pesado antes da recursão — sem precisar intercalar na volta",
      "visual": {
        "etapas": [
          {
            "titulo": "1. Escolha do pivô",
            "detalhe": "Seleciona um elemento de referência dentro do intervalo [inicio..fim]."
          },
          {
            "titulo": "2. Particionamento in-place — Θ(n)",
            "detalhe": "Move elementos ≤ pivô para a esquerda e > pivô para a direita, fixando o pivô no índice definitivo."
          },
          {
            "titulo": "3. Conquista recursiva",
            "detalhe": "Chama quicksort(inicio, indice_pivo - 1) e quicksort(indice_pivo + 1, fim) de forma independente."
          }
        ]
      },
      "clips": [
        {
          "speech": "Em qualquer subvetor de início até fim, o Quicksort segue três passos. Primeiro, escolhe um pivô. Segundo, executa o particionamento em tempo linear direto no vetor, colocando menores ou iguais à esquerda, maiores à direita e fixando o pivô na posição final.",
          "durationSeconds": 18,
          "avatarLive": true,
          "focus": {
            "passo": 1
          },
          "card": {
            "titulo": "Escolha e Particionamento",
            "itens": [
              "Escolhe pivô no intervalo",
              "Reorganiza in-place em Θ(n)",
              "Pivô fica fixado no meio lógico"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Passo 1: escolher o pivô",
              "nota": "Elemento de referência do intervalo",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 7.68,
              "pose": "point",
              "text": "Passo 2: particionar in-place",
              "nota": "Tempo linear Θ(n) no subvetor",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            }
          ],
          "audio": "audio/s03-c1.mp3",
          "words": "audio/s03-c1.words.json"
        },
        {
          "speech": "No terceiro passo, chamamos o Quicksort recursivamente só para a metade esquerda e para a metade direita, deixando o pivô de fora. Repare na diferença para o Mergesort: o Quicksort faz todo o trabalho pesado antes da recursão, então na volta não precisa juntar nada!",
          "durationSeconds": 18,
          "avatarLive": true,
          "focus": {
            "passo": 2
          },
          "card": {
            "titulo": "Conquista recursiva",
            "itens": [
              "Esquerda: [inicio .. pivo - 1]",
              "Direita: [pivo + 1 .. fim]",
              "Zero trabalho na volta da recursão"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Subproblemas totalmente independentes",
              "nota": "Sem mexer no índice do pivô",
              "item": 0,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 8.16,
              "pose": "think",
              "text": "Inverso do Mergesort",
              "nota": "Trabalha na descida, não na subida",
              "item": 2,
              "linhas": [
                2,
                3
              ]
            }
          ],
          "audio": "audio/s03-c2.mp3",
          "words": "audio/s03-c2.words.json"
        }
      ],
      "durationSeconds": 36
    },
    {
      "id": "s04",
      "fase": "exemplo",
      "title": "Visualizando o Particionamento de Lomuto",
      "layout": "diagrama",
      "body": "Dois ponteiros (i e j) separam o vetor [28, 12, 45, 19, 33, 24]",
      "visual": {
        "figura": "img/particionamento-lomuto.svg",
        "legenda": "O índice i cresce só quando encontramos um elemento ≤ pivô; ao fim do laço, o pivô troca com V[i + 1]."
      },
      "clips": [
        {
          "speech": "Veja no diagrama como o particionamento de Lomuto funciona sem vetor auxiliar. Escolhemos o último valor — vinte e quatro — como pivô e usamos dois índices: i marca onde termina o bloco azul dos menores ou iguais, começando em menos um; e j varre o vetor de zero até quatro.",
          "durationSeconds": 19,
          "avatarLive": true,
          "card": {
            "titulo": "Os ponteiros i e j",
            "itens": [
              "pivô = V[fim] = 24",
              "i: fronteira dos ≤ 24 (inicia em -1)",
              "j: percorre da esquerda para direita"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Lomuto usa dois índices: i e j",
              "nota": "Sem alocar memória extra",
              "item": 0
            },
            {
              "t": 10.56,
              "pose": "point",
              "text": "i marca o fim da região azul (≤ 24)",
              "nota": "Só avança quando V[j] ≤ pivô",
              "item": 1
            }
          ],
          "audio": "audio/s04-c1.mp3",
          "words": "audio/s04-c1.words.json"
        },
        {
          "speech": "Sempre que j encontra um número menor ou igual a vinte e quatro, avançamos i e trocamos V de i com V de j. No fim da varredura, doze e dezenove ficaram em azul até o índice um. Então fazemos uma última troca entre V de dois e o pivô no fim — e o vinte e quatro fica cravado em verde no índice dois!",
          "durationSeconds": 20,
          "avatarLive": true,
          "card": {
            "titulo": "Troca final do pivô",
            "itens": [
              "Fim da varredura: i = 1 ([12, 19])",
              "Troca V[i + 1] ↔ V[fim] (45 ↔ 24)",
              "24 fixado no índice 2!"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Menores migram para o bloco azul",
              "nota": "12 e 19 ficam em [0..1]",
              "item": 0
            },
            {
              "t": 12.08,
              "pose": "wave",
              "text": "Troca final fixa o 24 no índice 2",
              "nota": "Sobra [12, 19] à esq. e [28, 33, 45] à dir.",
              "item": 2
            }
          ],
          "audio": "audio/s04-c2.mp3",
          "words": "audio/s04-c2.words.json"
        }
      ],
      "durationSeconds": 39
    },
    {
      "id": "s05",
      "fase": "exemplo",
      "title": "Rastreamento completo passo a passo",
      "layout": "exemplo-resolvido",
      "body": "Acompanhe cada iteração de j em [28, 12, 45, 19, 33, 24] (pivô = 24)",
      "visual": {
        "problema": "Particionar V = [28, 12, 45, 19, 33, 24] com pivô = 24 e i = -1.",
        "passos": [
          {
            "titulo": "j = 0 (28) e j = 1 (12)",
            "detalhe": "28 > 24 (fica). 12 ≤ 24 → i = 0, troca V[0] ↔ V[1] → [12, 28, 45, 19, 33, 24]."
          },
          {
            "titulo": "j = 2 (45), j = 3 (19) e j = 4 (33)",
            "detalhe": "45 > 24 (fica). 19 ≤ 24 → i = 1, troca V[1] ↔ V[3] → [12, 19, 45, 28, 33, 24]. 33 > 24 (fica)."
          },
          {
            "titulo": "Posicionamento do pivô",
            "detalhe": "Troca V[i + 1] (V[2] = 45) com V[5] (24) → [12, 19, (24), 28, 33, 45]."
          }
        ],
        "resultado": "Retorna indice_pivo = 2; recursão ordena [12, 19] e [28, 33, 45] → [12, 19, 24, 28, 33, 45]."
      },
      "clips": [
        {
          "speech": "Vamos conferir cada valor de j. Com j igual a zero, vinte e oito é maior que vinte e quatro, então nada muda. Com j igual a um, doze é menor ou igual: i sobe para zero e trocamos vinte e oito com doze. Depois, quarenta e cinco passa direto, dezenove entra na posição um trocando com o vinte e oito, e trinta e três encerra a varredura.",
          "durationSeconds": 23,
          "avatarLive": true,
          "focus": {
            "passo": 2
          },
          "card": {
            "titulo": "Varredura j = 0..4",
            "itens": [
              "j = 1: 12 troca com 28 (i = 0)",
              "j = 3: 19 troca com 28 (i = 1)",
              "Bloco ≤ 24 pronto: [12, 19]"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "j = 0 (28 > 24) e j = 1 (12 ≤ 24)",
              "nota": "12 vai para o índice 0",
              "item": 0,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 15.04,
              "pose": "point",
              "text": "j = 3 (19 ≤ 24): entra no índice 1",
              "nota": "Maiores ficam empurrados à direita",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            }
          ],
          "audio": "audio/s05-c1.mp3",
          "words": "audio/s05-c1.words.json"
        },
        {
          "speech": "Por último, colocamos o pivô vinte e quatro logo depois da fronteira i, trocando V de dois com V de cinco. A função devolve o índice dois, e as duas chamadas recursivas concluem rapidamente o vetor inteiro em ordem crescente!",
          "durationSeconds": 15,
          "avatarLive": true,
          "focus": {
            "passo": 4
          },
          "card": {
            "titulo": "Fechando o particionamento",
            "itens": [
              "Troca V[2] (45) ↔ V[5] (24)",
              "Retorna indice_pivo = 2",
              "Recursão em [0..1] e [3..5]"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Troca final coloca 24 no índice 2",
              "nota": "Posição definitiva garantida",
              "item": 0,
              "linhas": [
                4,
                4
              ]
            },
            {
              "t": 7.12,
              "pose": "wave",
              "text": "Vetor ordenado após a recursão!",
              "nota": "[12, 19, 24, 28, 33, 45]",
              "item": 2,
              "linhas": [
                5,
                5
              ]
            }
          ],
          "audio": "audio/s05-c2.mp3",
          "words": "audio/s05-c2.words.json"
        }
      ],
      "durationSeconds": 38
    },
    {
      "id": "s06",
      "fase": "aplicacao",
      "title": "Implementação em C com Mediana de Três",
      "layout": "codigo",
      "body": "Protegendo o particionamento de Lomuto contra vetores já ordenados",
      "visual": {
        "trecho": "void preparar_pivo_mediana(int V[], int inicio, int fim) {\n    int meio = inicio + (fim - inicio) / 2;\n    if (V[meio] < V[inicio]) trocar(&V[inicio], &V[meio]);\n    if (V[fim] < V[inicio])  trocar(&V[inicio], &V[fim]);\n    if (V[meio] < V[fim])    trocar(&V[meio], &V[fim]);\n}\n\nint particionar(int V[], int inicio, int fim) {\n    preparar_pivo_mediana(V, inicio, fim);\n    int pivo = V[fim], i = inicio - 1;\n    for (int j = inicio; j < fim; j++) {\n        if (V[j] <= pivo) { i++; trocar(&V[i], &V[j]); }\n    }\n    trocar(&V[i + 1], &V[fim]);\n    return i + 1;\n}\n\nvoid quicksort(int V[], int inicio, int fim) {\n    if (inicio < fim) {\n        int p = particionar(V, inicio, fim);\n        quicksort(V, inicio, p - 1);\n        quicksort(V, p + 1, fim);\n    }\n}",
        "explicacao": "preparar_pivo_mediana coloca a mediana entre início, meio e fim na posição V[fim], pronta para o particionamento de Lomuto."
      },
      "clips": [
        {
          "speech": "No código em linguagem C, começamos com a função preparar pivô mediana. Ela compara o primeiro, o central — calculado com a fórmula segura contra overflow — e o último elemento, deixando a mediana deles em V de fim. Em vetores já ordenados, isso garante uma divisão exatamente no meio!",
          "durationSeconds": 20,
          "avatarLive": true,
          "card": {
            "titulo": "Mediana de Três",
            "itens": [
              "Compara V[inicio], V[meio], V[fim]",
              "Posiciona a mediana em V[fim]",
              "Evita pior caso em vetor ordenado"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Olha início, meio e fim",
              "nota": "Usa fórmula segura contra overflow",
              "item": 0,
              "linhas": [
                1,
                6
              ]
            },
            {
              "t": 14.88,
              "pose": "wave",
              "text": "Vetor ordenado agora divide 50/50!",
              "nota": "Protege contra o pivô extremo",
              "item": 2,
              "linhas": [
                8,
                10
              ]
            }
          ],
          "audio": "audio/s06-c1.mp3",
          "words": "audio/s06-c1.words.json"
        },
        {
          "speech": "Em seguida, o laço de Lomuto separa os elementos menores ou iguais ao pivô, faz a troca final e devolve o índice p. Na função quicksort, o caso base é início menor que fim, e as duas chamadas recursivas ordenam até p menos um e a partir de p mais um.",
          "durationSeconds": 17,
          "avatarLive": true,
          "card": {
            "titulo": "Lomuto + Recursão",
            "itens": [
              "for de inicio até fim - 1",
              "Troca final devolve índice p",
              "Chama [inicio..p-1] e [p+1..fim]"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Laço for particiona em Θ(n)",
              "nota": "Retorna índice definitivo p",
              "item": 0,
              "linhas": [
                11,
                16
              ]
            },
            {
              "t": 7.68,
              "pose": "point",
              "text": "Recursão pula o índice p",
              "nota": "p já está na posição final",
              "item": 2,
              "linhas": [
                18,
                23
              ]
            }
          ],
          "audio": "audio/s06-c2.mp3",
          "words": "audio/s06-c2.words.json"
        }
      ],
      "durationSeconds": 37
    },
    {
      "id": "s07",
      "fase": "conceito",
      "title": "Quando cai para O(n²) — e o caso de chaves repetidas",
      "layout": "definicao",
      "body": "Equilíbrio das partições, Mediana de Três, Hoare e 3 vias",
      "visual": {
        "termo": "Equilíbrio das Partições",
        "definicao": "Se o pivô divide o vetor de forma balanceada, a árvore tem altura O(log n) e tempo O(n log n). Se escolhe sempre um extremo, gera partições (n - 1) e 0, caindo para O(n²).",
        "exemplo": "Pivoteamento Aleatório e Mediana de Três impedem o pior caso clássico em vetores já ordenados (crescentes ou decrescentes).",
        "contraexemplo": "Atenção a muitas chaves repetidas! Mesmo com Mediana de Três, Lomuto envia iguais para a esquerda (V[j] <= pivo) e cai para O(n²) — bibliotecas reais usam Hoare ou particionamento em 3 vias (<, ==, >)."
      },
      "clips": [
        {
          "speech": "A regra de ouro do Quicksort é o equilíbrio das partições. Quando o pivô divide bem, mesmo noventa por cento de um lado e dez do outro, a altura continua logarítmica e o custo fica em ordem de n log n. Já pegar sempre o último elemento em um vetor ordenado gera divisões de n menos um e zero — caindo para n ao quadrado!",
          "durationSeconds": 21,
          "avatarLive": true,
          "focus": {
            "passo": 1
          },
          "card": {
            "titulo": "Por que ocorre O(n²)?",
            "itens": [
              "Divisão equilibrada → O(n log n)",
              "Pivô extremo → (n - 1) e 0 → O(n²)",
              "Aleatório / Mediana de 3 mitigam"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Equilíbrio mantém altura O(log n)",
              "nota": "Até cortes 90%/10% ficam em O(n log n)",
              "item": 0
            },
            {
              "t": 13.28,
              "pose": "think",
              "text": "Pivô extremo gera T(n-1) + Θ(n)",
              "nota": "Por isso usamos Mediana de Três",
              "item": 1
            }
          ],
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json"
        },
        {
          "speech": "E uma nota importante de engenharia: se o vetor tiver quase todos os valores repetidos, o teste menor ou igual de Lomuto joga tudo para a esquerda e ainda cai em n ao quadrado. Por isso bibliotecas reais usam o particionamento de Hoare ou o particionamento em três vias, que isola o bloco dos elementos iguais ao pivô!",
          "durationSeconds": 20,
          "avatarLive": true,
          "focus": {
            "passo": 2
          },
          "card": {
            "titulo": "Muitas chaves repetidas",
            "itens": [
              "Lomuto degrada em dados repetidos",
              "Hoare: dois ponteiros das pontas",
              "3 vias: separa <, == e > pivô"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Cuidado com muitos valores iguais",
              "nota": "Lomuto acumula tudo à esquerda",
              "item": 0
            },
            {
              "t": 10.88,
              "pose": "point",
              "text": "Solução real: Hoare ou 3 vias",
              "nota": "Dutch National Flag ignora o bloco == pivô",
              "item": 2
            }
          ],
          "audio": "audio/s07-c2.mp3",
          "words": "audio/s07-c2.words.json"
        }
      ],
      "durationSeconds": 41
    },
    {
      "id": "s08",
      "fase": "analise",
      "title": "Raio-X completo do Quicksort",
      "layout": "comparativo",
      "body": "Aplicando a régua técnica: tempo, pilha de recursão e estabilidade",
      "visual": {
        "colunas": [
          "Critério",
          "Análise no Quicksort",
          "Detalhamento"
        ],
        "linhas": [
          [
            "Melhor caso",
            "O(n log n)",
            "Partições equilibradas próximas de n / 2"
          ],
          [
            "Caso médio",
            "O(n log n)",
            "Muito rápido na prática; excelente localidade de cache"
          ],
          [
            "Pior caso",
            "O(n²)",
            "Pivô extremo em toda etapa: T(n) = T(n - 1) + O(n)"
          ],
          [
            "Memória extra",
            "O(log n) médio / O(n) pior",
            "Pilha de chamadas recursivas; sem vetor auxiliar (in-place)"
          ],
          [
            "Estabilidade",
            "Não estável",
            "Trocas de longa distância no particionamento invertem empates"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Passando nossa régua técnica no Quicksort: no melhor e no caso médio ele voa em ordem de n log n, trabalhando in-place sem alocar vetor extra, gastando apenas ordem de log de n na pilha de recursão. Os dois cuidados são o pior caso teórico n ao quadrado — que pode usar até ordem de n na pilha — e o fato de ele não ser estável.",
          "durationSeconds": 22,
          "avatarLive": true,
          "card": {
            "titulo": "Resumo técnico",
            "itens": [
              "Médio: O(n log n) e pilha O(log n)",
              "Pior caso teórico: O(n²)",
              "In-place, porém não estável"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Velocidade de referência no caso médio",
              "nota": "O(n log n) com pilha O(log n)",
              "item": 0,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 12.8,
              "pose": "think",
              "text": "Pior caso O(n²) e instabilidade",
              "nota": "Trocas no particionamento quebram empates",
              "item": 2,
              "linhas": [
                3,
                5
              ]
            }
          ],
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json"
        }
      ],
      "durationSeconds": 22
    },
    {
      "id": "s09",
      "fase": "verificacao",
      "title": "Para que serve a Mediana de Três?",
      "layout": "mito-realidade",
      "body": "Verificando o papel real da escolha inteligente de pivô",
      "visual": {
        "afirmacao": "Usar a heurística da Mediana de Três torna o Quicksort um algoritmo de ordenação ESTÁVEL e elimina completamente o uso da pilha de recursão.",
        "mito": true,
        "dica": "Pense no problema exato que a Mediana de Três resolve ao escolher entre início, meio e fim.",
        "explicacao": "Mito! A Mediana de Três reduz a chance de escolher pivôs extremos (evitando O(n²) em vetores já ordenados), mas o Quicksort continua sendo recursivo e instável."
      },
      "clips": [
        {
          "speech": "Vamos testar se ficou bem claro o papel da Mediana de Três! Leia a afirmação na tela e decida se ela é mito ou realidade. Vou pausar esperando a sua resposta!",
          "durationSeconds": 12,
          "pausa": true,
          "avatarLive": true,
          "focus": {
            "mostrar": "pergunta e opções"
          },
          "card": {
            "titulo": "Mito ou realidade?",
            "itens": [
              "Pense na função da Mediana de 3",
              "Muda estabilidade ou recursão?",
              "Responda na tela para continuar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "O que a Mediana de Três muda?",
              "nota": "Leia a frase com atenção",
              "item": 0
            },
            {
              "t": 8.64,
              "pose": "point",
              "text": "Pausa aguardando sua escolha",
              "nota": "Marque Mito ou Realidade",
              "item": 2
            }
          ],
          "audio": "audio/s09-c1.mp3",
          "words": "audio/s09-c1.words.json"
        },
        {
          "speech": "É mito! A Mediana de Três serve para evitar pivôs extremos em vetores já ordenados e manter o tempo em ordem de n log n — mas não muda a instabilidade do particionamento nem elimina a recursão.",
          "durationSeconds": 13,
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "É mito!",
            "itens": [
              "Objetivo: equilibrar as partições",
              "Evita O(n²) em vetores ordenados",
              "Continua recursivo e instável"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Mito! Serve só para equilibrar o pivô",
              "nota": "Mantém o desempenho em O(n log n)",
              "item": 0
            },
            {
              "t": 7.2,
              "pose": "point",
              "text": "Estabilidade e recursão não mudam",
              "nota": "Trocas distantes continuam ocorrendo",
              "item": 2
            }
          ],
          "audio": "audio/s09-c2.mp3",
          "words": "audio/s09-c2.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: clipe 1 pausa no mito-realidade e clipe 2 comenta a resposta após a escolha.",
      "durationSeconds": 25
    },
    {
      "id": "s10",
      "fase": "verificacao",
      "title": "Quando o Quicksort básico cai para O(n²)?",
      "layout": "quiz",
      "body": "Identifique o cenário de pior caso com pivô fixo no fim",
      "visual": {
        "pergunta": "Qual cenário faz um Quicksort básico (que adota sempre o último elemento V[fim] como pivô) degradar para o pior caso O(n²)?",
        "opcoes": [
          {
            "texto": "Quando o vetor de entrada já está completamente ordenado (crescente ou decrescente).",
            "correta": true,
            "feedback": "Exato! Em um vetor já ordenado, V[fim] é sempre o maior (ou menor) elemento, gerando partições de tamanho (n - 1) e 0."
          },
          {
            "texto": "Quando os elementos estão distribuídos de forma aleatória e uniforme.",
            "correta": false,
            "feedback": "Dados aleatórios geram partições equilibradas na média, mantendo o tempo em O(n log n)."
          },
          {
            "texto": "Quando o tamanho n do vetor é um número ímpar.",
            "correta": false,
            "feedback": "A paridade de n não interfere na complexidade assintótica do Quicksort."
          }
        ],
        "dica": "Pense no tamanho das duas partições quando o pivô escolhido é o maior elemento do intervalo.",
        "explicacao": "Com pivô fixo em V[fim], uma entrada já ordenada faz o pivô ser sempre extremo, reduzindo o problema em apenas 1 elemento por chamada: O(n²)."
      },
      "clips": [
        {
          "speech": "Mais um desafio rápido antes da revisão: em um Quicksort simples que sempre pega o último elemento como pivô, qual entrada faz o desempenho despencar para ordem de n ao quadrado? Escolha na tela!",
          "durationSeconds": 13,
          "pausa": true,
          "avatarLive": true,
          "focus": {
            "mostrar": "pergunta e opções"
          },
          "card": {
            "titulo": "Teste de pior caso",
            "itens": [
              "Pivô fixo sempre em V[fim]",
              "O que gera partições (n - 1) e 0?",
              "Responda na tela para continuar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Qual entrada derruba para O(n²)?",
              "nota": "Pense no pivô fixo em V[fim]",
              "item": 0
            },
            {
              "t": 6.48,
              "pose": "point",
              "text": "Pausa aguardando sua escolha",
              "nota": "Selecione a alternativa correta",
              "item": 2
            }
          ],
          "audio": "audio/s10-c1.mp3",
          "words": "audio/s10-c1.words.json"
        },
        {
          "speech": "Acertou quem marcou o vetor já ordenado! Pegar sempre o último elemento em uma lista crescente ou decrescente faz o pivô ser sempre um extremo — e é exatamente por isso que usamos Mediana de Três ou pivô aleatório.",
          "durationSeconds": 14,
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "Resposta correta",
            "itens": [
              "Vetor já ordenado → pivô extremo",
              "Partições (n - 1) e 0 → O(n²)",
              "Solução: Mediana de 3 / aleatório"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Vetor já ordenado é o vilão!",
              "nota": "Paradoxalmente, o pior caso do Quicksort básico",
              "item": 0
            },
            {
              "t": 7.5,
              "pose": "point",
              "text": "Mediana de Três resolve na hora",
              "nota": "Mantém partições equilibradas",
              "item": 2
            }
          ],
          "audio": "audio/s10-c2.mp3",
          "words": "audio/s10-c2.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: clipe 1 pausa no quiz e clipe 2 comenta a resposta após a escolha.",
      "durationSeconds": 27
    },
    {
      "id": "s11",
      "fase": "sintese",
      "title": "Cartões de revisão e ponte para o Mergesort",
      "layout": "recap",
      "body": "Toque nos cartões para consolidar o Quicksort antes de avançar",
      "visual": {
        "cartoes": [
          {
            "frente": "Qual a garantia ao fim do particionamento?",
            "verso": "Todos os elementos ≤ pivô ficam à esquerda, os > pivô à direita, e o pivô já está na posição definitiva."
          },
          {
            "frente": "Por que usar Mediana de Três ou pivô aleatório?",
            "verso": "Para evitar pivôs extremos em vetores já ordenados, que derrubariam o tempo de O(n log n) para O(n²)."
          },
          {
            "frente": "Quais são os dois limites práticos do Quicksort?",
            "verso": "Pior caso teórico O(n²) (inclusive em chaves repetidas com Lomuto) e instabilidade nas trocas."
          },
          {
            "frente": "Qual o próximo algoritmo da trilha?",
            "verso": "Mergesort: divide ao meio sem comparar, intercala na volta, é estável e garante O(n log n) em todos os casos!"
          }
        ]
      },
      "conexao": {
        "texto": "Próximo módulo: Mergesort — divisão equilibrada ao meio, intercalação estável e O(n log n) garantido no pior caso."
      },
      "clips": [
        {
          "speech": "Toque nos quatro cartões da tela para revisar: particionamento de Lomuto, proteção com Mediana de Três, pilha em ordem de log de n e instabilidade. E se precisarmos garantir ordem de n log n em absolutamente todos os casos e com estabilidade? É exatamente o que vamos ver no próximo módulo: o Mergesort. Até lá!",
          "durationSeconds": 23,
          "avatarLive": true,
          "card": {
            "titulo": "Resumo e próximo passo",
            "itens": [
              "Particiona in-place e fixa pivô",
              "Médio O(n log n), pior O(n²)",
              "A seguir: Mergesort estável"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Revise nos flashcards interativos",
              "nota": "Toque cada cartão para virar",
              "item": 0
            },
            {
              "t": 9.6,
              "pose": "wave",
              "text": "Próximo módulo: Mergesort!",
              "nota": "Estável e O(n log n) garantido",
              "item": 2
            }
          ],
          "audio": "audio/s11-c1.mp3",
          "words": "audio/s11-c1.words.json"
        }
      ],
      "durationSeconds": 23
    }
  ]
}
```
