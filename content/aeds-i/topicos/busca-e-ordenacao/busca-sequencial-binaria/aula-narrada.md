```aula-narrada
{
  "tema": "Busca Sequencial e Busca Binária",
  "config": {
    "personagem": "Rafa IA",
    "arquitetura": "avatarLive",
    "maxClipSeconds": 18,
    "charsPorSegundo": 14.5,
    "maxSlides": 16,
    "maxClipes": 26,
    "glossarioPronuncia": {
      "AEDS I": "Aédes um",
      "AEDS": "Aédes",
      "linguagem C": "linguagem Cê",
      "em C": "em Cê",
      "lower bound": "lôuer báundi",
      "upper bound": "âper báundi",
      "while": "uáil",
      "overflow": "ouverflôu",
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
      "title": "Pilha de provas bagunçada ou dicionário?",
      "layout": "gancho",
      "body": "Por que a ordem dos dados muda completamente a velocidade da busca",
      "visual": {
        "cenario": "Imagine procurar um aluno específico em uma lista com 1.000.000 de matrículas. Se os registros estiverem embaralhados, você pode precisar olhar um por um. Se estiverem ordenados, basta abrir no meio e descartar metade a cada passo.",
        "palpite": {
          "pergunta": "Com 1.000.000 de registros ordenados, quantas comparações no máximo a Busca Binária precisa fazer?",
          "opcoes": [
            {
              "texto": "No máximo 20 comparações.",
              "correta": true,
              "feedback": "Isso mesmo! Como 2 elevado a 20 já passa de um milhão, cortar pela metade 20 vezes basta para achar qualquer item."
            },
            {
              "texto": "Cerca de 500.000 comparações.",
              "correta": false,
              "feedback": "Quinhentos mil é o caso médio da busca sequencial, olhando um elemento por vez."
            },
            {
              "texto": "Cerca de 1.000 comparações.",
              "correta": false,
              "feedback": "A redução é ainda mais drástica: cada passo corta o problema pela metade, não apenas por mil."
            }
          ],
          "dica": "Pense em quantas vezes você consegue dividir um milhão por dois até sobrar apenas um elemento."
        }
      },
      "clips": [
        {
          "speech": "Bem-vindo à unidade de Busca e Ordenação de AEDS um! Pense em procurar o seu nome em uma pilha de provas totalmente embaralhadas. Não tem truque: você olha folha por folha até encontrar.",
          "durationSeconds": 13,
          "avatarLive": true,
          "card": {
            "titulo": "Intuição inicial",
            "itens": [
              "Provas bagunçadas: olhe uma por uma",
              "Dicionário: abra no meio",
              "A ordem muda a regra do jogo"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Unidade de Busca e Ordenação",
              "nota": "Como encontrar dados rápido na memória",
              "item": 0
            },
            {
              "t": 4.16,
              "pose": "think",
              "text": "Sem ordem, não há atalho",
              "nota": "É preciso olhar elemento por elemento",
              "item": 0
            }
          ],
          "audio": "audio/s01-c1.mp3",
          "words": "audio/s01-c1.words.json"
        },
        {
          "speech": "Agora compare com procurar uma palavra em um dicionário em ordem alfabética: você abre no meio, vê se passou ou ficou antes, e joga fora metade das páginas de uma vez. Antes de avançar, dê o seu palpite na tela para um milhão de registros!",
          "durationSeconds": 16,
          "avatarLive": true,
          "card": {
            "titulo": "Faça seu palpite",
            "itens": [
              "1.000.000 de registros ordenados",
              "Corte pela metade a cada passo",
              "Responda na tela e avance"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "No dicionário, abrimos no meio",
              "nota": "Cada teste descarta metade das páginas",
              "item": 1
            },
            {
              "t": 10.8,
              "pose": "think",
              "text": "Quantos testes para 1 milhão?",
              "nota": "Clique no seu palpite antes de seguir",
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
          "speech": "Boa! A resposta é no máximo vinte comparações. Como dois elevado a vinte já passa de um milhão, cortar o intervalo pela metade vinte vezes basta para encontrar qualquer elemento!",
          "durationSeconds": 13,
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "Resposta do palpite",
            "itens": [
              "2²⁰ = 1.048.576 > 1 milhão",
              "No máximo 20 comparações",
              "Poder da Busca Binária"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "No máximo 20 comparações!",
              "nota": "2²⁰ já ultrapassa 1 milhão",
              "item": 0
            },
            {
              "t": 4.64,
              "pose": "point",
              "text": "Cortar pela metade acelera muito",
              "nota": "Vamos ver como isso funciona na prática",
              "item": 2
            }
          ],
          "audio": "audio/s01-c3.mp3",
          "words": "audio/s01-c3.words.json"
        }
      ],
      "durationSeconds": 42,
      "motivoClipeExtra": "Atividade interativa: clipe anterior pausa esperando a resposta e o clipe final comenta a opção correta."
    },
    {
      "id": "s02",
      "fase": "previo",
      "title": "O percurso desta aula",
      "layout": "abertura",
      "body": "Busca Sequencial e Busca Binária · Objetivos",
      "visual": {
        "topicos": [
          "Entender o problema da busca e o papel da ordenação prévia",
          "Implementar e analisar a Busca Sequencial padrão e com sentinela",
          "Compreender a Busca Binária, seu limite ⌊log₂ n⌋ + 1 e rastrear sucesso e falha",
          "Prevenir estouro de inteiro em C e decidir quando compensa ordenar antes"
        ]
      },
      "clips": [
        {
          "speech": "Nesta aula, vamos sair da intuição e ir até o código em linguagem C. Vamos começar pela busca sequencial e o truque da sentinela, provar intuitivamente por que a busca binária usa tão poucos passos, rastrear casos de sucesso e falha e avaliar quando realmente vale ordenar antes.",
          "durationSeconds": 18,
          "avatarLive": true,
          "card": {
            "titulo": "Roteiro da aula",
            "itens": [
              "Busca Sequencial + Sentinela",
              "Busca Binária e log₂ n",
              "Código seguro e trade-off"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Da intuição ao código em C",
              "nota": "Sequencial padrão e com sentinela",
              "item": 0,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 8.88,
              "pose": "point",
              "text": "Busca Binária na prática",
              "nota": "Limite logarítmico e rastreamento completo",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 15.12,
              "pose": "think",
              "text": "Boas práticas e decisão de custo",
              "nota": "Overflow, duplicatas e múltiplas consultas",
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
      "durationSeconds": 18
    },
    {
      "id": "s03",
      "fase": "conceito",
      "title": "O problema da busca em memória",
      "layout": "definicao",
      "body": "Entrada, saída e a pergunta estrutural decisiva",
      "visual": {
        "termo": "Problema da Busca",
        "definicao": "Dado um vetor V de n elementos (índices 0 a n - 1) e uma chave x, descobrir se existe índice i tal que V[i] == x.",
        "exemplo": "Se encontrar a chave, devolve a posição i. Se a chave não existir no vetor, devolve um sinalizador de falha, normalmente -1.",
        "contraexemplo": "Não assuma que o vetor está ordenado sem garantia: aplicar Busca Binária em dados fora de ordem produz respostas erradas."
      },
      "clips": [
        {
          "speech": "Formalmente, recebemos um vetor V com n elementos, numerados de zero até n menos um, e uma chave procurada x. Nossa função devolve o índice onde x está guardado, ou menos um caso ela não exista.",
          "durationSeconds": 14,
          "avatarLive": true,
          "card": {
            "titulo": "Definição do problema",
            "itens": [
              "Entrada: vetor V, tamanho n e chave x",
              "Saída: índice i ou -1",
              "Pergunta-chave: está ordenado?"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Vetor V[0..n-1] e chave x",
              "nota": "Recuperar informação na memória principal",
              "item": 0
            },
            {
              "t": 7.68,
              "pose": "point",
              "text": "Retorna índice i ou -1",
              "nota": "Menos um sinaliza chave ausente",
              "item": 1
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
      "title": "Busca Sequencial: simples e universal",
      "layout": "codigo",
      "body": "Funciona em qualquer vetor · O(n) no pior caso",
      "visual": {
        "trecho": "int busca_sequencial(const int V[], int n, int x) {\n    for (int i = 0; i < n; i++) {\n        if (V[i] == x) {\n            return i;\n        }\n    }\n    return -1;\n}",
        "explicacao": "Exemplo no vetor [42, 15, 8, 73, 19, 31, 60] buscando x = 19: testa índices 0, 1, 2, 3 e encontra no índice 4 (5 comparações)."
      },
      "clips": [
        {
          "speech": "Quando não sabemos nada sobre a ordem do vetor, usamos a busca sequencial. O laço percorre do índice zero até n menos um. Buscando dezenove em quarenta e dois, quinze, oito, setenta e três e dezenove, comparamos um por um até acertar no índice quatro.",
          "durationSeconds": 18,
          "avatarLive": true,
          "card": {
            "titulo": "Como a linear funciona",
            "itens": [
              "Não exige ordenação prévia",
              "Testa V[0], V[1], V[2]...",
              "Para assim que V[i] == x"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Nenhuma pré-condição de ordem",
              "nota": "Serve para qualquer coleção de dados",
              "item": 0,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 5.44,
              "pose": "point",
              "text": "Testa cada posição em sequência",
              "nota": "Retorna i assim que encontra x",
              "item": 1,
              "linhas": [
                3,
                5
              ]
            }
          ],
          "audio": "audio/s04-c1.mp3",
          "words": "audio/s04-c1.words.json"
        },
        {
          "speech": "Olhando o custo: no melhor caso, a chave já está na primeira posição e fazemos só uma comparação, ordem de um. Em média, percorremos cerca de metade do vetor. Mas no pior caso, quando x está no final ou nem existe, testamos todas as n posições: complexidade linear, ordem de n.",
          "durationSeconds": 21,
          "avatarLive": true,
          "card": {
            "titulo": "Análise de custo",
            "itens": [
              "Melhor caso: O(1) (índice 0)",
              "Caso médio: ≈ (n + 1) / 2 testes",
              "Pior caso: O(n) (fim ou ausente)"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Melhor caso: 1ª posição → O(1)",
              "nota": "Acertou de primeira",
              "item": 0,
              "linhas": [
                3,
                4
              ]
            },
            {
              "t": 7.28,
              "pose": "think",
              "text": "Caso médio: metade do vetor",
              "nota": "Aproximadamente (n + 1) / 2",
              "item": 1,
              "linhas": [
                2,
                5
              ]
            },
            {
              "t": 11.36,
              "pose": "point",
              "text": "Pior caso: percorre tudo → O(n)",
              "nota": "Última posição ou retorna -1",
              "item": 2,
              "linhas": [
                6,
                7
              ]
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
      "fase": "conceito",
      "title": "Otimização clássica: Busca com Sentinela",
      "layout": "codigo",
      "body": "Eliminando o teste de limite i < n dentro do laço",
      "visual": {
        "trecho": "int busca_sequencial_sentinela(int V[], int n, int x) {\n    int i = 0;\n    V[n] = x; // grava a sentinela na posição extra\n    while (V[i] != x) {\n        i++;\n    }\n    if (i < n) return i;\n    return -1;\n}",
        "explicacao": "Exige vetor com capacidade para n + 1 elementos. Mantém O(n) assintoticamente, mas elimina o teste de limite i < n em cada iteração do laço."
      },
      "clips": [
        {
          "speech": "Repare em um detalhe da busca sequencial padrão: a cada volta do laço, o computador fazia duas perguntas — se i ainda era menor que n, e se V de i era igual a x. Com a sentinela, reservamos uma posição extra ao final do vetor e gravamos o próprio x em V de n.",
          "durationSeconds": 18,
          "avatarLive": true,
          "card": {
            "titulo": "Por que usar sentinela?",
            "itens": [
              "Padrão faz 2 testes por volta",
              "Grava x na posição extra V[n]",
              "Laço sempre encontra x e para"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Antes: 2 testes a cada iteração",
              "nota": "Testava i < n e V[i] == x",
              "item": 0,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 11.12,
              "pose": "point",
              "text": "V[n] = x cria uma barreira segura",
              "nota": "Garante que o while sempre encerra",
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
          "speech": "Como x garantidamente está lá no fim, o laço while só testa se V de i é diferente de x, eliminando a verificação de limite a cada iteração! Quando o laço termina, um único if decide: se i for menor que n, achamos antes da sentinela; se i for igual a n, x não existia e devolvemos menos um.",
          "durationSeconds": 20,
          "avatarLive": true,
          "card": {
            "titulo": "Leitura do resultado",
            "itens": [
              "while testa apenas V[i] != x",
              "Se i < n: achou de verdade",
              "Se i == n: parou na sentinela (-1)"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Laço mais enxuto e rápido",
              "nota": "Sem testar i < n a cada passo",
              "item": 0,
              "linhas": [
                4,
                6
              ]
            },
            {
              "t": 9.2,
              "pose": "point",
              "text": "Um único teste decide o retorno",
              "nota": "i < n indica sucesso; senão, -1",
              "item": 1,
              "linhas": [
                7,
                8
              ]
            }
          ],
          "audio": "audio/s05-c2.mp3",
          "words": "audio/s05-c2.words.json"
        }
      ],
      "durationSeconds": 38
    },
    {
      "id": "s06",
      "fase": "conceito",
      "title": "Busca Binária: a força de cortar pela metade",
      "layout": "diagrama",
      "body": "Divisão e Conquista · por que o limite é ⌊log₂ n⌋ + 1",
      "visual": {
        "figura": "img/reducao-busca-binaria.svg",
        "legenda": "A cada comparação com V[meio], metade inteira do intervalo ativo é descartada por transitividade da ordenação."
      },
      "clips": [
        {
          "speech": "Agora vem a virada de chave: se o vetor estiver ordenado do menor para o maior, aplicamos divisão e conquista. Mantemos dois marcadores, início e fim, e comparamos x com o elemento bem no meio. Se x for maior que o meio, ele com certeza é maior que tudo à esquerda — então jogamos toda a metade esquerda fora!",
          "durationSeconds": 21,
          "avatarLive": true,
          "card": {
            "titulo": "A lógica do corte",
            "itens": [
              "Exige vetor ordenado",
              "Compara x com V[meio]",
              "Descarta metade sem nem olhar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Pré-condição: vetor ordenado",
              "nota": "V[0] ≤ V[1] ≤ ... ≤ V[n - 1]",
              "item": 0
            },
            {
              "t": 7.36,
              "pose": "point",
              "text": "Testa sempre o elemento central",
              "nota": "Delimitadores inicio e fim",
              "item": 1
            },
            {
              "t": 13.44,
              "pose": "wave",
              "text": "Transitividade descarta metade",
              "nota": "Não precisa olhar o lado descartado",
              "item": 2
            }
          ],
          "audio": "audio/s06-c1.mp3",
          "words": "audio/s06-c1.words.json"
        },
        {
          "speech": "É daqui que nasce o logaritmo! Começando com n elementos, o intervalo cai para n sobre dois, depois n sobre quatro, n sobre oito, até sobrar apenas um. Como dois elevado a vinte já passa de um milhão, em um milhão de itens nunca passamos de vinte comparações: no máximo piso de log na base dois de n, mais um.",
          "durationSeconds": 22,
          "avatarLive": true,
          "card": {
            "titulo": "Intuição do O(log n)",
            "itens": [
              "n → n/2 → n/4 → ... → 1",
              "2²⁰ = 1.048.576 > 1 milhão",
              "Limite: ⌊log₂ n⌋ + 1 testes"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Divisões sucessivas por 2",
              "nota": "O espaço encolhe exponencialmente",
              "item": 0
            },
            {
              "t": 11.68,
              "pose": "point",
              "text": "1 milhão cai para 20 passos",
              "nota": "Contra até 1 milhão na busca linear",
              "item": 1
            },
            {
              "t": 18.08,
              "pose": "point",
              "text": "Fórmula exata: ⌊log₂ n⌋ + 1",
              "nota": "Complexidade de tempo O(log n)",
              "item": 2
            }
          ],
          "audio": "audio/s06-c2.mp3",
          "words": "audio/s06-c2.words.json"
        }
      ],
      "durationSeconds": 43
    },
    {
      "id": "s07",
      "fase": "exemplo",
      "title": "Caso A — Rastreamento com sucesso (x = 61)",
      "layout": "exemplo-resolvido",
      "body": "Vetor ordenado: [5, 12, 19, 24, 31, 38, 44, 52, 61, 73, 89]",
      "visual": {
        "problema": "Localizar x = 61 no vetor ordenado de 11 elementos (índices 0 a 10).",
        "passos": [
          {
            "titulo": "Iteração 1 · intervalo [0..10]",
            "detalhe": "meio = 0 + (10 - 0) / 2 = 5 → V[5] = 38. Como 61 > 38, descartamos [0..5] e atualizamos inicio = meio + 1 = 6."
          },
          {
            "titulo": "Iteração 2 · intervalo [6..10]",
            "detalhe": "meio = 6 + (10 - 6) / 2 = 8 → V[8] = 61. Igual à chave procurada!"
          }
        ],
        "resultado": "Retorna o índice 8 em apenas 2 comparações (na Busca Sequencial seriam necessárias 9)."
      },
      "clips": [
        {
          "speech": "Vamos acompanhar passo a passo no vetor de onze elementos procurando a chave sessenta e um. Começamos com início igual a zero e fim igual a dez. O centro é o índice cinco, onde está o trinta e oito. Como sessenta e um é maior que trinta e oito, jogamos fora do zero ao cinco e movemos início para seis.",
          "durationSeconds": 21,
          "avatarLive": true,
          "focus": {
            "passo": 1
          },
          "card": {
            "titulo": "Iteração 1 (x = 61)",
            "itens": [
              "Intervalo [0..10] → meio = 5",
              "V[5] = 38 é menor que 61",
              "Descarta [0..5] → inicio = 6"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Intervalo inicial [0..10]",
              "nota": "Buscando x = 61",
              "item": 0,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 13.68,
              "pose": "think",
              "text": "61 > 38: só pode estar à direita",
              "nota": "Atualiza inicio = meio + 1 = 6",
              "item": 2,
              "linhas": [
                2,
                2
              ]
            }
          ],
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json"
        },
        {
          "speech": "Na segunda iteração, nosso intervalo ativo já encolheu para seis até dez. Calculamos o novo centro: seis mais a metade de quatro dá índice oito. Olhamos V de oito e lá está o sessenta e um! Resolvemos com apenas duas comparações, enquanto a busca sequencial precisaria de nove.",
          "durationSeconds": 19,
          "avatarLive": true,
          "focus": {
            "passo": 3
          },
          "card": {
            "titulo": "Iteração 2 (sucesso!)",
            "itens": [
              "Intervalo [6..10] → meio = 8",
              "V[8] == 61 → retorna 8",
              "2 comparações vs. 9 na linear"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Novo intervalo [6..10]",
              "nota": "meio = 8 → V[8] = 61",
              "item": 0,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 12.96,
              "pose": "wave",
              "text": "Encontrado em 2 passos!",
              "nota": "Ganho claro mesmo em vetor pequeno",
              "item": 2,
              "linhas": [
                4,
                4
              ]
            }
          ],
          "audio": "audio/s07-c2.mp3",
          "words": "audio/s07-c2.words.json"
        }
      ],
      "durationSeconds": 40
    },
    {
      "id": "s08",
      "fase": "exemplo",
      "title": "Caso B — Quando a chave não existe (x = 27)",
      "layout": "exemplo-resolvido",
      "body": "Como o algoritmo tem certeza de que o valor está ausente",
      "visual": {
        "problema": "Buscar x = 27 (ausente) no mesmo vetor de 11 elementos: [5, 12, 19, 24, 31, 38, 44, 52, 61, 73, 89].",
        "passos": [
          {
            "titulo": "Passos 1 e 2 · [0..10] → [0..4]",
            "detalhe": "meio = 5 (38 > 27) → fim = 4. Depois meio = 2 (19 < 27) → inicio = 3."
          },
          {
            "titulo": "Passos 3 e 4 · [3..4] → [4..4]",
            "detalhe": "meio = 3 (24 < 27) → inicio = 4. Depois meio = 4 (31 > 27) → fim = 3."
          },
          {
            "titulo": "Condição de parada · inicio > fim",
            "detalhe": "Agora inicio = 4 e fim = 3: os delimitadores se cruzaram e o intervalo ficou vazio."
          }
        ],
        "resultado": "Retorna -1 após exatamente 4 comparações (⌊log₂ 11⌋ + 1 = 4)."
      },
      "clips": [
        {
          "speech": "E quando o valor procurado não existe, como o vinte e sete? Veja como o intervalo fecha até desaparecer. Primeiro, meio cinco vale trinta e oito, então recuamos fim para quatro. Depois, meio dois vale dezenove, menor que vinte e sete, então avançamos início para três.",
          "durationSeconds": 20,
          "avatarLive": true,
          "focus": {
            "passo": 1
          },
          "card": {
            "titulo": "Fechando o cerco (x = 27)",
            "itens": [
              "meio = 5 (38) → vai à esquerda [0..4]",
              "meio = 2 (19) → vai à direita [3..4]",
              "Restam só 2 posições!"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "E se x = 27 não estiver lá?",
              "nota": "Acompanhe inicio e fim se aproximando",
              "item": 0,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 12.8,
              "pose": "point",
              "text": "Duas comparações: sobra [3..4]",
              "nota": "Já eliminamos 9 dos 11 elementos",
              "item": 2,
              "linhas": [
                2,
                2
              ]
            }
          ],
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json"
        },
        {
          "speech": "No terceiro teste, meio três vale vinte e quatro, então início vai para quatro. No quarto teste, meio quatro vale trinta e um, maior que vinte e sete, então fim recua para três. Pronto: início quatro passou de fim três! O intervalo zerou e devolvemos menos um após exatamente quatro comparações.",
          "durationSeconds": 21,
          "avatarLive": true,
          "focus": {
            "passo": 4
          },
          "card": {
            "titulo": "Quando para (inicio > fim)",
            "itens": [
              "meio = 3 (24) → [4..4]",
              "meio = 4 (31) → fim = 3",
              "inicio = 4 > fim = 3 → retorna -1"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Testa [3..4] e depois [4..4]",
              "nota": "V[3] = 24 e V[4] = 31",
              "item": 0,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 12.32,
              "pose": "point",
              "text": "inicio > fim prova que não existe",
              "nota": "4 comparações = ⌊log₂ 11⌋ + 1",
              "item": 2,
              "linhas": [
                4,
                5
              ]
            }
          ],
          "audio": "audio/s08-c2.mp3",
          "words": "audio/s08-c2.words.json"
        }
      ],
      "durationSeconds": 41
    },
    {
      "id": "s09",
      "fase": "aplicacao",
      "title": "Implementação em C: iterativa, recursiva e overflow",
      "layout": "codigo",
      "body": "Detalhe crítico de engenharia no cálculo do índice central",
      "visual": {
        "trecho": "int busca_binaria_iterativa(const int V[], int n, int x) {\n    int inicio = 0, fim = n - 1;\n    while (inicio <= fim) {\n        int meio = inicio + (fim - inicio) / 2;\n        if (V[meio] == x) return meio;\n        else if (x < V[meio]) fim = meio - 1;\n        else inicio = meio + 1;\n    }\n    return -1;\n}",
        "explicacao": "A versão recursiva faz as mesmas comparações em O(log n), mas empilha chamadas e usa O(log n) de memória auxiliar na pilha."
      },
      "erroComum": "Nunca escreva (inicio + fim) / 2 em vetores gigantes: se inicio e fim forem próximos de 2 bilhões, a soma ultrapassa INT_MAX (2³¹ - 1), gerando estouro de inteiro com sinal (comportamento indefinido em C, podendo produzir índice inválido).",
      "clips": [
        {
          "speech": "Na implementação em linguagem C, há um bug famoso que já derrubou até bibliotecas reais. Muita gente calcula o meio somando início mais fim e dividindo por dois. Só que em vetores gigantes, somar dois inteiros perto de dois bilhões estoura o limite de trinta e dois bits — o que em C é comportamento indefinido e pode gerar um índice inválido!",
          "durationSeconds": 22,
          "avatarLive": true,
          "card": {
            "titulo": "A armadilha do overflow",
            "itens": [
              "Evite (inicio + fim) / 2",
              "Soma pode passar de 2³¹ - 1",
              "Undefined behavior → índice inválido"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Um bug famoso em linguagem C",
              "nota": "O perigo de somar inicio + fim",
              "item": 0,
              "linhas": [
                3,
                4
              ]
            },
            {
              "t": 11.12,
              "pose": "think",
              "text": "Estouro de inteiro (integer overflow)",
              "nota": "Ultrapassa INT_MAX e gera falha",
              "item": 1,
              "linhas": [
                4,
                4
              ]
            }
          ],
          "audio": "audio/s09-c1.mp3",
          "words": "audio/s09-c1.words.json"
        },
        {
          "speech": "A solução segura é subtrair primeiro: início mais a metade da diferença entre fim e início. Matematicamente dá o mesmo resultado, mas nunca estoura. E repare: a versão iterativa usa memória constante, ordem de um, enquanto a versão recursiva empilha chamadas e consome ordem de log de n na pilha.",
          "durationSeconds": 21,
          "avatarLive": true,
          "card": {
            "titulo": "Forma segura + Iterativa vs. Rec.",
            "itens": [
              "inicio + (fim - inicio) / 2",
              "Iterativa: O(1) de memória",
              "Recursiva: O(log n) na pilha"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Subtraia primeiro: fim - inicio",
              "nota": "Seguro para qualquer tamanho de vetor",
              "item": 0,
              "linhas": [
                4,
                4
              ]
            },
            {
              "t": 10.64,
              "pose": "point",
              "text": "Iterativa economiza memória",
              "nota": "O(1) contra O(log n) da recursão",
              "item": 1,
              "linhas": [
                5,
                9
              ]
            }
          ],
          "audio": "audio/s09-c2.mp3",
          "words": "audio/s09-c2.words.json"
        }
      ],
      "durationSeconds": 43
    },
    {
      "id": "s10",
      "fase": "verificacao",
      "title": "Atenção às chaves duplicadas!",
      "layout": "mito-realidade",
      "body": "O que acontece quando o mesmo valor aparece várias vezes?",
      "visual": {
        "afirmacao": "Se o vetor ordenado tiver valores repetidos, a Busca Binária padrão garante devolver sempre a PRIMEIRA ocorrência da chave.",
        "mito": true,
        "dica": "Pense no que o código faz assim que encontra V[meio] == x.",
        "explicacao": "Mito! A busca binária padrão interrompe assim que V[meio] == x, devolvendo uma ocorrência qualquer. Para achar o início ou o fim do bloco repetido, usamos as variações lower bound e upper bound."
      },
      "clips": [
        {
          "speech": "Um cuidado prático importante: e se a chave procurada aparecer repetida várias vezes no vetor ordenado? Leia a afirmação na tela, pause um instante e decida se ela é mito ou realidade!",
          "durationSeconds": 12,
          "avatarLive": true,
          "card": {
            "titulo": "Chaves duplicadas",
            "itens": [
              "E se x aparecer várias vezes?",
              "Pense no teste V[meio] == x",
              "Marque mito ou realidade na tela"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "E se houver chaves repetidas?",
              "nota": "Pense no comportamento da busca padrão",
              "item": 0
            },
            {
              "t": 6.5,
              "pose": "point",
              "text": "Mito ou realidade?",
              "nota": "Responda na tela antes de continuar",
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
          "speech": "É mito! A busca binária padrão para imediatamente assim que encontra a chave no meio, podendo devolver qualquer ocorrência do bloco repetido. Para achar o início ou o fim, usamos lower bound e upper bound.",
          "durationSeconds": 14,
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "É mito!",
            "itens": [
              "Para no primeiro V[meio] == x",
              "Não garante a 1ª ocorrência",
              "Use lower/upper bound"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Mito! Devolve uma ocorrência qualquer",
              "nota": "Ela interrompe assim que V[meio] == x",
              "item": 0
            },
            {
              "t": 9.44,
              "pose": "point",
              "text": "Lower bound e upper bound",
              "nota": "Localizam o início e o fim do bloco",
              "item": 2
            }
          ],
          "audio": "audio/s10-c2.mp3",
          "words": "audio/s10-c2.words.json"
        }
      ],
      "durationSeconds": 26,
      "motivoClipeExtra": "Atividade interativa: clipe anterior pausa esperando a resposta e o clipe final comenta a opção correta."
    },
    {
      "id": "s11",
      "fase": "analise",
      "title": "Comparativo e quando vale ordenar antes",
      "layout": "comparativo",
      "body": "Custo de uma consulta isolada vs. muitas consultas repetidas",
      "visual": {
        "colunas": [
          "Critério",
          "Sequencial",
          "Binária (Iter.)",
          "Binária (Rec.)"
        ],
        "linhas": [
          [
            "Pré-condição",
            "Nenhuma",
            "Vetor ordenado",
            "Vetor ordenado"
          ],
          [
            "Melhor caso",
            "O(1)",
            "O(1)",
            "O(1)"
          ],
          [
            "Caso médio",
            "O(n) ≈ (n+1)/2",
            "O(log n)",
            "O(log n)"
          ],
          [
            "Pior caso",
            "O(n) (n testes)",
            "O(log n)",
            "O(log n)"
          ],
          [
            "Memória extra",
            "O(1)",
            "O(1)",
            "O(log n) (pilha)"
          ],
          [
            "Testes (n = 10⁶)",
            "Até 1.000.000",
            "No máximo 20",
            "No máximo 20"
          ]
        ]
      },
      "conexao": {
        "texto": "1 busca em vetor desordenado: Sequencial O(n) vence. k buscas frequentes: ordenar uma vez O(n log n) + k buscas O(k log n) compensa muito!"
      },
      "clips": [
        {
          "speech": "Veja o quadro completo lado a lado. Em um milhão de elementos, a busca sequencial pode fazer até um milhão de testes, enquanto a binária resolve em no máximo vinte. E entre as duas versões da binária, a iterativa leva vantagem por gastar memória constante, sem crescer a pilha de recursão.",
          "durationSeconds": 19,
          "avatarLive": true,
          "card": {
            "titulo": "Resumo da tabela",
            "itens": [
              "10⁶ itens: 1.000.000 vs. 20 testes",
              "Binária iterativa: O(log n) e O(1)",
              "Recursiva: O(log n) na pilha"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Diferença brutal em escala",
              "nota": "De 1 milhão para no máximo 20 testes",
              "item": 0,
              "linhas": [
                4,
                6
              ]
            },
            {
              "t": 10.8,
              "pose": "point",
              "text": "Iterativa economiza memória",
              "nota": "O(1) vs. O(log n) na pilha",
              "item": 1,
              "linhas": [
                5,
                5
              ]
            }
          ],
          "audio": "audio/s11-c1.mp3",
          "words": "audio/s11-c1.words.json"
        },
        {
          "speech": "Mas atenção à decisão de projeto! Ordenar um vetor custa ordem de n log n. Se você tiver um vetor bagunçado e for fazer apenas uma única busca, a busca sequencial direta em ordem de n é mais barata do que ordenar antes. Ordenar compensa de sobra quando você vai consultar o vetor várias vezes!",
          "durationSeconds": 21,
          "avatarLive": true,
          "card": {
            "titulo": "Trade-off de ordenação",
            "itens": [
              "1 consulta: Sequencial O(n) vence",
              "k consultas: O(n log n + k log n)",
              "Motiva os algoritmos de ordenação"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Ordenar custa O(n log n)",
              "nota": "Para 1 busca, O(n) é menor",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 16.08,
              "pose": "wave",
              "text": "Muitas buscas: ordene uma vez",
              "nota": "Dilui o custo de ordenação nas consultas",
              "item": 1,
              "linhas": [
                6,
                6
              ]
            }
          ],
          "audio": "audio/s11-c2.mp3",
          "words": "audio/s11-c2.words.json"
        }
      ],
      "durationSeconds": 40
    },
    {
      "id": "s12",
      "fase": "verificacao",
      "title": "Desafio final: qual opção custa menos?",
      "layout": "quiz",
      "body": "Pausa para aplicar o trade-off na prática",
      "visual": {
        "pergunta": "Você recebeu um vetor completamente desordenado com 50.000 registros e precisa realizar UMA ÚNICA consulta por uma chave específica. Qual abordagem tem menor custo assintótico total?",
        "opcoes": [
          {
            "texto": "Ordenar o vetor em O(n log n) e depois aplicar Busca Binária em O(log n).",
            "correta": false,
            "feedback": "Ordenar já custa O(n log n), que é maior do que fazer uma única varredura linear O(n)."
          },
          {
            "texto": "Executar diretamente a Busca Sequencial em O(n), sem ordenar antes.",
            "correta": true,
            "feedback": "Exato! Para uma única consulta, O(n) vence O(n log n + log n). Ordenar só compensa para múltiplas consultas."
          },
          {
            "texto": "Executar a Busca Binária diretamente no vetor desordenado em O(log n).",
            "correta": false,
            "feedback": "Incorreto: sem ordenação prévia, a Busca Binária descarta o lado errado e pode falhar mesmo com a chave presente."
          }
        ],
        "dica": "Some o custo de pré-processamento (ordenar) ao custo da busca e compare com O(n).",
        "explicacao": "Para uma única busca em dados desordenados, o custo linear O(n) da Busca Sequencial é menor do que pagar O(n log n) para ordenar antes."
      },
      "clips": [
        {
          "speech": "Hora de testar o que vimos! Imagine cinquenta mil registros completamente fora de ordem, e você só precisa fazer uma única consulta. Qual alternativa tem o menor custo total? Pause a aula, escolha na tela e confira o feedback!",
          "durationSeconds": 17,
          "avatarLive": true,
          "card": {
            "titulo": "Teste seu raciocínio",
            "itens": [
              "50.000 registros desordenados",
              "Apenas UMA consulta",
              "Some pré-processamento + busca"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "50.000 itens, 1 única busca",
              "nota": "Avalie as três alternativas",
              "item": 0
            },
            {
              "t": 9.52,
              "pose": "point",
              "text": "Responda antes de seguir",
              "nota": "Confira a explicação na tela",
              "item": 2
            }
          ],
          "audio": "audio/s12-c1.mp3",
          "words": "audio/s12-c1.words.json",
          "pausa": true,
          "focus": {
            "mostrar": "pergunta e opções"
          }
        },
        {
          "speech": "Acertou quem marcou Busca Sequencial direta em ordem de n! Para uma única consulta em dados desordenados, gastar ordem de n log n para ordenar antes sai mais caro do que varrer o vetor uma vez.",
          "durationSeconds": 13,
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "Resposta correta",
            "itens": [
              "1 consulta: Sequencial O(n)",
              "Ordenar custaria O(n log n)",
              "Ordene só para várias consultas"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Busca Sequencial direta vence!",
              "nota": "O(n) < O(n log n + log n)",
              "item": 0
            },
            {
              "t": 4.48,
              "pose": "point",
              "text": "Ordenar compensa em k consultas",
              "nota": "Dilui o custo inicial",
              "item": 2
            }
          ],
          "audio": "audio/s12-c2.mp3",
          "words": "audio/s12-c2.words.json"
        }
      ],
      "durationSeconds": 30,
      "motivoClipeExtra": "Atividade interativa: clipe anterior pausa esperando a resposta e o clipe final comenta a opção correta."
    },
    {
      "id": "s13",
      "fase": "sintese",
      "title": "Cartões de revisão e próximo módulo",
      "layout": "recap",
      "body": "Toque nos cartões para testar sua memória antes de avançar",
      "visual": {
        "cartoes": [
          {
            "frente": "Quando usar Busca Sequencial?",
            "verso": "Em vetores desordenados ou quando faremos apenas uma consulta (O(n)); com sentinela em V[n], elimina-se o teste i < n do laço."
          },
          {
            "frente": "Por que a Busca Binária é O(log n)?",
            "verso": "Porque exige vetor ordenado e descarta metade do intervalo ativo a cada comparação: no máximo ⌊log₂ n⌋ + 1 passos."
          },
          {
            "frente": "Como evitar overflow ao calcular o meio?",
            "verso": "Use meio = inicio + (fim - inicio) / 2 em vez de (inicio + fim) / 2."
          },
          {
            "frente": "Qual o próximo passo da trilha?",
            "verso": "Aprender como avaliar e comparar algoritmos de ordenação: comparações, movimentações, memória in-place e estabilidade."
          }
        ]
      },
      "conexao": {
        "texto": "Próximo módulo: Eficiência e Estabilidade na Ordenação — como comparar algoritmos além do tempo assintótico."
      },
      "clips": [
        {
          "speech": "Toque nos quatro cartões da tela para revisar os pontos-chave: busca sequencial com sentinela, corte pela metade em ordem de log de n e cálculo seguro contra overflow. No próximo módulo, vamos ver como avaliar algoritmos de ordenação por eficiência e estabilidade. Até lá!",
          "durationSeconds": 19,
          "avatarLive": true,
          "card": {
            "titulo": "Resumo e ponte",
            "itens": [
              "Sequencial: O(n), sem ordem",
              "Binária: O(log n), meio seguro",
              "A seguir: Eficiência e Estabilidade"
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
              "t": 6,
              "pose": "point",
              "text": "Dados ordenados desbloqueiam O(log n)",
              "nota": "Por isso estudamos ordenação",
              "item": 1
            },
            {
              "t": 11.04,
              "pose": "wave",
              "text": "Próximo: Eficiência e Estabilidade",
              "nota": "Até o próximo módulo!",
              "item": 2
            }
          ],
          "audio": "audio/s13-c1.mp3",
          "words": "audio/s13-c1.words.json"
        }
      ],
      "durationSeconds": 19
    }
  ]
}
```
