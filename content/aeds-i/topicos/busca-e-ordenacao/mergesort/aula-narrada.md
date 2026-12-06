```aula-narrada
{
  "tema": "Mergesort",
  "config": {
    "personagem": "Rafa IA",
    "arquitetura": "avatarLive",
    "maxClipSeconds": 18,
    "charsPorSegundo": 14.5,
    "maxSlides": 12,
    "maxClipes": 22,
    "glossarioPronuncia": {
      "AEDS I": "Aédes um",
      "AEDS": "Aédes",
      "linguagem C": "linguagem Cê",
      "em C": "em Cê",
      "Mergesort": "Mérge sórte",
      "merge": "mérge",
      "Heapsort": "Rípi sórte",
      "heap": "rípi",
      "Quicksort": "Quíqui sórte",
      "in-place": "in plêice",
      "wrapper": "ráper",
      "malloc": "malóqui",
      "free": "frí",
      "NULL": "nulo",
      "else": "élse",
      "aux": "áux",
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
      "title": "Previsibilidade total em qualquer entrada",
      "layout": "gancho",
      "body": "A estratégia de John von Neumann (1945): dividir sem comparar e intercalar na volta",
      "visual": {
        "cenario": "Enquanto o Quicksort trabalha pesado antes da recursão e ainda corre risco teórico de cair para O(n²), o Mergesort inverte o jogo: divide ao meio sem comparar nada e ordena intercalando na volta.",
        "palpite": {
          "pergunta": "Qual é a principal vantagem do Mergesort em comparação ao Quicksort em sistemas críticos?",
          "opcoes": [
            {
              "texto": "Garante tempo O(n log n) mesmo no pior caso e é naturalmente estável.",
              "correta": true,
              "feedback": "Exato! A divisão sempre equilibrada ao meio impede piores casos quadráticos, e a intercalação com <= preserva empates."
            },
            {
              "texto": "Não usa nenhuma memória auxiliar além de variáveis simples O(1).",
              "correta": false,
              "feedback": "Pelo contrário: o custo estrutural do Mergesort tradicional em vetores é justamente precisar de memória auxiliar O(n)."
            },
            {
              "texto": "Dispensa qualquer comparação entre elementos durante a intercalação.",
              "correta": false,
              "feedback": "A divisão não compara nada, mas a intercalação (merge) compara os elementos da frente de cada metade."
            }
          ],
          "dica": "Lembre-se dos dois pontos sensíveis que identificamos no final da aula de Quicksort."
        }
      },
      "clips": [
        {
          "speech": "No Quicksort, vimos dois pontos sensíveis: o pior caso teórico ainda pode chegar a n ao quadrado, e as trocas quebram a estabilidade. Proposto por John von Neumann em mil novecentos e quarenta e cinco, o Mergesort resolve exatamente esses dois desafios!",
          "durationSeconds": 17,
          "avatarLive": true,
          "card": {
            "titulo": "A proposta de von Neumann",
            "itens": [
              "Inverte a ordem do Quicksort",
              "Divide ao meio sem comparar",
              "Intercala ordenado na volta"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Resolvendo os limites do Quicksort",
              "nota": "Previsibilidade e preservação de empates",
              "item": 0
            },
            {
              "t": 9.2,
              "pose": "point",
              "text": "Mergesort (1945): ordena na volta",
              "nota": "Operação de intercalação (merge)",
              "item": 2
            }
          ],
          "audio": "audio/s01-c1.mp3",
          "words": "audio/s01-c1.words.json"
        },
        {
          "speech": "Em vez de escolher pivô, o Mergesort corta o vetor exatamente ao meio até sobrarem blocos de um elemento e concentra todo o trabalho na intercalação durante o retorno. Antes de seguir, dê seu palpite na tela sobre a grande vantagem do Mergesort!",
          "durationSeconds": 16,
          "pausa": true,
          "avatarLive": true,
          "focus": {
            "mostrar": "pergunta e opções"
          },
          "card": {
            "titulo": "Dê seu palpite",
            "itens": [
              "Divisão sempre equilibrada",
              "Intercalação no retorno",
              "Responda na tela para continuar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Corta ao meio até tamanho 1",
              "nota": "Blocos unitários já estão ordenados",
              "item": 0
            },
            {
              "t": 10.64,
              "pose": "think",
              "text": "O que o Mergesort garante?",
              "nota": "Pausa aguardando sua resposta",
              "item": 2
            }
          ],
          "audio": "audio/s01-c2.mp3",
          "words": "audio/s01-c2.words.json"
        },
        {
          "speech": "Exato! Ele garante tempo ordem de n log n em absolutamente todos os casos — melhor, médio e pior — e ainda é naturalmente estável!",
          "durationSeconds": 11,
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "Resposta do palpite",
            "itens": [
              "O(n log n) garantido sempre",
              "Sem degradação para O(n²)",
              "Estabilidade natural com <="
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "O(n log n) garantido + estável!",
              "nota": "Previsibilidade total em qualquer entrada",
              "item": 0
            },
            {
              "t": 6.2,
              "pose": "point",
              "text": "Agora vamos ver como ele funciona",
              "nota": "E qual é o seu custo em memória",
              "item": 2
            }
          ],
          "audio": "audio/s01-c3.mp3",
          "words": "audio/s01-c3.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: clipe 2 pausa esperando a resposta do palpite e clipe 3 comenta a opção correta.",
      "durationSeconds": 44
    },
    {
      "id": "s02",
      "fase": "previo",
      "title": "O percurso desta aula",
      "layout": "abertura",
      "body": "Mergesort · Objetivos de aprendizagem",
      "visual": {
        "topicos": [
          "Entender Divisão e Conquista no Mergesort e a operação de intercalação (merge)",
          "Rastrear a divisão até blocos unitários e a intercalação passo a passo",
          "Implementar em C com vetor auxiliar único (malloc / free) e estabilidade (<=)",
          "Justificar O(n log n) garantido em todos os casos e avaliar o custo espacial O(n)"
        ]
      },
      "clips": [
        {
          "speech": "Nesta aula, vamos percorrer as três etapas do Mergesort, visualizar a árvore de divisão e intercalação, rastrear o merge por dentro, escrever o código em linguagem C com alocação dinâmica segura e analisar por que ele garante n log n cobrando espaço extra linear.",
          "durationSeconds": 17,
          "avatarLive": true,
          "card": {
            "titulo": "Roteiro da aula",
            "itens": [
              "Divisão ao meio + Intercalação",
              "Código C com malloc único",
              "O(n log n) garantido vs. espaço O(n)"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Divisão e intercalação (merge)",
              "nota": "Árvore completa e rastreamento interno",
              "item": 0,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 9.36,
              "pose": "point",
              "text": "Implementação segura em C",
              "nota": "Vetor auxiliar único e estabilidade",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 13.5,
              "pose": "think",
              "text": "Previsibilidade e trade-off espacial",
              "nota": "Por que cobra O(n) de memória",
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
      "durationSeconds": 17
    },
    {
      "id": "s03",
      "fase": "conceito",
      "title": "As 3 etapas e por que dá sempre O(n log n)",
      "layout": "processo",
      "body": "Recorrência T(n) = 2T(n / 2) + Θ(n)",
      "visual": {
        "etapas": [
          {
            "titulo": "1. Divisão ao meio",
            "detalhe": "Calcula meio = inicio + (fim - inicio) / 2 e separa [inicio..meio] e [meio + 1..fim] sem comparar elementos."
          },
          {
            "titulo": "2. Conquista (caso base unitário)",
            "detalhe": "Ordena recursivamente cada metade; quando inicio >= fim, o bloco tem 0 ou 1 item e já está ordenado."
          },
          {
            "titulo": "3. Combinação (intercalar / merge)",
            "detalhe": "Mescla as duas metades ordenadas em tempo estritamente linear Θ(m), escolhendo sempre o menor da frente de cada lado."
          }
        ]
      },
      "clips": [
        {
          "speech": "O Mergesort segue três passos muito limpos. Primeiro, calcula o índice do meio e quebra o vetor em duas metades quase idênticas, sem fazer nenhuma comparação. Segundo, chama a si mesmo para ordenar cada metade até atingir blocos de um único elemento — que já estão ordenados por definição!",
          "durationSeconds": 20,
          "avatarLive": true,
          "focus": {
            "passo": 1
          },
          "card": {
            "titulo": "Divisão e Conquista",
            "itens": [
              "meio = inicio + (fim - inicio) / 2",
              "Metades sempre equilibradas",
              "Caso base: bloco de tamanho 1"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Divisão cega exatamente ao meio",
              "nota": "Sem escolha de pivô nem trocas",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 11.92,
              "pose": "point",
              "text": "Desce até blocos de 1 elemento",
              "nota": "Um elemento isolado já está ordenado",
              "item": 2,
              "linhas": [
                2,
                2
              ]
            }
          ],
          "audio": "audio/s03-c1.mp3",
          "words": "audio/s03-c1.words.json"
        },
        {
          "speech": "A mágica acontece no terceiro passo, a intercalação: juntar duas metades já ordenadas custa apenas tempo linear. Como dividir ao meio sempre gera log na base dois de n níveis na árvore, e cada nível percorre os n elementos uma vez, o custo total é sempre ordem de n log n — faça chuva ou faça sol!",
          "durationSeconds": 21,
          "avatarLive": true,
          "focus": {
            "passo": 2
          },
          "card": {
            "titulo": "Intuição do O(n log n)",
            "itens": [
              "⌈log₂ n⌉ níveis na árvore",
              "Cada nível intercala em Θ(n)",
              "Total: O(n log n) em todo caso!"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Intercalar custa tempo linear Θ(n)",
              "nota": "Cada elemento é copiado uma vez por nível",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 7.92,
              "pose": "wave",
              "text": "log₂ n níveis × n = O(n log n)",
              "nota": "Independe da ordem inicial do vetor",
              "item": 2,
              "linhas": [
                3,
                3
              ]
            }
          ],
          "audio": "audio/s03-c2.mp3",
          "words": "audio/s03-c2.words.json"
        }
      ],
      "durationSeconds": 41
    },
    {
      "id": "s04",
      "fase": "exemplo",
      "title": "Visualizando a divisão e a intercalação",
      "layout": "diagrama",
      "body": "Vetor [38, 27, 43, 3, 9, 82] descendo até tamanho 1 e subindo ordenado",
      "visual": {
        "figura": "img/mergesort-arvore-intercalacao.svg",
        "legenda": "Na parte superior o vetor é quebrado ao meio até blocos unitários (amarelo); na parte inferior os blocos sobem sendo intercalados em ordem."
      },
      "clips": [
        {
          "speech": "Olhe o diagrama na tela com o vetor trinta e oito, vinte e sete, quarenta e três, três, nove e oitenta e dois. Na parte de cima em azul, a divisão quebra em duas metades de três elementos e continua dividindo até os seis blocos amarelos unitários — nosso caso base!",
          "durationSeconds": 18,
          "avatarLive": true,
          "card": {
            "titulo": "Fase 1: Divisão (azul)",
            "itens": [
              "[38, 27, 43] e [3, 9, 82]",
              "Quebra até 6 blocos unitários",
              "Nenhuma comparação na descida"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Descida: divide sempre ao meio",
              "nota": "Metade esquerda e metade direita",
              "item": 0
            },
            {
              "t": 7.44,
              "pose": "point",
              "text": "Atinge os 6 blocos unitários",
              "nota": "Caso base: início >= fim",
              "item": 1
            }
          ],
          "audio": "audio/s04-c1.mp3",
          "words": "audio/s04-c1.words.json"
        },
        {
          "speech": "Agora acompanhe a volta em verde! Primeiro intercalamos os blocos pequenos para formar as duas metades ordenadas: vinte e sete, trinta e oito, quarenta e três na esquerda, e três, nove, oitenta e dois na direita. Por fim, uma única intercalação linear combina as duas metades no vetor final ordenado!",
          "durationSeconds": 21,
          "avatarLive": true,
          "card": {
            "titulo": "Fase 2: Merge (verde)",
            "itens": [
              "Esq ordenada: [27, 38, 43]",
              "Dir ordenada: [3, 9, 82]",
              "Merge final: [3, 9, 27, 38, 43, 82]"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Subida: funde blocos em ordem",
              "nota": "[27, 38, 43] e [3, 9, 82] prontas",
              "item": 0
            },
            {
              "t": 14.64,
              "pose": "wave",
              "text": "Intercalação final fecha tudo!",
              "nota": "Vetor ordenado em tempo linear",
              "item": 2
            }
          ],
          "audio": "audio/s04-c2.mp3",
          "words": "audio/s04-c2.words.json"
        }
      ],
      "durationSeconds": 39
    },
    {
      "id": "s05",
      "fase": "exemplo",
      "title": "Por dentro do intercalar: [27, 38, 43] + [3, 9, 82]",
      "layout": "exemplo-resolvido",
      "body": "Dois dedos (i e j) avançando sempre no menor elemento da frente",
      "visual": {
        "problema": "Intercalar esq = [27, 38, 43] e dir = [3, 9, 82] de volta em V[0..5].",
        "passos": [
          {
            "titulo": "Comparações 1 e 2 (i = 0 vs. j = 0, 1)",
            "detalhe": "27 <= 3? Não → copia 3 (j = 1). 27 <= 9? Não → copia 9 (j = 2). V = [3, 9, ...]."
          },
          {
            "titulo": "Comparações 3, 4 e 5 (i = 0, 1, 2 vs. j = 2)",
            "detalhe": "27, 38 e 43 são todos <= 82 → copia os três na sequência e esgota a metade esquerda!"
          },
          {
            "titulo": "Cópia do restante (sem comparar)",
            "detalhe": "O laço final copia o 82 que sobrou em dir direto para V[5]."
          }
        ],
        "resultado": "V[0..5] = [3, 9, 27, 38, 43, 82] com apenas 5 comparações (tempo linear Θ(n))."
      },
      "clips": [
        {
          "speech": "Vamos ver por dentro como a intercalação final funciona! Imagine dois dedos: o índice i apontando para o início da esquerda — vinte e sete — e o índice j apontando para o início da direita — três. Comparamos só quem está na frente: três é menor, vai para V de zero; depois nove é menor que vinte e sete, vai para V de um.",
          "durationSeconds": 22,
          "avatarLive": true,
          "focus": {
            "passo": 1
          },
          "card": {
            "titulo": "Dois dedos: i e j",
            "itens": [
              "27 vs. 3 → copia 3 (dir)",
              "27 vs. 9 → copia 9 (dir)",
              "Só compara as frentes!"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "i na esquerda, j na direita",
              "nota": "Cada lado já está em ordem",
              "item": 0,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 13.52,
              "pose": "point",
              "text": "3 e 9 vencem 27 e vão para V",
              "nota": "V começa com [3, 9, ...]",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            }
          ],
          "audio": "audio/s05-c1.mp3",
          "words": "audio/s05-c1.words.json"
        },
        {
          "speech": "Agora j aponta para oitenta e dois. Vinte e sete, trinta e oito e quarenta e três são todos menores que oitenta e dois, então entram em fila no vetor e esgotam a metade esquerda! Quando um lado acaba, um laço simples copia o oitenta e dois restante direto para o final, sem nem comparar!",
          "durationSeconds": 19,
          "avatarLive": true,
          "focus": {
            "passo": 4
          },
          "card": {
            "titulo": "Finalizando o merge",
            "itens": [
              "27, 38, 43 <= 82 → copiados",
              "Metade esquerda esgotada",
              "82 restante entra sem comparar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "27, 38 e 43 entram em sequência",
              "nota": "Metade esquerda chega ao fim",
              "item": 0,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 11.52,
              "pose": "wave",
              "text": "Copia o restante e termina!",
              "nota": "[3, 9, 27, 38, 43, 82] em Θ(n)",
              "item": 2,
              "linhas": [
                4,
                5
              ]
            }
          ],
          "audio": "audio/s05-c2.mp3",
          "words": "audio/s05-c2.words.json"
        }
      ],
      "durationSeconds": 41
    },
    {
      "id": "s06",
      "fase": "aplicacao",
      "title": "Implementação em C: estável e com malloc único",
      "layout": "codigo",
      "body": "Preservando empates com <= e evitando alocações repetidas na recursão",
      "visual": {
        "trecho": "void intercalar(int V[], int aux[], int inicio, int meio, int fim) {\n    for (int p = inicio; p <= fim; p++) aux[p] = V[p];\n    int i = inicio, j = meio + 1, k = inicio;\n    while (i <= meio && j <= fim) {\n        if (aux[i] <= aux[j]) V[k++] = aux[i++];\n        else                  V[k++] = aux[j++];\n    }\n    while (i <= meio) V[k++] = aux[i++];\n    while (j <= fim)  V[k++] = aux[j++];\n}\n\nint mergesort(int V[], int n) {\n    if (n <= 1) return 0;\n    int *aux = (int *) malloc((size_t)n * sizeof(int));\n    if (aux == NULL) return -1;\n    mergesort_rec(V, aux, 0, n - 1);\n    free(aux);\n    return 0;\n}",
        "explicacao": "Alocar aux uma única vez no wrapper evita O(n) chamadas a malloc/free e permite validar falha de memória antes de alterar V."
      },
      "erroComum": "Chamar malloc e free dentro de intercalar a cada nível desperdiça tempo e pode abortar a ordenação pela metade se faltar memória.",
      "clips": [
        {
          "speech": "No código em linguagem C, olhe bem para a linha cinco da função intercalar: usamos aux de i menor ou igual a aux de j! Esse sinal de igual faz toda a diferença — quando há empate, ele dá prioridade ao elemento da metade esquerda, que vinha antes no vetor original, garantindo a estabilidade.",
          "durationSeconds": 19,
          "avatarLive": true,
          "card": {
            "titulo": "Segredo da estabilidade",
            "itens": [
              "Copia trecho ativo para aux",
              "if (aux[i] <= aux[j]) prioriza esq",
              "Laços finais copiam sobras"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Linha 5: aux[i] <= aux[j]",
              "nota": "O sinal <= garante estabilidade!",
              "item": 1,
              "linhas": [
                4,
                7
              ]
            },
            {
              "t": 12,
              "pose": "point",
              "text": "Metade esquerda vence no empate",
              "nota": "Mantém a ordem relativa original",
              "item": 2,
              "linhas": [
                8,
                9
              ]
            }
          ],
          "audio": "audio/s06-c1.mp3",
          "words": "audio/s06-c1.words.json"
        },
        {
          "speech": "E veja a boa prática de engenharia na função wrapper mergesort: alocamos um único vetor auxiliar aux com malloc antes da recursão, checamos se deu NULL para não deixar o vetor bagunçado pela metade e liberamos com free no final. Isso evita milhares de chamadas a malloc durante a recursão!",
          "durationSeconds": 18,
          "avatarLive": true,
          "card": {
            "titulo": "Wrapper com malloc único",
            "itens": [
              "Aloca aux[n] uma única vez",
              "Checa aux == NULL com segurança",
              "Libera com free(aux) no final"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Um único malloc antes da recursão",
              "nota": "Evita overhead de alocar a cada merge",
              "item": 0,
              "linhas": [
                12,
                15
              ]
            },
            {
              "t": 8.24,
              "pose": "think",
              "text": "Verifica NULL e libera com free",
              "nota": "Código limpo e seguro em C",
              "item": 2,
              "linhas": [
                15,
                18
              ]
            }
          ],
          "audio": "audio/s06-c2.mp3",
          "words": "audio/s06-c2.words.json"
        }
      ],
      "durationSeconds": 37
    },
    {
      "id": "s07",
      "fase": "analise",
      "title": "Raio-X completo do Mergesort",
      "layout": "comparativo",
      "body": "Previsibilidade e estabilidade versus consumo de memória O(n)",
      "visual": {
        "colunas": [
          "Critério",
          "Análise no Mergesort",
          "Detalhamento"
        ],
        "linhas": [
          [
            "Melhor caso",
            "O(n log n)",
            "Sempre divide ao meio e executa toda a intercalação"
          ],
          [
            "Caso médio",
            "O(n log n)",
            "Desempenho independe da ordem inicial das chaves"
          ],
          [
            "Pior caso",
            "O(n log n)",
            "Imune à degradação quadrática (vantagem sobre Quicksort)"
          ],
          [
            "Memória auxiliar",
            "O(n)",
            "Vetor auxiliar para intercalação + O(log n) na pilha"
          ],
          [
            "Estabilidade",
            "Estável",
            "Preserva empates quando usa aux[i] <= aux[j]"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Na nossa régua técnica, o Mergesort entrega um perfil muito claro: melhor caso, caso médio e pior caso cravados em ordem de n log n, com estabilidade garantida. O único preço cobrado é não ser in-place: em vetores na memória principal, ele precisa de um arranjo auxiliar de tamanho ordem de n.",
          "durationSeconds": 20,
          "avatarLive": true,
          "card": {
            "titulo": "Trade-off do Mergesort",
            "itens": [
              "Tempo: O(n log n) em todo caso",
              "Estável: preserva empates",
              "Custo: memória auxiliar O(n)"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "O(n log n) cravado + estável",
              "nota": "Zero risco de pior caso O(n²)",
              "item": 0,
              "linhas": [
                1,
                3
              ]
            },
            {
              "t": 12,
              "pose": "think",
              "text": "Preço: vetor auxiliar O(n)",
              "nota": "Não é in-place em vetores",
              "item": 2,
              "linhas": [
                4,
                5
              ]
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
      "fase": "verificacao",
      "title": "Um único sinal quebra a estabilidade?",
      "layout": "mito-realidade",
      "body": "Testando o papel do <= na função intercalar",
      "visual": {
        "afirmacao": "Na função intercalar, trocar if (aux[i] <= aux[j]) por if (aux[i] < aux[j]) mantém o Mergesort igualmente ESTÁVEL.",
        "mito": true,
        "dica": "Se aux[i] e aux[j] forem iguais e usarmos apenas <, qual metade é copiada primeiro?",
        "explicacao": "Mito! Com '<' estrito, em caso de empate o código cai no else e copia primeiro o elemento da metade direita (que vinha depois na entrada), invertendo a ordem relativa!"
      },
      "clips": [
        {
          "speech": "Teste de atenção no código! Se trocarmos menor ou igual por apenas menor estrito dentro da função intercalar, o Mergesort continua estável? Leia a afirmação na tela e escolha mito ou realidade!",
          "durationSeconds": 14,
          "pausa": true,
          "avatarLive": true,
          "focus": {
            "mostrar": "pergunta e opções"
          },
          "card": {
            "titulo": "Mito ou realidade?",
            "itens": [
              "Trocar <= por < no intercalar",
              "Quem vai primeiro no empate?",
              "Responda na tela para continuar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "<= versus < na intercalação",
              "nota": "Um caractere faz diferença?",
              "item": 0
            },
            {
              "t": 10.56,
              "pose": "point",
              "text": "Pausa aguardando sua escolha",
              "nota": "Marque Mito ou Realidade",
              "item": 2
            }
          ],
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json"
        },
        {
          "speech": "É mito! Se você usar apenas menor estrito, quando houver empate o programa cai no else e puxa primeiro o elemento da metade direita — que estava depois no vetor original — quebrando a estabilidade!",
          "durationSeconds": 13,
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "É mito!",
            "itens": [
              "Com <: empate vai para o else",
              "Copia a direita antes da esquerda",
              "Use sempre <= para estabilidade"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Mito! < estrito inverte empates",
              "nota": "Puxa a metade direita antes da esquerda",
              "item": 0
            },
            {
              "t": 7.2,
              "pose": "point",
              "text": "Mantenha sempre aux[i] <= aux[j]",
              "nota": "Prioriza quem já estava antes",
              "item": 2
            }
          ],
          "audio": "audio/s08-c2.mp3",
          "words": "audio/s08-c2.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: clipe 1 pausa no mito-realidade e clipe 2 comenta a resposta após a escolha.",
      "durationSeconds": 27
    },
    {
      "id": "s09",
      "fase": "verificacao",
      "title": "Qual é o custo estrutural do Mergesort?",
      "layout": "quiz",
      "body": "Verificando o principal trade-off em memória principal",
      "visual": {
        "pergunta": "Qual é a principal desvantagem (custo estrutural) do Mergesort tradicional quando aplicado sobre vetores em memória principal?",
        "opcoes": [
          {
            "texto": "A complexidade de tempo degrada para O(n²) quando o vetor está inversamente ordenado.",
            "correta": false,
            "feedback": "Não! O Mergesort sempre divide ao meio e mantém O(n log n) mesmo em vetores invertidos."
          },
          {
            "texto": "A exigência de memória auxiliar O(n) para realizar a intercalação ordenada das metades.",
            "correta": true,
            "feedback": "Exato! Intercalar metades em um vetor exige espaço extra proporcional a n, tornando o Mergesort não in-place."
          },
          {
            "texto": "A impossibilidade de ordenar vetores cujo tamanho n seja um número ímpar.",
            "correta": false,
            "feedback": "Vetores de tamanho ímpar funcionam normalmente — uma metade apenas fica com um elemento a mais que a outra."
          }
        ],
        "dica": "Lembre-se do que a função intercalar precisa alocar para não sobrescrever elementos ainda não comparados.",
        "explicacao": "A necessidade de um vetor auxiliar O(n) na intercalação é o preço estrutural pago pelo Mergesort para garantir estabilidade e pior caso O(n log n)."
      },
      "clips": [
        {
          "speech": "Última checagem antes do resumo: qual é o principal custo estrutural do Mergesort tradicional em vetores na memória principal? Pause e marque a opção correta na tela!",
          "durationSeconds": 12,
          "pausa": true,
          "avatarLive": true,
          "focus": {
            "mostrar": "pergunta e opções"
          },
          "card": {
            "titulo": "Verificação final",
            "itens": [
              "Compare tempo e memória",
              "O que intercalar exige?",
              "Responda na tela para continuar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Qual a desvantagem do Mergesort?",
              "nota": "Leia as três alternativas",
              "item": 0
            },
            {
              "t": 8.8,
              "pose": "point",
              "text": "Pausa aguardando sua escolha",
              "nota": "Escolha a alternativa correta",
              "item": 2
            }
          ],
          "audio": "audio/s09-c1.mp3",
          "words": "audio/s09-c1.words.json"
        },
        {
          "speech": "Acertou! É a exigência de memória auxiliar ordem de n para intercalar as metades sem sobrescrever os dados originais. Em dispositivos com pouca memória, esse fator pesa bastante!",
          "durationSeconds": 13,
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "Resposta correta",
            "itens": [
              "Exige vetor auxiliar O(n)",
              "Não é in-place em vetores",
              "Trade-off por O(n log n) + estabilidade"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Memória auxiliar O(n)!",
              "nota": "Custo estrutural da intercalação",
              "item": 0
            },
            {
              "t": 8.4,
              "pose": "point",
              "text": "E se quisermos O(n log n) em O(1)?",
              "nota": "A resposta vem no Heapsort!",
              "item": 2
            }
          ],
          "audio": "audio/s09-c2.mp3",
          "words": "audio/s09-c2.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: clipe 1 pausa no quiz e clipe 2 comenta a resposta após a escolha.",
      "durationSeconds": 25
    },
    {
      "id": "s10",
      "fase": "sintese",
      "title": "Cartões de revisão e ponte para o Heapsort",
      "layout": "recap",
      "body": "Toque nos cartões para revisar o Mergesort antes de avançar",
      "visual": {
        "cartoes": [
          {
            "frente": "Como o Mergesort aplica Divisão e Conquista?",
            "verso": "Divide ao meio sem comparar até blocos de tamanho 1 e concentra toda a ordenação na intercalação (merge) durante o retorno."
          },
          {
            "frente": "Por que ele nunca degrada para O(n²)?",
            "verso": "Porque a divisão ao meio garante sempre ⌈log₂ n⌉ níveis e cada nível intercala em Θ(n): sempre O(n log n)."
          },
          {
            "frente": "Como garantir estabilidade e boa gestão de memória em C?",
            "verso": "Use aux[i] <= aux[j] para priorizar a esquerda em empates e aloque um único vetor aux[n] no wrapper antes da recursão."
          },
          {
            "frente": "Qual o próximo algoritmo da trilha?",
            "verso": "Heapsort: garante O(n log n) até no pior caso (como o Mergesort), mas operando in-place com espaço extra O(1)!"
          }
        ]
      },
      "conexao": {
        "texto": "Próximo módulo: Heapsort — pior caso O(n log n) garantido e espaço extra O(1) usando Max-Heap implícito no próprio vetor."
      },
      "clips": [
        {
          "speech": "Toque nos quatro cartões da tela para fixar o Mergesort: divisão ao meio, intercalação estável com menor ou igual, malloc único e tempo n log n garantido. E se quisermos garantir n log n no pior caso sem gastar memória auxiliar ordem de n? É o que vamos descobrir no próximo módulo: o Heapsort. Até lá!",
          "durationSeconds": 23,
          "avatarLive": true,
          "card": {
            "titulo": "Resumo e próximo passo",
            "itens": [
              "O(n log n) garantido + estável",
              "Cobra vetor auxiliar O(n)",
              "A seguir: Heapsort in-place!"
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
              "t": 11.36,
              "pose": "wave",
              "text": "Próximo módulo: Heapsort!",
              "nota": "O(n log n) garantido em O(1) extra",
              "item": 2
            }
          ],
          "audio": "audio/s10-c1.mp3",
          "words": "audio/s10-c1.words.json"
        }
      ],
      "durationSeconds": 23
    }
  ]
}
```
