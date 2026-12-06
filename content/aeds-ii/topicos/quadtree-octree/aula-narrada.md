```aula-narrada
{
  "tema": "QuadTree e Octree",
  "config": {
    "personagem": "Professor AEDS 2",
    "arquitetura": "avatarLive",
    "maxSlides": 30,
    "charsPorSegundo": 14.5,
    "glossarioPronuncia": {
      "AEDS 2": "éds dois",
      "QuadTree": "cuád tri",
      "Octree": "óc tri",
      "Segment Tree": "ségment tri",
      "NO": "noroeste",
      "NE": "nordeste",
      "SO": "sudoeste",
      "SE": "sudeste",
      "O(d)": "ó de dê"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "Quais pontos estão nesta região?",
      "layout": "gancho",
      "body": "Módulo 1 · Pontos no espaço",
      "visual": {
        "cenario": "Um mapa guarda milhares de restaurantes. A cada movimento da tela, o aplicativo precisa mostrar só os que aparecem nela. Com uma lista, cada consulta olha todos os pontos.",
        "objetivos": [
          "Dividir o plano em quadrantes e o espaço em octantes",
          "Inserir, buscar e consultar uma região",
          "Medir a profundidade e reconhecer o desequilíbrio"
        ]
      },
      "conexao": {
        "texto": "Continua a Segment Tree: a mesma ideia de cortar ao meio, agora em duas e três dimensões."
      },
      "clips": [
        {
          "speech": "Um mapa guarda milhares de restaurantes, e a cada movimento da tela o aplicativo precisa mostrar só os que aparecem nela. Numa lista, cada pergunta olha todos os pontos, mesmo que a região seja pequena. Ordenar por xis também não resolve.",
          "durationSeconds": 17,
          "direction": "warm smile, welcoming",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 1 · O problema",
            "itens": [
              "Mapa",
              "Lista: olha tudo",
              "Ordenar não basta"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Quais pontos estão aqui?",
              "nota": "Restaurantes na tela do mapa",
              "item": 0
            },
            {
              "t": 7.42,
              "pose": "point",
              "text": "A lista olha todos",
              "nota": "Mesmo numa região pequena",
              "item": 1
            },
            {
              "t": 13.26,
              "pose": "think",
              "text": "Ordenar por x não basta",
              "nota": "x parecido, y distante",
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
      "title": "Objetivos desta aula sobre QuadTree",
      "layout": "abertura",
      "body": "Módulo 1 · QuadTree e Octree em AEDS 2",
      "visual": {
        "topicos": [
          "Explicar por que uma lista de pontos não basta",
          "Representar regiões, quadrantes e folhas",
          "Executar inserção, busca e consulta de região",
          "Estender a ideia para 3D com a Octree"
        ]
      },
      "conexao": {
        "texto": "Pré-requisitos: árvores, recursão e a Segment Tree (descartar regiões inteiras)."
      },
      "clips": [
        {
          "speech": "Nesta aula de éds dois, você vai entender como a cuád tri divide o plano em quadrantes, executar a inserção, a busca e a consulta de uma região, ver como a óc tri leva a mesma ideia para três dimensões e medir o custo de tudo isso.",
          "durationSeconds": 15,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 1 · Objetivos",
            "itens": [
              "Quadrantes",
              "Três operações",
              "Octree em 3D"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Dividir em quadrantes",
              "nota": "O plano em quatro partes",
              "item": 0
            },
            {
              "t": 5.18,
              "pose": "point",
              "text": "Inserir, buscar, consultar",
              "nota": "Passo a passo",
              "item": 1
            },
            {
              "t": 8.86,
              "pose": "think",
              "text": "Octree: a mesma ideia em 3D",
              "nota": "E o custo de tudo",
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
      "title": "QuadTree: o plano em quadrantes",
      "layout": "definicao",
      "body": "Módulo 2 · Definição",
      "visual": {
        "termo": "QuadTree (árvore de quadrantes)",
        "definicao": "Árvore em que cada nó representa uma região quadrada do plano e, quando dividido, tem quatro filhos, um por quadrante.",
        "exemplo": "A raiz representa o plano inteiro; seus filhos, as quatro metades de lado L/2.",
        "contraexemplo": "Guardar os pontos numa lista e conferir todos a cada consulta."
      },
      "glossario": {
        "Quadrante": "Uma das quatro partes de uma região: NO, NE, SO ou SE.",
        "Octante": "Uma das oito partes de um cubo cortado ao meio em x, y e z.",
        "Folha": "Nó não dividido: guarda um ponto ou está vazio.",
        "Profundidade": "Número de níveis do caminho mais longo da raiz a uma folha."
      },
      "clips": [
        {
          "speech": "A cuád tri é uma árvore em que cada nó representa uma região quadrada do plano. Quando um nó é dividido, ele ganha quatro filhos, um para cada quadrante. A raiz representa o plano inteiro.",
          "durationSeconds": 13,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Definição",
            "itens": [
              "Região quadrada",
              "Quatro filhos",
              "Raiz = plano"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Árvore de quadrantes",
              "nota": "Cada nó é uma região",
              "item": 0
            },
            {
              "t": 4.78,
              "pose": "point",
              "text": "Dividido: quatro filhos",
              "nota": "Um por quadrante",
              "item": 1
            },
            {
              "t": 9.82,
              "pose": "think",
              "text": "A raiz é o plano inteiro",
              "nota": "Os filhos são as metades",
              "item": 2
            }
          ],
          "audio": "audio/s03-c1.mp3",
          "words": "audio/s03-c1.words.json"
        }
      ],
      "durationSeconds": 13
    },
    {
      "id": "s04",
      "fase": "conceito",
      "title": "Quatro regras da QuadTree de pontos",
      "layout": "conceito",
      "body": "Módulo 2 · Princípios e propriedades",
      "visual": {
        "pontos": [
          "Cada nó representa uma região quadrada; a raiz, o plano todo",
          "Nó dividido tem 4 filhos: NO, NE, SO e SE",
          "Folha guarda no máximo um ponto, ou fica vazia",
          "Ponto novo em folha ocupada: a folha se divide"
        ]
      },
      "clips": [
        {
          "speech": "Nesta aula, cada folha guarda no máximo um ponto. Os filhos de um nó dividido são noroeste, nordeste, sudoeste e sudeste. Quando um ponto novo cai numa folha que já tem um ponto, ela se divide em quatro, e os dois pontos são redistribuídos.",
          "durationSeconds": 17,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Propriedades",
            "itens": [
              "Um ponto por folha",
              "NO, NE, SO, SE",
              "Folha cheia divide"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Um ponto por folha",
              "nota": "Ou a folha fica vazia",
              "item": 0
            },
            {
              "t": 3.66,
              "pose": "point",
              "text": "Filhos NO, NE, SO e SE",
              "nota": "Os quatro quadrantes",
              "item": 1
            },
            {
              "t": 9.1,
              "pose": "think",
              "text": "Folha cheia se divide",
              "nota": "Os pontos se redistribuem",
              "item": 2
            }
          ],
          "audio": "audio/s04-c1.mp3",
          "words": "audio/s04-c1.words.json"
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s05",
      "fase": "conceito",
      "title": "Lista de pontos × QuadTree",
      "layout": "comparativo",
      "body": "Módulo 2 · O que a divisão do espaço muda",
      "visual": {
        "colunas": [
          "Aspecto",
          "Lista de pontos",
          "QuadTree"
        ],
        "linhas": [
          [
            "Organiza por",
            "Ordem de chegada",
            "Posição no plano"
          ],
          [
            "Consulta de região",
            "Olha os n pontos",
            "Descarta quadrantes inteiros"
          ],
          [
            "Região vazia",
            "Ainda é percorrida",
            "Uma folha só"
          ],
          [
            "Pontos amontoados",
            "Indiferente",
            "Mais divisões ali"
          ]
        ]
      },
      "clips": [
        {
          "speech": "A lista não sabe onde os pontos estão, então toda consulta olha todos eles. A cuád tri organiza pela posição: uma região vazia vira uma folha só, e uma consulta descarta de uma vez quadrantes inteiros que não encostam na área procurada.",
          "durationSeconds": 16,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Comparação",
            "itens": [
              "Lista",
              "Posição",
              "Descartar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Lista: olha todos",
              "nota": "Não sabe onde estão",
              "item": 0,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 5.42,
              "pose": "point",
              "text": "QuadTree: pela posição",
              "nota": "Região vazia é uma folha",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 10.22,
              "pose": "think",
              "text": "Descarta quadrantes inteiros",
              "nota": "Os que não encostam",
              "item": 2,
              "linhas": [
                2,
                2
              ]
            }
          ],
          "audio": "audio/s05-c1.mp3",
          "words": "audio/s05-c1.words.json"
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s06",
      "fase": "conceito",
      "title": "Cinco pontos num plano 8 × 8",
      "layout": "diagrama",
      "body": "Módulo 3 · A = (2,1), B = (6,6), C = (1,6), D = (3,7), E = (5,1)",
      "visual": {
        "figura": "img/quadtree-exemplo.svg",
        "legenda": "QuadTree com A, B, C, D e E: a raiz tem quatro quadrantes de lado 4, e o quadrante NO, com C e D, foi dividido de novo em quadrantes de lado 2."
      },
      "clips": [
        {
          "speech": "Siga o diagrama. A raiz foi dividida em quatro quadrantes de lado quatro. Nordeste, sudoeste e sudeste têm um ponto cada e continuam folhas. O noroeste tem dois pontos, cê e dê, por isso foi dividido de novo, e duas das novas folhas ficaram vazias.",
          "durationSeconds": 19,
          "direction": "glances briefly to the side as if looking at the slide",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 3 · Estrutura",
            "itens": [
              "Lado 4",
              "Uma folha cada",
              "NO dividido"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Raiz: quatro quadrantes",
              "nota": "Lado 4 cada um",
              "item": 0
            },
            {
              "t": 5.74,
              "pose": "point",
              "text": "NE, SO, SE: um ponto cada",
              "nota": "B, A e E continuam folhas",
              "item": 1
            },
            {
              "t": 10.7,
              "pose": "think",
              "text": "NO tem C e D: dividido",
              "nota": "Duas folhas vazias",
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
      "title": "Octree: o cubo em oito",
      "layout": "diagrama",
      "body": "Módulo 3 · A mesma ideia em 3D",
      "visual": {
        "figura": "img/octree-exemplo.svg",
        "legenda": "Um cubo cortado ao meio em x, y e z forma 2 × 2 × 2 = 8 octantes; cada nó dividido da Octree tem oito filhos."
      },
      "clips": [
        {
          "speech": "A óc tri guarda pontos no espaço, com xis, ípsilon e zê. Cada nó é um cubo, e dividir significa cortá-lo ao meio nas três direções. Isso dá dois vezes dois vezes dois, oito octantes, e por isso cada nó dividido tem oito filhos.",
          "durationSeconds": 17,
          "direction": "glances briefly to the side as if looking at the slide",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 3 · Octree",
            "itens": [
              "Cubos",
              "Três cortes",
              "Oito filhos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Pontos com x, y e z",
              "nota": "Cada nó é um cubo",
              "item": 0
            },
            {
              "t": 6.22,
              "pose": "point",
              "text": "Corta nas três direções",
              "nota": "x, y e z ao meio",
              "item": 1
            },
            {
              "t": 10.22,
              "pose": "think",
              "text": "2 × 2 × 2 = 8 octantes",
              "nota": "Oito filhos por nó",
              "item": 2
            }
          ],
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json"
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s08",
      "fase": "conceito",
      "title": "Como escolher o quadrante",
      "layout": "conceito",
      "body": "Módulo 3 · Duas comparações com o meio",
      "visual": {
        "pontos": [
          "Cada nó sabe seu canto inferior esquerdo e seu lado",
          "Leste: x ≥ canto + lado/2; norte: y ≥ canto + lado/2",
          "As duas respostas escolhem NO, NE, SO ou SE",
          "Na Octree, a terceira comparação usa z"
        ]
      },
      "clips": [
        {
          "speech": "Cada nó conhece o canto e o lado da sua região. Para escolher o quadrante de um ponto, bastam duas perguntas: ele está a leste do meio? Está ao norte do meio? As duas respostas indicam um dos quatro filhos. Na óc tri, entra uma terceira pergunta, com o zê.",
          "durationSeconds": 19,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 3 · Escolher o filho",
            "itens": [
              "Canto e lado",
              "Leste? Norte?",
              "Octree: z"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Canto e lado da região",
              "nota": "Cada nó conhece os seus",
              "item": 0
            },
            {
              "t": 5.58,
              "pose": "think",
              "text": "Leste? Norte?",
              "nota": "Comparar com o meio",
              "item": 1
            },
            {
              "t": 15.1,
              "pose": "point",
              "text": "Octree: pergunta sobre z",
              "nota": "Três comparações",
              "item": 2
            }
          ],
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json"
        }
      ],
      "durationSeconds": 19
    },
    {
      "id": "s09",
      "fase": "conceito",
      "title": "O que deve continuar verdadeiro",
      "layout": "conceito",
      "body": "Módulo 3 · Invariantes e cuidados",
      "visual": {
        "pontos": [
          "Cada folha guarda no máximo um ponto",
          "Os filhos cobrem a região do pai sem sobrar nem faltar",
          "O lado do plano é potência de 2: 4, 8, 16...",
          "Os pontos são diferentes entre si"
        ]
      },
      "erroComum": "Inserir dois pontos com as mesmas coordenadas: a folha seria dividida para sempre. Implementações reais limitam a profundidade ou guardam alguns pontos por folha.",
      "clips": [
        {
          "speech": "Depois de cada inserção, cada folha continua com no máximo um ponto, e os quatro filhos cobrem exatamente a região do pai. Para isso, o lado do plano precisa ser potência de dois. E os pontos precisam ser diferentes: dois pontos iguais nunca se separariam.",
          "durationSeconds": 18,
          "direction": "serious, careful tone, leans slightly toward the camera",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 3 · Invariantes",
            "itens": [
              "Um por folha",
              "Lado 2ᵏ",
              "Pontos distintos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "No máximo um por folha",
              "nota": "Filhos cobrem o pai",
              "item": 0
            },
            {
              "t": 8.14,
              "pose": "think",
              "text": "Lado: potência de 2",
              "nota": "Divisão sem sobras",
              "item": 1
            },
            {
              "t": 12.54,
              "pose": "point",
              "text": "Pontos diferentes",
              "nota": "Iguais nunca se separam",
              "item": 2
            }
          ],
          "audio": "audio/s09-c1.mp3",
          "words": "audio/s09-c1.words.json"
        }
      ],
      "durationSeconds": 18
    },
    {
      "id": "s10",
      "fase": "conceito",
      "title": "Estratégia: descer pelo quadrante certo",
      "layout": "conceito",
      "body": "Módulo 4 · Ideia central das operações",
      "visual": {
        "pontos": [
          "Toda operação começa na raiz, o plano inteiro",
          "Em cada nó, a posição do ponto escolhe o filho",
          "A consulta de região descarta nós que não encostam",
          "Na Octree, o mesmo com oito filhos"
        ]
      },
      "clips": [
        {
          "speech": "As operações começam sempre na raiz. A inserção e a busca seguem um único caminho, escolhendo em cada nó o quadrante do ponto. Já a consulta de região pode visitar vários filhos, mas descarta de uma vez os que não encostam na área procurada.",
          "durationSeconds": 17,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Estratégia",
            "itens": [
              "Raiz",
              "Um caminho",
              "Descartar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Tudo começa na raiz",
              "nota": "O plano inteiro",
              "item": 0
            },
            {
              "t": 3.1,
              "pose": "point",
              "text": "Inserir e buscar: um caminho",
              "nota": "O quadrante do ponto",
              "item": 1
            },
            {
              "t": 9.1,
              "pose": "think",
              "text": "Consulta: descarta regiões",
              "nota": "As que não encostam",
              "item": 2
            }
          ],
          "audio": "audio/s10-c1.mp3",
          "words": "audio/s10-c1.words.json"
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s11",
      "fase": "conceito",
      "title": "Inserção: descer e, se preciso, dividir",
      "layout": "processo",
      "body": "Módulo 4 · Colocar um ponto novo",
      "visual": {
        "etapas": [
          {
            "titulo": "Descer",
            "detalhe": "Escolhe o quadrante do ponto até chegar a uma folha"
          },
          {
            "titulo": "Folha vazia",
            "detalhe": "O ponto fica nela"
          },
          {
            "titulo": "Folha ocupada",
            "detalhe": "Divide em quatro e reinsere os dois pontos"
          },
          {
            "titulo": "Mesmo quadrante de novo",
            "detalhe": "A divisão se repete um nível abaixo"
          }
        ]
      },
      "clips": [
        {
          "speech": "A inserção desce até uma folha. Se ela está vazia, o ponto fica ali. Se já tem um ponto, a folha é dividida em quatro, e os dois pontos são inseridos de novo a partir dela. Se caírem outra vez no mesmo quadrante, a divisão se repete mais abaixo.",
          "durationSeconds": 18,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Inserção",
            "itens": [
              "Descer",
              "Vazia: fica",
              "Ocupada: divide"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Desce até uma folha",
              "nota": "Quadrante por quadrante",
              "item": 0
            },
            {
              "t": 2.54,
              "pose": "point",
              "text": "Folha vazia: o ponto fica",
              "nota": "Nada a dividir",
              "item": 1
            },
            {
              "t": 5.82,
              "pose": "think",
              "text": "Ocupada: divide em quatro",
              "nota": "E reinsere os dois",
              "item": 2
            },
            {
              "t": 12.62,
              "pose": "think",
              "text": "Pode dividir de novo",
              "nota": "Pontos muito próximos",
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
      "title": "Busca: chegar à folha não basta",
      "layout": "processo",
      "body": "Módulo 4 · Encontrar um ponto",
      "visual": {
        "etapas": [
          {
            "titulo": "Descer",
            "detalhe": "Mesmo caminho da inserção, até uma folha"
          },
          {
            "titulo": "Folha vazia",
            "detalhe": "O ponto não está na árvore"
          },
          {
            "titulo": "Folha com ponto",
            "detalhe": "Compara as coordenadas"
          },
          {
            "titulo": "Coordenadas diferentes",
            "detalhe": "É outro ponto da mesma região: não está"
          }
        ]
      },
      "clips": [
        {
          "speech": "A busca segue o mesmo caminho da inserção até uma folha. No fim, é preciso comparar as coordenadas, porque o ponto guardado pode ser outro ponto da mesma região. Só há sucesso se as duas coordenadas forem iguais.",
          "durationSeconds": 15,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Busca",
            "itens": [
              "Mesmo caminho",
              "Comparar",
              "Outro ponto?"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Mesmo caminho da inserção",
              "nota": "Até uma folha",
              "item": 0
            },
            {
              "t": 3.9,
              "pose": "think",
              "text": "Compare as coordenadas",
              "nota": "Pode ser outro ponto",
              "item": 1
            },
            {
              "t": 10.78,
              "pose": "point",
              "text": "x e y iguais: encontrou",
              "nota": "Senão, não está",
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
      "title": "Consulta de região: três casos",
      "layout": "processo",
      "body": "Módulo 4 · Contar os pontos de um retângulo",
      "visual": {
        "etapas": [
          {
            "titulo": "Não encosta",
            "detalhe": "Descarta o nó e todos os descendentes"
          },
          {
            "titulo": "É uma folha",
            "detalhe": "Confere se o ponto está no retângulo"
          },
          {
            "titulo": "Encosta e foi dividido",
            "detalhe": "Consulta os quatro filhos e soma"
          },
          {
            "titulo": "Lembra a Segment Tree",
            "detalhe": "Lá, trechos; aqui, quadrados"
          }
        ]
      },
      "clips": [
        {
          "speech": "Para contar os pontos de um retângulo, compare a região de cada nó com ele. Se não encosta, o nó é descartado com tudo abaixo dele. Se é uma folha, confira o ponto. Se encosta e foi dividido, consulte os quatro filhos e some. É o raciocínio da ségment tri, em duas dimensões.",
          "durationSeconds": 21,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Consulta de região",
            "itens": [
              "Não encosta",
              "Folha",
              "Quatro filhos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Região do nó × retângulo",
              "nota": "Três casos",
              "item": 0
            },
            {
              "t": 5.02,
              "pose": "point",
              "text": "Não encosta: descarta",
              "nota": "Com tudo abaixo dele",
              "item": 0
            },
            {
              "t": 9.42,
              "pose": "think",
              "text": "Folha: confere o ponto",
              "nota": "Dividido: soma os filhos",
              "item": 1
            },
            {
              "t": 16.78,
              "pose": "wave",
              "text": "Como na Segment Tree",
              "nota": "Agora em duas dimensões",
              "item": 2
            }
          ],
          "audio": "audio/s13-c1.mp3",
          "words": "audio/s13-c1.words.json"
        }
      ],
      "durationSeconds": 21
    },
    {
      "id": "s14",
      "fase": "conceito",
      "title": "A ordem de inserção muda a forma?",
      "layout": "mito-realidade",
      "body": "Módulo 4 · A forma da árvore",
      "visual": {
        "afirmacao": "Como na árvore binária de busca, inserir os mesmos pontos em outra ordem gera uma QuadTree com outra forma.",
        "mito": true,
        "dica": "Quem decide onde a QuadTree se divide: a ordem de chegada ou a posição dos pontos?",
        "explicacao": "As divisões acontecem sempre no meio das regiões, e uma região se divide quando tem dois pontos. Só a posição importa: a forma é a mesma em qualquer ordem."
      },
      "motivoClipeExtra": "Atividade interativa: Clipe 1 pausa no desafio e Clipe 2 comenta a resposta após o aluno responder.",
      "clips": [
        {
          "speech": "Leia a afirmação: como na árvore binária de busca, inserir os mesmos pontos em outra ordem gera uma cuád tri com outra forma. Decida se é mito ou realidade. Vou pausar esperando você.",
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
              "Ordem × posição",
              "Pausa ativa"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Mito ou realidade?",
              "nota": "Outra ordem, outra forma?",
              "item": 0
            },
            {
              "t": 8.06,
              "pose": "think",
              "text": "Ordem ou posição?",
              "nota": "Quem decide as divisões",
              "item": 1
            },
            {
              "t": 10.86,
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
          "speech": "É mito. As divisões acontecem sempre no meio das regiões, e uma região se divide quando passa a ter dois pontos. Isso depende só de onde os pontos estão. Por isso, em qualquer ordem, a cuád tri fica com a mesma forma.",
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
              "Sempre no meio",
              "Mesma forma"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "É mito!",
              "nota": "A ordem não importa",
              "item": 0
            },
            {
              "t": 1.26,
              "pose": "point",
              "text": "Divide sempre no meio",
              "nota": "Quando há dois pontos",
              "item": 1
            },
            {
              "t": 11.66,
              "pose": "think",
              "text": "Mesma forma em toda ordem",
              "nota": "Só a posição importa",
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
      "title": "Inserindo A, B, C, D e E",
      "layout": "exemplo-resolvido",
      "body": "Módulo 5 · Duas divisões no plano 8 × 8",
      "visual": {
        "problema": "Inserir A = (2,1), B = (6,6), C = (1,6), D = (3,7) e E = (5,1), nessa ordem, num plano de lado 8.",
        "passos": [
          {
            "titulo": "A",
            "detalhe": "A raiz é uma folha vazia",
            "resultado": "A fica na raiz"
          },
          {
            "titulo": "B",
            "detalhe": "Raiz ocupada: divide; A vai para SO, B para NE",
            "resultado": "1ª divisão"
          },
          {
            "titulo": "C",
            "detalhe": "Cai no quadrante NO, vazio",
            "resultado": "C fica em NO"
          },
          {
            "titulo": "D e E",
            "detalhe": "D cai com C: NO divide. E vai para SE",
            "resultado": "2ª divisão"
          }
        ],
        "resultado": "Nove nós: a raiz, os quatro quadrantes e os quatro filhos de NO."
      },
      "clips": [
        {
          "speech": "Á entra na raiz, que estava vazia. Quando chega bê, a raiz está ocupada e se divide: á vai para sudoeste e bê para nordeste. Cê cai no noroeste, vazio. Dê também cai no noroeste, junto de cê, e ele se divide. Por fim, é vai para sudeste.",
          "durationSeconds": 20,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 5 · Inserções",
            "itens": [
              "A",
              "B divide a raiz",
              "D divide NO"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A: fica na raiz",
              "nota": "A raiz estava vazia",
              "item": 0
            },
            {
              "t": 2.94,
              "pose": "think",
              "text": "B: a raiz se divide",
              "nota": "A vai para SO, B para NE",
              "item": 1
            },
            {
              "t": 14.78,
              "pose": "think",
              "text": "D: o quadrante NO divide",
              "nota": "D cai junto de C",
              "item": 2
            },
            {
              "t": 17.1,
              "pose": "wave",
              "text": "E: vai para SE",
              "nota": "Nove nós no total",
              "item": 2
            }
          ],
          "audio": "audio/s15-c1.mp3",
          "words": "audio/s15-c1.words.json"
        }
      ],
      "durationSeconds": 20
    },
    {
      "id": "s16",
      "fase": "exemplo",
      "title": "Buscando (3,7), (3,6) e (7,2)",
      "layout": "exemplo-resolvido",
      "body": "Módulo 5 · Rastreamento da busca",
      "visual": {
        "problema": "Na QuadTree com A, B, C, D e E, buscar os pontos (3,7), (3,6) e (7,2).",
        "passos": [
          {
            "titulo": "(3,7)",
            "detalhe": "NO, depois NE: folha com D = (3,7)",
            "resultado": "Encontra"
          },
          {
            "titulo": "(3,6)",
            "detalhe": "Mesmo caminho: a folha tem D, não (3,6)",
            "resultado": "Não está"
          },
          {
            "titulo": "(7,2)",
            "detalhe": "SE: a folha tem E = (5,1)",
            "resultado": "Não está"
          }
        ]
      },
      "clips": [
        {
          "speech": "Três, sete desce para noroeste e depois nordeste, e a folha guarda dê, igual: encontrou. Três, seis faz o mesmo caminho, mas a folha guarda dê, que é outro ponto: não está. E sete, dois chega à folha de é, que também é outro ponto.",
          "durationSeconds": 19,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 5 · Buscas",
            "itens": [
              "(3,7)",
              "(3,6)",
              "(7,2)"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "(3,7): encontra D",
              "nota": "NO, depois NE",
              "item": 0
            },
            {
              "t": 7.18,
              "pose": "think",
              "text": "(3,6): mesma folha, outro ponto",
              "nota": "A folha guarda D",
              "item": 1
            },
            {
              "t": 11.26,
              "pose": "point",
              "text": "(7,2): a folha guarda E",
              "nota": "Outro ponto: não está",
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
      "title": "Contando pontos num retângulo",
      "layout": "exemplo-resolvido",
      "body": "Módulo 5 · x de 0 a 3, y de 5 a 7",
      "visual": {
        "problema": "Contar os pontos com x de 0 a 3 e y de 5 a 7.",
        "passos": [
          {
            "titulo": "NE, SO e SE",
            "detalhe": "Não encostam no retângulo",
            "resultado": "Descartados"
          },
          {
            "titulo": "NO",
            "detalhe": "Encosta e foi dividido: olha os quatro filhos",
            "resultado": "Desce"
          },
          {
            "titulo": "Folhas de C e D",
            "detalhe": "(1,6) e (3,7) estão dentro",
            "resultado": "+2"
          },
          {
            "titulo": "Duas folhas vazias",
            "detalhe": "Encostam, mas não têm ponto",
            "resultado": "+0"
          }
        ],
        "resultado": "2 pontos, sem olhar A, B nem E."
      },
      "clips": [
        {
          "speech": "Na raiz, nordeste, sudoeste e sudeste não encostam no retângulo e são descartados inteiros. Só o noroeste encosta, e ele foi dividido. Nos filhos dele, cê e dê estão dentro, e as outras duas folhas estão vazias. Resposta: dois pontos, sem olhar á, bê nem é.",
          "durationSeconds": 21,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 5 · Consulta",
            "itens": [
              "3 descartados",
              "NO desce",
              "Resposta 2"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "NE, SO e SE descartados",
              "nota": "Não encostam no retângulo",
              "item": 0
            },
            {
              "t": 6.62,
              "pose": "think",
              "text": "Só NO encosta",
              "nota": "E foi dividido",
              "item": 1
            },
            {
              "t": 15.74,
              "pose": "wave",
              "text": "Resposta: 2 pontos",
              "nota": "C e D, sem olhar A, B e E",
              "item": 2
            }
          ],
          "audio": "audio/s17-c1.mp3",
          "words": "audio/s17-c1.words.json"
        }
      ],
      "durationSeconds": 21
    },
    {
      "id": "s18",
      "fase": "pratica",
      "title": "O que acontece ao inserir F?",
      "layout": "quiz",
      "body": "Módulo 5 · Verificação: inserção com divisão",
      "visual": {
        "pergunta": "Na QuadTree com A, B, C, D e E, inserimos F = (0,1). O que acontece?",
        "opcoes": [
          {
            "texto": "F fica numa folha vazia de SO",
            "correta": false,
            "feedback": "SO não tem folha vazia: é uma folha só, e ela guarda A."
          },
          {
            "texto": "SO se divide; A e F vão para filhos diferentes",
            "correta": true,
            "feedback": "Isso! A = (2,1) vai para o filho SE de SO; F = (0,1), para o filho SO."
          },
          {
            "texto": "A raiz ganha um quinto filho",
            "correta": false,
            "feedback": "Um nó dividido sempre tem exatamente quatro filhos."
          }
        ],
        "dica": "Em que quadrante da raiz cai F, e quem já está lá?",
        "explicacao": "F cai em SO, que guarda A. SO se divide em quadrantes de lado 2: A = (2,1) fica a leste do meio, F = (0,1) a oeste."
      },
      "motivoClipeExtra": "Atividade interativa: Clipe 1 pausa no desafio e Clipe 2 comenta a resposta após o aluno responder.",
      "clips": [
        {
          "speech": "Sua vez. Na mesma árvore, inserimos éfe, no ponto zero, um. O que acontece? Veja em que quadrante da raiz ele cai e quem já está lá, e escolha uma alternativa. Vou pausar esperando você.",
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
              "F = (0,1)",
              "Quem está lá?",
              "Pausa ativa"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Sua vez: inserir F = (0,1)",
              "nota": "Na árvore com A a E",
              "item": 0
            },
            {
              "t": 7.98,
              "pose": "think",
              "text": "Qual quadrante da raiz?",
              "nota": "E quem já está lá?",
              "item": 1
            },
            {
              "t": 13.66,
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
          "speech": "A resposta é dividir. Éfe cai no sudoeste, que já guarda á. Essa folha se divide em quadrantes de lado dois: á, no ponto dois, um, fica a leste do meio, e éfe, a oeste. Cada um termina numa folha própria.",
          "durationSeconds": 18,
          "direction": "satisfied smile, confident tone",
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "Gabarito comentado",
            "itens": [
              "SO divide",
              "A a leste",
              "F a oeste"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Resposta: SO se divide",
              "nota": "F cai junto de A",
              "item": 0
            },
            {
              "t": 5.5,
              "pose": "point",
              "text": "Quadrantes de lado 2",
              "nota": "A a leste, F a oeste",
              "item": 1
            },
            {
              "t": 14.62,
              "pose": "think",
              "text": "Cada um na sua folha",
              "nota": "Terceira divisão da árvore",
              "item": 2
            }
          ],
          "audio": "audio/s18-c2.mp3",
          "words": "audio/s18-c2.words.json"
        }
      ],
      "durationSeconds": 34
    },
    {
      "id": "s19",
      "fase": "conceito",
      "title": "O custo depende da profundidade",
      "layout": "tabela",
      "body": "Análise de complexidade · n pontos, profundidade d",
      "visual": {
        "colunas": [
          "Operação",
          "Custo",
          "Observação"
        ],
        "linhas": [
          [
            "Busca",
            "O(d)",
            "Um nível por vez até a folha"
          ],
          [
            "Inserção",
            "O(d)",
            "Pode dividir vários níveis seguidos"
          ],
          [
            "Consulta de região",
            "Depende da região",
            "Só os nós que encostam"
          ],
          [
            "Espaço",
            "O(n · d) no pior caso",
            "Cada divisão cria 4 nós"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Busca e inserção custam proporcional à profundidade dê, porque descem um nível por vez. A consulta de região depende do tamanho da área, já que só visita os nós que encostam nela. E cada divisão cria quatro nós de uma vez.",
          "durationSeconds": 16,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Complexidade",
            "itens": [
              "Profundidade d",
              "Consulta",
              "Espaço"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Busca e inserção: O(d)",
              "nota": "Um nível por vez",
              "item": 0,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 5.9,
              "pose": "think",
              "text": "Consulta: depende da região",
              "nota": "Só os nós que encostam",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 11.9,
              "pose": "point",
              "text": "Cada divisão: 4 nós",
              "nota": "Espaço até O(n · d)",
              "item": 2,
              "linhas": [
                4,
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
      "title": "Espalhados ou amontoados?",
      "layout": "conceito",
      "body": "Módulo de análise · O que define a profundidade",
      "visual": {
        "pontos": [
          "Pontos espalhados: d perto de log₄ n",
          "Pontos amontoados: a árvore fica funda naquele canto",
          "Grade inteira de lado L: d no máximo log₂ L",
          "Octree espalhada: d perto de log₈ n"
        ]
      },
      "clips": [
        {
          "speech": "A profundidade depende de quão próximos os pontos estão, não só de quantos são. Espalhados, a árvore fica rasa, perto do logaritmo de ene na base quatro. Amontoados num canto, ela fica funda ali e rasa no resto. Numa grade de lado oito, nunca passa de três níveis.",
          "durationSeconds": 20,
          "direction": "serious, careful tone, leans slightly toward the camera",
          "avatarLive": true,
          "card": {
            "titulo": "Profundidade",
            "itens": [
              "Espalhados",
              "Amontoados",
              "Grade 8 × 8"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Proximidade, não quantidade",
              "nota": "Define a profundidade",
              "item": 0
            },
            {
              "t": 5.42,
              "pose": "point",
              "text": "Espalhados: log₄ n",
              "nota": "Árvore rasa",
              "item": 0
            },
            {
              "t": 11.02,
              "pose": "think",
              "text": "Amontoados: funda ali",
              "nota": "Rasa no resto",
              "item": 1
            },
            {
              "t": 15.34,
              "pose": "point",
              "text": "Grade 8 × 8: até 3 níveis",
              "nota": "log₂ 8 = 3",
              "item": 2
            }
          ],
          "audio": "audio/s20-c1.mp3",
          "words": "audio/s20-c1.words.json"
        }
      ],
      "durationSeconds": 20
    },
    {
      "id": "s21",
      "fase": "conceito",
      "title": "Uma família em 1D, 2D, 3D",
      "layout": "comparativo",
      "body": "Comparação com outras estruturas",
      "visual": {
        "colunas": [
          "Estrutura",
          "Divide",
          "Filhos",
          "Consulta de região"
        ],
        "linhas": [
          [
            "Lista de pontos",
            "Não divide",
            "—",
            "Olha os n pontos"
          ],
          [
            "Segment Tree",
            "Um vetor (1D)",
            "2",
            "Descarta trechos"
          ],
          [
            "QuadTree",
            "O plano (2D)",
            "4",
            "Descarta quadrantes"
          ],
          [
            "Octree",
            "O espaço (3D)",
            "8",
            "Descarta cubos"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Repare na família. A ségment tri corta um vetor ao meio e tem dois filhos. A cuád tri corta o plano em xis e ípsilon e tem quatro. A óc tri corta o espaço nos três eixos e tem oito. Nas três, a consulta descarta regiões inteiras.",
          "durationSeconds": 18,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Comparação",
            "itens": [
              "1D: 2 filhos",
              "2D: 4 filhos",
              "3D: 8 filhos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Uma família só",
              "nota": "Cortar ao meio",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 1.82,
              "pose": "point",
              "text": "1D: Segment Tree",
              "nota": "Dois filhos",
              "item": 0,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 5.9,
              "pose": "point",
              "text": "2D: QuadTree",
              "nota": "Quatro filhos",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 9.9,
              "pose": "think",
              "text": "3D: Octree",
              "nota": "Oito filhos",
              "item": 2,
              "linhas": [
                4,
                4
              ]
            }
          ],
          "audio": "audio/s21-c1.mp3",
          "words": "audio/s21-c1.words.json"
        }
      ],
      "durationSeconds": 18
    },
    {
      "id": "s22",
      "fase": "exemplo",
      "title": "Onde QuadTree e Octree são usadas",
      "layout": "aplicacao",
      "body": "Aplicações e cenários reais",
      "visual": {
        "itens": [
          {
            "nome": "Mapas e geolocalização",
            "detalhe": "Mostrar só os lugares da área visível"
          },
          {
            "nome": "Jogos",
            "detalhe": "Achar pares candidatos a colisão"
          },
          {
            "nome": "Processamento de imagens",
            "detalhe": "Região de uma cor só vira uma folha"
          },
          {
            "nome": "Gráficos 3D (Octree)",
            "detalhe": "Visibilidade, voxels e nuvens de pontos"
          }
        ]
      },
      "clips": [
        {
          "speech": "Mapas mostram só os lugares da área visível, descartando o resto de uma vez. Jogos usam a cuád tri para achar os objetos que podem colidir. Imagens podem ser comprimidas juntando regiões de uma cor só. E a óc tri organiza mundos de blocos e nuvens de pontos em três dimensões.",
          "durationSeconds": 20,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Aplicações",
            "itens": [
              "Mapas",
              "Jogos",
              "Imagens e 3D"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Mapas: só a área visível",
              "nota": "Descarta o resto",
              "item": 0
            },
            {
              "t": 5.26,
              "pose": "point",
              "text": "Jogos: colisões",
              "nota": "Pares candidatos",
              "item": 1
            },
            {
              "t": 9.74,
              "pose": "think",
              "text": "Imagens: uma cor, uma folha",
              "nota": "Compressão",
              "item": 2
            },
            {
              "t": 13.98,
              "pose": "wave",
              "text": "Octree: mundos em 3D",
              "nota": "Voxels e nuvens de pontos",
              "item": 2
            }
          ],
          "audio": "audio/s22-c1.mp3",
          "words": "audio/s22-c1.words.json"
        }
      ],
      "durationSeconds": 20
    },
    {
      "id": "s23",
      "fase": "sintese",
      "title": "Quatro ideias para levar",
      "layout": "recap",
      "body": "Síntese da aula",
      "visual": {
        "cartoes": [
          {
            "frente": "O que cada nó representa?",
            "verso": "Uma região quadrada (na Octree, um cubo)."
          },
          {
            "frente": "Quando uma folha se divide?",
            "verso": "Quando recebe um segundo ponto."
          },
          {
            "frente": "Como a consulta de região economiza?",
            "verso": "Descarta nós cuja região não encosta no retângulo."
          },
          {
            "frente": "Do que depende a profundidade?",
            "verso": "De quão próximos os pontos estão."
          }
        ]
      },
      "clips": [
        {
          "speech": "Para fechar: cada nó é uma região, a folha se divide quando recebe um segundo ponto, a consulta descarta regiões que não encostam na área procurada, e a profundidade depende de quão próximos os pontos estão. Na óc tri, tudo igual, com oito filhos. Vire os cartões para revisar. Bom estudo!",
          "durationSeconds": 21,
          "direction": "satisfied smile, confident tone, slow nod on the key word",
          "avatarLive": true,
          "card": {
            "titulo": "Síntese · QuadTree e Octree",
            "itens": [
              "Regiões",
              "Dividir e descartar",
              "Profundidade"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Cada nó é uma região",
              "nota": "Quadrado ou cubo",
              "item": 0
            },
            {
              "t": 5.18,
              "pose": "point",
              "text": "Dividir e descartar",
              "nota": "Inserção e consulta",
              "item": 1
            },
            {
              "t": 8.86,
              "pose": "wave",
              "text": "Proximidade define d",
              "nota": "Vire os cartões para revisar",
              "item": 2
            }
          ],
          "audio": "audio/s23-c1.mp3",
          "words": "audio/s23-c1.words.json"
        }
      ],
      "durationSeconds": 21
    }
  ]
}
```
