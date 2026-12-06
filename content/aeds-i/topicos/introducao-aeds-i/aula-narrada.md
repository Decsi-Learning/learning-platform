```aula-narrada
{
  "tema": "Introdução aos Algoritmos e Estruturas de Dados I",
  "config": {
    "personagem": "Rafa IA",
    "arquitetura": "avatarLive",
    "maxClipSeconds": 15,
    "charsPorSegundo": 14.5,
    "maxSlides": 18,
    "maxClipes": 36,
    "flow": {
      "modelo": "Omni Flash 1.2",
      "modo": "Ingredients",
      "aspecto": "9:16",
      "resolucaoTeste": "360p",
      "resolucaoFinal": "720p",
      "mencaoPersonagem": "@Rafa IA",
      "cena": "medium close-up, centered, plain white background, static camera, soft studio light"
    },
    "glossarioPronuncia": {
      "AEDS I": "AEDS um",
      "Programação I": "Programação um",
      "NULL": "nul",
      "TADs": "táds",
      "malloc": "malóque",
      "struct": "istráct"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "previo",
      "title": "Do código que roda à solução escalável",
      "layout": "abertura",
      "body": "Módulo 1 · Objetivos desta introdução de AEDS I",
      "visual": {
        "topicos": [
          "Conectar alocação dinâmica a estruturas de dados",
          "Analisar organização de dados e eficiência algorítmica",
          "Identificar o propósito dos módulos de AEDS I"
        ]
      },
      "clips": [
        {
          "speech": "Bem-vindo a AEDS um! Hoje vamos conectar o que você viu em Programação um ao projeto de estruturas dinâmicas e à visão geral de toda a disciplina.",
          "durationSeconds": 10,
          "direction": "warm smile, welcoming",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 1 · Objetivos",
            "itens": [
              "Alocação dinâmica",
              "Eficiência",
              "Mapa de AEDS I"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Boas-vindas a AEDS I",
              "nota": "Da base de Programação I à escala",
              "item": 0
            },
            {
              "t": 2.16,
              "pose": "point",
              "text": "Organizar dados e medir custo",
              "nota": "Estruturas dinâmicas na prática",
              "item": 1
            },
            {
              "t": 7.6,
              "pose": "think",
              "text": "Visão completa da trilha",
              "nota": "Propósito de cada módulo",
              "item": 2
            }
          ],
          "audio": "audio/s01-c1.mp3",
          "words": "audio/s01-c1.words.json"
        }
      ],
      "durationSeconds": 10
    },
    {
      "id": "s02",
      "fase": "gancho",
      "title": "Fazer funcionar não basta quando cresce",
      "layout": "gancho",
      "body": "Módulo 1 · A mudança de foco na disciplina",
      "visual": {
        "cenario": "Em Programação I o foco era produzir a saída certa. Quando a entrada cresce, guardar dados sem critério torna o programa lento e custoso.",
        "objetivos": [
          "Organizar dados na memória principal",
          "Avaliar consumo de tempo e espaço",
          "Projetar soluções que escalam"
        ]
      },
      "conexao": {
        "texto": "AEDS I parte da base de Programação I: structs, ponteiros e alocação dinâmica."
      },
      "clips": [
        {
          "speech": "Em Programação um, a pergunta era se a saída estava certa. Em AEDS um, você passa a perguntar como organizar os dados quando a entrada cresce.",
          "durationSeconds": 9,
          "direction": "raises eyebrows and tilts head slightly, curious",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 1 · Novo Olhar",
            "itens": [
              "Saída correta",
              "Organização",
              "Escalabilidade"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Programação I: produzir a saída",
              "nota": "Primeiro foco: código funcional",
              "item": 0
            },
            {
              "t": 3.75,
              "pose": "think",
              "text": "AEDS I: e quando a entrada cresce?",
              "nota": "Tempo e memória importam",
              "item": 1
            },
            {
              "t": 7.75,
              "pose": "point",
              "text": "Projetar soluções escaláveis",
              "nota": "Organizar antes de processar",
              "item": 2
            }
          ],
          "audio": "audio/s02-c1.mp3",
          "words": "audio/s02-c1.words.json"
        }
      ],
      "durationSeconds": 9
    },
    {
      "id": "s03",
      "fase": "conceito",
      "title": "Organização e custo definem a escala",
      "layout": "conceito",
      "body": "Módulo 2 · Da sintaxe básica à arquitetura de dados",
      "visual": {
        "pontos": [
          "Programação I: variáveis, laços, funções e vetores estáticos",
          "Controle de memória: struct, malloc, free e ponteiros",
          "AEDS I: organizar dados em memória principal",
          "Meta: medir tempo e memória sob crescimento"
        ]
      },
      "clips": [
        {
          "speech": "Você já domina laços, funções, registros e alocação dinâmica. Agora essas peças viram ferramentas para decidir onde cada dado fica na memória.",
          "durationSeconds": 11,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Base Prévia",
            "itens": [
              "Fundamentos",
              "malloc e free",
              "Memória principal"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "rest",
              "text": "Ferramentas já conquistadas",
              "nota": "Laços, funções e vetores",
              "item": 0
            },
            {
              "t": 2.47,
              "pose": "point",
              "text": "Controle direto da memória",
              "nota": "struct, malloc, free e ponteiros",
              "item": 1
            },
            {
              "t": 4.95,
              "pose": "point",
              "text": "Decidir onde cada dado fica",
              "nota": "Base para estruturas dinâmicas",
              "item": 2
            }
          ],
          "audio": "audio/s03-c1.mp3",
          "words": "audio/s03-c1.words.json"
        }
      ],
      "durationSeconds": 11
    },
    {
      "id": "s04",
      "fase": "conceito",
      "title": "Evolução de Programação I para AEDS I",
      "layout": "comparativo",
      "body": "Módulo 2 · O que muda nos critérios de projeto",
      "visual": {
        "colunas": [
          "Aspecto",
          "Programação I",
          "AEDS I"
        ],
        "linhas": [
          [
            "Foco principal",
            "Sintaxe e controle",
            "Dados e desempenho"
          ],
          [
            "Registros e vetores",
            "Armazenar dados",
            "Base para TADs"
          ],
          [
            "Ponteiros",
            "Alocação simples",
            "Encadear e navegar"
          ],
          [
            "Qualidade",
            "Saída correta",
            "Tempo e escala"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Compare as duas colunas ao lado. O código continua precisando acertar a saída, mas agora registros e ponteiros servem para ganhar velocidade e escala.",
          "durationSeconds": 10,
          "direction": "glances briefly to the side as if looking at the slide",
          "avatarLive": true,
          "card": {
            "titulo": "Comparativo · Evolução",
            "itens": [
              "Foco e TADs",
              "Encadeamento",
              "Qualidade em escala"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Compare as duas colunas",
              "nota": "De sintaxe para desempenho",
              "item": 0,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 5.19,
              "pose": "point",
              "text": "Ponteiros ganham novo papel",
              "nota": "Encadear e navegar em nós",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 8.15,
              "pose": "think",
              "text": "Novo critério de qualidade",
              "nota": "Complexidade, memória e escala",
              "item": 2,
              "linhas": [
                4,
                4
              ]
            }
          ],
          "audio": "audio/s04-c1.mp3",
          "words": "audio/s04-c1.words.json"
        }
      ],
      "durationSeconds": 10
    },
    {
      "id": "s05",
      "fase": "conceito",
      "title": "Ponteiros ligam nós espalhados na memória",
      "layout": "diagrama",
      "body": "Módulo 3 · Vetor estático versus encadeamento dinâmico",
      "visual": {
        "figura": "img/ponteiros-memoria.svg",
        "legenda": "De blocos contíguos fixos em Programação I para nós encadeados por ponteiros em AEDS I."
      },
      "clips": [
        {
          "speech": "Em Programação um, ponteiros pareciam só passagem por referência. Aqui eles ligam nós espalhados na memória, permitindo estruturas que crescem sob demanda.",
          "durationSeconds": 10,
          "direction": "glances briefly to the side as if looking at the slide, slow nod on the key word",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 3 · Arquitetura",
            "itens": [
              "Vetor fixo",
              "Elo com ponteiros",
              "Sob demanda"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Antes: referência e vetor fixo",
              "nota": "Bloco contíguo em Programação I",
              "item": 0
            },
            {
              "t": 4.5,
              "pose": "point",
              "text": "Agora: elo entre nós na RAM",
              "nota": "Endereços conectados por ponteiros",
              "item": 1
            },
            {
              "t": 7.7,
              "pose": "wave",
              "text": "Listas, pilhas e árvores dinâmicas",
              "nota": "Crescem e encolhem sob demanda",
              "item": 2
            }
          ],
          "audio": "audio/s05-c1.mp3",
          "words": "audio/s05-c1.words.json"
        }
      ],
      "durationSeconds": 10
    },
    {
      "id": "s06",
      "fase": "conceito",
      "title": "TAD separa o quê do como",
      "layout": "definicao",
      "body": "Módulo 3 · Abstração e modelagem de problemas",
      "visual": {
        "termo": "Tipo Abstrato de Dados (TAD)",
        "definicao": "Separa a interface de operações (o que a estrutura faz) da sua implementação interna (como ela faz).",
        "exemplo": "Pilha ou Lista com operações bem especificadas.",
        "contraexemplo": "Misturar a regra do problema com detalhes internos de um vetor."
      },
      "erroComum": "Acoplar o programa à representação interna dificulta trocar um vetor por nós encadeados depois.",
      "clips": [
        {
          "speech": "Os Tipos Abstratos de Dados permitem modelar problemas pela interface. Você define o que a estrutura faz sem prender o usuário a como ela guarda dados.",
          "durationSeconds": 10,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 3 · TADs",
            "itens": [
              "Interface (o quê)",
              "Interno (como)",
              "Desacoplamento"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Modelagem por TADs",
              "nota": "Separação clara de papéis",
              "item": 0
            },
            {
              "t": 4.48,
              "pose": "point",
              "text": "O que faz versus como faz",
              "nota": "Operações independentes do interno",
              "item": 1
            },
            {
              "t": 6.48,
              "pose": "think",
              "text": "Troque a implementação sem quebra",
              "nota": "Vetor ou encadeamento por trás",
              "item": 2
            }
          ],
          "audio": "audio/s06-c1.mp3",
          "words": "audio/s06-c1.words.json"
        }
      ],
      "durationSeconds": 10
    },
    {
      "id": "s07",
      "fase": "conceito",
      "title": "Recursividade e custo além da máquina",
      "layout": "conceito",
      "body": "Módulo 4 · Estratégias algorítmicas e comportamento assintótico",
      "visual": {
        "pontos": [
          "Recursão: cauda, indireta, aninhada e backtracking",
          "Atenção: recursão excessiva gera chamadas redundantes",
          "Análise assintótica mede crescimento do custo",
          "Avalia melhor caso, pior caso e caso médio"
        ]
      },
      "clips": [
        {
          "speech": "No início da trilha, funções recursivas dividem problemas em instâncias menores. Em seguida, a análise assintótica mede o custo sem depender do computador.",
          "durationSeconds": 10,
          "direction": "serious, careful tone, leans slightly toward the camera",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Base Analítica",
            "itens": [
              "Recursividade",
              "Backtracking",
              "Análise assintótica"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Dividir em instâncias menores",
              "nota": "Cauda, indireta e aninhada",
              "item": 0
            },
            {
              "t": 5.35,
              "pose": "think",
              "text": "Evitar recursão excessiva",
              "nota": "Backtracking e custo de chamadas",
              "item": 1
            },
            {
              "t": 8.47,
              "pose": "point",
              "text": "Custo independente da máquina",
              "nota": "Melhor, pior e caso médio",
              "item": 2
            }
          ],
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json"
        }
      ],
      "durationSeconds": 10
    },
    {
      "id": "s08",
      "fase": "conceito",
      "title": "Mapa completo da trilha de AEDS I",
      "layout": "diagrama",
      "body": "Módulo 4 · Visão geral dos 9 tópicos da trilha de AEDS I",
      "visual": {
        "figura": "img/roteiro-aeds-i.svg",
        "legenda": "Progressão dos módulos de AEDS I na organização, busca e ordenação em memória principal."
      },
      "clips": [
        {
          "speech": "Observe no mapa como a trilha completa de nove tópicos avança em sequência. Depois desta introdução, vêm recursão, complexidade e TADs; em seguida, listas, pilhas, filas, árvores e ordenação.",
          "durationSeconds": 15,
          "direction": "glances briefly to the side as if looking at the slide",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Roteiro",
            "itens": [
              "Fundamentos",
              "Lineares",
              "Árvores e Ordem"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Trilha completa com 9 tópicos",
              "nota": "Dados na memória principal",
              "item": 0
            },
            {
              "t": 3.19,
              "pose": "point",
              "text": "Base teórica primeiro",
              "nota": "Recursão, complexidade e TADs",
              "item": 0
            },
            {
              "t": 6.79,
              "pose": "point",
              "text": "Estruturas e algoritmos",
              "nota": "Listas, pilhas, filas, árvores e ordem",
              "item": 2
            }
          ],
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json"
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s09",
      "fase": "exemplo",
      "title": "Estruturas e métodos que você dominará",
      "layout": "processo",
      "body": "Módulo 5 · Da organização linear até busca e ordenação",
      "visual": {
        "etapas": [
          {
            "titulo": "Listas dinâmicas",
            "detalhe": "Simples, dupla e circular com inserção, remoção e busca"
          },
          {
            "titulo": "Pilhas e Filas",
            "detalhe": "Acesso restrito ao topo (LIFO) e às extremidades (FIFO) com vetor ou encadeamento"
          },
          {
            "titulo": "Estruturas hierárquicas",
            "detalhe": "Árvores Binárias, AVL, Vermelho e Preto e Heaps"
          },
          {
            "titulo": "Busca e ordenação",
            "detalhe": "Sequencial, binária e sete métodos clássicos de ordenação"
          }
        ]
      },
      "clips": [
        {
          "speech": "Na segunda metade, você constrói listas, pilhas e filas, passa para árvores binárias, AVL, vermelho e preto e heaps, e fecha comparando busca binária e métodos clássicos de ordenação.",
          "durationSeconds": 13,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 5 · Estruturas",
            "itens": [
              "Listas, Pilhas e Filas",
              "Árvores e Heaps",
              "Busca e Ordem"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Estruturas lineares dinâmicas",
              "nota": "Listas, Pilhas (topo) e Filas (FIFO)",
              "item": 0
            },
            {
              "t": 3.59,
              "pose": "point",
              "text": "Ramificação não linear",
              "nota": "Binárias, AVL, Vermelho e Preto, Heaps",
              "item": 1
            },
            {
              "t": 5.91,
              "pose": "wave",
              "text": "Busca e ordenação clássicas",
              "nota": "Da sequencial até Quicksort e Mergesort",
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
      "title": "Qual recurso liga nós não contíguos?",
      "layout": "quiz",
      "body": "Módulo 6 · Verificação sobre memória e ponteiros",
      "visual": {
        "pergunta": "Qual recurso de Programação I liga nós não contíguos em listas e árvores?",
        "opcoes": [
          {
            "texto": "Laços aninhados (for dentro de for)",
            "correta": false,
            "feedback": "Laços percorrem dados, mas não armazenam endereços de memória."
          },
          {
            "texto": "Ponteiros com structs e alocação dinâmica",
            "correta": true,
            "feedback": "Correto! Registros guardam dados e ponteiros ligam os próximos nós."
          },
          {
            "texto": "Constantes simbólicas com #define",
            "correta": false,
            "feedback": "Constantes definem valores fixos em tempo de compilação."
          }
        ],
        "dica": "Pense no mecanismo que guarda o endereço de outra posição na memória.",
        "explicacao": "Structs armazenam os dados e ponteiros guardam o endereço dos próximos nós alocados dinamicamente."
      },
      "clips": [
        {
          "speech": "Hora de testar o que vimos até aqui! Leia a pergunta ao lado e escolha qual recurso liga nós espalhados na memória. Vou pausar esperando você.",
          "durationSeconds": 9,
          "direction": "looks expectantly at the camera, encouraging smile",
          "pausa": true,
          "avatarLive": true,
          "focus": {
            "mostrar": "pergunta e opções"
          },
          "card": {
            "titulo": "Módulo 6 · Desafio 1",
            "itens": [
              "Leia as opções",
              "Pense em endereços",
              "Pausa ativa"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Sua vez de responder!",
              "nota": "Qual recurso conecta nós na RAM?",
              "item": 0
            },
            {
              "t": 6.95,
              "pose": "think",
              "text": "Pausa aguardando sua escolha",
              "nota": "Clique na alternativa correta",
              "item": 2
            }
          ],
          "audio": "audio/s10-c1.mp3",
          "words": "audio/s10-c1.words.json"
        },
        {
          "speech": "Resposta certa: ponteiros com structs e alocação dinâmica. A struct guarda os campos do nó e o ponteiro armazena o endereço do próximo elemento.",
          "durationSeconds": 11,
          "direction": "satisfied smile, confident tone",
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "Gabarito Comentado",
            "itens": [
              "struct guarda dado",
              "ponteiro liga nó",
              "malloc aloca"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Ponteiros + structs + alocação!",
              "nota": "Base das estruturas dinâmicas",
              "item": 0
            },
            {
              "t": 4.56,
              "pose": "point",
              "text": "Cada nó aponta para o próximo",
              "nota": "Endereço guardado dentro da struct",
              "item": 1
            }
          ],
          "audio": "audio/s10-c2.mp3",
          "words": "audio/s10-c2.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: Clipe 1 pausa no quiz e Clipe 2 comenta a resposta após o aluno responder.",
      "durationSeconds": 20
    },
    {
      "id": "s11",
      "fase": "pratica",
      "title": "O que muda em AEDS I?",
      "layout": "quiz",
      "body": "Módulo 6 · Perspectiva de projeto e escalabilidade",
      "visual": {
        "pergunta": "Qual é a principal mudança de perspectiva ao avançar para AEDS I?",
        "opcoes": [
          {
            "texto": "Escrever todo o programa dentro de main",
            "correta": false,
            "feedback": "A modularização com funções e TADs é ainda mais importante em AEDS I."
          },
          {
            "texto": "Avaliar organização dos dados e custo assintótico",
            "correta": true,
            "feedback": "Exato! A escolha da estrutura e sua complexidade definem a escala."
          },
          {
            "texto": "Trocar variáveis por arquivos de texto em disco",
            "correta": false,
            "feedback": "AEDS I foca estruturas em memória principal."
          }
        ],
        "dica": "Compare o critério de qualidade de Programação I com o de AEDS I.",
        "explicacao": "A estrutura escolhida e a análise de complexidade definem se a solução escala para grandes entradas."
      },
      "clips": [
        {
          "speech": "Mais um desafio rápido antes de fechar. Qual é a grande virada de mentalidade ao sair de Programação um para AEDS um? Escolha sua opção na tela.",
          "durationSeconds": 10,
          "direction": "looks expectantly at the camera, encouraging smile",
          "pausa": true,
          "avatarLive": true,
          "focus": {
            "mostrar": "pergunta e opções"
          },
          "card": {
            "titulo": "Módulo 6 · Desafio 2",
            "itens": [
              "Compare os focos",
              "Pense em escala",
              "Pausa ativa"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Segundo desafio da aula",
              "nota": "Mudança de Programação I para AEDS I",
              "item": 0
            },
            {
              "t": 7.94,
              "pose": "think",
              "text": "Escolha uma alternativa",
              "nota": "Pausa para sua resposta",
              "item": 2
            }
          ],
          "audio": "audio/s11-c1.mp3",
          "words": "audio/s11-c1.words.json"
        },
        {
          "speech": "Muito bem: avaliar organização dos dados e custo assintótico. Fazer funcionar é o começo; garantir escala com tempo e memória baixos é o nosso alvo.",
          "durationSeconds": 11,
          "direction": "satisfied smile, confident tone",
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "Gabarito Comentado",
            "itens": [
              "Organização",
              "Complexidade",
              "Escalabilidade"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Organizar e medir o custo!",
              "nota": "Critério central de AEDS I",
              "item": 0
            },
            {
              "t": 4.58,
              "pose": "point",
              "text": "Soluções rápidas em grande escala",
              "nota": "Tempo e memória sob controle",
              "item": 2
            }
          ],
          "audio": "audio/s11-c2.mp3",
          "words": "audio/s11-c2.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: Clipe 1 pausa no quiz e Clipe 2 comenta a resposta após o aluno responder.",
      "durationSeconds": 21
    },
    {
      "id": "s12",
      "fase": "pratica",
      "title": "Três pontos para levar de AEDS I",
      "layout": "recap",
      "body": "Módulo 6 · Síntese da aula introdutória",
      "visual": {
        "pontos": [
          "Structs, ponteiros e malloc constroem estruturas dinâmicas",
          "Complexidade avalia tempo e espaço em grande escala",
          "TADs separam interface de implementação interna"
        ]
      },
      "clips": [
        {
          "speech": "Para fechar, leve três ideias: ponteiros unem nós dinâmicos, complexidade mede a escala e TADs separam interface de implementação. Bom estudo!",
          "durationSeconds": 11,
          "direction": "satisfied smile, confident tone, slow nod on the key word",
          "avatarLive": true,
          "card": {
            "titulo": "Síntese · AEDS I",
            "itens": [
              "Nós dinâmicos",
              "Complexidade",
              "TADs"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "1. Ponteiros unem nós dinâmicos",
              "nota": "Base herdada de Programação I",
              "item": 0
            },
            {
              "t": 4.79,
              "pose": "point",
              "text": "2. Complexidade mede a escala",
              "nota": "Tempo e memória quando cresce",
              "item": 1
            },
            {
              "t": 6.55,
              "pose": "wave",
              "text": "3. TADs isolam interface",
              "nota": "Pronto para avançar na trilha!",
              "item": 2
            }
          ],
          "audio": "audio/s12-c1.mp3",
          "words": "audio/s12-c1.words.json"
        }
      ],
      "durationSeconds": 11
    }
  ]
}
```
