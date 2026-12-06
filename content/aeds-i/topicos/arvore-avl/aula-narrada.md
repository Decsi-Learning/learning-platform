```aula-narrada
{
  "tema": "Árvores AVL",
  "config": {
    "personagem": "Rafa IA",
    "arquitetura": "avatarLive",
    "maxClipSeconds": 15,
    "maxSlides": 11,
    "maxClipes": 12,
    "charsPorSegundo": 14.5,
    "glossarioPronuncia": {
      "AEDS I": "AEDS um",
      "ABB": "a bê bê",
      "AVL": "a vê éle",
      "FB": "fator de balanceamento",
      "O(log n)": "ordem logarítmica",
      "O(n)": "ordem linear"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "previo",
      "title": "Como uma árvore se mantém balanceada?",
      "layout": "abertura",
      "body": "Árvores AVL · fator de balanceamento e rotações",
      "visual": {
        "topicos": [
          "Calcular a altura e o fator de balanceamento",
          "Reconhecer rotações simples e duplas",
          "Entender operações e seus custos"
        ]
      },
      "clips": [
        {
          "speech": "Uma AVL é uma árvore de busca que ajusta sua forma para controlar a altura. Vamos entender o fator de balanceamento, as quatro rotações e o efeito nas operações.",
          "durationSeconds": 11,
          "direction": "warm smile, welcoming",
          "avatarLive": true,
          "card": {
            "titulo": "Roteiro da aula",
            "itens": [
              "Altura e balanceamento",
              "Quatro casos de rotação",
              "Busca, inserção e remoção"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Uma busca que cuida da própria altura",
              "nota": "A AVL reorganiza a árvore quando necessário",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Aprenda os quatro casos",
              "nota": "Rotações simples e duplas",
              "item": 1
            },
            {
              "t": 8,
              "pose": "think",
              "text": "Veja o efeito nas operações",
              "nota": "Altura controlada limita o caminho",
              "item": 2
            }
          ],
          "audio": "audio/s01-c1.mp3",
          "words": "audio/s01-c1.words.json"
        }
      ],
      "durationSeconds": 11
    },
    {
      "id": "s02",
      "fase": "conceito",
      "title": "AVL é uma árvore de busca com balanceamento",
      "layout": "definicao",
      "body": "Ela mantém a ordenação de uma ABB e também controla a altura",
      "visual": {
        "termo": "Árvore AVL",
        "definicao": "Árvore binária de busca que mantém, em cada nó, as alturas das subárvores esquerda e direita com diferença máxima de uma unidade.",
        "exemplo": "Após uma inserção que desequilibra um caminho, uma rotação pode reorganizar os nós.",
        "contraexemplo": "Uma ABB comum pode ficar inclinada quando recebe chaves ordenadas; uma AVL corrige o desbalanceamento."
      },
      "clips": [
        {
          "speech": "A AVL continua obedecendo às regras de uma árvore binária de busca. A diferença é que, em todos os nós, as alturas das subárvores podem diferir no máximo por uma unidade.",
          "durationSeconds": 12,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "A propriedade AVL",
            "itens": [
              "Preserva a ordenação de busca",
              "Controla alturas em cada nó",
              "Usa rotações para se ajustar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A ordenação de busca continua",
              "nota": "Menores à esquerda, maiores à direita",
              "item": 0
            },
            {
              "t": 4,
              "pose": "think",
              "text": "Compare as duas subárvores",
              "nota": "Verifique todos os nós",
              "item": 1
            },
            {
              "t": 8,
              "pose": "point",
              "text": "Rotações corrigem a forma",
              "nota": "A ordem das chaves é preservada",
              "item": 2
            }
          ],
          "audio": "audio/s02-c1.mp3",
          "words": "audio/s02-c1.words.json"
        }
      ],
      "durationSeconds": 12
    },
    {
      "id": "s03",
      "fase": "conceito",
      "title": "O fator compara as alturas esquerda e direita",
      "layout": "comparativo",
      "body": "Convenção desta aula: FB = altura da esquerda menos altura da direita",
      "visual": {
        "colunas": [
          "Fator",
          "Interpretação"
        ],
        "linhas": [
          [
            "+1",
            "A subárvore esquerda é um nível mais alta"
          ],
          [
            "0",
            "As duas subárvores têm a mesma altura"
          ],
          [
            "-1",
            "A subárvore direita é um nível mais alta"
          ],
          [
            "+2 ou -2",
            "O nó está desbalanceado após uma operação"
          ]
        ]
      },
      "clips": [
        {
          "speech": "O fator de balanceamento é a altura da esquerda menos a altura da direita. Em uma AVL válida, cada nó tem fator menos um, zero ou mais um.",
          "durationSeconds": 10,
          "direction": "clear explanatory tone",
          "avatarLive": true,
          "card": {
            "titulo": "FB = altura esquerda − altura direita",
            "itens": [
              "Mais um: esquerda mais alta",
              "Zero: alturas iguais",
              "Menos um: direita mais alta"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Subtraia direita de esquerda",
              "nota": "Essa é a convenção do fator",
              "item": 0
            },
            {
              "t": 3,
              "pose": "point",
              "text": "Zero significa alturas iguais",
              "nota": "O nó está equilibrado",
              "item": 1
            },
            {
              "t": 7,
              "pose": "think",
              "text": "Mais dois ou menos dois exige correção",
              "nota": "O nó ficou desbalanceado",
              "item": 2
            }
          ],
          "audio": "audio/s03-c1.mp3",
          "words": "audio/s03-c1.words.json"
        }
      ],
      "durationSeconds": 10
    },
    {
      "id": "s04",
      "fase": "exemplo",
      "title": "Calcule o fator antes de decidir",
      "layout": "exemplo-resolvido",
      "body": "Altura vazia: menos um · altura da folha: zero",
      "visual": {
        "problema": "O nó 30 tem 20 à esquerda, 40 à direita e 10 abaixo de 20. Qual é o fator de 30?",
        "passos": [
          {
            "titulo": "Calcule a altura esquerda",
            "detalhe": "A subárvore com raiz 20 tem altura 1."
          },
          {
            "titulo": "Calcule a altura direita",
            "detalhe": "O nó 40 é uma folha, então sua altura é 0."
          },
          {
            "titulo": "Subtraia as alturas",
            "detalhe": "FB de 30 = 1 − 0 = +1."
          }
        ],
        "resultado": "O fator +1 está dentro do intervalo permitido; não é necessária rotação."
      },
      "clips": [
        {
          "speech": "Neste exemplo, a subárvore esquerda do 30 tem altura um, e a direita, formada pela folha 40, tem altura zero. Então, o fator é um menos zero: mais um.",
          "durationSeconds": 12,
          "direction": "step-by-step explanation",
          "avatarLive": true,
          "card": {
            "titulo": "Exemplo · nó 30",
            "itens": [
              "Altura esquerda: 1",
              "Altura direita: 0",
              "FB: +1"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A esquerda tem altura um",
              "nota": "O nó 20 desce até a folha 10",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "A direita tem altura zero",
              "nota": "O nó 40 é uma folha",
              "item": 1
            },
            {
              "t": 8,
              "pose": "wave",
              "text": "Mais um ainda é permitido",
              "nota": "Não precisa rotacionar",
              "item": 2
            }
          ],
          "audio": "audio/s04-c1.mp3",
          "words": "audio/s04-c1.words.json"
        }
      ],
      "durationSeconds": 12
    },
    {
      "id": "s05",
      "fase": "conceito",
      "title": "EE e DD pedem uma rotação simples",
      "layout": "comparativo",
      "body": "Uma rotação simples preserva a ordem crescente do percurso em ordem",
      "visual": {
        "colunas": [
          "Caso e inserção",
          "Correção",
          "Nova raiz"
        ],
        "linhas": [
          [
            "Esquerda-esquerda: 30, 20, 10",
            "Rotação simples à direita em 30",
            "20, com 10 à esquerda e 30 à direita"
          ],
          [
            "Direita-direita: 10, 20, 30",
            "Rotação simples à esquerda em 10",
            "20, com 10 à esquerda e 30 à direita"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Se a inserção pesa à esquerda do filho esquerdo, como 30, 20, 10, faça uma rotação à direita. No caso espelhado, 10, 20, 30, rotacione à esquerda.",
          "durationSeconds": 13,
          "direction": "confident explanation, gestures left and right",
          "avatarLive": true,
          "card": {
            "titulo": "Casos de rotação simples",
            "itens": [
              "EE: rotação à direita",
              "DD: rotação à esquerda",
              "A chave do meio vira raiz"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "EE: 30, 20, 10",
              "nota": "O desvio acontece à esquerda",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Rotacione à direita",
              "nota": "20 passa a ser a raiz",
              "item": 1
            },
            {
              "t": 8,
              "pose": "think",
              "text": "DD é o caso espelhado",
              "nota": "Rotacione à esquerda",
              "item": 2
            }
          ],
          "audio": "audio/s05-c1.mp3",
          "words": "audio/s05-c1.words.json"
        }
      ],
      "durationSeconds": 13
    },
    {
      "id": "s06",
      "fase": "conceito",
      "title": "ED e DE precisam de duas rotações",
      "layout": "comparativo",
      "body": "Primeiro corrija o filho; depois corrija o nó desbalanceado",
      "visual": {
        "colunas": [
          "Caso e inserção",
          "Primeiro movimento",
          "Segundo movimento"
        ],
        "linhas": [
          [
            "Esquerda-direita: 30, 10, 20",
            "Esquerda em 10",
            "Direita em 30"
          ],
          [
            "Direita-esquerda: 10, 30, 20",
            "Direita em 30",
            "Esquerda em 10"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Quando o caminho faz uma curva, usamos rotação dupla. No caso esquerda-direita, 30, 10, 20, rotacione primeiro à esquerda em 10 e depois à direita em 30.",
          "durationSeconds": 12,
          "direction": "explaining a two-step process",
          "avatarLive": true,
          "card": {
            "titulo": "Caso esquerda-direita",
            "itens": [
              "Chaves: 30, 10, 20",
              "Esquerda em 10",
              "Direita em 30"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "O caminho faz uma curva",
              "nota": "A inserção ficou à direita do filho esquerdo",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Primeiro, esquerda em 10",
              "nota": "Alinhe o filho com o nó 30",
              "item": 1
            },
            {
              "t": 8,
              "pose": "point",
              "text": "Depois, direita em 30",
              "nota": "20 fica como nova raiz",
              "item": 2
            }
          ],
          "audio": "audio/s06-c1.mp3",
          "words": "audio/s06-c1.words.json"
        }
      ],
      "durationSeconds": 12
    },
    {
      "id": "s07",
      "fase": "exemplo",
      "title": "A inserção atualiza alturas no caminho de volta",
      "layout": "processo",
      "body": "Insira 30, 20 e 10, nessa ordem",
      "visual": {
        "etapas": [
          {
            "titulo": "Insira como em uma ABB",
            "detalhe": "30 vira raiz; 20 entra à esquerda; 10 entra à esquerda de 20."
          },
          {
            "titulo": "Volte em direção à raiz",
            "detalhe": "Atualize as alturas e calcule o fator dos ancestrais."
          },
          {
            "titulo": "Corrija o caso EE",
            "detalhe": "O nó 30 fica com fator +2: faça uma rotação à direita."
          }
        ]
      },
      "clips": [
        {
          "speech": "A inserção começa como em uma ABB e coloca a nova chave em uma folha. Depois, voltamos pelo caminho, atualizamos alturas e fatores, e rotacionamos se um nó sair do intervalo permitido.",
          "durationSeconds": 13,
          "direction": "step-by-step explanation",
          "avatarLive": true,
          "card": {
            "titulo": "Inserção AVL",
            "itens": [
              "Insira como em uma ABB",
              "Atualize alturas ao voltar",
              "Aplique a rotação necessária"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A nova chave entra como em uma ABB",
              "nota": "A posição inicial é uma folha",
              "item": 0
            },
            {
              "t": 5,
              "pose": "think",
              "text": "Suba atualizando os fatores",
              "nota": "Confira os ancestrais",
              "item": 1
            },
            {
              "t": 10,
              "pose": "point",
              "text": "Corrija quando necessário",
              "nota": "O caso EE usa rotação à direita",
              "item": 2
            }
          ],
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json"
        }
      ],
      "durationSeconds": 13
    },
    {
      "id": "s08",
      "fase": "exemplo",
      "title": "A remoção pode exigir correções em vários níveis",
      "layout": "processo",
      "body": "Remova 40 da árvore com raiz 30 e caminho à esquerda por 20 até 10",
      "visual": {
        "etapas": [
          {
            "titulo": "Remova como em uma ABB",
            "detalhe": "40 é uma folha: retire-o."
          },
          {
            "titulo": "Atualize o ancestral 30",
            "detalhe": "A diferença passa a ser +2: a subárvore esquerda ficou alta demais."
          },
          {
            "titulo": "Rebalanceie",
            "detalhe": "Faça uma rotação à direita em 30; 20 passa a ser a raiz."
          }
        ]
      },
      "clips": [
        {
          "speech": "A remoção segue os casos de uma ABB. Depois, atualize as alturas dos ancestrais. Neste exemplo, retirar a folha 40 desequilibra 30; uma rotação à direita corrige a árvore.",
          "durationSeconds": 14,
          "direction": "measured explanation, emphasizes the change after removal",
          "avatarLive": true,
          "card": {
            "titulo": "Remoção AVL",
            "itens": [
              "Remova como em uma ABB",
              "Atualize os ancestrais",
              "Rebalanceie quando necessário"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Retire 40, que é uma folha",
              "nota": "Primeiro, aplique a remoção de ABB",
              "item": 0
            },
            {
              "t": 4,
              "pose": "think",
              "text": "O nó 30 fica com fator +2",
              "nota": "A esquerda passa a ser alta demais",
              "item": 1
            },
            {
              "t": 8,
              "pose": "point",
              "text": "Rotacione 30 à direita",
              "nota": "A remoção pode corrigir vários ancestrais",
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
      "title": "Altura logarítmica limita o caminho",
      "layout": "comparativo",
      "body": "Busca não altera a árvore; rotações simples custam O(1) com alturas armazenadas",
      "visual": {
        "colunas": [
          "Operação",
          "ABB comum, pior caso",
          "AVL, pior caso"
        ],
        "linhas": [
          [
            "Buscar",
            "O(n)",
            "O(log n)"
          ],
          [
            "Inserir",
            "O(n)",
            "O(log n)"
          ],
          [
            "Remover",
            "O(n)",
            "O(log n)"
          ],
          [
            "Percorrer todos os nós",
            "O(n)",
            "O(n)"
          ]
        ]
      },
      "clips": [
        {
          "speech": "A busca em uma AVL segue as comparações de uma ABB e não faz rotações. Como a altura é logarítmica, busca, inserção e remoção têm custo logarítmico no pior caso.",
          "durationSeconds": 12,
          "direction": "clear explanatory tone",
          "avatarLive": true,
          "card": {
            "titulo": "Custo das operações",
            "itens": [
              "Busca: O(log n)",
              "Inserção e remoção: O(log n)",
              "Percorrer tudo: O(n)"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Busca segue a regra de ABB",
              "nota": "Ela não altera a árvore",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Altura AVL é logarítmica",
              "nota": "Limita o caminho percorrido",
              "item": 1
            },
            {
              "t": 8,
              "pose": "think",
              "text": "Visitar todos continua linear",
              "nota": "Cada nó precisa ser percorrido",
              "item": 2
            }
          ],
          "audio": "audio/s09-c1.mp3",
          "words": "audio/s09-c1.words.json"
        }
      ],
      "durationSeconds": 12
    },
    {
      "id": "s10",
      "fase": "pratica",
      "title": "Qual é a ordem da rotação esquerda-direita?",
      "layout": "quiz",
      "body": "Inserção: 30, 10 e 20",
      "visual": {
        "pergunta": "Quais rotações corrigem o caso esquerda-direita?",
        "opcoes": [
          {
            "texto": "Direita em 30 e depois esquerda em 10.",
            "correta": false,
            "feedback": "Essa ordem descreve o caso direita-esquerda, não esquerda-direita."
          },
          {
            "texto": "Esquerda em 10 e depois direita em 30.",
            "correta": true,
            "feedback": "Correto. Primeiro alinhe o filho; depois rotacione o nó desbalanceado."
          },
          {
            "texto": "Somente direita em 30.",
            "correta": false,
            "feedback": "O caminho faz uma curva; por isso, o caso esquerda-direita exige duas rotações."
          }
        ],
        "dica": "Primeiro transforme o filho esquerdo em um caminho alinhado.",
        "explicacao": "No caso esquerda-direita, faça uma rotação à esquerda no nó 10 e depois uma rotação à direita no nó 30."
      },
      "clips": [
        {
          "speech": "Desafio rápido: inserimos 30, depois 10 e depois 20. Para corrigir esse caso esquerda-direita, qual é a primeira rotação e qual vem em seguida? Escolha uma opção.",
          "durationSeconds": 13,
          "direction": "looks expectantly at the camera, encouraging smile",
          "pausa": true,
          "avatarLive": true,
          "focus": {
            "mostrar": "pergunta e opções"
          },
          "card": {
            "titulo": "Desafio · Caso ED",
            "itens": [
              "Observe o caminho",
              "Lembre que é uma rotação dupla",
              "Escolha a ordem"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A sequência é 30, 10, 20",
              "nota": "O caminho vira para a direita",
              "item": 0
            },
            {
              "t": 4,
              "pose": "think",
              "text": "São duas rotações",
              "nota": "Alinhe antes de corrigir a raiz",
              "item": 1
            },
            {
              "t": 8,
              "pose": "think",
              "text": "Escolha a ordem correta",
              "nota": "Pausa para responder",
              "item": 2
            }
          ],
          "audio": "audio/s10-c1.mp3",
          "words": "audio/s10-c1.words.json"
        },
        {
          "speech": "A ordem é esquerda em 10 e depois direita em 30. Assim, 20 passa a ser a raiz, com 10 à esquerda e 30 à direita.",
          "durationSeconds": 9,
          "direction": "satisfied smile, confident tone",
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "Gabarito comentado",
            "itens": [
              "Esquerda em 10",
              "Direita em 30",
              "20 vira raiz"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Primeiro, esquerda em 10",
              "nota": "Corrija o filho esquerdo",
              "item": 0
            },
            {
              "t": 3,
              "pose": "point",
              "text": "Depois, direita em 30",
              "nota": "Corrija o nó desbalanceado",
              "item": 1
            },
            {
              "t": 6,
              "pose": "point",
              "text": "20 fica como raiz",
              "nota": "A árvore volta a balancear",
              "item": 2
            }
          ],
          "audio": "audio/s10-c2.mp3",
          "words": "audio/s10-c2.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: o primeiro clipe pausa para a resposta; o segundo comenta a alternativa correta.",
      "durationSeconds": 22
    },
    {
      "id": "s11",
      "fase": "pratica",
      "title": "Quatro ideias para levar da AVL",
      "layout": "recap",
      "body": "A estrutura mantém a regra de busca e limita a altura",
      "visual": {
        "pontos": [
          "O fator é altura esquerda menos altura direita",
          "Cada nó válido tem fator -1, 0 ou +1",
          "Quatro casos indicam rotações simples ou duplas",
          "Altura O(log n) limita busca, inserção e remoção"
        ]
      },
      "clips": [
        {
          "speech": "Na AVL, calcule fatores em todos os nós e corrija os casos EE, DD, ED e DE com as rotações certas. Assim, a altura fica logarítmica e as operações mantêm custo previsível.",
          "durationSeconds": 14,
          "direction": "warm concluding tone, confident nod",
          "avatarLive": true,
          "card": {
            "titulo": "Síntese · Árvores AVL",
            "itens": [
              "Calcule o fator",
              "Identifique o caso",
              "Aplique a rotação"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Calcule as alturas e o fator",
              "nota": "Confira cada nó",
              "item": 0
            },
            {
              "t": 4,
              "pose": "think",
              "text": "Identifique EE, DD, ED ou DE",
              "nota": "A forma do caminho define o caso",
              "item": 1
            },
            {
              "t": 8,
              "pose": "wave",
              "text": "Rotações mantêm a altura sob controle",
              "nota": "Pronto para experimentar no simulador",
              "item": 2
            }
          ],
          "audio": "audio/s11-c1.mp3",
          "words": "audio/s11-c1.words.json"
        }
      ],
      "durationSeconds": 14
    }
  ]
}
```