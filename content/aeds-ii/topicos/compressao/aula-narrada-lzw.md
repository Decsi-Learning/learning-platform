```aula-narrada
{
  "tema": "Compressão de dados: LZW",
  "config": {
    "personagem": "Professor AEDS 2",
    "arquitetura": "avatarLive",
    "audioSubdir": "lzw",
    "maxSlides": 25,
    "charsPorSegundo": 14.5,
    "glossarioPronuncia": {
      "AEDS 2": "AEDS dois",
      "LZW": "éle zê dêblio",
      "GIF": "guíf",
      "Unix": "iúneks",
      "O(n)": "ó de ene",
      "O(n · D)": "ó de ene vezes dê"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "Repetições ensinam o dicionário",
      "layout": "gancho",
      "body": "Módulo 1 · Comprimir sequências que reaparecem",
      "visual": {
        "cenario": "Em uma sequência longa, padrões de símbolos podem reaparecer. Em vez de codificar cada ocorrência do mesmo jeito, o LZW aprende essas sequências.",
        "objetivos": [
          "Acompanhar a criação do dicionário",
          "Codificar uma entrada passo a passo",
          "Reconstruir o dicionário na decodificação"
        ]
      },
      "clips": [
        {
          "speech": "O LZW aproveita sequências que se repetem. Quando encontra uma sequência nova, registra-a no dicionário e, depois, pode representá-la por um único código. Essa ideia aparece em formatos como GIF e no utilitário compress do Unix.",
          "durationSeconds": 16,
          "avatarLive": true,
          "audio": "audio/lzw/s01-c1.mp3",
          "words": "audio/lzw/s01-c1.words.json",
          "card": {
            "titulo": "A ideia do LZW",
            "itens": [
              "Repetições",
              "Dicionário",
              "Códigos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Procure sequências repetidas",
              "nota": "Padrões podem reaparecer",
              "item": 0
            },
            {
              "t": 6,
              "pose": "point",
              "text": "Registre novas sequências",
              "nota": "O dicionário aprende",
              "item": 1
            },
            {
              "t": 11,
              "pose": "think",
              "text": "Emita um código por sequência",
              "nota": "Compressão sem perdas",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s02",
      "fase": "previo",
      "title": "O que você vai aprender",
      "layout": "gancho",
      "body": "Módulo 1 · Da entrada original aos códigos",
      "visual": {
        "cenario": "A aula parte da leitura de bytes e acompanha a evolução de um dicionário compartilhado pelo codificador e pelo decodificador.",
        "objetivos": [
          "Descrever a codificação e a decodificação",
          "Explicar o caso especial do próximo código",
          "Rastrear ABABABA",
          "Comparar LZW com RLE e Huffman"
        ]
      },
      "clips": [
        {
          "speech": "Em AEDS dois, vamos acompanhar o estado do dicionário, a sequência atual e os códigos emitidos. Depois, vamos percorrer ABABABA nos dois sentidos e entender por que codificador e decodificador podem reconstruir as mesmas entradas.",
          "durationSeconds": 16,
          "avatarLive": true,
          "audio": "audio/lzw/s02-c1.mp3",
          "words": "audio/lzw/s02-c1.words.json",
          "card": {
            "titulo": "Roteiro",
            "itens": [
              "Codificar",
              "Decodificar",
              "Comparar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Acompanhe o dicionário",
              "nota": "Ele muda durante a leitura",
              "item": 0
            },
            {
              "t": 6,
              "pose": "point",
              "text": "Explore o caso especial",
              "nota": "O decodificador fica um passo atrás",
              "item": 1
            },
            {
              "t": 12,
              "pose": "think",
              "text": "Compare as estratégias",
              "nota": "RLE, Huffman e LZW",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s03",
      "fase": "conceito",
      "title": "Um dicionário que aprende",
      "layout": "definicao",
      "body": "Módulo 2 · Conceito central do LZW",
      "visual": {
        "termo": "LZW",
        "definicao": "Algoritmo sem perdas que substitui sequências conhecidas por códigos e aprende novas sequências durante a leitura.",
        "exemplo": "Depois de registrar AB, o codificador pode emitir o código 256 quando encontra AB.",
        "contraexemplo": "Não é um método que envia a tabela completa junto com cada código."
      },
      "clips": [
        {
          "speech": "LZW é um método sem perdas baseado em dicionário. O codificador começa com símbolos individuais e aprende sequências maiores enquanto percorre a entrada. Quando uma sequência já é conhecida, emite seu código em vez de repetir todos os símbolos.",
          "durationSeconds": 17,
          "avatarLive": true,
          "audio": "audio/lzw/s03-c1.mp3",
          "words": "audio/lzw/s03-c1.words.json",
          "card": {
            "titulo": "Dicionário adaptativo",
            "itens": [
              "Símbolos",
              "Sequências",
              "Códigos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Comece pelos símbolos",
              "nota": "Entradas básicas do dicionário",
              "item": 0
            },
            {
              "t": 6,
              "pose": "think",
              "text": "Aprenda combinações novas",
              "nota": "Sequências maiores",
              "item": 1
            },
            {
              "t": 12,
              "pose": "wave",
              "text": "Emita o código conhecido",
              "nota": "A entrada original é preservada",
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
      "title": "Os primeiros códigos representam bytes",
      "layout": "conceito",
      "body": "Módulo 2 · Dicionário inicial do exemplo geral",
      "visual": {
        "pontos": [
          "O dicionário começa com os 256 bytes",
          "Os códigos iniciais vão de 0 a 255",
          "A = 65 e B = 66 no exemplo",
          "O próximo código livre começa em 256"
        ]
      },
      "clips": [
        {
          "speech": "No modelo do tópico, o dicionário inicial contém os duzentos e cinquenta e seis bytes. Seus códigos vão de zero a duzentos e cinquenta e cinco. Assim, no exemplo, A vale sessenta e cinco e B vale sessenta e seis.",
          "durationSeconds": 15,
          "avatarLive": true,
          "audio": "audio/lzw/s04-c1.mp3",
          "words": "audio/lzw/s04-c1.words.json",
          "card": {
            "titulo": "Estado inicial",
            "itens": [
              "Bytes",
              "A e B",
              "Próximo código"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Duzentos e cinquenta e seis bytes",
              "nota": "Códigos de zero a 255",
              "item": 0
            },
            {
              "t": 7,
              "pose": "point",
              "text": "A vale 65; B vale 66",
              "nota": "Códigos do exemplo",
              "item": 1
            },
            {
              "t": 13,
              "pose": "think",
              "text": "A primeira entrada nova vale 256",
              "nota": "Próximo código livre",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s05",
      "fase": "conceito",
      "title": "Sequências novas ganham códigos",
      "layout": "processo",
      "body": "Módulo 2 · O dicionário cresce sob demanda",
      "visual": {
        "etapas": [
          "Formar uma sequência com o prefixo conhecido e o próximo byte",
          "Se a sequência já existe, continuar ampliando a sequência atual",
          "Se for nova, associá-la ao próximo código livre",
          "Avançar o próximo código após a inserção"
        ]
      },
      "clips": [
        {
          "speech": "O dicionário não precisa listar antecipadamente todas as combinações possíveis. Cada entrada nova surge quando o codificador encontra uma sequência inédita. O código livre é atribuído nesse momento e avança para a próxima inserção.",
          "durationSeconds": 15,
          "avatarLive": true,
          "audio": "audio/lzw/s05-c1.mp3",
          "words": "audio/lzw/s05-c1.words.json",
          "card": {
            "titulo": "Novas entradas",
            "itens": [
              "Combinar",
              "Verificar",
              "Registrar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Combine prefixo e próximo byte",
              "nota": "Uma sequência candidata",
              "item": 0
            },
            {
              "t": 6,
              "pose": "think",
              "text": "Consulte o dicionário",
              "nota": "A sequência pode existir",
              "item": 1
            },
            {
              "t": 12,
              "pose": "wave",
              "text": "Registre se for novidade",
              "nota": "Use o próximo código",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s06",
      "fase": "conceito",
      "title": "O dicionário não acompanha os códigos",
      "layout": "conceito",
      "body": "Módulo 2 · O decodificador reconstrói as entradas",
      "visual": {
        "pontos": [
          "A sequência comprimida contém códigos",
          "O dicionário aprendido não é transmitido",
          "Ambos conhecem a base e as regras da variante",
          "As novas entradas são reconstruídas na leitura"
        ]
      },
      "clips": [
        {
          "speech": "O LZW não envia o dicionário que aprendeu. Codificador e decodificador começam com a mesma base e precisam conhecer as regras da variante, como a largura dos códigos e o limite do dicionário.",
          "durationSeconds": 13,
          "avatarLive": true,
          "audio": "audio/lzw/s06-c1.mp3",
          "words": "audio/lzw/s06-c1.words.json",
          "card": {
            "titulo": "Sem tabela transmitida",
            "itens": [
              "Códigos",
              "Base conhecida",
              "Reconstrução"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A saída carrega os códigos",
              "nota": "Não a tabela inteira",
              "item": 0
            },
            {
              "t": 3.52,
              "pose": "think",
              "text": "Ambos começam da mesma base",
              "nota": "Bytes e códigos iniciais",
              "item": 1
            },
            {
              "t": 6.96,
              "pose": "wave",
              "text": "Reconstrua durante a leitura",
              "nota": "Dicionário sincronizado",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 13
    },
    {
      "id": "s07",
      "fase": "conceito",
      "title": "Veja o dicionário crescer",
      "layout": "diagrama",
      "body": "Módulo 3 · Rastreamento da codificação LZW",
      "visual": {
        "figura": "../img-Top10/lzw-dicionario.svg",
        "legenda": "Entradas AB, BA e ABA aprendidas ao codificar ABABABA"
      },
      "clips": [
        {
          "speech": "O diagrama acompanha a entrada ABABABA, mostrando a saída e as novas entradas em cada passo. Repare que AB, BA e ABA passam a ter códigos próprios depois de serem encontradas pela primeira vez.",
          "durationSeconds": 13,
          "avatarLive": true,
          "audio": "audio/lzw/s07-c1.mp3",
          "words": "audio/lzw/s07-c1.words.json",
          "card": {
            "titulo": "Dicionário em ação",
            "itens": [
              "Entrada",
              "Novas frases",
              "Saída"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Acompanhe a sequência",
              "nota": "ABABABA",
              "item": 0
            },
            {
              "t": 5,
              "pose": "point",
              "text": "Observe as entradas aprendidas",
              "nota": "AB, BA e ABA",
              "item": 1
            },
            {
              "t": 11,
              "pose": "think",
              "text": "Compare com os códigos emitidos",
              "nota": "A saída evolui a cada passo",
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
      "title": "O codificador mantém um prefixo",
      "layout": "conceito",
      "body": "Módulo 3 · Estado necessário durante a leitura",
      "visual": {
        "pontos": [
          "w: maior sequência conhecida em leitura",
          "c: próximo byte da entrada",
          "Dicionário: sequências e códigos",
          "Próximo código livre: posição de inserção"
        ]
      },
      "clips": [
        {
          "speech": "Durante a codificação, o estado essencial é a sequência conhecida que estamos acumulando e o próximo byte. Consultamos se a combinação existe. Se existir, ampliamos a sequência atual; se não, emitimos e aprendemos.",
          "durationSeconds": 16,
          "avatarLive": true,
          "audio": "audio/lzw/s08-c1.mp3",
          "words": "audio/lzw/s08-c1.words.json",
          "card": {
            "titulo": "Estado do codificador",
            "itens": [
              "Sequência atual",
              "Próximo byte",
              "Dicionário"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Guarde a sequência conhecida",
              "nota": "Maior prefixo atual",
              "item": 0
            },
            {
              "t": 6,
              "pose": "point",
              "text": "Leia o próximo byte",
              "nota": "Teste a combinação",
              "item": 1
            },
            {
              "t": 11,
              "pose": "think",
              "text": "Consulte ou atualize a tabela",
              "nota": "Entrada nova ou existente",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s09",
      "fase": "conceito",
      "title": "O decodificador fica um passo atrás",
      "layout": "conceito",
      "body": "Módulo 3 · Reconstrução a partir dos códigos",
      "visual": {
        "pontos": [
          "Guardar a sequência do código anterior",
          "Decodificar o código atual",
          "Aprender anterior + primeiro símbolo do atual",
          "Atualizar o estado para a próxima leitura"
        ]
      },
      "clips": [
        {
          "speech": "O decodificador mantém a sequência anterior. Ao ler o código seguinte, já consegue formar uma entrada nova: a sequência anterior mais o primeiro símbolo da sequência atual. Por isso, sua atualização acontece um passo depois da do codificador.",
          "durationSeconds": 16,
          "avatarLive": true,
          "audio": "audio/lzw/s09-c1.mp3",
          "words": "audio/lzw/s09-c1.words.json",
          "card": {
            "titulo": "Estado do decodificador",
            "itens": [
              "Anterior",
              "Atual",
              "Nova entrada"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Preserve a sequência anterior",
              "nota": "Estado da leitura passada",
              "item": 0
            },
            {
              "t": 6,
              "pose": "point",
              "text": "Decodifique a sequência atual",
              "nota": "Use o código recebido",
              "item": 1
            },
            {
              "t": 12,
              "pose": "think",
              "text": "Monte a próxima entrada",
              "nota": "Anterior + primeiro símbolo",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s10",
      "fase": "conceito",
      "title": "Codificação: procure a maior sequência",
      "layout": "processo",
      "body": "Módulo 4 · Do prefixo conhecido ao código emitido",
      "visual": {
        "etapas": [
          "Iniciar w com o primeiro símbolo",
          "Ler o próximo byte c",
          "Se w + c existe, ampliar w",
          "Caso contrário, emitir o código de w",
          "Inserir w + c e reiniciar w com c"
        ]
      },
      "clips": [
        {
          "speech": "O codificador tenta ampliar a sequência atual com o próximo byte. Enquanto essa combinação existir, continua. Quando ela não existir, emite o código da sequência conhecida, registra a combinação nova e recomeça pelo byte atual.",
          "durationSeconds": 16,
          "avatarLive": true,
          "audio": "audio/lzw/s10-c1.mp3",
          "words": "audio/lzw/s10-c1.words.json",
          "card": {
            "titulo": "Laço de codificação",
            "itens": [
              "Ampliar",
              "Emitir",
              "Aprender"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Tente acrescentar o próximo byte",
              "nota": "Teste a combinação",
              "item": 0
            },
            {
              "t": 6,
              "pose": "think",
              "text": "Se falhar, emita o prefixo",
              "nota": "O maior trecho já conhecido",
              "item": 1
            },
            {
              "t": 12,
              "pose": "wave",
              "text": "Aprenda e recomece",
              "nota": "Registre a sequência inédita",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s11",
      "fase": "conceito",
      "title": "Existente ou inédita?",
      "layout": "comparativo",
      "body": "Módulo 4 · A consulta decide a próxima ação",
      "visual": {
        "colunas": [
          "Consulta de w + c",
          "Ação",
          "Dicionário"
        ],
        "linhas": [
          [
            "Já existe",
            "w recebe w + c",
            "Sem inserção"
          ],
          [
            "Ainda não existe",
            "Emitir código de w",
            "Inserir w + c"
          ]
        ]
      },
      "clips": [
        {
          "speech": "A consulta produz dois caminhos. Se a sequência já está cadastrada, apenas ampliamos o trecho atual e seguimos lendo. Se for inédita, emitimos o código do prefixo conhecido e adicionamos a nova combinação ao dicionário.",
          "durationSeconds": 16,
          "avatarLive": true,
          "audio": "audio/lzw/s11-c1.mp3",
          "words": "audio/lzw/s11-c1.words.json",
          "card": {
            "titulo": "Decisão do codificador",
            "itens": [
              "Encontrada",
              "Nova",
              "Dicionário"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Encontrada: amplie w",
              "nota": "Continue sem emitir",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 6,
              "pose": "think",
              "text": "Nova: emita o código de w",
              "nota": "O prefixo já é conhecido",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 12,
              "pose": "point",
              "text": "Registre a combinação",
              "nota": "Use o próximo código",
              "item": 2,
              "linhas": [
                2,
                2
              ]
            }
          ]
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s12",
      "fase": "conceito",
      "title": "O fim da entrada também emite",
      "layout": "conceito",
      "body": "Módulo 4 · Não descarte a última sequência conhecida",
      "visual": {
        "pontos": [
          "A leitura termina sem um próximo byte",
          "A sequência atual w ainda precisa ser emitida",
          "Não há nova combinação para inserir",
          "A saída inclui o último código"
        ]
      },
      "clips": [
        {
          "speech": "Quando a entrada termina, não existe outro byte para testar com a sequência atual. Ainda assim, essa sequência pode conter vários símbolos conhecidos. Por isso, o codificador emite o código de w antes de encerrar.",
          "durationSeconds": 15,
          "avatarLive": true,
          "audio": "audio/lzw/s12-c1.mp3",
          "words": "audio/lzw/s12-c1.words.json",
          "card": {
            "titulo": "Fim da entrada",
            "itens": [
              "Sem próximo byte",
              "Emitir w",
              "Encerrar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "A leitura chegou ao fim",
              "nota": "Não há novo byte c",
              "item": 0
            },
            {
              "t": 6,
              "pose": "point",
              "text": "Emita a sequência acumulada",
              "nota": "Código de w",
              "item": 1
            },
            {
              "t": 11,
              "pose": "wave",
              "text": "Finalize a saída",
              "nota": "Nenhum símbolo fica pendente",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s13",
      "fase": "conceito",
      "title": "Decodificação reconstrói o dicionário",
      "layout": "processo",
      "body": "Módulo 4 · Cada código amplia o estado conhecido",
      "visual": {
        "etapas": [
          "Decodificar o primeiro código e guardar a sequência",
          "Ler o código seguinte",
          "Formar anterior + primeiro símbolo da atual",
          "Inserir a nova entrada e avançar"
        ]
      },
      "clips": [
        {
          "speech": "O primeiro código inicia a saída e fornece a sequência anterior. Para cada código seguinte, decodificamos a sequência atual e inserimos a combinação formada pelo valor anterior e pelo primeiro símbolo do atual.",
          "durationSeconds": 13,
          "avatarLive": true,
          "audio": "audio/lzw/s13-c1.mp3",
          "words": "audio/lzw/s13-c1.words.json",
          "card": {
            "titulo": "Laço de decodificação",
            "itens": [
              "Inicializar",
              "Ler",
              "Aprender"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Inicialize com o primeiro código",
              "nota": "Ainda não há anterior",
              "item": 0
            },
            {
              "t": 6,
              "pose": "point",
              "text": "Decodifique o código seguinte",
              "nota": "Obtenha a sequência atual",
              "item": 1
            },
            {
              "t": 12,
              "pose": "think",
              "text": "Insira anterior + primeiro símbolo",
              "nota": "Reconstrua a entrada nova",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 13
    },
    {
      "id": "s14",
      "fase": "conceito",
      "title": "Quando o código ainda não existe",
      "layout": "mito-realidade",
      "body": "Módulo 4 · Caso especial da decodificação",
      "visual": {
        "afirmacao": "Um código ausente do dicionário sempre significa que a mensagem está corrompida.",
        "mito": true,
        "dica": "O decodificador atualiza o dicionário um passo depois.",
        "explicacao": "Se o código ausente for o próximo código livre, a sequência é anterior + primeiro símbolo de anterior."
      },
      "clips": [
        {
          "speech": "A afirmação é falsa para o caso especial do LZW. Como o decodificador está um passo atrás, o próximo código livre pode representar exatamente a sequência que está sendo criada. O conteúdo é anterior mais o primeiro símbolo de anterior.",
          "durationSeconds": 16,
          "avatarLive": true,
          "audio": "audio/lzw/s14-c1.mp3",
          "words": "audio/lzw/s14-c1.words.json",
          "card": {
            "titulo": "Caso especial",
            "itens": [
              "Código ausente",
              "Próximo código",
              "Reconstrução"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Ausente não significa sempre erro",
              "nota": "Há um caso especial",
              "item": 0
            },
            {
              "t": 6,
              "pose": "point",
              "text": "Confira o próximo código livre",
              "nota": "O decodificador está atrasado",
              "item": 1
            },
            {
              "t": 12,
              "pose": "wave",
              "text": "Use anterior + primeiro de anterior",
              "nota": "Reconstrua a sequência",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s15",
      "fase": "exemplo",
      "title": "Uma entrada do dicionário em C",
      "layout": "codigo",
      "body": "Módulo 5 · Representação compacta de uma sequência",
      "visual": {
        "linguagem": "c",
        "trecho": "typedef struct EntradaLZW {\n  int codigoPrefixo;\n  unsigned char sufixo;\n  int codigo;\n} EntradaLZW;",
        "explicacao": "Uma implementação pode indexar a sequência pelo código do prefixo e pelo byte seguinte."
      },
      "clips": [
        {
          "speech": "Uma implementação pode representar uma entrada pela sequência já conhecida, pelo byte acrescentado e pelo código atribuído. Uma trie ou tabela hash pode indexar essa combinação. A estrutura concreta depende das escolhas de implementação.",
          "durationSeconds": 16,
          "avatarLive": true,
          "audio": "audio/lzw/s15-c1.mp3",
          "words": "audio/lzw/s15-c1.words.json",
          "card": {
            "titulo": "Entrada em C",
            "itens": [
              "Prefixo",
              "Byte seguinte",
              "Código"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Identifique o prefixo conhecido",
              "nota": "Código da sequência w",
              "item": 0,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 6,
              "pose": "point",
              "text": "Guarde o byte acrescentado",
              "nota": "Sufixo da nova sequência",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 12,
              "pose": "think",
              "text": "Associe o novo código",
              "nota": "Índice no dicionário",
              "item": 2,
              "linhas": [
                4,
                4
              ]
            }
          ]
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s16",
      "fase": "exemplo",
      "title": "Laço principal do codificador",
      "layout": "codigo",
      "body": "Módulo 5 · Consulta e inserção abstraídas",
      "visual": {
        "linguagem": "c",
        "trecho": "int w = entrada[0], codigo, proximoCodigo = 256;\nunsigned char c;\nwhile (proximo_byte(&entrada, &c)) {\n  if (buscar(d, w, c, &codigo)) {\n    w = codigo;\n  } else {\n    emitir(saida, w);\n    if (dicionario_tem_espaco(d)) {\n      inserir(d, w, c, proximoCodigo++);\n    }\n    w = c;\n  }\n}\nemitir(saida, w);",
        "explicacao": "Trecho central para entrada não vazia; as operações do dicionário e da saída são auxiliares."
      },
      "clips": [
        {
          "speech": "Este trecho mostra a lógica central para uma entrada não vazia. A busca testa se a sequência atual mais o byte já existe. Se existir, ampliamos w. Caso contrário, emitimos w, inserimos se houver espaço e recomeçamos pelo byte.",
          "durationSeconds": 18,
          "avatarLive": true,
          "audio": "audio/lzw/s16-c1.mp3",
          "words": "audio/lzw/s16-c1.words.json",
          "card": {
            "titulo": "Codificação em C",
            "itens": [
              "Consultar",
              "Emitir",
              "Inserir"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Consulte a combinação",
              "nota": "Prefixo e byte seguinte",
              "item": 0,
              "linhas": [
                3,
                4
              ]
            },
            {
              "t": 6,
              "pose": "think",
              "text": "Emita quando for novidade",
              "nota": "Código do prefixo conhecido",
              "item": 1,
              "linhas": [
                6,
                7
              ]
            },
            {
              "t": 12,
              "pose": "point",
              "text": "Insira se houver espaço",
              "nota": "Finalize emitindo w",
              "item": 2,
              "linhas": [
                8,
                14
              ]
            }
          ]
        }
      ],
      "durationSeconds": 18
    },
    {
      "id": "s17",
      "fase": "exemplo",
      "title": "Laço de reconstrução em C",
      "layout": "codigo",
      "body": "Módulo 5 · Trate a próxima entrada ainda não existente",
      "visual": {
        "linguagem": "c",
        "trecho": "if (buscar(d, codigo, &atual)) {\n  /* sequência conhecida */\n} else if (codigo == proximoCodigo) {\n  atual = concatenar(anterior,\n                     primeiro(anterior));\n} else {\n  return ERRO_CODIGO;\n}\nemitir(saida, atual);\nif (dicionario_tem_espaco(d)) {\n  inserir(d, anterior, primeiro(atual),\n          proximoCodigo++);\n}\nanterior = atual;",
        "explicacao": "Trecho para cada código após o primeiro; tipos de sequência e funções auxiliares foram omitidos."
      },
      "clips": [
        {
          "speech": "Depois do primeiro código, buscamos a sequência atual. Se não existir, aceitamos o caso especial somente quando o código for o próximo livre. Outros códigos ausentes são inválidos. Emitimos a sequência e aprendemos a combinação com anterior.",
          "durationSeconds": 18,
          "avatarLive": true,
          "audio": "audio/lzw/s17-c1.mp3",
          "words": "audio/lzw/s17-c1.words.json",
          "card": {
            "titulo": "Decodificação em C",
            "itens": [
              "Buscar",
              "Tratar exceção",
              "Atualizar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Tente encontrar o código",
              "nota": "Entrada já conhecida",
              "item": 0,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 6,
              "pose": "think",
              "text": "Só aceite o próximo código livre",
              "nota": "Caso especial do LZW",
              "item": 1,
              "linhas": [
                3,
                7
              ]
            },
            {
              "t": 12,
              "pose": "point",
              "text": "Emita e atualize o estado",
              "nota": "Anterior recebe a sequência atual",
              "item": 2,
              "linhas": [
                8,
                14
              ]
            }
          ]
        }
      ],
      "durationSeconds": 18
    },
    {
      "id": "s18",
      "fase": "exemplo",
      "title": "Inicialize ABABABA",
      "layout": "tabela",
      "body": "Módulo 6 · O exemplo usa A = 65 e B = 66",
      "visual": {
        "colunas": [
          "Símbolo ou estado",
          "Valor inicial"
        ],
        "linhas": [
          [
            "A",
            "65"
          ],
          [
            "B",
            "66"
          ],
          [
            "Próximo código livre",
            "256"
          ],
          [
            "Entrada",
            "ABABABA"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Vamos rastrear a entrada ABABABA. Para simplificar, mostramos apenas os códigos de A e B: sessenta e cinco e sessenta e seis. As outras entradas iniciais existem, mas não aparecem nesta tabela.",
          "durationSeconds": 14,
          "avatarLive": true,
          "audio": "audio/lzw/s18-c1.mp3",
          "words": "audio/lzw/s18-c1.words.json",
          "card": {
            "titulo": "Estado inicial",
            "itens": [
              "Entrada",
              "Bytes",
              "Código livre"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A sequência é ABABABA",
              "nota": "Sete símbolos",
              "item": 0,
              "linhas": [
                4,
                4
              ]
            },
            {
              "t": 5,
              "pose": "point",
              "text": "A vale 65; B vale 66",
              "nota": "Códigos iniciais",
              "item": 1,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 10,
              "pose": "think",
              "text": "A primeira entrada nova é 256",
              "nota": "Próximo código livre",
              "item": 2,
              "linhas": [
                3,
                3
              ]
            }
          ]
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s19",
      "fase": "exemplo",
      "title": "Aprenda AB e BA",
      "layout": "tabela",
      "body": "Módulo 6 · As duas primeiras sequências novas",
      "visual": {
        "colunas": [
          "Byte lido",
          "Ação",
          "Nova entrada",
          "Saída"
        ],
        "linhas": [
          [
            "B",
            "AB não existe",
            "AB = 256",
            "65"
          ],
          [
            "A",
            "BA não existe",
            "BA = 257",
            "66"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Começamos com w igual a A. Ao ler B, AB ainda não existe: emitimos sessenta e cinco, inserimos AB com código duzentos e cinquenta e seis e recomeçamos com B. Depois, o mesmo processo cria BA e emite sessenta e seis.",
          "durationSeconds": 17,
          "avatarLive": true,
          "audio": "audio/lzw/s19-c1.mp3",
          "words": "audio/lzw/s19-c1.words.json",
          "card": {
            "titulo": "Primeiras inserções",
            "itens": [
              "AB",
              "BA",
              "Saída"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "AB recebe o código 256",
              "nota": "A saída começa com 65",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 7,
              "pose": "think",
              "text": "BA recebe o código 257",
              "nota": "A segunda saída é 66",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 13,
              "pose": "wave",
              "text": "O próximo código agora é 258",
              "nota": "Duas entradas aprendidas",
              "item": 2,
              "linhas": [
                1,
                2
              ]
            }
          ]
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s20",
      "fase": "exemplo",
      "title": "Aprenda ABA e termine a saída",
      "layout": "exemplo-resolvido",
      "body": "Módulo 6 · A sequência conhecida amplia w",
      "visual": {
        "problema": "Continuar a codificação depois das entradas AB = 256 e BA = 257.",
        "passos": [
          "Ler B: AB existe; w passa a ser AB",
          "Ler A: ABA é nova; emitir 256",
          "Inserir ABA = 258 e reiniciar w com A",
          "Ler B e A: AB e depois ABA são conhecidos",
          "No fim, emitir 258"
        ],
        "resultado": "Saída: 65 66 256 258. Sete símbolos geraram quatro códigos; isso não mede os bytes do arquivo."
      },
      "clips": [
        {
          "speech": "Depois de BA, encontramos AB e ampliamos w. Ao ler A, ABA é nova: emitimos duzentos e cinquenta e seis e a inserimos como duzentos e cinquenta e oito. No fim, emitimos esse código. Foram quatro valores para sete símbolos; os bytes dependem da largura e do formato.",
          "durationSeconds": 20,
          "avatarLive": true,
          "audio": "audio/lzw/s20-c1.mp3",
          "words": "audio/lzw/s20-c1.words.json",
          "card": {
            "titulo": "Saída completa",
            "itens": [
              "AB existente",
              "ABA nova",
              "Fim da entrada",
              "Quantidade não é tamanho"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "AB já tem código 256",
              "nota": "Amplie w sem emitir",
              "item": 0
            },
            {
              "t": 4.08,
              "pose": "think",
              "text": "ABA recebe o código 258",
              "nota": "A saída emite 256",
              "item": 1
            },
            {
              "t": 11.76,
              "pose": "wave",
              "text": "Finalize emitindo 258",
              "nota": "Quatro códigos no total",
              "item": 2
            },
            {
              "t": 13.84,
              "pose": "think",
              "text": "Código não equivale a bytes",
              "nota": "Largura depende do formato",
              "item": 3
            }
          ]
        }
      ],
      "durationSeconds": 20
    },
    {
      "id": "s21",
      "fase": "exemplo",
      "title": "Reconstrua AB e BA",
      "layout": "tabela",
      "body": "Módulo 6 · O decodificador aprende após cada código",
      "visual": {
        "colunas": [
          "Código lido",
          "Sequência",
          "Nova entrada"
        ],
        "linhas": [
          [
            "65",
            "A",
            "—"
          ],
          [
            "66",
            "B",
            "AB = 256"
          ],
          [
            "256",
            "AB",
            "BA = 257"
          ]
        ]
      },
      "clips": [
        {
          "speech": "O primeiro código sessenta e cinco produz A e inicializa o estado anterior. O código sessenta e seis produz B e permite aprender AB como duzentos e cinquenta e seis. Depois, o código duzentos e cinquenta e seis produz AB e permite aprender BA.",
          "durationSeconds": 16,
          "avatarLive": true,
          "audio": "audio/lzw/s21-c1.mp3",
          "words": "audio/lzw/s21-c1.words.json",
          "card": {
            "titulo": "Reconstrução",
            "itens": [
              "A inicial",
              "AB",
              "BA"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "65 inicializa com A",
              "nota": "Ainda não há entrada nova",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 6,
              "pose": "point",
              "text": "66 permite inserir AB",
              "nota": "Anterior A + primeiro de B",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 12,
              "pose": "think",
              "text": "256 permite inserir BA",
              "nota": "Anterior B + primeiro de AB",
              "item": 2,
              "linhas": [
                3,
                3
              ]
            }
          ]
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s22",
      "fase": "exemplo",
      "title": "Resolva o código 258",
      "layout": "exemplo-resolvido",
      "body": "Módulo 6 · A entrada ainda está sendo criada",
      "visual": {
        "problema": "Ler o código 258 quando o dicionário contém entradas somente até 257.",
        "passos": [
          "A sequência anterior é AB",
          "258 é o próximo código livre",
          "Formar AB + primeiro símbolo de AB",
          "Obter ABA e inserir ABA = 258"
        ],
        "resultado": "O texto recuperado é ABABABA."
      },
      "clips": [
        {
          "speech": "Ao chegar a duzentos e cinquenta e oito, o dicionário só vai até duzentos e cinquenta e sete. Como esse é o próximo código livre, usamos a sequência anterior, AB, mais seu primeiro símbolo, A. Assim obtemos ABA.",
          "durationSeconds": 15,
          "avatarLive": true,
          "audio": "audio/lzw/s22-c1.mp3",
          "words": "audio/lzw/s22-c1.words.json",
          "card": {
            "titulo": "Exceção resolvida",
            "itens": [
              "Anterior",
              "Primeiro símbolo",
              "ABA"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "258 ainda não está no dicionário",
              "nota": "O limite atual é 257",
              "item": 0
            },
            {
              "t": 6,
              "pose": "point",
              "text": "A sequência anterior é AB",
              "nota": "Seu primeiro símbolo é A",
              "item": 1
            },
            {
              "t": 12,
              "pose": "wave",
              "text": "AB mais A produz ABA",
              "nota": "Insira a entrada 258",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s23",
      "fase": "sintese",
      "title": "Custo e limitações do LZW",
      "layout": "tabela",
      "body": "Módulo 6 · O desempenho depende da estrutura dos dados",
      "visual": {
        "colunas": [
          "Etapa",
          "Estrutura",
          "Custo"
        ],
        "linhas": [
          [
            "Codificar",
            "Trie ou tabela hash",
            "O(n) médio"
          ],
          [
            "Codificar",
            "Busca linear",
            "O(n · D)"
          ],
          [
            "Decodificar",
            "Reconstruir o dicionário",
            "O(n)"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Com trie ou tabela hash, a codificação pode ser linear no tamanho da entrada, em tempo médio. Com busca linear, o custo pode crescer com o tamanho do dicionário. A decodificação também percorre a sequência uma vez.",
          "durationSeconds": 15,
          "avatarLive": true,
          "audio": "audio/lzw/s23-c1.mp3",
          "words": "audio/lzw/s23-c1.words.json",
          "card": {
            "titulo": "Complexidade",
            "itens": [
              "Trie ou hash",
              "Busca linear",
              "Decodificação"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Trie ou hash: O(n) médio",
              "nota": "Uma passagem pela entrada",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 6,
              "pose": "think",
              "text": "Busca linear depende de D",
              "nota": "O(n vezes D)",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 12,
              "pose": "point",
              "text": "Decodificar percorre os códigos",
              "nota": "Reconstrói o dicionário",
              "item": 2,
              "linhas": [
                3,
                3
              ]
            }
          ]
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s24",
      "fase": "sintese",
      "title": "Compare RLE, Huffman e LZW",
      "layout": "comparativo",
      "body": "Módulo 6 · Estratégias e limitações distintas",
      "visual": {
        "colunas": [
          "Algoritmo",
          "Explora",
          "Informação auxiliar",
          "Limitação"
        ],
        "linhas": [
          [
            "RLE",
            "Corridas iguais",
            "Pares definidos pelo formato",
            "Notação simples pode dobrar"
          ],
          [
            "Huffman",
            "Frequências",
            "Árvore ou tabela",
            "Varia com alfabeto e cabeçalho"
          ],
          [
            "LZW",
            "Sequências repetidas",
            "Dicionário não; variante conhecida",
            "Dados aleatórios podem expandir"
          ]
        ]
      },
      "clips": [
        {
          "speech": "RLE representa pares e depende de um formato que delimite seus campos. Huffman precisa da árvore ou tabela. LZW reconstrói o dicionário aprendido, mas codificador e decodificador compartilham as regras da variante. Nenhum garante redução para toda entrada.",
          "durationSeconds": 19,
          "avatarLive": true,
          "audio": "audio/lzw/s24-c1.mp3",
          "words": "audio/lzw/s24-c1.words.json",
          "card": {
            "titulo": "Três estratégias",
            "itens": [
              "Corridas",
              "Frequências",
              "Subsequências",
              "Sem garantia de redução"
            ]
          },
          "beats": [
            {
              "t": 0.08,
              "pose": "point",
              "text": "RLE agrupa símbolos iguais",
              "nota": "Corridas",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 4.96,
              "pose": "point",
              "text": "Huffman usa frequências",
              "nota": "Árvore ou tabela auxiliar",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 7.92,
              "pose": "think",
              "text": "LZW aprende sequências",
              "nota": "Dados aleatórios podem expandir",
              "item": 2,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 15.2,
              "pose": "think",
              "text": "Nenhum método reduz toda entrada",
              "nota": "Compare o tamanho final",
              "item": 3,
              "linhas": [
                1,
                3
              ]
            }
          ]
        }
      ],
      "durationSeconds": 19
    },
    {
      "id": "s25",
      "fase": "pratica",
      "title": "Verifique o caso especial",
      "layout": "quiz",
      "body": "Módulo 6 · Use o estado anterior e o próximo código",
      "visual": {
        "pergunta": "Na decodificação LZW, o código lido é o próximo código livre. Como obter sua sequência?",
        "opcoes": [
          {
            "texto": "Concatenar a sequência anterior com seu primeiro símbolo.",
            "correta": true,
            "feedback": "Correto. O decodificador está um passo atrás e reconstrói a entrada que está sendo criada."
          },
          {
            "texto": "Interromper sempre: um código ausente indica corrupção.",
            "feedback": "Nem sempre. O próximo código livre é o caso especial previsto pelo LZW."
          },
          {
            "texto": "Usar o próximo byte da entrada original.",
            "feedback": "O decodificador recebe códigos, não consulta a entrada original."
          }
        ],
        "dica": "Lembre que o decodificador atualiza o dicionário um passo depois."
      },
      "clips": [
        {
          "speech": "Pause a aula e escolha a forma correta de reconstruir a sequência quando chega o próximo código livre. Considere apenas o estado anterior e o que o decodificador já conseguiu aprender.",
          "durationSeconds": 11,
          "pausa": true,
          "avatarLive": true,
          "audio": "audio/lzw/s25-c1.mp3",
          "words": "audio/lzw/s25-c1.words.json",
          "card": {
            "titulo": "Sua vez",
            "itens": [
              "Observe o estado",
              "Escolha",
              "Continue"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Use apenas o estado conhecido",
              "nota": "Anterior e próximo código",
              "item": 0
            },
            {
              "t": 7,
              "pose": "think",
              "text": "Pause e responda",
              "nota": "Depois retome a explicação",
              "item": 1
            }
          ]
        },
        {
          "speech": "A resposta correta é anterior mais o primeiro símbolo de anterior. No exemplo, anterior é AB; seu primeiro símbolo é A; portanto, o próximo código representa ABA. Assim, o texto ABABABA é recuperado.",
          "durationSeconds": 16,
          "avatarLive": true,
          "audio": "audio/lzw/s25-c2.mp3",
          "words": "audio/lzw/s25-c2.words.json",
          "card": {
            "titulo": "Solução comentada",
            "itens": [
              "Anterior: AB",
              "Primeiro: A",
              "Resultado: ABA"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Comece pela sequência anterior",
              "nota": "No exemplo, AB",
              "item": 0
            },
            {
              "t": 6,
              "pose": "point",
              "text": "Acrescente o primeiro símbolo",
              "nota": "A",
              "item": 1
            },
            {
              "t": 11,
              "pose": "wave",
              "text": "O código representa ABA",
              "nota": "A mensagem volta a ABABABA",
              "item": 2
            }
          ]
        }
      ],
      "motivoClipeExtra": "Atividade de verificação: o primeiro clipe pausa para a resposta e o segundo comenta o caso especial.",
      "durationSeconds": 27
    }
  ]
}
```
