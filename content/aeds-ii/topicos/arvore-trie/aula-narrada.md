```aula-narrada
{
  "tema": "Árvore Trie",
  "config": {
    "personagem": "Professor AEDS 2",
    "arquitetura": "avatarLive",
    "maxSlides": 30,
    "charsPorSegundo": 14.5,
    "glossarioPronuncia": {
      "AEDS 2": "AEDS dois",
      "Trie": "trai",
      "O(m)": "ó de eme",
      "σ": "sigma"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "Como sugerir palavras enquanto você digita?",
      "layout": "gancho",
      "body": "Módulo 1 · O problema dos prefixos",
      "visual": {
        "cenario": "Autocompletar, corretor ortográfico e roteador precisam de mais do que saber se uma chave existe: precisam achar rápido todas as chaves que começam com um prefixo.",
        "objetivos": [
          "Representar palavras por seus prefixos",
          "Inserir, buscar e remover chaves",
          "Comparar a Trie com outras estruturas de busca"
        ]
      },
      "conexao": {
        "texto": "Uma árvore binária de busca compara chaves inteiras e uma tabela hash não preserva a relação entre chaves parecidas."
      },
      "clips": [
        {
          "speech": "Quando você digita cas no buscador, ele já sugere casa e caso. Para isso, não basta saber se uma palavra existe. É preciso achar rápido todas as palavras que começam com um prefixo.",
          "durationSeconds": 13,
          "direction": "warm smile, welcoming",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 1 · O problema",
            "itens": [
              "Autocompletar",
              "Prefixos",
              "Busca rápida"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Sugestões enquanto você digita",
              "nota": "cas → casa, caso",
              "item": 0
            },
            {
              "t": 4.46,
              "pose": "think",
              "text": "Existir não basta",
              "nota": "Achar tudo que começa igual",
              "item": 1
            },
            {
              "t": 8.22,
              "pose": "point",
              "text": "Busca guiada pelo prefixo",
              "nota": "Rapidez mesmo com muitas palavras",
              "item": 2
            }
          ],
          "audio": "audio/s01-c1.mp3",
          "words": "audio/s01-c1.words.json"
        }
      ],
      "durationSeconds": 13
    },
    {
      "id": "s02",
      "fase": "previo",
      "title": "Objetivos desta aula sobre Trie",
      "layout": "abertura",
      "body": "Módulo 1 · Árvore Trie em AEDS 2",
      "visual": {
        "topicos": [
          "Explicar por que a Trie é uma árvore de prefixos",
          "Representar um conjunto de palavras em uma Trie",
          "Executar inserção, busca, prefixo e remoção",
          "Analisar custos e comparar com outras estruturas"
        ]
      },
      "conexao": {
        "texto": "Retoma as árvores de AEDS I; a Trie compacta prepara as árvores Patricia e Radix."
      },
      "clips": [
        {
          "speech": "Nesta aula de AEDS dois, você vai entender por que a trai é chamada de árvore de prefixos, montar uma com palavras reais, executar as operações passo a passo e analisar o custo de cada uma.",
          "durationSeconds": 12,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 1 · Objetivos",
            "itens": [
              "Prefixos",
              "Operações",
              "Custo"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Árvore de prefixos",
              "nota": "Palavras com o mesmo início",
              "item": 0
            },
            {
              "t": 7.58,
              "pose": "point",
              "text": "Inserir, buscar e remover",
              "nota": "Passo a passo, letra por letra",
              "item": 1
            },
            {
              "t": 9.82,
              "pose": "think",
              "text": "Quanto custa cada operação?",
              "nota": "Tempo e memória",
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
      "title": "Trie: árvore de busca digital",
      "layout": "definicao",
      "body": "Módulo 2 · Definição e terminologia",
      "visual": {
        "termo": "Trie (de re**trie**val, recuperação)",
        "definicao": "Árvore de busca digital que percorre a chave caractere por caractere; o caminho da raiz até um nó forma um prefixo.",
        "exemplo": "`casa`, `caso` e `cama` compartilham o caminho do prefixo `ca`.",
        "contraexemplo": "Guardar a chave inteira em cada nó e compará-la por completo, como numa árvore binária de busca."
      },
      "glossario": {
        "Prefixo": "Sequência inicial de caracteres de uma chave.",
        "Aresta": "Ligação entre nós, rotulada com um caractere do alfabeto.",
        "Fim de palavra": "Marca do nó cujo caminho forma uma chave armazenada.",
        "Alfabeto (σ)": "Conjunto de símbolos possíveis; aqui, as 26 letras de a a z."
      },
      "clips": [
        {
          "speech": "O nome vem do inglês retrieval, que significa recuperação. Em vez de comparar a chave inteira, a trai lê um caractere por vez. A chave não fica dentro do nó: ela é o caminho percorrido.",
          "durationSeconds": 14,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Definição",
            "itens": [
              "Retrieval",
              "Caractere a caractere",
              "Chave = caminho"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Trie vem de retrieval",
              "nota": "Recuperação de informação",
              "item": 0
            },
            {
              "t": 4.3,
              "pose": "point",
              "text": "Um caractere por vez",
              "nota": "Nada de comparar a chave inteira",
              "item": 1
            },
            {
              "t": 9.1,
              "pose": "think",
              "text": "A posição define a chave",
              "nota": "Ela é o caminho, não o conteúdo",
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
      "fase": "conceito",
      "title": "Quatro regras que definem a Trie",
      "layout": "conceito",
      "body": "Módulo 2 · Princípios e propriedades",
      "visual": {
        "pontos": [
          "A raiz representa a cadeia vazia",
          "Cada aresta corresponde a um caractere do alfabeto",
          "O caminho da raiz até um nó forma um prefixo",
          "A marca de fim de palavra indica uma chave armazenada"
        ]
      },
      "clips": [
        {
          "speech": "Tudo começa na raiz, que representa a cadeia vazia. Cada aresta acrescenta um caractere, então descer na árvore é ler a chave. A marca de fim de palavra diz quais desses caminhos são chaves de verdade.",
          "durationSeconds": 14,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Propriedades",
            "itens": [
              "Raiz vazia",
              "Aresta = letra",
              "Marca de fim"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Raiz: cadeia vazia",
              "nota": "Ponto de partida de toda chave",
              "item": 0
            },
            {
              "t": 3.9,
              "pose": "point",
              "text": "Descer é ler a chave",
              "nota": "Cada aresta soma um caractere",
              "item": 1
            },
            {
              "t": 8.94,
              "pose": "think",
              "text": "Quais caminhos são chaves?",
              "nota": "A marca de fim responde",
              "item": 2
            }
          ],
          "audio": "audio/s04-c1.mp3",
          "words": "audio/s04-c1.words.json"
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s05",
      "fase": "conceito",
      "title": "Prefixo não é palavra",
      "layout": "mito-realidade",
      "body": "Módulo 2 · Por que marcar o fim da palavra",
      "visual": {
        "afirmacao": "Inserimos `carro`. Como o caminho c → a → r existe, `car` também está na Trie.",
        "mito": true,
        "dica": "O caminho existir é suficiente para concluir que a chave foi armazenada?",
        "explicacao": "O caminho de `car` é só um prefixo de `carro`. `car` só é chave se o nó do `r` tiver a marca de fim de palavra."
      },
      "motivoClipeExtra": "Atividade interativa: Clipe 1 pausa no desafio e Clipe 2 comenta a resposta após o aluno responder.",
      "clips": [
        {
          "speech": "Veja a afirmação na tela. Inserimos carro, e o caminho cê, á, erre existe. Então car também está na árvore? Decida se é mito ou realidade. Vou pausar esperando você.",
          "durationSeconds": 15,
          "direction": "looks expectantly at the camera, encouraging smile",
          "pausa": true,
          "avatarLive": true,
          "focus": {
            "mostrar": "afirmação e opções"
          },
          "card": {
            "titulo": "Mito ou realidade?",
            "itens": [
              "Leia a afirmação",
              "Caminho existe?",
              "Pausa ativa"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Mito ou realidade?",
              "nota": "carro foi inserida; e car?",
              "item": 0
            },
            {
              "t": 7.18,
              "pose": "think",
              "text": "O caminho basta?",
              "nota": "Pense na marca de fim",
              "item": 1
            },
            {
              "t": 12.62,
              "pose": "rest",
              "text": "Pausa para sua resposta",
              "nota": "Clique em Mito ou Realidade",
              "item": 2
            }
          ],
          "audio": "audio/s05-c1.mp3",
          "words": "audio/s05-c1.words.json"
        },
        {
          "speech": "É mito. O caminho de car está no meio de carro, mas só a marca de fim de palavra no nó do erre transforma esse prefixo em chave. Se depois inserirmos car, basta marcar esse nó.",
          "durationSeconds": 13,
          "direction": "satisfied smile, confident tone",
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "Gabarito comentado",
            "itens": [
              "Mito",
              "Prefixo ≠ chave",
              "Marcar o nó"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "É mito!",
              "nota": "Caminho existente não é chave",
              "item": 0
            },
            {
              "t": 3.58,
              "pose": "point",
              "text": "A marca faz a chave",
              "nota": "Marca de fim no nó do r",
              "item": 1
            },
            {
              "t": 8.7,
              "pose": "point",
              "text": "Inserir car é só marcar",
              "nota": "Nenhum nó novo é criado",
              "item": 2
            }
          ],
          "audio": "audio/s05-c2.mp3",
          "words": "audio/s05-c2.words.json"
        }
      ],
      "durationSeconds": 28
    },
    {
      "id": "s06",
      "fase": "conceito",
      "title": "Variações da Trie",
      "layout": "tabela",
      "body": "Módulo 2 · Classificações e variações",
      "visual": {
        "colunas": [
          "Variação",
          "Ideia",
          "Quando usar"
        ],
        "linhas": [
          [
            "Lista ou mapa de filhos",
            "Guarda só os filhos existentes",
            "Alfabetos grandes"
          ],
          [
            "Compacta (Patricia/Radix)",
            "Funde cadeias de filho único",
            "Ramos longos sem bifurcação"
          ],
          [
            "Ternária de busca",
            "Filhos menor, igual e maior",
            "Equilíbrio espaço e tempo"
          ],
          [
            "Árvore de sufixos",
            "Trie compacta dos sufixos",
            "Casamento de padrões"
          ]
        ]
      },
      "clips": [
        {
          "speech": "A versão com vetor de ponteiros é a mais direta, mas não é a única. Se o alfabeto é grande, guarde só os filhos que existem. Se há caminhos longos sem bifurcação, a trai compacta funde esses nós em uma única aresta.",
          "durationSeconds": 15,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Variações",
            "itens": [
              "Mapa de filhos",
              "Trie compacta",
              "Ternária e sufixos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Vetor não é a única opção",
              "nota": "Cada variação resolve um custo",
              "item": 0,
              "linhas": [
                1,
                4
              ]
            },
            {
              "t": 4.62,
              "pose": "point",
              "text": "Alfabeto grande",
              "nota": "Guardar só os filhos existentes",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 9.02,
              "pose": "think",
              "text": "Trie compacta",
              "nota": "Base das árvores Patricia e Radix",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            }
          ],
          "audio": "audio/s06-c1.mp3",
          "words": "audio/s06-c1.words.json"
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s07",
      "fase": "conceito",
      "title": "Notação usada na análise",
      "layout": "conceito",
      "body": "Módulo 2 · Representação matemática",
      "visual": {
        "pontos": [
          "m: tamanho da chave consultada",
          "n: número de chaves armazenadas",
          "σ (sigma): tamanho do alfabeto",
          "N: total de nós da Trie"
        ]
      },
      "clips": [
        {
          "speech": "Vamos fixar quatro símbolos. Eme é o tamanho da chave, ene é quantas chaves estão guardadas, sigma é o tamanho do alfabeto e ene maiúsculo é o total de nós. Fique de olho: o tempo depende de eme, e não de ene.",
          "durationSeconds": 16,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Notação",
            "itens": [
              "m e n",
              "σ e N",
              "Tempo depende de m"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Quatro símbolos",
              "nota": "m, n, σ e N",
              "item": 0
            },
            {
              "t": 6.5,
              "pose": "point",
              "text": "Alfabeto e total de nós",
              "nota": "σ = 26 letras; N = nós",
              "item": 1
            },
            {
              "t": 11.02,
              "pose": "think",
              "text": "O tempo depende de m",
              "nota": "Não do número de chaves",
              "item": 2
            }
          ],
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json"
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s08",
      "fase": "conceito",
      "title": "Cinco palavras, um prefixo compartilhado",
      "layout": "diagrama",
      "body": "Módulo 3 · casa, caso, cama, cao e dia",
      "visual": {
        "figura": "img/trie-exemplo.svg",
        "legenda": "Trie com casa, caso, cama, cao e dia: nós vermelhos com contorno duplo marcam fim de palavra; os azuis são só prefixo."
      },
      "clips": [
        {
          "speech": "Siga o diagrama a partir da raiz. O ramo cê, á aparece uma única vez e serve a quatro palavras: casa, caso, cama e cão, escrita sem acento. Os nós vermelhos com contorno duplo marcam o fim de cada palavra.",
          "durationSeconds": 16,
          "direction": "glances briefly to the side as if looking at the slide",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 3 · Estrutura",
            "itens": [
              "Raiz",
              "Prefixo ca",
              "Nós de fim"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Comece pela raiz",
              "nota": "Ela representa a cadeia vazia",
              "item": 0
            },
            {
              "t": 2.7,
              "pose": "point",
              "text": "ca guardado uma vez",
              "nota": "Compartilhado por quatro palavras",
              "item": 1
            },
            {
              "t": 11.1,
              "pose": "think",
              "text": "Vermelho = fim de palavra",
              "nota": "Azul = apenas prefixo",
              "item": 2
            }
          ],
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json"
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s09",
      "fase": "conceito",
      "title": "O que deve continuar verdadeiro",
      "layout": "conceito",
      "body": "Módulo 3 · Invariantes após cada operação",
      "visual": {
        "pontos": [
          "Cada nó tem no máximo um filho por letra",
          "Toda chave termina em um nó com fim de palavra",
          "Prefixos comuns aparecem uma única vez",
          "Não sobra nó sem marca e sem filhos"
        ]
      },
      "erroComum": "Esquecer de marcar o fim ao inserir faz a palavra existir só como prefixo: a busca devolve falso.",
      "clips": [
        {
          "speech": "Depois de qualquer inserção ou remoção, estas regras precisam valer. Repare na última: se sobrar um nó sem marca e sem filhos, ele só ocupa memória. É por isso que a remoção limpa o caminho na volta.",
          "durationSeconds": 14,
          "direction": "serious, careful tone, leans slightly toward the camera",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 3 · Invariantes",
            "itens": [
              "Um filho por letra",
              "Chave marcada",
              "Sem nós inúteis"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Regras após cada operação",
              "nota": "Inserção e remoção preservam",
              "item": 0
            },
            {
              "t": 4.86,
              "pose": "think",
              "text": "Nó sem marca e sem filho",
              "nota": "Só desperdiça memória",
              "item": 2
            },
            {
              "t": 10.54,
              "pose": "point",
              "text": "A remoção limpa na volta",
              "nota": "Libera os nós que sobraram",
              "item": 2
            }
          ],
          "audio": "audio/s09-c1.mp3",
          "words": "audio/s09-c1.words.json"
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s10",
      "fase": "conceito",
      "title": "Estratégia: descer pela chave",
      "layout": "conceito",
      "body": "Módulo 4 · Ideia central e contrato das operações",
      "visual": {
        "pontos": [
          "Entrada: a raiz e a chave",
          "Processamento: um passo por caractere, de cima para baixo",
          "Saída: o nó final, ou falha quando falta um filho",
          "Nenhuma comparação com outras chaves"
        ]
      },
      "clips": [
        {
          "speech": "Todas as operações seguem a mesma ideia. Comece na raiz e, para cada caractere, desça pelo filho daquela letra. Não há comparação com outras chaves: a própria letra diz para onde ir.",
          "durationSeconds": 14,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Estratégia",
            "itens": [
              "Entrada",
              "Descida",
              "Sem comparações"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Uma ideia para tudo",
              "nota": "Raiz e chave como entrada",
              "item": 0
            },
            {
              "t": 3.1,
              "pose": "point",
              "text": "Um caractere por passo",
              "nota": "Desce pelo filho da letra",
              "item": 1
            },
            {
              "t": 8.38,
              "pose": "think",
              "text": "A letra escolhe o caminho",
              "nota": "Nenhuma comparação de chaves",
              "item": 2
            }
          ],
          "audio": "audio/s10-c1.mp3",
          "words": "audio/s10-c1.words.json"
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s11",
      "fase": "conceito",
      "title": "Inserção passo a passo",
      "layout": "processo",
      "body": "Módulo 4 · Criar só o que ainda não existe",
      "visual": {
        "etapas": [
          {
            "titulo": "Começar na raiz",
            "detalhe": "Ela representa a cadeia vazia"
          },
          {
            "titulo": "Seguir a letra",
            "detalhe": "Cada caractere escolhe um filho"
          },
          {
            "titulo": "Criar se faltar",
            "detalhe": "Se o filho não existe, cria um nó novo; se existe, é reaproveitado"
          },
          {
            "titulo": "Descer e marcar o fim",
            "detalhe": "Ao acabar a palavra, o último nó recebe a marca de fim"
          }
        ]
      },
      "clips": [
        {
          "speech": "Para inserir, desça letra por letra. Se o filho daquela letra já existe, ele é reaproveitado; se não existe, crie um nó novo. Quando a palavra acabar, marque o último nó como fim de palavra.",
          "durationSeconds": 14,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Inserção",
            "itens": [
              "Descer",
              "Criar se faltar",
              "Marcar fim"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Desça letra por letra",
              "nota": "Começando na raiz",
              "item": 0
            },
            {
              "t": 3.02,
              "pose": "point",
              "text": "Reaproveita ou cria",
              "nota": "Filho ausente vira nó novo",
              "item": 1
            },
            {
              "t": 9.26,
              "pose": "wave",
              "text": "Último nó recebe a marca",
              "nota": "Marca de fim de palavra",
              "item": 2
            }
          ],
          "audio": "audio/s11-c1.mp3",
          "words": "audio/s11-c1.words.json"
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s12",
      "fase": "conceito",
      "title": "Busca e busca por prefixo",
      "layout": "processo",
      "body": "Módulo 4 · O mesmo caminho, duas respostas",
      "visual": {
        "etapas": [
          {
            "titulo": "Começar na raiz",
            "detalhe": "Percorrer a chave caractere por caractere"
          },
          {
            "titulo": "Faltou um filho?",
            "detalhe": "O caminho acabou: a resposta é falso"
          },
          {
            "titulo": "Busca exata",
            "detalhe": "No fim da chave, exige a marca de fim"
          },
          {
            "titulo": "Busca por prefixo",
            "detalhe": "No fim do prefixo, basta o caminho existir"
          }
        ]
      },
      "clips": [
        {
          "speech": "A busca percorre o mesmo caminho da inserção, mas não cria nada. Se faltar o filho de alguma letra, a resposta é falso. No fim, a busca exata exige a marca de fim de palavra, enquanto a busca por prefixo só precisa que o caminho exista.",
          "durationSeconds": 16,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Busca",
            "itens": [
              "Mesmo caminho",
              "Filho ausente",
              "Marca × caminho"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Mesmo caminho, sem criar",
              "nota": "Só leitura dos ponteiros",
              "item": 0
            },
            {
              "t": 4.46,
              "pose": "think",
              "text": "Filho ausente encerra",
              "nota": "A chave não está na Trie",
              "item": 1
            },
            {
              "t": 8.46,
              "pose": "point",
              "text": "Busca exata × por prefixo",
              "nota": "Exige marca × basta o caminho",
              "item": 2
            }
          ],
          "audio": "audio/s12-c1.mp3",
          "words": "audio/s12-c1.words.json"
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s13",
      "fase": "conceito",
      "title": "Remoção limpa o caminho na volta",
      "layout": "processo",
      "body": "Módulo 4 · Desmarcar e liberar nós inúteis",
      "visual": {
        "etapas": [
          {
            "titulo": "Descer até o fim da palavra",
            "detalhe": "Recursão de um nível por caractere"
          },
          {
            "titulo": "Desmarcar o fim",
            "detalhe": "Se o nó não estava marcado, nada a remover"
          },
          {
            "titulo": "Liberar na volta",
            "detalhe": "Nó sem marca e sem filhos sai da árvore"
          },
          {
            "titulo": "Parar",
            "detalhe": "Em um nó com marca de fim ou com outros filhos"
          }
        ]
      },
      "clips": [
        {
          "speech": "A remoção é recursiva. Ela desce até o fim da palavra e tira a marca. Na volta da recursão, cada nó que ficou sem marca e sem filhos é liberado. A limpeza para no primeiro nó que ainda é útil.",
          "durationSeconds": 15,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Remoção",
            "itens": [
              "Descer",
              "Desmarcar",
              "Liberar e parar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Remoção recursiva",
              "nota": "Desce um nível por caractere",
              "item": 0
            },
            {
              "t": 2.22,
              "pose": "point",
              "text": "Tira a marca de fim",
              "nota": "A palavra deixa de existir",
              "item": 1
            },
            {
              "t": 5.5,
              "pose": "think",
              "text": "Libera os nós inúteis",
              "nota": "Para no primeiro nó útil",
              "item": 2
            }
          ],
          "audio": "audio/s13-c1.mp3",
          "words": "audio/s13-c1.words.json"
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s14",
      "fase": "conceito",
      "title": "Casos especiais das operações",
      "layout": "conceito",
      "body": "Módulo 4 · Tratamento de casos especiais",
      "visual": {
        "pontos": [
          "Chave ausente: falta um filho no caminho",
          "Prefixo sem marca: a busca exata falha",
          "Remover chave inexistente: nada muda",
          "Remover prefixo de outra chave: só desmarca"
        ]
      },
      "erroComum": "O alfabeto da aula tem só as letras de a a z: acentos precisam ser tratados antes, como `cão`, guardada como `cao`.",
      "clips": [
        {
          "speech": "Teste sempre estes casos. Uma chave ausente esbarra num filho que não existe. Um prefixo sem marca não é chave. E remover sol quando solo existe só tira a marca, porque o nó ainda leva a outra palavra.",
          "durationSeconds": 16,
          "direction": "serious, careful tone, leans slightly toward the camera",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Casos especiais",
            "itens": [
              "Chave ausente",
              "Prefixo sem marca",
              "Remoção parcial"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Casos de borda",
              "nota": "Confira antes de confiar no resultado",
              "item": 0
            },
            {
              "t": 2.46,
              "pose": "point",
              "text": "Ausente ou só prefixo",
              "nota": "Ambos devolvem falso",
              "item": 1
            },
            {
              "t": 7.98,
              "pose": "point",
              "text": "Remover sol com solo",
              "nota": "Só desmarca; o nó continua",
              "item": 2
            }
          ],
          "audio": "audio/s14-c1.mp3",
          "words": "audio/s14-c1.words.json"
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s15",
      "fase": "exemplo",
      "title": "Inserindo sol, solo e sal",
      "layout": "exemplo-resolvido",
      "body": "Módulo 5 · Execução manual a partir da Trie vazia",
      "visual": {
        "problema": "Inserir `sol`, `solo` e `sal`, nessa ordem, em uma Trie que só tem a raiz.",
        "passos": [
          {
            "titulo": "sol",
            "detalhe": "Cria s, o e l; marca l",
            "resultado": "3 nós novos"
          },
          {
            "titulo": "solo",
            "detalhe": "Reaproveita s, o, l; cria o; marca o",
            "resultado": "1 nó novo"
          },
          {
            "titulo": "sal",
            "detalhe": "Reaproveita s; cria a e l; marca l",
            "resultado": "2 nós novos e um ramo novo"
          }
        ],
        "resultado": "O prefixo `s` é guardado uma vez, e `so` é compartilhado por `sol` e `solo`."
      },
      "clips": [
        {
          "speech": "Começamos só com a raiz. Sol cria três nós. Solo reaproveita o caminho inteiro de sol e cria apenas um nó. Já sal reaproveita o esse e abre um ramo novo a partir dele.",
          "durationSeconds": 13,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 5 · Inserções",
            "itens": [
              "sol",
              "solo",
              "sal"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "sol: três nós novos",
              "nota": "s, o e l; o l recebe a marca",
              "item": 0
            },
            {
              "t": 4.62,
              "pose": "point",
              "text": "solo: só um nó novo",
              "nota": "Caminho de sol reaproveitado",
              "item": 1
            },
            {
              "t": 8.86,
              "pose": "wave",
              "text": "sal: um ramo novo",
              "nota": "Bifurca a partir do s",
              "item": 2
            }
          ],
          "audio": "audio/s15-c1.mp3",
          "words": "audio/s15-c1.words.json"
        }
      ],
      "durationSeconds": 13
    },
    {
      "id": "s16",
      "fase": "exemplo",
      "title": "Removendo solo e depois sal",
      "layout": "exemplo-resolvido",
      "body": "Módulo 5 · Rastreamento do estado da Trie",
      "visual": {
        "problema": "Partindo da Trie com `sol`, `solo` e `sal`, remover `solo` e depois `sal`.",
        "passos": [
          {
            "titulo": "remover solo",
            "detalhe": "Desmarca o último o; ele não tem filhos e é liberado",
            "resultado": "Para no l: ele marca sol"
          },
          {
            "titulo": "remover sal",
            "detalhe": "Desmarca e libera o l; o a ficou sem marca e sem filhos e também é liberado",
            "resultado": "Para no s: ele ainda leva a sol"
          }
        ],
        "resultado": "Resta apenas `sol`: raiz → s → o → l, com o l marcado."
      },
      "clips": [
        {
          "speech": "Ao remover solo, o último o perde a marca e é liberado, mas a limpeza para no ele, que marca sol. Ao remover sal, saem o ele e o á. A limpeza para no esse, porque ele ainda leva a sol.",
          "durationSeconds": 14,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 5 · Remoções",
            "itens": [
              "remover solo",
              "remover sal",
              "Resta sol"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Remover solo",
              "nota": "Libera o último o",
              "item": 0
            },
            {
              "t": 3.66,
              "pose": "think",
              "text": "Para em nó marcado",
              "nota": "O l ainda é fim de sol",
              "item": 0
            },
            {
              "t": 6.78,
              "pose": "point",
              "text": "Remover sal",
              "nota": "Libera l e a; para no s",
              "item": 1
            }
          ],
          "audio": "audio/s16-c1.mp3",
          "words": "audio/s16-c1.words.json"
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s17",
      "fase": "pratica",
      "title": "Qual é o resultado da busca?",
      "layout": "quiz",
      "body": "Módulo 5 · Verificação: busca × busca por prefixo",
      "visual": {
        "pergunta": "A Trie contém `sol`, `solo` e `sal`. A busca exata e a busca por prefixo encontram `so`?",
        "opcoes": [
          {
            "texto": "Sim e sim",
            "correta": false,
            "feedback": "O caminho de `so` existe, mas o nó do `o` não marca fim de palavra."
          },
          {
            "texto": "Não e sim",
            "correta": true,
            "feedback": "Isso! `so` é só prefixo: a busca exata exige a marca, a por prefixo não."
          },
          {
            "texto": "Não e não",
            "correta": false,
            "feedback": "A busca por prefixo só precisa que o caminho exista, e `so` existe."
          }
        ],
        "dica": "Uma das buscas exige a marca de fim; a outra só precisa do caminho.",
        "explicacao": "A busca exata exige a marca de fim no último nó; a busca por prefixo só precisa que o caminho exista."
      },
      "motivoClipeExtra": "Atividade interativa: Clipe 1 pausa no desafio e Clipe 2 comenta a resposta após o aluno responder.",
      "clips": [
        {
          "speech": "Hora de testar. Com sol, solo e sal na árvore, a busca exata e a busca por prefixo encontram só? Escolha uma alternativa. Vou pausar esperando você.",
          "durationSeconds": 13,
          "direction": "looks expectantly at the camera, encouraging smile",
          "pausa": true,
          "avatarLive": true,
          "focus": {
            "mostrar": "pergunta e opções"
          },
          "card": {
            "titulo": "Desafio · Busca",
            "itens": [
              "Busca exata",
              "Busca por prefixo",
              "Pausa ativa"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Sua vez de responder!",
              "nota": "Trie com sol, solo e sal",
              "item": 0
            },
            {
              "t": 3.98,
              "pose": "think",
              "text": "Marca ou caminho?",
              "nota": "Busca exata × por prefixo",
              "item": 1
            },
            {
              "t": 9.98,
              "pose": "rest",
              "text": "Pausa para sua resposta",
              "nota": "Clique em uma alternativa",
              "item": 2
            }
          ],
          "audio": "audio/s17-c1.mp3",
          "words": "audio/s17-c1.words.json"
        },
        {
          "speech": "A resposta é não e sim. O caminho esse, ó existe, por isso a busca por prefixo encontra só. Mas o nó do ó não tem a marca de fim, então só não é palavra e a busca exata falha.",
          "durationSeconds": 13,
          "direction": "satisfied smile, confident tone",
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "Gabarito comentado",
            "itens": [
              "Não e sim",
              "Caminho existe",
              "Sem marca"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Resposta: não e sim",
              "nota": "Prefixo existe, palavra não",
              "item": 0
            },
            {
              "t": 2.14,
              "pose": "point",
              "text": "Por prefixo: encontra",
              "nota": "O caminho s → o existe",
              "item": 1
            },
            {
              "t": 7.26,
              "pose": "point",
              "text": "Busca exata: falha",
              "nota": "O nó do o não tem marca",
              "item": 2
            }
          ],
          "audio": "audio/s17-c2.mp3",
          "words": "audio/s17-c2.words.json"
        }
      ],
      "durationSeconds": 26
    },
    {
      "id": "s18",
      "fase": "conceito",
      "title": "Custo depende da chave, não da quantidade",
      "layout": "tabela",
      "body": "Análise de complexidade · m chave, n chaves, σ alfabeto, N nós",
      "visual": {
        "colunas": [
          "Operação",
          "Custo",
          "Observação"
        ],
        "linhas": [
          [
            "Inserção",
            "O(m)",
            "Um passo por caractere"
          ],
          [
            "Busca",
            "O(m)",
            "Não depende de n"
          ],
          [
            "Busca por prefixo",
            "O(m)",
            "Só verifica se o prefixo existe"
          ],
          [
            "Remoção",
            "O(m · σ)",
            "O(m) com contador de filhos"
          ],
          [
            "Espaço",
            "O(N · σ)",
            "σ ponteiros por nó"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Inserção, busca e busca por prefixo custam ó de eme, não importa quantas chaves existam. A remoção chega a ó de eme vezes sigma, porque confere os filhos de cada nó. O preço está no espaço: cada nó reserva sigma ponteiros, mesmo usando um ou dois.",
          "durationSeconds": 18,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Complexidade",
            "itens": [
              "Tempo O(m)",
              "Remoção",
              "Espaço"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Tempo: ó de m",
              "nota": "Independe do número de chaves",
              "item": 0,
              "linhas": [
                1,
                3
              ]
            },
            {
              "t": 6.46,
              "pose": "think",
              "text": "Remoção: O(m · σ)",
              "nota": "Confere os σ filhos de cada nó",
              "item": 1,
              "linhas": [
                4,
                4
              ]
            },
            {
              "t": 11.9,
              "pose": "think",
              "text": "Espaço: O(N · σ)",
              "nota": "Ponteiros reservados e vazios",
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
      "durationSeconds": 18
    },
    {
      "id": "s19",
      "fase": "conceito",
      "title": "Trie, árvore balanceada ou hash?",
      "layout": "comparativo",
      "body": "Comparação com outras estruturas de busca",
      "visual": {
        "colunas": [
          "Estrutura",
          "Busca exata",
          "Prefixo",
          "Espaço"
        ],
        "linhas": [
          [
            "Árvore binária balanceada",
            "O(m · log n)",
            "Com percurso",
            "Baixo"
          ],
          [
            "Tabela hash",
            "O(m) em média",
            "Não suporta",
            "Médio"
          ],
          [
            "Trie",
            "O(m) no pior caso",
            "O(m) até o prefixo",
            "Alto"
          ]
        ]
      },
      "clips": [
        {
          "speech": "A árvore balanceada faz log de ene comparações, e cada uma pode custar eme. A hash é rápida em média, mas não sabe nada sobre prefixos. A trai garante ó de eme no pior caso e ainda lista em ordem alfabética, pagando com memória.",
          "durationSeconds": 16,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Comparação",
            "itens": [
              "Balanceada",
              "Hash",
              "Trie"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Balanceada: O(m · log n)",
              "nota": "log n comparações de custo m",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 5.5,
              "pose": "think",
              "text": "Hash ignora prefixos",
              "nota": "Rápida só para chave exata",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 10.06,
              "pose": "point",
              "text": "Trie: O(m) no pior caso",
              "nota": "Prefixos e ordem; mais memória",
              "item": 2,
              "linhas": [
                3,
                3
              ]
            }
          ],
          "audio": "audio/s19-c1.mp3",
          "words": "audio/s19-c1.words.json"
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s20",
      "fase": "exemplo",
      "title": "Aplicações da Trie",
      "layout": "aplicacao",
      "body": "Aplicações e cenários reais",
      "visual": {
        "itens": [
          {
            "nome": "Autocompletar",
            "detalhe": "Buscadores, teclados de celular e IDEs"
          },
          {
            "nome": "Corretores ortográficos",
            "detalhe": "Verificam palavras e sugerem alternativas"
          },
          {
            "nome": "Roteamento IP",
            "detalhe": "Maior prefixo comum entre endereço e rotas"
          },
          {
            "nome": "Compressão e padrões",
            "detalhe": "Dicionário do LZW, árvores de sufixos e Aho-Corasick"
          }
        ]
      },
      "clips": [
        {
          "speech": "No autocompletar, você desce até o nó do prefixo e lista as palavras abaixo dele. Esse passo extra depende de quantas palavras começam com o prefixo. A mesma ideia aparece em corretores, roteadores e compressão.",
          "durationSeconds": 15,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Aplicações",
            "itens": [
              "Autocompletar",
              "Corretores",
              "Roteadores"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Autocompletar",
              "nota": "Descer até o prefixo e listar",
              "item": 0
            },
            {
              "t": 5.5,
              "pose": "think",
              "text": "Listar tem custo extra",
              "nota": "Depende das palavras abaixo",
              "item": 0
            },
            {
              "t": 10.14,
              "pose": "wave",
              "text": "Corretores e roteadores",
              "nota": "Também compressão e padrões",
              "item": 2
            }
          ],
          "audio": "audio/s20-c1.mp3",
          "words": "audio/s20-c1.words.json"
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s21",
      "fase": "exemplo",
      "title": "Roteamento IP: maior prefixo comum",
      "layout": "exemplo-resolvido",
      "body": "Aplicações · Trie binária com endereços de 4 bits",
      "visual": {
        "problema": "Rotas: vazia→A, `1`→B, `10`→C, `101`→D, `01`→E, `0110`→F. Para qual saída vai o endereço `1011`?",
        "passos": [
          {
            "titulo": "Raiz",
            "detalhe": "Rota vazia: lembrar A"
          },
          {
            "titulo": "Bits 1 e 0",
            "detalhe": "Nós 1 e 10: lembrar B, depois C"
          },
          {
            "titulo": "Bit 1",
            "detalhe": "Nó 101: lembrar D"
          },
          {
            "titulo": "Bit 1",
            "detalhe": "Não existe nó 1011: o caminho acabou"
          }
        ],
        "resultado": "A última rota vista foi D: o maior prefixo comum é `101`."
      },
      "clips": [
        {
          "speech": "No roteador, o alfabeto tem só zero e um, e cada nó de fim guarda uma saída. Descemos pelos bits do endereço lembrando a última rota vista. Para um zero um um, a última rota antes do caminho acabar é D.",
          "durationSeconds": 15,
          "direction": "glances briefly to the side as if looking at the slide",
          "avatarLive": true,
          "card": {
            "titulo": "Roteamento IP",
            "itens": [
              "Alfabeto 0 e 1",
              "Última rota",
              "Saída D"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Trie binária",
              "nota": "Cada nó de fim guarda a saída",
              "item": 0
            },
            {
              "t": 5.58,
              "pose": "think",
              "text": "Lembrar a última rota",
              "nota": "Maior prefixo = mais específico",
              "item": 1
            },
            {
              "t": 10.14,
              "pose": "wave",
              "text": "1011 sai por D",
              "nota": "Prefixo 101 é o mais longo",
              "item": 2
            }
          ],
          "audio": "audio/s21-c1.mp3",
          "words": "audio/s21-c1.words.json"
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s22",
      "fase": "sintese",
      "title": "Quatro ideias para levar",
      "layout": "recap",
      "body": "Síntese da aula",
      "visual": {
        "cartoes": [
          {
            "frente": "O que guarda a chave na Trie?",
            "verso": "O caminho da raiz até o nó, não o conteúdo do nó."
          },
          {
            "frente": "Para que serve a marca de fim?",
            "verso": "Distinguir uma chave armazenada de um simples prefixo."
          },
          {
            "frente": "Quanto custa buscar?",
            "verso": "O(m): depende do tamanho da chave, não do número de chaves."
          },
          {
            "frente": "Qual é o ponto fraco?",
            "verso": "Espaço: cada nó reserva σ ponteiros."
          }
        ]
      },
      "clips": [
        {
          "speech": "Para fechar: na trai, a chave é o caminho; a marca de fim separa palavra de prefixo; o tempo depende só do tamanho da chave; e o preço é memória. Vire os cartões para revisar. Bom estudo!",
          "durationSeconds": 14,
          "direction": "satisfied smile, confident tone, slow nod on the key word",
          "avatarLive": true,
          "card": {
            "titulo": "Síntese · Trie",
            "itens": [
              "Chave = caminho",
              "Marca de fim",
              "Tempo × espaço"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A chave é o caminho",
              "nota": "Prefixos compartilhados",
              "item": 0
            },
            {
              "t": 2.94,
              "pose": "point",
              "text": "A marca separa",
              "nota": "Palavra × prefixo",
              "item": 1
            },
            {
              "t": 5.5,
              "pose": "wave",
              "text": "O(m), pagando em memória",
              "nota": "Vire os cartões para revisar",
              "item": 2
            }
          ],
          "audio": "audio/s22-c1.mp3",
          "words": "audio/s22-c1.words.json"
        }
      ],
      "durationSeconds": 14
    }
  ]
}
```
