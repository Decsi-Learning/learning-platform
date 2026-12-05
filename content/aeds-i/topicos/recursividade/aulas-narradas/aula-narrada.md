```aula-narrada
{
  "tema": "Recursividade",
  "config": {
    "personagem": "Professor AEDS 1",
    "arquitetura": "avatarLive",
    "maxSlides": 30,
    "charsPorSegundo": 14.5,
    "duracaoAlvoClipe": 24,
    "glossarioPronuncia": {
      "AEDS 1": "AEDS um",
      "O(n)": "ó de ene",
      "backtracking": "béqui tréquin"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "Resolvendo problemas menores",
      "layout": "gancho",
      "body": "Módulo 1 · Fundamentos",
      "visual": {
        "cenario": "Como calcular 4! usando o resultado de 3!?",
        "objetivos": [
          "Identificar o caso base",
          "Entender chamadas e retornos",
          "Comparar formas de recursão"
        ]
      },
      "clips": [
        {
          "speech": "Imagine calcular um fatorial sem escrever um laço. Podemos resolver uma versão menor do mesmo problema. A cada chamada, avançamos até uma resposta conhecida. Depois, usamos essa resposta para reconstruir o resultado. Nesta aula, vamos acompanhar as chamadas em C e conhecer diferentes formas de recursão.",
          "durationSeconds": 22,
          "avatarLive": true,
          "audio": "audio/s01-c1.mp3",
          "words": "audio/s01-c1.words.json",
          "card": {
            "titulo": "Resolvendo problemas menores",
            "itens": [
              "Problema menor",
              "Resposta conhecida",
              "Recursão em C"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Problema menor",
              "nota": "Imagine calcular um fatorial sem escrever um laço",
              "item": 0
            },
            {
              "t": 7.2,
              "pose": "think",
              "text": "Resposta conhecida",
              "nota": "A cada chamada, avançamos até uma resposta conhecida",
              "item": 1
            },
            {
              "t": 15,
              "pose": "wave",
              "text": "Recursão em C",
              "nota": "Nesta aula, vamos acompanhar as chamadas em C e conhecer diferentes formas de recursão",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 22
    },
    {
      "id": "s02",
      "fase": "conceito",
      "title": "Caso base e passo recursivo",
      "layout": "conceito",
      "body": "Módulo 1 · Fundamentos",
      "visual": {
        "pontos": [
          "Caso base: encerra a recursão",
          "Passo recursivo: reduz o problema",
          "O caso base deve ser alcançável"
        ],
        "destaque": "O caso base deve ser alcançável"
      },
      "clips": [
        {
          "speech": "O caso base fornece uma resposta sem precisar de outra chamada. Ele é a condição de parada. O passo recursivo transforma o problema em uma versão que se aproxima dessa condição. Não basta escrever um caso base. É necessário que as chamadas realmente consigam alcançá-lo.",
          "durationSeconds": 19,
          "avatarLive": true,
          "audio": "audio/s02-c1.mp3",
          "words": "audio/s02-c1.words.json",
          "card": {
            "titulo": "Caso base e passo recursivo",
            "itens": [
              "Caso base: encerra a recursão",
              "Passo recursivo: reduz o problema",
              "O caso base deve ser alcançável"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Caso base: encerra a recursão",
              "nota": "O caso base fornece uma resposta sem precisar de outra chamada",
              "item": 0
            },
            {
              "t": 6.3,
              "pose": "think",
              "text": "Passo recursivo: reduz o problema",
              "nota": "O passo recursivo transforma o problema em uma versão que se aproxima dessa condição",
              "item": 1
            },
            {
              "t": 12.3,
              "pose": "wave",
              "text": "O caso base deve ser alcançável",
              "nota": "Não basta escrever um caso base",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 19
    },
    {
      "id": "s03",
      "fase": "exemplo",
      "title": "Fatorial em C",
      "layout": "codigo",
      "body": "Módulo 1 · Fundamentos",
      "visual": {
        "linguagem": "c",
        "trecho": "int fatorial(int n) {\n  if (n <= 1) return 1;\n  return n * fatorial(n - 1);\n}"
      },
      "clips": [
        {
          "speech": "Considere um inteiro não negativo. O fatorial de zero ou de um vale um, e esse é nosso caso base. Para valores maiores, multiplicamos o número pelo fatorial de seu antecessor. A multiplicação fica pendente até que a chamada interna devolva seu resultado.",
          "durationSeconds": 18,
          "avatarLive": true,
          "audio": "audio/s03-c1.mp3",
          "words": "audio/s03-c1.words.json",
          "card": {
            "titulo": "Fatorial em C",
            "itens": [
              "Caso base",
              "Passo recursivo",
              "Multiplicação pendente"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Caso base",
              "nota": "Considere um inteiro não negativo",
              "item": 0,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 6.8,
              "pose": "think",
              "text": "Passo recursivo",
              "nota": "Para valores maiores, multiplicamos o número pelo fatorial de seu antecessor",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 12.1,
              "pose": "wave",
              "text": "Multiplicação pendente",
              "nota": "A multiplicação fica pendente até que a chamada interna devolva seu resultado",
              "item": 2,
              "linhas": [
                3,
                3
              ]
            }
          ]
        }
      ],
      "durationSeconds": 18
    },
    {
      "id": "s04",
      "fase": "exemplo",
      "title": "Descendo a pilha de chamadas",
      "layout": "exemplo-resolvido",
      "body": "Módulo 1 · Fundamentos",
      "visual": {
        "problema": "Calcular fatorial(4)",
        "passos": [
          {
            "titulo": "Chamada 1",
            "detalhe": "fatorial(4)",
            "resultado": "4 × fatorial(3)"
          },
          {
            "titulo": "Chamada 2",
            "detalhe": "fatorial(3)",
            "resultado": "3 × fatorial(2)"
          },
          {
            "titulo": "Chamada 3",
            "detalhe": "fatorial(2)",
            "resultado": "2 × fatorial(1)"
          },
          {
            "titulo": "Caso base",
            "detalhe": "fatorial(1)",
            "resultado": "1"
          }
        ],
        "resultado": "Quatro chamadas ativas no ponto mais profundo."
      },
      "clips": [
        {
          "speech": "Começamos com quatro e deixamos uma multiplicação aguardando. A chamada seguinte recebe três. Depois chegamos a dois e finalmente a um. Cada chamada mantém seu próprio estado na pilha. Ao chegar ao caso base, não precisamos abrir outra chamada.",
          "durationSeconds": 18,
          "avatarLive": true,
          "audio": "audio/s04-c1.mp3",
          "words": "audio/s04-c1.words.json",
          "card": {
            "titulo": "Descendo a pilha de chamadas",
            "itens": [
              "4 → 3",
              "2 → 1",
              "Caso base"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "4 → 3",
              "nota": "Começamos com quatro e deixamos uma multiplicação aguardando",
              "item": 0
            },
            {
              "t": 6.5,
              "pose": "think",
              "text": "2 → 1",
              "nota": "Depois chegamos a dois e finalmente a um",
              "item": 1
            },
            {
              "t": 12.8,
              "pose": "wave",
              "text": "Caso base",
              "nota": "Ao chegar ao caso base, não precisamos abrir outra chamada",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 18
    },
    {
      "id": "s05",
      "fase": "exemplo",
      "title": "Retornando pela pilha",
      "layout": "exemplo-resolvido",
      "body": "Módulo 1 · Fundamentos",
      "visual": {
        "problema": "Resolver os produtos pendentes",
        "passos": [
          {
            "titulo": "Base",
            "detalhe": "fatorial(1)",
            "resultado": "1"
          },
          {
            "titulo": "Retorno 1",
            "detalhe": "2 × 1",
            "resultado": "2"
          },
          {
            "titulo": "Retorno 2",
            "detalhe": "3 × 2",
            "resultado": "6"
          },
          {
            "titulo": "Retorno 3",
            "detalhe": "4 × 6",
            "resultado": "24"
          }
        ],
        "resultado": "fatorial(4) = 24"
      },
      "clips": [
        {
          "speech": "Agora percorremos o caminho de volta. O caso base devolve um e a chamada de dois calcula seu produto. A chamada de três recebe dois e devolve seis. Por último, quatro multiplica seis. O resultado final é vinte e quatro. Sem progresso até a base, poderíamos esgotar a pilha.",
          "durationSeconds": 21,
          "avatarLive": true,
          "audio": "audio/s05-c1.mp3",
          "words": "audio/s05-c1.words.json",
          "card": {
            "titulo": "Retornando pela pilha",
            "itens": [
              "Retorno da base",
              "Produtos pendentes",
              "Resultado: 24"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Retorno da base",
              "nota": "Agora percorremos o caminho de volta",
              "item": 0
            },
            {
              "t": 7,
              "pose": "think",
              "text": "Produtos pendentes",
              "nota": "A chamada de três recebe dois e devolve seis",
              "item": 1
            },
            {
              "t": 12.7,
              "pose": "wave",
              "text": "Resultado: 24",
              "nota": "O resultado final é vinte e quatro",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 21
    },
    {
      "id": "s06",
      "fase": "pratica",
      "title": "Desafio: chamadas do fatorial",
      "layout": "quiz",
      "body": "Módulo 1 · Fundamentos",
      "visual": {
        "pergunta": "Quantas chamadas de fatorial ficam ativas ao calcular fatorial(5), antes do primeiro retorno?",
        "opcoes": [
          {
            "texto": "4",
            "correta": false,
            "feedback": "Tente novamente. Conte os argumentos de cinco até um."
          },
          {
            "texto": "5",
            "correta": true,
            "feedback": "Correto! São cinco chamadas: cinco, quatro, três, dois e um. A chamada de um encerra a descida e inicia os retornos."
          },
          {
            "texto": "6",
            "correta": false,
            "feedback": "Tente novamente. Conte os argumentos de cinco até um."
          }
        ],
        "dica": "Conte os argumentos de cinco até um.",
        "explicacao": "São cinco chamadas: cinco, quatro, três, dois e um. A chamada de um encerra a descida e inicia os retornos."
      },
      "clips": [
        {
          "speech": "Quantas chamadas de fatorial ficam ativas ao calcular fatorial(5), antes do primeiro retorno? Escolha uma alternativa antes de continuar.",
          "durationSeconds": 10,
          "avatarLive": true,
          "audio": "audio/s06-c1.mp3",
          "words": "audio/s06-c1.words.json",
          "card": {
            "titulo": "Desafio: chamadas do fatorial",
            "itens": [
              "Leia o desafio",
              "Escolha uma opção"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Leia o desafio",
              "nota": "Quantas chamadas de fatorial ficam ativas ao calcular fatorial(5), antes do primeiro retorno?",
              "item": 0
            },
            {
              "t": 5.2,
              "pose": "think",
              "text": "Escolha uma opção",
              "nota": "Escolha uma alternativa antes de continuar.",
              "item": 1
            }
          ],
          "pausa": true
        },
        {
          "speech": "São cinco chamadas: cinco, quatro, três, dois e um. A chamada de um encerra a descida e inicia os retornos.",
          "durationSeconds": 9,
          "avatarLive": true,
          "audio": "audio/s06-c2.mp3",
          "words": "audio/s06-c2.words.json",
          "card": {
            "titulo": "Gabarito comentado",
            "itens": [
              "Resposta correta",
              "Raciocínio"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Resposta correta",
              "nota": "São cinco chamadas: cinco, quatro, três, dois e um",
              "item": 0
            },
            {
              "t": 4.1,
              "pose": "think",
              "text": "Raciocínio",
              "nota": "A chamada de um encerra a descida e inicia os retornos.",
              "item": 1
            }
          ]
        }
      ],
      "durationSeconds": 19,
      "motivoClipeExtra": "Pausa para resposta e comentário do professor."
    },
    {
      "id": "s07",
      "fase": "conceito",
      "title": "Quando funções se alternam",
      "layout": "conceito",
      "body": "Módulo 2 · Recursão indireta",
      "visual": {
        "pontos": [
          "Recursão indireta: A → B → A",
          "As funções formam um ciclo",
          "O argumento deve progredir"
        ],
        "destaque": "O argumento deve progredir"
      },
      "clips": [
        {
          "speech": "Na recursão indireta, uma função chama outra que, eventualmente, chama a primeira. O ciclo pode envolver duas ou mais funções. Isso é diferente de uma função chamar diretamente a si mesma. Assim como antes, precisamos de condições de parada e de progresso para que a execução termine.",
          "durationSeconds": 21,
          "avatarLive": true,
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json",
          "card": {
            "titulo": "Quando funções se alternam",
            "itens": [
              "Recursão indireta: A → B → A",
              "As funções formam um ciclo",
              "O argumento deve progredir"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Recursão indireta: A → B → A",
              "nota": "Na recursão indireta, uma função chama outra que, eventualmente, chama a primeira",
              "item": 0
            },
            {
              "t": 5.7,
              "pose": "think",
              "text": "As funções formam um ciclo",
              "nota": "O ciclo pode envolver duas ou mais funções",
              "item": 1
            },
            {
              "t": 13,
              "pose": "wave",
              "text": "O argumento deve progredir",
              "nota": "Assim como antes, precisamos de condições de parada e de progresso para que a execução termine",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 21
    },
    {
      "id": "s08",
      "fase": "exemplo",
      "title": "Par e ímpar em C",
      "layout": "codigo",
      "body": "Módulo 2 · Recursão indireta",
      "visual": {
        "linguagem": "c",
        "trecho": "#include <stdbool.h>\nbool impar(int n);\nbool par(int n) {\n  if (n == 0) return true;\n  return impar(n - 1);\n}\nbool impar(int n) {\n  if (n == 0) return false;\n  return par(n - 1);\n}"
      },
      "clips": [
        {
          "speech": "O protótipo de ímpar permite que a função par a utilize antes da sua definição. Para números não negativos, par retorna verdadeiro quando recebe zero. Caso contrário, chama ímpar com o antecessor. Ímpar retorna falso para zero ou chama par novamente. As duas funções alternam até a base.",
          "durationSeconds": 21,
          "avatarLive": true,
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json",
          "card": {
            "titulo": "Par e ímpar em C",
            "itens": [
              "Protótipo",
              "Função par",
              "Função ímpar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Protótipo",
              "nota": "O protótipo de ímpar permite que a função par a utilize antes da sua definição",
              "item": 0,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 5.5,
              "pose": "think",
              "text": "Função par",
              "nota": "Para números não negativos, par retorna verdadeiro quando recebe zero",
              "item": 1,
              "linhas": [
                3,
                6
              ]
            },
            {
              "t": 13.6,
              "pose": "wave",
              "text": "Função ímpar",
              "nota": "Ímpar retorna falso para zero ou chama par novamente",
              "item": 2,
              "linhas": [
                7,
                10
              ]
            }
          ]
        }
      ],
      "durationSeconds": 21
    },
    {
      "id": "s09",
      "fase": "exemplo",
      "title": "Rastreando par de três",
      "layout": "exemplo-resolvido",
      "body": "Módulo 2 · Recursão indireta",
      "visual": {
        "problema": "Determinar par(3)",
        "passos": [
          {
            "titulo": "1",
            "detalhe": "par(3)",
            "resultado": "impar(2)"
          },
          {
            "titulo": "2",
            "detalhe": "impar(2)",
            "resultado": "par(1)"
          },
          {
            "titulo": "3",
            "detalhe": "par(1)",
            "resultado": "impar(0)"
          },
          {
            "titulo": "4",
            "detalhe": "impar(0)",
            "resultado": "false"
          }
        ],
        "resultado": "par(3) retorna false."
      },
      "clips": [
        {
          "speech": "Par de três chama ímpar de dois. Ímpar de dois chama par de um. Par de um chama ímpar de zero, que retorna falso por ser o caso base. Esse valor retorna por todas as chamadas anteriores. Portanto, três não é par.",
          "durationSeconds": 17,
          "avatarLive": true,
          "audio": "audio/s09-c1.mp3",
          "words": "audio/s09-c1.words.json",
          "card": {
            "titulo": "Rastreando par de três",
            "itens": [
              "Alternância",
              "Base: impar(0)",
              "Resultado: false"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Alternância",
              "nota": "Par de três chama ímpar de dois",
              "item": 0
            },
            {
              "t": 4.4,
              "pose": "think",
              "text": "Base: impar(0)",
              "nota": "Par de um chama ímpar de zero, que retorna falso por ser o caso base",
              "item": 1
            },
            {
              "t": 9.2,
              "pose": "wave",
              "text": "Resultado: false",
              "nota": "Esse valor retorna por todas as chamadas anteriores",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s10",
      "fase": "pratica",
      "title": "Desafio: funções alternadas",
      "layout": "quiz",
      "body": "Módulo 2 · Recursão indireta",
      "visual": {
        "pergunta": "Qual caso base é alcançado por par(4)?",
        "opcoes": [
          {
            "texto": "par(0)",
            "correta": true,
            "feedback": "Correto! Par de quatro chama ímpar de três, depois par de dois, ímpar de um e par de zero. O resultado é verdadeiro."
          },
          {
            "texto": "impar(0)",
            "correta": false,
            "feedback": "Tente novamente. Alterne as funções a cada decremento."
          },
          {
            "texto": "par(1)",
            "correta": false,
            "feedback": "Tente novamente. Alterne as funções a cada decremento."
          }
        ],
        "dica": "Alterne as funções a cada decremento.",
        "explicacao": "Par de quatro chama ímpar de três, depois par de dois, ímpar de um e par de zero. O resultado é verdadeiro."
      },
      "clips": [
        {
          "speech": "Qual caso base é alcançado por par(4)? Escolha uma alternativa antes de continuar.",
          "durationSeconds": 7,
          "avatarLive": true,
          "audio": "audio/s10-c1.mp3",
          "words": "audio/s10-c1.words.json",
          "card": {
            "titulo": "Desafio: funções alternadas",
            "itens": [
              "Leia o desafio",
              "Escolha uma opção"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Leia o desafio",
              "nota": "Qual caso base é alcançado por par(4)?",
              "item": 0
            },
            {
              "t": 3.9,
              "pose": "think",
              "text": "Escolha uma opção",
              "nota": "Escolha uma alternativa antes de continuar.",
              "item": 1
            }
          ],
          "pausa": true
        },
        {
          "speech": "Par de quatro chama ímpar de três, depois par de dois, ímpar de um e par de zero. O resultado é verdadeiro.",
          "durationSeconds": 8,
          "avatarLive": true,
          "audio": "audio/s10-c2.mp3",
          "words": "audio/s10-c2.words.json",
          "card": {
            "titulo": "Gabarito comentado",
            "itens": [
              "Resposta correta",
              "Raciocínio"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Resposta correta",
              "nota": "Par de quatro chama ímpar de três, depois par de dois, ímpar de um e par de zero",
              "item": 0
            },
            {
              "t": 4.1,
              "pose": "think",
              "text": "Raciocínio",
              "nota": "O resultado é verdadeiro.",
              "item": 1
            }
          ]
        }
      ],
      "durationSeconds": 15,
      "motivoClipeExtra": "Pausa para resposta e comentário do professor."
    },
    {
      "id": "s11",
      "fase": "conceito",
      "title": "Uma chamada dentro da outra",
      "layout": "conceito",
      "body": "Módulo 3 · Recursão aninhada",
      "visual": {
        "pontos": [
          "Recursão aninhada: f(f(x))",
          "Avaliar primeiro o argumento interno",
          "Usar o resultado na chamada externa"
        ],
        "destaque": "Usar o resultado na chamada externa"
      },
      "clips": [
        {
          "speech": "Na recursão aninhada, uma chamada recursiva aparece como argumento de outra chamada recursiva. Para executar a chamada externa, precisamos primeiro obter o valor da chamada interna. Não confunda essa forma com a recursão indireta, na qual funções diferentes se alternam.",
          "durationSeconds": 18,
          "avatarLive": true,
          "audio": "audio/s11-c1.mp3",
          "words": "audio/s11-c1.words.json",
          "card": {
            "titulo": "Uma chamada dentro da outra",
            "itens": [
              "Recursão aninhada: f(f(x))",
              "Avaliar primeiro o argumento interno",
              "Usar o resultado na chamada externa"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Recursão aninhada: f(f(x))",
              "nota": "Na recursão aninhada, uma chamada recursiva aparece como argumento de outra chamada recursiva",
              "item": 0
            },
            {
              "t": 6.6,
              "pose": "think",
              "text": "Avaliar primeiro o argumento interno",
              "nota": "Para executar a chamada externa, precisamos primeiro obter o valor da chamada interna",
              "item": 1
            },
            {
              "t": 12.6,
              "pose": "wave",
              "text": "Usar o resultado na chamada externa",
              "nota": "Não confunda essa forma com a recursão indireta, na qual funções diferentes se alternam",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 18
    },
    {
      "id": "s12",
      "fase": "exemplo",
      "title": "Função McCarthy 91",
      "layout": "codigo",
      "body": "Módulo 3 · Recursão aninhada",
      "visual": {
        "linguagem": "c",
        "trecho": "int m91(int n) {\n  if (n > 100) return n - 10;\n  return m91(m91(n + 11));\n}"
      },
      "clips": [
        {
          "speech": "A função McCarthy noventa e um tem uma regra direta para números maiores que cem: subtrair dez. Para os demais valores, ela calcula primeiro a função aplicada ao número mais onze. O resultado interno torna-se o argumento da chamada externa. Observe a chamada dentro dos parênteses.",
          "durationSeconds": 20,
          "avatarLive": true,
          "audio": "audio/s12-c1.mp3",
          "words": "audio/s12-c1.words.json",
          "card": {
            "titulo": "Função McCarthy 91",
            "itens": [
              "Base: n > 100",
              "Chamada interna",
              "Chamada externa"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Base: n > 100",
              "nota": "A função McCarthy noventa e um tem uma regra direta para números maiores que cem: subtrair dez",
              "item": 0,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 6.6,
              "pose": "think",
              "text": "Chamada interna",
              "nota": "Para os demais valores, ela calcula primeiro a função aplicada ao número mais onze",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 12.4,
              "pose": "wave",
              "text": "Chamada externa",
              "nota": "O resultado interno torna-se o argumento da chamada externa",
              "item": 2,
              "linhas": [
                3,
                3
              ]
            }
          ]
        }
      ],
      "durationSeconds": 20
    },
    {
      "id": "s13",
      "fase": "exemplo",
      "title": "Rastreando McCarthy de 99",
      "layout": "exemplo-resolvido",
      "body": "Módulo 3 · Recursão aninhada",
      "visual": {
        "problema": "Calcular m91(99)",
        "passos": [
          {
            "titulo": "1",
            "detalhe": "m91(m91(110))",
            "resultado": "m91(100)"
          },
          {
            "titulo": "2",
            "detalhe": "m91(m91(111))",
            "resultado": "m91(101)"
          },
          {
            "titulo": "3",
            "detalhe": "101 > 100",
            "resultado": "91"
          },
          {
            "titulo": "4",
            "detalhe": "Retornos",
            "resultado": "91"
          }
        ],
        "resultado": "m91(99) = 91"
      },
      "clips": [
        {
          "speech": "Com noventa e nove, calculamos primeiro a função de cento e dez, que retorna cem. A função de cem calcula internamente a função de cento e onze, que devolve cento e um. Finalmente, cento e um está acima de cem e retorna noventa e um. Esse resultado chega à chamada inicial.",
          "durationSeconds": 20,
          "avatarLive": true,
          "audio": "audio/s13-c1.mp3",
          "words": "audio/s13-c1.words.json",
          "card": {
            "titulo": "Rastreando McCarthy de 99",
            "itens": [
              "110 → 100",
              "111 → 101",
              "Resultado: 91"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "110 → 100",
              "nota": "Com noventa e nove, calculamos primeiro a função de cento e dez, que retorna cem",
              "item": 0
            },
            {
              "t": 5.7,
              "pose": "think",
              "text": "111 → 101",
              "nota": "A função de cem calcula internamente a função de cento e onze, que devolve cento e um",
              "item": 1
            },
            {
              "t": 11.7,
              "pose": "wave",
              "text": "Resultado: 91",
              "nota": "Finalmente, cento e um está acima de cem e retorna noventa e um",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 20
    },
    {
      "id": "s14",
      "fase": "pratica",
      "title": "Desafio: chamada aninhada",
      "layout": "quiz",
      "body": "Módulo 3 · Recursão aninhada",
      "visual": {
        "pergunta": "Ao calcular m91(100), qual chamada interna é avaliada primeiro?",
        "opcoes": [
          {
            "texto": "m91(101)",
            "correta": false,
            "feedback": "Tente novamente. Some onze ao argumento inicial."
          },
          {
            "texto": "m91(111)",
            "correta": true,
            "feedback": "Correto! A regra recursiva soma onze a cem. A chamada interna recebe cento e onze e retorna cento e um, que será o argumento da chamada externa."
          },
          {
            "texto": "m91(90)",
            "correta": false,
            "feedback": "Tente novamente. Some onze ao argumento inicial."
          }
        ],
        "dica": "Some onze ao argumento inicial.",
        "explicacao": "A regra recursiva soma onze a cem. A chamada interna recebe cento e onze e retorna cento e um, que será o argumento da chamada externa."
      },
      "clips": [
        {
          "speech": "Ao calcular m91(100), qual chamada interna é avaliada primeiro? Escolha uma alternativa antes de continuar.",
          "durationSeconds": 9,
          "avatarLive": true,
          "audio": "audio/s14-c1.mp3",
          "words": "audio/s14-c1.words.json",
          "card": {
            "titulo": "Desafio: chamada aninhada",
            "itens": [
              "Leia o desafio",
              "Escolha uma opção"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Leia o desafio",
              "nota": "Ao calcular m91(100), qual chamada interna é avaliada primeiro?",
              "item": 0
            },
            {
              "t": 4.1,
              "pose": "think",
              "text": "Escolha uma opção",
              "nota": "Escolha uma alternativa antes de continuar.",
              "item": 1
            }
          ],
          "pausa": true
        },
        {
          "speech": "A regra recursiva soma onze a cem. A chamada interna recebe cento e onze e retorna cento e um, que será o argumento da chamada externa.",
          "durationSeconds": 10,
          "avatarLive": true,
          "audio": "audio/s14-c2.mp3",
          "words": "audio/s14-c2.words.json",
          "card": {
            "titulo": "Gabarito comentado",
            "itens": [
              "Resposta correta",
              "Raciocínio"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Resposta correta",
              "nota": "A regra recursiva soma onze a cem",
              "item": 0
            },
            {
              "t": 5.1,
              "pose": "think",
              "text": "Raciocínio",
              "nota": "A chamada interna recebe cento e onze e retorna cento e um, que será o argumento da chamada externa.",
              "item": 1
            }
          ]
        }
      ],
      "durationSeconds": 19,
      "motivoClipeExtra": "Pausa para resposta e comentário do professor."
    },
    {
      "id": "s15",
      "fase": "conceito",
      "title": "O que é recursão de cauda?",
      "layout": "conceito",
      "body": "Módulo 4 · Recursão de cauda",
      "visual": {
        "pontos": [
          "Chamada recursiva em posição de cauda",
          "Nenhuma operação pendente no retorno",
          "Acumulador transporta o resultado"
        ],
        "destaque": "Acumulador transporta o resultado"
      },
      "clips": [
        {
          "speech": "Na recursão de cauda, a função devolve diretamente o resultado da chamada recursiva. Diferentemente do fatorial anterior, não há uma multiplicação esperando o retorno. Podemos usar um acumulador para carregar o resultado parcial de uma chamada para a próxima.",
          "durationSeconds": 17,
          "avatarLive": true,
          "audio": "audio/s15-c1.mp3",
          "words": "audio/s15-c1.words.json",
          "card": {
            "titulo": "O que é recursão de cauda?",
            "itens": [
              "Chamada recursiva em posição de cauda",
              "Nenhuma operação pendente no retorno",
              "Acumulador transporta o resultado"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Chamada recursiva em posição de cauda",
              "nota": "Na recursão de cauda, a função devolve diretamente o resultado da chamada recursiva",
              "item": 0
            },
            {
              "t": 5.9,
              "pose": "think",
              "text": "Nenhuma operação pendente no retorno",
              "nota": "Diferentemente do fatorial anterior, não há uma multiplicação esperando o retorno",
              "item": 1
            },
            {
              "t": 11.6,
              "pose": "wave",
              "text": "Acumulador transporta o resultado",
              "nota": "Podemos usar um acumulador para carregar o resultado parcial de uma chamada para a próxima",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s16",
      "fase": "exemplo",
      "title": "Soma com acumulador",
      "layout": "codigo",
      "body": "Módulo 4 · Recursão de cauda",
      "visual": {
        "linguagem": "c",
        "trecho": "int soma_cauda(int n, int acumulador) {\n  if (n == 0) return acumulador;\n  return soma_cauda(n - 1, acumulador + n);\n}"
      },
      "clips": [
        {
          "speech": "Para um número não negativo, a soma de cauda termina quando o argumento chega a zero. Antes de chamar novamente a função, somamos o número atual ao acumulador. A chamada devolve diretamente o resultado. Não precisamos realizar outra soma na volta.",
          "durationSeconds": 17,
          "avatarLive": true,
          "audio": "audio/s16-c1.mp3",
          "words": "audio/s16-c1.words.json",
          "card": {
            "titulo": "Soma com acumulador",
            "itens": [
              "Base: n igual a zero",
              "Atualizar acumulador",
              "Retorno direto"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Base: n igual a zero",
              "nota": "Para um número não negativo, a soma de cauda termina quando o argumento chega a zero",
              "item": 0,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 5.9,
              "pose": "think",
              "text": "Atualizar acumulador",
              "nota": "Antes de chamar novamente a função, somamos o número atual ao acumulador",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 11,
              "pose": "wave",
              "text": "Retorno direto",
              "nota": "A chamada devolve diretamente o resultado",
              "item": 2,
              "linhas": [
                3,
                3
              ]
            }
          ]
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s17",
      "fase": "exemplo",
      "title": "Acompanhando o acumulador",
      "layout": "exemplo-resolvido",
      "body": "Módulo 4 · Recursão de cauda",
      "visual": {
        "problema": "Calcular soma_cauda(3, 0)",
        "passos": [
          {
            "titulo": "Início",
            "detalhe": "soma_cauda(3, 0)",
            "resultado": "3"
          },
          {
            "titulo": "Passo 2",
            "detalhe": "soma_cauda(2, 3)",
            "resultado": "5"
          },
          {
            "titulo": "Passo 3",
            "detalhe": "soma_cauda(1, 5)",
            "resultado": "6"
          },
          {
            "titulo": "Base",
            "detalhe": "soma_cauda(0, 6)",
            "resultado": "6"
          }
        ],
        "resultado": "Resultado: 6. C não garante otimização de cauda."
      },
      "clips": [
        {
          "speech": "Começamos com acumulador zero. Somamos três e depois dois, chegando a cinco. Somamos um e alcançamos o caso base com acumulador seis. Essa forma facilita a transformação em laço, mas a linguagem C não garante que o compilador elimine as chamadas.",
          "durationSeconds": 18,
          "avatarLive": true,
          "audio": "audio/s17-c1.mp3",
          "words": "audio/s17-c1.words.json",
          "card": {
            "titulo": "Acompanhando o acumulador",
            "itens": [
              "0 → 3 → 5",
              "Resultado: 6",
              "Otimização não garantida"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "0 → 3 → 5",
              "nota": "Começamos com acumulador zero",
              "item": 0
            },
            {
              "t": 5.3,
              "pose": "think",
              "text": "Resultado: 6",
              "nota": "Somamos um e alcançamos o caso base com acumulador seis",
              "item": 1
            },
            {
              "t": 9.2,
              "pose": "wave",
              "text": "Otimização não garantida",
              "nota": "Essa forma facilita a transformação em laço, mas a linguagem C não garante que o compilador elimine ",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 18
    },
    {
      "id": "s18",
      "fase": "pratica",
      "title": "Desafio: acumulador",
      "layout": "quiz",
      "body": "Módulo 4 · Recursão de cauda",
      "visual": {
        "pergunta": "Qual é a próxima chamada após soma_cauda(4, 2)?",
        "opcoes": [
          {
            "texto": "soma_cauda(3, 2)",
            "correta": false,
            "feedback": "Tente novamente. Reduza n e some seu valor ao acumulador."
          },
          {
            "texto": "soma_cauda(4, 6)",
            "correta": false,
            "feedback": "Tente novamente. Reduza n e some seu valor ao acumulador."
          },
          {
            "texto": "soma_cauda(3, 6)",
            "correta": true,
            "feedback": "Correto! O argumento quatro diminui para três e o acumulador recebe dois mais quatro, que vale seis. A próxima chamada recebe três e seis."
          }
        ],
        "dica": "Reduza n e some seu valor ao acumulador.",
        "explicacao": "O argumento quatro diminui para três e o acumulador recebe dois mais quatro, que vale seis. A próxima chamada recebe três e seis."
      },
      "clips": [
        {
          "speech": "Qual é a próxima chamada após soma_cauda(4, 2)? Escolha uma alternativa antes de continuar.",
          "durationSeconds": 8,
          "avatarLive": true,
          "audio": "audio/s18-c1.mp3",
          "words": "audio/s18-c1.words.json",
          "card": {
            "titulo": "Desafio: acumulador",
            "itens": [
              "Leia o desafio",
              "Escolha uma opção"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Leia o desafio",
              "nota": "Qual é a próxima chamada após soma_cauda(4, 2)?",
              "item": 0
            },
            {
              "t": 3.9,
              "pose": "think",
              "text": "Escolha uma opção",
              "nota": "Escolha uma alternativa antes de continuar.",
              "item": 1
            }
          ],
          "pausa": true
        },
        {
          "speech": "O argumento quatro diminui para três e o acumulador recebe dois mais quatro, que vale seis. A próxima chamada recebe três e seis.",
          "durationSeconds": 10,
          "avatarLive": true,
          "audio": "audio/s18-c2.mp3",
          "words": "audio/s18-c2.words.json",
          "card": {
            "titulo": "Gabarito comentado",
            "itens": [
              "Resposta correta",
              "Raciocínio"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Resposta correta",
              "nota": "O argumento quatro diminui para três e o acumulador recebe dois mais quatro, que vale seis",
              "item": 0
            },
            {
              "t": 4.9,
              "pose": "think",
              "text": "Raciocínio",
              "nota": "A próxima chamada recebe três e seis.",
              "item": 1
            }
          ]
        }
      ],
      "durationSeconds": 18,
      "motivoClipeExtra": "Pausa para resposta e comentário do professor."
    },
    {
      "id": "s19",
      "fase": "exemplo",
      "title": "Fibonacci recursivo",
      "layout": "codigo",
      "body": "Módulo 5 · Recursão excessiva",
      "visual": {
        "linguagem": "c",
        "trecho": "int fib(int n) {\n  if (n <= 1) return n;\n  return fib(n - 1) + fib(n - 2);\n}"
      },
      "clips": [
        {
          "speech": "Para números não negativos, Fibonacci retorna o próprio argumento quando ele vale zero ou um. Nos outros casos, somamos os resultados de duas chamadas recursivas. Essa implementação é simples, mas diferentes ramos podem repetir exatamente os mesmos cálculos.",
          "durationSeconds": 18,
          "avatarLive": true,
          "audio": "audio/s19-c1.mp3",
          "words": "audio/s19-c1.words.json",
          "card": {
            "titulo": "Fibonacci recursivo",
            "itens": [
              "Casos base",
              "Dois ramos",
              "Trabalho repetido"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Casos base",
              "nota": "Para números não negativos, Fibonacci retorna o próprio argumento quando ele vale zero ou um",
              "item": 0,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 6.5,
              "pose": "think",
              "text": "Dois ramos",
              "nota": "Nos outros casos, somamos os resultados de duas chamadas recursivas",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 11.2,
              "pose": "wave",
              "text": "Trabalho repetido",
              "nota": "Essa implementação é simples, mas diferentes ramos podem repetir exatamente os mesmos cálculos",
              "item": 2,
              "linhas": [
                3,
                3
              ]
            }
          ]
        }
      ],
      "durationSeconds": 18
    },
    {
      "id": "s20",
      "fase": "exemplo",
      "title": "Subproblemas repetidos",
      "layout": "exemplo-resolvido",
      "body": "Módulo 5 · Recursão excessiva",
      "visual": {
        "problema": "Observar fib(5)",
        "passos": [
          {
            "titulo": "Raiz",
            "detalhe": "fib(5)",
            "resultado": "fib(4) + fib(3)"
          },
          {
            "titulo": "Ramo esquerdo",
            "detalhe": "fib(4)",
            "resultado": "fib(3) + fib(2)"
          },
          {
            "titulo": "Ramo direito",
            "detalhe": "fib(3)",
            "resultado": "fib(2) + fib(1)"
          }
        ],
        "resultado": "fib(3) aparece em dois ramos; fib(5) = 5."
      },
      "clips": [
        {
          "speech": "A chamada de cinco abre os ramos quatro e três. O ramo quatro também precisa calcular três. Assim, o mesmo subproblema aparece mais de uma vez na árvore. O algoritmo não reaproveita a resposta anterior. Com entradas maiores, o número de chamadas cresce rapidamente, mesmo que existam poucos argumentos distintos.",
          "durationSeconds": 23,
          "avatarLive": true,
          "audio": "audio/s20-c1.mp3",
          "words": "audio/s20-c1.words.json",
          "card": {
            "titulo": "Subproblemas repetidos",
            "itens": [
              "Dois ramos",
              "fib(3) repetido",
              "Crescimento exponencial"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Dois ramos",
              "nota": "A chamada de cinco abre os ramos quatro e três",
              "item": 0
            },
            {
              "t": 6.3,
              "pose": "think",
              "text": "fib(3) repetido",
              "nota": "Assim, o mesmo subproblema aparece mais de uma vez na árvore",
              "item": 1
            },
            {
              "t": 14,
              "pose": "wave",
              "text": "Crescimento exponencial",
              "nota": "Com entradas maiores, o número de chamadas cresce rapidamente, mesmo que existam poucos argumentos d",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 23
    },
    {
      "id": "s21",
      "fase": "conceito",
      "title": "Memoização evita repetir cálculos",
      "layout": "conceito",
      "body": "Módulo 5 · Recursão excessiva",
      "visual": {
        "pontos": [
          "Guardar resultados já calculados",
          "Consultar antes de recalcular",
          "Cada argumento é resolvido uma vez"
        ],
        "destaque": "Cada argumento é resolvido uma vez"
      },
      "clips": [
        {
          "speech": "A memoização guarda o resultado de um subproblema depois que ele é calculado. Quando o mesmo argumento aparece novamente, podemos consultar a resposta guardada em vez de abrir novos ramos. Para Fibonacci, isso reduz o tempo para ordem de ene, usando espaço adicional também de ordem de ene.",
          "durationSeconds": 19,
          "avatarLive": true,
          "audio": "audio/s21-c1.mp3",
          "words": "audio/s21-c1.words.json",
          "card": {
            "titulo": "Memoização evita repetir cálculos",
            "itens": [
              "Guardar resultados já calculados",
              "Consultar antes de recalcular",
              "Cada argumento é resolvido uma vez"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Guardar resultados já calculados",
              "nota": "A memoização guarda o resultado de um subproblema depois que ele é calculado",
              "item": 0
            },
            {
              "t": 5.4,
              "pose": "think",
              "text": "Consultar antes de recalcular",
              "nota": "Quando o mesmo argumento aparece novamente, podemos consultar a resposta guardada em vez de abrir no",
              "item": 1
            },
            {
              "t": 13,
              "pose": "wave",
              "text": "Cada argumento é resolvido uma vez",
              "nota": "Para Fibonacci, isso reduz o tempo para ordem de ene, usando espaço adicional também de ordem de ene",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 19
    },
    {
      "id": "s22",
      "fase": "conceito",
      "title": "Comparando soluções para Fibonacci",
      "layout": "comparativo",
      "body": "Módulo 5 · Recursão excessiva",
      "visual": {
        "colunas": [
          "Método",
          "Tempo",
          "Espaço"
        ],
        "linhas": [
          [
            "Recursão simples",
            "O(2^n) (limite)",
            "O(n)"
          ],
          [
            "Memoização",
            "O(n)",
            "O(n)"
          ],
          [
            "Iteração",
            "O(n)",
            "O(1)"
          ]
        ]
      },
      "clips": [
        {
          "speech": "A recursão simples tem tempo exponencial, limitado por dois elevado a ene, e pilha de profundidade linear. Com memoização, calculamos cada argumento uma vez e armazenamos as respostas. Uma versão iterativa que guarda apenas os dois últimos valores também tem tempo linear e espaço auxiliar constante.",
          "durationSeconds": 20,
          "avatarLive": true,
          "audio": "audio/s22-c1.mp3",
          "words": "audio/s22-c1.words.json",
          "card": {
            "titulo": "Comparando soluções para Fibonacci",
            "itens": [
              "Recursão simples",
              "Memoização",
              "Iteração"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Recursão simples",
              "nota": "A recursão simples tem tempo exponencial, limitado por dois elevado a ene, e pilha de profundidade l",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 7.4,
              "pose": "think",
              "text": "Memoização",
              "nota": "Com memoização, calculamos cada argumento uma vez e armazenamos as respostas",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 12.8,
              "pose": "wave",
              "text": "Iteração",
              "nota": "Uma versão iterativa que guarda apenas os dois últimos valores também tem tempo linear e espaço auxi",
              "item": 2,
              "linhas": [
                3,
                3
              ]
            }
          ]
        }
      ],
      "durationSeconds": 20
    },
    {
      "id": "s23",
      "fase": "pratica",
      "title": "Desafio: memoização",
      "layout": "quiz",
      "body": "Módulo 5 · Recursão excessiva",
      "visual": {
        "pergunta": "Se fib(3) já está armazenado, o que a versão memoizada deve fazer ao receber esse argumento?",
        "opcoes": [
          {
            "texto": "Apagar o resultado",
            "correta": false,
            "feedback": "Tente novamente. Pense na finalidade da memória de resultados."
          },
          {
            "texto": "Abrir os dois ramos novamente",
            "correta": false,
            "feedback": "Tente novamente. Pense na finalidade da memória de resultados."
          },
          {
            "texto": "Reutilizar o valor armazenado",
            "correta": true,
            "feedback": "Correto! A memoização consulta o valor armazenado e evita recalcular o mesmo subproblema. Assim, reduz o trabalho repetido."
          }
        ],
        "dica": "Pense na finalidade da memória de resultados.",
        "explicacao": "A memoização consulta o valor armazenado e evita recalcular o mesmo subproblema. Assim, reduz o trabalho repetido."
      },
      "clips": [
        {
          "speech": "Se fib(3) já está armazenado, o que a versão memoizada deve fazer ao receber esse argumento? Escolha uma alternativa antes de continuar.",
          "durationSeconds": 10,
          "avatarLive": true,
          "audio": "audio/s23-c1.mp3",
          "words": "audio/s23-c1.words.json",
          "card": {
            "titulo": "Desafio: memoização",
            "itens": [
              "Leia o desafio",
              "Escolha uma opção"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Leia o desafio",
              "nota": "Se fib(3) já está armazenado, o que a versão memoizada deve fazer ao receber esse argumento?",
              "item": 0
            },
            {
              "t": 5.2,
              "pose": "think",
              "text": "Escolha uma opção",
              "nota": "Escolha uma alternativa antes de continuar.",
              "item": 1
            }
          ],
          "pausa": true
        },
        {
          "speech": "A memoização consulta o valor armazenado e evita recalcular o mesmo subproblema. Assim, reduz o trabalho repetido.",
          "durationSeconds": 9,
          "avatarLive": true,
          "audio": "audio/s23-c2.mp3",
          "words": "audio/s23-c2.words.json",
          "card": {
            "titulo": "Gabarito comentado",
            "itens": [
              "Resposta correta",
              "Raciocínio"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Resposta correta",
              "nota": "A memoização consulta o valor armazenado e evita recalcular o mesmo subproblema",
              "item": 0
            },
            {
              "t": 4.3,
              "pose": "think",
              "text": "Raciocínio",
              "nota": "Assim, reduz o trabalho repetido.",
              "item": 1
            }
          ]
        }
      ],
      "durationSeconds": 19,
      "motivoClipeExtra": "Pausa para resposta e comentário do professor."
    },
    {
      "id": "s24",
      "fase": "conceito",
      "title": "Explorar, testar e retroceder",
      "layout": "conceito",
      "body": "Módulo 6 · Backtracking",
      "visual": {
        "pontos": [
          "Escolher uma possibilidade válida",
          "Avançar recursivamente",
          "Desfazer a escolha se falhar"
        ],
        "destaque": "Desfazer a escolha se falhar"
      },
      "clips": [
        {
          "speech": "Backtracking é uma estratégia de busca que explora possibilidades para encontrar uma solução. Escolhemos uma opção, verificamos as restrições e avançamos recursivamente quando ela é válida. Se a tentativa falhar, restauramos o estado e exploramos outra alternativa. Esse é o retrocesso.",
          "durationSeconds": 20,
          "avatarLive": true,
          "audio": "audio/s24-c1.mp3",
          "words": "audio/s24-c1.words.json",
          "card": {
            "titulo": "Explorar, testar e retroceder",
            "itens": [
              "Escolher uma possibilidade válida",
              "Avançar recursivamente",
              "Desfazer a escolha se falhar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Escolher uma possibilidade válida",
              "nota": "Backtracking é uma estratégia de busca que explora possibilidades para encontrar uma solução",
              "item": 0
            },
            {
              "t": 6.5,
              "pose": "think",
              "text": "Avançar recursivamente",
              "nota": "Escolhemos uma opção, verificamos as restrições e avançamos recursivamente quando ela é válida",
              "item": 1
            },
            {
              "t": 13.1,
              "pose": "wave",
              "text": "Desfazer a escolha se falhar",
              "nota": "Se a tentativa falhar, restauramos o estado e exploramos outra alternativa",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 20
    },
    {
      "id": "s25",
      "fase": "exemplo",
      "title": "Busca em uma grade",
      "layout": "codigo",
      "body": "Módulo 6 · Backtracking",
      "visual": {
        "linguagem": "c",
        "trecho": "int buscar(int l, int c) {\n  if (fora_da_grade(l,c) || parede(l,c)) return 0;\n  if (eh_destino(l,c)) return 1;\n  if (visitado[l][c]) return 0;\n  visitado[l][c] = 1;\n  if (buscar(l-1,c) || buscar(l+1,c) ||\n      buscar(l,c-1) || buscar(l,c+1)) return 1;\n  visitado[l][c] = 0;\n  return 0;\n}"
      },
      "clips": [
        {
          "speech": "Este trecho usa funções auxiliares e uma matriz de posições visitadas, definidas fora dele. Primeiro, rejeitamos posições inválidas e verificamos o destino. Marcamos a posição atual e tentamos as quatro direções, sem revisitar posições do caminho. Se todas falharem, desmarcamos a posição e retornamos zero. Se uma funcionar, propagamos o sucesso.",
          "durationSeconds": 26,
          "avatarLive": true,
          "audio": "audio/s25-c1.mp3",
          "words": "audio/s25-c1.words.json",
          "card": {
            "titulo": "Busca em uma grade",
            "itens": [
              "Validar posição",
              "Explorar direções",
              "Desfazer escolha"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Validar posição",
              "nota": "Este trecho usa funções auxiliares e uma matriz de posições visitadas, definidas fora dele",
              "item": 0,
              "linhas": [
                1,
                4
              ]
            },
            {
              "t": 10.8,
              "pose": "think",
              "text": "Explorar direções",
              "nota": "Marcamos a posição atual e tentamos as quatro direções, sem revisitar posições do caminho",
              "item": 1,
              "linhas": [
                5,
                7
              ]
            },
            {
              "t": 17.1,
              "pose": "wave",
              "text": "Desfazer escolha",
              "nota": "Se todas falharem, desmarcamos a posição e retornamos zero",
              "item": 2,
              "linhas": [
                8,
                9
              ]
            }
          ]
        }
      ],
      "durationSeconds": 26
    },
    {
      "id": "s26",
      "fase": "exemplo",
      "title": "Poda e retrocesso na prática",
      "layout": "exemplo-resolvido",
      "body": "Módulo 6 · Backtracking",
      "visual": {
        "problema": "Explorar uma grade com obstáculos",
        "passos": [
          {
            "titulo": "Escolha",
            "detalhe": "Avançar para uma posição livre",
            "resultado": "Marcar visitado"
          },
          {
            "titulo": "Poda",
            "detalhe": "Próximo movimento encontra parede",
            "resultado": "Rejeitar ramo"
          },
          {
            "titulo": "Retrocesso",
            "detalhe": "Todas as saídas da posição falham",
            "resultado": "Desmarcar posição"
          },
          {
            "titulo": "Alternativa",
            "detalhe": "Tentar outro caminho",
            "resultado": "Encontrar destino"
          }
        ],
        "resultado": "Poda rejeita caminhos inválidos; retrocesso restaura o estado."
      },
      "clips": [
        {
          "speech": "Imagine que a busca avança para uma posição livre, mas encontra uma parede na próxima tentativa. A parede é uma restrição, então rejeitamos esse movimento. Se nenhuma saída funcionar, voltamos e desmarcamos a posição. A partir da posição anterior, podemos explorar outra direção. Poda e retrocesso ajudam a organizar essa busca.",
          "durationSeconds": 24,
          "avatarLive": true,
          "audio": "audio/s26-c1.mp3",
          "words": "audio/s26-c1.words.json",
          "card": {
            "titulo": "Poda e retrocesso na prática",
            "itens": [
              "Poda",
              "Restaurar estado",
              "Nova tentativa"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Poda",
              "nota": "Imagine que a busca avança para uma posição livre, mas encontra uma parede na próxima tentativa",
              "item": 0
            },
            {
              "t": 6.7,
              "pose": "think",
              "text": "Restaurar estado",
              "nota": "A parede é uma restrição, então rejeitamos esse movimento",
              "item": 1
            },
            {
              "t": 15,
              "pose": "wave",
              "text": "Nova tentativa",
              "nota": "A partir da posição anterior, podemos explorar outra direção",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 24
    },
    {
      "id": "s27",
      "fase": "conceito",
      "title": "Quando a busca termina",
      "layout": "conceito",
      "body": "Módulo 6 · Backtracking",
      "visual": {
        "pontos": [
          "Destino encontrado: retornar sucesso",
          "Ramo sem saída: retornar falha",
          "Todas as alternativas falharam: encerrar"
        ],
        "destaque": "Sucesso ou falha encerram a busca"
      },
      "clips": [
        {
          "speech": "Ao encontrar o destino, a busca retorna sucesso e esse resultado se propaga pelas chamadas anteriores. Se um ramo não oferece saída, ele retorna falha. Quando todas as alternativas falham, a busca termina sem encontrar uma solução.",
          "durationSeconds": 16,
          "avatarLive": true,
          "audio": "audio/s27-c1.mp3",
          "words": "audio/s27-c1.words.json",
          "card": {
            "titulo": "Quando a busca termina",
            "itens": [
              "Destino encontrado: retornar sucesso",
              "Ramo sem saída: retornar falha",
              "Todas as alternativas falharam: encerrar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Destino encontrado: retornar sucesso",
              "nota": "Ao encontrar o destino, a busca retorna sucesso e esse resultado se propaga pelas chamadas anteriores",
              "item": 0
            },
            {
              "t": 6,
              "pose": "think",
              "text": "Ramo sem saída: retornar falha",
              "nota": "Se um ramo não oferece saída, ele retorna falha",
              "item": 1
            },
            {
              "t": 11,
              "pose": "wave",
              "text": "Todas as alternativas falharam: encerrar",
              "nota": "Quando todas as alternativas falham, a busca termina sem encontrar uma solução.",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s28",
      "fase": "pratica",
      "title": "Desafio final de recursividade",
      "layout": "quiz",
      "body": "Módulo 6 · Backtracking",
      "visual": {
        "pergunta": "Quando todas as alternativas de uma posição falham no backtracking, o que devemos fazer?",
        "opcoes": [
          {
            "texto": "Manter a posição marcada para sempre.",
            "correta": false,
            "feedback": "Neste exemplo, a marca representa o caminho atual."
          },
          {
            "texto": "Desmarcar a posição e retornar a falha.",
            "correta": true,
            "feedback": "Correto! Isso restaura o estado para outras tentativas."
          },
          {
            "texto": "Ignorar a parede e continuar.",
            "correta": false,
            "feedback": "As restrições devem ser respeitadas."
          }
        ],
        "dica": "Pense em como restaurar o estado anterior.",
        "explicacao": "O retrocesso desfaz a escolha quando o ramo falha."
      },
      "clips": [
        {
          "speech": "Agora é sua vez. Leia a questão e pense no papel da marcação de visitado. Escolha uma alternativa. Vou pausar para você responder.",
          "durationSeconds": 11,
          "avatarLive": true,
          "audio": "audio/s28-c1.mp3",
          "words": "audio/s28-c1.words.json",
          "card": {
            "titulo": "Desafio final de recursividade",
            "itens": [
              "Leia o desafio",
              "Escolha uma opção"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Leia o desafio",
              "nota": "Agora é sua vez",
              "item": 0
            },
            {
              "t": 5.1,
              "pose": "think",
              "text": "Escolha uma opção",
              "nota": "Escolha uma alternativa",
              "item": 1
            }
          ],
          "pausa": true
        },
        {
          "speech": "A resposta correta é desmarcar a posição e retornar a falha. Assim restauramos o estado para outras tentativas. Lembre-se: toda recursão precisa de uma condição de parada alcançável, e cada forma organiza as chamadas de maneira diferente. Até a próxima aula!",
          "durationSeconds": 19,
          "avatarLive": true,
          "audio": "audio/s28-c2.mp3",
          "words": "audio/s28-c2.words.json",
          "card": {
            "titulo": "Gabarito comentado",
            "itens": [
              "Restaurar estado",
              "Caso base alcançável",
              "Revisão concluída"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Desmarcar e retornar",
              "nota": "Restaurar o estado",
              "item": 0
            },
            {
              "t": 7,
              "pose": "think",
              "text": "Caso base alcançável",
              "nota": "Garantir progresso",
              "item": 1
            },
            {
              "t": 14,
              "pose": "wave",
              "text": "Até a próxima aula",
              "nota": "Revisão concluída",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 30,
      "motivoClipeExtra": "Pausa para resposta e comentário do professor."
    }
  ]
}
```
