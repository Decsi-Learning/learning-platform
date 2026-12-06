```aula-narrada
{
  "tema": "Heapsort e Síntese dos Métodos de Ordenação",
  "config": {
    "personagem": "Rafa IA",
    "arquitetura": "avatarLive",
    "maxClipSeconds": 18,
    "charsPorSegundo": 14.5,
    "maxSlides": 12,
    "maxClipes": 22,
    "glossarioPronuncia": {
      "AEDS I": "Aédes um",
      "AEDS": "Aédes",
      "linguagem C": "linguagem Cê",
      "em C": "em Cê",
      "Mergesort": "Mérge sórte",
      "merge": "mérge",
      "Heapsort": "Rípi sórte",
      "Max-Heap": "Máx Rípi",
      "heap": "rípi",
      "Quicksort": "Quíqui sórte",
      "Shellsort": "Xél sórte",
      "Insertion": "Insérxon",
      "Bubble Sort": "Bâbou sórte",
      "Bubble": "Bâbou",
      "Selection Sort": "Selécxon sórte",
      "Selection": "Selécxon",
      "Knuth": "Canúti",
      "in-place": "in plêice",
      "while": "uáil",
      "sift down": "síft dáun",
      "aux": "áux",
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
      "title": "Unindo pior caso O(n log n) com espaço O(1)",
      "layout": "gancho",
      "body": "O fechamento dos algoritmos de ordenação interna em AEDS I",
      "visual": {
        "cenario": "O Quicksort é in-place, mas tem pior caso O(n²). O Mergesort garante O(n log n), mas exige vetor auxiliar O(n). Em 1964, J. W. J. Williams criou o Heapsort transformando o próprio vetor em um Max-Heap!",
        "palpite": {
          "pergunta": "Qual combinação de características diferencia o Heapsort tanto do Quicksort quanto do Mergesort?",
          "opcoes": [
            {
              "texto": "Garante tempo O(n log n) até no pior caso e executa estritamente in-place com memória O(1).",
              "correta": true,
              "feedback": "Exato! Ele une o pior caso garantido do Mergesort com a economia de memória O(1) do Selection Sort — sem vetor auxiliar e sem pilha recursiva."
            },
            {
              "texto": "É o único dos três que é estável e roda em tempo linear O(n) em qualquer entrada.",
              "correta": false,
              "feedback": "Ele não é estável (troca a raiz com o fim do vetor) e sua complexidade é O(n log n), não O(n)."
            },
            {
              "texto": "Aloca uma árvore com ponteiros dinâmicos para evitar comparações.",
              "correta": false,
              "feedback": "O Heapsort não usa ponteiros: interpreta o próprio vetor como árvore via índices 2i + 1 e 2i + 2."
            }
          ],
          "dica": "Pense nos dois requisitos que pareciam opostos: pior caso garantido e espaço extra constante."
        }
      },
      "clips": [
        {
          "speech": "Chegamos ao último algoritmo de ordenação interna da nossa trilha: o Heapsort, inventado por Williams em mil novecentos e sessenta e quatro e aprimorado por Robert Floyd! Ele pega a ideia do Selection Sort — sempre buscar o maior elemento — e a turbina usando um Max-Heap dentro do próprio vetor.",
          "durationSeconds": 19,
          "avatarLive": true,
          "card": {
            "titulo": "A ideia do Heapsort",
            "itens": [
              "Evolução do Selection Sort",
              "Usa Max-Heap no próprio vetor",
              "Sem ponteiros e sem vetor extra"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Fechando os métodos de ordenação!",
              "nota": "Heapsort: seleção eficiente com Max-Heap",
              "item": 0
            },
            {
              "t": 10.4,
              "pose": "point",
              "text": "Acha o maior em O(1) e reajusta em O(log n)",
              "nota": "Tudo direto no array original",
              "item": 1
            }
          ],
          "audio": "audio/s01-c1.mp3",
          "words": "audio/s01-c1.words.json"
        },
        {
          "speech": "Antes de abrir o código, dê seu palpite na tela: qual combinação especial de propriedades diferencia o Heapsort tanto do Quicksort quanto do Mergesort?",
          "durationSeconds": 10,
          "pausa": true,
          "avatarLive": true,
          "focus": {
            "mostrar": "pergunta e opções"
          },
          "card": {
            "titulo": "Dê seu palpite",
            "itens": [
              "Compare com Quicksort e Mergesort",
              "Pior caso de tempo + memória",
              "Responda na tela para continuar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Qual a combinação única do Heapsort?",
              "nota": "Leia as três opções na tela",
              "item": 0
            },
            {
              "t": 6.2,
              "pose": "point",
              "text": "Pausa aguardando sua resposta",
              "nota": "Clique na alternativa correta",
              "item": 2
            }
          ],
          "audio": "audio/s01-c2.mp3",
          "words": "audio/s01-c2.words.json"
        },
        {
          "speech": "Isso mesmo! O Heapsort garante ordem de n log n mesmo no pior caso — como o Mergesort — e roda estritamente in-place com memória extra ordem de um — sem precisar de vetor auxiliar nem de pilha recursiva!",
          "durationSeconds": 15,
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "Resposta do palpite",
            "itens": [
              "Pior caso garantido: O(n log n)",
              "Espaço extra: O(1) in-place",
              "Sem ponteiros nem recursão"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "O(n log n) garantido + O(1) extra!",
              "nota": "O melhor dos dois mundos em tempo e espaço",
              "item": 0
            },
            {
              "t": 9.6,
              "pose": "point",
              "text": "Vamos ver como as 2 fases funcionam",
              "nota": "Build-Heap e extrações sucessivas",
              "item": 2
            }
          ],
          "audio": "audio/s01-c3.mp3",
          "words": "audio/s01-c3.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: clipe 2 pausa esperando a resposta do palpite e clipe 3 comenta a opção correta.",
      "durationSeconds": 44
    },
    {
      "id": "s02",
      "fase": "previo",
      "title": "O percurso desta aula",
      "layout": "abertura",
      "body": "Heapsort e Síntese de AEDS I · Objetivos",
      "visual": {
        "topicos": [
          "Interpretar um vetor comum como Max-Heap usando índices (2i + 1 e 2i + 2)",
          "Executar a Fase 1 (construção de Floyd em O(n)) e a Fase 2 (extrações em O(n log n))",
          "Implementar o Heapsort iterativo em C sem alocar memória auxiliar",
          "Sintetizar e comparar todos os 7 algoritmos de ordenação de AEDS I"
        ]
      },
      "clips": [
        {
          "speech": "Nesta aula, vamos conectar o Max-Heap que você conheceu nas estruturas hierárquicas à ordenação direta no vetor, entender por que a construção de Floyd custa tempo linear, rastrear e programar o Heapsort em linguagem C e fechar com o grande quadro comparativo dos sete algoritmos de ordenação da disciplina!",
          "durationSeconds": 18,
          "avatarLive": true,
          "card": {
            "titulo": "Roteiro da aula",
            "itens": [
              "Max-Heap no vetor (2 fases)",
              "Rastreamento + código iterativo em C",
              "Quadro geral dos 7 algoritmos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Max-Heap sem ponteiros + 2 fases",
              "nota": "Fase 1 em O(n) e Fase 2 em O(n log n)",
              "item": 0,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 10,
              "pose": "point",
              "text": "Código iterativo in-place em C",
              "nota": "Reutilizando a função sift_down",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 14,
              "pose": "wave",
              "text": "Síntese final de toda a trilha",
              "nota": "Quando escolher cada algoritmo",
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
      "title": "As 2 fases do Heapsort",
      "layout": "processo",
      "body": "Tudo dentro do mesmo array: esq = 2i + 1 e dir = 2i + 2",
      "visual": {
        "etapas": [
          {
            "titulo": "Fase 1 · Construção do Max-Heap (Floyd) — O(n)",
            "detalhe": "Aplica sift_down de trás para frente, do último nó interno i = ⌊n / 2⌋ - 1 até a raiz 0, colocando o maior elemento em V[0]."
          },
          {
            "titulo": "Fase 2 · Extração da raiz e redução — O(n log n)",
            "detalhe": "Para fim de n - 1 até 1: troca V[0] (maior ativo) com V[fim], fixa V[fim] e aplica sift_down(V, fim, 0)."
          }
        ]
      },
      "clips": [
        {
          "speech": "O Heapsort não cria nós com ponteiros: ele enxerga o vetor como árvore usando dois i mais um para o filho esquerdo e dois i mais dois para o direito. Na Fase um, rodamos sift down de trás para frente a partir do último nó interno até o índice zero. Como metade dos nós são folhas e quase ninguém desce muito, a soma total converge para tempo linear, ordem de n!",
          "durationSeconds": 23,
          "avatarLive": true,
          "focus": {
            "passo": 0
          },
          "card": {
            "titulo": "Fase 1: Build-Heap O(n)",
            "itens": [
              "esq = 2i + 1, dir = 2i + 2",
              "De i = ⌊n/2⌋ - 1 até 0",
              "Construção de Floyd custa O(n)!"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Árvore implícita por índices",
              "nota": "Zero ponteiros e zero malloc",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 14.88,
              "pose": "think",
              "text": "Por que Build-Heap é O(n)?",
              "nota": "Maioria dos nós está perto da base (folhas)",
              "item": 2,
              "linhas": [
                1,
                1
              ]
            }
          ],
          "audio": "audio/s03-c1.mp3",
          "words": "audio/s03-c1.words.json"
        },
        {
          "speech": "Pronto o Max-Heap, o maior valor está garantidamente na raiz V de zero! Na Fase dois, repetimos de trás para frente: trocamos V de zero com o último elemento ativo V de fim — fixando o maior lá no final —, reduzimos o tamanho lógico do heap em um e chamamos sift down na raiz para o próximo maior subir!",
          "durationSeconds": 20,
          "avatarLive": true,
          "focus": {
            "passo": 1
          },
          "card": {
            "titulo": "Fase 2: Extrações O(n log n)",
            "itens": [
              "Troca raiz V[0] com V[fim]",
              "V[fim] fica fixo para sempre",
              "sift_down(V, fim, 0) restaura o topo"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Troca V[0] ↔ V[fim] fixa o maior",
              "nota": "Parte ordenada cresce da direita p/ esquerda",
              "item": 0,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 14,
              "pose": "point",
              "text": "sift_down restaura em O(log n)",
              "nota": "n - 1 extrações × O(log n) = O(n log n)",
              "item": 2,
              "linhas": [
                2,
                2
              ]
            }
          ],
          "audio": "audio/s03-c2.mp3",
          "words": "audio/s03-c2.words.json"
        }
      ],
      "durationSeconds": 43
    },
    {
      "id": "s04",
      "fase": "exemplo",
      "title": "Visualizando as duas fases no vetor",
      "layout": "diagrama",
      "body": "Max-Heap e primeira extração em [19, 42, 10, 55, 27, 31]",
      "visual": {
        "figura": "img/heapsort-fases.svg",
        "legenda": "À esquerda, o Max-Heap construído na Fase 1 (raiz 55); à direita, a troca 55 ↔ 10 fixando o 55 no índice 5 e o sift_down promovendo o 42."
      },
      "clips": [
        {
          "speech": "Veja no diagrama como as duas fases conversam. À esquerda, após aplicar sift down nos índices dois, um e zero, o vetor vira um Max-Heap válido: cinquenta e cinco fica na raiz em amarelo, com filhos quarenta e dois e trinta e um abaixo dele.",
          "durationSeconds": 16,
          "avatarLive": true,
          "card": {
            "titulo": "Lado esquerdo (Fase 1)",
            "itens": [
              "Ajusta i = 2, i = 1 e i = 0",
              "Pai sempre ≥ filhos",
              "Maior elemento (55) está em V[0]"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Fase 1 monta o Max-Heap",
              "nota": "De baixo para cima: i = 2, 1, 0",
              "item": 0
            },
            {
              "t": 10.32,
              "pose": "point",
              "text": "55 assume o topo V[0]",
              "nota": "Garantia da propriedade de Max-Heap",
              "item": 2
            }
          ],
          "audio": "audio/s04-c1.mp3",
          "words": "audio/s04-c1.words.json"
        },
        {
          "speech": "Agora olhe à direita a Fase dois começando: trocamos a raiz cinquenta e cinco com o último valor dez. O cinquenta e cinco fica travado em verde no índice cinco e sai do heap! Então aplicamos sift down só nos cinco primeiros elementos — o dez desce e o quarenta e dois assume a raiz pronto para o próximo ciclo!",
          "durationSeconds": 20,
          "avatarLive": true,
          "card": {
            "titulo": "Lado direito (Fase 2)",
            "itens": [
              "Troca 55 ↔ 10: 55 fica fixo!",
              "Heap encolhe para [0..4]",
              "sift_down sobe o 42 para V[0]"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Troca V[0] com V[5] fixa o 55",
              "nota": "Área verde não é mais tocada",
              "item": 0
            },
            {
              "t": 11.92,
              "pose": "wave",
              "text": "sift_down promove o 42 ao topo",
              "nota": "Repete até ordenar [10..55]",
              "item": 2
            }
          ],
          "audio": "audio/s04-c2.mp3",
          "words": "audio/s04-c2.words.json"
        }
      ],
      "durationSeconds": 36
    },
    {
      "id": "s05",
      "fase": "exemplo",
      "title": "Rastreamento completo passo a passo",
      "layout": "exemplo-resolvido",
      "body": "Do vetor inicial [19, 42, 10, 55, 27, 31] ao resultado ordenado",
      "visual": {
        "problema": "Ordenar V = [19, 42, 10, 55, 27, 31] com Heapsort.",
        "passos": [
          {
            "titulo": "Fase 1 · Build-Heap (i = 2, 1, 0)",
            "detalhe": "i = 2: 10 ↔ 31; i = 1: 42 ↔ 55; i = 0: 19 desce por 55 e 42 → Max-Heap [55, 42, 31, 19, 27, 10]."
          },
          {
            "titulo": "Fase 2 · Extrações fim = 5, 4 e 3",
            "detalhe": "Fixa 55 → [42, 27, 31, 19, 10 | 55]; fixa 42 → [31, 27, 10, 19 | 42, 55]; fixa 31 → [27, 19, 10 | 31, 42, 55]."
          },
          {
            "titulo": "Fase 2 · Extrações fim = 2 e 1",
            "detalhe": "Fixa 27 → [19, 10 | 27, 31, 42, 55]; troca final 19 ↔ 10 encerra o algoritmo!"
          }
        ],
        "resultado": "Vetor ordenado: [10, 19, 27, 31, 42, 55] em O(n log n) e espaço extra O(1)."
      },
      "clips": [
        {
          "speech": "Conferindo os números passo a passo: na Fase um, começamos no índice dois trocando dez e trinta e um; no índice um trocamos quarenta e dois e cinquenta e cinco; e na raiz o dezenove desce até sua posição correta, formando o Max-Heap com cinquenta e cinco no topo.",
          "durationSeconds": 16,
          "avatarLive": true,
          "focus": {
            "passo": 1
          },
          "card": {
            "titulo": "Fase 1 concluída",
            "itens": [
              "i = 2: 10 ↔ 31",
              "i = 1: 42 ↔ 55",
              "i = 0: 19 desce → topo é 55"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Ajustes de baixo para cima",
              "nota": "i = 2, depois 1, depois 0",
              "item": 0,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 10.5,
              "pose": "point",
              "text": "Max-Heap pronto: [55, 42, 31, 19, 27, 10]",
              "nota": "Maior elemento pronto para extração",
              "item": 2,
              "linhas": [
                2,
                2
              ]
            }
          ],
          "audio": "audio/s05-c1.mp3",
          "words": "audio/s05-c1.words.json"
        },
        {
          "speech": "Na Fase dois, cada iteração crava o maior restante no fim: primeiro cinquenta e cinco, depois quarenta e dois, depois trinta e um, depois vinte e sete, até sobrarem dezenove e dez que trocam na última volta. Todo o vetor fica ordenado sem alocar um único byte extra!",
          "durationSeconds": 18,
          "avatarLive": true,
          "focus": {
            "passo": 4
          },
          "card": {
            "titulo": "Fase 2 concluída",
            "itens": [
              "Fixa: 55 → 42 → 31 → 27 → 19",
              "Porção ordenada cresce do fim",
              "Resultado: [10, 19, 27, 31, 42, 55]"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Extrações sucessivas: 55, 42, 31, 27",
              "nota": "Heap encolhe 1 posição por ciclo",
              "item": 0,
              "linhas": [
                3,
                4
              ]
            },
            {
              "t": 13.04,
              "pose": "wave",
              "text": "Vetor ordenado em O(1) de espaço!",
              "nota": "[10, 19, 27, 31, 42, 55]",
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
      "durationSeconds": 34
    },
    {
      "id": "s06",
      "fase": "aplicacao",
      "title": "Implementação iterativa em C (O(1) real)",
      "layout": "codigo",
      "body": "Reaproveitando sift_down sem recursão nem vetores auxiliares",
      "visual": {
        "trecho": "void sift_down(int V[], int n, int i) {\n    while (1) {\n        int maior = i, esq = 2 * i + 1, dir = 2 * i + 2;\n        if (esq < n && V[esq] > V[maior]) maior = esq;\n        if (dir < n && V[dir] > V[maior]) maior = dir;\n        if (maior != i) { trocar(&V[i], &V[maior]); i = maior; }\n        else break;\n    }\n}\n\nvoid heapsort(int V[], int n) {\n    for (int i = (n / 2) - 1; i >= 0; i--)\n        sift_down(V, n, i);          // Fase 1: O(n)\n    for (int fim = n - 1; fim > 0; fim--) {\n        trocar(&V[0], &V[fim]);      // Fixa o maior em V[fim]\n        sift_down(V, fim, 0);        // Fase 2: restaura [0..fim-1]\n    }\n}",
        "explicacao": "Note que sift_down usa um laço while (iterativo), mantendo o espaço auxiliar estritamente em O(1) — sem nem mesmo gastar pilha recursiva."
      },
      "clips": [
        {
          "speech": "Olhe como o código em linguagem C é enxuto e elegante! A função sift down é totalmente iterativa com while: calcula os filhos esquerdo e direito, descobre quem é o maior entre pai e filhos e, se algum filho vencer, troca e continua descendo — gastando espaço estritamente constante ordem de um!",
          "durationSeconds": 19,
          "avatarLive": true,
          "card": {
            "titulo": "sift_down iterativo",
            "itens": [
              "esq = 2*i + 1, dir = 2*i + 2",
              "Troca com o maior filho se > pai",
              "Zero recursão → O(1) real"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Compara pai com filhos esquerdo e direito",
              "nota": "Sem usar ponteiros",
              "item": 0,
              "linhas": [
                1,
                5
              ]
            },
            {
              "t": 10.8,
              "pose": "point",
              "text": "Desce no laço while até estabilizar",
              "nota": "Espaço auxiliar estritamente O(1)",
              "item": 2,
              "linhas": [
                6,
                8
              ]
            }
          ],
          "audio": "audio/s06-c1.mp3",
          "words": "audio/s06-c1.words.json"
        },
        {
          "speech": "Já a função heapsort tem literalmente dois laços for: o primeiro constrói o Max-Heap descendo de n sobre dois menos um até zero; o segundo troca V de zero com V de fim e chama sift down passando fim como novo tamanho, ignorando a parte direita que já está ordenada!",
          "durationSeconds": 16,
          "avatarLive": true,
          "card": {
            "titulo": "Os 2 laços do heapsort",
            "itens": [
              "1º for: Build-Heap em O(n)",
              "2º for: troca V[0] ↔ V[fim]",
              "Passa fim como tamanho do heap"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "1º for: Fase 1 (Build-Heap)",
              "nota": "Começa no último nó interno (n/2) - 1",
              "item": 0,
              "linhas": [
                11,
                13
              ]
            },
            {
              "t": 7.92,
              "pose": "point",
              "text": "2º for: extrai raiz e reduz limite",
              "nota": "sift_down(V, fim, 0) protege a área ordenada",
              "item": 2,
              "linhas": [
                14,
                17
              ]
            }
          ],
          "audio": "audio/s06-c2.mp3",
          "words": "audio/s06-c2.words.json"
        }
      ],
      "durationSeconds": 35
    },
    {
      "id": "s07",
      "fase": "analise",
      "title": "Síntese Geral: todos os 7 algoritmos de AEDS I",
      "layout": "comparativo",
      "body": "Guia definitivo para escolher o algoritmo certo em cada cenário",
      "visual": {
        "colunas": [
          "Algoritmo",
          "Melhor",
          "Médio",
          "Pior",
          "Memória",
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
          ],
          [
            "Shellsort (Knuth)",
            "O(n log n)",
            "Dep. gap",
            "O(n³/²)",
            "O(1)",
            "Não"
          ],
          [
            "Quicksort",
            "O(n log n)",
            "O(n log n)",
            "O(n²)",
            "O(log n)*",
            "Não"
          ],
          [
            "Mergesort",
            "O(n log n)",
            "O(n log n)",
            "O(n log n)",
            "O(n)",
            "Sim"
          ],
          [
            "Heapsort",
            "O(n log n)",
            "O(n log n)",
            "O(n log n)",
            "O(1)",
            "Não"
          ]
        ]
      },
      "conexao": {
        "texto": "*Quicksort usa O(log n) na pilha no caso médio e O(n) no pior caso. Na prática, o Heapsort é um pouco mais lento que o Quicksort (menor localidade de cache e ~2x mais comparações), mas vence quando memória O(1) e pior caso O(n log n) são inegociáveis."
      },
      "clips": [
        {
          "speech": "Chegou a hora de olhar toda a jornada de ordenação em um único quadro! Na base, Bubble, Selection e Insertion são quadráticos em ordem de um — com destaque para o Insertion em vetores pequenos ou quase ordenados. Acima deles, o Shellsort com Knuth quebra a barreira quadrática chegando a n elevado a três meios.",
          "durationSeconds": 21,
          "avatarLive": true,
          "card": {
            "titulo": "Elementares e Shellsort",
            "itens": [
              "Bubble / Insertion: O(n²), estáveis",
              "Selection: O(n²), poucas trocas, instável",
              "Shellsort: O(n³/²) in-place, instável"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Os 3 elementares em O(n²)",
              "nota": "Insertion brilha em vetores quase ordenados",
              "item": 0,
              "linhas": [
                1,
                3
              ]
            },
            {
              "t": 13.92,
              "pose": "point",
              "text": "Shellsort inicia a transição",
              "nota": "Saltos decrescentes em O(1)",
              "item": 2,
              "linhas": [
                4,
                4
              ]
            }
          ],
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json"
        },
        {
          "speech": "E no topo estão os três gigantes de ordem de n log n: Quicksort é o campeão de velocidade prática, mas tem pior caso n ao quadrado; Mergesort garante n log n e estabilidade, porém cobra memória ordem de n; e o Heapsort garante n log n em ordem de um de espaço, sendo apenas instável e um pouco menos amigável ao cache!",
          "durationSeconds": 22,
          "avatarLive": true,
          "card": {
            "titulo": "Como decidir no topo",
            "itens": [
              "Velocidade geral → Quicksort",
              "Estabilidade + garantia → Mergesort",
              "RAM O(1) + garantia → Heapsort"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Quicksort vs. Mergesort vs. Heapsort",
              "nota": "Cada um domina um requisito diferente",
              "item": 0,
              "linhas": [
                5,
                6
              ]
            },
            {
              "t": 14.64,
              "pose": "think",
              "text": "Heapsort: garantia O(n log n) em O(1)",
              "nota": "Menor cache locality, não estável",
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
      "durationSeconds": 43
    },
    {
      "id": "s08",
      "fase": "verificacao",
      "title": "Construir o Max-Heap custa O(n log n)?",
      "layout": "mito-realidade",
      "body": "Uma das perguntas teóricas mais cobradas sobre Heapsort",
      "visual": {
        "afirmacao": "A Fase 1 do Heapsort (construção do Max-Heap de baixo para cima pelo algoritmo de Floyd) tem complexidade O(n log n).",
        "mito": true,
        "dica": "Pense em quantos nós são folhas (descem 0 níveis) e quantos estão realmente no topo da árvore.",
        "explicacao": "Mito! Como metade dos nós são folhas e a maioria desce poucos níveis, a soma converge para no máximo 2n passos: a Fase 1 custa apenas O(n). É a Fase 2 (extrações) que domina com O(n log n)."
      },
      "clips": [
        {
          "speech": "Pegadinha clássica de teoria! Como fazemos um laço chamando sift down para metade dos elementos na Fase um, será que construir o Max-Heap custa ordem de n log n? Marque mito ou realidade na tela!",
          "durationSeconds": 15,
          "pausa": true,
          "avatarLive": true,
          "focus": {
            "mostrar": "pergunta e opções"
          },
          "card": {
            "titulo": "Mito ou realidade?",
            "itens": [
              "Build-Heap chama sift_down n/2 vezes",
              "Mas qual a altura de cada nó?",
              "Responda na tela para continuar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Build-Heap é O(n) ou O(n log n)?",
              "nota": "Pense na altura dos nós da base",
              "item": 0
            },
            {
              "t": 11.6,
              "pose": "point",
              "text": "Pausa aguardando sua escolha",
              "nota": "Marque Mito ou Realidade",
              "item": 2
            }
          ],
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json"
        },
        {
          "speech": "É mito! A construção de Floyd custa apenas tempo linear ordem de n, porque a esmagadora maioria dos nós fica próxima das folhas e desce pouquíssimos níveis. Quem custa ordem de n log n é a Fase dois!",
          "durationSeconds": 15,
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "É mito!",
            "itens": [
              "Fase 1 (Floyd): apenas O(n)!",
              "Metade são folhas (0 descidas)",
              "Fase 2 (extrações): O(n log n)"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Mito! Build-Heap custa apenas O(n)",
              "nota": "Série converge para ≤ 2n operações",
              "item": 0
            },
            {
              "t": 10.56,
              "pose": "point",
              "text": "A Fase 2 é quem custa O(n log n)",
              "nota": "Total: O(n) + O(n log n) = O(n log n)",
              "item": 2
            }
          ],
          "audio": "audio/s08-c2.mp3",
          "words": "audio/s08-c2.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: clipe 1 pausa no mito-realidade e clipe 2 comenta a resposta após a escolha.",
      "durationSeconds": 30
    },
    {
      "id": "s09",
      "fase": "verificacao",
      "title": "Decisão de engenharia: sistema embarcado",
      "layout": "quiz",
      "body": "Cruzando requisitos de memória e pior caso no quadro comparativo",
      "visual": {
        "pergunta": "Você precisa ordenar um vetor grande em um sistema embarcado com RAM muito limitada (exigindo O(1) in-place) e sem risco de pior caso O(n²). Qual algoritmo é a escolha mais segura?",
        "opcoes": [
          {
            "texto": "Mergesort.",
            "correta": false,
            "feedback": "O Mergesort garante O(n log n), mas exige memória auxiliar O(n), violando a restrição de RAM."
          },
          {
            "texto": "Heapsort.",
            "correta": true,
            "feedback": "Exato! O Heapsort garante O(n log n) até no pior caso e usa espaço extra estritamente constante O(1)."
          },
          {
            "texto": "Bubble Sort.",
            "correta": false,
            "feedback": "O Bubble Sort usa O(1) de espaço, mas tem pior caso O(n²), inviável para vetores grandes."
          }
        ],
        "dica": "Cruze os dois requisitos obrigatórios na tabela: memória O(1) E pior caso O(n log n).",
        "explicacao": "Apenas o Heapsort combina garantia de pior caso O(n log n) com execução estritamente in-place O(1)."
      },
      "clips": [
        {
          "speech": "Cenário real de engenharia! Você programa um sistema embarcado com pouquíssima memória RAM — exigindo espaço constante ordem de um — e não pode correr risco de pior caso n ao quadrado. Qual algoritmo você escolhe? Marque na tela!",
          "durationSeconds": 17,
          "pausa": true,
          "avatarLive": true,
          "focus": {
            "mostrar": "pergunta e opções"
          },
          "card": {
            "titulo": "Escolha de projeto",
            "itens": [
              "Requisito 1: RAM extra O(1)",
              "Requisito 2: pior caso O(n log n)",
              "Responda na tela para continuar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Memória O(1) + sem risco de O(n²)",
              "nota": "Cruze os critérios da tabela",
              "item": 0
            },
            {
              "t": 12.4,
              "pose": "point",
              "text": "Pausa aguardando sua escolha",
              "nota": "Escolha o algoritmo mais seguro",
              "item": 2
            }
          ],
          "audio": "audio/s09-c1.mp3",
          "words": "audio/s09-c1.words.json"
        },
        {
          "speech": "Perfeito: Heapsort! O Mergesort estouraria o limite de RAM com o vetor auxiliar ordem de n, e o Bubble Sort travaria em n ao quadrado. O Heapsort entrega ordem de n log n garantido usando só ordem de um de espaço!",
          "durationSeconds": 17,
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "Resposta correta",
            "itens": [
              "Heapsort: O(n log n) + O(1)",
              "Mergesort violaria a RAM (O(n))",
              "Bubble violaria o tempo (O(n²))"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Heapsort é a escolha mais segura!",
              "nota": "Atende os dois requisitos simultaneamente",
              "item": 0
            },
            {
              "t": 10.8,
              "pose": "point",
              "text": "Cada algoritmo tem seu nicho ideal",
              "nota": "Dominar trade-offs é o núcleo de AEDS I",
              "item": 2
            }
          ],
          "audio": "audio/s09-c2.mp3",
          "words": "audio/s09-c2.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: clipe 1 pausa no quiz e clipe 2 comenta a resposta após a escolha.",
      "durationSeconds": 34
    },
    {
      "id": "s10",
      "fase": "sintese",
      "title": "Cartões de revisão e fechamento da unidade",
      "layout": "recap",
      "body": "Toque nos cartões para revisar o Heapsort e a síntese de ordenação",
      "visual": {
        "cartoes": [
          {
            "frente": "Como o Heapsort representa a árvore sem ponteiros?",
            "verso": "Usa aritmética de índices no próprio vetor: filho esquerdo = 2i + 1 e filho direito = 2i + 2."
          },
          {
            "frente": "Qual o custo da Fase 1 vs. Fase 2?",
            "verso": "Fase 1 (Build-Heap de Floyd) custa O(n); Fase 2 (n - 1 extrações com sift_down) custa O(n log n)."
          },
          {
            "frente": "Quicksort, Mergesort ou Heapsort — como escolher?",
            "verso": "Velocidade prática: Quicksort. Estabilidade + O(n log n): Mergesort. RAM O(1) + O(n log n) garantido: Heapsort."
          },
          {
            "frente": "O que vem a seguir?",
            "verso": "Exercícios Avaliativos de Busca e Ordenação para consolidar todos os métodos estudados na unidade!"
          }
        ]
      },
      "conexao": {
        "texto": "Próxima etapa: Exercícios Avaliativos de Busca e Ordenação — revisando toda a unidade na prática."
      },
      "clips": [
        {
          "speech": "Toque nos quatro cartões da tela para revisar o Heapsort e a grande síntese dos sete algoritmos de ordenação! Com isso, fechamos toda a teoria de Busca e Ordenação em AEDS um. Na próxima etapa, vamos consolidar tudo nos exercícios avaliativos. Até lá!",
          "durationSeconds": 19,
          "avatarLive": true,
          "card": {
            "titulo": "Fechamento da teoria",
            "itens": [
              "Heapsort: O(n log n) e O(1)",
              "7 algoritmos comparados na régua",
              "A seguir: Exercícios Avaliativos!"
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
              "t": 12.08,
              "pose": "wave",
              "text": "Próximo: Exercícios Avaliativos!",
              "nota": "Hora de testar toda a unidade",
              "item": 2
            }
          ],
          "audio": "audio/s10-c1.mp3",
          "words": "audio/s10-c1.words.json"
        }
      ],
      "durationSeconds": 19
    }
  ]
}
```
