```aula-narrada
{
  "tema": "Árvores Vermelho e Preto",
  "config": {
    "personagem": "Rafa IA",
    "arquitetura": "avatarLive",
    "maxClipSeconds": 15,
    "maxSlides": 11,
    "maxClipes": 12,
    "charsPorSegundo": 14.5,
    "glossarioPronuncia": {
      "ABB": "a bê bê",
      "NIL": "nil",
      "O(log n)": "ordem logarítmica",
      "O(n)": "ordem linear"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "previo",
      "title": "Como cores ajudam a equilibrar uma árvore?",
      "layout": "abertura",
      "body": "Árvores Vermelho e Preto · invariantes e correções",
      "visual": {
        "topicos": [
          "Conhecer as cinco invariantes",
          "Entender rotações e recoloração",
          "Relacionar altura e custo das operações"
        ]
      },
      "clips": [
        {
          "speech": "Uma árvore Vermelho e Preto é uma árvore de busca que usa cores para manter a altura controlada. Vamos entender suas regras e como inserções e remoções são corrigidas.",
          "durationSeconds": 11,
          "direction": "warm smile, welcoming",
          "avatarLive": true,
          "card": {
            "titulo": "Roteiro da aula",
            "itens": [
              "Regras de cor",
              "Rotações e recoloração",
              "Operações e complexidade"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Uma árvore de busca com cores",
              "nota": "As cores ajudam a limitar a altura",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Cinco regras mantêm a estrutura válida",
              "nota": "Invariantes vermelho e preto",
              "item": 1
            },
            {
              "t": 8,
              "pose": "think",
              "text": "Atualizações podem exigir correções",
              "nota": "Rotações e recoloração",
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
      "title": "Uma ABB que guarda uma cor em cada nó",
      "layout": "definicao",
      "body": "A ordenação de busca continua valendo",
      "visual": {
        "termo": "Árvore Vermelho e Preto",
        "definicao": "Árvore binária de busca auto-balanceável cujos nós são vermelhos ou pretos e obedecem a invariantes que controlam sua altura.",
        "exemplo": "Cada nó guarda chave, cor e ligações para filhos; a implementação também mantém uma ligação para o pai.",
        "contraexemplo": "As cores não substituem a ordenação de uma ABB: chaves menores e maiores ainda seguem para lados distintos."
      },
      "clips": [
        {
          "speech": "A estrutura continua sendo uma árvore binária de busca: a ordenação das chaves não muda. Cada nó também guarda uma cor, vermelha ou preta, usada pelas regras de balanceamento.",
          "durationSeconds": 12,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "ABB mais invariantes de cor",
            "itens": [
              "Chaves continuam ordenadas",
              "Cada nó é vermelho ou preto",
              "As regras controlam a altura"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A ordenação de ABB permanece",
              "nota": "Busca segue esquerda ou direita",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Cada nó tem uma cor",
              "nota": "Vermelho ou preto",
              "item": 1
            },
            {
              "t": 8,
              "pose": "think",
              "text": "As invariantes limitam a altura",
              "nota": "Correções mantêm a árvore válida",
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
      "title": "Cinco invariantes definem uma árvore válida",
      "layout": "processo",
      "body": "Verifique estas regras após cada atualização",
      "visual": {
        "etapas": [
          {
            "titulo": "Bicoloridade",
            "detalhe": "Todo nó é vermelho ou preto."
          },
          {
            "titulo": "Raiz e folhas nulas",
            "detalhe": "A raiz é preta; ponteiros nulos NIL são tratados como pretos."
          },
          {
            "titulo": "Sem vermelhos consecutivos",
            "detalhe": "Um nó vermelho tem filhos pretos."
          },
          {
            "titulo": "Altura negra igual",
            "detalhe": "Todo caminho de um nó até as folhas descendentes contém a mesma quantidade de nós pretos."
          }
        ]
      },
      "clips": [
        {
          "speech": "As cinco invariantes dizem que cada nó tem uma das duas cores, a raiz é preta, e as folhas nulas contam como pretas. Nós vermelhos não têm filhos vermelhos, e os caminhos mantêm a mesma altura negra.",
          "durationSeconds": 13,
          "direction": "measured explanatory tone",
          "avatarLive": true,
          "card": {
            "titulo": "As regras essenciais",
            "itens": [
              "Nós vermelhos ou pretos",
              "Raiz e NIL pretos",
              "Sem vermelho seguido de vermelho"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A raiz deve ser preta",
              "nota": "NIL também é contado como preto",
              "item": 0
            },
            {
              "t": 5,
              "pose": "point",
              "text": "Não pode haver vermelho consecutivo",
              "nota": "Filhos de um nó vermelho são pretos",
              "item": 1
            },
            {
              "t": 10,
              "pose": "think",
              "text": "Conte pretos em cada caminho",
              "nota": "A altura negra deve ser igual",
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
      "title": "A altura negra mantém os caminhos comparáveis",
      "layout": "definicao",
      "body": "A regra de cores impede que um ramo cresça sem limite",
      "visual": {
        "termo": "Altura negra",
        "definicao": "Quantidade de nós pretos em um caminho da árvore até uma folha descendente; todos os caminhos a partir do mesmo nó têm a mesma contagem.",
        "exemplo": "Como um nó vermelho não pode ter filho vermelho, o caminho mais longo fica limitado em relação ao mais curto.",
        "contraexemplo": "Uma árvore com todos os nós de um ramo consecutivamente vermelhos viola as invariantes."
      },
      "clips": [
        {
          "speech": "A regra da altura negra exige a mesma quantidade de nós pretos em todos os caminhos até as folhas. Junto à proibição de vermelhos consecutivos, isso limita a altura a até o dobro de logaritmo de n mais um.",
          "durationSeconds": 13,
          "direction": "clear explanatory tone",
          "avatarLive": true,
          "card": {
            "titulo": "Por que as cores ajudam?",
            "itens": [
              "Caminhos têm a mesma contagem de pretos",
              "Vermelhos não ficam consecutivos",
              "Altura permanece O(log n)"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Compare os caminhos até NIL",
              "nota": "A contagem de pretos é igual",
              "item": 0
            },
            {
              "t": 5,
              "pose": "think",
              "text": "Um vermelho não pode vir seguido de outro",
              "nota": "Isso limita o caminho mais longo",
              "item": 1
            },
            {
              "t": 10,
              "pose": "wave",
              "text": "A altura fica logarítmica",
              "nota": "Operações mantêm custo previsível",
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
      "fase": "conceito",
      "title": "Rotações mudam ligações, não a ordem das chaves",
      "layout": "comparativo",
      "body": "Cada rotação simples custa O(1) e preserva o percurso em ordem",
      "visual": {
        "colunas": [
          "Movimento",
          "Mudança local"
        ],
        "linhas": [
          [
            "Rotação à esquerda em X",
            "O filho direito sobe; X passa a ser seu filho esquerdo"
          ],
          [
            "Rotação à direita em Y",
            "O filho esquerdo sobe; Y passa a ser seu filho direito"
          ],
          [
            "Em ambos os casos",
            "A ordem crescente do percurso em ordem é preservada"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Numa rotação à esquerda, o filho direito sobe e o nó girado fica à sua esquerda. A rotação à direita faz o espelho. Em ambos os casos, a ordem em percurso em ordem permanece.",
          "durationSeconds": 13,
          "direction": "explaining while gesturing to both sides",
          "avatarLive": true,
          "card": {
            "titulo": "Rotações simples",
            "itens": [
              "Esquerda: filho direito sobe",
              "Direita: filho esquerdo sobe",
              "A ordenação continua válida"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "À esquerda, o filho direito sobe",
              "nota": "O nó original fica à esquerda",
              "item": 0
            },
            {
              "t": 5,
              "pose": "point",
              "text": "À direita, o filho esquerdo sobe",
              "nota": "É o movimento espelhado",
              "item": 1
            },
            {
              "t": 10,
              "pose": "wave",
              "text": "A ordem em ordem não muda",
              "nota": "As chaves continuam ordenadas",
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
      "fase": "exemplo",
      "title": "Inserir vermelho evita mudar a altura negra",
      "layout": "processo",
      "body": "O ajuste depende da cor do pai e do tio",
      "visual": {
        "etapas": [
          {
            "titulo": "Insira como em uma ABB",
            "detalhe": "O novo nó entra como folha e recebe a cor vermelha."
          },
          {
            "titulo": "Pai vermelho e tio vermelho",
            "detalhe": "Pinte pai e tio de preto e avô de vermelho."
          },
          {
            "titulo": "Continue subindo",
            "detalhe": "Verifique novamente a partir do avô; ao final, garanta que a raiz seja preta."
          }
        ]
      },
      "clips": [
        {
          "speech": "Um novo nó entra vermelho para não acrescentar imediatamente um nó preto só a um caminho. Se pai e tio forem vermelhos, pinte os dois de preto e o avô de vermelho.",
          "durationSeconds": 11,
          "direction": "step-by-step explanatory tone",
          "avatarLive": true,
          "card": {
            "titulo": "Inserção · tio vermelho",
            "itens": [
              "Novo nó vermelho",
              "Pai e tio ficam pretos",
              "Avô fica vermelho; continue subindo"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Comece com um nó vermelho",
              "nota": "A altura negra dos caminhos não aumenta",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Se o tio também é vermelho",
              "nota": "Recolora pai e tio de preto",
              "item": 1
            },
            {
              "t": 8,
              "pose": "think",
              "text": "Pinte o avô de vermelho",
              "nota": "A correção pode subir na árvore",
              "item": 2
            }
          ],
          "audio": "audio/s06-c1.mp3",
          "words": "audio/s06-c1.words.json"
        }
      ],
      "durationSeconds": 11
    },
    {
      "id": "s07",
      "fase": "conceito",
      "title": "Tio preto: alinhe o caminho e gire o avô",
      "layout": "comparativo",
      "body": "O caso em linha usa uma rotação; o caso em joelho começa alinhando o pai",
      "visual": {
        "colunas": [
          "Formato",
          "Primeiro passo",
          "Correção final"
        ],
        "linhas": [
          [
            "Triângulo ou joelho",
            "Rotacione o pai para alinhar pai e filho",
            "Gire o avô na direção oposta e ajuste as cores"
          ],
          [
            "Linha reta",
            "Não precisa alinhar",
            "Gire o avô e troque as cores do pai e do avô"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Com tio preto, observe se pai e filho formam um joelho ou uma linha. No joelho, rotacione primeiro o pai para alinhar; depois, gire o avô e ajuste as cores.",
          "durationSeconds": 12,
          "direction": "clear explanatory tone, traces a line and a bend",
          "avatarLive": true,
          "card": {
            "titulo": "Inserção · tio preto",
            "itens": [
              "Identifique joelho ou linha",
              "Alinhe o joelho com o pai",
              "Gire o avô e recolora"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Observe pai, filho e avô",
              "nota": "O tio é preto neste caso",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "No joelho, gire o pai primeiro",
              "nota": "Transforme a curva em linha",
              "item": 1
            },
            {
              "t": 8,
              "pose": "point",
              "text": "Depois gire o avô e ajuste as cores",
              "nota": "A linha usa a rotação final no avô",
              "item": 2
            }
          ],
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json"
        }
      ],
      "durationSeconds": 12
    },
    {
      "id": "s08",
      "fase": "conceito",
      "title": "Remover um nó preto exige restaurar a altura negra",
      "layout": "processo",
      "body": "A correção observa o irmão e os sobrinhos",
      "visual": {
        "etapas": [
          {
            "titulo": "Remova como em uma ABB",
            "detalhe": "Se o nó removido fisicamente era vermelho, a altura negra não diminui."
          },
          {
            "titulo": "Se o nó removido era preto",
            "detalhe": "Um caminho perde uma unidade preta, criando o caso chamado duplo preto."
          },
          {
            "titulo": "Repare o caminho",
            "detalhe": "Analise irmão e sobrinhos; recolora e rotacione até restaurar as invariantes."
          }
        ]
      },
      "clips": [
        {
          "speech": "A remoção começa como em uma ABB. Se o nó retirado era preto, um caminho perde uma unidade de altura negra. A correção examina irmão e sobrinhos e pode usar rotações e recoloração.",
          "durationSeconds": 13,
          "direction": "measured tone, emphasizes the black-height deficit",
          "avatarLive": true,
          "card": {
            "titulo": "Remoção e correção",
            "itens": [
              "Remova como em uma ABB",
              "Nó preto pode reduzir a altura negra",
              "Repare com irmão, sobrinhos e cores"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Primeiro, remova como em uma ABB",
              "nota": "A cor do nó removido importa",
              "item": 0
            },
            {
              "t": 5,
              "pose": "think",
              "text": "Um nó preto deixa um déficit",
              "nota": "O caso é chamado duplo preto",
              "item": 1
            },
            {
              "t": 10,
              "pose": "point",
              "text": "Use o irmão e os sobrinhos",
              "nota": "Recolorações e rotações restauram regras",
              "item": 2
            }
          ],
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json"
        }
      ],
      "durationSeconds": 13
    },
    {
      "id": "s09",
      "fase": "conceito",
      "title": "A altura limitada garante operações logarítmicas",
      "layout": "comparativo",
      "body": "A manutenção usa um bit de cor e uma ligação para o pai",
      "visual": {
        "colunas": [
          "Operação",
          "ABB comum, pior caso",
          "Vermelho e Preto, pior caso"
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
            "O(log n), no máximo duas rotações"
          ],
          [
            "Remover",
            "O(n)",
            "O(log n), no máximo três rotações"
          ],
          [
            "Espaço extra",
            "Sem cor por nó",
            "Um bit de cor e ponteiro pai"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Como a altura é logarítmica, busca, inserção e remoção têm custo logarítmico no pior caso. A correção da inserção usa no máximo duas rotações; a remoção, no máximo três.",
          "durationSeconds": 13,
          "direction": "clear explanatory tone",
          "avatarLive": true,
          "card": {
            "titulo": "Custo no pior caso",
            "itens": [
              "Busca: O(log n)",
              "Inserção: até duas rotações",
              "Remoção: até três rotações"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A altura limita o caminho",
              "nota": "Busca fica logarítmica",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Inserção usa até duas rotações",
              "nota": "Pode haver recolorações adicionais",
              "item": 1
            },
            {
              "t": 9,
              "pose": "wave",
              "text": "Remoção usa até três rotações",
              "nota": "Regras locais mantêm a altura controlada",
              "item": 2
            }
          ],
          "audio": "audio/s09-c1.mp3",
          "words": "audio/s09-c1.words.json"
        }
      ],
      "durationSeconds": 13
    },
    {
      "id": "s10",
      "fase": "pratica",
      "title": "O que fazer quando o tio também é vermelho?",
      "layout": "quiz",
      "body": "Há um conflito entre pai e filho vermelhos após a inserção",
      "visual": {
        "pergunta": "Qual é a correção quando o pai e o tio do novo nó são vermelhos?",
        "opcoes": [
          {
            "texto": "Pintar pai e tio de preto, avô de vermelho e continuar a verificação a partir do avô.",
            "correta": true,
            "feedback": "Correto. A recoloração resolve o conflito local e pode levar a verificação para cima."
          },
          {
            "texto": "Remover o tio e fazer uma rotação dupla no novo nó.",
            "correta": false,
            "feedback": "O tio não é removido; com tio vermelho, a correção inicial é recolorir."
          },
          {
            "texto": "Pintar o novo nó de preto e encerrar o ajuste.",
            "correta": false,
            "feedback": "A correção não termina necessariamente ali; a recoloração pode propagar o conflito ao avô."
          }
        ],
        "dica": "Esse caso é diferente do tio preto: pense se é preciso girar ou apenas mudar cores.",
        "explicacao": "Quando pai e tio são vermelhos, pinte ambos de preto, o avô de vermelho e continue a verificação a partir do avô."
      },
      "clips": [
        {
          "speech": "Pausa para responder: após inserir um nó, pai e filho ficaram vermelhos, e o tio também é vermelho. Qual é a correção? Escolha uma opção na tela.",
          "durationSeconds": 11,
          "direction": "looks expectantly at the camera, encouraging smile",
          "pausa": true,
          "avatarLive": true,
          "focus": {
            "mostrar": "pergunta e opções"
          },
          "card": {
            "titulo": "Desafio · Tio vermelho",
            "itens": [
              "Observe a cor do tio",
              "Pense em recoloração",
              "Escolha a correção"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Pai e filho estão vermelhos",
              "nota": "Há uma violação local",
              "item": 0
            },
            {
              "t": 3,
              "pose": "think",
              "text": "O tio também é vermelho",
              "nota": "Esse detalhe define o caso",
              "item": 1
            },
            {
              "t": 7,
              "pose": "think",
              "text": "Escolha a correção",
              "nota": "Pausa para responder",
              "item": 2
            }
          ],
          "audio": "audio/s10-c1.mp3",
          "words": "audio/s10-c1.words.json"
        },
        {
          "speech": "A correção é recolorir: pai e tio ficam pretos, o avô fica vermelho, e a verificação continua a partir dele. A raiz, ao final, deve permanecer preta.",
          "durationSeconds": 12,
          "direction": "satisfied smile, confident tone",
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "Gabarito comentado",
            "itens": [
              "Pai e tio pretos",
              "Avô vermelho",
              "Continue subindo"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Pai e tio ficam pretos",
              "nota": "Recoloração resolve o conflito local",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "O avô fica vermelho",
              "nota": "A verificação pode continuar acima",
              "item": 1
            },
            {
              "t": 8,
              "pose": "think",
              "text": "A raiz termina preta",
              "nota": "Garanta a invariante da raiz",
              "item": 2
            }
          ],
          "audio": "audio/s10-c2.mp3",
          "words": "audio/s10-c2.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: o primeiro clipe pausa para a resposta; o segundo comenta a alternativa correta.",
      "durationSeconds": 23
    },
    {
      "id": "s11",
      "fase": "pratica",
      "title": "Cor, rotação e altura trabalham juntas",
      "layout": "recap",
      "body": "A estrutura preserva a ordenação de ABB e limita o pior caso",
      "visual": {
        "pontos": [
          "Raiz preta, NIL preto, sem vermelhos consecutivos e altura negra igual",
          "Inserção começa vermelha; o tio e o formato indicam a correção",
          "Remover um nó preto pode exigir restaurar a altura negra",
          "A altura O(log n) mantém busca, inserção e remoção previsíveis"
        ]
      },
      "clips": [
        {
          "speech": "Leve estas ideias: as invariantes controlam os caminhos, recoloração e rotações corrigem atualizações, e a altura logarítmica garante operações eficientes mesmo no pior caso.",
          "durationSeconds": 12,
          "direction": "warm concluding tone, confident nod",
          "avatarLive": true,
          "card": {
            "titulo": "Síntese · Vermelho e Preto",
            "itens": [
              "Verifique as invariantes",
              "Escolha a correção pelo caso",
              "Mantenha a altura controlada"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "As invariantes mantêm os caminhos",
              "nota": "Confira as cores e a altura negra",
              "item": 0
            },
            {
              "t": 4,
              "pose": "think",
              "text": "O caso indica a correção",
              "nota": "Recolorir, rotacionar ou combinar",
              "item": 1
            },
            {
              "t": 8,
              "pose": "wave",
              "text": "A altura permanece logarítmica",
              "nota": "Busca, inserção e remoção previsíveis",
              "item": 2
            }
          ],
          "audio": "audio/s11-c1.mp3",
          "words": "audio/s11-c1.words.json"
        }
      ],
      "durationSeconds": 12
    }
  ]
}
```
