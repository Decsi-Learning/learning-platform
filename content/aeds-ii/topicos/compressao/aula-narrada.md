```aula-narrada
{
  "tema": "Run-Length Encoding em AEDS 2",
  "config": {
    "personagem": "Professor AEDS 2",
    "arquitetura": "avatarLive",
    "maxSlides": 30,
    "charsPorSegundo": 14.5,
    "glossarioPronuncia": {
      "AEDS 2": "AEDS dois",
      "RLE": "érre éle i",
      "O(n)": "ó de ene",
      "O(1)": "ó de um"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "Quando repetir ajuda?",
      "layout": "gancho",
      "body": "Módulo 1 · Contextualização em AEDS 2",
      "visual": {
        "cenario": "Uma imagem bitmap pode conter grandes áreas com a mesma cor. Guardar cada símbolo repetido separadamente desperdiça espaço.",
        "objetivos": [
          "Identificar corridas de símbolos",
          "Codificar e decodificar com RLE",
          "Avaliar quando a saída encolhe ou cresce"
        ]
      },
      "clips": [
        {
          "speech": "Imagine uma imagem com uma longa faixa da mesma cor. Em vez de registrar cada ponto separadamente, podemos guardar a cor e quantas vezes ela se repete. Essa ideia simples é a base do RLE.",
          "durationSeconds": 14,
          "avatarLive": true,
          "audio": "audio/s01-c1.mp3",
          "words": "audio/s01-c1.words.json",
          "card": {
            "titulo": "A ideia do RLE",
            "itens": [
              "Repetições",
              "Contagem",
              "Economia possível"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Uma faixa, uma cor",
              "nota": "Pense em pixels repetidos",
              "item": 0
            },
            {
              "t": 5,
              "pose": "point",
              "text": "Guardar a quantidade",
              "nota": "Contagem mais símbolo",
              "item": 1
            },
            {
              "t": 10,
              "pose": "think",
              "text": "Nem sempre encolhe",
              "nota": "Vamos medir o resultado",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s02",
      "fase": "previo",
      "title": "O que você vai aprender",
      "layout": "abertura",
      "body": "Módulo 1 · Objetivos da aula",
      "visual": {
        "topicos": [
          "Definir uma corrida maximal",
          "Representar corridas como pares",
          "Recuperar a entrada original",
          "Calcular a taxa de compressão"
        ]
      },
      "conexao": {
        "texto": "A aula parte da leitura sequencial de símbolos e acompanha a codificação até a análise do resultado."
      },
      "clips": [
        {
          "speech": "Nesta aula, vamos reconhecer grupos consecutivos iguais, transformá-los em pares de contagem e símbolo, e depois reconstruir a entrada. Também vamos calcular a taxa para descobrir se houve compressão ou expansão.",
          "durationSeconds": 14,
          "avatarLive": true,
          "audio": "audio/s02-c1.mp3",
          "words": "audio/s02-c1.words.json",
          "card": {
            "titulo": "Percurso da aula",
            "itens": [
              "Reconhecer",
              "Codificar",
              "Medir"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Encontrar corridas",
              "nota": "Símbolos iguais lado a lado",
              "item": 0
            },
            {
              "t": 5.5,
              "pose": "point",
              "text": "Converter em pares",
              "nota": "Contagem e símbolo",
              "item": 1
            },
            {
              "t": 11,
              "pose": "think",
              "text": "Conferir o tamanho",
              "nota": "Taxa menor ou maior que um",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s03",
      "fase": "conceito",
      "title": "O que é RLE?",
      "layout": "definicao",
      "body": "Módulo 2 · Fundamentação conceitual",
      "visual": {
        "termo": "Run-Length Encoding (RLE)",
        "definicao": "Substitui cada sequência maximal de símbolos iguais por um par: contagem e símbolo.",
        "exemplo": "AAAABBBCCD → (4,A) (3,B) (2,C) (1,D)",
        "contraexemplo": "Não agrupa símbolos iguais separados por outros símbolos."
      },
      "glossario": {
        "Corrida": "Sequência consecutiva maximal de um mesmo símbolo."
      },
      "clips": [
        {
          "speech": "RLE significa codificação por comprimento de corrida. Uma corrida reúne símbolos iguais que aparecem consecutivamente. O algoritmo troca cada corrida pelo seu tamanho e pelo símbolo que a forma.",
          "durationSeconds": 14,
          "avatarLive": true,
          "audio": "audio/s03-c1.mp3",
          "words": "audio/s03-c1.words.json",
          "card": {
            "titulo": "Definição de RLE",
            "itens": [
              "Corrida maximal",
              "Contagem",
              "Símbolo"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Run-Length Encoding",
              "nota": "Codificação por corrida",
              "item": 0
            },
            {
              "t": 5,
              "pose": "point",
              "text": "Consecutivos e iguais",
              "nota": "A corrida termina na mudança",
              "item": 1
            },
            {
              "t": 9.5,
              "pose": "point",
              "text": "Um par por corrida",
              "nota": "Quantidade mais símbolo",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s04",
      "fase": "conceito",
      "title": "Como medir a compressão",
      "layout": "conceito",
      "body": "Módulo 2 · Taxa e economia",
      "visual": {
        "pontos": [
          "Taxa = tamanho comprimido ÷ tamanho original",
          "Economia = 1 − taxa de compressão",
          "Taxa menor que 1: redução",
          "Taxa maior que 1: expansão"
        ]
      },
      "clips": [
        {
          "speech": "Para comparar a saída com a entrada, dividimos o tamanho comprimido pelo tamanho original. Uma taxa abaixo de um indica redução. Acima de um, o resultado ficou maior.",
          "durationSeconds": 12,
          "avatarLive": true,
          "audio": "audio/s04-c1.mp3",
          "words": "audio/s04-c1.words.json",
          "card": {
            "titulo": "Medir o resultado",
            "itens": [
              "Tamanho comprimido",
              "Tamanho original",
              "Interpretar a taxa"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Comprimido sobre original",
              "nota": "Use a mesma unidade",
              "item": 0
            },
            {
              "t": 4.5,
              "pose": "think",
              "text": "Abaixo de um",
              "nota": "O resultado encolheu",
              "item": 1
            },
            {
              "t": 8.5,
              "pose": "point",
              "text": "Acima de um",
              "nota": "O resultado expandiu",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 12
    },
    {
      "id": "s05",
      "fase": "conceito",
      "title": "A corrida precisa ser maximal",
      "layout": "exemplo-resolvido",
      "body": "Módulo 2 · Identificação das sequências",
      "visual": {
        "problema": "Na entrada AAAABBBCCD, onde começa e termina cada corrida?",
        "passos": [
          {
            "titulo": "Quatro A",
            "detalhe": "A sequência de A termina quando aparece B.",
            "resultado": "(4, A)"
          },
          {
            "titulo": "Três B",
            "detalhe": "A sequência de B termina quando aparece C.",
            "resultado": "(3, B)"
          },
          {
            "titulo": "Dois C e um D",
            "detalhe": "Cada mudança inicia uma nova corrida.",
            "resultado": "(2, C), (1, D)"
          }
        ],
        "resultado": "Cada corrida é a maior sequência consecutiva possível do mesmo símbolo."
      },
      "clips": [
        {
          "speech": "A corrida não para no meio de símbolos iguais. Ela só termina quando encontramos outro símbolo ou chegamos ao fim da entrada. Por isso, contamos quatro A, depois três B, dois C e um D.",
          "durationSeconds": 14,
          "avatarLive": true,
          "audio": "audio/s05-c1.mp3",
          "words": "audio/s05-c1.words.json",
          "card": {
            "titulo": "Encontrar cada corrida",
            "itens": [
              "A até B",
              "B até C",
              "C até o fim"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A corrida de A",
              "nota": "Termina quando surge B",
              "item": 0
            },
            {
              "t": 5,
              "pose": "point",
              "text": "Depois vem a corrida de B",
              "nota": "Termina quando surge C",
              "item": 1
            },
            {
              "t": 10.5,
              "pose": "point",
              "text": "C e D fecham a entrada",
              "nota": "D forma uma corrida unitária",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s06",
      "fase": "conceito",
      "title": "RLE não reduz todas as entradas",
      "layout": "definicao",
      "body": "Módulo 2 · Limites da compressão sem perdas",
      "visual": {
        "termo": "Limite universal",
        "definicao": "Nenhum algoritmo sem perdas consegue comprimir todas as entradas possíveis.",
        "exemplo": "Algumas entradas podem encolher, permanecer do mesmo tamanho ou crescer.",
        "contraexemplo": "RLE não garante uma saída menor para qualquer sequência."
      },
      "clips": [
        {
          "speech": "Compressão sem perdas preserva todos os dados, mas isso não significa que toda entrada ficará menor. Se algumas entradas encolhem, outras precisam permanecer iguais ou crescer.",
          "durationSeconds": 12,
          "avatarLive": true,
          "audio": "audio/s06-c1.mp3",
          "words": "audio/s06-c1.words.json",
          "card": {
            "titulo": "Limite importante",
            "itens": [
              "Sem perda",
              "Nem sempre menor",
              "Medir a saída"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Preservar os dados",
              "nota": "A recuperação deve ser exata",
              "item": 0
            },
            {
              "t": 5,
              "pose": "point",
              "text": "Não há redução garantida",
              "nota": "Entradas podem crescer",
              "item": 1
            },
            {
              "t": 9.5,
              "pose": "point",
              "text": "Calcule a taxa",
              "nota": "Não suponha que comprimiu",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 12
    },
    {
      "id": "s07",
      "fase": "conceito",
      "title": "Do texto aos pares",
      "layout": "diagrama",
      "body": "Módulo 3 · Representação das corridas",
      "visual": {
        "figura": "../img-Top10/rle-exemplo.svg",
        "legenda": "A entrada AAAABBBCCD é agrupada em quatro corridas e representada por pares de contagem e símbolo."
      },
      "clips": [
        {
          "speech": "A figura acompanha a entrada da esquerda para a direita. Cada bloco de símbolos iguais vira um par. Ao final, temos quatro pares que descrevem a mesma sequência sem descartar informação.",
          "durationSeconds": 13,
          "avatarLive": true,
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json",
          "card": {
            "titulo": "Representação RLE",
            "itens": [
              "Entrada",
              "Corridas",
              "Pares"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Leia a entrada",
              "nota": "AAAABBBCCD",
              "item": 0
            },
            {
              "t": 4.5,
              "pose": "point",
              "text": "Agrupe os iguais",
              "nota": "Sem saltar símbolos",
              "item": 1
            },
            {
              "t": 9,
              "pose": "wave",
              "text": "Registre cada par",
              "nota": "Contagem e símbolo",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 13
    },
    {
      "id": "s08",
      "fase": "conceito",
      "title": "Cada corrida gera um par",
      "layout": "comparativo",
      "body": "Módulo 3 · Associação entre entrada e saída",
      "visual": {
        "colunas": [
          "Corrida",
          "Par",
          "Texto ilustrativo"
        ],
        "linhas": [
          [
            "AAAA",
            "(4, A)",
            "4A"
          ],
          [
            "BBB",
            "(3, B)",
            "3B"
          ],
          [
            "CC",
            "(2, C)",
            "2C"
          ],
          [
            "D",
            "(1, D)",
            "1D"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Cada linha associa uma corrida da entrada ao par correspondente. A notação textual junta os dois campos para facilitar a leitura. A saída completa fica quatro A, três B, dois C e um D.",
          "durationSeconds": 14,
          "avatarLive": true,
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json",
          "card": {
            "titulo": "Corrida para par",
            "itens": [
              "Símbolo repetido",
              "Contagem",
              "Saída"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Primeira corrida",
              "nota": "AAAA vira (4, A)",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 5.5,
              "pose": "point",
              "text": "O par registra a quantidade",
              "nota": "Depois vem o símbolo",
              "item": 1,
              "linhas": [
                1,
                4
              ]
            },
            {
              "t": 11,
              "pose": "wave",
              "text": "Junte os quatro pares",
              "nota": "4A3B2C1D",
              "item": 2,
              "linhas": [
                1,
                4
              ]
            }
          ]
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s09",
      "fase": "conceito",
      "title": "O par mantém a informação",
      "layout": "conceito",
      "body": "Módulo 3 · Contagem e símbolo são inseparáveis",
      "visual": {
        "pontos": [
          "A contagem informa quantas repetições reconstruir",
          "O símbolo informa qual valor repetir",
          "A ordem dos pares acompanha a entrada",
          "Cada símbolo original pode ser recuperado"
        ]
      },
      "clips": [
        {
          "speech": "Para reconstruir a entrada, precisamos dos dois campos do par. A contagem diz quantas vezes repetir. O símbolo diz qual valor escrever. Mantemos também a ordem em que as corridas apareceram.",
          "durationSeconds": 13,
          "avatarLive": true,
          "audio": "audio/s09-c1.mp3",
          "words": "audio/s09-c1.words.json",
          "card": {
            "titulo": "Preservar a informação",
            "itens": [
              "Quantidade",
              "Valor",
              "Ordem"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A contagem controla repetições",
              "nota": "Quantas vezes escrever",
              "item": 0
            },
            {
              "t": 5,
              "pose": "point",
              "text": "O símbolo identifica o valor",
              "nota": "Qual caractere recuperar",
              "item": 1
            },
            {
              "t": 10,
              "pose": "think",
              "text": "A ordem não muda",
              "nota": "Reconstrução sem perdas",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 13
    },
    {
      "id": "s10",
      "fase": "conceito",
      "title": "Codificar é contar e avançar",
      "layout": "processo",
      "body": "Módulo 4 · Lógica da codificação",
      "visual": {
        "etapas": [
          {
            "titulo": "1. Iniciar na próxima posição",
            "detalhe": "O símbolo atual inicia uma nova corrida."
          },
          {
            "titulo": "2. Contar iguais consecutivos",
            "detalhe": "Pare ao encontrar outro símbolo ou o fim da entrada."
          },
          {
            "titulo": "3. Emitir o par",
            "detalhe": "Registre a contagem e o símbolo da corrida."
          },
          {
            "titulo": "4. Avançar pela corrida",
            "detalhe": "Continue no primeiro símbolo ainda não processado."
          }
        ]
      },
      "clips": [
        {
          "speech": "A codificação percorre a entrada em ordem. A cada posição inicial, conta os símbolos iguais seguintes, emite um par e avança exatamente o tamanho da corrida. Assim, nenhum símbolo é processado duas vezes.",
          "durationSeconds": 15,
          "avatarLive": true,
          "audio": "audio/s10-c1.mp3",
          "words": "audio/s10-c1.words.json",
          "card": {
            "titulo": "Algoritmo de codificação",
            "itens": [
              "Começar",
              "Contar",
              "Emitir e avançar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Inicie a corrida",
              "nota": "Símbolo atual",
              "item": 0
            },
            {
              "t": 5,
              "pose": "think",
              "text": "Conte até a mudança",
              "nota": "Ou até o fim",
              "item": 1
            },
            {
              "t": 10.5,
              "pose": "point",
              "text": "Emita e avance",
              "nota": "Não recontar símbolos",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s11",
      "fase": "conceito",
      "title": "Decodificar é repetir",
      "layout": "processo",
      "body": "Módulo 4 · Lógica da reconstrução",
      "visual": {
        "etapas": [
          {
            "titulo": "1. Ler o próximo par",
            "detalhe": "Obtenha a contagem e o símbolo."
          },
          {
            "titulo": "2. Repetir o símbolo",
            "detalhe": "Escreva-o o número de vezes indicado."
          },
          {
            "titulo": "3. Preservar a sequência",
            "detalhe": "Processe os pares na ordem recebida."
          },
          {
            "titulo": "4. Conferir o resultado",
            "detalhe": "A sequência reconstruída deve ser a entrada original."
          }
        ]
      },
      "clips": [
        {
          "speech": "A decodificação faz o caminho inverso. Para cada par, repetimos o símbolo de acordo com a contagem e concatenamos os resultados na ordem original. A sequência reconstruída recupera os dados sem perdas.",
          "durationSeconds": 14,
          "avatarLive": true,
          "audio": "audio/s11-c1.mp3",
          "words": "audio/s11-c1.words.json",
          "card": {
            "titulo": "Algoritmo de decodificação",
            "itens": [
              "Ler o par",
              "Repetir",
              "Concatenar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Leia contagem e símbolo",
              "nota": "Um par por vez",
              "item": 0
            },
            {
              "t": 5,
              "pose": "point",
              "text": "Repita conforme a contagem",
              "nota": "Reconstrua a corrida",
              "item": 1
            },
            {
              "t": 10,
              "pose": "wave",
              "text": "Mantenha a ordem",
              "nota": "Entrada recuperada",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s12",
      "fase": "conceito",
      "title": "Uma ocorrência também conta",
      "layout": "definicao",
      "body": "Módulo 4 · Caso de borda: corrida unitária",
      "visual": {
        "termo": "Corrida de tamanho um",
        "definicao": "Um símbolo sem repetição consecutiva ainda forma uma corrida e gera um par.",
        "exemplo": "D → (1, D)",
        "contraexemplo": "Não descarte a contagem um só porque o símbolo apareceu uma vez."
      },
      "clips": [
        {
          "speech": "Uma corrida pode ter tamanho um. No exemplo, o D aparece uma vez e ainda precisa ser registrado como um D. Ignorar esse par faria a decodificação perder o símbolo.",
          "durationSeconds": 11,
          "avatarLive": true,
          "audio": "audio/s12-c1.mp3",
          "words": "audio/s12-c1.words.json",
          "card": {
            "titulo": "Caso unitário",
            "itens": [
              "Um D",
              "Contagem um",
              "Não omitir"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "D também é uma corrida",
              "nota": "Um único símbolo",
              "item": 0
            },
            {
              "t": 4.5,
              "pose": "point",
              "text": "Registre (1, D)",
              "nota": "Contagem igual a um",
              "item": 1
            },
            {
              "t": 8.5,
              "pose": "think",
              "text": "Não descarte o par",
              "nota": "Ele preserva a entrada",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 11
    },
    {
      "id": "s13",
      "fase": "exemplo",
      "title": "Codificação em C",
      "layout": "codigo",
      "body": "Módulo 5 · Percorrer e registrar cada corrida",
      "visual": {
        "linguagem": "c",
        "trecho": "size_t rle_encode(const unsigned char *in, size_t n,\n                  unsigned char *symbols, size_t *counts) {\n    size_t i = 0, runs = 0;\n    while (i < n) {\n        size_t count = 1;\n        while (i + count < n && in[i + count] == in[i])\n            count++;\n        symbols[runs] = in[i];\n        counts[runs++] = count;\n        i += count;\n    }\n    return runs;\n}",
        "explicacao": "Requer <stddef.h>; usa vetores paralelos como representação lógica dos pares. Não define a serialização do fluxo nem mede bytes comprimidos. O chamador reserva até n pares."
      },
      "clips": [
        {
          "speech": "A função recebe a entrada e grava símbolos e contagens em vetores paralelos. O laço interno mede uma corrida. Depois, a função registra o par, avança pelo grupo e retorna o total de corridas.",
          "durationSeconds": 14,
          "avatarLive": true,
          "audio": "audio/s13-c1.mp3",
          "words": "audio/s13-c1.words.json",
          "card": {
            "titulo": "RLE em C",
            "itens": [
              "Contar a corrida",
              "Gravar o par",
              "Avançar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "O laço externo inicia",
              "nota": "Cada iteração começa uma corrida",
              "item": 0,
              "linhas": [
                3,
                5
              ]
            },
            {
              "t": 5.5,
              "pose": "point",
              "text": "O laço interno conta",
              "nota": "Compara símbolos consecutivos",
              "item": 0,
              "linhas": [
                5,
                8
              ]
            },
            {
              "t": 11.5,
              "pose": "think",
              "text": "Registre e avance",
              "nota": "Retorne o número de pares",
              "item": 1,
              "linhas": [
                9,
                13
              ]
            }
          ]
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s14",
      "fase": "exemplo",
      "title": "Decodificação em C",
      "layout": "codigo",
      "body": "Módulo 5 · Expandir cada par na saída",
      "visual": {
        "linguagem": "c",
        "trecho": "void rle_decode(const unsigned char *symbols,\n                const size_t *counts, size_t runs,\n                unsigned char *out) {\n    size_t pos = 0;\n    for (size_t r = 0; r < runs; r++) {\n        for (size_t k = 0; k < counts[r]; k++)\n            out[pos++] = symbols[r];\n    }\n}",
        "explicacao": "Requer <stddef.h>; out deve comportar a soma das contagens antes da reconstrução."
      },
      "clips": [
        {
          "speech": "Na decodificação, o laço externo percorre os pares. O laço interno escreve o símbolo tantas vezes quanto a contagem informa. A saída precisa ter espaço para todos os símbolos reconstruídos.",
          "durationSeconds": 14,
          "avatarLive": true,
          "audio": "audio/s14-c1.mp3",
          "words": "audio/s14-c1.words.json",
          "card": {
            "titulo": "RLE reverso em C",
            "itens": [
              "Percorrer os pares",
              "Repetir o símbolo",
              "Reservar a saída"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Um par por iteração externa",
              "nota": "symbols[r] e counts[r]",
              "item": 0,
              "linhas": [
                1,
                5
              ]
            },
            {
              "t": 5,
              "pose": "point",
              "text": "Repetir a quantidade",
              "nota": "Laço interno",
              "item": 1,
              "linhas": [
                5,
                7
              ]
            },
            {
              "t": 10,
              "pose": "think",
              "text": "A saída precisa caber",
              "nota": "Espaço para a soma",
              "item": 2,
              "linhas": [
                3,
                8
              ]
            }
          ]
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s15",
      "fase": "exemplo",
      "title": "Custo linear, saída variável",
      "layout": "comparativo",
      "body": "Módulo 5 · Complexidade e tamanho resultante",
      "visual": {
        "colunas": [
          "Operação",
          "Tempo",
          "O que percorre"
        ],
        "linhas": [
          [
            "Codificar",
            "O(n)",
            "Símbolos de entrada"
          ],
          [
            "Decodificar",
            "O(n)",
            "Símbolos reconstruídos"
          ],
          [
            "Saída codificada",
            "Depende",
            "Quantidade de corridas"
          ],
          [
            "Resultado",
            "Taxa < 1 ou > 1",
            "Padrão da entrada"
          ]
        ]
      },
      "clips": [
        {
          "speech": "A codificação examina cada símbolo da entrada uma vez, então seu custo é linear. A decodificação escreve os símbolos recuperados. Já o tamanho comprimido depende de quantas corridas existem.",
          "durationSeconds": 13,
          "avatarLive": true,
          "audio": "audio/s15-c1.mp3",
          "words": "audio/s15-c1.words.json",
          "card": {
            "titulo": "Custo e resultado",
            "itens": [
              "Codificação",
              "Decodificação",
              "Tamanho variável"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Uma passagem pela entrada",
              "nota": "Tempo linear O(n)",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 5,
              "pose": "point",
              "text": "Reconstrua os símbolos",
              "nota": "Tempo linear no resultado",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 10,
              "pose": "think",
              "text": "Corridas definem o tamanho",
              "nota": "Compare entrada e saída",
              "item": 2,
              "linhas": [
                3,
                4
              ]
            }
          ]
        }
      ],
      "durationSeconds": 13
    },
    {
      "id": "s16",
      "fase": "exemplo",
      "title": "Rastreie AAAABBBCCD",
      "layout": "exemplo-resolvido",
      "body": "Módulo 6 · Demonstração progressiva",
      "visual": {
        "problema": "Codifique AAAABBBCCD em pares (contagem, símbolo).",
        "passos": [
          {
            "titulo": "Comece no índice zero",
            "detalhe": "Conte os A consecutivos.",
            "resultado": "(4, A)"
          },
          {
            "titulo": "Avance quatro posições",
            "detalhe": "A próxima corrida começa no índice quatro.",
            "resultado": "(3, B)"
          },
          {
            "titulo": "Continue no índice sete",
            "detalhe": "Conte C e depois D.",
            "resultado": "(2, C), (1, D)"
          }
        ],
        "resultado": "Os pares são (4,A), (3,B), (2,C), (1,D)."
      },
      "clips": [
        {
          "speech": "Começamos no índice zero e encontramos quatro A. Avançamos quatro posições até os B, contamos três e seguimos. Depois contamos dois C e um D. Cada avanço começa exatamente onde a corrida anterior terminou.",
          "durationSeconds": 15,
          "avatarLive": true,
          "audio": "audio/s16-c1.mp3",
          "words": "audio/s16-c1.words.json",
          "card": {
            "titulo": "Rastreamento RLE",
            "itens": [
              "Quatro A",
              "Três B",
              "Dois C e um D"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Índice zero",
              "nota": "Emita (4, A)",
              "item": 0
            },
            {
              "t": 5.5,
              "pose": "point",
              "text": "Avance até o B",
              "nota": "Emita (3, B)",
              "item": 1
            },
            {
              "t": 11,
              "pose": "wave",
              "text": "Feche com C e D",
              "nota": "Emita (2, C) e (1, D)",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s17",
      "fase": "exemplo",
      "title": "Uma corrida reduz a notação",
      "layout": "exemplo-resolvido",
      "body": "Módulo 6 · Melhor caso ilustrativo",
      "visual": {
        "problema": "Considere oito A consecutivos: AAAAAAAA.",
        "passos": [
          {
            "titulo": "Uma corrida",
            "detalhe": "Todos os símbolos são iguais e consecutivos.",
            "resultado": "8 A"
          },
          {
            "titulo": "Uma representação",
            "detalhe": "Um par substitui os oito símbolos.",
            "resultado": "(8, A)"
          },
          {
            "titulo": "Compare os tamanhos",
            "detalhe": "Na notação textual simplificada: dois caracteres para oito.",
            "resultado": "Taxa ilustrativa = 2/8 = 0,25; não é tamanho de arquivo."
          }
        ],
        "resultado": "A notação simplificada encolhe; o tamanho real depende da serialização."
      },
      "clips": [
        {
          "speech": "Quando os oito símbolos são A, uma única corrida vira um par. Na notação simplificada, são dois caracteres para oito, taxa zero vírgula vinte e cinco. O tamanho real depende de como o formato armazena os campos.",
          "durationSeconds": 15,
          "avatarLive": true,
          "audio": "audio/s17-c1.mp3",
          "words": "audio/s17-c1.words.json",
          "card": {
            "titulo": "Corrida longa",
            "itens": [
              "Oito A",
              "Um par",
              "Taxa abaixo de um"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Uma corrida de oito",
              "nota": "AAAAAAAA",
              "item": 0
            },
            {
              "t": 4.4,
              "pose": "point",
              "text": "Vira um par",
              "nota": "(8, A)",
              "item": 1
            },
            {
              "t": 10.72,
              "pose": "wave",
              "text": "A saída ficou menor",
              "nota": "Taxa ilustrativa: 0,25",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s18",
      "fase": "exemplo",
      "title": "Sem repetições, pode expandir",
      "layout": "exemplo-resolvido",
      "body": "Módulo 6 · Pior caso ilustrativo",
      "visual": {
        "problema": "Codifique ABCD, em que nenhum símbolo se repete consecutivamente.",
        "passos": [
          {
            "titulo": "Cada símbolo inicia corrida",
            "detalhe": "A, B, C e D aparecem isolados.",
            "resultado": "(1,A), (1,B), (1,C), (1,D)"
          },
          {
            "titulo": "Cada corrida gera um par",
            "detalhe": "A contagem um também precisa ser armazenada.",
            "resultado": "1A1B1C1D"
          },
          {
            "titulo": "Compare os tamanhos",
            "detalhe": "Quatro símbolos viram oito na notação ilustrativa.",
            "resultado": "Taxa = 8/4 = 2"
          }
        ],
        "resultado": "Na notação simplificada, a saída dobra; o tamanho real depende da serialização."
      },
      "clips": [
        {
          "speech": "Agora, cada símbolo de ABCD forma uma corrida e emitimos quatro pares. Na notação simplificada, são oito caracteres para quatro, taxa dois. Para um arquivo real, a taxa depende da serialização dos pares.",
          "durationSeconds": 15,
          "avatarLive": true,
          "audio": "audio/s18-c1.mp3",
          "words": "audio/s18-c1.words.json",
          "card": {
            "titulo": "Entrada sem repetição",
            "itens": [
              "Quatro corridas",
              "Quatro pares",
              "Taxa acima de um"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Nenhum símbolo se repete",
              "nota": "A, B, C e D",
              "item": 0
            },
            {
              "t": 5.12,
              "pose": "point",
              "text": "Quatro pares unitários",
              "nota": "Cada contagem vale um",
              "item": 1
            },
            {
              "t": 10.56,
              "pose": "think",
              "text": "A saída dobrou",
              "nota": "Taxa ilustrativa: 2",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s19",
      "fase": "pratica",
      "title": "Confira sua compreensão",
      "layout": "quiz",
      "body": "Módulo 6 · Verificação final",
      "visual": {
        "pergunta": "Ao codificar ABCDEFGH com RLE, qual resultado descreve corretamente o tamanho da saída na notação de pares?",
        "opcoes": [
          {
            "texto": "A saída dobra: cada símbolo gera um par com contagem um.",
            "correta": true,
            "feedback": "Correto. Sem símbolos iguais consecutivos, são gerados oito pares para oito símbolos."
          },
          {
            "texto": "A saída fica com metade do tamanho porque RLE sempre comprime.",
            "correta": false,
            "feedback": "RLE não comprime todas as entradas; sem repetições, cada símbolo gera um par."
          },
          {
            "texto": "A saída mantém exatamente o tamanho original.",
            "correta": false,
            "feedback": "Na notação de pares, cada ocorrência isolada precisa de uma contagem e de um símbolo."
          }
        ],
        "dica": "Separe a entrada em corridas consecutivas e conte quantos pares cada uma produz.",
        "explicacao": "Cada símbolo forma uma corrida de tamanho um. Oito símbolos geram oito pares, resultando no dobro do tamanho nesta representação."
      },
      "clips": [
        {
          "speech": "Pause a aula e escolha a alternativa. Separe mentalmente a entrada em corridas consecutivas. Depois, conte quantos campos são emitidos para cada símbolo isolado.",
          "durationSeconds": 12,
          "pausa": true,
          "avatarLive": true,
          "audio": "audio/s19-c1.mp3",
          "words": "audio/s19-c1.words.json",
          "card": {
            "titulo": "Sua vez",
            "itens": [
              "Identifique as corridas",
              "Conte os pares"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Responda ao desafio",
              "nota": "ABCDEFGH",
              "item": 0
            },
            {
              "t": 6,
              "pose": "think",
              "text": "Uma corrida por símbolo",
              "nota": "Quantos pares serão emitidos?",
              "item": 1
            }
          ]
        },
        {
          "speech": "A resposta correta é a primeira. Não há símbolos iguais consecutivos, então cada símbolo forma uma corrida unitária. São oito pares para oito símbolos, e a saída dobra na notação apresentada.",
          "durationSeconds": 14,
          "avatarLive": true,
          "audio": "audio/s19-c2.mp3",
          "words": "audio/s19-c2.words.json",
          "card": {
            "titulo": "Resposta comentada",
            "itens": [
              "Sem repetições",
              "Oito pares",
              "Expansão"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "A primeira alternativa",
              "nota": "Cada símbolo é uma corrida",
              "item": 0
            },
            {
              "t": 5,
              "pose": "point",
              "text": "Oito símbolos, oito pares",
              "nota": "Contagem igual a um",
              "item": 1
            },
            {
              "t": 9.5,
              "pose": "think",
              "text": "RLE pode expandir",
              "nota": "Sempre confira a taxa",
              "item": 2
            }
          ]
        }
      ],
      "motivoClipeExtra": "Atividade de verificação: o primeiro clipe pausa para a resposta e o segundo comenta a solução.",
      "durationSeconds": 26
    }
  ]
}
```