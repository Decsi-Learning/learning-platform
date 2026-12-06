```aula-narrada
{
  "tema": "Análise de Complexidade",
  "config": {
    "personagem": "Professor AEDS 1",
    "arquitetura": "avatarLive",
    "maxSlides": 30,
    "charsPorSegundo": 14.5,
    "duracaoAlvoClipe": 24,
    "glossarioPronuncia": {
      "AEDS 1": "AEDS um",
      "O(n)": "ó de ene",
      "Θ": "teta",
      "Ω": "ômega",
      "NP": "ene pê"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "Por que analisar algoritmos?",
      "layout": "gancho",
      "body": "Módulo 1 · Fundamentos",
      "visual": {
        "cenario": "Dois algoritmos corretos: qual escala melhor?",
        "objetivos": [
          "Analisar tempo e espaço",
          "Entender O, Ω e Θ",
          "Comparar taxas de crescimento"
        ]
      },
      "clips": [
        {
          "speech": "Imagine dois programas que encontram a mesma resposta. Um realiza poucas operações e outro realiza muitas. A análise de complexidade compara como esse trabalho cresce quando aumentamos a entrada, sem depender de um computador específico.",
          "durationSeconds": 16.3,
          "avatarLive": true,
          "audio": "audio/s01-c1.mp3",
          "words": "audio/s01-c1.words.json",
          "card": {
            "titulo": "Por que analisar algoritmos?",
            "itens": [
              "Correção",
              "Consumo de recursos",
              "Crescimento"
            ]
          },
          "beats": [
            {
              "t": 0.0,
              "pose": "point",
              "text": "Correção",
              "nota": "Imagine dois programas que encontram a mesma resposta.",
              "item": 0
            },
            {
              "t": 5.4,
              "pose": "think",
              "text": "Consumo de recursos",
              "nota": "Um realiza poucas operações e outro realiza muitas.",
              "item": 1
            },
            {
              "t": 10.9,
              "pose": "wave",
              "text": "Crescimento",
              "nota": "A análise de complexidade compara como esse trabalho cresce quando aumentamos a entrada, sem depender de um computador específico.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 16.3
    },
    {
      "id": "s02",
      "fase": "conceito",
      "title": "Tempo e espaço",
      "layout": "conceito",
      "body": "Módulo 1 · Fundamentos",
      "visual": {
        "pontos": [
          "Tempo: operações",
          "Espaço: memória",
          "Independência da máquina"
        ],
        "destaque": "Tempo mede trabalho; espaço mede memória."
      },
      "clips": [
        {
          "speech": "O tempo representa a quantidade de trabalho executado, como comparações e atribuições. O espaço representa a memória utilizada. Medir segundos pode ajudar em testes, mas depende da máquina e do compilador. Aqui queremos estudar o crescimento do custo.",
          "durationSeconds": 17.3,
          "avatarLive": true,
          "audio": "audio/s02-c1.mp3",
          "words": "audio/s02-c1.words.json",
          "card": {
            "titulo": "Tempo e espaço",
            "itens": [
              "Tempo: operações",
              "Espaço: memória",
              "Independência da máquina"
            ]
          },
          "beats": [
            {
              "t": 0.0,
              "pose": "point",
              "text": "Tempo: operações",
              "nota": "O tempo representa a quantidade de trabalho executado, como comparações e atribuições.",
              "item": 0
            },
            {
              "t": 5.8,
              "pose": "think",
              "text": "Espaço: memória",
              "nota": "O espaço representa a memória utilizada.",
              "item": 1
            },
            {
              "t": 11.5,
              "pose": "wave",
              "text": "Independência da máquina",
              "nota": "Medir segundos pode ajudar em testes, mas depende da máquina e do compilador.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 17.3
    },
    {
      "id": "s03",
      "fase": "conceito",
      "title": "Tamanho da entrada",
      "layout": "conceito",
      "body": "Módulo 1 · Fundamentos",
      "visual": {
        "pontos": [
          "Vetor: elementos",
          "Matriz: dimensão",
          "Grafo: V e E"
        ],
        "destaque": "Defina o significado de n antes de analisar."
      },
      "clips": [
        {
          "speech": "Em um vetor, ene representa normalmente a quantidade de elementos. Em uma string, pode representar o número de caracteres. Em uma matriz quadrada, pode ser sua dimensão. Em grafos, podemos usar dois parâmetros: vértices e arestas.",
          "durationSeconds": 15.9,
          "avatarLive": true,
          "audio": "audio/s03-c1.mp3",
          "words": "audio/s03-c1.words.json",
          "card": {
            "titulo": "Tamanho da entrada",
            "itens": [
              "Vetor: elementos",
              "Matriz: dimensão",
              "Grafo: V e E"
            ]
          },
          "beats": [
            {
              "t": 0.0,
              "pose": "point",
              "text": "Vetor: elementos",
              "nota": "Em um vetor, ene representa normalmente a quantidade de elementos.",
              "item": 0
            },
            {
              "t": 5.3,
              "pose": "think",
              "text": "Matriz: dimensão",
              "nota": "Em uma string, pode representar o número de caracteres.",
              "item": 1
            },
            {
              "t": 10.6,
              "pose": "wave",
              "text": "Grafo: V e E",
              "nota": "Em uma matriz quadrada, pode ser sua dimensão.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 15.9
    },
    {
      "id": "s04",
      "fase": "conceito",
      "title": "Busca sequencial",
      "layout": "codigo",
      "body": "Módulo 1 · Fundamentos",
      "visual": {
        "linguagem": "c",
        "trecho": "int busca(int v[], int n, int x) {\n    for (int i = 0; i < n; i++) {\n        if (v[i] == x) return i;\n    }\n    return -1;\n}"
      },
      "clips": [
        {
          "speech": "A busca percorre o vetor até encontrar o alvo. Se ele estiver na primeira posição, basta uma comparação. Se estiver na última ou ausente, são necessárias ene comparações. O algoritmo é correto, mas o trabalho varia conforme a entrada.",
          "durationSeconds": 16.1,
          "avatarLive": true,
          "audio": "audio/s04-c1.mp3",
          "words": "audio/s04-c1.words.json",
          "card": {
            "titulo": "Busca sequencial",
            "itens": [
              "Primeira posição: 1",
              "Última posição: n",
              "Ausente: n"
            ]
          },
          "beats": [
            {
              "t": 0.0,
              "pose": "point",
              "text": "Primeira posição: 1",
              "nota": "A busca percorre o vetor até encontrar o alvo.",
              "item": 0
            },
            {
              "t": 5.4,
              "pose": "think",
              "text": "Última posição: n",
              "nota": "Se ele estiver na primeira posição, basta uma comparação.",
              "item": 1
            },
            {
              "t": 10.7,
              "pose": "wave",
              "text": "Ausente: n",
              "nota": "Se estiver na última ou ausente, são necessárias ene comparações.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 16.1
    },
    {
      "id": "s05",
      "fase": "conceito",
      "title": "Melhor, médio e pior caso",
      "layout": "conceito",
      "body": "Módulo 1 · Fundamentos",
      "visual": {
        "pontos": [
          "Melhor: 1",
          "Médio: (n + 1)/2",
          "Pior: n"
        ],
        "destaque": "Os casos descrevem cenários de execução."
      },
      "clips": [
        {
          "speech": "O melhor caso realiza menos trabalho e o pior realiza mais, entre entradas do mesmo tamanho. O caso médio depende de uma distribuição. Na busca com alvo presente e posições igualmente prováveis, a média é ene mais um, dividido por dois.",
          "durationSeconds": 16.3,
          "avatarLive": true,
          "audio": "audio/s05-c1.mp3",
          "words": "audio/s05-c1.words.json",
          "card": {
            "titulo": "Melhor, médio e pior caso",
            "itens": [
              "Melhor: 1",
              "Médio: (n + 1)/2",
              "Pior: n"
            ]
          },
          "beats": [
            {
              "t": 0.0,
              "pose": "point",
              "text": "Melhor: 1",
              "nota": "O melhor caso realiza menos trabalho e o pior realiza mais, entre entradas do mesmo tamanho.",
              "item": 0
            },
            {
              "t": 5.4,
              "pose": "think",
              "text": "Médio: (n + 1)/2",
              "nota": "O caso médio depende de uma distribuição.",
              "item": 1
            },
            {
              "t": 10.9,
              "pose": "wave",
              "text": "Pior: n",
              "nota": "Na busca com alvo presente e posições igualmente prováveis, a média é ene mais um, dividido por dois.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 16.3
    },
    {
      "id": "s06",
      "fase": "pratica",
      "title": "Desafio de fundamentos",
      "layout": "quiz",
      "body": "Módulo 1 · Fundamentos",
      "visual": {
        "pergunta": "Um alvo presente está na terceira posição de um vetor de oito elementos. Quantas comparações a busca sequencial faz?",
        "opcoes": [
          {
            "texto": "Uma",
            "correta": false,
            "feedback": "Reveja o conceito e tente novamente."
          },
          {
            "texto": "Três",
            "correta": true,
            "feedback": "A busca começa na primeira posição e compara até encontrar o alvo. São três comparações, independentemente das posições restantes."
          },
          {
            "texto": "Oito",
            "correta": false,
            "feedback": "Reveja o conceito e tente novamente."
          }
        ],
        "dica": "Use os conceitos do módulo para comparar as alternativas.",
        "explicacao": "A busca começa na primeira posição e compara até encontrar o alvo. São três comparações, independentemente das posições restantes."
      },
      "motivoClipeExtra": "Pausa para resposta e comentário do professor.",
      "clips": [
        {
          "speech": "Agora é sua vez. Leia a questão, analise as alternativas e escolha a resposta. Vou pausar para você responder.",
          "durationSeconds": 7.6,
          "avatarLive": true,
          "audio": "audio/s06-c1.mp3",
          "words": "audio/s06-c1.words.json",
          "card": {
            "titulo": "Desafio de fundamentos",
            "itens": [
              "Leia a questão",
              "Escolha uma opção"
            ]
          },
          "beats": [
            {
              "t": 0.0,
              "pose": "point",
              "text": "Leia a questão",
              "nota": "Agora é sua vez.",
              "item": 0
            },
            {
              "t": 3.8,
              "pose": "think",
              "text": "Escolha uma opção",
              "nota": "Leia a questão, analise as alternativas e escolha a resposta.",
              "item": 1
            }
          ],
          "pausa": true
        },
        {
          "speech": "A busca começa na primeira posição e compara até encontrar o alvo. São três comparações, independentemente das posições restantes.",
          "durationSeconds": 9.0,
          "avatarLive": true,
          "audio": "audio/s06-c2.mp3",
          "words": "audio/s06-c2.words.json",
          "card": {
            "titulo": "Gabarito comentado",
            "itens": [
              "Três",
              "Revise o conceito"
            ]
          },
          "beats": [
            {
              "t": 0.0,
              "pose": "point",
              "text": "Três",
              "nota": "A busca começa na primeira posição e compara até encontrar o alvo.",
              "item": 0
            },
            {
              "t": 4.5,
              "pose": "think",
              "text": "Revise o conceito",
              "nota": "São três comparações, independentemente das posições restantes.",
              "item": 1
            }
          ]
        }
      ],
      "durationSeconds": 16.6
    },
    {
      "id": "s07",
      "fase": "conceito",
      "title": "Contando operações",
      "layout": "conceito",
      "body": "Módulo 2 · Tempo e espaço",
      "visual": {
        "pontos": [
          "Operação relevante",
          "Custo por iteração",
          "Total de iterações"
        ],
        "destaque": "Conte as execuções de uma operação relevante."
      },
      "clips": [
        {
          "speech": "Para analisar o tempo, escolhemos operações relevantes. Em um laço que percorre um vetor, podemos contar os acessos aos elementos. Se cada iteração custa uma quantidade constante de trabalho, o total cresce proporcionalmente ao número de elementos.",
          "durationSeconds": 17.1,
          "avatarLive": true,
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json",
          "card": {
            "titulo": "Contando operações",
            "itens": [
              "Operação relevante",
              "Custo por iteração",
              "Total de iterações"
            ]
          },
          "beats": [
            {
              "t": 0.0,
              "pose": "point",
              "text": "Operação relevante",
              "nota": "Para analisar o tempo, escolhemos operações relevantes.",
              "item": 0
            },
            {
              "t": 5.7,
              "pose": "think",
              "text": "Custo por iteração",
              "nota": "Em um laço que percorre um vetor, podemos contar os acessos aos elementos.",
              "item": 1
            },
            {
              "t": 11.4,
              "pose": "wave",
              "text": "Total de iterações",
              "nota": "Se cada iteração custa uma quantidade constante de trabalho, o total cresce proporcionalmente ao número de elementos.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 17.1
    },
    {
      "id": "s08",
      "fase": "conceito",
      "title": "Um laço simples",
      "layout": "codigo",
      "body": "Módulo 2 · Tempo e espaço",
      "visual": {
        "linguagem": "c",
        "trecho": "for (int i = 0; i < n; i++) {\n    processar(v[i]);\n}"
      },
      "clips": [
        {
          "speech": "Neste código, o índice começa em zero e avança até ene menos um. Para quatro elementos, o corpo executa quatro vezes. Para cem, executa cem vezes. Com trabalho constante por iteração, temos crescimento linear, teta de ene.",
          "durationSeconds": 15.3,
          "avatarLive": true,
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json",
          "card": {
            "titulo": "Um laço simples",
            "itens": [
              "i = 0 até n − 1",
              "n iterações",
              "Θ(n)"
            ]
          },
          "beats": [
            {
              "t": 0.0,
              "pose": "point",
              "text": "i = 0 até n − 1",
              "nota": "Neste código, o índice começa em zero e avança até ene menos um.",
              "item": 0
            },
            {
              "t": 5.1,
              "pose": "think",
              "text": "n iterações",
              "nota": "Para quatro elementos, o corpo executa quatro vezes.",
              "item": 1
            },
            {
              "t": 10.2,
              "pose": "wave",
              "text": "Θ(n)",
              "nota": "Para cem, executa cem vezes.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 15.3
    },
    {
      "id": "s09",
      "fase": "conceito",
      "title": "Laços consecutivos",
      "layout": "codigo",
      "body": "Módulo 2 · Tempo e espaço",
      "visual": {
        "linguagem": "c",
        "trecho": "for (int i = 0; i < n; i++) processar(i);\nfor (int j = 0; j < n; j++) processar(j);"
      },
      "clips": [
        {
          "speech": "Observe que o segundo laço começa somente após o primeiro terminar. Cada um realiza ene iterações. Portanto, somamos ene mais ene, obtendo dois ene. A constante dois não altera a ordem de crescimento, que continua linear.",
          "durationSeconds": 15.2,
          "avatarLive": true,
          "audio": "audio/s09-c1.mp3",
          "words": "audio/s09-c1.words.json",
          "card": {
            "titulo": "Laços consecutivos",
            "itens": [
              "Primeiro: n",
              "Segundo: n",
              "2n → Θ(n)"
            ]
          },
          "beats": [
            {
              "t": 0.0,
              "pose": "point",
              "text": "Primeiro: n",
              "nota": "Observe que o segundo laço começa somente após o primeiro terminar.",
              "item": 0
            },
            {
              "t": 5.1,
              "pose": "think",
              "text": "Segundo: n",
              "nota": "Cada um realiza ene iterações.",
              "item": 1
            },
            {
              "t": 10.1,
              "pose": "wave",
              "text": "2n → Θ(n)",
              "nota": "Portanto, somamos ene mais ene, obtendo dois ene.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 15.2
    },
    {
      "id": "s10",
      "fase": "conceito",
      "title": "Laços aninhados",
      "layout": "codigo",
      "body": "Módulo 2 · Tempo e espaço",
      "visual": {
        "linguagem": "c",
        "trecho": "for (int i = 0; i < n; i++) {\n    for (int j = 0; j < n; j++) {\n        processar(i, j);\n    }\n}"
      },
      "clips": [
        {
          "speech": "Agora o laço interno está dentro do externo. Para cada valor de i, j percorre todas as posições. Com quatro valores em cada laço, são dezesseis execuções do corpo. Em geral, ene vezes ene resulta em ene ao quadrado.",
          "durationSeconds": 14.8,
          "avatarLive": true,
          "audio": "audio/s10-c1.mp3",
          "words": "audio/s10-c1.words.json",
          "card": {
            "titulo": "Laços aninhados",
            "itens": [
              "Externo: n",
              "Interno: n",
              "n² → Θ(n²)"
            ]
          },
          "beats": [
            {
              "t": 0.0,
              "pose": "point",
              "text": "Externo: n",
              "nota": "Agora o laço interno está dentro do externo.",
              "item": 0
            },
            {
              "t": 4.9,
              "pose": "think",
              "text": "Interno: n",
              "nota": "Para cada valor de i, j percorre todas as posições.",
              "item": 1
            },
            {
              "t": 9.9,
              "pose": "wave",
              "text": "n² → Θ(n²)",
              "nota": "Com quatro valores em cada laço, são dezesseis execuções do corpo.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 14.8
    },
    {
      "id": "s11",
      "fase": "conceito",
      "title": "Dividindo a entrada",
      "layout": "codigo",
      "body": "Módulo 2 · Tempo e espaço",
      "visual": {
        "linguagem": "c",
        "trecho": "while (n > 1) {\n    n = n / 2;\n}"
      },
      "clips": [
        {
          "speech": "Começando com dezesseis, dividimos por dois e obtemos oito, quatro, dois e um. São quatro divisões. Quando a entrada dobra, precisamos de apenas mais uma divisão. O número de etapas cresce como o logaritmo de ene.",
          "durationSeconds": 14.7,
          "avatarLive": true,
          "audio": "audio/s11-c1.mp3",
          "words": "audio/s11-c1.words.json",
          "card": {
            "titulo": "Dividindo a entrada",
            "itens": [
              "16 → 8 → 4 → 2 → 1",
              "4 divisões",
              "Θ(log n)"
            ]
          },
          "beats": [
            {
              "t": 0.0,
              "pose": "point",
              "text": "16 → 8 → 4 → 2 → 1",
              "nota": "Começando com dezesseis, dividimos por dois e obtemos oito, quatro, dois e um.",
              "item": 0
            },
            {
              "t": 4.9,
              "pose": "think",
              "text": "4 divisões",
              "nota": "São quatro divisões.",
              "item": 1
            },
            {
              "t": 9.8,
              "pose": "wave",
              "text": "Θ(log n)",
              "nota": "Quando a entrada dobra, precisamos de apenas mais uma divisão.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 14.7
    },
    {
      "id": "s12",
      "fase": "conceito",
      "title": "Memória auxiliar",
      "layout": "conceito",
      "body": "Módulo 2 · Tempo e espaço",
      "visual": {
        "pontos": [
          "Entrada: vetor",
          "Soma: Θ(1) auxiliar",
          "Cópia: Θ(n) auxiliar"
        ],
        "destaque": "Separe a memória da entrada da memória adicional."
      },
      "clips": [
        {
          "speech": "Uma função que soma os elementos de um vetor precisa apenas de algumas variáveis adicionais. Seu espaço auxiliar é constante. Já uma função que cria uma cópia de todos os elementos utiliza espaço linear. A memória alocada deve ser liberada quando não for mais necessária.",
          "durationSeconds": 18.7,
          "avatarLive": true,
          "audio": "audio/s12-c1.mp3",
          "words": "audio/s12-c1.words.json",
          "card": {
            "titulo": "Memória auxiliar",
            "itens": [
              "Entrada: vetor",
              "Soma: Θ(1) auxiliar",
              "Cópia: Θ(n) auxiliar"
            ]
          },
          "beats": [
            {
              "t": 0.0,
              "pose": "point",
              "text": "Entrada: vetor",
              "nota": "Uma função que soma os elementos de um vetor precisa apenas de algumas variáveis adicionais.",
              "item": 0
            },
            {
              "t": 6.2,
              "pose": "think",
              "text": "Soma: Θ(1) auxiliar",
              "nota": "Seu espaço auxiliar é constante.",
              "item": 1
            },
            {
              "t": 12.5,
              "pose": "wave",
              "text": "Cópia: Θ(n) auxiliar",
              "nota": "Já uma função que cria uma cópia de todos os elementos utiliza espaço linear.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 18.7
    },
    {
      "id": "s13",
      "fase": "conceito",
      "title": "Compromisso entre recursos",
      "layout": "conceito",
      "body": "Módulo 2 · Tempo e espaço",
      "visual": {
        "pontos": [
          "Guardar resultados",
          "Evitar repetição",
          "Avaliar tempo e espaço"
        ],
        "destaque": "Mais memória pode evitar trabalho repetido."
      },
      "clips": [
        {
          "speech": "Podemos armazenar resultados já calculados em uma tabela para evitar refazer operações. Essa estratégia usa memória adicional, mas pode reduzir o tempo. Como vimos na recursividade, guardar resultados pode ser vantajoso. A escolha depende dos recursos disponíveis e do problema.",
          "durationSeconds": 19.2,
          "avatarLive": true,
          "audio": "audio/s13-c1.mp3",
          "words": "audio/s13-c1.words.json",
          "card": {
            "titulo": "Compromisso entre recursos",
            "itens": [
              "Guardar resultados",
              "Evitar repetição",
              "Avaliar tempo e espaço"
            ]
          },
          "beats": [
            {
              "t": 0.0,
              "pose": "point",
              "text": "Guardar resultados",
              "nota": "Podemos armazenar resultados já calculados em uma tabela para evitar refazer operações.",
              "item": 0
            },
            {
              "t": 6.4,
              "pose": "think",
              "text": "Evitar repetição",
              "nota": "Essa estratégia usa memória adicional, mas pode reduzir o tempo.",
              "item": 1
            },
            {
              "t": 12.8,
              "pose": "wave",
              "text": "Avaliar tempo e espaço",
              "nota": "Como vimos na recursividade, guardar resultados pode ser vantajoso.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 19.2
    },
    {
      "id": "s14",
      "fase": "pratica",
      "title": "Desafio de tempo e espaço",
      "layout": "quiz",
      "body": "Módulo 2 · Tempo e espaço",
      "visual": {
        "pergunta": "Dois laços consecutivos percorrem seis elementos cada. Quantas vezes seus corpos executam ao todo?",
        "opcoes": [
          {
            "texto": "36",
            "correta": false,
            "feedback": "Reveja o conceito e tente novamente."
          },
          {
            "texto": "6",
            "correta": false,
            "feedback": "Reveja o conceito e tente novamente."
          },
          {
            "texto": "12",
            "correta": true,
            "feedback": "Os laços são consecutivos, portanto somamos seis mais seis. São doze execuções. Se fossem aninhados, ambos completos, seriam trinta e seis."
          }
        ],
        "dica": "Use os conceitos do módulo para comparar as alternativas.",
        "explicacao": "Os laços são consecutivos, portanto somamos seis mais seis. São doze execuções. Se fossem aninhados, ambos completos, seriam trinta e seis."
      },
      "motivoClipeExtra": "Pausa para resposta e comentário do professor.",
      "clips": [
        {
          "speech": "Agora é sua vez. Leia a questão, analise as alternativas e escolha a resposta. Vou pausar para você responder.",
          "durationSeconds": 7.6,
          "avatarLive": true,
          "audio": "audio/s14-c1.mp3",
          "words": "audio/s14-c1.words.json",
          "card": {
            "titulo": "Desafio de tempo e espaço",
            "itens": [
              "Leia a questão",
              "Escolha uma opção"
            ]
          },
          "beats": [
            {
              "t": 0.0,
              "pose": "point",
              "text": "Leia a questão",
              "nota": "Agora é sua vez.",
              "item": 0
            },
            {
              "t": 3.8,
              "pose": "think",
              "text": "Escolha uma opção",
              "nota": "Leia a questão, analise as alternativas e escolha a resposta.",
              "item": 1
            }
          ],
          "pausa": true
        },
        {
          "speech": "Os laços são consecutivos, portanto somamos seis mais seis. São doze execuções. Se fossem aninhados, ambos completos, seriam trinta e seis.",
          "durationSeconds": 9.6,
          "avatarLive": true,
          "audio": "audio/s14-c2.mp3",
          "words": "audio/s14-c2.words.json",
          "card": {
            "titulo": "Gabarito comentado",
            "itens": [
              "12",
              "Revise o conceito"
            ]
          },
          "beats": [
            {
              "t": 0.0,
              "pose": "point",
              "text": "12",
              "nota": "Os laços são consecutivos, portanto somamos seis mais seis.",
              "item": 0
            },
            {
              "t": 4.8,
              "pose": "think",
              "text": "Revise o conceito",
              "nota": "São doze execuções.",
              "item": 1
            }
          ]
        }
      ],
      "durationSeconds": 17.2
    },
    {
      "id": "s15",
      "fase": "conceito",
      "title": "O termo dominante",
      "layout": "conceito",
      "body": "Módulo 3 · Análise assintótica",
      "visual": {
        "pontos": [
          "3n² + 5n + 10",
          "Domina: n²",
          "Θ(n²)"
        ],
        "destaque": "Para entradas grandes, observe o crescimento dominante."
      },
      "clips": [
        {
          "speech": "Considere três ene ao quadrado mais cinco ene mais dez. O termo quadrático cresce mais rapidamente que o linear e a constante. Os outros termos não desaparecem da execução, mas não alteram sua classe de crescimento. O limite justo é teta de ene ao quadrado.",
          "durationSeconds": 17.7,
          "avatarLive": true,
          "audio": "audio/s15-c1.mp3",
          "words": "audio/s15-c1.words.json",
          "card": {
            "titulo": "O termo dominante",
            "itens": [
              "3n² + 5n + 10",
              "Domina: n²",
              "Θ(n²)"
            ]
          },
          "beats": [
            {
              "t": 0.0,
              "pose": "point",
              "text": "3n² + 5n + 10",
              "nota": "Considere três ene ao quadrado mais cinco ene mais dez.",
              "item": 0
            },
            {
              "t": 5.9,
              "pose": "think",
              "text": "Domina: n²",
              "nota": "O termo quadrático cresce mais rapidamente que o linear e a constante.",
              "item": 1
            },
            {
              "t": 11.8,
              "pose": "wave",
              "text": "Θ(n²)",
              "nota": "Os outros termos não desaparecem da execução, mas não alteram sua classe de crescimento.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 17.7
    },
    {
      "id": "s16",
      "fase": "conceito",
      "title": "Big O: limite superior",
      "layout": "conceito",
      "body": "Módulo 3 · Análise assintótica",
      "visual": {
        "pontos": [
          "T(n) ≤ c · g(n)",
          "n ≥ n₀",
          "Limite superior"
        ],
        "destaque": "O limita superiormente a função de custo."
      },
      "clips": [
        {
          "speech": "Big O indica que, a partir de um tamanho suficientemente grande, o custo não ultrapassa uma constante vezes a função de referência. Três ene mais dois é O de ene. Isso não significa automaticamente pior caso: precisamos indicar qual cenário estamos analisando.",
          "durationSeconds": 17.9,
          "avatarLive": true,
          "audio": "audio/s16-c1.mp3",
          "words": "audio/s16-c1.words.json",
          "card": {
            "titulo": "Big O: limite superior",
            "itens": [
              "T(n) ≤ c · g(n)",
              "n ≥ n₀",
              "Limite superior"
            ]
          },
          "beats": [
            {
              "t": 0.0,
              "pose": "point",
              "text": "T(n) ≤ c · g(n)",
              "nota": "Big O indica que, a partir de um tamanho suficientemente grande, o custo não ultrapassa uma constante vezes a função de referência.",
              "item": 0
            },
            {
              "t": 6.0,
              "pose": "think",
              "text": "n ≥ n₀",
              "nota": "Três ene mais dois é O de ene.",
              "item": 1
            },
            {
              "t": 11.9,
              "pose": "wave",
              "text": "Limite superior",
              "nota": "Isso não significa automaticamente pior caso: precisamos indicar qual cenário estamos analisando.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 17.9
    },
    {
      "id": "s17",
      "fase": "conceito",
      "title": "Ômega: limite inferior",
      "layout": "conceito",
      "body": "Módulo 3 · Análise assintótica",
      "visual": {
        "pontos": [
          "c · g(n) ≤ T(n)",
          "n ≥ n₀",
          "Limite inferior"
        ],
        "destaque": "Ômega limita inferiormente a função de custo."
      },
      "clips": [
        {
          "speech": "Ômega indica que, a partir de certo tamanho, o custo é pelo menos uma constante positiva vezes a função de referência. Três ene mais dois é ômega de ene. A notação descreve um limite inferior, não necessariamente o melhor caso.",
          "durationSeconds": 15.7,
          "avatarLive": true,
          "audio": "audio/s17-c1.mp3",
          "words": "audio/s17-c1.words.json",
          "card": {
            "titulo": "Ômega: limite inferior",
            "itens": [
              "c · g(n) ≤ T(n)",
              "n ≥ n₀",
              "Limite inferior"
            ]
          },
          "beats": [
            {
              "t": 0.0,
              "pose": "point",
              "text": "c · g(n) ≤ T(n)",
              "nota": "Ômega indica que, a partir de certo tamanho, o custo é pelo menos uma constante positiva vezes a função de referência.",
              "item": 0
            },
            {
              "t": 5.2,
              "pose": "think",
              "text": "n ≥ n₀",
              "nota": "Três ene mais dois é ômega de ene.",
              "item": 1
            },
            {
              "t": 10.5,
              "pose": "wave",
              "text": "Limite inferior",
              "nota": "A notação descreve um limite inferior, não necessariamente o melhor caso.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 15.7
    },
    {
      "id": "s18",
      "fase": "conceito",
      "title": "Teta: limite justo",
      "layout": "conceito",
      "body": "Módulo 3 · Análise assintótica",
      "visual": {
        "pontos": [
          "c₁ · g(n) ≤ T(n)",
          "T(n) ≤ c₂ · g(n)",
          "Limite justo"
        ],
        "destaque": "Teta combina limites superior e inferior."
      },
      "clips": [
        {
          "speech": "Teta indica que a função está entre dois múltiplos positivos da mesma função de referência, para entradas suficientemente grandes. Três ene mais dois é teta de ene, porque cresce na mesma ordem que ene. Temos simultaneamente um limite superior e um inferior.",
          "durationSeconds": 17.8,
          "avatarLive": true,
          "audio": "audio/s18-c1.mp3",
          "words": "audio/s18-c1.words.json",
          "card": {
            "titulo": "Teta: limite justo",
            "itens": [
              "c₁ · g(n) ≤ T(n)",
              "T(n) ≤ c₂ · g(n)",
              "Limite justo"
            ]
          },
          "beats": [
            {
              "t": 0.0,
              "pose": "point",
              "text": "c₁ · g(n) ≤ T(n)",
              "nota": "Teta indica que a função está entre dois múltiplos positivos da mesma função de referência, para entradas suficientemente grandes.",
              "item": 0
            },
            {
              "t": 5.9,
              "pose": "think",
              "text": "T(n) ≤ c₂ · g(n)",
              "nota": "Três ene mais dois é teta de ene, porque cresce na mesma ordem que ene.",
              "item": 1
            },
            {
              "t": 11.9,
              "pose": "wave",
              "text": "Limite justo",
              "nota": "Temos simultaneamente um limite superior e um inferior.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 17.8
    },
    {
      "id": "s19",
      "fase": "conceito",
      "title": "Simplificando uma função",
      "layout": "conceito",
      "body": "Módulo 3 · Análise assintótica",
      "visual": {
        "pontos": [
          "4n² + 3n + 8",
          "Termo dominante: 4n²",
          "Θ(n²)"
        ],
        "destaque": "Identifique o termo de maior ordem."
      },
      "clips": [
        {
          "speech": "Vamos analisar quatro ene ao quadrado mais três ene mais oito. Primeiro identificamos os termos. Depois observamos que ene ao quadrado domina. Retiramos a constante multiplicativa na classificação e concluímos que o crescimento é teta de ene ao quadrado.",
          "durationSeconds": 17.5,
          "avatarLive": true,
          "audio": "audio/s19-c1.mp3",
          "words": "audio/s19-c1.words.json",
          "card": {
            "titulo": "Simplificando uma função",
            "itens": [
              "4n² + 3n + 8",
              "Termo dominante: 4n²",
              "Θ(n²)"
            ]
          },
          "beats": [
            {
              "t": 0.0,
              "pose": "point",
              "text": "4n² + 3n + 8",
              "nota": "Vamos analisar quatro ene ao quadrado mais três ene mais oito.",
              "item": 0
            },
            {
              "t": 5.8,
              "pose": "think",
              "text": "Termo dominante: 4n²",
              "nota": "Primeiro identificamos os termos.",
              "item": 1
            },
            {
              "t": 11.7,
              "pose": "wave",
              "text": "Θ(n²)",
              "nota": "Depois observamos que ene ao quadrado domina.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 17.5
    },
    {
      "id": "s20",
      "fase": "conceito",
      "title": "Notações não são casos",
      "layout": "conceito",
      "body": "Módulo 3 · Análise assintótica",
      "visual": {
        "pontos": [
          "Melhor: Θ(1)",
          "Pior: Θ(n)",
          "O não significa pior caso"
        ],
        "destaque": "Escolha o cenário antes de aplicar a notação."
      },
      "clips": [
        {
          "speech": "Na busca sequencial, o melhor caso tem custo teta de um e o pior caso tem custo teta de ene. Podemos aplicar Big O a ambos. Além disso, uma função linear também pertence a O de ene ao quadrado, embora esse limite seja menos preciso.",
          "durationSeconds": 16.0,
          "avatarLive": true,
          "audio": "audio/s20-c1.mp3",
          "words": "audio/s20-c1.words.json",
          "card": {
            "titulo": "Notações não são casos",
            "itens": [
              "Melhor: Θ(1)",
              "Pior: Θ(n)",
              "O não significa pior caso"
            ]
          },
          "beats": [
            {
              "t": 0.0,
              "pose": "point",
              "text": "Melhor: Θ(1)",
              "nota": "Na busca sequencial, o melhor caso tem custo teta de um e o pior caso tem custo teta de ene.",
              "item": 0
            },
            {
              "t": 5.3,
              "pose": "think",
              "text": "Pior: Θ(n)",
              "nota": "Podemos aplicar Big O a ambos.",
              "item": 1
            },
            {
              "t": 10.7,
              "pose": "wave",
              "text": "O não significa pior caso",
              "nota": "Além disso, uma função linear também pertence a O de ene ao quadrado, embora esse limite seja menos preciso.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 16.0
    },
    {
      "id": "s21",
      "fase": "pratica",
      "title": "Desafio assintótico",
      "layout": "quiz",
      "body": "Módulo 3 · Análise assintótica",
      "visual": {
        "pergunta": "Qual é o limite justo de T(n) = 8n³ + 2n² + 9?",
        "opcoes": [
          {
            "texto": "Θ(n³)",
            "correta": true,
            "feedback": "O termo cúbico domina para entradas suficientemente grandes. A constante oito não altera a ordem de crescimento. Logo, o limite justo é teta de ene ao cubo."
          },
          {
            "texto": "Θ(n²)",
            "correta": false,
            "feedback": "Reveja o conceito e tente novamente."
          },
          {
            "texto": "Θ(1)",
            "correta": false,
            "feedback": "Reveja o conceito e tente novamente."
          }
        ],
        "dica": "Use os conceitos do módulo para comparar as alternativas.",
        "explicacao": "O termo cúbico domina para entradas suficientemente grandes. A constante oito não altera a ordem de crescimento. Logo, o limite justo é teta de ene ao cubo."
      },
      "motivoClipeExtra": "Pausa para resposta e comentário do professor.",
      "clips": [
        {
          "speech": "Agora é sua vez. Leia a questão, analise as alternativas e escolha a resposta. Vou pausar para você responder.",
          "durationSeconds": 7.6,
          "avatarLive": true,
          "audio": "audio/s21-c1.mp3",
          "words": "audio/s21-c1.words.json",
          "card": {
            "titulo": "Desafio assintótico",
            "itens": [
              "Leia a questão",
              "Escolha uma opção"
            ]
          },
          "beats": [
            {
              "t": 0.0,
              "pose": "point",
              "text": "Leia a questão",
              "nota": "Agora é sua vez.",
              "item": 0
            },
            {
              "t": 3.8,
              "pose": "think",
              "text": "Escolha uma opção",
              "nota": "Leia a questão, analise as alternativas e escolha a resposta.",
              "item": 1
            }
          ],
          "pausa": true
        },
        {
          "speech": "O termo cúbico domina para entradas suficientemente grandes. A constante oito não altera a ordem de crescimento. Logo, o limite justo é teta de ene ao cubo.",
          "durationSeconds": 10.8,
          "avatarLive": true,
          "audio": "audio/s21-c2.mp3",
          "words": "audio/s21-c2.words.json",
          "card": {
            "titulo": "Gabarito comentado",
            "itens": [
              "Θ(n³)",
              "Revise o conceito"
            ]
          },
          "beats": [
            {
              "t": 0.0,
              "pose": "point",
              "text": "Θ(n³)",
              "nota": "O termo cúbico domina para entradas suficientemente grandes.",
              "item": 0
            },
            {
              "t": 5.4,
              "pose": "think",
              "text": "Revise o conceito",
              "nota": "A constante oito não altera a ordem de crescimento.",
              "item": 1
            }
          ]
        }
      ],
      "durationSeconds": 18.4
    },
    {
      "id": "s22",
      "fase": "conceito",
      "title": "Hierarquia de crescimento",
      "layout": "conceito",
      "body": "Módulo 4 · Hierarquia e classes",
      "visual": {
        "pontos": [
          "1, log n, n",
          "n log n, n², n³",
          "2ⁿ, n!"
        ],
        "destaque": "Compare taxas para entradas suficientemente grandes."
      },
      "clips": [
        {
          "speech": "As funções constante e logarítmica crescem lentamente. Depois vêm a linear, a linearítmica e as polinomiais de grau maior. Exponenciais e fatoriais crescem muito rapidamente. Para entradas pequenas, constantes podem mudar a comparação prática.",
          "durationSeconds": 16.8,
          "avatarLive": true,
          "audio": "audio/s22-c1.mp3",
          "words": "audio/s22-c1.words.json",
          "card": {
            "titulo": "Hierarquia de crescimento",
            "itens": [
              "1, log n, n",
              "n log n, n², n³",
              "2ⁿ, n!"
            ]
          },
          "beats": [
            {
              "t": 0.0,
              "pose": "point",
              "text": "1, log n, n",
              "nota": "As funções constante e logarítmica crescem lentamente.",
              "item": 0
            },
            {
              "t": 5.6,
              "pose": "think",
              "text": "n log n, n², n³",
              "nota": "Depois vêm a linear, a linearítmica e as polinomiais de grau maior.",
              "item": 1
            },
            {
              "t": 11.2,
              "pose": "wave",
              "text": "2ⁿ, n!",
              "nota": "Exponenciais e fatoriais crescem muito rapidamente.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 16.8
    },
    {
      "id": "s23",
      "fase": "conceito",
      "title": "Constante, logarítmica e linear",
      "layout": "conceito",
      "body": "Módulo 4 · Hierarquia e classes",
      "visual": {
        "pontos": [
          "Acesso: Θ(1)",
          "Divisão: Θ(log n)",
          "Percurso: Θ(n)"
        ],
        "destaque": "Três padrões frequentes de crescimento."
      },
      "clips": [
        {
          "speech": "Acessar diretamente uma posição do vetor tem custo constante. Dividir a entrada pela metade repetidamente tem custo logarítmico. Percorrer todos os elementos com trabalho constante por elemento tem custo linear. Esses padrões ajudam a reconhecer o crescimento de muitos algoritmos.",
          "durationSeconds": 19.4,
          "avatarLive": true,
          "audio": "audio/s23-c1.mp3",
          "words": "audio/s23-c1.words.json",
          "card": {
            "titulo": "Constante, logarítmica e linear",
            "itens": [
              "Acesso: Θ(1)",
              "Divisão: Θ(log n)",
              "Percurso: Θ(n)"
            ]
          },
          "beats": [
            {
              "t": 0.0,
              "pose": "point",
              "text": "Acesso: Θ(1)",
              "nota": "Acessar diretamente uma posição do vetor tem custo constante.",
              "item": 0
            },
            {
              "t": 6.5,
              "pose": "think",
              "text": "Divisão: Θ(log n)",
              "nota": "Dividir a entrada pela metade repetidamente tem custo logarítmico.",
              "item": 1
            },
            {
              "t": 12.9,
              "pose": "wave",
              "text": "Percurso: Θ(n)",
              "nota": "Percorrer todos os elementos com trabalho constante por elemento tem custo linear.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 19.4
    },
    {
      "id": "s24",
      "fase": "conceito",
      "title": "Ordenação e crescimento polinomial",
      "layout": "conceito",
      "body": "Módulo 4 · Hierarquia e classes",
      "visual": {
        "pontos": [
          "Merge Sort: Θ(n log n)",
          "Bubble Sort: Θ(n²) pior caso",
          "Três laços: Θ(n³)"
        ],
        "destaque": "Compare n log n, n² e n³."
      },
      "clips": [
        {
          "speech": "Merge Sort tem tempo teta de ene log ene nas implementações usuais. Bubble Sort tradicional tem pior caso quadrático. Três laços completos aninhados podem produzir custo cúbico. Para entradas grandes, a diferença entre essas taxas se torna significativa.",
          "durationSeconds": 17.5,
          "avatarLive": true,
          "audio": "audio/s24-c1.mp3",
          "words": "audio/s24-c1.words.json",
          "card": {
            "titulo": "Ordenação e crescimento polinomial",
            "itens": [
              "Merge Sort: Θ(n log n)",
              "Bubble Sort: Θ(n²) pior caso",
              "Três laços: Θ(n³)"
            ]
          },
          "beats": [
            {
              "t": 0.0,
              "pose": "point",
              "text": "Merge Sort: Θ(n log n)",
              "nota": "Merge Sort tem tempo teta de ene log ene nas implementações usuais.",
              "item": 0
            },
            {
              "t": 5.8,
              "pose": "think",
              "text": "Bubble Sort: Θ(n²) pior caso",
              "nota": "Bubble Sort tradicional tem pior caso quadrático.",
              "item": 1
            },
            {
              "t": 11.7,
              "pose": "wave",
              "text": "Três laços: Θ(n³)",
              "nota": "Três laços completos aninhados podem produzir custo cúbico.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 17.5
    },
    {
      "id": "s25",
      "fase": "conceito",
      "title": "Exponencial e fatorial",
      "layout": "conceito",
      "body": "Módulo 4 · Hierarquia e classes",
      "visual": {
        "pontos": [
          "Subconjuntos: 2ⁿ",
          "Permutações: n!",
          "Crescimento rápido"
        ],
        "destaque": "Enumerar possibilidades pode custar muito."
      },
      "clips": [
        {
          "speech": "Um conjunto de ene elementos possui dois elevado a ene subconjuntos. Já ene elementos distintos possuem ene fatorial permutações. Enumerar essas possibilidades pode exigir muito trabalho. Essas taxas crescem rapidamente e ajudam a explicar por que certas estratégias de força bruta se tornam impraticáveis.",
          "durationSeconds": 21.1,
          "avatarLive": true,
          "audio": "audio/s25-c1.mp3",
          "words": "audio/s25-c1.words.json",
          "card": {
            "titulo": "Exponencial e fatorial",
            "itens": [
              "Subconjuntos: 2ⁿ",
              "Permutações: n!",
              "Crescimento rápido"
            ]
          },
          "beats": [
            {
              "t": 0.0,
              "pose": "point",
              "text": "Subconjuntos: 2ⁿ",
              "nota": "Um conjunto de ene elementos possui dois elevado a ene subconjuntos.",
              "item": 0
            },
            {
              "t": 7.0,
              "pose": "think",
              "text": "Permutações: n!",
              "nota": "Já ene elementos distintos possuem ene fatorial permutações.",
              "item": 1
            },
            {
              "t": 14.1,
              "pose": "wave",
              "text": "Crescimento rápido",
              "nota": "Enumerar essas possibilidades pode exigir muito trabalho.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 21.1
    },
    {
      "id": "s26",
      "fase": "conceito",
      "title": "Classes P e NP",
      "layout": "conceito",
      "body": "Módulo 4 · Hierarquia e classes",
      "visual": {
        "pontos": [
          "P: resolver em tempo polinomial",
          "NP: verificar certificados em tempo polinomial",
          "Problemas de decisão"
        ],
        "destaque": "P e NP classificam problemas de decisão."
      },
      "clips": [
        {
          "speech": "P reúne problemas de decisão resolvíveis por algoritmos determinísticos em tempo polinomial. NP reúne problemas de decisão cujas respostas sim possuem certificados verificáveis em tempo polinomial. NP não significa tempo não polinomial. Estamos classificando problemas, não simplesmente trechos de código.",
          "durationSeconds": 21.0,
          "avatarLive": true,
          "audio": "audio/s26-c1.mp3",
          "words": "audio/s26-c1.words.json",
          "card": {
            "titulo": "Classes P e NP",
            "itens": [
              "P: resolver em tempo polinomial",
              "NP: verificar certificados em tempo polinomial",
              "Problemas de decisão"
            ]
          },
          "beats": [
            {
              "t": 0.0,
              "pose": "point",
              "text": "P: resolver em tempo polinomial",
              "nota": "P reúne problemas de decisão resolvíveis por algoritmos determinísticos em tempo polinomial.",
              "item": 0
            },
            {
              "t": 7.0,
              "pose": "think",
              "text": "NP: verificar certificados em tempo polinomial",
              "nota": "NP reúne problemas de decisão cujas respostas sim possuem certificados verificáveis em tempo polinomial.",
              "item": 1
            },
            {
              "t": 14.0,
              "pose": "wave",
              "text": "Problemas de decisão",
              "nota": "NP não significa tempo não polinomial.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 21.0
    },
    {
      "id": "s27",
      "fase": "conceito",
      "title": "A relação entre P e NP",
      "layout": "conceito",
      "body": "Módulo 4 · Hierarquia e classes",
      "visual": {
        "pontos": [
          "P ⊆ NP",
          "P = NP? Questão em aberto",
          "Problema ≠ algoritmo"
        ],
        "destaque": "P está contida em NP; a igualdade é desconhecida."
      },
      "clips": [
        {
          "speech": "Todo problema em P também pertence a NP. Ainda não sabemos se P é igual a NP. Um problema pode ter diferentes algoritmos, e a existência de um algoritmo lento não demonstra que não exista outro eficiente. Essa distinção é essencial para compreender a teoria da complexidade.",
          "durationSeconds": 18.9,
          "avatarLive": true,
          "audio": "audio/s27-c1.mp3",
          "words": "audio/s27-c1.words.json",
          "card": {
            "titulo": "A relação entre P e NP",
            "itens": [
              "P ⊆ NP",
              "P = NP? Questão em aberto",
              "Problema ≠ algoritmo"
            ]
          },
          "beats": [
            {
              "t": 0.0,
              "pose": "point",
              "text": "P ⊆ NP",
              "nota": "Todo problema em P também pertence a NP.",
              "item": 0
            },
            {
              "t": 6.3,
              "pose": "think",
              "text": "P = NP? Questão em aberto",
              "nota": "Ainda não sabemos se P é igual a NP.",
              "item": 1
            },
            {
              "t": 12.6,
              "pose": "wave",
              "text": "Problema ≠ algoritmo",
              "nota": "Um problema pode ter diferentes algoritmos, e a existência de um algoritmo lento não demonstra que não exista outro eficiente.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 18.9
    },
    {
      "id": "s28",
      "fase": "pratica",
      "title": "Desafio final de complexidade",
      "layout": "quiz",
      "body": "Módulo 4 · Hierarquia e classes",
      "visual": {
        "pergunta": "Um problema de decisão pertence a P. O que podemos concluir?",
        "opcoes": [
          {
            "texto": "Não pertence a NP",
            "correta": false,
            "feedback": "Reveja o conceito e tente novamente."
          },
          {
            "texto": "Também pertence a NP",
            "correta": true,
            "feedback": "Todo problema em P também pertence a NP. Isso não prova a igualdade entre as classes. A questão P igual a NP permanece em aberto. Parabéns por concluir a aula!"
          },
          {
            "texto": "Prova que P = NP",
            "correta": false,
            "feedback": "Reveja o conceito e tente novamente."
          }
        ],
        "dica": "Use os conceitos do módulo para comparar as alternativas.",
        "explicacao": "Todo problema em P também pertence a NP. Isso não prova a igualdade entre as classes. A questão P igual a NP permanece em aberto. Parabéns por concluir a aula!"
      },
      "motivoClipeExtra": "Pausa para resposta e comentário do professor.",
      "clips": [
        {
          "speech": "Agora é sua vez. Leia a questão, analise as alternativas e escolha a resposta. Vou pausar para você responder.",
          "durationSeconds": 7.6,
          "avatarLive": true,
          "audio": "audio/s28-c1.mp3",
          "words": "audio/s28-c1.words.json",
          "card": {
            "titulo": "Desafio final de complexidade",
            "itens": [
              "Leia a questão",
              "Escolha uma opção"
            ]
          },
          "beats": [
            {
              "t": 0.0,
              "pose": "point",
              "text": "Leia a questão",
              "nota": "Agora é sua vez.",
              "item": 0
            },
            {
              "t": 3.8,
              "pose": "think",
              "text": "Escolha uma opção",
              "nota": "Leia a questão, analise as alternativas e escolha a resposta.",
              "item": 1
            }
          ],
          "pausa": true
        },
        {
          "speech": "Todo problema em P também pertence a NP. Isso não prova a igualdade entre as classes. A questão P igual a NP permanece em aberto. Parabéns por concluir a aula!",
          "durationSeconds": 11.0,
          "avatarLive": true,
          "audio": "audio/s28-c2.mp3",
          "words": "audio/s28-c2.words.json",
          "card": {
            "titulo": "Gabarito comentado",
            "itens": [
              "Também pertence a NP",
              "Revise o conceito"
            ]
          },
          "beats": [
            {
              "t": 0.0,
              "pose": "point",
              "text": "Também pertence a NP",
              "nota": "Todo problema em P também pertence a NP.",
              "item": 0
            },
            {
              "t": 5.5,
              "pose": "think",
              "text": "Revise o conceito",
              "nota": "Isso não prova a igualdade entre as classes.",
              "item": 1
            }
          ]
        }
      ],
      "durationSeconds": 18.6
    }
  ]
}
```