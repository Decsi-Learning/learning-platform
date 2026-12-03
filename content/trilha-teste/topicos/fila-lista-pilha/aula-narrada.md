```aula-narrada
{
  "tema": "Listas, Pilhas e Filas",
  "config": {
    "personagem": "Professor AEDS 2",
    "arquitetura": "avatarLive",
    "maxSlides": 30,
    "charsPorSegundo": 14.5,
    "duracaoAlvoClipe": 24,
    "glossarioPronuncia": {
      "AEDS 2": "AEDS dois",
      "NULL": "nul",
      "LIFO": "laifo",
      "FIFO": "faifo",
      "O(1)": "ó de um",
      "O(n)": "ó de ene"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "Por que a ordem dos dados importa?",
      "layout": "gancho",
      "body": "Módulo 1 · Contextualização e problemas reais",
      "visual": {
        "cenario": "Imagine gerenciar um caixa de banco, o histórico de desfazer em um editor e uma lista de compras no mesmo sistema. Guardar dados sem regra transforma consultas simples em gargalos.",
        "objetivos": [
          "Atendimento por ordem de chegada (Fila)",
          "Desfazer a última ação feita (Pilha)",
          "Editar itens em qualquer posição (Lista)"
        ]
      },
      "conexao": {
        "texto": "Estruturas lineares organizam coleções sequenciais antes de avançarmos para árvores e grafos em AEDS 2."
      },
      "clips": [
        {
          "speech": "Quando você programa sistemas reais, não basta apenas guardar valores na memória. A forma como os dados entram e saem define se o programa será rápido e previsível. Hoje vamos comparar três estruturas lineares clássicas que resolvem problemas completamente diferentes: a lista, a pilha e a fila.",
          "durationSeconds": 18,
          "avatarLive": true,
          "audio": "audio/s01-c1.mp3",
          "words": "audio/s01-c1.words.json",
          "card": {
            "titulo": "Módulo 1 · Contextualização",
            "itens": [
              "Ordem de acesso",
              "Tres disciplinas",
              "Base de AEDS 2"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Organizar define eficiência",
              "nota": "Não basta armazenar dados",
              "item": 0
            },
            {
              "t": 6.1,
              "pose": "point",
              "text": "Cada problema pede uma regra",
              "nota": "Banco, editor e compras",
              "item": 1
            },
            {
              "t": 12.2,
              "pose": "think",
              "text": "Lista, Pilha e Fila",
              "nota": "Disciplina de entrada e saída",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 18
    },
    {
      "id": "s02",
      "fase": "previo",
      "title": "Objetivos desta aula de estruturas lineares",
      "layout": "abertura",
      "body": "Módulo 1 · O que você vai dominar",
      "visual": {
        "topicos": [
          "Distinguir acesso livre, LIFO e FIFO",
          "Relacionar organização lógica e física em memória",
          "Implementar operações seguras em linguagem C",
          "Rastrear estados passo a passo em exemplos reais"
        ]
      },
      "conexao": {
        "texto": "Apoia-se em vetores, ponteiros e alocação dinâmica vistos na base da disciplina."
      },
      "clips": [
        {
          "speech": "Ao longo dos próximos slides, você vai sair da intuição do dia a dia até a implementação defensiva em linguagem C. Vamos começar pelas definições formais, passar pela arquitetura na memória, escrever funções com proteção contra falhas e fechar com rastreamento passo a passo.",
          "durationSeconds": 17,
          "avatarLive": true,
          "audio": "audio/s02-c1.mp3",
          "words": "audio/s02-c1.words.json",
          "card": {
            "titulo": "Percurso dos 6 Módulos",
            "itens": [
              "Conceitos formais",
              "Memória e C",
              "Trace prático"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Da intuição ao código em C",
              "nota": "Quatro metas da aula",
              "item": 0
            },
            {
              "t": 5.6,
              "pose": "think",
              "text": "Arquitetura e invariantes",
              "nota": "Vetor e ponteiros seguros",
              "item": 1
            },
            {
              "t": 11.3,
              "pose": "wave",
              "text": "Demonstração com quiz final",
              "nota": "Rastreamento completo",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s03",
      "fase": "conceito",
      "title": "Lista: acesso livre por posição",
      "layout": "definicao",
      "body": "Módulo 2 · Fundamentação conceitual da Lista",
      "visual": {
        "termo": "Lista (List)",
        "definicao": "Coleção linear ordenada onde inserção, leitura e remoção ocorrem em qualquer posição válida (início, meio ou fim).",
        "exemplo": "Lista de compras: adicionar Leite no fim, riscar Pão do meio e ler compras[1].",
        "contraexemplo": "Não impõe restrição de extremidade única como a Pilha ou a Fila."
      },
      "glossario": {
        "Índice": "Posição numérica a partir de zero usada para localizar um item."
      },
      "clips": [
        {
          "speech": "A lista é a mais flexível das três estruturas porque permite mexer em qualquer posição. Pense na sua lista de compras: você pode ler o item do meio, riscar um ingrediente ou incluir algo novo no final sem precisar tirar os outros antes.",
          "durationSeconds": 14,
          "avatarLive": true,
          "audio": "audio/s03-c1.mp3",
          "words": "audio/s03-c1.words.json",
          "card": {
            "titulo": "Estrutura · Lista",
            "itens": [
              "Acesso livre",
              "Início/meio/fim",
              "Índice zero"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Flexibilidade máxima",
              "nota": "Qualquer posição válida",
              "item": 0
            },
            {
              "t": 4.8,
              "pose": "wave",
              "text": "Exemplo da lista de compras",
              "nota": "Riscar pão ou somar leite",
              "item": 1
            },
            {
              "t": 9.6,
              "pose": "think",
              "text": "Flexível, porém exige cuidado",
              "nota": "Deslocamentos podem custar O(n)",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s04",
      "fase": "conceito",
      "title": "Pilha (Stack): o último é o primeiro",
      "layout": "definicao",
      "body": "Módulo 2 · Disciplina LIFO (Last In, First Out)",
      "visual": {
        "termo": "Pilha (Stack)",
        "definicao": "Estrutura linear restrita em que inserções (push) e remoções (pop) acontecem exclusivamente em uma única extremidade: o topo.",
        "exemplo": "Pilha de pratos na pia: o último prato colocado em cima é o primeiro a ser lavado.",
        "contraexemplo": "Não permite retirar diretamente o prato da base sem remover os de cima."
      },
      "glossario": {
        "LIFO": "Last In, First Out — o último elemento a entrar é o primeiro a sair."
      },
      "clips": [
        {
          "speech": "Na pilha, trocamos liberdade por controle estrito em uma única ponta chamada topo. Pela regra LIFO, o último prato que entrou em cima da pilha é exatamente o primeiro que sai quando vamos lavar. Nunca puxamos um item direto da base.",
          "durationSeconds": 14,
          "avatarLive": true,
          "audio": "audio/s04-c1.mp3",
          "words": "audio/s04-c1.words.json",
          "card": {
            "titulo": "Estrutura · Pilha (LIFO)",
            "itens": [
              "Ponta única: topo",
              "Push / Pop",
              "Ordem invertida"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Tudo acontece no topo",
              "nota": "Inserção e remoção na mesma ponta",
              "item": 0
            },
            {
              "t": 4.9,
              "pose": "wave",
              "text": "Regra LIFO na prática",
              "nota": "Último prato entra, primeiro sai",
              "item": 1
            },
            {
              "t": 9.8,
              "pose": "think",
              "text": "Base protegida",
              "nota": "Proibido saltar elementos",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s05",
      "fase": "conceito",
      "title": "Fila (Queue): o primeiro é atendido antes",
      "layout": "definicao",
      "body": "Módulo 2 · Disciplina FIFO (First In, First Out)",
      "visual": {
        "termo": "Fila (Queue)",
        "definicao": "Estrutura linear com duas pontas distintas: novos elementos entram sempre no fim e remoções ocorrem sempre no início.",
        "exemplo": "Fila de banco: João chega antes de Maria, logo João é atendido primeiro.",
        "contraexemplo": "Não permite passar na frente nem remover alguém direto do meio da fila."
      },
      "glossario": {
        "FIFO": "First In, First Out — o primeiro elemento a entrar é o primeiro a sair."
      },
      "clips": [
        {
          "speech": "Já a fila garante justiça cronológica separando entrada e saída em pontas opostas. Quem chega vai para o final da fila, e o atendimento retira sempre quem está no início. É a famosa regra FIFO, primeiro a entrar é o primeiro a sair.",
          "durationSeconds": 15,
          "avatarLive": true,
          "audio": "audio/s05-c1.mp3",
          "words": "audio/s05-c1.words.json",
          "card": {
            "titulo": "Estrutura · Fila (FIFO)",
            "itens": [
              "Entra no fim",
              "Sai pelo início",
              "Ordem justa"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Pontas opostas separadas",
              "nota": "Entrada e saída não colidem",
              "item": 0
            },
            {
              "t": 5,
              "pose": "wave",
              "text": "Regra FIFO de atendimento",
              "nota": "Primeiro a chegar sai antes",
              "item": 1
            },
            {
              "t": 9.9,
              "pose": "think",
              "text": "Sem furar fila no meio",
              "nota": "Preserva ordem cronológica",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s06",
      "fase": "conceito",
      "title": "Comparando regras, custos e limitações",
      "layout": "comparativo",
      "body": "Módulo 2 · Classificação e trade-offs fundamentais",
      "visual": {
        "colunas": [
          "Estrutura",
          "Regra",
          "Onde insere",
          "Onde remove"
        ],
        "linhas": [
          [
            "Lista",
            "Livre por posição",
            "Qualquer índice válido",
            "Qualquer índice válido"
          ],
          [
            "Pilha",
            "LIFO",
            "Somente no topo",
            "Somente no topo"
          ],
          [
            "Fila",
            "FIFO",
            "Somente no fim",
            "Somente no início"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Olhando as três lado a lado, perceba a diferença central de projeto. Enquanto a lista expõe qualquer posição, a pilha e a fila restringem o acesso de propósito. Essa restrição evita estados inválidos e garante operações em tempo ó de um nas extremidades.",
          "durationSeconds": 16,
          "avatarLive": true,
          "audio": "audio/s06-c1.mp3",
          "words": "audio/s06-c1.words.json",
          "card": {
            "titulo": "Comparativo Conceitual",
            "itens": [
              "Lista: livre O(n)",
              "Pilha: topo O(1)",
              "Fila: pontas O(1)"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Lista: liberdade tem custo",
              "nota": "Inserir no meio desloca itens",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 5.6,
              "pose": "think",
              "text": "Restringir é proteger invariantes",
              "nota": "Pilha usa apenas o topo",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 11.2,
              "pose": "wave",
              "text": "Extremidades rápidas em O(1)",
              "nota": "Fila separa fim e início",
              "item": 2,
              "linhas": [
                3,
                3
              ]
            }
          ]
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s07",
      "fase": "conceito",
      "title": "Arquitetura gráfica das três estruturas",
      "layout": "diagrama",
      "body": "Módulo 3 · Organização interna dos dados e fluxos de acesso",
      "visual": {
        "figura": "img/estruturas-lineares.svg",
        "legenda": "À esquerda a Lista indexada; ao centro a Pilha vertical (topo); à direita a Fila direcional (início e fim)."
      },
      "clips": [
        {
          "speech": "Este diagrama resume visualmente a arquitetura das três estruturas. Na lista à esquerda, as setas alcançam os índices zero, um e dois livremente. No centro, a pilha só abre a tampa superior do recipiente. À direita, a fila cria um túnel de sentido único do fim até o início.",
          "durationSeconds": 19,
          "avatarLive": true,
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json",
          "card": {
            "titulo": "Mapa Visual · 3 Arquiteturas",
            "itens": [
              "Lista indexada",
              "Recipiente LIFO",
              "Túnel FIFO"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Lista: acesso por índice [i]",
              "nota": "Setas em todas as células",
              "item": 0
            },
            {
              "t": 6.5,
              "pose": "point",
              "text": "Pilha: porta única no topo",
              "nota": "Prato 2 sobre Prato 1",
              "item": 1
            },
            {
              "t": 12.9,
              "pose": "wave",
              "text": "Fila: fluxo fim -> início",
              "nota": "João sai antes de Maria",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 19
    },
    {
      "id": "s08",
      "fase": "conceito",
      "title": "Representação lógica vs. memória física",
      "layout": "comparativo",
      "body": "Módulo 3 · Vetor estático vs. nós encadeados com estruturas auxiliares",
      "visual": {
        "colunas": [
          "Aspecto",
          "Por Vetor (Contíguo)",
          "Encadeada (Ponteiros)",
          "Variáveis auxiliares"
        ],
        "linhas": [
          [
            "Layout na RAM",
            "Bloco único contíguo",
            "Nós espalhados + *prox",
            "inicio, fim, topo, qtd"
          ],
          [
            "Capacidade",
            "Fixa (ou realloc)",
            "Dinâmica sob demanda",
            "MAX ou ponteiro NULL"
          ],
          [
            "Custo no meio",
            "Desloca elementos O(n)",
            "Religa ponteiros O(1)",
            "Ponteiro anterior"
          ]
        ]
      },
      "clips": [
        {
          "speech": "No desenho lógico os elementos ficam lado a lado, mas na memória física existem duas escolhas clássicas. Com vetor, ocupamos um bloco contíguo usando índices auxiliares como topo, início e fim. Com nós encadeados, cada célula guarda um ponteiro para a próxima e termina em nul.",
          "durationSeconds": 19,
          "avatarLive": true,
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json",
          "card": {
            "titulo": "Visão Física na RAM",
            "itens": [
              "Vetor contíguo",
              "Ponteiros *prox",
              "Índices auxiliares"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Vetor: endereços em sequência",
              "nota": "Acesso imediato por índice",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 6.3,
              "pose": "think",
              "text": "Encadeada: cresce com malloc",
              "nota": "Sem limite rígido prévio",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 12.6,
              "pose": "point",
              "text": "Variáveis auxiliares mandam",
              "nota": "topo, inicio, fim e qtd",
              "item": 2,
              "linhas": [
                3,
                3
              ]
            }
          ]
        }
      ],
      "durationSeconds": 19
    },
    {
      "id": "s09",
      "fase": "conceito",
      "title": "Invariantes que preservam a estrutura",
      "layout": "conceito",
      "body": "Módulo 3 · Condições que devem valer antes e depois de cada operação",
      "visual": {
        "pontos": [
          "Pilha vazia: topo == -1 (ou topo == NULL)",
          "Pilha cheia: topo == MAX - 1 no vetor estático",
          "Fila circular: início aponta para o próximo a sair",
          "Lista por vetor: elementos válidos ocupam índices 0..n-1"
        ],
        "destaque": "Se uma função viola a invariante, todas as chamadas seguintes falham em cascata."
      },
      "erroComum": "Incrementar o índice antes de verificar o limite invade memória vizinha silenciosamente em C.",
      "clips": [
        {
          "speech": "Toda estrutura de dados depende de invariantes, que são promessas verdadeiras entre uma chamada e outra. Na pilha em vetor, topo menos um significa vazia e topo igual ao limite menos um significa cheia. Se você esquecer de atualizar um índice auxiliar ou invadir o vetor, toda a sequência corrompe.",
          "durationSeconds": 20,
          "avatarLive": true,
          "audio": "audio/s09-c1.mp3",
          "words": "audio/s09-c1.words.json",
          "card": {
            "titulo": "Invariantes Obrigatórias",
            "itens": [
              "topo == -1 (vazia)",
              "Limites do vetor",
              "Integridade de dados"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "O que é uma invariante?",
              "nota": "Contrato mantido entre chamadas",
              "item": 0
            },
            {
              "t": 6.9,
              "pose": "point",
              "text": "Sinais de vazia e cheia",
              "nota": "topo == -1 vs MAX - 1",
              "item": 1
            },
            {
              "t": 13.8,
              "pose": "think",
              "text": "Em C não há trava automática",
              "nota": "Checar antes de gravar",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 20
    },
    {
      "id": "s10",
      "fase": "conceito",
      "title": "Pseudocódigo das operações principais",
      "layout": "codigo",
      "body": "Módulo 4 · Lógica central em alto nível (base do material)",
      "visual": {
        "linguagem": "pseudocodigo",
        "trecho": "// 1. Lista: acesso direto por índice\ncompras <- [\"Maçã\", \"Pão\", \"Leite\"]\nescreva compras[1]   // \"Pão\"\n\n// 2. Pilha (LIFO): entra e sai no topo\nempilhar(pilha, \"Prato 1\")\nempilhar(pilha, \"Prato 2\")\nlavar <- desempilhar(pilha) // \"Prato 2\"\n\n// 3. Fila (FIFO): entra no fim, sai no início\nentrar_na_fila(fila, \"João\")\nentrar_na_fila(fila, \"Maria\")\natender <- sair_da_fila(fila) // \"João\""
      },
      "clips": [
        {
          "speech": "Observe os três pseudocódigos reunidos aqui para enxergar o contrato de entrada e saída. Na lista pedimos o índice um e obtemos pão. Na pilha empilhamos dois pratos e desempilhar devolve o segundo. Já na fila, João e Maria entram em sequência, mas quem sai para atendimento é João.",
          "durationSeconds": 18,
          "avatarLive": true,
          "audio": "audio/s10-c1.mp3",
          "words": "audio/s10-c1.words.json",
          "card": {
            "titulo": "Contrato em Pseudocódigo",
            "itens": [
              "Lista[1] -> Pão",
              "Pop -> Prato 2",
              "Dequeue -> João"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Lista: leitura direta por índice",
              "nota": "compras[1] retorna \"Pão\"",
              "item": 0,
              "linhas": [
                1,
                3
              ]
            },
            {
              "t": 6.2,
              "pose": "point",
              "text": "Pilha: último a entrar retorna",
              "nota": "desempilhar devolve \"Prato 2\"",
              "item": 1,
              "linhas": [
                5,
                8
              ]
            },
            {
              "t": 12.3,
              "pose": "wave",
              "text": "Fila: ordem de chegada mantida",
              "nota": "sair_da_fila atende \"João\"",
              "item": 2,
              "linhas": [
                10,
                13
              ]
            }
          ]
        }
      ],
      "durationSeconds": 18
    },
    {
      "id": "s11",
      "fase": "exemplo",
      "title": "Estratégia passo a passo das operações",
      "layout": "processo",
      "body": "Módulo 4 · Fluxo lógico padrão de entrada, processamento e saída",
      "visual": {
        "etapas": [
          {
            "titulo": "1. Validar pré-condição",
            "detalhe": "Garantir ponteiro não nulo e espaço livre (inserção) ou ao menos um elemento (remoção)."
          },
          {
            "titulo": "2. Localizar ponto de operação",
            "detalhe": "Índice i na Lista, topo na Pilha, fim ou início na Fila."
          },
          {
            "titulo": "3. Transferir ou deslocar dado",
            "detalhe": "Gravar novo valor ou copiar o item removido para a variável de retorno."
          },
          {
            "titulo": "4. Atualizar estado e invariante",
            "detalhe": "Ajustar topo, inicio, fim ou tamanho n mantendo a consistência."
          }
        ]
      },
      "clips": [
        {
          "speech": "Antes de escrever código em C, siga sempre esse roteiro em quatro etapas. Primeiro valide a pré-condição de entrada, depois ache a extremidade certa, transfira o dado e só por último atualize os índices. Trocar a ordem entre gravar o valor e mover o índice é uma fonte clássica de bugs.",
          "durationSeconds": 18,
          "avatarLive": true,
          "audio": "audio/s11-c1.mp3",
          "words": "audio/s11-c1.words.json",
          "card": {
            "titulo": "Fluxo em 4 Etapas",
            "itens": [
              "1. Validar entrada",
              "2. Achar ponta",
              "3-4. Gravar e atualizar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Nunca pule a pré-condição",
              "nota": "Checar NULL, cheia ou vazia",
              "item": 0
            },
            {
              "t": 6.2,
              "pose": "point",
              "text": "Escolha certa da extremidade",
              "nota": "i na Lista · topo · início/fim",
              "item": 1
            },
            {
              "t": 12.4,
              "pose": "wave",
              "text": "Atenção à ordem de atualização",
              "nota": "Preservar invariante ao sair",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 18
    },
    {
      "id": "s12",
      "fase": "conceito",
      "title": "Casos especiais: Overflow e Underflow",
      "layout": "mito-realidade",
      "body": "Módulo 4 · Tratamento obrigatório de bordas",
      "visual": {
        "afirmacao": "Se uma pilha ou fila está vazia, chamar desempilhar() devolve zero automaticamente sem problemas em C.",
        "mito": true,
        "dica": "Pense no que existe dentro de um vetor recém-alocado quando topo vale -1.",
        "explicacao": "Mito! Ler dados[-1] em C acessa memória inválida (underflow), gera comportamento indefinido e confunde o valor zero com erro."
      },
      "erroComum": "Usar zero como código de erro impede saber se zero era um dado legítimo ou falha na remoção.",
      "clips": [
        {
          "speech": "Um cuidado decisivo em algoritmos lineares são os casos especiais de borda. Tentar inserir em estrutura cheia causa overflow, e tentar remover da estrutura vazia causa underflow. Em C, acessar índice menos um lê lixo fora do vetor, por isso nossas funções devem retornar um código de sucesso separado do dado.",
          "durationSeconds": 21,
          "avatarLive": true,
          "audio": "audio/s12-c1.mp3",
          "words": "audio/s12-c1.words.json",
          "card": {
            "titulo": "Casos Especiais",
            "itens": [
              "Overflow (cheia)",
              "Underflow (vazia)",
              "Status bool/int"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "As duas armadilhas de borda",
              "nota": "Estrutura cheia ou vazia",
              "item": 0
            },
            {
              "t": 7,
              "pose": "point",
              "text": "Índice -1 é comportamento indefinido",
              "nota": "Nunca ler dados[-1] em C",
              "item": 1
            },
            {
              "t": 14.1,
              "pose": "wave",
              "text": "Separe dado de status",
              "nota": "Retorne 1 (ok) ou 0 (erro)",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 21
    },
    {
      "id": "s13",
      "fase": "exemplo",
      "title": "Struct da Pilha e empilhar em C",
      "layout": "codigo",
      "body": "Módulo 5 · Implementação técnica com verificação de limite",
      "visual": {
        "linguagem": "c",
        "trecho": "#define MAX 100\ntypedef struct {\n  int dados[MAX];\n  int topo;\n} Pilha;\n\nvoid inicializar(Pilha *p) { p->topo = -1; }\n\nint empilhar(Pilha *p, int valor) {\n  if (!p || p->topo >= MAX - 1) return 0;\n  p->dados[++(p->topo)] = valor;\n  return 1;\n}"
      },
      "clips": [
        {
          "speech": "Vamos traduzir a pilha para a linguagem C. A struct agrupa o vetor de dados e o inteiro topo, que nasce em menos um para sinalizar pilha vazia. Na função empilhar, verificamos antes se o ponteiro não é nul e se ainda cabe mais um item. Só então pré-incrementamos topo e gravamos o valor.",
          "durationSeconds": 19,
          "avatarLive": true,
          "audio": "audio/s13-c1.mp3",
          "words": "audio/s13-c1.words.json",
          "card": {
            "titulo": "Código C · Pilha e Push",
            "itens": [
              "struct Pilha",
              "topo = -1",
              "Checar antes"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Campos da struct Pilha",
              "nota": "Vetor dados[MAX] + int topo",
              "item": 0,
              "linhas": [
                1,
                5
              ]
            },
            {
              "t": 6.5,
              "pose": "point",
              "text": "Estado inicial seguro",
              "nota": "p->topo = -1 indica vazia",
              "item": 1,
              "linhas": [
                7,
                7
              ]
            },
            {
              "t": 13.1,
              "pose": "think",
              "text": "Proteção contra overflow",
              "nota": "Pré-incrementa após validar",
              "item": 2,
              "linhas": [
                9,
                13
              ]
            }
          ]
        }
      ],
      "durationSeconds": 19
    },
    {
      "id": "s14",
      "fase": "exemplo",
      "title": "Desempilhar com segurança em C",
      "layout": "codigo",
      "body": "Módulo 5 · Parâmetro de saída por ponteiro e checagem de underflow",
      "visual": {
        "linguagem": "c",
        "trecho": "int desempilhar(Pilha *p, int *saida) {\n  if (!p || !saida || p->topo < 0) {\n    return 0; /* falha: NULL ou vazia */\n  }\n  *saida = p->dados[(p->topo)--];\n  return 1;\n}"
      },
      "clips": [
        {
          "speech": "Repare neste truque profissional de C ao desempilhar: em vez de misturar valor com código de erro, passamos o ponteiro saída para receber o elemento removido. A função retorna zero se o ponteiro for nul ou a pilha estiver vazia, e só decrementa topo depois de copiar o item com segurança.",
          "durationSeconds": 18,
          "avatarLive": true,
          "audio": "audio/s14-c1.mp3",
          "words": "audio/s14-c1.words.json",
          "card": {
            "titulo": "Código C · Pop Defensivo",
            "itens": [
              "Ponteiro *saida",
              "Guarda underflow",
              "Pós-decremento"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Parâmetro de saída *saida",
              "nota": "Separa valor retornado de erro",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 6.2,
              "pose": "think",
              "text": "Três travas na mesma linha",
              "nota": "!p || !saida || topo < 0",
              "item": 1,
              "linhas": [
                2,
                4
              ]
            },
            {
              "t": 12.5,
              "pose": "wave",
              "text": "Copia e depois decrementa",
              "nota": "(p->topo)-- preserva a ordem",
              "item": 2,
              "linhas": [
                5,
                6
              ]
            }
          ]
        }
      ],
      "durationSeconds": 18
    },
    {
      "id": "s15",
      "fase": "exemplo",
      "title": "Fila circular com módulo em C",
      "layout": "codigo",
      "body": "Módulo 5 · Reaproveitamento circular evita desperdício no vetor",
      "visual": {
        "linguagem": "c",
        "trecho": "typedef struct {\n  int dados[MAX];\n  int inicio, fim, qtd;\n} Fila;\n\nint entrar(Fila *f, int v) {\n  if (!f || f->qtd == MAX) return 0;\n  f->dados[f->fim] = v;\n  f->fim = (f->fim + 1) % MAX;\n  f->qtd++;\n  return 1;\n}"
      },
      "erroComum": "Usar apenas fim++ sem módulo esgota o vetor mesmo com posições livres deixadas no início.",
      "clips": [
        {
          "speech": "Se você apenas somar um em fim toda vez que alguém entra na fila, o vetor acaba ficando preso no final mesmo com vagas livres no começo. A solução padrão em C é a fila circular usando o resto da divisão por MAX, somada ao contador quantidade para saber exatamente quando a fila encheu.",
          "durationSeconds": 18,
          "avatarLive": true,
          "audio": "audio/s15-c1.mp3",
          "words": "audio/s15-c1.words.json",
          "card": {
            "titulo": "Código C · Fila Circular",
            "itens": [
              "inicio, fim, qtd",
              "Módulo % MAX",
              "Reuso de espaço"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Três inteiros de controle",
              "nota": "inicio, fim e contador qtd",
              "item": 0,
              "linhas": [
                1,
                4
              ]
            },
            {
              "t": 6,
              "pose": "think",
              "text": "Cheia quando qtd == MAX",
              "nota": "Sem ambiguidade com vazia",
              "item": 1,
              "linhas": [
                6,
                7
              ]
            },
            {
              "t": 12,
              "pose": "wave",
              "text": "A volta circular com % MAX",
              "nota": "Volta ao índice zero ao fim",
              "item": 2,
              "linhas": [
                8,
                11
              ]
            }
          ]
        }
      ],
      "durationSeconds": 18
    },
    {
      "id": "s16",
      "fase": "exemplo",
      "title": "Rastreamento progressivo: Pilha de Pratos",
      "layout": "exemplo-resolvido",
      "body": "Módulo 6 · Execução manual do estado inicial ao estado final",
      "visual": {
        "problema": "Rastrear pilha = [] após empilhar(\"Prato 1\"), empilhar(\"Prato 2\") e desempilhar().",
        "passos": [
          {
            "titulo": "Inicial · topo = -1",
            "detalhe": "Pilha vazia: dados = [ ]",
            "resultado": "nenhum item"
          },
          {
            "titulo": "Passo 1 · empilhar(\"Prato 1\")",
            "detalhe": "topo passa a 0 · dados[0] = \"Prato 1\"",
            "resultado": "[\"Prato 1\"]"
          },
          {
            "titulo": "Passo 2 · empilhar(\"Prato 2\")",
            "detalhe": "topo passa a 1 · dados[1] = \"Prato 2\"",
            "resultado": "[\"Prato 1\", \"Prato 2\"]"
          },
          {
            "titulo": "Passo 3 · lavar <- desempilhar()",
            "detalhe": "Lê dados[1] e topo volta para 0",
            "resultado": "sai \"Prato 2\""
          }
        ],
        "resultado": "lavar recebe \"Prato 2\" e a pilha termina com [\"Prato 1\"] no topo 0."
      },
      "clips": [
        {
          "speech": "Vamos acompanhar na mão como cada operação altera a pilha passo a passo. Partimos do topo em menos um, inserimos o Prato um no índice zero e depois o Prato dois no índice um. Quando chamamos desempilhar, retiramos o Prato dois e o topo recua novamente para o índice zero.",
          "durationSeconds": 20,
          "avatarLive": true,
          "audio": "audio/s16-c1.mp3",
          "words": "audio/s16-c1.words.json",
          "card": {
            "titulo": "Trace · Pilha (LIFO)",
            "itens": [
              "Inicial: topo = -1",
              "Push 1 e 2",
              "Pop -> Prato 2"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Estado inicial: topo = -1",
              "nota": "Vetor sem elementos válidos",
              "item": 0
            },
            {
              "t": 6.7,
              "pose": "point",
              "text": "Duas inserções sobem o topo",
              "nota": "Prato 1 (0) -> Prato 2 (1)",
              "item": 1
            },
            {
              "t": 13.4,
              "pose": "wave",
              "text": "Remoção retorna Prato 2",
              "nota": "topo volta para o índice 0",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 20
    },
    {
      "id": "s17",
      "fase": "exemplo",
      "title": "Rastreamento visual: Fila de Banco (FIFO)",
      "layout": "diagrama",
      "body": "Módulo 6 · Estado inicial, estados intermediários e estado final",
      "visual": {
        "figura": "img/trace-fila-banco.svg",
        "legenda": "João chega primeiro, Maria vai para o fim, e sair_da_fila() atende João deixando Maria no início."
      },
      "clips": [
        {
          "speech": "Agora observe a fila do banco em quatro quadros claros. No estado inicial a fila está vazia. João chega primeiro e assume a frente; Maria chega depois e entra no final, atrás de João. Ao chamar sair da fila, João é atendido e Maria passa a ser a primeira da fila.",
          "durationSeconds": 19,
          "avatarLive": true,
          "audio": "audio/s17-c1.mp3",
          "words": "audio/s17-c1.words.json",
          "card": {
            "titulo": "Trace Visual · Fila",
            "itens": [
              "1. Vazia",
              "2-3. João e Maria",
              "4. Atende João"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Quadro 1: fila vazia",
              "nota": "inicio=0, fim=0, qtd=0",
              "item": 0
            },
            {
              "t": 6.5,
              "pose": "point",
              "text": "Quadros 2 e 3: chegadas",
              "nota": "João na frente, Maria atrás",
              "item": 1
            },
            {
              "t": 12.9,
              "pose": "wave",
              "text": "Quadro 4: atendimento FIFO",
              "nota": "João sai, Maria assume início",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 19
    },
    {
      "id": "s18",
      "fase": "pratica",
      "title": "Teste de conhecimento: qual estrutura escolher?",
      "layout": "quiz",
      "body": "Módulo 6 · Demonstração interativa de encerramento",
      "visual": {
        "pergunta": "Em um sistema de atendimento ao cliente para uma loja, onde quem chegou primeiro deve ser atendido primeiro, qual estrutura você deve usar?",
        "opcoes": [
          {
            "texto": "Lista",
            "correta": false,
            "feedback": "A Lista permite inserir e remover em qualquer índice, mas não garante ordem automática de chegada."
          },
          {
            "texto": "Pilha (LIFO)",
            "correta": false,
            "feedback": "Na Pilha (LIFO), o último cliente a chegar seria atendido primeiro!"
          },
          {
            "texto": "Fila (FIFO)",
            "correta": true,
            "feedback": "Correto! A Fila segue o princípio FIFO: o primeiro a entrar é o primeiro a sair."
          }
        ],
        "dica": "Pense em qual regra garante que o último a chegar não passe na frente do primeiro.",
        "explicacao": "A Fila (FIFO) insere novos clientes no fim e atende sempre quem está no início."
      },
      "clips": [
        {
          "speech": "Para fechar a nossa aula com prática, leia o problema da loja e escolha a opção correta aí na tela. Eu vou pausar agora esperando a sua resposta.",
          "durationSeconds": 9,
          "pausa": true,
          "avatarLive": true,
          "audio": "audio/s18-c1.mp3",
          "words": "audio/s18-c1.words.json",
          "card": {
            "titulo": "Desafio Interativo",
            "itens": [
              "Leia o cenário",
              "Escolha a regra",
              "Pausa ativa"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Sua vez de decidir!",
              "nota": "Atendimento por ordem de chegada",
              "item": 0
            },
            {
              "t": 6.4,
              "pose": "think",
              "text": "Pausa para sua resposta",
              "nota": "Clique em uma das três opções",
              "item": 2
            }
          ]
        },
        {
          "speech": "Resposta certa: Fila, com disciplina FIFO. Assim cada novo cliente entra no final e quem espera há mais tempo no início é sempre atendido primeiro. Excelente trabalho e até o próximo tópico!",
          "durationSeconds": 14,
          "avatarLive": true,
          "audio": "audio/s18-c2.mp3",
          "words": "audio/s18-c2.words.json",
          "card": {
            "titulo": "Gabarito Comentado",
            "itens": [
              "Fila (FIFO)",
              "Entra no fim",
              "Sai no início"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Resposta: Fila (FIFO)!",
              "nota": "Primeiro a entrar sai primeiro",
              "item": 0
            },
            {
              "t": 9.3,
              "pose": "point",
              "text": "Justiça garantida pela estrutura",
              "nota": "Fim recebe · início atende",
              "item": 1
            }
          ]
        }
      ],
      "motivoClipeExtra": "Atividade interativa: Clipe 1 pausa no desafio e Clipe 2 comenta a resposta após o aluno responder.",
      "durationSeconds": 23
    }
  ]
}
```
