```aula-narrada
{
  "tema": "Árvore Radix",
  "config": {
    "personagem": "Professor AEDS 2",
    "arquitetura": "avatarLive",
    "maxSlides": 30,
    "charsPorSegundo": 14.5,
    "glossarioPronuncia": {
      "AEDS 2": "AEDS dois",
      "Trie": "trai",
      "O(m)": "ó de eme",
      "σ": "sigma",
      "2n": "dois ene"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "Nós que só soletram o caminho",
      "layout": "gancho",
      "body": "Módulo 1 · O desperdício da Trie",
      "visual": {
        "cenario": "Na Trie com casa, caso, cama, cao e dia, a palavra dia ocupa três nós em fila, cada um com um único filho. Eles não distinguem palavra nenhuma: só soletram o caminho.",
        "objetivos": [
          "Compactar a Trie em nós com trechos de texto",
          "Inserir dividindo nós e remover fundindo nós",
          "Comparar a Radix com a Trie e a Patricia"
        ]
      },
      "conexao": {
        "texto": "Continua a Árvore Trie; o próximo tópico, Árvore Patricia, é a versão binária desta ideia."
      },
      "clips": [
        {
          "speech": "Lembra da trai com casa, caso, cama, cão e dia? A palavra dia ocupa três nós em fila, cada um com um único filho. Eles não separam palavra nenhuma: só existem para soletrar o caminho.",
          "durationSeconds": 13,
          "direction": "warm smile, welcoming",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 1 · O problema",
            "itens": [
              "dia em 3 nós",
              "Filho único",
              "Só soletram"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Lembra da Trie?",
              "nota": "casa, caso, cama, cao e dia",
              "item": 0
            },
            {
              "t": 3.98,
              "pose": "point",
              "text": "dia ocupa três nós",
              "nota": "d, i e a em fila",
              "item": 0
            },
            {
              "t": 8.7,
              "pose": "think",
              "text": "Nós que não separam nada",
              "nota": "Só soletram o caminho",
              "item": 2
            }
          ],
          "audio": "audio/s01-c1.mp3",
          "words": "audio/s01-c1.words.json"
        }
      ],
      "durationSeconds": 13
    },
    {
      "id": "s02",
      "fase": "previo",
      "title": "Objetivos desta aula sobre Radix",
      "layout": "abertura",
      "body": "Módulo 1 · Árvore Radix em AEDS 2",
      "visual": {
        "topicos": [
          "Explicar por que a Radix é uma Trie compacta",
          "Representar palavras com rótulos de texto",
          "Executar inserção com divisão e remoção com fusão",
          "Analisar custo e número de nós"
        ]
      },
      "conexao": {
        "texto": "Pré-requisito: Árvore Trie (raiz, prefixos e marca de fim de palavra)."
      },
      "clips": [
        {
          "speech": "Nesta aula de AEDS dois, você vai entender por que a Radix é chamada de trai compacta, representar palavras com rótulos de texto, executar inserções que dividem nós e remoções que fundem nós, e medir quanto isso economiza.",
          "durationSeconds": 15,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 1 · Objetivos",
            "itens": [
              "Trie compacta",
              "Dividir e fundir",
              "Economia"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Uma Trie compacta",
              "nota": "Nós com trechos da chave",
              "item": 0
            },
            {
              "t": 8.22,
              "pose": "point",
              "text": "Dividir e fundir",
              "nota": "Inserção e remoção",
              "item": 1
            },
            {
              "t": 11.98,
              "pose": "think",
              "text": "Quanto economiza?",
              "nota": "Tempo e número de nós",
              "item": 2
            }
          ],
          "audio": "audio/s02-c1.mp3",
          "words": "audio/s02-c1.words.json"
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s03",
      "fase": "conceito",
      "title": "Radix: Trie com rótulos de texto",
      "layout": "definicao",
      "body": "Módulo 2 · Definição",
      "visual": {
        "termo": "Árvore Radix (Trie compacta, *radix tree*)",
        "definicao": "Trie em que cada cadeia de nós com um único filho é juntada em um só nó, rotulado com o trecho inteiro da chave.",
        "exemplo": "Na Radix, `dia` é um único nó com rótulo `dia`.",
        "contraexemplo": "Guardar uma letra por nó, como na Trie, com cadeias de nós de filho único."
      },
      "glossario": {
        "Rótulo": "Cadeia de uma ou mais letras guardada em um nó.",
        "Ponto de bifurcação": "Nó onde pelo menos duas palavras se separam.",
        "Divisão": "Quebrar um rótulo em dois nós, na inserção.",
        "Fusão": "Juntar um nó com seu único filho, na remoção."
      },
      "clips": [
        {
          "speech": "A árvore Radix é uma trai em que cada cadeia de nós com um único filho vira um só nó. Esse nó guarda um rótulo: o trecho inteiro da chave. O caminho continua soletrando a palavra, mas em pedaços.",
          "durationSeconds": 14,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Definição",
            "itens": [
              "Cadeia vira nó",
              "Rótulo",
              "Pedaços"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Uma Trie compacta",
              "nota": "Cadeias de filho único somem",
              "item": 0
            },
            {
              "t": 5.18,
              "pose": "point",
              "text": "Cada nó tem um rótulo",
              "nota": "Um trecho inteiro da chave",
              "item": 1
            },
            {
              "t": 9.1,
              "pose": "think",
              "text": "Soletra em pedaços",
              "nota": "Não letra por letra",
              "item": 2
            }
          ],
          "audio": "audio/s03-c1.mp3",
          "words": "audio/s03-c1.words.json"
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s04",
      "fase": "conceito",
      "title": "Quatro regras da árvore Radix",
      "layout": "conceito",
      "body": "Módulo 2 · Princípios e propriedades",
      "visual": {
        "pontos": [
          "Todo nó, exceto a raiz, tem um rótulo com uma ou mais letras",
          "Rótulos concatenados da raiz até um nó formam o prefixo",
          "Filhos de um mesmo nó começam com letras diferentes",
          "Nó que não é fim de palavra não tem filho único"
        ]
      },
      "clips": [
        {
          "speech": "Juntando os rótulos do caminho, você lê o prefixo do nó. Como os filhos de um nó começam com letras diferentes, a primeira letra basta para escolher o caminho. E a última regra é a que deixa a árvore compacta.",
          "durationSeconds": 14,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Propriedades",
            "itens": [
              "Rótulos",
              "1ª letra decide",
              "Compacta"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Rótulos formam o prefixo",
              "nota": "Concatenando o caminho",
              "item": 0
            },
            {
              "t": 4.3,
              "pose": "point",
              "text": "A 1ª letra escolhe o filho",
              "nota": "Filhos começam diferente",
              "item": 1
            },
            {
              "t": 10.22,
              "pose": "think",
              "text": "Sem filho único",
              "nota": "Exceto raiz e fim de palavra",
              "item": 2
            }
          ],
          "audio": "audio/s04-c1.mp3",
          "words": "audio/s04-c1.words.json"
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s05",
      "fase": "conceito",
      "title": "Trie × Radix",
      "layout": "comparativo",
      "body": "Módulo 2 · O que a compactação muda",
      "visual": {
        "colunas": [
          "Aspecto",
          "Trie",
          "Radix"
        ],
        "linhas": [
          [
            "Cada nó guarda",
            "Uma letra",
            "Um trecho (rótulo)"
          ],
          [
            "Nós no exemplo",
            "11",
            "7"
          ],
          [
            "Inserção",
            "Só cria nós",
            "Pode dividir um nó"
          ],
          [
            "Remoção",
            "Libera nós",
            "Também funde nós"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Com as mesmas cinco palavras, a trai usa onze nós e a Radix, sete, sem perder nenhuma palavra. O preço aparece nas operações: a inserção às vezes precisa dividir um nó, e a remoção precisa fundir nós para manter a árvore compacta.",
          "durationSeconds": 17,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Comparação",
            "itens": [
              "11 × 7 nós",
              "Divisão",
              "Fusão"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "De 11 para 7 nós",
              "nota": "Mesmas cinco palavras",
              "item": 0,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 7.1,
              "pose": "think",
              "text": "Inserção pode dividir",
              "nota": "Um rótulo vira dois nós",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 12.14,
              "pose": "point",
              "text": "Remoção pode fundir",
              "nota": "Para continuar compacta",
              "item": 2,
              "linhas": [
                4,
                4
              ]
            }
          ],
          "audio": "audio/s05-c1.mp3",
          "words": "audio/s05-c1.words.json"
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s06",
      "fase": "conceito",
      "title": "Radix, Patricia e notação",
      "layout": "conceito",
      "body": "Módulo 2 · Nomes e símbolos usados na análise",
      "visual": {
        "pontos": [
          "Radix: nome geral da ideia de compactar a Trie",
          "Patricia: versão binária; cada nó guarda qual bit testar",
          "m: tamanho da chave; n: número de palavras",
          "σ (sigma): tamanho do alfabeto"
        ]
      },
      "clips": [
        {
          "speech": "Radix é o nome geral de compactar a trai. A Patricia, do próximo tópico, é a versão com bits: cada nó guarda qual bit testar. Aqui usamos letras. Na análise, eme é o tamanho da chave, ene o número de palavras e sigma o tamanho do alfabeto.",
          "durationSeconds": 19,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Nomes e notação",
            "itens": [
              "Radix",
              "Patricia",
              "m, n, σ"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Radix: o nome geral",
              "nota": "Compactar a Trie",
              "item": 0
            },
            {
              "t": 3.26,
              "pose": "think",
              "text": "Patricia: versão binária",
              "nota": "Nós guardam qual bit testar",
              "item": 1
            },
            {
              "t": 12.22,
              "pose": "point",
              "text": "m, n e σ",
              "nota": "Chave, palavras e alfabeto",
              "item": 2
            }
          ],
          "audio": "audio/s06-c1.mp3",
          "words": "audio/s06-c1.words.json"
        }
      ],
      "durationSeconds": 19
    },
    {
      "id": "s07",
      "fase": "conceito",
      "title": "Cinco palavras em sete nós",
      "layout": "diagrama",
      "body": "Módulo 3 · casa, caso, cama, cao e dia",
      "visual": {
        "figura": "img/radix-exemplo.svg",
        "legenda": "Árvore Radix com casa, caso, cama, cao e dia: o nó ca tem os filhos s, ma e o, e dia é um único nó. Vermelho com contorno duplo marca fim de palavra."
      },
      "clips": [
        {
          "speech": "Siga o diagrama. O prefixo ca continua guardado uma vez só, e dele saem três filhos: esse, ma e o. Cama agora termina no nó ma, em vez de passar por dois nós. E dia virou um nó único.",
          "durationSeconds": 14,
          "direction": "glances briefly to the side as if looking at the slide",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 3 · Estrutura",
            "itens": [
              "Nó ca",
              "Filhos s, ma, o",
              "Nó dia"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Prefixo ca, uma vez só",
              "nota": "Ponto de bifurcação",
              "item": 0
            },
            {
              "t": 4.62,
              "pose": "point",
              "text": "Três filhos: s, ma e o",
              "nota": "Cada um começa diferente",
              "item": 1
            },
            {
              "t": 7.58,
              "pose": "think",
              "text": "ma e dia em um nó",
              "nota": "Sem cadeias de filho único",
              "item": 2
            }
          ],
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json"
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s08",
      "fase": "conceito",
      "title": "O que deve continuar verdadeiro",
      "layout": "conceito",
      "body": "Módulo 3 · Invariantes após cada operação",
      "visual": {
        "pontos": [
          "A raiz tem rótulo vazio e representa a cadeia vazia",
          "Irmãos começam com letras diferentes",
          "Todo nó que não é fim de palavra é bifurcação",
          "Cerca de 2n nós no máximo, para n palavras"
        ]
      },
      "erroComum": "Remover sem fundir deixa um nó que não é fim de palavra com um único filho: a árvore funciona, mas deixa de ser compacta.",
      "clips": [
        {
          "speech": "Depois de inserir ou remover, estas regras precisam valer. A terceira é a mais delicada: todo nó que não é fim de palavra precisa ser um ponto de bifurcação. É ela que limita a árvore a cerca de dois ene nós.",
          "durationSeconds": 14,
          "direction": "serious, careful tone, leans slightly toward the camera",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 3 · Invariantes",
            "itens": [
              "Raiz vazia",
              "Bifurcação",
              "Até 2n nós"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Regras após cada operação",
              "nota": "Inserção e remoção preservam",
              "item": 0
            },
            {
              "t": 4.06,
              "pose": "think",
              "text": "Todo nó é bifurcação",
              "nota": "Ou então é fim de palavra",
              "item": 1
            },
            {
              "t": 10.22,
              "pose": "point",
              "text": "No máximo cerca de 2n nós",
              "nota": "Por mais longas que sejam",
              "item": 2
            }
          ],
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json"
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s09",
      "fase": "conceito",
      "title": "Estratégia: consumir a chave em pedaços",
      "layout": "conceito",
      "body": "Módulo 4 · Ideia central das operações",
      "visual": {
        "pontos": [
          "A primeira letra do que falta da chave escolhe o filho",
          "Compara-se o rótulo inteiro do filho com a chave",
          "A chave avança o tamanho do rótulo",
          "Inserção pode dividir; remoção pode fundir"
        ]
      },
      "clips": [
        {
          "speech": "Todas as operações consomem a chave em pedaços. A primeira letra do que falta escolhe o filho, e o rótulo inteiro desse filho é comparado com a chave. Se bater, a chave avança o tamanho do rótulo e a descida continua.",
          "durationSeconds": 15,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Estratégia",
            "itens": [
              "1ª letra",
              "Rótulo inteiro",
              "Avançar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Chave em pedaços",
              "nota": "Um rótulo por vez",
              "item": 0
            },
            {
              "t": 3.66,
              "pose": "point",
              "text": "1ª letra escolhe o filho",
              "nota": "Rótulo inteiro é comparado",
              "item": 1
            },
            {
              "t": 10.14,
              "pose": "think",
              "text": "A chave avança",
              "nota": "O tamanho do rótulo",
              "item": 2
            }
          ],
          "audio": "audio/s09-c1.mp3",
          "words": "audio/s09-c1.words.json"
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s10",
      "fase": "conceito",
      "title": "Inserção: quatro situações",
      "layout": "processo",
      "body": "Módulo 4 · Criar, descer, dividir ou marcar",
      "visual": {
        "etapas": [
          {
            "titulo": "Não há filho com a letra",
            "detalhe": "Cria uma folha com todo o resto da chave"
          },
          {
            "titulo": "O rótulo inteiro coincide",
            "detalhe": "Desce para o filho e a chave avança"
          },
          {
            "titulo": "Só o começo coincide",
            "detalhe": "Divide: nó com a parte comum e o resto vira filho"
          },
          {
            "titulo": "A chave acaba num nó",
            "detalhe": "Basta marcá-lo como fim de palavra"
          }
        ]
      },
      "clips": [
        {
          "speech": "Ao inserir, conte quantas letras do rótulo coincidem com a chave. Se não há filho, crie uma folha com todo o resto. Se só o começo coincide, divida o nó: a parte comum vira um nó novo, e o resto vira filho dele.",
          "durationSeconds": 16,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Inserção",
            "itens": [
              "Folha nova",
              "Descer",
              "Dividir"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Quantas letras coincidem?",
              "nota": "Rótulo × resto da chave",
              "item": 1
            },
            {
              "t": 4.78,
              "pose": "point",
              "text": "Sem filho: folha nova",
              "nota": "Com todo o resto da chave",
              "item": 0
            },
            {
              "t": 8.54,
              "pose": "think",
              "text": "Começo igual: dividir",
              "nota": "Parte comum vira nó novo",
              "item": 2
            }
          ],
          "audio": "audio/s10-c1.mp3",
          "words": "audio/s10-c1.words.json"
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s11",
      "fase": "conceito",
      "title": "Busca: três jeitos de falhar",
      "layout": "processo",
      "body": "Módulo 4 · Comparar rótulos inteiros",
      "visual": {
        "etapas": [
          {
            "titulo": "Falta o filho",
            "detalhe": "Nenhum filho começa com a letra procurada"
          },
          {
            "titulo": "Rótulo não coincide",
            "detalhe": "Inclusive quando a chave acaba no meio de um rótulo"
          },
          {
            "titulo": "Acaba fora do fim",
            "detalhe": "A chave termina num nó sem marca de fim de palavra"
          },
          {
            "titulo": "Busca por prefixo",
            "detalhe": "Acabar no meio de um rótulo é sucesso"
          }
        ]
      },
      "clips": [
        {
          "speech": "A busca exata falha de três jeitos: falta o filho, o rótulo não coincide, ou a chave termina num nó sem marca de fim. Atenção: na busca por prefixo, acabar no meio de um rótulo é sucesso, porque tudo abaixo começa com o prefixo.",
          "durationSeconds": 17,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Busca",
            "itens": [
              "Falta filho",
              "Rótulo diferente",
              "Prefixo"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Três falhas da busca exata",
              "nota": "Filho, rótulo ou marca",
              "item": 0
            },
            {
              "t": 8.38,
              "pose": "think",
              "text": "Busca por prefixo é diferente",
              "nota": "Meio do rótulo = sucesso",
              "item": 2
            },
            {
              "t": 13.42,
              "pose": "point",
              "text": "Tudo abaixo serve",
              "nota": "Todas começam com o prefixo",
              "item": 2
            }
          ],
          "audio": "audio/s11-c1.mp3",
          "words": "audio/s11-c1.words.json"
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s12",
      "fase": "conceito",
      "title": "Remoção: desmarcar, liberar e fundir",
      "layout": "processo",
      "body": "Módulo 4 · Manter a árvore compacta",
      "visual": {
        "etapas": [
          {
            "titulo": "Achar e desmarcar",
            "detalhe": "Tira a marca de fim de palavra"
          },
          {
            "titulo": "Liberar folha inútil",
            "detalhe": "Nó sem marca e sem filhos sai da árvore"
          },
          {
            "titulo": "Fundir",
            "detalhe": "Nó sem marca com um único filho se junta a ele"
          },
          {
            "titulo": "Rótulos se juntam",
            "detalhe": "s + a vira sa"
          }
        ]
      },
      "clips": [
        {
          "speech": "A remoção começa como na trai: desmarca a palavra e libera o nó se ele ficou sem filhos. Mas há um passo a mais. Se um nó que não é fim de palavra ficar com um único filho, ele se funde com esse filho, e os rótulos se juntam.",
          "durationSeconds": 15,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Remoção",
            "itens": [
              "Desmarcar",
              "Liberar",
              "Fundir"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Como na Trie",
              "nota": "Desmarcar e liberar",
              "item": 0
            },
            {
              "t": 5.82,
              "pose": "think",
              "text": "Um passo a mais",
              "nota": "Manter a árvore compacta",
              "item": 2
            },
            {
              "t": 7.98,
              "pose": "point",
              "text": "Fusão dos rótulos",
              "nota": "s + a vira sa",
              "item": 2
            }
          ],
          "audio": "audio/s12-c1.mp3",
          "words": "audio/s12-c1.words.json"
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s13",
      "fase": "conceito",
      "title": "Começo do rótulo é palavra?",
      "layout": "mito-realidade",
      "body": "Módulo 4 · Chave que acaba no meio de um rótulo",
      "visual": {
        "afirmacao": "A árvore tem `cama`, com o nó `ma` abaixo de `ca`. Como `cam` é o começo desse caminho, a busca exata por `cam` encontra uma palavra.",
        "mito": true,
        "dica": "Onde a chave cam termina: num nó ou no meio de um rótulo?",
        "explicacao": "`cam` termina no meio do rótulo `ma`, então a busca exata falha. Só a busca por prefixo responderia sim."
      },
      "motivoClipeExtra": "Atividade interativa: Clipe 1 pausa no desafio e Clipe 2 comenta a resposta após o aluno responder.",
      "clips": [
        {
          "speech": "Leia a afirmação. A árvore tem cama, com o nó ma abaixo de ca. A busca exata por cam encontra uma palavra? Decida se é mito ou realidade. Vou pausar esperando você.",
          "durationSeconds": 14,
          "direction": "looks expectantly at the camera, encouraging smile",
          "pausa": true,
          "avatarLive": true,
          "focus": {
            "mostrar": "afirmação e opções"
          },
          "card": {
            "titulo": "Mito ou realidade?",
            "itens": [
              "Leia a afirmação",
              "Onde cam termina?",
              "Pausa ativa"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Mito ou realidade?",
              "nota": "Busca exata por cam",
              "item": 0
            },
            {
              "t": 5.42,
              "pose": "think",
              "text": "Onde a chave termina?",
              "nota": "Num nó ou no meio do rótulo?",
              "item": 1
            },
            {
              "t": 11.58,
              "pose": "rest",
              "text": "Pausa para sua resposta",
              "nota": "Clique em Mito ou Realidade",
              "item": 2
            }
          ],
          "audio": "audio/s13-c1.mp3",
          "words": "audio/s13-c1.words.json"
        },
        {
          "speech": "É mito. Depois de ca, sobra só a letra eme, mas o rótulo do filho é ma. A chave acaba no meio do rótulo, então a busca exata falha. Já a busca por prefixo diria sim, porque cama começa com cam.",
          "durationSeconds": 16,
          "direction": "satisfied smile, confident tone",
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "Gabarito comentado",
            "itens": [
              "Mito",
              "Meio do rótulo",
              "Prefixo: sim"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "É mito!",
              "nota": "cam não é palavra da árvore",
              "item": 0
            },
            {
              "t": 1.34,
              "pose": "point",
              "text": "Acaba no meio de ma",
              "nota": "O rótulo não coincide",
              "item": 1
            },
            {
              "t": 10.94,
              "pose": "think",
              "text": "Por prefixo: sim",
              "nota": "cama começa com cam",
              "item": 2
            }
          ],
          "audio": "audio/s13-c2.mp3",
          "words": "audio/s13-c2.words.json"
        }
      ],
      "durationSeconds": 30
    },
    {
      "id": "s14",
      "fase": "exemplo",
      "title": "Inserindo casa, caso, cama e ca",
      "layout": "exemplo-resolvido",
      "body": "Módulo 5 · As quatro situações da inserção",
      "visual": {
        "problema": "Inserir `casa`, `caso`, `cama` e `ca`, nessa ordem, numa árvore vazia.",
        "passos": [
          {
            "titulo": "casa",
            "detalhe": "Não há filho com c",
            "resultado": "Folha casa"
          },
          {
            "titulo": "caso",
            "detalhe": "Coincide cas: divide casa em cas + a",
            "resultado": "cas com filhos a e o"
          },
          {
            "titulo": "cama",
            "detalhe": "Coincide ca: divide cas em ca + s",
            "resultado": "ca com filhos s e ma"
          },
          {
            "titulo": "ca",
            "detalhe": "A chave acaba no nó ca",
            "resultado": "Só marca ca como fim"
          }
        ]
      },
      "clips": [
        {
          "speech": "Casa vira uma folha inteira. Caso coincide em cas, então casa se divide em cas e á. Cama coincide só em ca, e cas se divide de novo. Por fim, ca acaba exatamente num nó, que só ganha a marca de fim.",
          "durationSeconds": 15,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 5 · Inserções",
            "itens": [
              "casa",
              "Divisões",
              "ca"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "casa: folha inteira",
              "nota": "Não havia filho com c",
              "item": 0
            },
            {
              "t": 2.22,
              "pose": "think",
              "text": "caso: divide em cas + a",
              "nota": "Primeira divisão",
              "item": 1
            },
            {
              "t": 5.98,
              "pose": "think",
              "text": "cama: divide em ca + s",
              "nota": "Segunda divisão",
              "item": 1
            },
            {
              "t": 9.66,
              "pose": "wave",
              "text": "ca: só a marca de fim",
              "nota": "Nenhum nó novo",
              "item": 2
            }
          ],
          "audio": "audio/s14-c1.mp3",
          "words": "audio/s14-c1.words.json"
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s15",
      "fase": "exemplo",
      "title": "Buscando caso, cam, cas e dia",
      "layout": "exemplo-resolvido",
      "body": "Módulo 5 · Rastreamento da busca exata",
      "visual": {
        "problema": "Na árvore com `casa`, `caso`, `cama` e `ca`, buscar `caso`, `cam`, `cas` e `dia`.",
        "passos": [
          {
            "titulo": "caso",
            "detalhe": "ca, depois s, depois o",
            "resultado": "Encontra"
          },
          {
            "titulo": "cam",
            "detalhe": "Acaba no meio do rótulo ma",
            "resultado": "Falha"
          },
          {
            "titulo": "cas",
            "detalhe": "Acaba no nó s, sem marca de fim",
            "resultado": "Falha"
          },
          {
            "titulo": "dia",
            "detalhe": "Não há filho com d",
            "resultado": "Falha"
          }
        ]
      },
      "clips": [
        {
          "speech": "Caso percorre ca, esse e o, e o último nó tem a marca: encontrou. Cam acaba no meio do rótulo ma. Cas acaba no nó esse, que não é fim de palavra. E dia nem começa, porque não há filho com dê.",
          "durationSeconds": 15,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 5 · Buscas",
            "itens": [
              "caso",
              "cam e cas",
              "dia"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "caso: encontra",
              "nota": "ca, s e o, com marca",
              "item": 0
            },
            {
              "t": 5.02,
              "pose": "think",
              "text": "cam e cas: falham",
              "nota": "Meio do rótulo; nó sem marca",
              "item": 1
            },
            {
              "t": 11.26,
              "pose": "point",
              "text": "dia: falta o filho",
              "nota": "Nenhum filho começa com d",
              "item": 2
            }
          ],
          "audio": "audio/s15-c1.mp3",
          "words": "audio/s15-c1.words.json"
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s16",
      "fase": "exemplo",
      "title": "Removendo caso, ca e cama",
      "layout": "exemplo-resolvido",
      "body": "Módulo 5 · Fusões na remoção",
      "visual": {
        "problema": "Na mesma árvore, remover `caso`, depois `ca` e depois `cama`.",
        "passos": [
          {
            "titulo": "caso",
            "detalhe": "Libera o; s fica com um filho e se funde",
            "resultado": "s + a vira sa"
          },
          {
            "titulo": "ca",
            "detalhe": "Só desmarca: ca ainda tem dois filhos",
            "resultado": "Nada se funde"
          },
          {
            "titulo": "cama",
            "detalhe": "Libera ma; ca, sem marca, fica com um filho",
            "resultado": "ca + sa vira casa"
          }
        ],
        "resultado": "A árvore volta a ter um único nó: `casa`."
      },
      "clips": [
        {
          "speech": "Removendo caso, o nó o sai, e esse fica com um filho só: os dois viram sa. Remover ca só tira a marca, porque ca ainda tem dois filhos. Removendo cama, ca fica sem marca e com um filho, e tudo vira casa de novo.",
          "durationSeconds": 17,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 5 · Remoções",
            "itens": [
              "caso",
              "ca",
              "cama"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "caso: s + a vira sa",
              "nota": "Primeira fusão",
              "item": 0
            },
            {
              "t": 6.14,
              "pose": "think",
              "text": "ca: só desmarca",
              "nota": "Ainda tem dois filhos",
              "item": 1
            },
            {
              "t": 10.86,
              "pose": "wave",
              "text": "cama: ca + sa vira casa",
              "nota": "Volta a um nó só",
              "item": 2
            }
          ],
          "audio": "audio/s16-c1.mp3",
          "words": "audio/s16-c1.words.json"
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s17",
      "fase": "pratica",
      "title": "O que acontece ao inserir cola?",
      "layout": "quiz",
      "body": "Módulo 5 · Verificação: inserção com divisão",
      "visual": {
        "pergunta": "A árvore tem `ca` (fim de palavra) com os filhos `s` e `ma`. O que acontece ao inserir `cola`?",
        "opcoes": [
          {
            "texto": "Cria a folha cola direto na raiz",
            "correta": false,
            "feedback": "Já existe um filho que começa com c: é o nó ca."
          },
          {
            "texto": "Divide ca em c + a e cria a folha ola",
            "correta": true,
            "feedback": "Isso! Só a letra c coincide, então ca é dividido."
          },
          {
            "texto": "Desce para ca e cria a folha la",
            "correta": false,
            "feedback": "Para descer, o rótulo ca inteiro teria de coincidir, mas cola segue com o."
          }
        ],
        "dica": "Conte quantas letras do rótulo ca coincidem com cola.",
        "explicacao": "Só o c coincide: nasce o nó c, com filhos a (o antigo ca, ainda fim de palavra) e ola."
      },
      "motivoClipeExtra": "Atividade interativa: Clipe 1 pausa no desafio e Clipe 2 comenta a resposta após o aluno responder.",
      "clips": [
        {
          "speech": "Sua vez. A árvore tem ca, fim de palavra, com os filhos esse e ma. O que acontece ao inserir cola? Conte quantas letras do rótulo coincidem e escolha uma alternativa. Vou pausar esperando você.",
          "durationSeconds": 16,
          "direction": "looks expectantly at the camera, encouraging smile",
          "pausa": true,
          "avatarLive": true,
          "focus": {
            "mostrar": "pergunta e opções"
          },
          "card": {
            "titulo": "Desafio · Inserção",
            "itens": [
              "Inserir cola",
              "Letras em comum",
              "Pausa ativa"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Sua vez: inserir cola",
              "nota": "Árvore com ca, s e ma",
              "item": 0
            },
            {
              "t": 8.86,
              "pose": "think",
              "text": "Quantas letras coincidem?",
              "nota": "Rótulo ca × chave cola",
              "item": 1
            },
            {
              "t": 13.5,
              "pose": "rest",
              "text": "Pausa para sua resposta",
              "nota": "Clique em uma alternativa",
              "item": 2
            }
          ],
          "audio": "audio/s17-c1.mp3",
          "words": "audio/s17-c1.words.json"
        },
        {
          "speech": "A resposta é dividir. Só a letra cê coincide, então nasce o nó cê. O antigo ca vira o filho á, que continua marcado como fim de palavra, e cola entra como a folha ola.",
          "durationSeconds": 13,
          "direction": "satisfied smile, confident tone",
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "Gabarito comentado",
            "itens": [
              "Dividir",
              "Nó c",
              "Folha ola"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Resposta: dividir ca",
              "nota": "Só o c coincide",
              "item": 0
            },
            {
              "t": 5.9,
              "pose": "point",
              "text": "ca vira c + a",
              "nota": "a continua fim de palavra",
              "item": 1
            },
            {
              "t": 10.3,
              "pose": "point",
              "text": "cola vira a folha ola",
              "nota": "Filha do novo nó c",
              "item": 2
            }
          ],
          "audio": "audio/s17-c2.mp3",
          "words": "audio/s17-c2.words.json"
        }
      ],
      "durationSeconds": 29
    },
    {
      "id": "s18",
      "fase": "conceito",
      "title": "Mesmo tempo da Trie, menos nós",
      "layout": "tabela",
      "body": "Análise de complexidade · m chave, n palavras, σ alfabeto",
      "visual": {
        "colunas": [
          "Operação",
          "Custo",
          "Observação"
        ],
        "linhas": [
          [
            "Busca",
            "O(m)",
            "Cada caractere comparado uma vez"
          ],
          [
            "Inserção",
            "O(m)",
            "Divide no máximo um nó"
          ],
          [
            "Remoção",
            "O(m · σ)",
            "Confere os filhos de cada nó do caminho"
          ],
          [
            "Número de nós",
            "O(n)",
            "No máximo cerca de 2n"
          ]
        ]
      },
      "clips": [
        {
          "speech": "O tempo é o mesmo da trai: depende do tamanho da chave, não do número de palavras. O ganho está no número de nós. Na trai ele cresce com as letras dos prefixos; na Radix fica limitado a cerca de dois ene, por mais longas que sejam as palavras.",
          "durationSeconds": 17,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Complexidade",
            "itens": [
              "Tempo O(m)",
              "Remoção",
              "Até 2n nós"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Tempo: ó de m",
              "nota": "Igual ao da Trie",
              "item": 0,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 5.66,
              "pose": "think",
              "text": "O ganho está nos nós",
              "nota": "Remoção confere os filhos",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 11.18,
              "pose": "point",
              "text": "No máximo cerca de 2n",
              "nota": "Independe do tamanho",
              "item": 2,
              "linhas": [
                4,
                4
              ]
            }
          ],
          "audio": "audio/s18-c1.mp3",
          "words": "audio/s18-c1.words.json"
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s19",
      "fase": "conceito",
      "title": "Trie, Radix ou Patricia?",
      "layout": "comparativo",
      "body": "Comparação com outras estruturas",
      "visual": {
        "colunas": [
          "Estrutura",
          "Cada nó guarda",
          "Número de nós",
          "Inserção"
        ],
        "linhas": [
          [
            "Trie",
            "Uma letra",
            "Um por letra dos prefixos",
            "Só cria nós"
          ],
          [
            "Radix",
            "Um trecho (rótulo)",
            "Cerca de 2n",
            "Pode dividir um nó"
          ],
          [
            "Patricia",
            "O bit a testar",
            "n − 1 internos e n folhas",
            "Um nó interno por chave"
          ]
        ]
      },
      "clips": [
        {
          "speech": "As três são da mesma família. A trai guarda uma letra por nó; a Radix guarda trechos e mantém cerca de dois ene nós; a Patricia, binária, guarda só o bit a testar e tem exatamente ene folhas e ene menos um nós internos.",
          "durationSeconds": 15,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Comparação",
            "itens": [
              "Trie",
              "Radix",
              "Patricia"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Trie: uma letra por nó",
              "nota": "Muitos nós",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 4.46,
              "pose": "point",
              "text": "Radix: trechos de texto",
              "nota": "Cerca de 2n nós",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 8.06,
              "pose": "think",
              "text": "Patricia: o bit a testar",
              "nota": "n − 1 internos e n folhas",
              "item": 2,
              "linhas": [
                3,
                3
              ]
            }
          ],
          "audio": "audio/s19-c1.mp3",
          "words": "audio/s19-c1.words.json"
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s20",
      "fase": "exemplo",
      "title": "Onde a Radix é usada",
      "layout": "aplicacao",
      "body": "Aplicações e cenários reais",
      "visual": {
        "itens": [
          {
            "nome": "Roteadores de URL",
            "detalhe": "Rotas como /usuarios/perfil compartilham prefixos"
          },
          {
            "nome": "Bancos em memória",
            "detalhe": "O Redis guarda chaves de streams numa Radix"
          },
          {
            "nome": "Autocompletar e dicionários",
            "detalhe": "Menos memória que a Trie com palavras longas"
          },
          {
            "nome": "Roteamento IP",
            "detalhe": "Tries binárias compactas, da mesma família"
          }
        ]
      },
      "clips": [
        {
          "speech": "Servidores web usam a Radix para achar a rota de uma URL, porque rotas compartilham longos prefixos. O Redis guarda as chaves dos streams numa Radix. E o autocompletar economiza memória quando as palavras são longas.",
          "durationSeconds": 16,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Aplicações",
            "itens": [
              "Rotas web",
              "Redis",
              "Autocompletar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Rotas de servidores web",
              "nota": "Prefixos longos em comum",
              "item": 0
            },
            {
              "t": 7.42,
              "pose": "point",
              "text": "Redis",
              "nota": "Chaves dos streams",
              "item": 1
            },
            {
              "t": 11.18,
              "pose": "wave",
              "text": "Autocompletar",
              "nota": "Menos memória que a Trie",
              "item": 2
            }
          ],
          "audio": "audio/s20-c1.mp3",
          "words": "audio/s20-c1.words.json"
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s21",
      "fase": "sintese",
      "title": "Quatro ideias para levar",
      "layout": "recap",
      "body": "Síntese da aula",
      "visual": {
        "cartoes": [
          {
            "frente": "O que a Radix junta?",
            "verso": "Cadeias de nós com um único filho, num só nó com rótulo."
          },
          {
            "frente": "Quando a inserção divide um nó?",
            "verso": "Quando só o começo do rótulo coincide com a chave."
          },
          {
            "frente": "Quando a remoção funde nós?",
            "verso": "Quando um nó sem marca de fim fica com um único filho."
          },
          {
            "frente": "Quantos nós, no máximo?",
            "verso": "Cerca de 2n, para n palavras."
          }
        ]
      },
      "clips": [
        {
          "speech": "Para fechar: a Radix junta cadeias de filho único em nós com rótulos, a inserção divide quando só o começo do rótulo coincide, a remoção funde para continuar compacta, e o total fica em cerca de dois ene nós. Vire os cartões para revisar. Bom estudo!",
          "durationSeconds": 18,
          "direction": "satisfied smile, confident tone, slow nod on the key word",
          "avatarLive": true,
          "card": {
            "titulo": "Síntese · Radix",
            "itens": [
              "Rótulos",
              "Dividir e fundir",
              "Até 2n nós"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Nós com rótulos",
              "nota": "Sem cadeias de filho único",
              "item": 0
            },
            {
              "t": 4.38,
              "pose": "point",
              "text": "Dividir e fundir",
              "nota": "Inserção e remoção",
              "item": 1
            },
            {
              "t": 10.38,
              "pose": "wave",
              "text": "Cerca de 2n nós",
              "nota": "Vire os cartões para revisar",
              "item": 2
            }
          ],
          "audio": "audio/s21-c1.mp3",
          "words": "audio/s21-c1.words.json"
        }
      ],
      "durationSeconds": 18
    }
  ]
}
```
