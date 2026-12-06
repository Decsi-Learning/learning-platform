```aula-narrada
{
  "tema": "Ordenação em disco e reutilização de espaço",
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
    }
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
          "audio": "audio/s01-c1.mp3",
          "words": "audio/s01-c1.words.json"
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
              "t": 8.0,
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
          "audio": "audio/s02-c1.mp3",
          "words": "audio/s02-c1.words.json"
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
          "audio": "audio/s03-c1.mp3",
          "words": "audio/s03-c1.words.json"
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
          "audio": "audio/s04-c1.mp3",
          "words": "audio/s04-c1.words.json"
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
          "audio": "audio/s05-c1.mp3",
          "words": "audio/s05-c1.words.json"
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
          "audio": "audio/s06-c1.mp3",
          "words": "audio/s06-c1.words.json"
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
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json"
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
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json"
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
              "t": 12.0,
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
          "audio": "audio/s09-c1.mp3",
          "words": "audio/s09-c1.words.json"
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
          "audio": "audio/s10-c1.mp3",
          "words": "audio/s10-c1.words.json"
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
          "audio": "audio/s10-c2.mp3",
          "words": "audio/s10-c2.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: o Clipe 1 pausa no exercício e o Clipe 2 comenta a resposta.",
      "durationSeconds": 26
    },
    {
      "id": "s11",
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
          "audio": "audio/s11-c1.mp3",
          "words": "audio/s11-c1.words.json"
        }
      ],
      "durationSeconds": 24
    },
    {
      "id": "s12",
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
          "audio": "audio/s12-c1.mp3",
          "words": "audio/s12-c1.words.json"
        }
      ],
      "durationSeconds": 24
    },
    {
      "id": "s13",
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
          "audio": "audio/s13-c1.mp3",
          "words": "audio/s13-c1.words.json"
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
          "audio": "audio/s13-c2.mp3",
          "words": "audio/s13-c2.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: o Clipe 1 pausa no desafio e o Clipe 2 comenta a resposta.",
      "durationSeconds": 25
    },
    {
      "id": "s14",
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
          "audio": "audio/s14-c1.mp3",
          "words": "audio/s14-c1.words.json"
        }
      ],
      "durationSeconds": 24
    },
    {
      "id": "s15",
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
              "t": 13.0,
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
          "audio": "audio/s15-c1.mp3",
          "words": "audio/s15-c1.words.json"
        }
      ],
      "durationSeconds": 26
    },
    {
      "id": "s16",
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
          "audio": "audio/s16-c1.mp3",
          "words": "audio/s16-c1.words.json"
        }
      ],
      "durationSeconds": 23
    },
    {
      "id": "s17",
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
          "audio": "audio/s17-c1.mp3",
          "words": "audio/s17-c1.words.json"
        }
      ],
      "durationSeconds": 23
    },
    {
      "id": "s18",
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
          "audio": "audio/s18-c1.mp3",
          "words": "audio/s18-c1.words.json"
        }
      ],
      "durationSeconds": 23
    },
    {
      "id": "s19",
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
          "audio": "audio/s19-c1.mp3",
          "words": "audio/s19-c1.words.json"
        }
      ],
      "durationSeconds": 24
    },
    {
      "id": "s20",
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
          "audio": "audio/s20-c1.mp3",
          "words": "audio/s20-c1.words.json"
        }
      ],
      "durationSeconds": 22
    },
    {
      "id": "s21",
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
          "audio": "audio/s21-c1.mp3",
          "words": "audio/s21-c1.words.json"
        }
      ],
      "durationSeconds": 24
    },
    {
      "id": "s22",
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
          "audio": "audio/s22-c1.mp3",
          "words": "audio/s22-c1.words.json"
        }
      ],
      "durationSeconds": 25
    },
    {
      "id": "s23",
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
          "audio": "audio/s23-c1.mp3",
          "words": "audio/s23-c1.words.json"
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
          "audio": "audio/s23-c2.mp3",
          "words": "audio/s23-c2.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: o Clipe 1 pausa no exercício e o Clipe 2 comenta a resposta.",
      "durationSeconds": 30
    },
    {
      "id": "s24",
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
              "t": 21.0,
              "pose": "think",
              "text": "Fragmentação",
              "nota": "Juntar vagas e compactar",
              "item": 3
            }
          ],
          "audio": "audio/s24-c1.mp3",
          "words": "audio/s24-c1.words.json"
        }
      ],
      "durationSeconds": 27
    }
  ]
}
```
