```aula-narrada
{
  "tema": "Aplicações de pilhas",
  "config": {
    "personagem": "Rafa IA",
    "arquitetura": "avatarLive",
    "maxClipSeconds": 17,
    "maxSlides": 8,
    "maxClipes": 8,
    "charsPorSegundo": 14.5,
    "glossarioPronuncia": {
      "AEDS I": "AEDS um",
      "O(n)": "ordem de ene",
      "LIFO": "laifo",
      "NULL": "nul",
      "topo": "tôpo"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "Das implementações às aplicações",
      "layout": "gancho",
      "body": "Aplicações de pilhas · O princípio LIFO em ação",
      "visual": {
        "cenario": "Já implementamos pilhas por vetor e por nós. Ambas preservam LIFO; agora veremos como essa ordem resolve problemas reais.",
        "objetivos": [
          "Validar parênteses e delimitadores",
          "Modelar desfazer e refazer",
          "Entender a pilha de chamadas",
          "Avaliar expressões pós-fixas"
        ]
      },
      "clips": [
        {
          "speech": "Nas duas aulas anteriores, implementamos o mesmo TAD com vetor e com nós. Agora conectamos essa estrutura a problemas: fechar o último delimitador aberto, desfazer a ação mais recente e avaliar expressões.",
          "durationSeconds": 14,
          "avatarLive": true,
          "card": {
            "titulo": "LIFO resolve problemas",
            "itens": [
              "Vetor ou nós",
              "Último aberto fecha",
              "Ação mais recente primeiro"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Duas formas, mesmo comportamento",
              "nota": "Ambas seguem LIFO",
              "item": 0
            },
            {
              "t": 5.1,
              "pose": "point",
              "text": "Feche o último delimitador aberto",
              "nota": "Balanceamento de expressões",
              "item": 1
            },
            {
              "t": 10.2,
              "pose": "wave",
              "text": "Desfaça o que ocorreu por último",
              "nota": "E avalie expressões",
              "item": 2
            }
          ],
          "audio": "audio/s01-c1.mp3",
          "words": "audio/s01-c1.words.json"
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s02",
      "fase": "conceito",
      "title": "Fechamentos devem respeitar a ordem",
      "layout": "processo",
      "body": "Empilhe aberturas; compare cada fechamento ao topo",
      "visual": {
        "etapas": [
          {
            "titulo": "Encontrou abertura",
            "detalhe": "Empilhe (, [ ou {."
          },
          {
            "titulo": "Encontrou fechamento",
            "detalhe": "Se a pilha está vazia, a expressão é inválida."
          },
          {
            "titulo": "Compare os pares",
            "detalhe": "Desempilhe e confira o tipo do delimitador."
          },
          {
            "titulo": "Terminou a expressão",
            "detalhe": "A pilha precisa estar vazia."
          }
        ]
      },
      "clips": [
        {
          "speech": "Ao ler um parêntese, colchete ou chave de abertura, empilhe-o. Ao encontrar um fechamento, retire o topo e compare o tipo. No fim, qualquer abertura restante torna a expressão inválida.",
          "durationSeconds": 13,
          "avatarLive": true,
          "card": {
            "titulo": "Balanceamento",
            "itens": [
              "Empilhe aberturas",
              "Compare fechamentos",
              "Termine com pilha vazia"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Abertura entra na pilha",
              "nota": "Guarde o tipo do símbolo",
              "item": 0
            },
            {
              "t": 5.1,
              "pose": "point",
              "text": "Fechamento compara com o topo",
              "nota": "O último aberto deve fechar primeiro",
              "item": 1
            },
            {
              "t": 10.2,
              "pose": "think",
              "text": "No fim, não pode sobrar abertura",
              "nota": "A pilha precisa estar vazia",
              "item": 2
            }
          ],
          "audio": "audio/s02-c1.mp3",
          "words": "audio/s02-c1.words.json"
        }
      ],
      "durationSeconds": 13
    },
    {
      "id": "s03",
      "fase": "exemplo",
      "title": "O topo detecta fechamentos cruzados",
      "layout": "exemplo-resolvido",
      "body": "Compare {a*(b+c)} com (a+[b)]",
      "visual": {
        "problema": "Confira a sequência de símbolos em (a+[b)].",
        "passos": [
          {
            "titulo": "Empilhe (",
            "detalhe": "A pilha guarda o parêntese aberto."
          },
          {
            "titulo": "Empilhe [",
            "detalhe": "O colchete fica no topo."
          },
          {
            "titulo": "Leia )",
            "detalhe": "O topo é [, que não combina com )."
          }
        ],
        "resultado": "Fechamentos cruzados: expressão inválida."
      },
      "clips": [
        {
          "speech": "Em parêntese, a mais, colchete, b, fecha parêntese, o topo ainda é colchete. Esse fechamento não combina. Contar aberturas e fechamentos não basta; é preciso conferir a ordem.",
          "durationSeconds": 14,
          "avatarLive": true,
          "card": {
            "titulo": "A ordem importa",
            "itens": [
              "Empilhe (",
              "Depois empilhe [",
              ") não combina com ["
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A pilha guarda (",
              "nota": "Primeiro símbolo aberto",
              "item": 0
            },
            {
              "t": 5.1,
              "pose": "point",
              "text": "[ fica por cima",
              "nota": "Último delimitador aberto",
              "item": 1
            },
            {
              "t": 10.2,
              "pose": "think",
              "text": ") não fecha [",
              "nota": "A expressão está cruzada",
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
      "fase": "aplicacao",
      "title": "Desfazer reverte a ação mais recente",
      "layout": "conceito",
      "body": "Uma segunda pilha pode guardar ações desfeitas",
      "visual": {
        "pontos": [
          "Cada ação concluída entra na pilha de desfazer.",
          "Desfazer remove e reverte a ação do topo.",
          "Refazer pode usar uma pilha separada.",
          "A ordem LIFO acompanha a dependência entre alterações."
        ]
      },
      "clips": [
        {
          "speech": "Em um editor, cada ação pode ser empilhada. Ao desfazer, removemos e revertemos a ação mais recente. Uma segunda pilha pode guardar ações desfeitas para permitir refazer.",
          "durationSeconds": 13,
          "avatarLive": true,
          "card": {
            "titulo": "Desfazer e refazer",
            "itens": [
              "Ação entra",
              "Última ação é revertida",
              "Outra pilha permite refazer"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Registre cada ação",
              "nota": "Empilhe conforme acontece",
              "item": 0
            },
            {
              "t": 4.7,
              "pose": "point",
              "text": "Desfaça a mais recente",
              "nota": "Pop e reversão",
              "item": 1
            },
            {
              "t": 9.3,
              "pose": "think",
              "text": "Refazer usa outra pilha",
              "nota": "Guarde o que foi desfeito",
              "item": 2
            }
          ],
          "audio": "audio/s04-c1.mp3",
          "words": "audio/s04-c1.words.json"
        }
      ],
      "durationSeconds": 13
    },
    {
      "id": "s05",
      "fase": "aplicacao",
      "title": "Chamadas de função também empilham",
      "layout": "processo",
      "body": "O retorno encerra a chamada mais recente",
      "visual": {
        "etapas": [
          {
            "titulo": "Uma função chama outra",
            "detalhe": "Guarde variáveis locais e ponto de retorno."
          },
          {
            "titulo": "A nova chamada fica no topo",
            "detalhe": "A execução passa para a função chamada."
          },
          {
            "titulo": "A função termina",
            "detalhe": "Retire seu registro e retorne ao chamador."
          }
        ]
      },
      "clips": [
        {
          "speech": "Quando uma função chama outra, a execução guarda informações da chamada atual, incluindo variáveis locais e ponto de retorno. A chamada nova fica no topo. Ao terminar, ela sai e o programa retorna à anterior.",
          "durationSeconds": 15,
          "avatarLive": true,
          "card": {
            "titulo": "Pilha de chamadas",
            "itens": [
              "Guarde o contexto",
              "Chamada nova no topo",
              "Retorne ao terminar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Guarde contexto e retorno",
              "nota": "Registro da chamada",
              "item": 0
            },
            {
              "t": 5.3,
              "pose": "point",
              "text": "A chamada nova fica no topo",
              "nota": "Execução da função chamada",
              "item": 1
            },
            {
              "t": 10.7,
              "pose": "wave",
              "text": "Ao terminar, volte ao chamador",
              "nota": "Desempilhe o contexto",
              "item": 2
            }
          ],
          "audio": "audio/s05-c1.mp3",
          "words": "audio/s05-c1.words.json"
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s06",
      "fase": "exemplo",
      "title": "Pós-fixa usa os dois valores do topo",
      "layout": "processo",
      "body": "3 4 + 2 * equivale a (3 + 4) * 2",
      "visual": {
        "etapas": [
          {
            "titulo": "Leia 3 e 4",
            "detalhe": "Empilhe os operandos."
          },
          {
            "titulo": "Leia +",
            "detalhe": "Retire 4 e 3; empilhe 7."
          },
          {
            "titulo": "Leia 2 e *",
            "detalhe": "Retire 2 e 7; empilhe 14."
          },
          {
            "titulo": "Termine",
            "detalhe": "O único valor restante é 14."
          }
        ]
      },
      "clips": [
        {
          "speech": "Na expressão pós-fixa, empilhe três e quatro. Ao ler mais, retire quatro e depois três, some e empilhe sete. Depois empilhe dois; ao ler vezes, calcule sete vezes dois. O resultado é catorze.",
          "durationSeconds": 16,
          "avatarLive": true,
          "card": {
            "titulo": "Avaliar pós-fixa",
            "itens": [
              "Empilhe operandos",
              "Retire ao ler operador",
              "Empilhe o resultado"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Operandos entram na pilha",
              "nota": "Três e quatro",
              "item": 0
            },
            {
              "t": 5.7,
              "pose": "point",
              "text": "Mais retira dois valores",
              "nota": "Some quatro e três",
              "item": 1
            },
            {
              "t": 11.3,
              "pose": "think",
              "text": "O resultado final é 14",
              "nota": "Atenção à ordem em menos e divisão",
              "item": 2
            }
          ],
          "audio": "audio/s06-c1.mp3",
          "words": "audio/s06-c1.words.json"
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s07",
      "fase": "pratica",
      "title": "Escolha a ação para um fechamento",
      "layout": "quiz",
      "body": "Fechar exige verificar o último símbolo aberto",
      "visual": {
        "pergunta": "Ao ler um símbolo de fechamento em um verificador de delimitadores, o que fazer?",
        "opcoes": [
          {
            "texto": "Desempilhar e conferir se é a abertura correspondente.",
            "correta": true
          },
          {
            "texto": "Empilhar o símbolo de fechamento.",
            "correta": false
          },
          {
            "texto": "Ignorar o símbolo e continuar.",
            "correta": false
          }
        ],
        "dica": "O delimitador que abriu por último deve fechar primeiro.",
        "explicacao": "O topo guarda a abertura mais recente. O algoritmo desempilha e compara o par; se não combinar ou a pilha estiver vazia, a expressão é inválida."
      },
      "clips": [
        {
          "speech": "Quando chega um fechamento, não o empilhe. O topo guarda a última abertura que ainda espera um par. Qual operação permite verificar se os símbolos combinam?",
          "durationSeconds": 11,
          "avatarLive": true,
          "card": {
            "titulo": "Aplique LIFO",
            "itens": [
              "Topo é a última abertura",
              "Confira o par",
              "Escolha a operação"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Consulte o topo",
              "nota": "Última abertura sem par",
              "item": 0
            },
            {
              "t": 4,
              "pose": "think",
              "text": "O par precisa combinar",
              "nota": "Tipo e ordem importam",
              "item": 1
            },
            {
              "t": 8,
              "pose": "wave",
              "text": "Marque sua resposta",
              "nota": "Desempilhe e compare",
              "item": 2
            }
          ],
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json"
        }
      ],
      "durationSeconds": 11
    },
    {
      "id": "s08",
      "fase": "sintese",
      "title": "Uma regra, diferentes aplicações",
      "layout": "recap",
      "body": "Aplicações de pilhas · Síntese",
      "visual": {
        "pontos": [
          "Delimitadores: o último aberto precisa fechar primeiro.",
          "Desfazer: a última ação é revertida primeiro.",
          "Chamadas: a função mais recente termina primeiro.",
          "Pós-fixa: operadores consomem os valores do topo."
        ]
      },
      "clips": [
        {
          "speech": "A mesma regra LIFO verifica delimitadores, desfaz ações, organiza chamadas de função e avalia expressões pós-fixas. Agora vamos praticar os conceitos, operações, implementações e aplicações.",
          "durationSeconds": 14,
          "avatarLive": true,
          "card": {
            "titulo": "Próximo passo",
            "itens": [
              "LIFO em delimitadores",
              "LIFO em ações e chamadas",
              "Exercícios integrados"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Aberturas fecham em ordem",
              "nota": "Balanceamento",
              "item": 0
            },
            {
              "t": 4.7,
              "pose": "point",
              "text": "A última ação sai primeiro",
              "nota": "Desfazer e chamadas",
              "item": 1
            },
            {
              "t": 9.3,
              "pose": "wave",
              "text": "Vamos praticar tudo junto",
              "nota": "Exercícios de pilhas",
              "item": 2
            }
          ],
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json"
        }
      ],
      "durationSeconds": 14
    }
  ]
}
```
