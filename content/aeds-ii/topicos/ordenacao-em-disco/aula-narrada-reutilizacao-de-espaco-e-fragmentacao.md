```aula-narrada
{
  "tema": "Reutilização de espaço e fragmentação",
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
    "audioSubdir": "reutilizacao-de-espaco-e-fragmentacao"
  },
  "slides": [
    {
      "id": "s01",
      "fase": "conceito",
      "title": "Lista de espaços livres",
      "layout": "conceito",
      "body": "Módulo 4 · Reutilização de espaço e fragmentação",
      "visual": {
        "pontos": [
          "Registro removido recebe uma marca, como *",
          "Vaga: o buraco deixado no arquivo",
          "A lista guarda o offset e o tamanho de cada vaga",
          "O cabeçalho aponta o primeiro item da lista"
        ]
      },
      "clips": [
        {
          "speech": "Agora, o segundo problema: reaproveitar os buracos. Cada registro removido recebe uma marca, como um asterisco. O buraco é uma vaga. Para achá-la sem ler o arquivo todo, usamos uma lista de espaços livres. Ela guarda o baite ófset e o tamanho de cada vaga. O cabeçalho guarda onde a lista começa.",
          "durationSeconds": 23,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Vagas",
            "itens": [
              "O problema",
              "Marca *",
              "Lista de vagas",
              "Cabeçalho"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Reaproveitar os buracos",
              "nota": "O segundo problema do tópico",
              "item": 0
            },
            {
              "t": 4.2,
              "pose": "point",
              "text": "Marca no registro removido",
              "nota": "Por exemplo, um asterisco",
              "item": 1
            },
            {
              "t": 10.9,
              "pose": "point",
              "text": "Lista de espaços livres",
              "nota": "Offset e tamanho de cada vaga",
              "item": 2
            },
            {
              "t": 19.8,
              "pose": "think",
              "text": "O cabeçalho aponta a lista",
              "nota": "Primeiro item da lista",
              "item": 3
            }
          ],
          "audio": "audio/reutilizacao-de-espaco-e-fragmentacao/s01-c1.mp3",
          "words": "audio/reutilizacao-de-espaco-e-fragmentacao/s01-c1.words.json"
        }
      ],
      "durationSeconds": 23
    },
    {
      "id": "s02",
      "fase": "conceito",
      "title": "Três estratégias para a vaga",
      "layout": "tabela",
      "body": "Módulo 4 · First-fit, best-fit e worst-fit",
      "visual": {
        "colunas": [
          "Estratégia",
          "Lista",
          "Vaga escolhida"
        ],
        "linhas": [
          [
            "First-fit",
            "Sem ordem",
            "A primeira que cabe"
          ],
          [
            "Best-fit",
            "Ordem crescente",
            "A menor que cabe"
          ],
          [
            "Worst-fit",
            "Ordem decrescente",
            "A maior vaga"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Para gravar um registro novo, escolhemos uma vaga onde ele caiba. No férst fit, a lista não tem ordem, e usamos a primeira que cabe. No bést fit, a lista fica em ordem crescente, e usamos a menor que cabe. No uórst fit, ela fica em ordem decrescente, e usamos a maior vaga. Nenhuma é sempre a melhor.",
          "durationSeconds": 23,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Estratégias",
            "itens": [
              "Escolher a vaga",
              "First-fit",
              "Best-fit",
              "Worst-fit"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Escolher a vaga certa",
              "nota": "Onde o registro caiba",
              "item": 0,
              "linhas": [
                1,
                3
              ]
            },
            {
              "t": 4.4,
              "pose": "point",
              "text": "First-fit: a primeira que cabe",
              "nota": "Lista sem ordem",
              "item": 1,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 9.4,
              "pose": "point",
              "text": "Best-fit: a menor que cabe",
              "nota": "Lista crescente",
              "item": 2,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 15.2,
              "pose": "point",
              "text": "Worst-fit: a maior vaga",
              "nota": "Lista decrescente",
              "item": 3,
              "linhas": [
                3,
                3
              ]
            }
          ],
          "audio": "audio/reutilizacao-de-espaco-e-fragmentacao/s02-c1.mp3",
          "words": "audio/reutilizacao-de-espaco-e-fragmentacao/s02-c1.words.json"
        }
      ],
      "durationSeconds": 23
    },
    {
      "id": "s03",
      "fase": "exemplo",
      "title": "Comparando as estratégias",
      "layout": "exemplo-resolvido",
      "body": "Módulo 4 · Vagas 100, 40, 70 e 30; pedido de 35",
      "visual": {
        "problema": "A lista tem vagas de 100, 40, 70 e 30 bytes. Gravar um registro de 35 bytes.",
        "passos": [
          {
            "titulo": "First-fit",
            "detalhe": "100 é a primeira que cabe. Sobram 65"
          },
          {
            "titulo": "Best-fit",
            "detalhe": "40 é a menor que cabe. Sobram 5"
          },
          {
            "titulo": "Worst-fit",
            "detalhe": "100 é a maior. Sobram 65, que voltam à lista"
          }
        ],
        "resultado": "Aqui o best-fit desperdiça menos (5 bytes), mas nenhuma estratégia é sempre a melhor."
      },
      "clips": [
        {
          "speech": "Um exemplo: vagas de cem, quarenta, setenta e trinta baites, e um registro de trinta e cinco. No férst fit, a primeira que cabe é a de cem, e sobram sessenta e cinco. No bést fit, a menor que cabe é a de quarenta, e sobram só cinco. No uórst fit, a maior é a de cem, e sobram sessenta e cinco, que voltam à lista como uma vaga nova.",
          "durationSeconds": 24,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Exemplo",
            "itens": [
              "O pedido",
              "First-fit",
              "Best-fit",
              "Worst-fit"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Vagas 100, 40, 70 e 30",
              "nota": "Registro de 35 bytes",
              "item": 0
            },
            {
              "t": 6.5,
              "pose": "point",
              "text": "First-fit: vaga de 100",
              "nota": "Sobram 65 bytes",
              "item": 1
            },
            {
              "t": 11.6,
              "pose": "point",
              "text": "Best-fit: vaga de 40",
              "nota": "Sobram só 5 bytes",
              "item": 2
            },
            {
              "t": 16.6,
              "pose": "think",
              "text": "Worst-fit: vaga de 100",
              "nota": "A sobra volta à lista",
              "item": 3
            }
          ],
          "audio": "audio/reutilizacao-de-espaco-e-fragmentacao/s03-c1.mp3",
          "words": "audio/reutilizacao-de-espaco-e-fragmentacao/s03-c1.words.json"
        }
      ],
      "durationSeconds": 24
    },
    {
      "id": "s04",
      "fase": "exemplo",
      "title": "Escolhendo a vaga em C",
      "layout": "codigo",
      "body": "Módulo 4 · escolheVaga",
      "visual": {
        "linguagem": "c",
        "trecho": "int escolheVaga(int vagas[], int qtd,\n                int pedido, int estrategia) {\n    int escolhida = -1;\n    for (int i = 0; i < qtd; i++) {\n        if (vagas[i] < pedido) continue;\n        if (escolhida == -1) escolhida = i;\n        else if (estrategia == BEST &&\n                 vagas[i] < vagas[escolhida]) escolhida = i;\n        else if (estrategia == WORST &&\n                 vagas[i] > vagas[escolhida]) escolhida = i;\n        if (estrategia == FIRST) break;\n    }\n    return escolhida;\n}"
      },
      "clips": [
        {
          "speech": "Esta função devolve o índice da vaga escolhida, ou menos um se nenhuma serve. O laço percorre as vagas e pula as que não cabem. A primeira que cabe vira a escolhida. No bést fit, troca se achar uma menor que cabe. No uórst fit, se achar uma maior. No férst fit, o laço para na primeira.",
          "durationSeconds": 22,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · escolheVaga",
            "itens": [
              "Devolve o índice",
              "Pula as que não cabem",
              "Best e worst",
              "First-fit"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "escolheVaga: devolve um índice",
              "nota": "Ou -1 se nenhuma vaga serve",
              "item": 0,
              "linhas": [
                1,
                3
              ]
            },
            {
              "t": 5.3,
              "pose": "point",
              "text": "Pula as vagas que não cabem",
              "nota": "continue no laço",
              "item": 1,
              "linhas": [
                5,
                5
              ]
            },
            {
              "t": 11.7,
              "pose": "point",
              "text": "Best: menor. Worst: maior",
              "nota": "Troca a escolhida ao achar melhor",
              "item": 2,
              "linhas": [
                6,
                10
              ]
            },
            {
              "t": 18.4,
              "pose": "think",
              "text": "First-fit para na primeira",
              "nota": "break depois da primeira",
              "item": 3,
              "linhas": [
                11,
                11
              ]
            }
          ],
          "audio": "audio/reutilizacao-de-espaco-e-fragmentacao/s04-c1.mp3",
          "words": "audio/reutilizacao-de-espaco-e-fragmentacao/s04-c1.words.json"
        }
      ],
      "durationSeconds": 22
    },
    {
      "id": "s05",
      "fase": "conceito",
      "title": "Fragmentação interna e externa",
      "layout": "comparativo",
      "body": "Módulo 5 · Fragmentação e como combatê-la",
      "visual": {
        "colunas": [
          "Tipo",
          "Onde a sobra fica",
          "Exemplo"
        ],
        "linhas": [
          [
            "Interna",
            "Dentro da área do registro",
            "35 bytes em vaga de 40: sobram 5"
          ],
          [
            "Externa",
            "Em vagas pequenas, fora dos registros",
            "Muitos buracos minúsculos"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Há dois tipos de fragmentação. Na interna, usamos uma vaga maior e não a dividimos, e a sobra se perde dentro do registro. Na externa, devolvemos a sobra à lista como vaga nova. Mas vagas pequenas demais não servem para ninguém, e o espaço livre fica picado. Juntar vagas vizinhas ajuda, e a compactação resolve de vez.",
          "durationSeconds": 24,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 5 · Fragmentação",
            "itens": [
              "Dois tipos",
              "Interna",
              "Externa",
              "Remédios"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Dois tipos de fragmentação",
              "nota": "Interna e externa",
              "item": 0,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 2.6,
              "pose": "point",
              "text": "Interna: sobra dentro do registro",
              "nota": "35 bytes em uma vaga de 40",
              "item": 1,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 13.6,
              "pose": "point",
              "text": "Externa: buracos minúsculos",
              "nota": "Nenhuma vaga serve sozinha",
              "item": 2,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 19.2,
              "pose": "think",
              "text": "Juntar vagas e compactar",
              "nota": "Combatem a fragmentação",
              "item": 3
            }
          ],
          "audio": "audio/reutilizacao-de-espaco-e-fragmentacao/s05-c1.mp3",
          "words": "audio/reutilizacao-de-espaco-e-fragmentacao/s05-c1.words.json"
        }
      ],
      "durationSeconds": 24
    },
    {
      "id": "s06",
      "fase": "exemplo",
      "title": "Compactação em C",
      "layout": "codigo",
      "body": "Módulo 5 · Copia o arquivo, pulando os removidos",
      "visual": {
        "linguagem": "c",
        "trecho": "void compactar(const char *origem, const char *destino) {\n    FILE *in = fopen(origem, \"rb\");\n    FILE *out = fopen(destino, \"wb\");\n    unsigned short tam;\n    char dados[256];\n    while (fread(&tam, sizeof(tam), 1, in) == 1) {\n        fread(dados, 1, tam, in);\n        if (dados[0] != '*') {\n            fwrite(&tam, sizeof(tam), 1, out);\n            fwrite(dados, 1, tam, out);\n        }\n    }\n    fclose(in); fclose(out);\n}"
      },
      "clips": [
        {
          "speech": "Para combater a fragmentação externa, compactamos o arquivo. A função compactar copia o arquivo e pula os registros removidos. Cada registro tem dois baites de tamanho, seguidos dos dados. O laço lê o tamanho e depois os dados. Se o primeiro caractere não é o asterisco, grava no arquivo novo. Os removidos simplesmente não são copiados.",
          "durationSeconds": 25,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 5 · Compactação",
            "itens": [
              "Copiar o arquivo",
              "Tamanho e dados",
              "Pular removidos",
              "Sem vagas"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Compactar copiando o arquivo",
              "nota": "Pula os registros removidos",
              "item": 0,
              "linhas": [
                1,
                3
              ]
            },
            {
              "t": 9.1,
              "pose": "point",
              "text": "Tamanho de 2 bytes e os dados",
              "nota": "fread lê o tamanho e os dados",
              "item": 1,
              "linhas": [
                6,
                7
              ]
            },
            {
              "t": 16.9,
              "pose": "point",
              "text": "Só copia se não começa com *",
              "nota": "dados[0] != '*'",
              "item": 2,
              "linhas": [
                8,
                10
              ]
            },
            {
              "t": 21.3,
              "pose": "think",
              "text": "O arquivo novo não tem vagas",
              "nota": "Esvazie a lista de espaços livres",
              "item": 3,
              "linhas": [
                13,
                13
              ]
            }
          ],
          "audio": "audio/reutilizacao-de-espaco-e-fragmentacao/s06-c1.mp3",
          "words": "audio/reutilizacao-de-espaco-e-fragmentacao/s06-c1.words.json"
        }
      ],
      "durationSeconds": 25
    },
    {
      "id": "s07",
      "fase": "pratica",
      "title": "Qual vaga o best-fit escolhe?",
      "layout": "quiz",
      "body": "Módulo 6 · Exercício 3: escolha da vaga",
      "visual": {
        "pergunta": "As vagas têm 50, 120, 60 e 90 bytes, nessa ordem. Chega um registro de 55 bytes. Qual vaga o best-fit escolhe?",
        "opcoes": [
          {
            "texto": "A de 50 bytes",
            "correta": false,
            "feedback": "Não cabe: 50 é menor que 55."
          },
          {
            "texto": "A de 60 bytes",
            "correta": true,
            "feedback": "Correto! É a menor em que o registro cabe. Sobram 5 bytes."
          },
          {
            "texto": "A de 90 bytes",
            "correta": false,
            "feedback": "Cabe, mas existe uma menor que também cabe: a de 60."
          },
          {
            "texto": "A de 120 bytes",
            "correta": false,
            "feedback": "Essa é a escolha do first-fit (a primeira que cabe) e do worst-fit (a maior)."
          }
        ],
        "dica": "O best-fit procura a menor vaga em que o registro ainda cabe.",
        "explicacao": "Cabem 120, 60 e 90. A menor é 60, e sobram 5 bytes."
      },
      "clips": [
        {
          "speech": "Exercício três, para fechar. As vagas têm cinquenta, cento e vinte, sessenta e noventa baites, nessa ordem. Chega um registro de cinquenta e cinco baites. Qual vaga o bést fit escolhe? Responda no slide.",
          "durationSeconds": 17,
          "avatarLive": true,
          "card": {
            "titulo": "Exercício 3",
            "itens": [
              "Escolher a vaga",
              "Aguardando"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Exercício 3: escolha a vaga",
              "nota": "Best-fit: a menor que cabe",
              "item": 0
            },
            {
              "t": 14.7,
              "pose": "think",
              "text": "Pausa para responder",
              "nota": "Aguardo a sua escolha",
              "item": 1
            }
          ],
          "pausa": true,
          "audio": "audio/reutilizacao-de-espaco-e-fragmentacao/s07-c1.mp3",
          "words": "audio/reutilizacao-de-espaco-e-fragmentacao/s07-c1.words.json"
        },
        {
          "speech": "A de sessenta. É a menor em que o registro cabe, e sobram cinco baites. A de cinquenta não cabe. A de cento e vinte seria a escolha do férst fit e do uórst fit.",
          "durationSeconds": 13,
          "avatarLive": true,
          "card": {
            "titulo": "Correção comentada",
            "itens": [
              "Resposta 60",
              "A de 50",
              "A de 120"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Resposta: a vaga de 60",
              "nota": "Sobram 5 bytes",
              "item": 0
            },
            {
              "t": 5.9,
              "pose": "point",
              "text": "A de 50 não cabe",
              "nota": "55 é maior que 50",
              "item": 1
            },
            {
              "t": 8.1,
              "pose": "think",
              "text": "120: first-fit e worst-fit",
              "nota": "O best-fit escolhe a menor",
              "item": 2
            }
          ],
          "audio": "audio/reutilizacao-de-espaco-e-fragmentacao/s07-c2.mp3",
          "words": "audio/reutilizacao-de-espaco-e-fragmentacao/s07-c2.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: o Clipe 1 pausa no exercício e o Clipe 2 comenta a resposta.",
      "durationSeconds": 30
    },
    {
      "id": "s08",
      "fase": "sintese",
      "title": "Resumo da aula",
      "layout": "recap",
      "body": "Síntese · Toque nos cartões para ver a resposta",
      "visual": {
        "cartoes": [
          {
            "frente": "Ordenação externa",
            "verso": "Conta passadas. Fase 1 cria runs; a fase 2 intercala com k + 1 buffers."
          },
          {
            "frente": "Menos passadas",
            "verso": "Mais vias reduzem passadas, mas os buffers encolhem. A polifásica usa p + 1 arquivos."
          },
          {
            "frente": "Escolher a vaga",
            "verso": "First-fit: a primeira. Best-fit: a menor. Worst-fit: a maior."
          },
          {
            "frente": "Fragmentação",
            "verso": "Interna: sobra dentro. Externa: buracos pequenos. Compactar resolve."
          }
        ]
      },
      "clips": [
        {
          "speech": "Vamos resumir. Na ordenação externa, contamos passadas: a fase um cria ran ordenadas, e a fase dois intercala todas. Mais vias reduzem as passadas, e a polifásica usa pê mais um arquivos. Para reaproveitar buracos, escolhemos a vaga com férst fit, bést fit ou uórst fit. E combatemos a fragmentação juntando vagas vizinhas e compactando o arquivo.",
          "durationSeconds": 27,
          "avatarLive": true,
          "card": {
            "titulo": "Síntese · Resumo",
            "itens": [
              "Ordenação externa",
              "Menos passadas",
              "Escolher a vaga",
              "Fragmentação"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Resumo da aula",
              "nota": "Toque nos cartões para revisar",
              "item": 0
            },
            {
              "t": 1.6,
              "pose": "point",
              "text": "Ordenação externa",
              "nota": "Passadas, runs e intercalação",
              "item": 1
            },
            {
              "t": 14.8,
              "pose": "point",
              "text": "Escolher a vaga",
              "nota": "First, best e worst-fit",
              "item": 2
            },
            {
              "t": 21,
              "pose": "think",
              "text": "Fragmentação",
              "nota": "Juntar vagas e compactar",
              "item": 3
            }
          ],
          "audio": "audio/reutilizacao-de-espaco-e-fragmentacao/s08-c1.mp3",
          "words": "audio/reutilizacao-de-espaco-e-fragmentacao/s08-c1.words.json"
        }
      ],
      "durationSeconds": 27
    }
  ]
}
```
