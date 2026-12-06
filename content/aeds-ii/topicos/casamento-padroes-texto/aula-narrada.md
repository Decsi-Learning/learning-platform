```aula-narrada
{
  "tema": "Casamento de Padrões em Texto",
  "config": {
    "personagem": "Professor AEDS 2",
    "arquitetura": "avatarLive",
    "maxSlides": 30,
    "charsPorSegundo": 14.5,
    "duracaoAlvoClipe": 20,
    "glossarioPronuncia": {
      "AEDS 2": "AEDS dois",
      "KMP": "cá eme pê",
      "BMH": "bê eme agá",
      "BMHS": "bê eme agá esse",
      "Shift-And": "shift ênd",
      "O(n)": "ó de ene",
      "O(m)": "ó de eme",
      "O(n·m)": "ó de ene vezes eme",
      "O(n+m)": "ó de ene mais eme",
      "O(n/m)": "ó de ene sobre eme",
      "uint64_t": "inteiro sem sinal de sessenta e quatro bits"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "Como buscar padrões em textos gigantes?",
      "layout": "gancho",
      "body": "Módulo 1 · Contextualização e problemas reais em AEDS 2",
      "visual": {
        "cenario": "Toda vez que você aperta Ctrl+F, roda grep, verifica assinaturas em um antivírus ou procura genes em bilhões de bases de DNA, o computador resolve o casamento de padrões em texto.",
        "objetivos": [
          "Entender por que a busca ingênua desperdiça trabalho",
          "Explorar pré-processamento do padrão (KMP, BMH e Shift-And)",
          "Escolher o algoritmo certo para cada tipo de texto"
        ]
      },
      "conexao": {
        "texto": "Apoia-se em cadeias de caracteres e análise assintótica de AEDS 1 e prepara o terreno para Árvore Trie e Patricia em AEDS 2."
      },
      "clips": [
        {
          "speech": "Bem-vindo a mais uma aula de AEDS dois! Sempre que você aperta control efe em um documento ou procura uma sequência de DNA em um genoma gigante, o programa precisa localizar um padrão curto dentro de um texto enorme. Hoje vamos ver como sair da busca ingênua para algoritmos muito mais eficientes.",
          "durationSeconds": 20,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 1 · Motivação",
            "itens": [
              "Ctrl+F e grep",
              "DNA e antivírus",
              "Eficiência"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Casamento de padrões em AEDS 2",
              "nota": "Problema clássico de busca em texto",
              "item": 0
            },
            {
              "t": 3.84,
              "pose": "point",
              "text": "De editores a genomas gigantes",
              "nota": "Bilhões de caracteres para varrer",
              "item": 1
            },
            {
              "t": 14.4,
              "pose": "think",
              "text": "Por que ir além da força bruta?",
              "nota": "Pré-processar muda a escala",
              "item": 2
            }
          ],
          "audio": "audio/s01-c1.mp3",
          "words": "audio/s01-c1.words.json"
        }
      ],
      "durationSeconds": 20
    },
    {
      "id": "s02",
      "fase": "previo",
      "title": "Objetivos desta aula de AEDS 2",
      "layout": "abertura",
      "body": "Módulo 1 · O que você vai dominar",
      "visual": {
        "topicos": [
          "Dominar o vocabulário e o custo da força bruta",
          "Construir bordas e tabela de falha no KMP",
          "Aplicar saltos sublineares com Boyer-Moore e BMH",
          "Usar paralelismo de bits no Shift-And em C"
        ]
      },
      "conexao": {
        "texto": "Todos os algoritmos desta aula serão implementados em linguagem C com vetores e operações diretas."
      },
      "clips": [
        {
          "speech": "Ao final desta aula, você vai saber modelar o problema formalmente e implementar em linguagem C cinco abordagens clássicas: força bruta, cá eme pê, Boyer-Moore, bê eme agá e shift ênd. Mais importante ainda, você vai saber escolher qual algoritmo usar em cada cenário prático.",
          "durationSeconds": 18,
          "avatarLive": true,
          "card": {
            "titulo": "Mapa da Aula",
            "itens": [
              "Força bruta",
              "KMP e BMH",
              "Shift-And em C"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Cinco algoritmos em linguagem C",
              "nota": "Da base simples ao estado da arte",
              "item": 0
            },
            {
              "t": 8.08,
              "pose": "point",
              "text": "KMP linear e BMH sublinear",
              "nota": "Duas estratégias opostas de avanço",
              "item": 1
            },
            {
              "t": 12.32,
              "pose": "wave",
              "text": "Bits e escolha prática",
              "nota": "Critérios objetivos de decisão",
              "item": 2
            }
          ],
          "audio": "audio/s02-c1.mp3",
          "words": "audio/s02-c1.words.json"
        }
      ],
      "durationSeconds": 18
    },
    {
      "id": "s03",
      "fase": "conceito",
      "title": "Definição formal do casamento exato",
      "layout": "definicao",
      "body": "Módulo 2 · Vocabulário técnico do problema",
      "visual": {
        "termo": "Casamento de padrões exato",
        "definicao": "Dado um texto T[0..n-1] e um padrão P[0..m-1] (m ≤ n) sobre um alfabeto Σ de tamanho c, encontrar todo deslocamento s (0 ≤ s ≤ n - m) tal que T[s + j] = P[j] para todo 0 ≤ j < m.",
        "exemplo": "P = ABRA (m = 4) em T = ABRACADABRA (n = 11) ocorre em s = 0 e s = 7.",
        "contraexemplo": "Casamento aproximado aceita até k erros (trocas, inserções ou remoções)."
      },
      "glossario": {
        "Janela": "Trecho T[s..s+m-1] de mesmo tamanho do padrão, começando em s.",
        "Total de janelas": "Existem exatamente n - m + 1 deslocamentos válidos."
      },
      "clips": [
        {
          "speech": "Formalmente, temos um texto tê de tamanho ene e um padrão pê de tamanho eme, menor ou igual a ene. Chamamos de janela o trecho do texto que começa no deslocamento esse e tem tamanho eme. Como esse vai de zero até ene menos eme, existem exatamente ene menos eme mais uma janelas possíveis.",
          "durationSeconds": 19,
          "avatarLive": true,
          "card": {
            "titulo": "Vocabulário Formal",
            "itens": [
              "Texto T e padrão P",
              "Janela em s",
              "n - m + 1 posições"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Texto de tamanho n, padrão m",
              "nota": "Alfabeto Σ de tamanho c",
              "item": 0
            },
            {
              "t": 6.64,
              "pose": "point",
              "text": "Janela alinhada no índice s",
              "nota": "T[s + j] == P[j] para todo j",
              "item": 1
            },
            {
              "t": 12.32,
              "pose": "think",
              "text": "Atenção à conta de janelas",
              "nota": "De 0 até n - m: n - m + 1",
              "item": 2
            }
          ],
          "audio": "audio/s03-c1.mp3",
          "words": "audio/s03-c1.words.json"
        }
      ],
      "durationSeconds": 19
    },
    {
      "id": "s04",
      "fase": "conceito",
      "title": "Três categorias de pré-processamento",
      "layout": "tabela",
      "body": "Módulo 2 · Como os algoritmos se classificam",
      "visual": {
        "colunas": [
          "Categoria",
          "O que prepara",
          "Exemplos",
          "Quando usar"
        ],
        "linhas": [
          [
            "1. Sem preparo",
            "Nada",
            "Força bruta",
            "Textos muito curtos"
          ],
          [
            "2. Padrão",
            "Tabela sobre P",
            "KMP, BM, BMH, Shift-And",
            "Texto muda ou fluxo"
          ],
          [
            "3. Texto",
            "Índice sobre T",
            "Trie, Patricia, sufixos",
            "Texto fixo, mil buscas"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Os algoritmos se dividem em três famílias conforme o que é pré-processado. A força bruta não prepara nada. Já os algoritmos desta aula — cá eme pê, Boyer-Moore, bê eme agá e shift ênd — pré-processam o padrão porque o texto muda o tempo todo. Se o texto fosse fixo e gigante, aí indexaríamos o texto com árvores Trie ou Patricia.",
          "durationSeconds": 23,
          "avatarLive": true,
          "card": {
            "titulo": "Três Famílias",
            "itens": [
              "Sem preparo",
              "Pré-processa P",
              "Pré-processa T"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Força bruta: zero preparo",
              "nota": "Boa só para entradas pequenas",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 7.36,
              "pose": "point",
              "text": "Foco da aula: pré-processar P",
              "nota": "Ideal para editores e fluxos",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 16.8,
              "pose": "think",
              "text": "Texto fixo pede índice em T",
              "nota": "Ponte para Trie e Patricia",
              "item": 2,
              "linhas": [
                3,
                3
              ]
            }
          ],
          "audio": "audio/s04-c1.mp3",
          "words": "audio/s04-c1.words.json"
        }
      ],
      "durationSeconds": 23
    },
    {
      "id": "s05",
      "fase": "conceito",
      "title": "Força bruta é sempre lenta?",
      "layout": "mito-realidade",
      "body": "Módulo 2 · Caso médio versus pior caso na força bruta",
      "visual": {
        "afirmacao": "A força bruta sempre faz n · m comparações em qualquer texto.",
        "mito": true,
        "dica": "Pense em quantas comparações uma janela faz em português antes de achar a primeira letra diferente.",
        "explicacao": "Em textos com alfabeto grande, quase toda janela falha logo no primeiro caractere, ficando perto de O(n). O pior caso O(n · m) surge em entradas repetitivas como AAAA...A e AAAB."
      },
      "clips": [
        {
          "speech": "Muita gente acha que a força bruta sempre leva tempo quadrático, mas isso é mito. Em textos comuns em português, quase toda janela falha logo na primeira comparação, então o caso médio fica bem perto de ó de ene. O problema grave aparece em textos repetitivos, como vários ás seguidos procurando á á á bê, onde toda janela gasta eme comparações.",
          "durationSeconds": 23,
          "avatarLive": true,
          "card": {
            "titulo": "Caso Médio × Pior Caso",
            "itens": [
              "Alfabeto grande",
              "Falha rápida",
              "Pior caso O(n·m)"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Mito: nem sempre é quadrática",
              "nota": "Depende da repetição do texto",
              "item": 0
            },
            {
              "t": 5.6,
              "pose": "point",
              "text": "Em português falha no 1º char",
              "nota": "Caso médio próximo de O(n)",
              "item": 1
            },
            {
              "t": 14.24,
              "pose": "point",
              "text": "Repetição dispara O(n · m)",
              "nota": "Ex.: AAAA...A contra AAAB",
              "item": 2
            }
          ],
          "audio": "audio/s05-c1.mp3",
          "words": "audio/s05-c1.words.json"
        }
      ],
      "durationSeconds": 23
    },
    {
      "id": "s06",
      "fase": "conceito",
      "title": "Anatomia da janela na força bruta",
      "layout": "diagrama",
      "body": "Módulo 3 · Organização visual das janelas e do desperdício",
      "visual": {
        "figura": "img/janela-e-forca-bruta.svg",
        "legenda": "Busca de ABRA em ABRACADABRA: ocorrências em s = 0 e s = 7; falha em s = 3 avança só +1."
      },
      "clips": [
        {
          "speech": "Olhe no diagrama o texto abracadabra com o padrão abra. Na janela zero, os quatro caracteres casam e temos uma ocorrência. Já na janela três, o primeiro á casa e o segundo caractere falha contra cê. A força bruta descarta tudo, anda apenas uma posição e relê caracteres que já havia visto.",
          "durationSeconds": 20,
          "avatarLive": true,
          "card": {
            "titulo": "Força Bruta no Diagrama",
            "itens": [
              "s = 0 casa tudo",
              "s = 3 falha em C",
              "Avanço de apenas +1"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Janela s = 0: 4 letras iguais",
              "nota": "Primeira ocorrência encontrada",
              "item": 0
            },
            {
              "t": 8.56,
              "pose": "point",
              "text": "Janela s = 3 falha em T[4]",
              "nota": "C é diferente de B",
              "item": 1
            },
            {
              "t": 13.76,
              "pose": "think",
              "text": "Gargalo: reler o texto",
              "nota": "Avança 1 e esquece o passado",
              "item": 2
            }
          ],
          "audio": "audio/s06-c1.mp3",
          "words": "audio/s06-c1.words.json"
        }
      ],
      "durationSeconds": 20
    },
    {
      "id": "s07",
      "fase": "conceito",
      "title": "Borda e deslizamento no KMP",
      "layout": "diagrama",
      "body": "Módulo 3 · Estrutura auxiliar do KMP: tabela de falha",
      "visual": {
        "figura": "img/kmp-borda-e-deslizamento.svg",
        "legenda": "A maior borda de ABAB é AB (falha[3] = 2): o padrão escorrega sem nunca voltar o índice i."
      },
      "clips": [
        {
          "speech": "O algoritmo cá eme pê elimina o retrocesso guardando a tabela de falha do padrão. Em á bê á bê, o maior prefixo próprio que também é sufixo é á bê, de tamanho dois. Quando falha na posição quatro, em vez de voltar o índice í do texto, o padrão escorrega duas casas e reaproveita esse á bê já casado.",
          "durationSeconds": 20,
          "avatarLive": true,
          "card": {
            "titulo": "Tabela de Falha (KMP)",
            "itens": [
              "Maior borda",
              "falha[3] = 2",
              "Índice i nunca volta"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Borda: prefixo que é sufixo",
              "nota": "Em ABAB a maior borda é AB",
              "item": 0
            },
            {
              "t": 11.36,
              "pose": "point",
              "text": "Falha em i = 4 consulta tabela",
              "nota": "q passa de 4 para falha[3] = 2",
              "item": 1
            },
            {
              "t": 15.52,
              "pose": "wave",
              "text": "Padrão escorrega; i fica fixo",
              "nota": "Leitura única do texto",
              "item": 2
            }
          ],
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json"
        }
      ],
      "durationSeconds": 20
    },
    {
      "id": "s08",
      "fase": "conceito",
      "title": "Saltos sublineares com a tabela d",
      "layout": "diagrama",
      "body": "Módulo 3 · Estrutura auxiliar do Boyer-Moore-Horspool (BMH)",
      "visual": {
        "figura": "img/boyer-moore-salto.svg",
        "legenda": "Comparando da direita para a esquerda, o BMH pula posições inteiras sem ler todos os caracteres."
      },
      "clips": [
        {
          "speech": "O bê eme agá inverte a lógica: ele compara a janela da direita para a esquerda e consulta a tabela dê pelo último caractere da janela. Na primeira tentativa, a letra dê nem existe em abra, então o padrão salta quatro posições de uma vez. Veja em cinza que cinco caracteres do texto nem chegam a ser lidos.",
          "durationSeconds": 20,
          "avatarLive": true,
          "card": {
            "titulo": "Saltos do BMH",
            "itens": [
              "Direita → esquerda",
              "d[D] = 4 salta janela",
              "Sublinear O(n / m)"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Testa o fim da janela primeiro",
              "nota": "Olha T[s + m - 1] na tabela d",
              "item": 0
            },
            {
              "t": 8.08,
              "pose": "point",
              "text": "D ausente: pula 4 posições!",
              "nota": "Em s = 4, B pula mais 2",
              "item": 1
            },
            {
              "t": 15.04,
              "pose": "wave",
              "text": "5 letras nem foram lidas",
              "nota": "Por isso o melhor caso é O(n/m)",
              "item": 2
            }
          ],
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json"
        }
      ],
      "durationSeconds": 20
    },
    {
      "id": "s09",
      "fase": "conceito",
      "title": "Máscaras de bits no Shift-And",
      "layout": "diagrama",
      "body": "Módulo 3 · Paralelismo de bits em uma palavra da CPU",
      "visual": {
        "figura": "img/shift-and-bits.svg",
        "legenda": "Máscaras M[c] e atualização R = ((R << 1) | 1) & M[T[i]] detectando ABRA na posição 2."
      },
      "clips": [
        {
          "speech": "Já o shift ênd usa os bits de um único inteiro érre para acompanhar todos os prefixos do padrão ao mesmo tempo. Cada caractere ganha uma máscara eme com bit um onde ele aparece no padrão. A cada letra lida, deslocamos érre para a esquerda, ligamos o bit zero e aplicamos um ê lógico com a máscara. Se o bit três acender, achamos o padrão inteiro.",
          "durationSeconds": 23,
          "avatarLive": true,
          "card": {
            "titulo": "Paralelismo de Bits",
            "itens": [
              "Máscaras M[c]",
              "Shift + OR + AND",
              "Bit m - 1 = achou"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Cada bit de R é um prefixo",
              "nota": "Todos testados num único ciclo",
              "item": 0
            },
            {
              "t": 11.6,
              "pose": "point",
              "text": "Desloca, liga bit 0 e filtra",
              "nota": "((R << 1) | 1) & M[T[i]]",
              "item": 1
            },
            {
              "t": 18.88,
              "pose": "wave",
              "text": "Bit 3 aceso: ocorrência em 2!",
              "nota": "i - m + 1 = 5 - 4 + 1 = 2",
              "item": 2
            }
          ],
          "audio": "audio/s09-c1.mp3",
          "words": "audio/s09-c1.words.json"
        }
      ],
      "durationSeconds": 23
    },
    {
      "id": "s10",
      "fase": "conceito",
      "title": "Lógica passo a passo do KMP",
      "layout": "processo",
      "body": "Módulo 4 · Funcionamento e análise amortizada O(n + m)",
      "visual": {
        "etapas": [
          {
            "titulo": "Pré-processar P em O(m)",
            "detalhe": "Calcula falha[q] = maior borda de P[0..q] comparando P consigo mesmo."
          },
          {
            "titulo": "Avançar i de 0 até n - 1",
            "detalhe": "O índice do texto nunca retrocede; q conta quantas letras casaram."
          },
          {
            "titulo": "Tratar falhas com a borda",
            "detalhe": "Enquanto q > 0 e P[q] != T[i], faz q = falha[q - 1]."
          },
          {
            "titulo": "Registrar ocorrência e continuar",
            "detalhe": "Quando q == m, informa i - m + 1 e faz q = falha[m - 1]."
          }
        ]
      },
      "erroComum": "Fazer q = 0 após achar uma ocorrência perde ocorrências sobrepostas (como ABA em ABABA).",
      "clips": [
        {
          "speech": "O coração do cá eme pê está em quatro passos. Primeiro calculamos a tabela de falha em ó de eme. Na busca, o índice í só anda para frente. Se houver diferença, quê recua pela tabela de falha. Como quê sobe no máximo ene vezes ao longo de todo o texto, ele também só pode recuar no máximo ene vezes, garantindo tempo linear ó de ene mais eme.",
          "durationSeconds": 25,
          "avatarLive": true,
          "card": {
            "titulo": "Garantia Linear do KMP",
            "itens": [
              "Pré-proc. O(m)",
              "i nunca volta",
              "Análise amortizada"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Pré-processamento linear O(m)",
              "nota": "P comparado consigo mesmo",
              "item": 0
            },
            {
              "t": 7.28,
              "pose": "point",
              "text": "Índice i nunca volta no texto",
              "nota": "Na falha, q recua por falha[q-1]",
              "item": 1
            },
            {
              "t": 14.72,
              "pose": "think",
              "text": "Análise amortizada: O(n + m)",
              "nota": "q desce no máximo quanto subiu",
              "item": 2
            }
          ],
          "audio": "audio/s10-c1.mp3",
          "words": "audio/s10-c1.words.json"
        }
      ],
      "durationSeconds": 25
    },
    {
      "id": "s11",
      "fase": "conceito",
      "title": "Boyer-Moore: heurísticas e simplificação BMH",
      "layout": "comparativo",
      "body": "Módulo 4 · Como o BM e o BMH calculam o salto",
      "visual": {
        "colunas": [
          "Técnica",
          "Caractere olhado",
          "Regra de salto",
          "Observação"
        ],
        "linhas": [
          [
            "BM · Ocorrência",
            "T[s + j] (falha)",
            "j - ult[x]",
            "Pode dar <= 0"
          ],
          [
            "BM · Sufixo bom",
            "Sufixo casado",
            "Tabela desl[j+1]",
            "BM pega o maior"
          ],
          [
            "BMH (Horspool)",
            "T[s + m - 1]",
            "d[c] em P[0..m-2]",
            "Sem sufixo bom"
          ],
          [
            "BMHS (Sunday)",
            "T[s + m] (após)",
            "Tabela em P[0..m-1]",
            "Salta até m + 1"
          ]
        ]
      },
      "erroComum": "Incluir o último caractere P[m - 1] na tabela d do BMH geraria salto zero e laço infinito.",
      "clips": [
        {
          "speech": "O Boyer-Moore original combina duas regras e escolhe sempre o maior salto: a heurística da ocorrência, pelo caractere que falhou, e a do sufixo bom, pelo trecho já casado. Horspool percebeu que olhar apenas o último caractere da janela já entrega quase a mesma velocidade na prática com um código bem menor. Só lembre de deixar o último caractere do padrão fora da tabela dê para nunca gerar salto zero.",
          "durationSeconds": 26,
          "avatarLive": true,
          "card": {
            "titulo": "Família Boyer-Moore",
            "itens": [
              "Duas regras no BM",
              "BMH simplificado",
              "Evitar salto zero"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "BM: maior entre duas regras",
              "nota": "Caractere ruim + sufixo bom",
              "item": 0,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 11.28,
              "pose": "point",
              "text": "BMH: só o fim da janela",
              "nota": "Rápido e muito mais simples",
              "item": 1,
              "linhas": [
                3,
                4
              ]
            },
            {
              "t": 19.44,
              "pose": "think",
              "text": "Regra vital no BMH",
              "nota": "P[m-1] fora da tabela d",
              "item": 2,
              "linhas": [
                3,
                3
              ]
            }
          ],
          "audio": "audio/s11-c1.mp3",
          "words": "audio/s11-c1.words.json"
        }
      ],
      "durationSeconds": 26
    },
    {
      "id": "s12",
      "fase": "conceito",
      "title": "Shift-And: flexibilidade além da busca exata",
      "layout": "conceito",
      "body": "Módulo 4 · Onde o paralelismo de bits se destaca",
      "visual": {
        "pontos": [
          "Lê o texto uma única vez: custo O(n) quando m ≤ w (64 bits)",
          "Classes de caracteres e coringas: basta ligar bits extras em M[c]",
          "Casamento aproximado: até k erros em O(k · n) com vetores R[0..k]",
          "Padrões maiores que w exigem várias palavras: O(n · ⌈m / w⌉)"
        ]
      },
      "clips": [
        {
          "speech": "O grande trunfo do shift ênd não é superar o bê eme agá em busca exata comum, e sim a flexibilidade. Quer ignorar maiúsculas e minúsculas ou aceitar coringas? Basta ligar os bits extras nas máscaras eme, sem mudar o laço da busca. Além disso, mantendo vetores de bits extras, ele faz busca aproximada aceitando até cá erros.",
          "durationSeconds": 23,
          "avatarLive": true,
          "card": {
            "titulo": "Poder do Shift-And",
            "itens": [
              "O(n) até 64 bits",
              "Coringas em M[c]",
              "Busca aproximada"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Um laço simples de 3 operações",
              "nota": "O(n) para m <= 64 bits",
              "item": 0
            },
            {
              "t": 6.72,
              "pose": "point",
              "text": "Classes e coringas sem custo",
              "nota": "Só ajustar bits em M[c]",
              "item": 1
            },
            {
              "t": 16.32,
              "pose": "wave",
              "text": "Tolerância a até k erros",
              "nota": "Base da busca aproximada",
              "item": 2
            }
          ],
          "audio": "audio/s12-c1.mp3",
          "words": "audio/s12-c1.words.json"
        }
      ],
      "durationSeconds": 23
    },
    {
      "id": "s13",
      "fase": "exemplo",
      "title": "Implementação da busca KMP em C",
      "layout": "codigo",
      "body": "Módulo 5 · Código em C (com calculaFalha já preenchido)",
      "visual": {
        "linguagem": "c",
        "trecho": "void kmp(const char *T, const char *P) {\n  int n = strlen(T), m = strlen(P), falha[MAXP];\n  if (m == 0 || m > MAXP) return;\n  calculaFalha(P, m, falha);\n  int q = 0;\n  for (int i = 0; i < n; i++) {\n    while (q > 0 && P[q] != T[i])\n      q = falha[q - 1];\n    if (P[q] == T[i]) q++;\n    if (q == m) {\n      printf(\"ocorrencia em %d\\n\", i - m + 1);\n      q = falha[q - 1];\n    }\n  }\n}"
      },
      "clips": [
        {
          "speech": "Veja como a busca do cá eme pê fica compacta em linguagem C. Depois de preencher o vetor falha, o laço for percorre í de zero até ene menos um sem nunca voltar. Quando há diferença, o while recua quê usando falha de quê menos um. Ao atingir quê igual a eme, imprimimos a posição inicial e reaproveitamos a borda final.",
          "durationSeconds": 22,
          "avatarLive": true,
          "card": {
            "titulo": "Código em C · kmp()",
            "itens": [
              "Pré-proc. falha[]",
              "while sem voltar i",
              "q = falha[q - 1]"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Prepara falha[] antes do laço",
              "nota": "Custo O(m) com vetor auxiliar",
              "item": 0,
              "linhas": [
                1,
                5
              ]
            },
            {
              "t": 6.72,
              "pose": "point",
              "text": "while escorrega só o padrão",
              "nota": "i avança sempre de 0 até n-1",
              "item": 1,
              "linhas": [
                6,
                9
              ]
            },
            {
              "t": 15.84,
              "pose": "think",
              "text": "Ocorrência + busca sobreposta",
              "nota": "Posição i - m + 1 e recuo de q",
              "item": 2,
              "linhas": [
                10,
                13
              ]
            }
          ],
          "audio": "audio/s13-c1.mp3",
          "words": "audio/s13-c1.words.json"
        }
      ],
      "durationSeconds": 22
    },
    {
      "id": "s14",
      "fase": "exemplo",
      "title": "Implementação do BMH em C",
      "layout": "codigo",
      "body": "Módulo 5 · Pré-processamento da tabela d e salto da janela",
      "visual": {
        "linguagem": "c",
        "trecho": "void bmh(const char *T, const char *P) {\n  int n = strlen(T), m = strlen(P), d[256];\n  if (m == 0 || m > n) return;\n  for (int c = 0; c < 256; c++) d[c] = m;\n  for (int j = 0; j < m - 1; j++)\n    d[(unsigned char)P[j]] = m - 1 - j;\n  int s = 0;\n  while (s <= n - m) {\n    int j = m - 1;\n    while (j >= 0 && T[s + j] == P[j]) j--;\n    if (j < 0)\n      printf(\"ocorrencia em %d\\n\", s);\n    s += d[(unsigned char)T[s + m - 1]];\n  }\n}"
      },
      "erroComum": "Usar char sem (unsigned char) como índice de d[256] gera índice negativo em letras acentuadas.",
      "clips": [
        {
          "speech": "No bê eme agá em C, primeiro enchemos a tabela dê com eme e depois percorremos até eme menos dois para registrar a distância de cada letra até o fim do padrão. Na busca, jota desce do fim para o começo. E atenção a um detalhe importante de C: o cast para unsigned char evita índices negativos quando o texto tem acentos.",
          "durationSeconds": 21,
          "avatarLive": true,
          "card": {
            "titulo": "Código em C · bmh()",
            "itens": [
              "Tabela d[256]",
              "Laço j-- reverso",
              "Cast unsigned char"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Monta d[256] até j < m - 1",
              "nota": "Último char fica de fora",
              "item": 0,
              "linhas": [
                2,
                6
              ]
            },
            {
              "t": 9.84,
              "pose": "point",
              "text": "Compara da direita à esquerda",
              "nota": "j < 0 indica casamento total",
              "item": 1,
              "linhas": [
                8,
                12
              ]
            },
            {
              "t": 13.28,
              "pose": "think",
              "text": "Proteção contra char negativo",
              "nota": "(unsigned char) evita crash",
              "item": 2,
              "linhas": [
                13,
                13
              ]
            }
          ],
          "audio": "audio/s14-c1.mp3",
          "words": "audio/s14-c1.words.json"
        }
      ],
      "durationSeconds": 21
    },
    {
      "id": "s15",
      "fase": "exemplo",
      "title": "Implementação do Shift-And em C",
      "layout": "codigo",
      "body": "Módulo 5 · Máscaras de 64 bits com uint64_t e 1ULL",
      "visual": {
        "linguagem": "c",
        "trecho": "void shiftAnd(const char *T, const char *P) {\n  int n = strlen(T), m = strlen(P);\n  if (m == 0 || m > 64) return;\n  uint64_t M[256] = {0};\n  for (int j = 0; j < m; j++)\n    M[(unsigned char)P[j]] |= (1ULL << j);\n  uint64_t R = 0, alvo = 1ULL << (m - 1);\n  for (int i = 0; i < n; i++) {\n    R = ((R << 1) | 1ULL) & M[(unsigned char)T[i]];\n    if (R & alvo)\n      printf(\"ocorrencia em %d\\n\", i - m + 1);\n  }\n}"
      },
      "erroComum": "Escrever (1 << j) em vez de (1ULL << j) causa estouro (undefined behavior) quando j >= 32.",
      "clips": [
        {
          "speech": "No shift ênd em C, usamos inteiro sem sinal de sessenta e quatro bits e validamos logo de início que eme está entre um e sessenta e quatro. Repare no sufixo um u ele ele: ele garante que o deslocamento aconteça em sessenta e quatro bits sem estourar em padrões acima de trinta e dois caracteres. Dentro do laço, uma única linha atualiza todos os prefixos.",
          "durationSeconds": 22,
          "avatarLive": true,
          "card": {
            "titulo": "Código em C · shiftAnd()",
            "itens": [
              "Guarda m <= 64",
              "Sufixo 1ULL",
              "Atualização em 1 linha"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Valida limite de 64 bits",
              "nota": "if (m == 0 || m > 64) return",
              "item": 0,
              "linhas": [
                2,
                4
              ]
            },
            {
              "t": 8.4,
              "pose": "point",
              "text": "1ULL evita estouro em 32 bits",
              "nota": "Liga bit j na máscara M[P[j]]",
              "item": 1,
              "linhas": [
                5,
                7
              ]
            },
            {
              "t": 17.6,
              "pose": "wave",
              "text": "Uma instrução testa o padrão",
              "nota": "Testa bit alvo com R & alvo",
              "item": 2,
              "linhas": [
                8,
                12
              ]
            }
          ],
          "audio": "audio/s15-c1.mp3",
          "words": "audio/s15-c1.words.json"
        }
      ],
      "durationSeconds": 22
    },
    {
      "id": "s16",
      "fase": "exemplo",
      "title": "Rastreamento completo do BMH",
      "layout": "exemplo-resolvido",
      "body": "Módulo 6 · Execução manual passo a passo",
      "visual": {
        "problema": "Buscar P = ABRA (m = 4) em T = CABDACABRA (n = 10) usando BMH.",
        "passos": [
          {
            "titulo": "Tabela d (olhando ABR)",
            "detalhe": "d[A] = 3, d[B] = 2, d[R] = 1, outros = 4."
          },
          {
            "titulo": "Janela s = 0 (CABD)",
            "detalhe": "T[3] = D != A (1 comp). Salta d[D] = 4 → s = 4."
          },
          {
            "titulo": "Janela s = 4 (ACAB)",
            "detalhe": "T[7] = B != A (1 comp). Salta d[B] = 2 → s = 6."
          },
          {
            "titulo": "Janela s = 6 (ABRA)",
            "detalhe": "A, R, B, A casam (4 comp). d[A] = 3 → s = 9 > 6, fim."
          }
        ],
        "resultado": "Ocorrência em s = 6 com apenas 3 janelas e 6 comparações."
      },
      "clips": [
        {
          "speech": "Vamos rastrear o bê eme agá na mão buscando abra em cabdacabra. Montamos a tabela com á valendo três, bê dois, erre um e o resto quatro. Em zero, dê falha em uma comparação e salta quatro casas para quatro. Em quatro, bê falha e salta duas casas para seis. Em seis, os quatro caracteres casam: apenas três janelas e seis comparações no total.",
          "durationSeconds": 26,
          "avatarLive": true,
          "card": {
            "titulo": "Trace Manual · BMH",
            "itens": [
              "Tabela d pronta",
              "Saltos 4 e 2",
              "3 janelas, 6 comp."
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Pré-processa ABR → 3, 2, 1",
              "nota": "Qualquer outro char salta 4",
              "item": 0
            },
            {
              "t": 10,
              "pose": "point",
              "text": "Falha em D e B: salta 4 e 2",
              "nota": "Pula direto para s = 6",
              "item": 1
            },
            {
              "t": 18.96,
              "pose": "wave",
              "text": "Ocorrência em 6 com 6 comp.",
              "nota": "Muito menos que a força bruta",
              "item": 2
            }
          ],
          "audio": "audio/s16-c1.mp3",
          "words": "audio/s16-c1.words.json"
        }
      ],
      "durationSeconds": 26
    },
    {
      "id": "s17",
      "fase": "pratica",
      "title": "Ordene o passo a passo do Shift-And",
      "layout": "ordenar",
      "body": "Módulo 6 · Atividade interativa de rastreamento",
      "visual": {
        "pergunta": "Coloque na ordem correta o que o Shift-And executa ao ler o caractere T[i]:",
        "itens": [
          "Deslocar R uma posição à esquerda (R << 1)",
          "Ligar o bit 0 com OU 1 (| 1ULL)",
          "Filtrar com AND pela máscara M[T[i]]",
          "Verificar se o bit m - 1 (alvo) ficou ligado"
        ]
      },
      "clips": [
        {
          "speech": "Agora é a sua vez de praticar! Clique nos blocos na tela para montar a ordem exata das operações que o shift ênd realiza a cada caractere lido do texto. Vou pausar agora para você ordenar os quatro passos.",
          "durationSeconds": 14,
          "pausa": true,
          "avatarLive": true,
          "card": {
            "titulo": "Desafio Interativo",
            "itens": [
              "Deslocar",
              "Ligar bit 0",
              "AND e alvo"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Sua vez: ordene o Shift-And",
              "nota": "Clique nos chips na ordem",
              "item": 0
            },
            {
              "t": 10.4,
              "pose": "think",
              "text": "Pausa para sua resposta",
              "nota": "Pense na fórmula de R",
              "item": 1
            }
          ],
          "audio": "audio/s17-c1.mp3",
          "words": "audio/s17-c1.words.json"
        },
        {
          "speech": "Excelente! Primeiro deslocamos érre para avançar os prefixos que já estavam ativos, depois ligamos o bit zero para permitir começar um novo casamento em tê de í, aplicamos o ê lógico com a máscara do caractere atual e, por fim, conferimos se o bit eme menos um acendeu.",
          "durationSeconds": 18,
          "avatarLive": true,
          "card": {
            "titulo": "Correção Comentada",
            "itens": [
              "1. Shift << 1",
              "2. | 1 e & M[T[i]]",
              "3. Testar alvo"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Sequência validada!",
              "nota": "Avança prefixos com << 1",
              "item": 0
            },
            {
              "t": 5.92,
              "pose": "point",
              "text": "Inicia bit 0 e filtra M[T[i]]",
              "nota": "((R << 1) | 1ULL) & M[T[i]]",
              "item": 1
            },
            {
              "t": 13.68,
              "pose": "point",
              "text": "Por fim testa R & alvo",
              "nota": "Bit m - 1 = ocorrência!",
              "item": 2
            }
          ],
          "audio": "audio/s17-c2.mp3",
          "words": "audio/s17-c2.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: Clipe 1 pausa no desafio de ordenação e Clipe 2 comenta a ordem correta.",
      "durationSeconds": 32
    },
    {
      "id": "s18",
      "fase": "fechamento",
      "title": "Comparação final: qual algoritmo escolher?",
      "layout": "tabela",
      "body": "Fechamento · Síntese de complexidade e escolha prática",
      "visual": {
        "colunas": [
          "Algoritmo",
          "Melhor caso",
          "Pior caso",
          "Quando escolher"
        ],
        "linhas": [
          [
            "Força bruta",
            "O(n)",
            "O(n · m)",
            "Textos muito curtos"
          ],
          [
            "KMP",
            "O(n)",
            "O(n)",
            "Fluxos e garantia linear"
          ],
          [
            "Boyer-Moore",
            "O(n / m)",
            "O(n · m)",
            "Padrões longos repetitivos"
          ],
          [
            "BMH",
            "O(n / m)",
            "O(n · m)",
            "Textos comuns, código curto"
          ],
          [
            "Shift-And",
            "O(n · ⌈m/w⌉)",
            "O(n · ⌈m/w⌉)",
            "Coringas e busca aproximada"
          ]
        ]
      },
      "conexao": {
        "texto": "Quando o mesmo texto fixo recebe milhares de consultas, avançamos para a categoria 3: Árvore Trie e Árvore Patricia."
      },
      "clips": [
        {
          "speech": "Para fechar, guarde o critério de engenharia por trás dessa tabela. Precisa de garantia linear sem voltar no texto, como em fluxos de rede? Vá de cá eme pê. Busca exata em texto comum? Bê eme agá é rápido e simples. Precisa de coringas ou tolerância a erros em padrões curtos? Shift ênd. Agora revise as animações de código e os exercícios nas páginas anteriores do tópico!",
          "durationSeconds": 29,
          "avatarLive": true,
          "card": {
            "titulo": "Guia de Escolha",
            "itens": [
              "KMP = garantia linear",
              "BMH = texto comum",
              "Shift-And = flexível"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "KMP: pior caso linear garantido",
              "nota": "Ideal para fluxos e DNA",
              "item": 0,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 11.84,
              "pose": "point",
              "text": "BMH: campeão em texto comum",
              "nota": "Sublinear e enxuto em C",
              "item": 1,
              "linhas": [
                3,
                4
              ]
            },
            {
              "t": 17.28,
              "pose": "wave",
              "text": "Shift-And: coringas e k erros",
              "nota": "Revise nos exercícios do tópico!",
              "item": 2,
              "linhas": [
                5,
                5
              ]
            }
          ],
          "audio": "audio/s18-c1.mp3",
          "words": "audio/s18-c1.words.json"
        }
      ],
      "durationSeconds": 29
    }
  ]
}
```
