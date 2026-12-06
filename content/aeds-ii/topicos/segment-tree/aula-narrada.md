```aula-narrada
{
  "tema": "Segment Tree",
  "config": {
    "personagem": "Professor AEDS 2",
    "arquitetura": "avatarLive",
    "maxSlides": 30,
    "charsPorSegundo": 14.5,
    "glossarioPronuncia": {
      "AEDS 2": "AEDS dois",
      "Segment Tree": "ségment tri",
      "O(log n)": "ó de log ene",
      "O(n)": "ó de ene",
      "2n": "dois ene",
      "4n": "quatro ene",
      "mdc": "eme dê cê",
      "v[i]": "vê i"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "Somar trechos e trocar valores",
      "layout": "gancho",
      "body": "Módulo 1 · Duas operações que se repetem",
      "visual": {
        "cenario": "Um vetor com milhares de números recebe, misturadas, duas operações: somar um trecho v[a..b] e trocar um valor v[i]. Cada solução simples é rápida numa operação e lenta na outra.",
        "objetivos": [
          "Montar uma árvore com somas de trechos do vetor",
          "Consultar intervalos e atualizar posições",
          "Comparar com o vetor comum e as somas acumuladas"
        ]
      },
      "conexao": {
        "texto": "Usa a ideia de árvore binária guardada em vetor, a mesma do heap."
      },
      "clips": [
        {
          "speech": "Imagine um vetor com milhares de números e duas operações que chegam misturadas: somar um trecho e trocar um valor. O vetor comum troca rápido, mas soma devagar. Guardar as somas acumuladas faz o contrário. Dá para ter as duas rápidas?",
          "durationSeconds": 17,
          "direction": "warm smile, welcoming",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 1 · O problema",
            "itens": [
              "Somar trecho",
              "Trocar valor",
              "As duas rápidas?"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Somar e trocar, misturados",
              "nota": "Milhares de operações",
              "item": 0
            },
            {
              "t": 7.02,
              "pose": "point",
              "text": "Cada solução falha numa",
              "nota": "Vetor comum × acumuladas",
              "item": 1
            },
            {
              "t": 14.14,
              "pose": "think",
              "text": "As duas rápidas?",
              "nota": "É o que esta aula responde",
              "item": 2
            }
          ],
          "audio": "audio/s01-c1.mp3",
          "words": "audio/s01-c1.words.json"
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s02",
      "fase": "previo",
      "title": "Objetivos desta aula sobre Segment Tree",
      "layout": "abertura",
      "body": "Módulo 1 · Segment Tree em AEDS 2",
      "visual": {
        "topicos": [
          "Explicar por que vetor comum e somas acumuladas não bastam",
          "Representar a árvore num vetor, com a raiz na posição 1",
          "Executar construção, consulta de intervalo e atualização",
          "Analisar o custo e o espaço ocupado"
        ]
      },
      "conexao": {
        "texto": "Pré-requisitos: árvores binárias, recursão e a representação do heap em vetor."
      },
      "clips": [
        {
          "speech": "Nesta aula de éds dois, você vai entender o que a ségment tri resolve, guardá-la num vetor como o heap, executar a construção, a consulta de um intervalo e a atualização de uma posição, e medir quanto cada uma custa.",
          "durationSeconds": 14,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 1 · Objetivos",
            "itens": [
              "O problema",
              "Vetor como heap",
              "Três operações"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "O que ela resolve",
              "nota": "Somas de trechos que mudam",
              "item": 0
            },
            {
              "t": 4.14,
              "pose": "point",
              "text": "Guardada num vetor",
              "nota": "Como o heap",
              "item": 1
            },
            {
              "t": 6.14,
              "pose": "think",
              "text": "Construir, consultar, atualizar",
              "nota": "E medir o custo",
              "item": 2
            }
          ],
          "audio": "audio/s02-c1.mp3",
          "words": "audio/s02-c1.words.json"
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s03",
      "fase": "conceito",
      "title": "Segment Tree: somas de trechos",
      "layout": "definicao",
      "body": "Módulo 2 · Definição",
      "visual": {
        "termo": "Segment Tree (árvore de segmentos)",
        "definicao": "Árvore binária em que cada nó cobre um trecho v[ini..fim] do vetor e guarda a soma desse trecho.",
        "exemplo": "A raiz cobre o vetor inteiro e guarda a soma de todos os elementos.",
        "contraexemplo": "Guardar só os valores do vetor e somar elemento por elemento a cada consulta."
      },
      "glossario": {
        "Trecho": "Parte contígua do vetor, de v[ini] até v[fim].",
        "Folha": "Nó que cobre um único elemento e guarda o próprio v[i].",
        "Consulta de intervalo": "Soma de v[a..b] pedida à árvore.",
        "Elemento neutro": "Valor que não muda o resultado da operação, como o 0 na soma."
      },
      "clips": [
        {
          "speech": "A ségment tri, ou árvore de segmentos, é uma árvore binária em que cada nó cobre um trecho do vetor e guarda a soma desse trecho. Assim, qualquer intervalo pode ser montado juntando poucas somas prontas.",
          "durationSeconds": 14,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Definição",
            "itens": [
              "Nó = trecho",
              "Soma pronta",
              "Poucos pedaços"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Árvore de segmentos",
              "nota": "Uma árvore binária",
              "item": 0
            },
            {
              "t": 4.06,
              "pose": "point",
              "text": "Cada nó cobre um trecho",
              "nota": "E guarda a soma dele",
              "item": 1
            },
            {
              "t": 7.98,
              "pose": "think",
              "text": "Juntar poucas somas",
              "nota": "Qualquer intervalo",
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
      "title": "Quatro regras da árvore de segmentos",
      "layout": "conceito",
      "body": "Módulo 2 · Princípios e propriedades",
      "visual": {
        "pontos": [
          "A raiz cobre o vetor inteiro, v[0..n−1]",
          "Um trecho é dividido ao meio: meio = (ini + fim) / 2",
          "Filho esquerdo cobre v[ini..meio]; o direito, v[meio+1..fim]",
          "Folhas cobrem um único elemento e guardam v[i]"
        ]
      },
      "clips": [
        {
          "speech": "A raiz cobre o vetor inteiro. Todo trecho com mais de um elemento é dividido ao meio: a metade esquerda vai para um filho e a direita para o outro. As folhas cobrem um elemento só. Por isso, todo nó interno vale a soma dos dois filhos.",
          "durationSeconds": 16,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Propriedades",
            "itens": [
              "Raiz = vetor",
              "Dividir ao meio",
              "Soma dos filhos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A raiz cobre tudo",
              "nota": "De v[0] até v[n − 1]",
              "item": 0
            },
            {
              "t": 2.38,
              "pose": "point",
              "text": "Cada trecho se divide ao meio",
              "nota": "Metade para cada filho",
              "item": 1
            },
            {
              "t": 11.98,
              "pose": "think",
              "text": "Nó interno = soma dos filhos",
              "nota": "A regra que sustenta tudo",
              "item": 2
            }
          ],
          "audio": "audio/s04-c1.mp3",
          "words": "audio/s04-c1.words.json"
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s05",
      "fase": "conceito",
      "title": "Duas soluções simples, um defeito cada",
      "layout": "comparativo",
      "body": "Módulo 2 · O que a Segment Tree melhora",
      "visual": {
        "colunas": [
          "Solução",
          "Somar v[a..b]",
          "Trocar v[i]"
        ],
        "linhas": [
          [
            "Vetor comum",
            "O(n)",
            "O(1)"
          ],
          [
            "Somas acumuladas",
            "O(1)",
            "O(n)"
          ],
          [
            "Segment Tree",
            "O(log n)",
            "O(log n)"
          ]
        ]
      },
      "clips": [
        {
          "speech": "No vetor comum, trocar é imediato, mas somar exige percorrer o trecho. Nas somas acumuladas, a soma sai numa conta só, mas trocar um valor obriga a refazer tudo depois dele. A ségment tri fica no meio: as duas custam ó de log ene.",
          "durationSeconds": 17,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Comparação",
            "itens": [
              "Vetor comum",
              "Acumuladas",
              "O(log n)"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Vetor comum: soma lenta",
              "nota": "Percorre o trecho inteiro",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 5.42,
              "pose": "think",
              "text": "Acumuladas: troca lenta",
              "nota": "Refaz as somas seguintes",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 12.62,
              "pose": "wave",
              "text": "As duas em O(log n)",
              "nota": "O meio do caminho",
              "item": 2,
              "linhas": [
                3,
                3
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
      "title": "Mínimo, máximo e mdc também",
      "layout": "tabela",
      "body": "Módulo 2 · Outras operações associativas",
      "visual": {
        "colunas": [
          "Operação",
          "Junta os filhos com",
          "Nó fora devolve"
        ],
        "linhas": [
          [
            "Soma",
            "esq + dir",
            "0"
          ],
          [
            "Mínimo",
            "o menor dos dois",
            "+∞"
          ],
          [
            "Máximo",
            "o maior dos dois",
            "−∞"
          ],
          [
            "Máximo divisor comum",
            "mdc(esq, dir)",
            "0"
          ]
        ]
      },
      "clips": [
        {
          "speech": "A soma é o caso mais comum, mas qualquer operação associativa serve, como mínimo, máximo ou eme dê cê. Mudam só duas coisas: como os filhos são juntados e o elemento neutro, que um nó fora do intervalo devolve sem atrapalhar o resultado.",
          "durationSeconds": 17,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Outras operações",
            "itens": [
              "Associativa",
              "Juntar filhos",
              "Neutro"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Soma, o caso mais comum",
              "nota": "Neutro: zero",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 4.46,
              "pose": "point",
              "text": "Mínimo, máximo e mdc",
              "nota": "Também associativas",
              "item": 0,
              "linhas": [
                2,
                4
              ]
            },
            {
              "t": 7.58,
              "pose": "think",
              "text": "Muda o neutro",
              "nota": "O que o nó fora devolve",
              "item": 2,
              "linhas": [
                2,
                4
              ]
            }
          ],
          "audio": "audio/s06-c1.mp3",
          "words": "audio/s06-c1.words.json"
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s07",
      "fase": "conceito",
      "title": "Seis valores em onze nós",
      "layout": "diagrama",
      "body": "Módulo 3 · v = {2, 5, 1, 4, 9, 3}",
      "visual": {
        "figura": "img/segtree-exemplo.svg",
        "legenda": "Segment Tree de somas para v = {2, 5, 1, 4, 9, 3}: a raiz guarda 24, os filhos 8 e 16. Nós azuis guardam somas de trechos; vermelhos são folhas."
      },
      "clips": [
        {
          "speech": "Siga o diagrama. A raiz guarda vinte e quatro, a soma do vetor inteiro. O filho esquerdo guarda oito, de dois mais cinco mais um, e o direito, dezesseis. Como seis não é potência de dois, algumas folhas ficam um nível acima das outras.",
          "durationSeconds": 18,
          "direction": "glances briefly to the side as if looking at the slide",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 3 · Estrutura",
            "itens": [
              "Raiz 24",
              "Filhos 8 e 16",
              "Folhas"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Raiz: 24",
              "nota": "A soma do vetor inteiro",
              "item": 0
            },
            {
              "t": 5.74,
              "pose": "point",
              "text": "Filhos: 8 e 16",
              "nota": "v[0..2] e v[3..5]",
              "item": 1
            },
            {
              "t": 11.82,
              "pose": "think",
              "text": "Folhas em níveis diferentes",
              "nota": "6 não é potência de 2",
              "item": 2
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
      "fase": "conceito",
      "title": "A árvore guardada num vetor",
      "layout": "conceito",
      "body": "Módulo 3 · Sem ponteiros, como no heap",
      "visual": {
        "pontos": [
          "A raiz fica na posição 1; a posição 0 não é usada",
          "Filhos do nó k: posições 2k e 2k + 1",
          "O vetor da árvore tem 4n posições, por segurança",
          "Os trechos não são guardados: são recalculados na descida"
        ]
      },
      "clips": [
        {
          "speech": "Como no heap, a árvore mora num vetor. A raiz fica na posição um, e os filhos do nó cá ficam em dois cá e dois cá mais um. O vetor tem quatro ene posições, uma margem segura. E os trechos não são guardados: são recalculados durante a descida.",
          "durationSeconds": 18,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 3 · Representação",
            "itens": [
              "Raiz em 1",
              "2k e 2k + 1",
              "4n posições"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Um vetor, como no heap",
              "nota": "Sem ponteiros",
              "item": 0
            },
            {
              "t": 3.02,
              "pose": "point",
              "text": "Filhos em 2k e 2k + 1",
              "nota": "O índice já diz onde estão",
              "item": 1
            },
            {
              "t": 8.86,
              "pose": "think",
              "text": "4n posições",
              "nota": "Trechos recalculados",
              "item": 2
            }
          ],
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json"
        }
      ],
      "durationSeconds": 18
    },
    {
      "id": "s09",
      "fase": "conceito",
      "title": "O que deve continuar verdadeiro",
      "layout": "conceito",
      "body": "Módulo 3 · Invariantes da árvore",
      "visual": {
        "pontos": [
          "Todo nó interno vale a soma dos dois filhos",
          "Cada folha guarda exatamente o valor de v[i]",
          "A árvore tem 2n − 1 nós",
          "A altura é ⌈log₂ n⌉"
        ]
      },
      "erroComum": "Reservar só 2n posições para a árvore: quando n não é potência de 2, o maior índice pode passar de 2n e sair do vetor.",
      "clips": [
        {
          "speech": "Depois de qualquer operação, estas regras precisam valer. A primeira é a mais importante: todo nó interno vale a soma dos dois filhos. A árvore tem dois ene menos um nós, e sua altura cresce com o logaritmo de ene.",
          "durationSeconds": 15,
          "direction": "serious, careful tone, leans slightly toward the camera",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 3 · Invariantes",
            "itens": [
              "Soma dos filhos",
              "2n − 1 nós",
              "Altura log n"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Regras após cada operação",
              "nota": "Construir e atualizar preservam",
              "item": 0
            },
            {
              "t": 4.06,
              "pose": "think",
              "text": "Nó = soma dos filhos",
              "nota": "A regra mais importante",
              "item": 0
            },
            {
              "t": 9.42,
              "pose": "point",
              "text": "2n − 1 nós, altura log n",
              "nota": "Poucos níveis",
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
      "title": "Estratégia: dividir ao meio, recursivamente",
      "layout": "conceito",
      "body": "Módulo 4 · Ideia central das operações",
      "visual": {
        "pontos": [
          "Toda operação começa na raiz, com o trecho 0..n−1",
          "Cada chamada divide o trecho em meio e repassa as metades",
          "Na volta, o nó combina as respostas dos filhos",
          "Só os nós necessários são visitados"
        ]
      },
      "clips": [
        {
          "speech": "As três operações usam a mesma estratégia. Começam na raiz, com o vetor inteiro, e dividem o trecho ao meio a cada nível. Na volta da recursão, cada nó combina o que os filhos responderam.",
          "durationSeconds": 14,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Estratégia",
            "itens": [
              "Começa na raiz",
              "Divide ao meio",
              "Combina na volta"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Mesma estratégia",
              "nota": "Construir, consultar, atualizar",
              "item": 0
            },
            {
              "t": 3.26,
              "pose": "point",
              "text": "Divide o trecho ao meio",
              "nota": "Um nível de cada vez",
              "item": 1
            },
            {
              "t": 9.02,
              "pose": "think",
              "text": "Combina na volta",
              "nota": "Soma das respostas dos filhos",
              "item": 2
            }
          ],
          "audio": "audio/s10-c1.mp3",
          "words": "audio/s10-c1.words.json"
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s11",
      "fase": "conceito",
      "title": "Construção: de baixo para cima",
      "layout": "processo",
      "body": "Módulo 4 · Montar todos os nós",
      "visual": {
        "etapas": [
          {
            "titulo": "Trecho com um elemento",
            "detalhe": "O nó é folha e guarda v[ini]"
          },
          {
            "titulo": "Trecho maior",
            "detalhe": "Constrói o filho esquerdo e o direito"
          },
          {
            "titulo": "Na volta",
            "detalhe": "O nó guarda a soma dos dois filhos"
          },
          {
            "titulo": "Custo",
            "detalhe": "Cada nó é calculado uma vez: O(n)"
          }
        ]
      },
      "clips": [
        {
          "speech": "A construção é recursiva. Se o trecho tem um elemento só, o nó é uma folha e guarda o valor do vetor. Senão, constrói os dois filhos e, na volta, guarda a soma deles. Cada nó é calculado uma única vez, por isso custa ó de ene.",
          "durationSeconds": 18,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Construção",
            "itens": [
              "Folha",
              "Dois filhos",
              "O(n)"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Construção recursiva",
              "nota": "Começa pela raiz",
              "item": 0
            },
            {
              "t": 2.3,
              "pose": "point",
              "text": "Um elemento: folha",
              "nota": "Guarda o valor do vetor",
              "item": 0
            },
            {
              "t": 7.66,
              "pose": "think",
              "text": "Soma na volta",
              "nota": "Filhos antes do pai",
              "item": 1
            },
            {
              "t": 12.62,
              "pose": "wave",
              "text": "Construção em O(n)",
              "nota": "Cada nó uma única vez",
              "item": 2
            }
          ],
          "audio": "audio/s11-c1.mp3",
          "words": "audio/s11-c1.words.json"
        }
      ],
      "durationSeconds": 18
    },
    {
      "id": "s12",
      "fase": "conceito",
      "title": "Consulta: fora, dentro ou parcial",
      "layout": "processo",
      "body": "Módulo 4 · Somar v[a..b]",
      "visual": {
        "etapas": [
          {
            "titulo": "Fora",
            "detalhe": "O trecho não toca v[a..b]: devolve 0, sem descer"
          },
          {
            "titulo": "Dentro",
            "detalhe": "O trecho cabe em v[a..b]: devolve o valor guardado"
          },
          {
            "titulo": "Parcial",
            "detalhe": "Pergunta aos dois filhos e soma as respostas"
          },
          {
            "titulo": "Custo",
            "detalhe": "No máximo dois parciais por nível: O(log n)"
          }
        ]
      },
      "clips": [
        {
          "speech": "Para somar um intervalo, compare o trecho de cada nó com ele. Se está fora, o nó devolve zero. Se está dentro, devolve a soma que já guarda, sem descer. Se é parcial, pergunta aos dois filhos e soma as respostas.",
          "durationSeconds": 17,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Consulta",
            "itens": [
              "Fora: zero",
              "Dentro: pronto",
              "Parcial: filhos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Trecho do nó × intervalo",
              "nota": "Três situações",
              "item": 0
            },
            {
              "t": 4.22,
              "pose": "point",
              "text": "Fora: devolve zero",
              "nota": "Dentro: a soma guardada",
              "item": 1
            },
            {
              "t": 11.74,
              "pose": "think",
              "text": "Parcial: pergunta aos filhos",
              "nota": "E soma as duas respostas",
              "item": 2
            }
          ],
          "audio": "audio/s12-c1.mp3",
          "words": "audio/s12-c1.words.json"
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s13",
      "fase": "conceito",
      "title": "Atualização: só um caminho",
      "layout": "processo",
      "body": "Módulo 4 · Trocar v[pos]",
      "visual": {
        "etapas": [
          {
            "titulo": "Descer",
            "detalhe": "Em cada nó, segue o filho cujo trecho contém pos"
          },
          {
            "titulo": "Trocar a folha",
            "detalhe": "A folha de pos recebe o novo valor"
          },
          {
            "titulo": "Recalcular na volta",
            "detalhe": "Cada nó do caminho refaz a soma dos filhos"
          },
          {
            "titulo": "Custo",
            "detalhe": "Um nó por nível: O(log n)"
          }
        ]
      },
      "clips": [
        {
          "speech": "Trocar um valor afeta só a folha dessa posição e os seus ancestrais. A atualização desce escolhendo o filho que contém a posição, troca a folha e, na volta, recalcula a soma de cada nó do caminho. O outro filho nem é visitado.",
          "durationSeconds": 16,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Atualização",
            "itens": [
              "Descer",
              "Trocar a folha",
              "Recalcular"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Só a folha e os ancestrais",
              "nota": "Um caminho até a raiz",
              "item": 0
            },
            {
              "t": 4.62,
              "pose": "point",
              "text": "Desce e troca a folha",
              "nota": "Segue o filho com a posição",
              "item": 1
            },
            {
              "t": 12.78,
              "pose": "think",
              "text": "O outro filho não muda",
              "nota": "Seu trecho não tem a posição",
              "item": 2
            }
          ],
          "audio": "audio/s13-c1.mp3",
          "words": "audio/s13-c1.words.json"
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s14",
      "fase": "conceito",
      "title": "Intervalo maior, consulta mais cara?",
      "layout": "mito-realidade",
      "body": "Módulo 4 · O custo da consulta",
      "visual": {
        "afirmacao": "Quanto maior o intervalo v[a..b], mais nós a consulta visita: somar quase o vetor inteiro custa O(n).",
        "mito": true,
        "dica": "Um nó que fica inteiro dentro do intervalo precisa descer até as folhas?",
        "explicacao": "Nós inteiros dentro do intervalo respondem sem descer. Em cada nível, no máximo dois nós ficam parciais, então a consulta é O(log n) para qualquer intervalo."
      },
      "motivoClipeExtra": "Atividade interativa: Clipe 1 pausa no desafio e Clipe 2 comenta a resposta após o aluno responder.",
      "clips": [
        {
          "speech": "Leia a afirmação: quanto maior o intervalo, mais nós a consulta visita, e somar quase o vetor inteiro custaria ó de ene. Decida se é mito ou realidade. Vou pausar esperando você.",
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
              "Intervalo grande",
              "Pausa ativa"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Mito ou realidade?",
              "nota": "Intervalo grande, custo grande?",
              "item": 0
            },
            {
              "t": 8.22,
              "pose": "think",
              "text": "Precisa descer até as folhas?",
              "nota": "Pense no caso dentro",
              "item": 1
            },
            {
              "t": 10.94,
              "pose": "rest",
              "text": "Pausa para sua resposta",
              "nota": "Clique em Mito ou Realidade",
              "item": 2
            }
          ],
          "audio": "audio/s14-c1.mp3",
          "words": "audio/s14-c1.words.json"
        },
        {
          "speech": "É mito. Um nó que cabe inteiro no intervalo responde na hora, sem descer. Em cada nível, no máximo dois nós ficam parciais. Por isso a consulta é ó de log ene para qualquer intervalo, e o vetor inteiro é respondido pela raiz.",
          "durationSeconds": 17,
          "direction": "satisfied smile, confident tone",
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "Gabarito comentado",
            "itens": [
              "Mito",
              "Dois parciais",
              "O(log n)"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "É mito!",
              "nota": "Intervalo grande não pesa",
              "item": 0
            },
            {
              "t": 5.82,
              "pose": "point",
              "text": "Dois parciais por nível",
              "nota": "Os outros param na hora",
              "item": 1
            },
            {
              "t": 9.9,
              "pose": "think",
              "text": "Sempre O(log n)",
              "nota": "Vetor inteiro: só a raiz",
              "item": 2
            }
          ],
          "audio": "audio/s14-c2.mp3",
          "words": "audio/s14-c2.words.json"
        }
      ],
      "durationSeconds": 31
    },
    {
      "id": "s15",
      "fase": "exemplo",
      "title": "Construindo a árvore de seis valores",
      "layout": "exemplo-resolvido",
      "body": "Módulo 5 · v = {2, 5, 1, 4, 9, 3}",
      "visual": {
        "problema": "Construir a Segment Tree de somas para `v = {2, 5, 1, 4, 9, 3}`.",
        "passos": [
          {
            "titulo": "Folhas",
            "detalhe": "Cada folha copia o seu v[i]",
            "resultado": "2, 5, 1, 4, 9, 3"
          },
          {
            "titulo": "v[0..1] e v[3..4]",
            "detalhe": "2 + 5 e 4 + 9",
            "resultado": "7 e 13"
          },
          {
            "titulo": "v[0..2] e v[3..5]",
            "detalhe": "7 + 1 e 13 + 3",
            "resultado": "8 e 16"
          },
          {
            "titulo": "Raiz v[0..5]",
            "detalhe": "8 + 16",
            "resultado": "24"
          }
        ],
        "resultado": "Onze nós: seis folhas e cinco nós internos."
      },
      "clips": [
        {
          "speech": "As folhas copiam os valores do vetor. Na volta, dois mais cinco dá sete e quatro mais nove dá treze. Depois, sete mais um dá oito e treze mais três dá dezesseis. Por fim, a raiz guarda oito mais dezesseis: vinte e quatro.",
          "durationSeconds": 17,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 5 · Construção",
            "itens": [
              "Folhas",
              "7 e 13",
              "8, 16 e 24"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Folhas copiam o vetor",
              "nota": "2, 5, 1, 4, 9 e 3",
              "item": 0
            },
            {
              "t": 3.02,
              "pose": "point",
              "text": "7 e 13",
              "nota": "v[0..1] e v[3..4]",
              "item": 1
            },
            {
              "t": 7.5,
              "pose": "think",
              "text": "8 e 16",
              "nota": "v[0..2] e v[3..5]",
              "item": 2
            },
            {
              "t": 12.14,
              "pose": "wave",
              "text": "Raiz: 24",
              "nota": "8 + 16",
              "item": 2
            }
          ],
          "audio": "audio/s15-c1.mp3",
          "words": "audio/s15-c1.words.json"
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s16",
      "fase": "exemplo",
      "title": "Somando v[1..4] com três nós",
      "layout": "exemplo-resolvido",
      "body": "Módulo 5 · Consulta de intervalo",
      "visual": {
        "problema": "Na árvore de `v = {2, 5, 1, 4, 9, 3}`, somar `v[1..4]`.",
        "passos": [
          {
            "titulo": "Raiz e v[0..2]",
            "detalhe": "Parciais: perguntam aos filhos",
            "resultado": "Descem"
          },
          {
            "titulo": "v[0..1]",
            "detalhe": "Parcial: v[0] fica fora, v[1] dentro",
            "resultado": "5"
          },
          {
            "titulo": "v[2] e v[3..4]",
            "detalhe": "Dentro: respondem sem descer",
            "resultado": "1 e 13"
          },
          {
            "titulo": "v[5]",
            "detalhe": "Fora do intervalo",
            "resultado": "0"
          }
        ],
        "resultado": "5 + 1 + 13 = 19, juntando só três nós."
      },
      "clips": [
        {
          "speech": "A raiz é parcial e pergunta aos dois filhos. À esquerda, vê um vale cinco e vê dois vale um. À direita, o nó de três a quatro cabe inteiro e devolve treze, sem descer. Vê cinco fica fora. Resultado: dezenove, com três nós.",
          "durationSeconds": 19,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 5 · Consulta",
            "itens": [
              "Parciais",
              "5, 1 e 13",
              "19"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Raiz parcial",
              "nota": "Pergunta aos dois filhos",
              "item": 0
            },
            {
              "t": 0.3,
              "pose": "point",
              "text": "v[1] = 5 e v[2] = 1",
              "nota": "Folhas dentro do intervalo",
              "item": 1
            },
            {
              "t": 7.26,
              "pose": "think",
              "text": "v[3..4] = 13 sem descer",
              "nota": "Nó inteiro dentro",
              "item": 1
            },
            {
              "t": 14.94,
              "pose": "wave",
              "text": "Resposta: 19",
              "nota": "5 + 1 + 13, três nós",
              "item": 2
            }
          ],
          "audio": "audio/s16-c1.mp3",
          "words": "audio/s16-c1.words.json"
        }
      ],
      "durationSeconds": 19
    },
    {
      "id": "s17",
      "fase": "exemplo",
      "title": "Trocando v[2] de 1 para 6",
      "layout": "exemplo-resolvido",
      "body": "Módulo 5 · Atualização de uma posição",
      "visual": {
        "problema": "Na mesma árvore, trocar `v[2]` de 1 para 6.",
        "passos": [
          {
            "titulo": "Descer",
            "detalhe": "Raiz → v[0..2] → folha v[2]",
            "resultado": "Caminho de 3 nós"
          },
          {
            "titulo": "Folha v[2]",
            "detalhe": "Recebe o novo valor",
            "resultado": "6"
          },
          {
            "titulo": "v[0..2]",
            "detalhe": "7 + 6",
            "resultado": "13"
          },
          {
            "titulo": "Raiz",
            "detalhe": "13 + 16",
            "resultado": "29"
          }
        ],
        "resultado": "Só três nós mudam; o lado direito, com 16, nem é visitado."
      },
      "clips": [
        {
          "speech": "A atualização desce da raiz para o nó de zero a dois e chega à folha de vê dois, que passa a valer seis. Na volta, esse nó vira sete mais seis, treze, e a raiz, treze mais dezesseis, vinte e nove. O lado direito nem é visitado.",
          "durationSeconds": 17,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 5 · Atualização",
            "itens": [
              "Folha = 6",
              "13",
              "Raiz 29"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Desce até a folha v[2]",
              "nota": "Raiz → v[0..2] → v[2]",
              "item": 0
            },
            {
              "t": 6.54,
              "pose": "think",
              "text": "v[0..2]: 7 + 6 = 13",
              "nota": "Recalcula na volta",
              "item": 1
            },
            {
              "t": 9.9,
              "pose": "wave",
              "text": "Raiz: 13 + 16 = 29",
              "nota": "Lado direito intocado",
              "item": 2
            }
          ],
          "audio": "audio/s17-c1.mp3",
          "words": "audio/s17-c1.words.json"
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s18",
      "fase": "pratica",
      "title": "Quais nós mudam ao trocar v[4]?",
      "layout": "quiz",
      "body": "Módulo 5 · Verificação: atualização",
      "visual": {
        "pergunta": "Na árvore de `v = {2, 5, 1, 4, 9, 3}`, `v[4]` passa de 9 para 1. Quais nós mudam de valor?",
        "opcoes": [
          {
            "texto": "Só a folha de v[4]",
            "correta": false,
            "feedback": "Os ancestrais da folha também guardam somas que incluem v[4]."
          },
          {
            "texto": "A folha e seus ancestrais: quatro nós",
            "correta": true,
            "feedback": "Isso! Folha v[4], v[3..4], v[3..5] e a raiz."
          },
          {
            "texto": "Todos os nós à direita de v[4]",
            "correta": false,
            "feedback": "Isso seria o vetor de somas acumuladas; aqui só o caminho muda."
          }
        ],
        "dica": "Quais nós cobrem um trecho que contém a posição 4?",
        "explicacao": "Mudam a folha (1), v[3..4] (5), v[3..5] (8) e a raiz (16): o caminho da raiz até a folha."
      },
      "motivoClipeExtra": "Atividade interativa: Clipe 1 pausa no desafio e Clipe 2 comenta a resposta após o aluno responder.",
      "clips": [
        {
          "speech": "Sua vez. Na árvore de seis valores, vê quatro passa de nove para um. Quais nós mudam de valor? Pense em quais trechos contêm a posição quatro e escolha uma alternativa. Vou pausar esperando você.",
          "durationSeconds": 16,
          "direction": "looks expectantly at the camera, encouraging smile",
          "pausa": true,
          "avatarLive": true,
          "focus": {
            "mostrar": "pergunta e opções"
          },
          "card": {
            "titulo": "Desafio · Atualização",
            "itens": [
              "v[4]: 9 → 1",
              "Trechos com 4",
              "Pausa ativa"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Sua vez: trocar v[4]",
              "nota": "De 9 para 1",
              "item": 0
            },
            {
              "t": 8.38,
              "pose": "think",
              "text": "Quais trechos contêm 4?",
              "nota": "Esses nós mudam",
              "item": 1
            },
            {
              "t": 13.1,
              "pose": "rest",
              "text": "Pausa para sua resposta",
              "nota": "Clique em uma alternativa",
              "item": 2
            }
          ],
          "audio": "audio/s18-c1.mp3",
          "words": "audio/s18-c1.words.json"
        },
        {
          "speech": "Mudam quatro nós: a folha de vê quatro, que vira um, o nó de três a quatro, que vira cinco, o nó de três a cinco, que vira oito, e a raiz, que vira dezesseis. É só o caminho até a raiz.",
          "durationSeconds": 14,
          "direction": "satisfied smile, confident tone",
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "Gabarito comentado",
            "itens": [
              "Quatro nós",
              "1, 5 e 8",
              "Raiz 16"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Resposta: quatro nós",
              "nota": "A folha e os ancestrais",
              "item": 0
            },
            {
              "t": 3.66,
              "pose": "point",
              "text": "v[3..4] = 5, v[3..5] = 8",
              "nota": "Recalculados na volta",
              "item": 1
            },
            {
              "t": 8.86,
              "pose": "think",
              "text": "Raiz: 16",
              "nota": "Só o caminho muda",
              "item": 2
            }
          ],
          "audio": "audio/s18-c2.mp3",
          "words": "audio/s18-c2.words.json"
        }
      ],
      "durationSeconds": 30
    },
    {
      "id": "s19",
      "fase": "conceito",
      "title": "Logaritmo nas duas operações",
      "layout": "tabela",
      "body": "Análise de complexidade · n elementos no vetor",
      "visual": {
        "colunas": [
          "Operação",
          "Custo",
          "Observação"
        ],
        "linhas": [
          [
            "Construção",
            "O(n)",
            "Cada um dos 2n − 1 nós uma vez"
          ],
          [
            "Consulta de intervalo",
            "O(log n)",
            "No máximo dois parciais por nível"
          ],
          [
            "Atualização",
            "O(log n)",
            "Só o caminho até a folha"
          ],
          [
            "Espaço",
            "O(n)",
            "Vetor com 4n posições"
          ]
        ]
      },
      "clips": [
        {
          "speech": "A construção custa ó de ene, e a consulta e a atualização, ó de log ene. Para uma sequência de quê operações misturadas, as soluções simples chegam a quê vezes ene. A ségment tri cai para ene mais quê vezes log ene.",
          "durationSeconds": 16,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Complexidade",
            "itens": [
              "Construção O(n)",
              "O(log n)",
              "q operações"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Construção: O(n)",
              "nota": "Uma vez só",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 2.78,
              "pose": "point",
              "text": "Consulta e troca: O(log n)",
              "nota": "Altura da árvore",
              "item": 1,
              "linhas": [
                2,
                3
              ]
            },
            {
              "t": 5.58,
              "pose": "think",
              "text": "q operações: n + q · log n",
              "nota": "Em vez de q · n",
              "item": 2,
              "linhas": [
                2,
                4
              ]
            }
          ],
          "audio": "audio/s19-c1.mp3",
          "words": "audio/s19-c1.words.json"
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s20",
      "fase": "conceito",
      "title": "Vetor, acumuladas ou Segment Tree?",
      "layout": "comparativo",
      "body": "Comparação com outras estruturas",
      "visual": {
        "colunas": [
          "Estrutura",
          "Soma de v[a..b]",
          "Trocar v[i]",
          "Construção"
        ],
        "linhas": [
          [
            "Vetor comum",
            "O(n)",
            "O(1)",
            "Nenhuma"
          ],
          [
            "Somas acumuladas",
            "O(1)",
            "O(n)",
            "O(n)"
          ],
          [
            "Segment Tree",
            "O(log n)",
            "O(log n)",
            "O(n)"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Se o vetor quase não muda, as somas acumuladas são imbatíveis. Se quase não há consultas, o vetor comum basta. Quando as duas operações se misturam, a ségment tri é a escolha equilibrada.",
          "durationSeconds": 14,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Comparação",
            "itens": [
              "Poucas trocas",
              "Poucas somas",
              "Misturadas"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Poucas trocas: acumuladas",
              "nota": "Soma em O(1)",
              "item": 0,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 4.62,
              "pose": "point",
              "text": "Poucas somas: vetor comum",
              "nota": "Troca em O(1)",
              "item": 1,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 8.46,
              "pose": "wave",
              "text": "Misturadas: Segment Tree",
              "nota": "O(log n) nas duas",
              "item": 2,
              "linhas": [
                3,
                3
              ]
            }
          ],
          "audio": "audio/s20-c1.mp3",
          "words": "audio/s20-c1.words.json"
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s21",
      "fase": "exemplo",
      "title": "Onde a Segment Tree é usada",
      "layout": "aplicacao",
      "body": "Aplicações e cenários reais",
      "visual": {
        "itens": [
          {
            "nome": "Planilhas e bancos de dados",
            "detalhe": "=SOMA(B3:B6) refeita a cada edição de célula"
          },
          {
            "nome": "Séries de dados que mudam",
            "detalhe": "Somas, mínimos e máximos em janelas de tempo"
          },
          {
            "nome": "Computação gráfica e geometria",
            "detalhe": "Área coberta por retângulos sobrepostos"
          },
          {
            "nome": "Programação competitiva",
            "detalhe": "Consultas em intervalos com atualizações"
          }
        ]
      },
      "clips": [
        {
          "speech": "Numa planilha com seis meses de vendas, a fórmula de fevereiro a maio junta só três nós. Editar abril recalcula só o caminho até a raiz. A mesma ideia aparece em séries de dados, em geometria e em programação competitiva.",
          "durationSeconds": 16,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Aplicações",
            "itens": [
              "Planilhas",
              "Séries de dados",
              "Competições"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Planilha: =SOMA(B3:B6)",
              "nota": "Fev a Mai com três nós",
              "item": 0
            },
            {
              "t": 5.9,
              "pose": "think",
              "text": "Editar uma célula",
              "nota": "Só o caminho até a raiz",
              "item": 0
            },
            {
              "t": 9.66,
              "pose": "wave",
              "text": "Séries, geometria, maratonas",
              "nota": "Intervalos com atualizações",
              "item": 2
            }
          ],
          "audio": "audio/s21-c1.mp3",
          "words": "audio/s21-c1.words.json"
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s22",
      "fase": "sintese",
      "title": "Quatro ideias para levar",
      "layout": "recap",
      "body": "Síntese da aula",
      "visual": {
        "cartoes": [
          {
            "frente": "O que cada nó guarda?",
            "verso": "A soma do trecho do vetor que ele cobre."
          },
          {
            "frente": "Onde ficam os filhos do nó k?",
            "verso": "Nas posições 2k e 2k + 1 do vetor da árvore."
          },
          {
            "frente": "Quais os três casos da consulta?",
            "verso": "Fora devolve 0, dentro devolve o nó, parcial pergunta aos filhos."
          },
          {
            "frente": "Quanto custam consulta e troca?",
            "verso": "O(log n) cada; a construção custa O(n)."
          }
        ]
      },
      "clips": [
        {
          "speech": "Para fechar: cada nó guarda a soma de um trecho, a árvore mora num vetor como o heap, a consulta junta poucos nós prontos e a atualização refaz só um caminho. As duas em ó de log ene. Vire os cartões para revisar. Bom estudo!",
          "durationSeconds": 17,
          "direction": "satisfied smile, confident tone, slow nod on the key word",
          "avatarLive": true,
          "card": {
            "titulo": "Síntese · Segment Tree",
            "itens": [
              "Somas de trechos",
              "Vetor",
              "O(log n)"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Somas de trechos",
              "nota": "Um nó por trecho",
              "item": 0
            },
            {
              "t": 5.02,
              "pose": "point",
              "text": "Poucos nós, um caminho",
              "nota": "Consulta e atualização",
              "item": 1
            },
            {
              "t": 9.66,
              "pose": "wave",
              "text": "Ambas em O(log n)",
              "nota": "Vire os cartões para revisar",
              "item": 2
            }
          ],
          "audio": "audio/s22-c1.mp3",
          "words": "audio/s22-c1.words.json"
        }
      ],
      "durationSeconds": 17
    }
  ]
}
```
