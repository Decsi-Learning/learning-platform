```aula-narrada
{
  "tema": "Shellsort",
  "config": {
    "personagem": "Rafa IA",
    "arquitetura": "avatarLive",
    "maxClipSeconds": 18,
    "charsPorSegundo": 14.5,
    "maxSlides": 14,
    "maxClipes": 26,
    "glossarioPronuncia": {
      "AEDS I": "Aédes um",
      "AEDS": "Aédes",
      "linguagem C": "linguagem Cê",
      "em C": "em Cê",
      "Quicksort": "Quíqui sórte",
      "Shellsort": "Xél sórte",
      "Insertion Sort": "Insérxon sórte",
      "Insertion": "Insérxon",
      "Knuth": "Canúti",
      "in-place": "in plêice",
      "gaps": "guéps",
      "gap": "guép",
      "O(1)": "ordem de um",
      "O(n)": "ordem de êne",
      "O(log n)": "ordem de lóg de êne",
      "O(n log n)": "ordem de êne lóg de êne"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "Como quebrar a barreira dos passos curtos?",
      "layout": "gancho",
      "body": "O gargalo do Insertion Sort e a sacada de Donald Shell (1959)",
      "visual": {
        "cenario": "No Insertion Sort, um elemento muito pequeno preso no final do vetor precisa avançar apenas UMA posição por vez até o início. O Shellsort quebra esse gargalo usando saltos decrescentes (gaps) antes da passada final.",
        "palpite": {
          "pergunta": "Por que todo Shellsort válido precisa terminar obrigatoriamente com o incremento h = 1?",
          "opcoes": [
            {
              "texto": "Porque, enquanto h > 1, subgrupos intercalados diferentes ainda não foram comparados entre si.",
              "correta": true,
              "feedback": "Exato! Com h = 2, por exemplo, os pares ficam ordenados entre si e os ímpares também, mas o vetor inteiro só fecha a ordenação quando h = 1 compara vizinhos."
            },
            {
              "texto": "Porque a linguagem C não aceita saltos maiores que 1 no último laço.",
              "correta": false,
              "feedback": "Não é limitação da linguagem C — é uma exigência lógica para garantir que elementos vizinhos sejam comparados."
            },
            {
              "texto": "Porque o passo h = 1 serve apenas para liberar o vetor auxiliar da memória.",
              "correta": false,
              "feedback": "O Shellsort é in-place (O(1)) e não aloca nenhum vetor auxiliar."
            }
          ],
          "dica": "Pense no vetor após h = 2: pares estão ordenados entre si, ímpares também — mas um elemento ímpar pode ainda ser menor que o par anterior?"
        }
      },
      "clips": [
        {
          "speech": "Nos métodos elementares, como o Insertion Sort, existe um gargalo claro: se o menor número do vetor estiver lá no final, ele precisa andar de uma em uma casa até o começo! Em mil novecentos e cinquenta e nove, Donald Shell quebrou essa barreira quadrática permitindo saltos de longa distância.",
          "durationSeconds": 19,
          "avatarLive": true,
          "card": {
            "titulo": "A ideia de Donald Shell",
            "itens": [
              "Insertion: 1 passo por vez",
              "Gargalo: até n - 1 deslocamentos",
              "Shellsort: saltos longos primeiro"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Por que os elementares travam em O(n²)?",
              "nota": "Movem elementos só 1 casa por vez",
              "item": 0
            },
            {
              "t": 11.28,
              "pose": "point",
              "text": "Shellsort (1959): saltos decrescentes",
              "nota": "Traz itens distantes para perto rápido",
              "item": 2
            }
          ],
          "audio": "audio/s01-c1.mp3",
          "words": "audio/s01-c1.words.json"
        },
        {
          "speech": "A ideia é fazer passadas com incrementos cada vez menores — os chamados gaps — até o vetor ficar quase ordenado. Antes de ver o algoritmo em ação, dê o seu palpite na tela: por que o último salto precisa ser obrigatoriamente igual a um?",
          "durationSeconds": 16,
          "avatarLive": true,
          "card": {
            "titulo": "Dê seu palpite",
            "itens": [
              "Passadas com saltos decrescentes",
              "Último salto obrigatório: h = 1",
              "Responda na tela e avance"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Gaps deixam o vetor quase pronto",
              "nota": "Depois vem o ajuste fino final",
              "item": 0
            },
            {
              "t": 7.6,
              "pose": "think",
              "text": "Por que h = 1 é obrigatório?",
              "nota": "Marque sua resposta antes de seguir",
              "item": 2
            }
          ],
          "audio": "audio/s01-c2.mp3",
          "words": "audio/s01-c2.words.json",
          "pausa": true,
          "focus": {
            "mostrar": "pergunta e opções"
          }
        },
        {
          "speech": "Muito bem! Enquanto h for maior que um, subvetores intercalados diferentes nunca se comparam entre si. Só o passo final h igual a um compara vizinhos e garante a ordenação global!",
          "durationSeconds": 13,
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "Resposta do palpite",
            "itens": [
              "h > 1 isola subgrupos",
              "h = 1 compara vizinhos",
              "Garante a ordenação total"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "h > 1 não compara todos os vizinhos!",
              "nota": "Cada subgrupo fica isolado",
              "item": 0
            },
            {
              "t": 8,
              "pose": "point",
              "text": "Só h = 1 fecha a ordenação",
              "nota": "E já encontra o vetor quase pronto",
              "item": 2
            }
          ],
          "audio": "audio/s01-c3.mp3",
          "words": "audio/s01-c3.words.json"
        }
      ],
      "durationSeconds": 48,
      "motivoClipeExtra": "Atividade interativa: clipe anterior pausa esperando a resposta e o clipe final comenta a opção correta."
    },
    {
      "id": "s02",
      "fase": "previo",
      "title": "O percurso desta aula",
      "layout": "abertura",
      "body": "Shellsort · Objetivos de aprendizagem",
      "visual": {
        "topicos": [
          "Entender o conceito de h-ordenação e saltos decrescentes (gaps)",
          "Rastrear passo a passo o Shellsort em um vetor de 8 elementos",
          "Comparar a sequência original de Shell com a sequência de Knuth (3h + 1)",
          "Implementar em C e analisar complexidade, memória O(1) e instabilidade"
        ]
      },
      "clips": [
        {
          "speech": "Nesta aula, vamos entender o que significa um vetor estar h-ordenado, acompanhar passo a passo os saltos diminuindo em um exemplo real, comparar a sequência de Shell com a de Knuth, escrever o código em linguagem C e avaliar o desempenho e a instabilidade do algoritmo.",
          "durationSeconds": 16,
          "avatarLive": true,
          "card": {
            "titulo": "Roteiro da aula",
            "itens": [
              "Conceito de h-ordenação",
              "Sequência de Shell vs. Knuth",
              "Código em C e análise"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "h-ordenação e rastreamento",
              "nota": "Como os saltos organizam o vetor",
              "item": 0,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 8.08,
              "pose": "point",
              "text": "Escolha dos incrementos (gaps)",
              "nota": "Shell original vs. Knuth 3h + 1",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 12.64,
              "pose": "think",
              "text": "Código C, memória e estabilidade",
              "nota": "In-place em O(1), mas não estável",
              "item": 2,
              "linhas": [
                4,
                4
              ]
            }
          ],
          "audio": "audio/s02-c1.mp3",
          "words": "audio/s02-c1.words.json"
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s03",
      "fase": "conceito",
      "title": "O que significa um vetor estar h-ordenado?",
      "layout": "definicao",
      "body": "Generalizando o Insertion Sort para distância h",
      "visual": {
        "termo": "h-ordenação",
        "definicao": "Um vetor está h-ordenado quando cada subvetor formado por elementos espaçados de h em h posições está ordenado — isto é, V[i - h] ≤ V[i] para todo i ≥ h.",
        "exemplo": "Quando reduzimos os saltos até h = 1, o vetor já está quase ordenado e a inserção direta final roda praticamente em tempo linear O(n).",
        "contraexemplo": "Um vetor 2-ordenado tem os pares em ordem e os ímpares em ordem, mas ainda pode ter inversões entre vizinhos — por isso h = 1 é indispensável."
      },
      "clips": [
        {
          "speech": "Em vez de comparar só vizinhos a distância um, o Shellsort escolhe uma sequência decrescente de incrementos h até chegar em um. Para cada h, imaginamos o vetor dividido em h subvetores intercalados e aplicamos inserção direta em cada um deles. Quando terminamos essa rodada, o vetor fica h-ordenado.",
          "durationSeconds": 20,
          "avatarLive": true,
          "focus": {
            "passo": 0
          },
          "card": {
            "titulo": "h-ordenação",
            "itens": [
              "Gaps decrescentes: hₖ > ... > 1",
              "Subvetores espaçados de h em h",
              "Garante V[i - h] ≤ V[i]"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Saltos hₖ > hₖ₋₁ > ... > 1",
              "nota": "Generalização do Insertion Sort",
              "item": 0
            },
            {
              "t": 7.84,
              "pose": "point",
              "text": "Subvetores intercalados de distância h",
              "nota": "Ao fim da rodada: V[i - h] ≤ V[i]",
              "item": 2
            }
          ],
          "audio": "audio/s03-c1.mp3",
          "words": "audio/s03-c1.words.json"
        },
        {
          "speech": "A grande vantagem aparece no último passo, quando h chega em um. Como o Insertion Sort é muito rápido em vetores quase ordenados e os saltos anteriores já eliminaram as inversões distantes, a passada final só faz ajustes curtos entre vizinhos e termina quase em tempo linear!",
          "durationSeconds": 18,
          "avatarLive": true,
          "focus": {
            "passo": 2
          },
          "card": {
            "titulo": "Por que funciona tão bem?",
            "itens": [
              "Gaps grandes cortam inversões longas",
              "h = 1 encontra vetor quase ordenado",
              "Ajuste final quase linear O(n)"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "O segredo está na preparação",
              "nota": "Saltos anteriores limpam a bagunça",
              "item": 0
            },
            {
              "t": 11.76,
              "pose": "wave",
              "text": "Passo h = 1 fecha rápido",
              "nota": "Poucos deslocamentos locais",
              "item": 2
            }
          ],
          "audio": "audio/s03-c2.mp3",
          "words": "audio/s03-c2.words.json"
        }
      ],
      "durationSeconds": 38
    },
    {
      "id": "s04",
      "fase": "exemplo",
      "title": "Visualizando os saltos: h = 4, h = 2 e h = 1",
      "layout": "diagrama",
      "body": "Acompanhe o vetor [35, 12, 48, 19, 22, 8, 41, 15] se organizando",
      "visual": {
        "figura": "img/shellsort-gaps.svg",
        "legenda": "Cada cor na primeira e segunda linhas marca elementos que pertencem ao mesmo subvetor espaçado por h posições."
      },
      "clips": [
        {
          "speech": "Observe o diagrama na tela com oito elementos. Na primeira linha, usamos salto h igual a quatro: comparamos elementos com a mesma cor, separados por quatro casas — zero com quatro, um com cinco, dois com seis e três com sete. Veja o número oito: em um único salto, ele sai do índice cinco direto para o índice um!",
          "durationSeconds": 22,
          "avatarLive": true,
          "card": {
            "titulo": "Passada h = 4",
            "itens": [
              "Pares: (0,4), (1,5), (2,6), (3,7)",
              "8 salta 4 casas de uma vez",
              "Vetor fica 4-ordenado"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Quatro pares a distância 4",
              "nota": "Mesmas cores no diagrama",
              "item": 0
            },
            {
              "t": 16,
              "pose": "wave",
              "text": "O 8 salta do índice 5 para o 1!",
              "nota": "No Insertion comum levaria 4 passos",
              "item": 1
            }
          ],
          "audio": "audio/s04-c1.mp3",
          "words": "audio/s04-c1.words.json"
        },
        {
          "speech": "Na segunda etapa, o salto cai para dois: agora ordenamos os índices pares em azul entre si e os ímpares em verde entre si. Repare na terceira linha: os pares já estão em ordem crescente e os ímpares também! Aí vem o passo final, h igual a um, que apenas entrelaça vizinhos e entrega o vetor ordenado.",
          "durationSeconds": 20,
          "avatarLive": true,
          "card": {
            "titulo": "Passadas h = 2 e h = 1",
            "itens": [
              "h = 2: ordena pares e ímpares",
              "Vetor 2-ordenado: quase pronto",
              "h = 1: ajuste fino entre vizinhos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "h = 2: pares (azul) e ímpares (verde)",
              "nota": "Cada subgrupo fica ordenado",
              "item": 0
            },
            {
              "t": 13.36,
              "pose": "point",
              "text": "h = 1 conclui a ordenação global",
              "nota": "Resultado: [8, 12, 15, 19, 22, 35, 41, 48]",
              "item": 2
            }
          ],
          "audio": "audio/s04-c2.mp3",
          "words": "audio/s04-c2.words.json"
        }
      ],
      "durationSeconds": 42
    },
    {
      "id": "s05",
      "fase": "exemplo",
      "title": "Rastreamento completo passo a passo",
      "layout": "exemplo-resolvido",
      "body": "Conferindo cada estado do vetor [35, 12, 48, 19, 22, 8, 41, 15]",
      "visual": {
        "problema": "Ordenar V = [35, 12, 48, 19, 22, 8, 41, 15] usando saltos h = 4, 2 e 1.",
        "passos": [
          {
            "titulo": "Passada 1 (h = 4)",
            "detalhe": "Troca (35, 22), (12, 8), (48, 41) e (19, 15) → [22, 8, 41, 15, 35, 12, 48, 19]."
          },
          {
            "titulo": "Passada 2 (h = 2)",
            "detalhe": "Pares [22, 41, 35, 48] → [22, 35, 41, 48]; ímpares [8, 15, 12, 19] → [8, 12, 15, 19] → [22, 8, 35, 12, 41, 15, 48, 19]."
          },
          {
            "titulo": "Passada 3 (h = 1)",
            "detalhe": "Inserção direta entre vizinhos encaixa 8, 12, 15 e 19 com deslocamentos curtos."
          }
        ],
        "resultado": "Vetor ordenado: [8, 12, 15, 19, 22, 35, 41, 48] em espaço auxiliar O(1)."
      },
      "clips": [
        {
          "speech": "Vamos conferir os números exatos. Com h igual a quatro, todos os quatro pares trocam: trinta e cinco com vinte e dois, doze com oito, quarenta e oito com quarenta e um e dezenove com quinze. Em seguida, com h igual a dois, só precisamos deslocar o trinta e cinco nos pares e o doze nos ímpares.",
          "durationSeconds": 20,
          "avatarLive": true,
          "focus": {
            "passo": 2
          },
          "card": {
            "titulo": "Passadas h = 4 e h = 2",
            "itens": [
              "h = 4: 4 trocas de longa distância",
              "h = 2: só 35 e 12 se deslocam",
              "Praticamente sem inversões longas"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Passada h = 4: 4 saltos largos",
              "nota": "Gera o vetor 4-ordenado",
              "item": 0,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 12.72,
              "pose": "point",
              "text": "Passada h = 2: apenas 2 ajustes",
              "nota": "Pares e ímpares ordenados",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            }
          ],
          "audio": "audio/s05-c1.mp3",
          "words": "audio/s05-c1.words.json"
        },
        {
          "speech": "Por fim, na passada com h igual a um, nenhum número está longe de casa: oito, doze, quinze e dezenove fazem deslocamentos curtos e o vetor fica totalmente ordenado — tudo direto no vetor original, sem criar cópia na memória!",
          "durationSeconds": 15,
          "avatarLive": true,
          "focus": {
            "passo": 4
          },
          "card": {
            "titulo": "Passada final h = 1",
            "itens": [
              "Elementos já perto do destino",
              "Poucos deslocamentos locais",
              "Ordenado in-place (O(1))"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "h = 1 faz só o acabamento",
              "nota": "Encaixa 8, 12, 15 e 19",
              "item": 0,
              "linhas": [
                4,
                4
              ]
            },
            {
              "t": 4.72,
              "pose": "wave",
              "text": "Vetor ordenado em O(1) extra!",
              "nota": "[8, 12, 15, 19, 22, 35, 41, 48]",
              "item": 2,
              "linhas": [
                5,
                5
              ]
            }
          ],
          "audio": "audio/s05-c2.mp3",
          "words": "audio/s05-c2.words.json"
        }
      ],
      "durationSeconds": 35
    },
    {
      "id": "s06",
      "fase": "conceito",
      "title": "A sequência de incrementos muda tudo!",
      "layout": "comparativo",
      "body": "Sequência original de Shell vs. Sequência de Knuth",
      "visual": {
        "colunas": [
          "Sequência",
          "Fórmula / Valores",
          "Pior Caso",
          "Comportamento"
        ],
        "linhas": [
          [
            "Shell (original)",
            "⌊n / 2ᵏ⌋ (ex.: 8, 4, 2, 1)",
            "O(n²)",
            "Pares e ímpares só se misturam em h = 1"
          ],
          [
            "Knuth (recomendada)",
            "3h + 1 (1, 4, 13, 40, 121...)",
            "O(n³/²)",
            "Evita múltiplos comuns e mistura bem antes"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Um ponto fascinante do Shellsort é que sua velocidade depende direto da escolha dos gaps. Na sequência original de Shell, dividindo por dois a cada passo, todos os saltos anteriores a um são pares. Isso significa que posições pares e ímpares nunca se comparam até a última rodada — o que pode degradar para ordem de n ao quadrado!",
          "durationSeconds": 22,
          "avatarLive": true,
          "card": {
            "titulo": "Problema de n / 2ᵏ",
            "itens": [
              "Saltos: 8, 4, 2 (todos pares!)",
              "Pares e ímpares ficam isolados",
              "Pior caso cai para O(n²)"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "A escolha dos gaps decide o custo",
              "nota": "Nem toda sequência quebra O(n²)",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 13.2,
              "pose": "think",
              "text": "Potências de 2 isolam pares e ímpares",
              "nota": "Só se misturam no passo final h = 1",
              "item": 2,
              "linhas": [
                1,
                1
              ]
            }
          ],
          "audio": "audio/s06-c1.mp3",
          "words": "audio/s06-c1.words.json"
        },
        {
          "speech": "A solução clássica é a sequência de Knuth: começamos em um e multiplicamos por três somando um — gerando um, quatro, treze, quarenta, cento e vinte e um. Como os incrementos não compartilham múltiplos comuns, elementos de todo o vetor se misturam cedo e o pior caso cai para n elevado a três meios!",
          "durationSeconds": 19,
          "avatarLive": true,
          "card": {
            "titulo": "Sequência de Knuth",
            "itens": [
              "hₖ₊₁ = 3hₖ + 1 → 1, 4, 13, 40...",
              "Mistura pares e ímpares bem cedo",
              "Pior caso garantido: O(n³/²)"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Fórmula de Knuth: 3h + 1",
              "nota": "Sequência 1, 4, 13, 40, 121...",
              "item": 0,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 10.24,
              "pose": "wave",
              "text": "Pior caso cai para O(n³/²)",
              "nota": "Excelente velocidade em vetores médios",
              "item": 2,
              "linhas": [
                2,
                2
              ]
            }
          ],
          "audio": "audio/s06-c2.mp3",
          "words": "audio/s06-c2.words.json"
        }
      ],
      "durationSeconds": 41
    },
    {
      "id": "s07",
      "fase": "aplicacao",
      "title": "Implementação em C com Sequência de Knuth",
      "layout": "codigo",
      "body": "Um único laço for trata todos os h subvetores intercalados",
      "visual": {
        "trecho": "void shellsort(int V[], int n) {\n    int h = 1;\n    while (h < n / 3) h = 3 * h + 1;\n\n    while (h >= 1) {\n        for (int i = h; i < n; i++) {\n            int chave = V[i], j = i;\n            while (j >= h && V[j - h] > chave) {\n                V[j] = V[j - h];\n                j -= h;\n            }\n            V[j] = chave;\n        }\n        h = h / 3;\n    }\n}",
        "explicacao": "Compare com o Insertion Sort: basta trocar o passo 1 pelo passo h (i começa em h, testa j >= h, compara V[j - h] e recua j -= h)."
      },
      "clips": [
        {
          "speech": "Veja como o código em linguagem C é compacto! Primeiro, calculamos o maior salto de Knuth menor que n dividido por três. Depois, não precisamos de laços separados para cada subvetor: o laço for vai de i igual a h até n menos um, processando todos os subgrupos de forma intercalada.",
          "durationSeconds": 20,
          "avatarLive": true,
          "card": {
            "titulo": "Preparando o salto h",
            "itens": [
              "while (h < n / 3): gera 1, 4, 13...",
              "for de i = h até n - 1",
              "Trata os h subvetores juntos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Gera o maior gap de Knuth",
              "nota": "Cresce com h = 3 * h + 1",
              "item": 0,
              "linhas": [
                2,
                3
              ]
            },
            {
              "t": 9.12,
              "pose": "point",
              "text": "Um único for percorre os subvetores",
              "nota": "Começa em i = h e avança de 1 em 1",
              "item": 2,
              "linhas": [
                5,
                7
              ]
            }
          ],
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json"
        },
        {
          "speech": "Por dentro, é literalmente o Insertion Sort com passo h: guardamos a chave V de i, comparamos com V de j menos h e deslocamos recuando j de h em h posições. Ao acabar a rodada, dividimos h por três na divisão inteira — o que percorre a sequência de Knuth de trás para frente até h igual a um!",
          "durationSeconds": 21,
          "avatarLive": true,
          "card": {
            "titulo": "Insertion Sort de passo h",
            "itens": [
              "Compara V[j - h] > chave",
              "Desloca e recua j -= h",
              "h = h / 3 desce até h = 1"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Insertion generalizado para passo h",
              "nota": "Troque 1 por h e o código é o mesmo",
              "item": 0,
              "linhas": [
                8,
                12
              ]
            },
            {
              "t": 11.6,
              "pose": "point",
              "text": "h = h / 3 volta: 40 → 13 → 4 → 1",
              "nota": "Garante o passo final h = 1",
              "item": 2,
              "linhas": [
                14,
                14
              ]
            }
          ],
          "audio": "audio/s07-c2.mp3",
          "words": "audio/s07-c2.words.json"
        }
      ],
      "durationSeconds": 41
    },
    {
      "id": "s08",
      "fase": "analise",
      "title": "Complexidade, memória e estabilidade",
      "layout": "comparativo",
      "body": "Aplicando a régua técnica ao Shellsort",
      "visual": {
        "colunas": [
          "Critério",
          "Shellsort",
          "Explicação técnica"
        ],
        "linhas": [
          [
            "Melhor caso",
            "O(n log n)",
            "Vetor já ordenado: 1 teste por elemento em cada gap"
          ],
          [
            "Pior caso (Shell)",
            "O(n²)",
            "Gaps n / 2ᵏ isolam pares e ímpares até h = 1"
          ],
          [
            "Pior caso (Knuth)",
            "O(n³/²)",
            "Gaps 3h + 1 eliminam múltiplos comuns"
          ],
          [
            "Memória auxiliar",
            "O(1) (in-place)",
            "Apenas h, i, j e chave; sem recursão nem vetor extra"
          ],
          [
            "Estabilidade",
            "Não estável",
            "Saltos h > 1 podem pular sobre chaves iguais"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Passando a nossa régua técnica no Shellsort: no melhor caso, com o vetor já ordenado, ele faz ordem de n log n. Com Knuth, garante pior caso n elevado a três meios usando memória extra constante ordem de um, sem recursão. O preço que pagamos pelos saltos longos é perder a estabilidade!",
          "durationSeconds": 21,
          "avatarLive": true,
          "card": {
            "titulo": "Raio-X do Shellsort",
            "itens": [
              "Tempo: O(n log n) até O(n³/²)",
              "Espaço: O(1) in-place, sem recursão",
              "Estabilidade: não é estável"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Desempenho depende dos gaps",
              "nota": "Knuth garante O(n³/²)",
              "item": 0,
              "linhas": [
                1,
                3
              ]
            },
            {
              "t": 12,
              "pose": "point",
              "text": "Totalmente in-place em O(1)",
              "nota": "Apenas 4 variáveis locais",
              "item": 1,
              "linhas": [
                4,
                4
              ]
            },
            {
              "t": 16,
              "pose": "think",
              "text": "Saltos h > 1 quebram estabilidade",
              "nota": "Pode ultrapassar elemento de mesma chave",
              "item": 2,
              "linhas": [
                5,
                5
              ]
            }
          ],
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json"
        }
      ],
      "durationSeconds": 21
    },
    {
      "id": "s09",
      "fase": "verificacao",
      "title": "O Shellsort herda a estabilidade do Insertion?",
      "layout": "mito-realidade",
      "body": "Conectando este módulo com Eficiência e Estabilidade",
      "visual": {
        "afirmacao": "Como o Shellsort executa Insertion Sort em cada subvetor, ele também é um algoritmo de ordenação ESTÁVEL.",
        "mito": true,
        "dica": "Lembre-se do que vimos nos módulos anteriores sobre trocas ou deslocamentos de longa distância (h > 1).",
        "explicacao": "Mito! Embora o Insertion Sort com h = 1 seja estável, os deslocamentos com salto h > 1 no Shellsort podem saltar por cima de elementos intermediários que têm a mesma chave, invertendo sua ordem relativa original."
      },
      "clips": [
        {
          "speech": "Teste rápido conectando com a aula anterior! O Insertion Sort tradicional é estável. Será que o Shellsort, por usar inserção direta nos subgrupos, também é estável? Pause, marque mito ou realidade na tela e confira!",
          "durationSeconds": 17,
          "avatarLive": true,
          "card": {
            "titulo": "Mito ou realidade?",
            "itens": [
              "Insertion Sort (h = 1) é estável",
              "Shellsort faz saltos h > 1",
              "Responda na tela e avance"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Shellsort herda a estabilidade?",
              "nota": "Pense nos saltos de longa distância",
              "item": 0
            },
            {
              "t": 12.48,
              "pose": "point",
              "text": "Marque mito ou realidade",
              "nota": "Veja a explicação na tela",
              "item": 2
            }
          ],
          "audio": "audio/s09-c1.mp3",
          "words": "audio/s09-c1.words.json",
          "pausa": true,
          "focus": {
            "mostrar": "pergunta e opções"
          }
        },
        {
          "speech": "É mito! Mesmo usando inserção direta nos subvetores, os saltos de distância maior que um podem ultrapassar elementos intermediários de mesma chave e quebrar a estabilidade.",
          "durationSeconds": 11,
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "É mito!",
            "itens": [
              "Insertion (h = 1) é estável",
              "Saltos h > 1 pulam empates",
              "Shellsort NÃO é estável"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Mito! O Shellsort é instável",
              "nota": "Os saltos longos quebram empates",
              "item": 1
            },
            {
              "t": 5.8,
              "pose": "point",
              "text": "Preço pela velocidade extra",
              "nota": "Mantém O(1), sacrifica estabilidade",
              "item": 2
            }
          ],
          "audio": "audio/s09-c2.mp3",
          "words": "audio/s09-c2.words.json"
        }
      ],
      "durationSeconds": 28,
      "motivoClipeExtra": "Atividade interativa: clipe anterior pausa esperando a resposta e o clipe final comenta a opção correta."
    },
    {
      "id": "s10",
      "fase": "verificacao",
      "title": "Conferindo as propriedades do Shellsort",
      "layout": "quiz",
      "body": "Pausa para verificar memória e estabilidade",
      "visual": {
        "pergunta": "Quanto às propriedades estruturais do Shellsort, qual alternativa está correta?",
        "opcoes": [
          {
            "texto": "É estável e exige O(n) de memória auxiliar.",
            "correta": false,
            "feedback": "É exatamente o oposto: ele não aloca vetor auxiliar O(n) e não é estável."
          },
          {
            "texto": "É in-place (memória auxiliar O(1)), porém não é estável.",
            "correta": true,
            "feedback": "Correto! Opera no próprio vetor usando apenas variáveis locais, mas os saltos h > 1 quebram a estabilidade."
          },
          {
            "texto": "É estável e possui pior caso O(n log n) independente da sequência de incrementos.",
            "correta": false,
            "feedback": "Além de ser instável, a complexidade depende dos gaps — na sequência de Shell chega a O(n²) e na de Knuth é O(n³/²)."
          }
        ],
        "dica": "Pergunte-se duas coisas: ele aloca um segundo vetor? E saltos longos preservam empates?",
        "explicacao": "O Shellsort é um algoritmo in-place com espaço extra O(1), sem recursão, mas perde a estabilidade devido aos deslocamentos à distância h > 1."
      },
      "clips": [
        {
          "speech": "Antes de fechar, responda ao quiz na tela sobre as duas propriedades estruturais do Shellsort: consumo de memória extra e estabilidade. Escolha a alternativa correta e confira o feedback!",
          "durationSeconds": 13,
          "avatarLive": true,
          "card": {
            "titulo": "Verificação final",
            "itens": [
              "Avalie o espaço extra",
              "Avalie a estabilidade",
              "Responda na tela"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Espaço extra + estabilidade",
              "nota": "Leia as três opções com calma",
              "item": 0
            },
            {
              "t": 9.04,
              "pose": "point",
              "text": "Selecione a correta",
              "nota": "Confira a justificativa",
              "item": 2
            }
          ],
          "audio": "audio/s10-c1.mp3",
          "words": "audio/s10-c1.words.json",
          "pausa": true,
          "focus": {
            "mostrar": "pergunta e opções"
          }
        },
        {
          "speech": "Correto! O Shellsort é in-place, gastando apenas memória constante ordem de um sem recursão, mas não é estável por causa dos deslocamentos à distância.",
          "durationSeconds": 11,
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "Resposta correta",
            "itens": [
              "Memória extra: O(1) in-place",
              "Sem vetor auxiliar nem recursão",
              "Instável pelos saltos h > 1"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "In-place O(1), porém instável!",
              "nota": "Usa só 4 variáveis locais",
              "item": 0
            },
            {
              "t": 6.2,
              "pose": "point",
              "text": "Saltos h > 1 quebram estabilidade",
              "nota": "Resumo exato do Shellsort",
              "item": 2
            }
          ],
          "audio": "audio/s10-c2.mp3",
          "words": "audio/s10-c2.words.json"
        }
      ],
      "durationSeconds": 24,
      "motivoClipeExtra": "Atividade interativa: clipe anterior pausa esperando a resposta e o clipe final comenta a opção correta."
    },
    {
      "id": "s11",
      "fase": "sintese",
      "title": "Cartões de revisão e ponte para o Quicksort",
      "layout": "recap",
      "body": "Toque nos cartões para revisar o Shellsort antes de avançar",
      "visual": {
        "cartoes": [
          {
            "frente": "Como o Shellsort melhora o Insertion Sort?",
            "verso": "Compara e desloca elementos separados por saltos decrescentes (gaps), eliminando inversões distantes antes do ajuste final."
          },
          {
            "frente": "Por que o último salto precisa ser h = 1?",
            "verso": "Porque enquanto h > 1 os subvetores intercalados não se comparam entre si; só h = 1 garante a ordenação global."
          },
          {
            "frente": "Por que usar a sequência de Knuth (3h + 1)?",
            "verso": "Evita múltiplos comuns entre gaps consecutivos, misturando pares e ímpares cedo e garantindo pior caso O(n³/²)."
          },
          {
            "frente": "Qual o próximo passo da trilha?",
            "verso": "Quicksort: alcançar O(n log n) aplicando Divisão e Conquista com particionamento in-place em torno de um pivô."
          }
        ]
      },
      "conexao": {
        "texto": "Próximo módulo: Quicksort — divisão e conquista com particionamento in-place, escolha de pivô e altíssima velocidade prática."
      },
      "clips": [
        {
          "speech": "Toque nos quatro cartões da tela para revisar: saltos decrescentes, passo obrigatório h igual a um, sequência de Knuth e execução in-place em ordem de um. Agora vamos dar o próximo salto de desempenho na trilha e alcançar ordem de n log n com Divisão e Conquista no Quicksort. Até lá!",
          "durationSeconds": 20,
          "avatarLive": true,
          "card": {
            "titulo": "Resumo e próximo passo",
            "itens": [
              "Gaps quebram a barreira O(n²)",
              "Knuth 3h + 1 → O(n³/²), O(1)",
              "A seguir: Quicksort O(n log n)"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Revise nos flashcards interativos",
              "nota": "Toque cada cartão para virar",
              "item": 0
            },
            {
              "t": 10.16,
              "pose": "wave",
              "text": "Próximo módulo: Quicksort!",
              "nota": "Divisão e conquista em O(n log n)",
              "item": 2
            }
          ],
          "audio": "audio/s11-c1.mp3",
          "words": "audio/s11-c1.words.json"
        }
      ],
      "durationSeconds": 20
    }
  ]
}
```
