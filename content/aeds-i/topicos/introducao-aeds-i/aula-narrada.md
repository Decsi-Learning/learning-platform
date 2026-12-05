```aula-narrada
{
  "tema": "Introdução aos Algoritmos e Estruturas de Dados I",
  "config": {
    "personagem": "Professor AEDS 1",
    "arquitetura": "avatarLive",
    "maxSlides": 30,
    "charsPorSegundo": 14.5,
    "duracaoAlvoClipe": 24,
    "glossarioPronuncia": {
      "AEDS I": "A E D S um",
      "scanf": "scan ef",
      "printf": "print ef"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "Bem-vindo a AEDS I",
      "layout": "gancho",
      "body": "Introdução a AEDS I",
      "visual": {
        "cenario": "Como transformar um problema em uma solução computacional?",
        "objetivos": [
          "Resolver problemas",
          "Organizar dados",
          "Avaliar soluções"
        ]
      },
      "clips": [
        {
          "speech": "Imagine um sistema que precisa organizar milhares de notas de estudantes. Para construir esse sistema, precisamos definir os passos da solução e escolher como guardar os dados. Nesta disciplina, vamos aprender a combinar essas duas ideias e avaliar a eficiência das soluções.",
          "durationSeconds": 19,
          "avatarLive": true,
          "audio": "audio/s01-c1.mp3",
          "words": "audio/s01-c1.words.json",
          "card": {
            "titulo": "Bem-vindo a AEDS I",
            "itens": [
              "Problema",
              "Organização",
              "Eficiência"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Problema",
              "nota": "Imagine um sistema que precisa organizar milhares de notas de estudantes.",
              "item": 0
            },
            {
              "t": 5,
              "pose": "point",
              "text": "Organização",
              "nota": "Para construir esse sistema, precisamos definir os passos da solução e escolher como guardar os dados.",
              "item": 1
            },
            {
              "t": 12.1,
              "pose": "think",
              "text": "Eficiência",
              "nota": "Nesta disciplina, vamos aprender a combinar essas duas ideias e avaliar a eficiência das soluções.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 19
    },
    {
      "id": "s02",
      "fase": "conceito",
      "title": "Objetivos da disciplina",
      "layout": "conceito",
      "body": "Introdução a AEDS I",
      "visual": {
        "pontos": [
          "Construir algoritmos",
          "Organizar informações",
          "Comparar soluções"
        ],
        "destaque": "Resolver problemas com clareza e eficiência"
      },
      "clips": [
        {
          "speech": "Nosso primeiro objetivo é aprender a transformar problemas em instruções claras. Depois, estudaremos maneiras de organizar informações para facilitar sua manipulação. Por fim, vamos comparar soluções considerando o tempo e a memória necessários.",
          "durationSeconds": 17,
          "avatarLive": true,
          "audio": "audio/s02-c1.mp3",
          "words": "audio/s02-c1.words.json",
          "card": {
            "titulo": "Objetivos da disciplina",
            "itens": [
              "Algoritmos",
              "Dados",
              "Custos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Algoritmos",
              "nota": "Nosso primeiro objetivo é aprender a transformar problemas em instruções claras.",
              "item": 0
            },
            {
              "t": 5.5,
              "pose": "point",
              "text": "Dados",
              "nota": "Depois, estudaremos maneiras de organizar informações para facilitar sua manipulação.",
              "item": 1
            },
            {
              "t": 11.4,
              "pose": "think",
              "text": "Custos",
              "nota": "Por fim, vamos comparar soluções considerando o tempo e a memória necessários.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s03",
      "fase": "conceito",
      "title": "O que é um algoritmo?",
      "layout": "definicao",
      "body": "Introdução a AEDS I",
      "visual": {
        "termo": "Algoritmo",
        "definicao": "Sequência finita de instruções para resolver um problema.",
        "exemplo": "Calcular a média de duas notas",
        "contraexemplo": "Repetir uma instrução sem condição de término"
      },
      "clips": [
        {
          "speech": "Um algoritmo descreve os passos necessários para resolver um problema. Uma receita é uma analogia útil: seguimos instruções em uma ordem definida para alcançar um resultado. Na computação, essas instruções devem ser claras e terminar para as entradas previstas.",
          "durationSeconds": 17,
          "avatarLive": true,
          "audio": "audio/s03-c1.mp3",
          "words": "audio/s03-c1.words.json",
          "card": {
            "titulo": "O que é um algoritmo?",
            "itens": [
              "Instruções",
              "Exemplo",
              "Término"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Instruções",
              "nota": "Um algoritmo descreve os passos necessários para resolver um problema.",
              "item": 0
            },
            {
              "t": 4.8,
              "pose": "point",
              "text": "Exemplo",
              "nota": "Uma receita é uma analogia útil: seguimos instruções em uma ordem definida para alcançar um resultado.",
              "item": 1
            },
            {
              "t": 11.9,
              "pose": "think",
              "text": "Término",
              "nota": "Na computação, essas instruções devem ser claras e terminar para as entradas previstas.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s04",
      "fase": "conceito",
      "title": "Entrada, processamento e saída",
      "layout": "processo",
      "body": "Introdução a AEDS I",
      "visual": {
        "etapas": [
          {
            "titulo": "Entrada",
            "detalhe": "Notas 8 e 6"
          },
          {
            "titulo": "Processamento",
            "detalhe": "(8 + 6) / 2"
          },
          {
            "titulo": "Saída",
            "detalhe": "Média 7"
          }
        ]
      },
      "clips": [
        {
          "speech": "Vamos calcular a média de duas notas. Primeiro recebemos os valores oito e seis. Em seguida, somamos os valores e dividimos o resultado por dois. A saída é sete. Esse exemplo mostra como um algoritmo transforma dados em resultados.",
          "durationSeconds": 18,
          "avatarLive": true,
          "audio": "audio/s04-c1.mp3",
          "words": "audio/s04-c1.words.json",
          "card": {
            "titulo": "Entrada, processamento e saída",
            "itens": [
              "Entrada",
              "Processamento",
              "Saída"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Entrada",
              "nota": "Vamos calcular a média de duas notas. Primeiro recebemos os valores oito e seis.",
              "item": 0
            },
            {
              "t": 5.5,
              "pose": "point",
              "text": "Processamento",
              "nota": "Em seguida, somamos os valores e dividimos o resultado por dois.",
              "item": 1
            },
            {
              "t": 9.9,
              "pose": "think",
              "text": "Saída",
              "nota": "A saída é sete. Esse exemplo mostra como um algoritmo transforma dados em resultados.",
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
      "title": "Como representar algoritmos",
      "layout": "conceito",
      "body": "Introdução a AEDS I",
      "visual": {
        "pontos": [
          "Linguagem natural",
          "Pseudocódigo e fluxogramas",
          "Linguagem de programação"
        ],
        "destaque": "A lógica independe da linguagem"
      },
      "clips": [
        {
          "speech": "Podemos descrever uma solução usando frases em linguagem natural. Também podemos usar pseudocódigo ou fluxogramas para organizar os passos antes de programar. Quando implementamos a solução em uma linguagem como C, o computador pode executar as instruções.",
          "durationSeconds": 17,
          "avatarLive": true,
          "audio": "audio/s05-c1.mp3",
          "words": "audio/s05-c1.words.json",
          "card": {
            "titulo": "Como representar algoritmos",
            "itens": [
              "Linguagem natural",
              "Pseudocódigo",
              "Código"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Linguagem natural",
              "nota": "Podemos descrever uma solução usando frases em linguagem natural.",
              "item": 0
            },
            {
              "t": 4.5,
              "pose": "point",
              "text": "Pseudocódigo",
              "nota": "Também podemos usar pseudocódigo ou fluxogramas para organizar os passos antes de programar.",
              "item": 1
            },
            {
              "t": 10.8,
              "pose": "think",
              "text": "Código",
              "nota": "Quando implementamos a solução em uma linguagem como C, o computador pode executar as instruções.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s06",
      "fase": "conceito",
      "title": "Calculando a média em C",
      "layout": "codigo",
      "body": "Introdução a AEDS I",
      "visual": {
        "linguagem": "c",
        "trecho": "#include <stdio.h>\nint main(void) {\n  float a, b;\n  if (scanf(\"%f %f\", &a, &b) != 2) return 1;\n  float media = (a + b) / 2;\n  printf(\"%.2f\\n\", media);\n  return 0;\n}"
      },
      "clips": [
        {
          "speech": "Neste programa, a função scanf recebe duas notas. Se a leitura falhar, encerramos o programa. Depois, calculamos a média somando as notas e dividindo por dois. Por último, a função printf apresenta o resultado com duas casas decimais.",
          "durationSeconds": 18,
          "avatarLive": true,
          "audio": "audio/s06-c1.mp3",
          "words": "audio/s06-c1.words.json",
          "card": {
            "titulo": "Calculando a média em C",
            "itens": [
              "Leitura",
              "Cálculo",
              "Resultado"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Leitura",
              "nota": "Neste programa, a função scanf recebe duas notas. Se a leitura falhar, encerramos o programa.",
              "item": 0,
              "linhas": [
                3,
                4
              ]
            },
            {
              "t": 6.4,
              "pose": "point",
              "text": "Cálculo",
              "nota": "Depois, calculamos a média somando as notas e dividindo por dois.",
              "item": 1,
              "linhas": [
                5,
                5
              ]
            },
            {
              "t": 10.9,
              "pose": "think",
              "text": "Resultado",
              "nota": "Por último, a função printf apresenta o resultado com duas casas decimais.",
              "item": 2,
              "linhas": [
                6,
                6
              ]
            }
          ]
        }
      ],
      "durationSeconds": 18
    },
    {
      "id": "s07",
      "fase": "conceito",
      "title": "Estruturas de controle",
      "layout": "comparativo",
      "body": "Introdução a AEDS I",
      "visual": {
        "colunas": [
          "Estrutura",
          "Função",
          "Exemplo"
        ],
        "linhas": [
          [
            "Sequência",
            "Executar em ordem",
            "a = 5;"
          ],
          [
            "Seleção",
            "Tomar decisão",
            "if"
          ],
          [
            "Repetição",
            "Repetir instruções",
            "for"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Na sequência, executamos instruções uma após a outra. Na seleção, escolhemos um caminho de acordo com uma condição, como verificar se uma nota é suficiente para aprovação. Na repetição, executamos instruções várias vezes, por exemplo, para percorrer um vetor.",
          "durationSeconds": 18,
          "avatarLive": true,
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json",
          "card": {
            "titulo": "Estruturas de controle",
            "itens": [
              "Sequência",
              "Seleção",
              "Repetição"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Sequência",
              "nota": "Na sequência, executamos instruções uma após a outra.",
              "item": 0
            },
            {
              "t": 3.7,
              "pose": "point",
              "text": "Seleção",
              "nota": "Na seleção, escolhemos um caminho de acordo com uma condição, como verificar se uma nota é suficiente para aprovação.",
              "item": 1
            },
            {
              "t": 11.7,
              "pose": "think",
              "text": "Repetição",
              "nota": "Na repetição, executamos instruções várias vezes, por exemplo, para percorrer um vetor.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 18
    },
    {
      "id": "s08",
      "fase": "conceito",
      "title": "Organizando os dados",
      "layout": "codigo",
      "body": "Introdução a AEDS I",
      "visual": {
        "linguagem": "c",
        "trecho": "float notas[5] = {8, 7.5, 9, 6, 8.5};\nprintf(\"%.1f\", notas[0]);"
      },
      "clips": [
        {
          "speech": "Uma estrutura de dados organiza informações para facilitar operações como acesso, busca e inserção. Neste vetor, guardamos cinco notas em uma única estrutura. Em C, o primeiro índice é zero. Portanto, acessar a posição zero devolve a nota oito.",
          "durationSeconds": 18,
          "avatarLive": true,
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json",
          "card": {
            "titulo": "Organizando os dados",
            "itens": [
              "Organização",
              "Vetor",
              "Índice zero"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Organização",
              "nota": "Uma estrutura de dados organiza informações para facilitar operações como acesso, busca e inserção.",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 6.8,
              "pose": "point",
              "text": "Vetor",
              "nota": "Neste vetor, guardamos cinco notas em uma única estrutura.",
              "item": 1,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 10.8,
              "pose": "think",
              "text": "Índice zero",
              "nota": "Em C, o primeiro índice é zero. Portanto, acessar a posição zero devolve a nota oito.",
              "item": 2,
              "linhas": [
                2,
                2
              ]
            }
          ]
        }
      ],
      "durationSeconds": 18
    },
    {
      "id": "s09",
      "fase": "conceito",
      "title": "Principais estruturas de dados",
      "layout": "comparativo",
      "body": "Introdução a AEDS I",
      "visual": {
        "colunas": [
          "Estrutura",
          "Aplicação"
        ],
        "linhas": [
          [
            "Vetor",
            "Notas por índice"
          ],
          [
            "Lista",
            "Cadastro de tarefas"
          ],
          [
            "Pilha",
            "Desfazer ações"
          ],
          [
            "Fila",
            "Atendimento"
          ],
          [
            "Árvore",
            "Hierarquia de arquivos"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Vetores permitem acesso por índice, enquanto listas organizam coleções sequenciais. Uma pilha remove primeiro o último elemento inserido. Uma fila remove primeiro o elemento mais antigo. Árvores representam relações hierárquicas, como diretórios de arquivos. Cada problema pede uma organização adequada.",
          "durationSeconds": 22,
          "avatarLive": true,
          "audio": "audio/s09-c1.mp3",
          "words": "audio/s09-c1.words.json",
          "card": {
            "titulo": "Principais estruturas de dados",
            "itens": [
              "Vetor e lista",
              "Pilha e fila",
              "Árvore"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Vetor e lista",
              "nota": "Vetores permitem acesso por índice, enquanto listas organizam coleções sequenciais.",
              "item": 0
            },
            {
              "t": 5.7,
              "pose": "point",
              "text": "Pilha e fila",
              "nota": "Uma pilha remove primeiro o último elemento inserido. Uma fila remove primeiro o elemento mais antigo.",
              "item": 1
            },
            {
              "t": 12.8,
              "pose": "think",
              "text": "Árvore",
              "nota": "Árvores representam relações hierárquicas, como diretórios de arquivos. Cada problema pede uma organização adequada.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 22
    },
    {
      "id": "s10",
      "fase": "conceito",
      "title": "Encontrando o maior valor",
      "layout": "codigo",
      "body": "Introdução a AEDS I",
      "visual": {
        "linguagem": "c",
        "trecho": "int v[] = {4, 9, 2, 7, 5};\nint maior = v[0];\nfor (int i = 1; i < 5; i++) {\n  if (v[i] > maior)\n    maior = v[i];\n}\nprintf(\"%d\", maior);"
      },
      "clips": [
        {
          "speech": "O vetor guarda os números e o algoritmo determina como encontrar o maior deles. Começamos supondo que o primeiro elemento é o maior. Percorremos os demais e atualizamos essa variável quando encontramos um valor superior. Ao terminar, o maior valor é nove. Observe como a estrutura e o algoritmo trabalham juntos.",
          "durationSeconds": 21,
          "avatarLive": true,
          "audio": "audio/s10-c1.mp3",
          "words": "audio/s10-c1.words.json",
          "card": {
            "titulo": "Encontrando o maior valor",
            "itens": [
              "Dados",
              "Comparação",
              "Maior: 9"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Dados",
              "nota": "O vetor guarda os números e o algoritmo determina como encontrar o maior deles.",
              "item": 0,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 5.4,
              "pose": "point",
              "text": "Comparação",
              "nota": "Começamos supondo que o primeiro elemento é o maior. Percorremos os demais e atualizamos essa variável quando encontramos um valor superior.",
              "item": 1,
              "linhas": [
                3,
                5
              ]
            },
            {
              "t": 15.1,
              "pose": "think",
              "text": "Maior: 9",
              "nota": "Ao terminar, o maior valor é nove. Observe como a estrutura e o algoritmo trabalham juntos.",
              "item": 2,
              "linhas": [
                7,
                7
              ]
            }
          ]
        }
      ],
      "durationSeconds": 21
    },
    {
      "id": "s11",
      "fase": "conceito",
      "title": "Por que estudar eficiência?",
      "layout": "comparativo",
      "body": "Introdução a AEDS I",
      "visual": {
        "colunas": [
          "Busca",
          "Pior caso",
          "Condição"
        ],
        "linhas": [
          [
            "Sequencial",
            "O(n)",
            "Sem ordenação exigida"
          ],
          [
            "Binária",
            "O(log n)",
            "Vetor ordenado"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Dois algoritmos corretos podem ter custos diferentes. A busca sequencial verifica os elementos um a um. A busca binária descarta aproximadamente metade do espaço de busca a cada etapa, mas exige um vetor ordenado. Vamos estudar essas diferenças na análise de complexidade, antes de aprofundar os tipos abstratos de dados e outras estruturas.",
          "durationSeconds": 23,
          "avatarLive": true,
          "audio": "audio/s11-c1.mp3",
          "words": "audio/s11-c1.words.json",
          "card": {
            "titulo": "Por que estudar eficiência?",
            "itens": [
              "Busca sequencial",
              "Busca binária",
              "Complexidade"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Busca sequencial",
              "nota": "Dois algoritmos corretos podem ter custos diferentes. A busca sequencial verifica os elementos um a um.",
              "item": 0
            },
            {
              "t": 7.1,
              "pose": "point",
              "text": "Busca binária",
              "nota": "A busca binária descarta aproximadamente metade do espaço de busca a cada etapa, mas exige um vetor ordenado.",
              "item": 1
            },
            {
              "t": 14.6,
              "pose": "think",
              "text": "Complexidade",
              "nota": "Vamos estudar essas diferenças na análise de complexidade, antes de aprofundar os tipos abstratos de dados e outras estruturas.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 23
    },
    {
      "id": "s12",
      "fase": "revisao",
      "title": "Hora de revisar",
      "layout": "quiz",
      "body": "Introdução a AEDS I",
      "visual": {
        "pergunta": "Por que comparar algoritmos que resolvem o mesmo problema?",
        "opcoes": [
          {
            "texto": "Todos têm o mesmo custo.",
            "correta": false,
            "feedback": "Os custos podem ser diferentes."
          },
          {
            "texto": "Podem consumir tempos e memórias diferentes.",
            "correta": true,
            "feedback": "Correto! A eficiência depende da solução."
          },
          {
            "texto": "O maior código é sempre melhor.",
            "correta": false,
            "feedback": "Quantidade de linhas não garante eficiência."
          }
        ],
        "dica": "Pense no custo computacional.",
        "explicacao": "Soluções corretas podem apresentar custos distintos de tempo e memória."
      },
      "clips": [
        {
          "speech": "Chegamos ao final da introdução. Aprendemos que algoritmos descrevem soluções e estruturas de dados organizam informações. Agora pense na pergunta apresentada. Por que devemos comparar dois algoritmos que resolvem corretamente o mesmo problema? Escolha uma alternativa antes de continuar.",
          "durationSeconds": 21,
          "avatarLive": true,
          "audio": "audio/s12-c1.mp3",
          "words": "audio/s12-c1.words.json",
          "card": {
            "titulo": "Hora de revisar",
            "itens": [
              "Revisão",
              "Pergunta",
              "Sua resposta"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Revisão",
              "nota": "Chegamos ao final da introdução. Aprendemos que algoritmos descrevem soluções e estruturas de dados organizam informações.",
              "item": 0
            },
            {
              "t": 8.4,
              "pose": "point",
              "text": "Pergunta",
              "nota": "Agora pense na pergunta apresentada. Por que devemos comparar dois algoritmos que resolvem corretamente o mesmo problema?",
              "item": 1
            },
            {
              "t": 16.8,
              "pose": "think",
              "text": "Sua resposta",
              "nota": "Escolha uma alternativa antes de continuar.",
              "item": 2
            }
          ],
          "pausa": true
        },
        {
          "speech": "A resposta correta é que os algoritmos podem consumir tempos e memórias diferentes. Escolher uma boa solução exige considerar tanto a correção quanto a eficiência. Na próxima aula, vamos estudar recursividade.",
          "durationSeconds": 15,
          "avatarLive": true,
          "audio": "audio/s12-c2.mp3",
          "words": "audio/s12-c2.words.json",
          "card": {
            "titulo": "Hora de revisar",
            "itens": [
              "Resposta correta",
              "Próximos estudos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Resposta correta",
              "nota": "A resposta correta é que os algoritmos podem consumir tempos e memórias diferentes.",
              "item": 0
            },
            {
              "t": 5.7,
              "pose": "point",
              "text": "Próximos estudos",
              "nota": "Escolher uma boa solução exige considerar tanto a correção quanto a eficiência. Na próxima aula, vamos estudar recursividade.",
              "item": 1
            }
          ]
        }
      ],
      "motivoClipeExtra": "Explicar a resposta após a interação.",
      "durationSeconds": 36
    }
  ]
}
```