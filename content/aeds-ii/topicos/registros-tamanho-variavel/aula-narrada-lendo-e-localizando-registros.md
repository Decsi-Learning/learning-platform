```aula-narrada
{
  "tema": "Lendo e localizando registros",
  "config": {
    "personagem": "Professor Rafael Alexandre",
    "arquitetura": "avatarLive",
    "maxSlides": 26,
    "charsPorSegundo": 14.5,
    "duracaoAlvoClipe": 24,
    "glossarioPronuncia": {
      "AEDS 2": "AEDS dois",
      "RRN": "érre érre ene",
      "byte": "baite",
      "byte offset": "baite ófset",
      "BLOB": "blob",
      "JSON": "Jeison",
      "fseek": "éfe sik",
      "ftell": "éfe tél",
      "fwrite": "éfe ráit"
    },
    "audioSubdir": "lendo-e-localizando-registros"
  },
  "slides": [
    {
      "id": "s01",
      "fase": "conceito",
      "title": "Achar o registro sem a conta",
      "layout": "conceito",
      "body": "Módulo 3 · Lendo e localizando registros",
      "visual": {
        "pontos": [
          "Fixo: cabeçalho + RRN × tamanho",
          "Variável: essa conta não existe",
          "Opção 1: percorrer, pulando prefixos",
          "Opção 2: índice de byte offsets"
        ]
      },
      "clips": [
        {
          "speech": "Agora, a parte dois: lendo e localizando registros. No tamanho fixo, a posição vinha de uma conta: cabeçalho mais érre érre ene vezes o tamanho. Com tamanho variável, os registros têm tamanhos diferentes, e essa conta não existe. Percorrer o arquivo desde o início, pulando de prefixo em prefixo. Ou guardar um índice com o baite ófset de cada registro.",
          "durationSeconds": 26,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 3 · Localizar",
            "itens": [
              "Antes: a conta",
              "Sem a conta",
              "Percorrer",
              "Índice"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "rest",
              "text": "Antes: a posição vinha da conta",
              "nota": "Cabeçalho + RRN × tamanho",
              "item": 0
            },
            {
              "t": 11.2,
              "pose": "think",
              "text": "Sem a conta do RRN",
              "nota": "Tamanhos diferentes",
              "item": 1
            },
            {
              "t": 17.2,
              "pose": "point",
              "text": "Opção 1: percorrer o arquivo",
              "nota": "Pulando de prefixo em prefixo",
              "item": 2
            },
            {
              "t": 22,
              "pose": "point",
              "text": "Opção 2: índice de offsets",
              "nota": "É o RRN do mundo variável",
              "item": 3
            }
          ],
          "audio": "audio/lendo-e-localizando-registros/s01-c1.mp3",
          "words": "audio/lendo-e-localizando-registros/s01-c1.words.json"
        }
      ],
      "durationSeconds": 26
    },
    {
      "id": "s02",
      "fase": "conceito",
      "title": "Percorrendo com prefixo",
      "layout": "processo",
      "body": "Módulo 3 · Algoritmo passo a passo",
      "visual": {
        "etapas": [
          {
            "titulo": "Ir ao início do arquivo",
            "detalhe": "rewind(f)"
          },
          {
            "titulo": "Ler o prefixo",
            "detalhe": "Diz quantos bytes de dados vêm depois"
          },
          {
            "titulo": "Pular os dados",
            "detalhe": "fseek(f, tam, SEEK_CUR), sem ler"
          },
          {
            "titulo": "Repetir até o registro n",
            "detalhe": "Só nele lemos os dados"
          }
        ]
      },
      "clips": [
        {
          "speech": "Primeiro, voltamos ao início do arquivo. Depois lemos só o prefixo, para saber o tamanho. Então pulamos os dados com éfe sik, sem lê-los. Repetimos até o registro ene. Só nele lemos os dados.",
          "durationSeconds": 17,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 3 · Percurso",
            "itens": [
              "Voltar ao início",
              "Ler o prefixo",
              "Pular os dados",
              "Repetir até n"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Voltar ao início do arquivo",
              "nota": "rewind(f)",
              "item": 0
            },
            {
              "t": 3.3,
              "pose": "point",
              "text": "Ler só o prefixo",
              "nota": "Descobre o tamanho do registro",
              "item": 1
            },
            {
              "t": 7.1,
              "pose": "point",
              "text": "Pular os dados sem ler",
              "nota": "fseek com SEEK_CUR",
              "item": 2
            },
            {
              "t": 11.3,
              "pose": "think",
              "text": "Repetir até o registro n",
              "nota": "Só nele lemos os dados",
              "item": 3
            }
          ],
          "audio": "audio/lendo-e-localizando-registros/s02-c1.mp3",
          "words": "audio/lendo-e-localizando-registros/s02-c1.words.json"
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s03",
      "fase": "exemplo",
      "title": "Lendo campos com separadores",
      "layout": "codigo",
      "body": "Módulo 4 · Lê um caractere por vez até achar #",
      "visual": {
        "linguagem": "c",
        "trecho": "int lerRegistro(FILE *f, char campos[][20]) {\n    int n = 0, tam = 0, c;\n    while ((c = fgetc(f)) != EOF) {\n        if (c == ';' || c == '#') {\n            campos[n][tam] = '\\0';\n            n++;\n            tam = 0;\n            if (c == '#') break;\n        } else {\n            campos[n][tam++] = (char)c;\n        }\n    }\n    return n;\n}"
      },
      "clips": [
        {
          "speech": "Primeiro, a leitura com separadores. A função lê um caractere por vez, porque precisa olhar cada baite. Se o caractere é ponto e vírgula ou cerquilha, o campo terminou. Então fechamos o texto com barra zero, passamos ao próximo campo e zeramos o tamanho. Se foi a cerquilha, o registro acabou, e o laço para. Qualquer outro caractere é letra do campo.",
          "durationSeconds": 26,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Separadores",
            "itens": [
              "Um caractere",
              "Fim do campo",
              "Fim do registro",
              "Letra do campo"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Leitura com separadores",
              "nota": "Um caractere por vez",
              "item": 0,
              "linhas": [
                1,
                3
              ]
            },
            {
              "t": 8,
              "pose": "point",
              "text": "O separador acha o fim do campo",
              "nota": "; fecha o campo, # fecha o registro",
              "item": 1,
              "linhas": [
                4,
                7
              ]
            },
            {
              "t": 18.2,
              "pose": "point",
              "text": "A cerquilha encerra o registro",
              "nota": "break sai do laço",
              "item": 2,
              "linhas": [
                8,
                8
              ]
            },
            {
              "t": 22.7,
              "pose": "think",
              "text": "Outro caractere é letra do campo",
              "nota": "Guardado em campos[n][tam++]",
              "item": 3,
              "linhas": [
                10,
                10
              ]
            }
          ],
          "audio": "audio/lendo-e-localizando-registros/s03-c1.mp3",
          "words": "audio/lendo-e-localizando-registros/s03-c1.words.json"
        }
      ],
      "durationSeconds": 26
    },
    {
      "id": "s04",
      "fase": "exemplo",
      "title": "Pulando de prefixo em prefixo",
      "layout": "codigo",
      "body": "Módulo 4 · Localiza o registro n sem ler os dados",
      "visual": {
        "linguagem": "c",
        "trecho": "void localiza(FILE *f, int n) {\n    unsigned short tam;\n    rewind(f);\n    for (int i = 0; i < n; i++) {\n        fread(&tam, sizeof(tam), 1, f);\n        fseek(f, tam, SEEK_CUR);\n    }\n}"
      },
      "clips": [
        {
          "speech": "Com prefixo, a leitura é mais rápida. Esta função posiciona o arquivo no começo do registro ene. Ela volta ao início e repete ene vezes. A cada volta, lê só o prefixo e pula os dados com éfe sik, sem lê-los. O sik cur significa: pule a partir de onde você está.",
          "durationSeconds": 21,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Localização",
            "itens": [
              "Posicionar",
              "Repetir n vezes",
              "Prefixo e salto",
              "SEEK_CUR"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Posicionar no registro n",
              "nota": "Sem ler os dados",
              "item": 0,
              "linhas": [
                1,
                8
              ]
            },
            {
              "t": 7.4,
              "pose": "point",
              "text": "Volta ao início e repete n vezes",
              "nota": "rewind e for",
              "item": 1,
              "linhas": [
                3,
                4
              ]
            },
            {
              "t": 10.7,
              "pose": "point",
              "text": "Lê o prefixo e pula os dados",
              "nota": "fread seguido de fseek",
              "item": 2,
              "linhas": [
                5,
                6
              ]
            },
            {
              "t": 16.2,
              "pose": "think",
              "text": "SEEK_CUR: a partir de agora",
              "nota": "Avança sem ler os dados",
              "item": 3,
              "linhas": [
                6,
                6
              ]
            }
          ],
          "audio": "audio/lendo-e-localizando-registros/s04-c1.mp3",
          "words": "audio/lendo-e-localizando-registros/s04-c1.words.json"
        }
      ],
      "durationSeconds": 21
    },
    {
      "id": "s05",
      "fase": "exemplo",
      "title": "Índice de byte offsets",
      "layout": "codigo",
      "body": "Módulo 4 · Uma varredura monta o índice, um salto lê",
      "visual": {
        "linguagem": "c",
        "trecho": "long indice[3];\nrewind(f);\nfor (int i = 0; i < 3; i++) {\n    unsigned short tam;\n    indice[i] = ftell(f);\n    fread(&tam, sizeof(tam), 1, f);\n    fseek(f, tam, SEEK_CUR);\n}\nfseek(f, indice[1], SEEK_SET);\nle(f, dados);\nprintf(\"registro 1: %s\\n\", dados);"
      },
      "clips": [
        {
          "speech": "O índice evita percorrer toda vez. Uma única varredura percorre o arquivo. Em cada volta, éfe tél anota a posição em que o registro começa. Depois lemos o prefixo e pulamos os dados, como antes. Com o índice pronto, um único éfe sik vai direto ao registro um, sem varrer o arquivo de novo.",
          "durationSeconds": 22,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Índice",
            "itens": [
              "Uma varredura",
              "Anotar a posição",
              "Prefixo e salto",
              "Salto direto"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Montando o índice",
              "nota": "Uma varredura do arquivo",
              "item": 0,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 6,
              "pose": "point",
              "text": "ftell anota onde o registro começa",
              "nota": "indice[i] = ftell(f)",
              "item": 1,
              "linhas": [
                5,
                5
              ]
            },
            {
              "t": 10.7,
              "pose": "point",
              "text": "Lê o prefixo e pula os dados",
              "nota": "Como no algoritmo anterior",
              "item": 2,
              "linhas": [
                6,
                7
              ]
            },
            {
              "t": 15.2,
              "pose": "think",
              "text": "Um salto leva ao registro",
              "nota": "fseek(f, indice[1], SEEK_SET)",
              "item": 3,
              "linhas": [
                9,
                11
              ]
            }
          ],
          "audio": "audio/lendo-e-localizando-registros/s05-c1.mp3",
          "words": "audio/lendo-e-localizando-registros/s05-c1.words.json"
        }
      ],
      "durationSeconds": 22
    },
    {
      "id": "s06",
      "fase": "conceito",
      "title": "Arquivo com prefixos e índice",
      "layout": "diagrama",
      "body": "Módulo 4 · Como o arquivo fica no disco",
      "visual": {
        "figura": "img/prefixo-e-indice.svg",
        "legenda": "Três registros com prefixo de 2 bytes. O índice guarda onde cada um começa: 0, 28 e 57."
      },
      "clips": [
        {
          "speech": "Veja isso no arquivo. Cada registro começa com dois baites de prefixo, em laranja. O primeiro começa no baite zero, o segundo no vinte e oito, o terceiro no cinquenta e sete. Esses números formam o índice, que é pequeno e cabe na memória.",
          "durationSeconds": 17,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Prefixos e índice",
            "itens": [
              "O arquivo",
              "Prefixo",
              "Offsets",
              "Índice"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "O arquivo no disco",
              "nota": "Prefixo e dados, registro a registro",
              "item": 0
            },
            {
              "t": 2.1,
              "pose": "point",
              "text": "Prefixo de 2 bytes",
              "nota": "Diz o tamanho dos dados",
              "item": 1
            },
            {
              "t": 6.8,
              "pose": "point",
              "text": "Começos: 0, 28 e 57",
              "nota": "Cada registro tem o seu offset",
              "item": 2
            },
            {
              "t": 12.9,
              "pose": "think",
              "text": "Índice de byte offsets",
              "nota": "Pequeno e na memória",
              "item": 3
            }
          ],
          "audio": "audio/lendo-e-localizando-registros/s06-c1.mp3",
          "words": "audio/lendo-e-localizando-registros/s06-c1.words.json"
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s07",
      "fase": "exemplo",
      "title": "Calculando os byte offsets",
      "layout": "exemplo-resolvido",
      "body": "Módulo 4 · Exemplo resolvido, passo a passo",
      "visual": {
        "problema": "Os dados dos registros têm 26, 27 e 21 bytes, e cada um tem prefixo de 2 bytes. Onde começa o registro 2?",
        "passos": [
          {
            "titulo": "Registro 0",
            "detalhe": "Começa no byte 0 e ocupa 2 + 26 = 28 bytes"
          },
          {
            "titulo": "Registro 1",
            "detalhe": "Começa no byte 28 e ocupa 2 + 27 = 29 bytes"
          },
          {
            "titulo": "Registro 2",
            "detalhe": "Começa no byte 28 + 29 = 57"
          }
        ],
        "resultado": "Índice de offsets: [0, 28, 57]. Um fseek no byte 57 chega direto ao registro 2."
      },
      "clips": [
        {
          "speech": "Vamos calcular os baites ófset passo a passo. Os dados têm vinte e seis, vinte e sete e vinte e um baites, cada um com prefixo de dois. O registro zero começa no baite zero e ocupa vinte e oito. O registro um começa no vinte e oito e ocupa vinte e nove. Somando, o registro dois começa no baite cinquenta e sete.",
          "durationSeconds": 23,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Offsets",
            "itens": [
              "Os dados",
              "Registro 0",
              "Registro 1",
              "Registro 2"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Calculando os byte offsets",
              "nota": "Prefixo de 2 bytes em cada registro",
              "item": 0
            },
            {
              "t": 9.6,
              "pose": "point",
              "text": "Registro 0: do byte 0 ao 27",
              "nota": "2 + 26 = 28 bytes",
              "item": 1
            },
            {
              "t": 13.7,
              "pose": "point",
              "text": "Registro 1 começa no byte 28",
              "nota": "2 + 27 = 29 bytes",
              "item": 2
            },
            {
              "t": 17.7,
              "pose": "think",
              "text": "Registro 2 começa no byte 57",
              "nota": "28 + 29 = 57",
              "item": 3
            }
          ],
          "audio": "audio/lendo-e-localizando-registros/s07-c1.mp3",
          "words": "audio/lendo-e-localizando-registros/s07-c1.words.json"
        }
      ],
      "durationSeconds": 23
    },
    {
      "id": "s08",
      "fase": "exemplo",
      "title": "Rastreando a leitura do registro 2",
      "layout": "tabela",
      "body": "Módulo 4 · Posição do arquivo a cada passo",
      "visual": {
        "colunas": [
          "Passo",
          "Prefixo lido",
          "Posição depois"
        ],
        "linhas": [
          [
            "Início",
            "—",
            "0"
          ],
          [
            "Pula o registro 0",
            "26",
            "28"
          ],
          [
            "Pula o registro 1",
            "27",
            "57"
          ],
          [
            "Lê o registro 2",
            "21",
            "80"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Agora o rastreamento da leitura do registro dois, sem índice. Lemos o prefixo vinte e seis e pulamos o registro zero. A posição vai para vinte e oito. Lemos vinte e sete e pulamos o registro um. A posição vai para cinquenta e sete. No registro dois, o prefixo é vinte e um, e lemos os dados. O arquivo termina na posição oitenta.",
          "durationSeconds": 26,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Rastreamento",
            "itens": [
              "Início",
              "Pula o 0",
              "Pula o 1",
              "Lê o 2"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Rastreando a leitura sem índice",
              "nota": "Registro 2, passo a passo",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 4.5,
              "pose": "point",
              "text": "Pula o registro 0: posição 28",
              "nota": "26 de dados mais 2 do prefixo",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 11.2,
              "pose": "point",
              "text": "Pula o registro 1: posição 57",
              "nota": "27 de dados mais 2 do prefixo",
              "item": 2,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 17.5,
              "pose": "think",
              "text": "Lê o registro 2: termina em 80",
              "nota": "57 + 2 + 21 = 80",
              "item": 3,
              "linhas": [
                4,
                4
              ]
            }
          ],
          "audio": "audio/lendo-e-localizando-registros/s08-c1.mp3",
          "words": "audio/lendo-e-localizando-registros/s08-c1.words.json"
        }
      ],
      "durationSeconds": 26
    },
    {
      "id": "s09",
      "fase": "pratica",
      "title": "Ordene a localização do registro",
      "layout": "ordenar",
      "body": "Módulo 4 · Exercício 2: ordene os passos",
      "visual": {
        "pergunta": "Coloque em ordem os passos para localizar o registro n sem índice:",
        "itens": [
          "Voltar ao início do arquivo",
          "Ler o prefixo do registro",
          "Pular os dados com fseek",
          "Repetir até o registro n e ler"
        ]
      },
      "clips": [
        {
          "speech": "Exercício dois. Monte a sequência para localizar o registro ene sem índice. Clique nos passos na ordem certa. Eu espero você responder.",
          "durationSeconds": 12,
          "avatarLive": true,
          "card": {
            "titulo": "Exercício 2",
            "itens": [
              "Ordenar os passos",
              "Aguardando"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Exercício 2: ordene os passos",
              "nota": "Clique nos passos na ordem",
              "item": 0
            },
            {
              "t": 8.9,
              "pose": "think",
              "text": "Pausa para responder",
              "nota": "Aguardo a sua escolha",
              "item": 1
            }
          ],
          "pausa": true,
          "audio": "audio/lendo-e-localizando-registros/s09-c1.mp3",
          "words": "audio/lendo-e-localizando-registros/s09-c1.words.json"
        },
        {
          "speech": "Muito bem. Primeiro voltamos ao início do arquivo. Depois lemos só o prefixo, que diz o tamanho. Então pulamos os dados e repetimos até o registro ene. Só no último passo lemos os dados.",
          "durationSeconds": 15,
          "avatarLive": true,
          "card": {
            "titulo": "Correção comentada",
            "itens": [
              "Voltar ao início",
              "Ler e pular",
              "Ler o registro"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Ordem validada",
              "nota": "Começa no início do arquivo",
              "item": 0
            },
            {
              "t": 4.4,
              "pose": "point",
              "text": "Prefixo antes dos dados",
              "nota": "O prefixo diz quanto pular",
              "item": 1
            },
            {
              "t": 12.2,
              "pose": "think",
              "text": "Dados só no último passo",
              "nota": "Até chegar ao registro n",
              "item": 2
            }
          ],
          "audio": "audio/lendo-e-localizando-registros/s09-c2.mp3",
          "words": "audio/lendo-e-localizando-registros/s09-c2.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: o Clipe 1 pausa no desafio e o Clipe 2 comenta a solução.",
      "durationSeconds": 27
    },
    {
      "id": "s10",
      "fase": "conceito",
      "title": "Atualizar e remover é mais difícil",
      "layout": "conceito",
      "body": "Módulo 4 · Atualização e remoção",
      "visual": {
        "pontos": [
          "Registro maior: vai para o fim, o antigo é removido",
          "Registro menor: cabe, mas sobra um pedaço",
          "Remoção deixa um buraco de tamanho variável",
          "Reaproveitar buracos: próximo tópico"
        ]
      },
      "clips": [
        {
          "speech": "Se o registro ficar maior, talvez não caiba no lugar antigo. Então gravamos o novo no fim do arquivo e marcamos o antigo como removido. Se ficar menor, cabe, mas sobra um pedaço de espaço. Ao remover, o buraco tem o tamanho do registro, que varia. Reaproveitar esses buracos é o assunto do próximo tópico.",
          "durationSeconds": 23,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Atualizar e remover",
            "itens": [
              "Atualizar",
              "Fica maior",
              "Fica menor",
              "Remover"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Se ficar maior, talvez não caiba",
              "nota": "Atualizar muda o tamanho",
              "item": 1
            },
            {
              "t": 4.4,
              "pose": "point",
              "text": "Novo no fim, antigo removido",
              "nota": "O antigo é marcado como removido",
              "item": 1
            },
            {
              "t": 9.4,
              "pose": "point",
              "text": "Menor: cabe e sobra um pedaço",
              "nota": "Fica espaço desperdiçado",
              "item": 2
            },
            {
              "t": 13.7,
              "pose": "point",
              "text": "Remoção deixa buraco variável",
              "nota": "Reaproveitar é o próximo tópico",
              "item": 3
            }
          ],
          "audio": "audio/lendo-e-localizando-registros/s10-c1.mp3",
          "words": "audio/lendo-e-localizando-registros/s10-c1.words.json"
        }
      ],
      "durationSeconds": 23
    },
    {
      "id": "s11",
      "fase": "pratica",
      "title": "Em que byte começa o registro 2?",
      "layout": "quiz",
      "body": "Módulo 6 · Exercício 3: calcule o byte offset",
      "visual": {
        "pergunta": "Os dados de três registros têm 10, 20 e 30 bytes, cada um com prefixo de 2 bytes. Em que byte começa o registro 2?",
        "opcoes": [
          {
            "texto": "No byte 30",
            "correta": false,
            "feedback": "Faltou somar os prefixos: 10 + 20 ignora os 2 bytes de cada registro."
          },
          {
            "texto": "No byte 32",
            "correta": false,
            "feedback": "Você contou só um prefixo. Cada registro anterior tem o seu."
          },
          {
            "texto": "No byte 34",
            "correta": true,
            "feedback": "Correto! O registro 0 ocupa 12 bytes, o registro 1 ocupa 22, e 12 + 22 = 34."
          },
          {
            "texto": "No byte 36",
            "correta": false,
            "feedback": "36 é onde ficam os dados do registro 2, depois do prefixo dele. O registro começa antes, no prefixo."
          }
        ],
        "dica": "O registro 2 começa depois dos registros 0 e 1 inteiros, com prefixo.",
        "explicacao": "Offset do registro 2 = (2 + 10) + (2 + 20) = 34."
      },
      "clips": [
        {
          "speech": "Exercício três, para fechar. Os dados de três registros têm dez, vinte e trinta baites, cada um com prefixo de dois. Em que baite começa o registro dois? Responda no slide. Eu espero você.",
          "durationSeconds": 16,
          "avatarLive": true,
          "card": {
            "titulo": "Exercício 3",
            "itens": [
              "Calcular o offset",
              "Aguardando"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Exercício 3: calcule o offset",
              "nota": "Some registros inteiros, com prefixo",
              "item": 0
            },
            {
              "t": 12.2,
              "pose": "think",
              "text": "Pausa para responder",
              "nota": "Aguardo a sua escolha",
              "item": 1
            }
          ],
          "pausa": true,
          "audio": "audio/lendo-e-localizando-registros/s11-c1.mp3",
          "words": "audio/lendo-e-localizando-registros/s11-c1.words.json"
        },
        {
          "speech": "O certo é trinta e quatro. O registro zero ocupa doze baites, e o registro um ocupa vinte e dois. Doze mais vinte e dois dá trinta e quatro. Quem respondeu trinta esqueceu os prefixos.",
          "durationSeconds": 14,
          "avatarLive": true,
          "card": {
            "titulo": "Correção comentada",
            "itens": [
              "Resposta 34",
              "12 + 22",
              "Prefixos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Resposta: byte 34",
              "nota": "Cada registro entra com o prefixo",
              "item": 0
            },
            {
              "t": 2.1,
              "pose": "point",
              "text": "12 + 22 = 34",
              "nota": "Registros 0 e 1, inteiros",
              "item": 1
            },
            {
              "t": 10.4,
              "pose": "think",
              "text": "Não esqueça os prefixos",
              "nota": "30 ignora 2 bytes por registro",
              "item": 2
            }
          ],
          "audio": "audio/lendo-e-localizando-registros/s11-c2.mp3",
          "words": "audio/lendo-e-localizando-registros/s11-c2.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: o Clipe 1 pausa no exercício e o Clipe 2 comenta a resposta.",
      "durationSeconds": 30
    }
  ]
}
```
