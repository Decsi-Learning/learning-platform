```aula-narrada
{
  "tema": "Intercalação e mergesort externo",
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
    "audioSubdir": "intercalacao-e-mergesort-externo"
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "Ordenação em disco",
      "layout": "gancho",
      "body": "Módulo 1 · Apresentação do tópico",
      "visual": {
        "cenario": "Um arquivo de 10 GB e só 1 GB de memória: como ordenar? E o que fazer com os buracos das remoções?",
        "objetivos": [
          "Ordenar arquivos maiores que a memória",
          "Reduzir as passadas pelo disco",
          "Reaproveitar os buracos do arquivo"
        ]
      },
      "clips": [
        {
          "speech": "Olá, eu sou o professor Rafael Alexandre. Neste tópico, vamos estudar ordenação em disco e reutilização de espaço. No tópico anterior, vimos registros de tamanho variável e os buracos deixados pelas remoções. Como ordenar um arquivo maior que a memória? E como reaproveitar os buracos?",
          "durationSeconds": 22,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 1 · Apresentação",
            "itens": [
              "Apresentação",
              "Registros variáveis",
              "Ordenar em disco",
              "Reusar buracos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Professor Rafael Alexandre",
              "nota": "Ordenação em disco e reutilização",
              "item": 0
            },
            {
              "t": 8.9,
              "pose": "point",
              "text": "Antes: registros variáveis",
              "nota": "As remoções deixam buracos",
              "item": 1
            },
            {
              "t": 15.3,
              "pose": "point",
              "text": "Pergunta 1: arquivo maior que a RAM",
              "nota": "Como ordenar em disco?",
              "item": 2
            },
            {
              "t": 18.5,
              "pose": "point",
              "text": "Pergunta 2: reaproveitar buracos",
              "nota": "Lista de espaços livres",
              "item": 3
            }
          ],
          "audio": "audio/intercalacao-e-mergesort-externo/s01-c1.mp3",
          "words": "audio/intercalacao-e-mergesort-externo/s01-c1.words.json"
        }
      ],
      "durationSeconds": 22
    },
    {
      "id": "s02",
      "fase": "previo",
      "title": "O que vamos aprender hoje",
      "layout": "abertura",
      "body": "Módulo 1 · Três partes, com códigos e exercícios",
      "visual": {
        "topicos": [
          "Intercalação e mergesort externo",
          "Passadas, balanceada e polifásica",
          "Reutilização de espaço e fragmentação",
          "Códigos, exemplos e exercícios"
        ]
      },
      "conexao": {
        "texto": "Do tópico anterior vêm os buracos das remoções. Aqui, ordenar o que não cabe na RAM e reaproveitar esses buracos."
      },
      "clips": [
        {
          "speech": "A aula tem três partes. Primeiro, intercalação e merge sort externo, com o código de cada função. Depois, passadas, intercalação balanceada e polifásica. Por fim, reutilização de espaço e fragmentação.",
          "durationSeconds": 17,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 1 · Roteiro da aula",
            "itens": [
              "Três partes",
              "Merge sort externo",
              "Passadas",
              "Reuso de espaço"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Três partes na aula",
              "nota": "Com códigos, exemplos e exercícios",
              "item": 0
            },
            {
              "t": 2.4,
              "pose": "point",
              "text": "Parte 1: merge sort externo",
              "nota": "Intercalação e as duas fases",
              "item": 1
            },
            {
              "t": 8,
              "pose": "point",
              "text": "Parte 2: passadas e polifásica",
              "nota": "Menos passadas no disco",
              "item": 2
            },
            {
              "t": 12.7,
              "pose": "point",
              "text": "Parte 3: reutilizar o espaço",
              "nota": "Vagas e fragmentação",
              "item": 3
            }
          ],
          "audio": "audio/intercalacao-e-mergesort-externo/s02-c1.mp3",
          "words": "audio/intercalacao-e-mergesort-externo/s02-c1.words.json"
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s03",
      "fase": "conceito",
      "title": "Ordenação externa",
      "layout": "definicao",
      "body": "Módulo 2 · Intercalação e mergesort externo",
      "visual": {
        "termo": "Ordenação externa (em disco)",
        "definicao": "Ordenar um arquivo maior que a memória. O custo conta as passadas pelo disco, não as comparações.",
        "exemplo": "Arquivo de 10 GB e memória de 1 GB.",
        "contraexemplo": "Quicksort e mergesort comuns: tudo cabe na memória."
      },
      "glossario": {
        "Passada": "Uma volta completa de leitura e gravação do arquivo.",
        "Run": "Arquivo ou trecho já ordenado, criado na fase 1.",
        "Buffer": "Pedaço do arquivo guardado na memória."
      },
      "clips": [
        {
          "speech": "E se o arquivo tem dez gigas e a memória, só um? Esse é o problema da ordenação externa. Como o disco é lento, contamos passadas: quantas vezes o arquivo inteiro é lido e gravado. Menos passadas, melhor.",
          "durationSeconds": 16,
          "avatarLive": true,
          "card": {
            "titulo": "Definição · ordenação externa",
            "itens": [
              "Maior que a RAM",
              "Não cabe",
              "Passadas",
              "Menos é melhor"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "10 GB de arquivo, 1 GB de RAM",
              "nota": "Não dá para carregar tudo",
              "item": 1
            },
            {
              "t": 3.7,
              "pose": "point",
              "text": "Ordenação externa",
              "nota": "Arquivo maior que a memória",
              "item": 0
            },
            {
              "t": 6.7,
              "pose": "think",
              "text": "Contamos passadas, não comparações",
              "nota": "Uma passada: ler e gravar tudo",
              "item": 2
            },
            {
              "t": 13.1,
              "pose": "point",
              "text": "Menos passadas, melhor",
              "nota": "O disco é muito mais lento",
              "item": 3
            }
          ],
          "audio": "audio/intercalacao-e-mergesort-externo/s03-c1.mp3",
          "words": "audio/intercalacao-e-mergesort-externo/s03-c1.words.json"
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s04",
      "fase": "exemplo",
      "title": "Intercalando duas listas",
      "layout": "exemplo-resolvido",
      "body": "Módulo 2 · A ideia base do merge sort",
      "visual": {
        "problema": "Junte A = 2, 5, 9 e B = 3, 4, 8 em uma lista ordenada, comparando só o primeiro de cada uma.",
        "passos": [
          {
            "titulo": "Compare 2 e 3",
            "detalhe": "Sai o 2. Saída: 2"
          },
          {
            "titulo": "Compare 5 e 3",
            "detalhe": "Sai o 3. Saída: 2, 3"
          },
          {
            "titulo": "Compare 5 e 4",
            "detalhe": "Sai o 4. Saída: 2, 3, 4"
          },
          {
            "titulo": "Compare 5 e 8",
            "detalhe": "Sai o 5. Saída: 2, 3, 4, 5"
          },
          {
            "titulo": "A lista A acabou",
            "detalhe": "Copia o resto de B: 8 e 9"
          }
        ],
        "resultado": "Saída: 2, 3, 4, 5, 8, 9. Cada lista foi lida uma única vez."
      },
      "clips": [
        {
          "speech": "Intercalar é juntar duas listas ordenadas em uma só. Olhamos o primeiro de cada lista e passamos o menor para a saída. Dois contra três, sai o dois. Três contra cinco, sai o três. Quatro contra cinco, sai o quatro. Cinco contra oito, sai o cinco. Quando uma lista acaba, copiamos o resto da outra. Cada lista é lida uma só vez, ótimo para o disco.",
          "durationSeconds": 28,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Intercalar",
            "itens": [
              "Juntar duas listas",
              "Comparar as cabeças",
              "Sai o menor",
              "Leitura única"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Intercalar duas listas ordenadas",
              "nota": "A ideia base do merge sort",
              "item": 0
            },
            {
              "t": 8.9,
              "pose": "point",
              "text": "2 contra 3: sai o 2",
              "nota": "Depois 3 contra 5: sai o 3",
              "item": 1
            },
            {
              "t": 14.9,
              "pose": "point",
              "text": "4 contra 5, depois 5 contra 8",
              "nota": "Saem o 4 e o 5",
              "item": 2
            },
            {
              "t": 24.1,
              "pose": "think",
              "text": "Cada lista é lida uma só vez",
              "nota": "Ótimo para o disco",
              "item": 3
            }
          ],
          "audio": "audio/intercalacao-e-mergesort-externo/s04-c1.mp3",
          "words": "audio/intercalacao-e-mergesort-externo/s04-c1.words.json"
        }
      ],
      "durationSeconds": 28
    },
    {
      "id": "s05",
      "fase": "conceito",
      "title": "Mergesort externo: duas fases",
      "layout": "processo",
      "body": "Módulo 2 · n = memória, T = total, k = runs, b = buffer",
      "visual": {
        "etapas": [
          {
            "titulo": "Fase 1: ler n registros",
            "detalhe": "Ordena na memória e grava uma run"
          },
          {
            "titulo": "Repetir até o fim",
            "detalhe": "Cria k = ⌈T / n⌉ runs"
          },
          {
            "titulo": "Fase 2: k + 1 buffers",
            "detalhe": "k de entrada e 1 de saída, com b = n / (k + 1)"
          },
          {
            "titulo": "Intercalar as runs",
            "detalhe": "O menor das cabeças vai para a saída"
          }
        ]
      },
      "clips": [
        {
          "speech": "O merge sort externo tem duas fases. Na fase um, lemos ene registros, ordenamos na memória e gravamos uma ran, um arquivo ordenado. Isso cria cá ran, com cá igual ao teto de tê sobre ene. Na fase dois, usamos cá mais um bafers: cá de entrada e um de saída. Cada bafer tem bê registros, ene sobre cá mais um. O menor das primeiras posições vai para a saída.",
          "durationSeconds": 28,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Duas fases",
            "itens": [
              "Fase 1: runs",
              "k runs",
              "Fase 2: buffers",
              "O menor sai"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Fase 1: criar as runs",
              "nota": "Ler n, ordenar e gravar",
              "item": 0
            },
            {
              "t": 10.2,
              "pose": "point",
              "text": "Resultado: k runs",
              "nota": "k = teto de T sobre n",
              "item": 1
            },
            {
              "t": 14.6,
              "pose": "point",
              "text": "Fase 2: k + 1 buffers",
              "nota": "k de entrada e 1 de saída",
              "item": 2
            },
            {
              "t": 23.8,
              "pose": "think",
              "text": "O menor sai primeiro",
              "nota": "Compara as primeiras posições",
              "item": 3
            }
          ],
          "audio": "audio/intercalacao-e-mergesort-externo/s05-c1.mp3",
          "words": "audio/intercalacao-e-mergesort-externo/s05-c1.words.json"
        }
      ],
      "durationSeconds": 28
    },
    {
      "id": "s06",
      "fase": "exemplo",
      "title": "Fase 1 em C: criar as runs",
      "layout": "codigo",
      "body": "Módulo 2 · criaArquivosOrdenados",
      "visual": {
        "linguagem": "c",
        "trecho": "static int criaArquivosOrdenados(const char *nome) {\n    int v[N], total = 0, k = 0; char tmp[32];\n    FILE *f = fopen(nome, \"r\");\n    while (fscanf(f, \"%d\", &v[total]) == 1) {\n        if (++total == N) {\n            sprintf(tmp, \"Temp%d.txt\", ++k);\n            qsort(v, total, sizeof(int), compara);\n            salva(tmp, v, total);\n            total = 0;\n        }\n    }\n    /* sobra: repete as 3 linhas para o último pedaço */\n    fclose(f); return k;\n}"
      },
      "clips": [
        {
          "speech": "Vamos ao código. Esta função faz a fase um. Ela lê os números para o vetor vê, que guarda no máximo ene valores. Quando o vetor enche, montamos o nome Temp, ordenamos com kiu sort e gravamos a ran com salva. No fim, sobra um pedaço menor, gravado do mesmo jeito. A função devolve cá, a quantidade de arquivos criados.",
          "durationSeconds": 25,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Fase 1 em C",
            "itens": [
              "Gera os Temp",
              "Encher o vetor",
              "Ordenar e gravar",
              "Devolve k"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Fase 1: cria arquivos ordenados",
              "nota": "Gera os arquivos Temp",
              "item": 0,
              "linhas": [
                1,
                3
              ]
            },
            {
              "t": 4.5,
              "pose": "point",
              "text": "Lê até encher o vetor v",
              "nota": "Guarda no máximo N valores",
              "item": 1,
              "linhas": [
                4,
                5
              ]
            },
            {
              "t": 9.3,
              "pose": "point",
              "text": "Ordena e grava a run",
              "nota": "qsort e salva(tmp, v, total)",
              "item": 2,
              "linhas": [
                6,
                9
              ]
            },
            {
              "t": 20.3,
              "pose": "think",
              "text": "Devolve k, o número de runs",
              "nota": "Temp1, Temp2, ... Tempk",
              "item": 3,
              "linhas": [
                12,
                13
              ]
            }
          ],
          "audio": "audio/intercalacao-e-mergesort-externo/s06-c1.mp3",
          "words": "audio/intercalacao-e-mergesort-externo/s06-c1.words.json"
        }
      ],
      "durationSeconds": 25
    },
    {
      "id": "s07",
      "fase": "exemplo",
      "title": "Buffer de entrada em C",
      "layout": "codigo",
      "body": "Módulo 2 · Entrada e preencheBuffer",
      "visual": {
        "linguagem": "c",
        "trecho": "typedef struct {\n    FILE *f;         /* arquivo da run */\n    int  *dados;     /* o buffer */\n    int   pos, max;  /* posição atual e qtd. válida */\n} Entrada;\nstatic void preencheBuffer(Entrada *e, int b) {\n    if (e->f == NULL) return;\n    e->pos = e->max = 0;\n    while (e->max < b &&\n           fscanf(e->f, \"%d\", &e->dados[e->max]) == 1)\n        e->max++;\n    if (e->max < b) { fclose(e->f); e->f = NULL; }\n}"
      },
      "clips": [
        {
          "speech": "A estrutura Entrada guarda o arquivo da ran, o bafer e duas posições. A função preenche bafer reabastece esse bafer. Ela zera as posições e lê até bê números do arquivo. Se leu menos que bê, o arquivo acabou: fecha e marca como nul.",
          "durationSeconds": 18,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Buffer de entrada",
            "itens": [
              "Estrutura Entrada",
              "Reabastecer",
              "Fim do arquivo"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Entrada: um buffer por run",
              "nota": "Arquivo, dados, pos e max",
              "item": 0,
              "linhas": [
                1,
                5
              ]
            },
            {
              "t": 4.8,
              "pose": "point",
              "text": "preencheBuffer reabastece",
              "nota": "Lê até b números da run",
              "item": 1,
              "linhas": [
                6,
                11
              ]
            },
            {
              "t": 12.4,
              "pose": "think",
              "text": "Menos que b: o arquivo acabou",
              "nota": "fclose e f = NULL",
              "item": 2,
              "linhas": [
                12,
                12
              ]
            }
          ],
          "audio": "audio/intercalacao-e-mergesort-externo/s07-c1.mp3",
          "words": "audio/intercalacao-e-mergesort-externo/s07-c1.words.json"
        }
      ],
      "durationSeconds": 18
    },
    {
      "id": "s08",
      "fase": "exemplo",
      "title": "Escolhendo o menor em C",
      "layout": "codigo",
      "body": "Módulo 2 · procuraMenor",
      "visual": {
        "linguagem": "c",
        "trecho": "static int procuraMenor(Entrada *e, int k,\n                        int b, int *menor) {\n    int idx = -1;\n    for (int i = 0; i < k; i++)\n        if (e[i].pos < e[i].max &&\n            (idx == -1 || e[i].dados[e[i].pos] <\n                          e[idx].dados[e[idx].pos]))\n            idx = i;\n    if (idx == -1) return 0;\n    *menor = e[idx].dados[e[idx].pos++];\n    if (e[idx].pos == e[idx].max)\n        preencheBuffer(&e[idx], b);\n    return 1;\n}"
      },
      "clips": [
        {
          "speech": "A função procura menor acha o menor valor entre as primeiras posições dos cá bafers. O laço guarda o índice do bafer cuja primeira posição é a menor. Se esse índice continua menos um, todos esvaziaram, e a função devolve zero. Senão, entrega o menor valor e avança a posição. Se o bafer esvaziou, chama preenche bafer.",
          "durationSeconds": 23,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · procuraMenor",
            "itens": [
              "Menor das cabeças",
              "Buffer vencedor",
              "Tudo vazio",
              "Entrega e avança"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "procuraMenor: o menor das cabeças",
              "nota": "Compara só as primeiras posições",
              "item": 0,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 5.4,
              "pose": "point",
              "text": "idx guarda o buffer vencedor",
              "nota": "Laço sobre os k buffers",
              "item": 1,
              "linhas": [
                3,
                8
              ]
            },
            {
              "t": 9.8,
              "pose": "point",
              "text": "idx = -1: tudo vazio",
              "nota": "Devolve 0 e a fase 2 termina",
              "item": 2,
              "linhas": [
                9,
                9
              ]
            },
            {
              "t": 16.4,
              "pose": "think",
              "text": "Entrega o menor e avança",
              "nota": "Buffer vazio? preencheBuffer",
              "item": 3,
              "linhas": [
                10,
                12
              ]
            }
          ],
          "audio": "audio/intercalacao-e-mergesort-externo/s08-c1.mp3",
          "words": "audio/intercalacao-e-mergesort-externo/s08-c1.words.json"
        }
      ],
      "durationSeconds": 23
    },
    {
      "id": "s09",
      "fase": "exemplo",
      "title": "Fase 2 em C: intercalar",
      "layout": "codigo",
      "body": "Módulo 2 · merge, com k + 1 buffers",
      "visual": {
        "linguagem": "c",
        "trecho": "static void merge(const char *saida, int k, int b) {\n    Entrada *e = malloc(k * sizeof(Entrada));\n    int *buf = malloc(b * sizeof(int)), qtd = 0, menor;\n    /* cada run: abre Temp(i+1), cria o buffer, preenche */\n    while (procuraMenor(e, k, b, &menor)) {\n        buf[qtd++] = menor;\n        if (qtd == b) {\n            salva(saida, buf, b);\n            qtd = 0;\n        }\n    }\n    if (qtd > 0) salva(saida, buf, qtd);\n}"
      },
      "clips": [
        {
          "speech": "A função merge faz a fase dois. Ela aloca os cá bafers de entrada e o de saída, e enche cada entrada. O laço chama procura menor e põe o menor no bafer de saída. Quando a saída enche, salva no arquivo final e recomeça. A função merge sort externo só chama as duas fases e apaga os temporários.",
          "durationSeconds": 22,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Fase 2 em C",
            "itens": [
              "Fase 2",
              "Menor para a saída",
              "Saída cheia",
              "Orquestração"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "merge: a fase 2",
              "nota": "Junta todas as runs de uma vez",
              "item": 0,
              "linhas": [
                1,
                4
              ]
            },
            {
              "t": 7.7,
              "pose": "point",
              "text": "O menor vai para o buffer de saída",
              "nota": "procuraMenor alimenta buf",
              "item": 1,
              "linhas": [
                5,
                6
              ]
            },
            {
              "t": 12,
              "pose": "point",
              "text": "Saída cheia: salva e recomeça",
              "nota": "salva(saida, buf, b)",
              "item": 2,
              "linhas": [
                7,
                9
              ]
            },
            {
              "t": 16.2,
              "pose": "think",
              "text": "mergeSortExterno chama as 2 fases",
              "nota": "E apaga os arquivos Temp",
              "item": 3
            }
          ],
          "audio": "audio/intercalacao-e-mergesort-externo/s09-c1.mp3",
          "words": "audio/intercalacao-e-mergesort-externo/s09-c1.words.json"
        }
      ],
      "durationSeconds": 22
    },
    {
      "id": "s10",
      "fase": "pratica",
      "title": "Quantas runs a fase 1 cria?",
      "layout": "quiz",
      "body": "Módulo 2 · Exercício 1: número de runs",
      "visual": {
        "pergunta": "O arquivo tem 2400 registros e a memória comporta 500. Quantas runs a fase 1 cria?",
        "opcoes": [
          {
            "texto": "4 runs",
            "correta": false,
            "feedback": "2400 / 500 = 4,8. Sobra um pedaço, que vira uma run a mais."
          },
          {
            "texto": "5 runs",
            "correta": true,
            "feedback": "Correto! k = ⌈2400 / 500⌉ = 5: quatro runs de 500 e uma de 400."
          },
          {
            "texto": "6 runs",
            "correta": false,
            "feedback": "Muitas: ⌈4,8⌉ é 5, não 6."
          },
          {
            "texto": "500 runs",
            "correta": false,
            "feedback": "500 é quantos registros cabem na memória, não quantas runs."
          }
        ],
        "dica": "Divida o total pelo que cabe na memória e arredonde para cima.",
        "explicacao": "k = ⌈T / n⌉ = ⌈2400 / 500⌉ = 5."
      },
      "clips": [
        {
          "speech": "Exercício um. O arquivo tem dois mil e quatrocentos registros, e a memória comporta quinhentos. Quantas ran a fase um cria? Responda no slide.",
          "durationSeconds": 12,
          "avatarLive": true,
          "card": {
            "titulo": "Exercício 1",
            "itens": [
              "Calcular k",
              "Aguardando"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Exercício 1: quantas runs?",
              "nota": "k = teto de T sobre n",
              "item": 0
            },
            {
              "t": 9.9,
              "pose": "think",
              "text": "Pausa para responder",
              "nota": "Aguardo a sua escolha",
              "item": 1
            }
          ],
          "pausa": true,
          "audio": "audio/intercalacao-e-mergesort-externo/s10-c1.mp3",
          "words": "audio/intercalacao-e-mergesort-externo/s10-c1.words.json"
        },
        {
          "speech": "Cinco. Dois mil e quatrocentos dividido por quinhentos dá quatro vírgula oito. Arredondamos para cima, porque sobra um pedaço. São quatro ran de quinhentos e uma de quatrocentos.",
          "durationSeconds": 14,
          "avatarLive": true,
          "card": {
            "titulo": "Correção comentada",
            "itens": [
              "Resposta 5",
              "Arredondar",
              "4 de 500 e 1 de 400"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Resposta: 5 runs",
              "nota": "Teto de 4,8 é 5",
              "item": 0
            },
            {
              "t": 5.9,
              "pose": "point",
              "text": "Arredonde para cima",
              "nota": "Sobra um pedaço de 400",
              "item": 1
            },
            {
              "t": 9.7,
              "pose": "think",
              "text": "4 runs de 500 e 1 de 400",
              "nota": "Total: 2400 registros",
              "item": 2
            }
          ],
          "audio": "audio/intercalacao-e-mergesort-externo/s10-c2.mp3",
          "words": "audio/intercalacao-e-mergesort-externo/s10-c2.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: o Clipe 1 pausa no exercício e o Clipe 2 comenta a resposta.",
      "durationSeconds": 26
    }
  ]
}
```
