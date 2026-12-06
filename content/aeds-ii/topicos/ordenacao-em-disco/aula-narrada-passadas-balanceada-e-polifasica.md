```aula-narrada
{
  "tema": "Passadas, balanceada e polifásica",
  "config": {
    "personagem": "Professor Rafael Alexandre",
    "arquitetura": "avatarLive",
    "maxSlides": 26,
    "charsPorSegundo": 14.5,
    "duracaoAlvoClipe": 24,
    "glossarioPronuncia": {
      "AEDS 2": "AEDS dois",
      "RAM": "rém",
      "run": "ran",
      "buffer": "bafer",
      "first-fit": "férst fit",
      "best-fit": "bést fit",
      "worst-fit": "uórst fit",
      "qsort": "kiu sort",
      "NULL": "nul"
    },
    "audioSubdir": "passadas-balanceada-e-polifasica"
  },
  "slides": [
    {
      "id": "s01",
      "fase": "conceito",
      "title": "Seleção por substituição",
      "layout": "processo",
      "body": "Módulo 3 · Passadas, balanceada e polifásica",
      "visual": {
        "etapas": [
          {
            "titulo": "Carregar n registros",
            "detalhe": "Todos na memória"
          },
          {
            "titulo": "Gravar o menor",
            "detalhe": "Vai para a run atual"
          },
          {
            "titulo": "Ler o próximo registro",
            "detalhe": "Entra no lugar do que saiu"
          },
          {
            "titulo": "Menor que o último? Congela",
            "detalhe": "Espera a próxima run"
          }
        ]
      },
      "clips": [
        {
          "speech": "Dá para criar ran maiores que a memória, com a seleção por substituição. Carregamos ene registros, tiramos o menor e gravamos na ran atual. Lemos o próximo e colocamos no lugar. Se ele for menor que o último gravado, fica congelado, esperando a próxima ran. Com dados aleatórios, as ran saem com cerca de duas vezes ene registros.",
          "durationSeconds": 24,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 3 · Runs maiores",
            "itens": [
              "Runs maiores",
              "Tira o menor",
              "Congela",
              "Cerca de 2n"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Seleção por substituição",
              "nota": "Runs maiores que a memória",
              "item": 0
            },
            {
              "t": 4.9,
              "pose": "point",
              "text": "Tira o menor e grava",
              "nota": "Na run atual",
              "item": 1
            },
            {
              "t": 12.8,
              "pose": "think",
              "text": "Menor que o último? Congela",
              "nota": "Espera a próxima run",
              "item": 2
            },
            {
              "t": 18.4,
              "pose": "point",
              "text": "Runs com cerca de 2n registros",
              "nota": "Dados em ordem aleatória",
              "item": 3
            }
          ],
          "audio": "audio/passadas-balanceada-e-polifasica/s01-c1.mp3",
          "words": "audio/passadas-balanceada-e-polifasica/s01-c1.words.json"
        }
      ],
      "durationSeconds": 24
    },
    {
      "id": "s02",
      "fase": "conceito",
      "title": "Quantas passadas?",
      "layout": "tabela",
      "body": "Módulo 3 · Com k = 100 runs: passadas = ⌈log base p de k⌉",
      "visual": {
        "colunas": [
          "Vias p",
          "Passadas",
          "Motivo"
        ],
        "linhas": [
          [
            "2",
            "7",
            "2 elevado a 7 = 128 ≥ 100"
          ],
          [
            "10",
            "2",
            "10 ao quadrado = 100"
          ],
          [
            "100",
            "1",
            "p = k: uma passada só"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Se a memória não comporta cá mais um bafers bons, juntamos só pê arquivos por vez. O número de passadas é o teto do logaritmo de cá na base pê. Com cem ran: duas vias, sete passadas; dez vias, duas; cem vias, uma. Mais vias, menos passadas, mas bafers menores e mais saltos no disco.",
          "durationSeconds": 24,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 3 · Passadas",
            "itens": [
              "Juntar p arquivos",
              "Fórmula",
              "Exemplo",
              "O preço"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Quantas passadas?",
              "nota": "Juntar p arquivos por vez",
              "item": 0,
              "linhas": [
                1,
                3
              ]
            },
            {
              "t": 5.8,
              "pose": "point",
              "text": "Passadas: log de k na base p",
              "nota": "Teto do logaritmo",
              "item": 1
            },
            {
              "t": 10.2,
              "pose": "point",
              "text": "Com 100 runs: 7, 2 e 1",
              "nota": "p = 2, p = 10 e p = 100",
              "item": 2,
              "linhas": [
                1,
                3
              ]
            },
            {
              "t": 17.8,
              "pose": "think",
              "text": "Mais vias: buffers menores",
              "nota": "E mais seeks no disco",
              "item": 3
            }
          ],
          "audio": "audio/passadas-balanceada-e-polifasica/s02-c1.mp3",
          "words": "audio/passadas-balanceada-e-polifasica/s02-c1.words.json"
        }
      ],
      "durationSeconds": 24
    },
    {
      "id": "s03",
      "fase": "conceito",
      "title": "Mais vias sempre compensa?",
      "layout": "mito-realidade",
      "body": "Módulo 3 · Exercício 2: mito ou realidade",
      "visual": {
        "afirmacao": "Juntar mais arquivos por vez sempre reduz o custo, sem nenhuma desvantagem.",
        "mito": true,
        "dica": "Pense no tamanho de cada buffer: b = n / (p + 1).",
        "explicacao": "Mais vias reduzem as passadas, mas os buffers ficam menores e o disco salta mais. Há um ponto de equilíbrio."
      },
      "clips": [
        {
          "speech": "Exercício dois. Juntar mais arquivos por vez sempre reduz o custo, sem desvantagem nenhuma. Mito ou realidade? Pense no tamanho de cada bafer.",
          "durationSeconds": 12,
          "avatarLive": true,
          "card": {
            "titulo": "Exercício 2",
            "itens": [
              "Desafio",
              "Pense no buffer"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Exercício 2: mito ou realidade?",
              "nota": "Escolha uma opção no slide",
              "item": 0
            },
            {
              "t": 9.5,
              "pose": "think",
              "text": "Pense no tamanho do buffer",
              "nota": "b = n / (p + 1)",
              "item": 1
            }
          ],
          "pausa": true,
          "audio": "audio/passadas-balanceada-e-polifasica/s03-c1.mp3",
          "words": "audio/passadas-balanceada-e-polifasica/s03-c1.words.json"
        },
        {
          "speech": "É um mito. Com mais vias, as passadas diminuem. Mas cada bafer fica menor, e o disco salta mais entre os arquivos. Por isso existe um ponto de equilíbrio.",
          "durationSeconds": 13,
          "avatarLive": true,
          "card": {
            "titulo": "Correção comentada",
            "itens": [
              "É um mito",
              "O preço",
              "Equilíbrio"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "É um mito",
              "nota": "Há um preço a pagar",
              "item": 0
            },
            {
              "t": 4.8,
              "pose": "point",
              "text": "Buffers menores, mais seeks",
              "nota": "O disco salta entre arquivos",
              "item": 1
            },
            {
              "t": 9.7,
              "pose": "think",
              "text": "Existe um ponto de equilíbrio",
              "nota": "Nem poucas, nem muitas vias",
              "item": 2
            }
          ],
          "audio": "audio/passadas-balanceada-e-polifasica/s03-c2.mp3",
          "words": "audio/passadas-balanceada-e-polifasica/s03-c2.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: o Clipe 1 pausa no desafio e o Clipe 2 comenta a resposta.",
      "durationSeconds": 25
    },
    {
      "id": "s04",
      "fase": "conceito",
      "title": "Balanceada ou polifásica?",
      "layout": "comparativo",
      "body": "Módulo 3 · Intercalação balanceada e polifásica",
      "visual": {
        "colunas": [
          "Aspecto",
          "Balanceada",
          "Polifásica"
        ],
        "linhas": [
          [
            "Arquivos usados",
            "2p",
            "p + 1"
          ],
          [
            "A cada passada",
            "Copia todos os dados",
            "Arquivo vazio vira a saída"
          ],
          [
            "Distribuição",
            "Qualquer",
            "Runs em Fibonacci"
          ],
          [
            "34 runs, 3 a 4 arquivos",
            "6 passadas: 204",
            "7 fases: 180"
          ]
        ]
      },
      "clips": [
        {
          "speech": "A balanceada usa dois pê arquivos e copia todos os dados a cada passada. A polifásica usa pê mais um arquivos. Quando um arquivo de entrada esvazia, ele vira a saída da fase seguinte. Assim, os dados não são copiados por inteiro. Com trinta e quatro ran, a balanceada grava duzentas e quatro unidades, e a polifásica, cento e oitenta.",
          "durationSeconds": 24,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 3 · Comparação",
            "itens": [
              "Duas formas",
              "p + 1 arquivos",
              "Vazio vira saída",
              "204 contra 180"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Balanceada ou polifásica?",
              "nota": "Quanto cada uma copia",
              "item": 0,
              "linhas": [
                1,
                4
              ]
            },
            {
              "t": 5.1,
              "pose": "point",
              "text": "Polifásica usa p + 1 arquivos",
              "nota": "A balanceada usa 2p",
              "item": 1,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 8.3,
              "pose": "point",
              "text": "O que esvazia vira a saída",
              "nota": "Nada é copiado por inteiro",
              "item": 2,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 16.9,
              "pose": "think",
              "text": "34 runs: 204 contra 180",
              "nota": "Unidades de dados gravadas",
              "item": 3,
              "linhas": [
                4,
                4
              ]
            }
          ],
          "audio": "audio/passadas-balanceada-e-polifasica/s04-c1.mp3",
          "words": "audio/passadas-balanceada-e-polifasica/s04-c1.words.json"
        }
      ],
      "durationSeconds": 24
    },
    {
      "id": "s05",
      "fase": "exemplo",
      "title": "Polifásica com 8 runs",
      "layout": "exemplo-resolvido",
      "body": "Módulo 3 · Arquivos A, B e C; runs em 5 e 3",
      "visual": {
        "problema": "Oito runs de tamanho 1: 5 em A e 3 em B, com C vazio. Como a polifásica as junta?",
        "passos": [
          {
            "titulo": "Fase 1: A e B → C",
            "detalhe": "3 runs de tamanho 2. B esvazia e vira a saída"
          },
          {
            "titulo": "Fase 2: A e C → B",
            "detalhe": "2 runs de tamanho 3. A esvazia; C guarda 1 run de 2"
          },
          {
            "titulo": "Fase 3: B e C → A",
            "detalhe": "1 run de tamanho 5. B guarda 1 run de 3"
          },
          {
            "titulo": "Fase 4: A e B → C",
            "detalhe": "1 run de tamanho 8: arquivo ordenado"
          }
        ],
        "resultado": "4 fases. Os tamanhos 1, 2, 3, 5 e 8 são os números de Fibonacci."
      },
      "clips": [
        {
          "speech": "Veja a polifásica com oito ran, distribuídas em cinco e três, dois números de Fibonacci. Fase um: juntamos A e B na saída C, saem três ran de tamanho dois, e B esvazia. Fase dois: B vira a saída, e saem duas ran de tamanho três. Fase três: uma ran de tamanho cinco. Fase quatro: a ran final, de tamanho oito.",
          "durationSeconds": 26,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 3 · Polifásica",
            "itens": [
              "8 runs: 5 e 3",
              "Fase 1",
              "Fase 2",
              "Fases 3 e 4"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Oito runs em 5 e 3",
              "nota": "Dois números de Fibonacci",
              "item": 0
            },
            {
              "t": 6.2,
              "pose": "point",
              "text": "Fase 1: três runs de tamanho 2",
              "nota": "B esvazia e vira a saída",
              "item": 1
            },
            {
              "t": 13,
              "pose": "point",
              "text": "Fase 2: duas runs de tamanho 3",
              "nota": "A esvazia",
              "item": 2
            },
            {
              "t": 18.2,
              "pose": "think",
              "text": "Fases 3 e 4: runs de 5 e de 8",
              "nota": "Um arquivo ordenado",
              "item": 3
            }
          ],
          "audio": "audio/passadas-balanceada-e-polifasica/s05-c1.mp3",
          "words": "audio/passadas-balanceada-e-polifasica/s05-c1.words.json"
        }
      ],
      "durationSeconds": 26
    },
    {
      "id": "s06",
      "fase": "exemplo",
      "title": "Polifásica em C",
      "layout": "codigo",
      "body": "Módulo 3 · fundeUma e o laço das fases",
      "visual": {
        "linguagem": "c",
        "trecho": "void fundeUma(int a, int b, int saida) {\n    int tamanho = run[a][qtd[a] - 1] + run[b][qtd[b] - 1];\n    qtd[a]--;\n    qtd[b]--;\n    run[saida][qtd[saida]++] = tamanho;\n}\n/* no main: enquanto restar mais de uma run no total */\nwhile (qtd[0] + qtd[1] + qtd[2] > 1) {\n    int a = (saida + 1) % 3, b = (saida + 2) % 3;\n    int vezes = qtd[a] < qtd[b] ? qtd[a] : qtd[b];\n    for (int i = 0; i < vezes; i++) fundeUma(a, b, saida);\n    saida = qtd[a] == 0 ? a : b;\n}"
      },
      "clips": [
        {
          "speech": "A função funde uma pega a última ran de a e a última de bê. Soma os tamanhos e grava uma ran maior na saída. O laço repete enquanto houver mais de uma ran no total. Em cada fase, calcula as entradas a e bê, e faz tantas fusões quanto a menor quantidade entre elas. Quando um arquivo esvazia, ele vira a saída da próxima fase.",
          "durationSeconds": 23,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 3 · Polifásica em C",
            "itens": [
              "Código",
              "Junta duas runs",
              "Fusões por fase",
              "Nova saída"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "fundeUma junta duas runs",
              "nota": "Soma os tamanhos na saída",
              "item": 1,
              "linhas": [
                1,
                6
              ]
            },
            {
              "t": 7.6,
              "pose": "point",
              "text": "O laço das fases",
              "nota": "Enquanto houver mais de 1 run",
              "item": 0,
              "linhas": [
                7,
                8
              ]
            },
            {
              "t": 11.5,
              "pose": "point",
              "text": "Quantas fusões por fase",
              "nota": "A menor quantidade entre a e b",
              "item": 2,
              "linhas": [
                9,
                11
              ]
            },
            {
              "t": 18.4,
              "pose": "think",
              "text": "Arquivo vazio vira a saída",
              "nota": "saida = qtd[a] == 0 ? a : b",
              "item": 3,
              "linhas": [
                12,
                12
              ]
            }
          ],
          "audio": "audio/passadas-balanceada-e-polifasica/s06-c1.mp3",
          "words": "audio/passadas-balanceada-e-polifasica/s06-c1.words.json"
        }
      ],
      "durationSeconds": 23
    }
  ]
}
```
