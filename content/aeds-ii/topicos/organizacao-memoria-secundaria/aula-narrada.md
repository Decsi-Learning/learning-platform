```aula-narrada
{
  "tema": "Organização dos Dados em Memória Secundária",
  "config": {
    "personagem": "Professor AEDS 2",
    "arquitetura": "avatarLive",
    "maxSlides": 30,
    "charsPorSegundo": 14.5,
    "glossarioPronuncia": {
      "AEDS 2": "AEDS dois",
      "bytes": "baites",
      "buffer": "bâfer",
      "buffers": "bâfers",
      "HDDs": "agadêdês",
      "HDD": "agadêdê",
      "SSDs": "éssi éssi dês",
      "SSD": "éssi éssi dê",
      "seek": "síque",
      "NULL": "nul",
      "sizeof": "sáize óf",
      "setvbuf": "séte vê bâf",
      "fwrite": "éfe ráite",
      "fclose": "éfe clôuz",
      "Bfr": "bê éfe érre",
      "KB": "quilobaites",
      "MB": "megabaites"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "Por que a memória secundária muda tudo?",
      "layout": "gancho",
      "body": "Módulo 1 · Da memória RAM para o armazenamento persistente em disco",
      "visual": {
        "cenario": "Um programa em AEDS 1 roda tudo na RAM em dezenas de nanossegundos. Ao gravar grandes volumes em HDD ou SSD, o gargalo muda completamente.",
        "palpite": {
          "pergunta": "Quando os dados estão em disco, o que costuma dominar o tempo total de execução?",
          "opcoes": [
            {
              "texto": "A quantidade de comparações aritméticas feitas dentro da CPU",
              "feedback": "A CPU executa milhões de instruções enquanto espera uma única leitura de disco."
            },
            {
              "texto": "O número de acessos físicos a blocos de disco (operações de E/S)",
              "correta": true,
              "feedback": "Isso mesmo! Em memória secundária, cada acesso a bloco leva micro ou milissegundos — ordens de grandeza acima da RAM."
            }
          ],
          "dica": "Compare nanossegundos na RAM com milissegundos no disco."
        }
      },
      "clips": [
        {
          "speech": "Na memória principal, tudo acontece em dezenas de nanossegundos. Mas, quando o programa precisa guardar dados em disco para não perdê-los, o jogo muda. O que realmente pesa no tempo total? Dê o seu palpite na tela antes de continuar.",
          "durationSeconds": 17,
          "pausa": true,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 1 · Contexto",
            "itens": [
              "RAM rápida",
              "Persistência em disco",
              "Seu palpite"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Da RAM ao disco persistente",
              "nota": "O que muda em AEDS 2?",
              "item": 0
            },
            {
              "t": 5.36,
              "pose": "point",
              "text": "Dados sobrevivem ao término",
              "nota": "Uso de HDD e SSD",
              "item": 1
            },
            {
              "t": 13.52,
              "pose": "think",
              "text": "Qual é o verdadeiro gargalo?",
              "nota": "Responda para continuar",
              "item": 2
            }
          ],
          "audio": "audio/s01-c1.mp3",
          "words": "audio/s01-c1.words.json"
        },
        {
          "speech": "O gargalo dominante são os acessos a blocos de disco, chamados de operações de entrada e saída. Enquanto o disco entrega um único bloco, o processador poderia executar milhões de instruções na memória RAM.",
          "durationSeconds": 14,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 1 · Resposta",
            "itens": [
              "Gargalo de E/S",
              "Milhões de ciclos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "O gargalo é a E/S em disco",
              "nota": "Acessos a blocos dominam",
              "item": 0
            },
            {
              "t": 6.56,
              "pose": "think",
              "text": "10 ms = milhões de ciclos",
              "nota": "CPU espera o hardware",
              "item": 1
            }
          ],
          "audio": "audio/s01-c2.mp3",
          "words": "audio/s01-c2.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: o clipe 1 pausa no palpite e o clipe 2 explica o gargalo de E/S.",
      "durationSeconds": 31
    },
    {
      "id": "s02",
      "fase": "previo",
      "title": "O que você vai dominar hoje",
      "layout": "abertura",
      "body": "Módulo 1 · Objetivos desta aula de Memória Secundária",
      "visual": {
        "topicos": [
          "Comparar a hierarquia de memória e a métrica de E/S",
          "Distinguir disco magnético (HDD) e estado sólido (SSD)",
          "Calcular tempo de busca, latência rotacional e transferência",
          "Calcular Fator de Bloco, fragmentação interna e buffer em C"
        ]
      },
      "conexao": {
        "texto": "Base para o Tópico 2 (Arquivos) e Tópico 3 (Acesso Sequencial e Randômico)."
      },
      "clips": [
        {
          "speech": "Hoje você vai entender a escala entre memória RAM e disco, comparar agadêdês e éssi éssi dês por dentro e calcular o custo real de uma leitura. Depois, vamos empacotar registros em blocos com o Fator de Bloco e controlar o bâfer diretamente em linguagem C.",
          "durationSeconds": 16,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 1 · Objetivos",
            "itens": [
              "Hierarquia e E/S",
              "HDD e SSD",
              "Fator de Bloco e C"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Escala RAM × disco",
              "nota": "Por que E/S manda no tempo",
              "item": 0
            },
            {
              "t": 3.28,
              "pose": "point",
              "text": "Hardware: HDD × SSD",
              "nota": "Unidade mínima em blocos",
              "item": 1
            },
            {
              "t": 8.48,
              "pose": "think",
              "text": "Fator de Bloco e buffer em C",
              "nota": "Menos acessos físicos ao disco",
              "item": 2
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
      "title": "A escala da hierarquia de memória",
      "layout": "tabela",
      "body": "Módulo 2 · Quanto mais perto da CPU, mais rápido e volátil",
      "visual": {
        "colunas": [
          "Nível",
          "Tempo típico",
          "Volatilidade",
          "Transferência"
        ],
        "linhas": [
          [
            "Registradores",
            "< 1 ns",
            "Volátil",
            "Palavra (4–8 B)"
          ],
          [
            "Cache (L1–L3)",
            "1 a 15 ns",
            "Volátil",
            "Linha (64 B)"
          ],
          [
            "RAM (DRAM)",
            "50 a 100 ns",
            "Volátil",
            "Palavra / linha"
          ],
          [
            "SSD (Flash NAND)",
            "20 a 100 µs",
            "Não volátil",
            "Página (4–16 KB)"
          ],
          [
            "HDD (Magnético)",
            "5 a 12 ms",
            "Não volátil",
            "Bloco (512 B–4 KB)"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Olhe a tabela de cima para baixo. Registradores, cache e memória RAM operam em nanossegundos, mas apagam quando falta energia. Na memória secundária os dados persistem, porém um éssi éssi dê leva microssegundos e um agadêdê mecânico leva milissegundos. Além disso, eles sempre transferem blocos ou páginas inteiras.",
          "durationSeconds": 22,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Hierarquia",
            "itens": [
              "Nanossegundos (RAM)",
              "Micro e milissegundos",
              "Blocos inteiros"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Topo: nanossegundos e volátil",
              "nota": "Registradores, cache e RAM",
              "item": 0,
              "linhas": [
                1,
                3
              ]
            },
            {
              "t": 9.2,
              "pose": "point",
              "text": "Base: persistente e mais lenta",
              "nota": "SSD em µs; HDD em ms",
              "item": 1,
              "linhas": [
                4,
                5
              ]
            },
            {
              "t": 17.12,
              "pose": "think",
              "text": "Transferência em blocos",
              "nota": "4 KB a 16 KB por operação",
              "item": 2,
              "linhas": [
                4,
                5
              ]
            }
          ],
          "audio": "audio/s03-c1.mp3",
          "words": "audio/s03-c1.words.json"
        }
      ],
      "durationSeconds": 22
    },
    {
      "id": "s04",
      "fase": "conceito",
      "title": "O custo dominante das operações de E/S",
      "layout": "definicao",
      "body": "Módulo 2 · Em AEDS 2, reduzir acessos a blocos vale mais que CPU",
      "visual": {
        "termo": "Operação de E/S (Entrada e Saída em Bloco)",
        "definicao": "Transferência física de pelo menos um bloco ou página entre a memória secundária e a memória RAM. Um acesso de 10 ms equivale a 10.000.000 ns.",
        "exemplo": "Um algoritmo que faz o dobro de comparações na RAM, mas metade das leituras em disco, termina muito antes.",
        "contraexemplo": "Otimizar três somas na RAM ignorando que o código lê o mesmo arquivo do disco dez vezes."
      },
      "clips": [
        {
          "speech": "Dez milissegundos parecem pouco no relógio humano, mas equivalem a dez milhões de nanossegundos. Enquanto um bloco vem do disco, a CPU poderia fazer milhões de operações em RAM. Por isso, em AEDS dois, a regra de projeto é economizar leituras e escritas de blocos.",
          "durationSeconds": 19,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Métrica E/S",
            "itens": [
              "10 ms = 10M ns",
              "Prioridade em AEDS 2"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "10 ms = 10.000.000 ns",
              "nota": "Abismo de velocidade",
              "item": 0
            },
            {
              "t": 12.08,
              "pose": "think",
              "text": "Economize acessos a blocos",
              "nota": "Regra central de AEDS 2",
              "item": 1
            }
          ],
          "audio": "audio/s04-c1.mp3",
          "words": "audio/s04-c1.words.json"
        }
      ],
      "durationSeconds": 19
    },
    {
      "id": "s05",
      "fase": "conceito",
      "title": "Como funciona um SSD Flash NAND",
      "layout": "definicao",
      "body": "Módulo 2 · Sem partes móveis, mas ainda organizado em páginas e blocos",
      "visual": {
        "termo": "SSD — Páginas, Erase Blocks e FTL",
        "definicao": "Armazena bits eletronicamente em páginas (4 a 16 KB) agrupadas em blocos de apagamento. Pela regra erase-before-write, a controladora FTL remapeia escritas para páginas livres.",
        "exemplo": "Ao alterar um registro, a FTL grava a nova página livre e atualiza o mapa lógico-físico, distribuindo o desgaste.",
        "contraexemplo": "Achar que o SSD grava 1 único byte isolado direto no lugar antigo sem usar páginas nem FTL."
      },
      "clips": [
        {
          "speech": "O éssi éssi dê troca pratos e motores por células eletrônicas de memória Flash. Mesmo sem partes móveis, ele também trabalha em fatias chamadas páginas, de quatro a dezesseis quilobaites. Como não pode sobrescrever uma página ocupada sem apagar o bloco inteiro antes, uma controladora interna remapeia as escritas para páginas livres.",
          "durationSeconds": 22,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · SSD NAND",
            "itens": [
              "Sem partes móveis",
              "Páginas de 4–16 KB",
              "FTL e erase-before-write"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "rest",
              "text": "Armazenamento eletrônico",
              "nota": "Sem braço nem prato giratório",
              "item": 0
            },
            {
              "t": 7.2,
              "pose": "point",
              "text": "Unidade mínima: página",
              "nota": "De 4 KB a 16 KB",
              "item": 1
            },
            {
              "t": 12.48,
              "pose": "think",
              "text": "Erase-before-write e FTL",
              "nota": "Remapeia para páginas livres",
              "item": 2
            }
          ],
          "audio": "audio/s05-c1.mp3",
          "words": "audio/s05-c1.words.json"
        }
      ],
      "durationSeconds": 22
    },
    {
      "id": "s06",
      "fase": "conceito",
      "title": "HDD e SSD lado a lado",
      "layout": "comparativo",
      "body": "Módulo 2 · Ambos obrigam o software a pensar em blocos e localidade",
      "visual": {
        "colunas": [
          "Característica",
          "HDD (Magnético)",
          "SSD (Flash NAND)"
        ],
        "linhas": [
          [
            "Mecanismo",
            "Pratos + braço mecânico",
            "Células eletrônicas"
          ],
          [
            "Unidade de E/S",
            "Setor / bloco (512 B–4 KB)",
            "Página (4–16 KB)"
          ],
          [
            "Aleatório × sequencial",
            "Sequencial evita seek",
            "Sequencial dá mais banda"
          ],
          [
            "Sobrescrita",
            "Direta no setor",
            "Indireta via FTL"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Compare os dois dispositivos. O agadêdê depende de movimento mecânico e sofre muito com saltos aleatórios. O éssi éssi dê é bem mais rápido em acessos aleatórios, mas também rende mais em sequencial e ainda exige páginas inteiras. Nos dois mundos, ler um baite custa o mesmo que ler um bloco.",
          "durationSeconds": 20,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Comparativo",
            "itens": [
              "HDD: mecânico",
              "SSD: páginas + FTL",
              "Mesma lição de bloco"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "HDD sofre com saltos",
              "nota": "Braço mecânico + rotação",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 7.76,
              "pose": "point",
              "text": "SSD: rápido, mas em páginas",
              "nota": "Largura de banda melhor em seq.",
              "item": 1,
              "linhas": [
                2,
                3
              ]
            },
            {
              "t": 15.92,
              "pose": "think",
              "text": "1 byte custa 1 bloco inteiro",
              "nota": "Agrupar registros compensa sempre",
              "item": 2,
              "linhas": [
                2,
                4
              ]
            }
          ],
          "audio": "audio/s06-c1.mp3",
          "words": "audio/s06-c1.words.json"
        }
      ],
      "durationSeconds": 20
    },
    {
      "id": "s07",
      "fase": "conceito",
      "title": "Anatomia física do disco rígido",
      "layout": "diagrama",
      "body": "Módulo 3 · Pratos, trilhas, setores, cilindros e braço atuador",
      "visual": {
        "figura": "img/disco-hdd-estrutura.svg",
        "legenda": "À esquerda, trilha e setor no prato; à direita, o cilindro alinha trilhas no mesmo raio em todos os pratos."
      },
      "glossario": {
        "Setor": "Menor unidade física endereçável no disco magnético (512 B ou 4 KB).",
        "Cilindro": "Conjunto de trilhas de mesmo raio em todas as superfícies dos pratos."
      },
      "clips": [
        {
          "speech": "No diagrama à esquerda, veja um prato giratório dividido em anéis chamados trilhas, fatiados em setores de quinhentos e doze baites ou quatro quilobaites. À direita, os vários pratos formam uma pilha sobre o mesmo eixo. O conjunto de trilhas no mesmo raio forma um cilindro: trocar de cabeça dentro do mesmo cilindro não precisa mover o braço atuador.",
          "durationSeconds": 23,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 3 · Anatomia HDD",
            "itens": [
              "Trilhas e setores",
              "Pilha de pratos",
              "Cilindro evita seek"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Trilhas (anéis) e setores",
              "nota": "Setor: menor unidade física",
              "item": 0
            },
            {
              "t": 9.68,
              "pose": "point",
              "text": "Vários pratos no mesmo eixo",
              "nota": "Uma cabeça por superfície",
              "item": 1
            },
            {
              "t": 14.4,
              "pose": "think",
              "text": "Cilindro = mesmo raio",
              "nota": "Alterna cabeça sem mover braço",
              "item": 2
            }
          ],
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json"
        }
      ],
      "durationSeconds": 23
    },
    {
      "id": "s08",
      "fase": "conceito",
      "title": "Hierarquia de dados do byte ao arquivo",
      "layout": "diagrama",
      "body": "Módulo 3 · Como registros lógicos são empacotados em blocos físicos",
      "visual": {
        "figura": "img/hierarquia-dados-bloco.svg",
        "legenda": "Cinco níveis (Byte → Campo → Registro → Bloco → Arquivo) e empacotamento de registros de 120 B em um bloco de 4.096 B."
      },
      "clips": [
        {
          "speech": "Para ligar o programa ao hardware, organizamos os dados em cinco níveis: baites formam campos, campos formam registros, registros são empacotados em blocos físicos e os blocos formam o arquivo. Olhe o bloco à direita: trinta e quatro registros de cento e vinte baites preenchem quase tudo, deixando dezesseis baites de sobra no final.",
          "durationSeconds": 21,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 3 · 5 Níveis",
            "itens": [
              "Byte → Campo → Registro",
              "Bloco → Arquivo",
              "Sobra no bloco"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Escada de 5 níveis",
              "nota": "Do byte isolado ao arquivo",
              "item": 0
            },
            {
              "t": 7.76,
              "pose": "point",
              "text": "Bloco = unidade disco ↔ RAM",
              "nota": "Vários registros por bloco",
              "item": 1
            },
            {
              "t": 12.56,
              "pose": "think",
              "text": "34 × 120 = 4.080 B; sobram 16 B",
              "nota": "Espaço final sem uso",
              "item": 2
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
      "fase": "conceito",
      "title": "Fator de Bloco e fragmentação interna",
      "layout": "conceito",
      "body": "Módulo 3 · Bfr = floor(B / R) na organização não espalhada",
      "visual": {
        "pontos": [
          "Não espalhada (unspanned): cada registro cabe inteiro em 1 bloco",
          "Bfr = floor(B / R) mede quantos registros vêm por leitura de bloco",
          "Fragmentação interna = B - (Bfr × R) bytes ociosos no fim do bloco",
          "Espalhada (spanned): cruza fronteira, mas pode exigir 2 leituras"
        ]
      },
      "clips": [
        {
          "speech": "Quantos registros cabem em um bloco? Dividimos o tamanho do bloco pelo tamanho do registro e pegamos a parte inteira: esse é o Fator de Bloco. Se sobram baites no fim que não cabem mais um registro inteiro, temos fragmentação interna. A organização espalhada aproveita essa sobra partindo o registro entre blocos, mas obriga o disco a ler dois blocos para montar um só registro.",
          "durationSeconds": 25,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 3 · Fator de Bloco",
            "itens": [
              "Bfr = piso de B / R",
              "Fragmentação interna",
              "Spanned × unspanned"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Parte inteira de B / R",
              "nota": "É o Fator de Bloco (Bfr)",
              "item": 0
            },
            {
              "t": 9.68,
              "pose": "point",
              "text": "Sobra = fragmentação interna",
              "nota": "Bytes livres dentro do bloco",
              "item": 1
            },
            {
              "t": 15.68,
              "pose": "think",
              "text": "Spanned pode custar 2 E/S",
              "nota": "Por isso unspanned é o padrão",
              "item": 2
            }
          ],
          "audio": "audio/s09-c1.mp3",
          "words": "audio/s09-c1.words.json"
        }
      ],
      "durationSeconds": 25
    },
    {
      "id": "s10",
      "fase": "conceito",
      "title": "Compactar registros aumenta o Bfr",
      "layout": "conceito",
      "body": "Módulo 3 · Regras práticas de layout antes de escrever código C",
      "visual": {
        "pontos": [
          "Registros menores aumentam Bfr e trazem mais dados por E/S",
          "Em C, use sizeof(Struct) no lugar de somar campos à mão",
          "O compilador pode inserir bytes de padding para alinhamento",
          "Sempre assuma R ≤ B na organização não espalhada padrão"
        ]
      },
      "erroComum": "Calcular offset ou Bfr somando campos manualmente sem sizeof(Struct): o padding quebra o alinhamento em disco.",
      "clips": [
        {
          "speech": "Quanto menor o registro, maior o Fator de Bloco e menos viagens ao disco o seu programa fará para ler o arquivo todo. Na hora de passar isso para a linguagem C, nunca some o tamanho dos campos de cabeça: use sempre sáize óf da estrutura, porque o compilador pode inserir baites extras de alinhamento.",
          "durationSeconds": 19,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 3 · Regras em C",
            "itens": [
              "Menor R → maior Bfr",
              "Sempre usar sizeof()"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Menor R, maior Bfr",
              "nota": "Mais registros por bloco lido",
              "item": 0
            },
            {
              "t": 7.44,
              "pose": "think",
              "text": "Use sizeof(Struct) em C",
              "nota": "Evita erro por padding",
              "item": 1
            }
          ],
          "audio": "audio/s10-c1.mp3",
          "words": "audio/s10-c1.words.json"
        }
      ],
      "durationSeconds": 19
    },
    {
      "id": "s11",
      "fase": "conceito",
      "title": "As três parcelas do acesso no HDD",
      "layout": "processo",
      "body": "Módulo 4 · T_acesso = T_seek + T_rotacional + T_transferência",
      "visual": {
        "etapas": [
          {
            "titulo": "1. Tempo de busca (Seek)",
            "detalhe": "Braço atuador move a cabeça até a trilha certa (3 a 10 ms)."
          },
          {
            "titulo": "2. Latência rotacional",
            "detalhe": "Espera em média meia volta do prato até o setor passar sob a cabeça."
          },
          {
            "titulo": "3. Tempo de transferência",
            "detalhe": "Leitura elétrica dos bytes do bloco na taxa do disco (fração de ms)."
          }
        ]
      },
      "clips": [
        {
          "speech": "Para ler um bloco em um agadêdê, o tempo se divide em três passos. Primeiro, o braço anda até a trilha correta: é o tempo de síque. Segundo, esperamos o prato girar, em média meia volta, até o setor passar embaixo da cabeça. Só no terceiro passo os baites são transferidos pela taxa de leitura, o que leva uma fração minúscula de milissegundo.",
          "durationSeconds": 24,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Modelo de Custo",
            "itens": [
              "1. Seek (braço)",
              "2. Meia rotação",
              "3. Transferência"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "1. Seek: move até a trilha",
              "nota": "Parcela mais cara em saltos",
              "item": 0
            },
            {
              "t": 9.84,
              "pose": "point",
              "text": "2. Latência: meia volta média",
              "nota": "Depende da rotação (RPM)",
              "item": 1
            },
            {
              "t": 16.56,
              "pose": "think",
              "text": "3. Transferência é minúscula",
              "nota": "Menos de 0,1 ms para 4 KB",
              "item": 2
            }
          ],
          "audio": "audio/s11-c1.mp3",
          "words": "audio/s11-c1.words.json"
        }
      ],
      "durationSeconds": 24
    },
    {
      "id": "s12",
      "fase": "conceito",
      "title": "Ler 1 byte evita um bloco?",
      "layout": "mito-realidade",
      "body": "Módulo 4 · Caso especial: unidade mínima de transferência",
      "visual": {
        "afirmacao": "Como quero apenas 1 byte, ler 1 byte do disco é cerca de 4.000 vezes mais rápido do que ler um bloco inteiro de 4 KB.",
        "mito": true,
        "explicacao": "Mito! O hardware transfere no mínimo um bloco ou página inteira. Quase todo o tempo vem do posicionamento (seek e rotação no HDD, ou acesso à página Flash no SSD).",
        "dica": "Lembre qual parte domina o tempo na fórmula de acesso."
      },
      "clips": [
        {
          "speech": "Agora teste um mito muito comum. Leia a frase na tela: pedir só um baite é quatro mil vezes mais rápido do que ler um bloco de quatro quilobaites? Responda na tela e eu explico logo em seguida.",
          "durationSeconds": 14,
          "pausa": true,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Desafio",
            "itens": [
              "Mito ou verdade?",
              "Pausa para responder"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "1 byte é 4000× mais rápido?",
              "nota": "Leia a afirmação na tela",
              "item": 0
            },
            {
              "t": 10.08,
              "pose": "think",
              "text": "Pausa para responder",
              "nota": "Aguardo sua escolha",
              "item": 1
            }
          ],
          "audio": "audio/s12-c1.mp3",
          "words": "audio/s12-c1.words.json"
        },
        {
          "speech": "É mito! O disco nunca busca um único baite isolado: ele traz o bloco inteiro para a memória RAM. E o tempo gasto para posicionar a cabeça ou ler a página é praticamente o mesmo para um baite ou para quatro mil e noventa e seis baites.",
          "durationSeconds": 15,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Correção",
            "itens": [
              "É mito!",
              "Sempre vem 1 bloco",
              "Custo quase igual"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Mito! Vem o bloco inteiro",
              "nota": "Unidade mínima de E/S",
              "item": 0
            },
            {
              "t": 4.4,
              "pose": "point",
              "text": "Mesma viagem para 1 B ou 4 KB",
              "nota": "Aproveite o bloco na RAM",
              "item": 1
            },
            {
              "t": 7.28,
              "pose": "think",
              "text": "Posicionamento domina o custo",
              "nota": "Base da bufferização",
              "item": 2
            }
          ],
          "audio": "audio/s12-c2.mp3",
          "words": "audio/s12-c2.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: o clipe 1 pausa no mito-realidade e o clipe 2 explica a unidade de bloco.",
      "durationSeconds": 29
    },
    {
      "id": "s13",
      "fase": "conceito",
      "title": "Como o buffer em RAM economiza E/S",
      "layout": "processo",
      "body": "Módulo 4 · Bufferização transforma blocos em leituras rápidas na RAM",
      "visual": {
        "etapas": [
          {
            "titulo": "Leitura em bloco",
            "detalhe": "Ao pedir o Registro 0, o sistema carrega o Bloco 0 inteiro para a RAM."
          },
          {
            "titulo": "Próximos Bfr - 1 registros",
            "detalhe": "Atendidos direto do buffer em RAM em nanossegundos, com zero E/S."
          },
          {
            "titulo": "Escrita agrupada",
            "detalhe": "fwrite acumula bytes no buffer até encher 1 bloco ou chamar fflush/fclose."
          }
        ]
      },
      "clips": [
        {
          "speech": "É aqui que o bâfer na memória RAM salva o desempenho. Quando você pede o primeiro registro, o sistema traz o bloco inteiro para a RAM. Os próximos registros daquele bloco são entregues direto da memória, sem nenhuma nova viagem ao disco. Na escrita é o mesmo princípio: os dados se acumulam no bâfer e descem juntos quando ele enche ou ao fechar o arquivo.",
          "durationSeconds": 23,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Buffer em RAM",
            "itens": [
              "Carrega 1 bloco",
              "Bfr - 1 em RAM",
              "Escrita agrupada"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Pedido 0 traz o Bloco 0",
              "nota": "Carregado no buffer em RAM",
              "item": 0
            },
            {
              "t": 8.8,
              "pose": "point",
              "text": "Bfr - 1 acessos sem E/S!",
              "nota": "Nanossegundos na RAM",
              "item": 1
            },
            {
              "t": 15.36,
              "pose": "think",
              "text": "fwrite agrupa no buffer",
              "nota": "Desce no flush ou fclose",
              "item": 2
            }
          ],
          "audio": "audio/s13-c1.mp3",
          "words": "audio/s13-c1.words.json"
        }
      ],
      "durationSeconds": 23
    },
    {
      "id": "s14",
      "fase": "exemplo",
      "title": "Calculando Bfr e blocos em C",
      "layout": "codigo",
      "body": "Módulo 5 · Divisão inteira, módulo e teto sem ponto flutuante",
      "visual": {
        "linguagem": "c",
        "trecho": "#define TAM_BLOCO 4096\ntypedef struct {\n    int   matricula;\n    char  nome[56];\n    float nota;\n} Aluno; /* sizeof = 64 bytes */\n\nsize_t regBytes = sizeof(Aluno);\nsize_t bfr      = TAM_BLOCO / regBytes;\nsize_t sobra    = TAM_BLOCO % regBytes;\nsize_t n        = 1000;\nsize_t blocos   = (n + bfr - 1) / bfr;",
        "explicacao": "(n + bfr - 1) / bfr calcula ceil(n / bfr) usando apenas aritmética inteira exata."
      },
      "clips": [
        {
          "speech": "Vamos traduzir a matemática para código C. Primeiro definimos o bloco de quatro mil e noventa e seis baites e a estrutura Aluno, de sessenta e quatro baites. Dividindo o tamanho do bloco por sáize óf de Aluno, obtemos o Fator de Bloco, e o operador de resto dá a fragmentação interna. Na última linha, somar bê éfe érre menos um antes de dividir calcula o teto exato de blocos sem usar ponto flutuante.",
          "durationSeconds": 27,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 5 · Cálculo em C",
            "itens": [
              "sizeof(Aluno)",
              "bfr e sobra",
              "Teto inteiro"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "TAM_BLOCO e struct Aluno",
              "nota": "Base: 4096 B e 64 B",
              "item": 0,
              "linhas": [
                1,
                6
              ]
            },
            {
              "t": 10.16,
              "pose": "point",
              "text": "Divisão dá bfr; % dá sobra",
              "nota": "64 registros e 0 B de sobra",
              "item": 1,
              "linhas": [
                8,
                10
              ]
            },
            {
              "t": 18.8,
              "pose": "think",
              "text": "(n + bfr - 1) / bfr = ceil",
              "nota": "1000 regs → 16 blocos",
              "item": 2,
              "linhas": [
                11,
                12
              ]
            }
          ],
          "audio": "audio/s14-c1.mp3",
          "words": "audio/s14-c1.words.json"
        }
      ],
      "durationSeconds": 27
    },
    {
      "id": "s15",
      "fase": "exemplo",
      "title": "Configurando buffer de 4 KB em C",
      "layout": "codigo",
      "body": "Módulo 5 · setvbuf(_IOFBF) alinha o buffer da stream ao bloco",
      "visual": {
        "linguagem": "c",
        "trecho": "FILE *fp = fopen(\"turma.bin\", \"wb\");\nif (fp == NULL) return 1;\n\nchar buffer[TAM_BLOCO];\nsetvbuf(fp, buffer, _IOFBF, TAM_BLOCO);\n\nAluno a = { 202601, \"Ana Silva\", 9.2f };\nfwrite(&a, sizeof(Aluno), 1, fp);\nfclose(fp); /* flush obrigatório */",
        "explicacao": "setvbuf com _IOFBF usa um buffer de exatamente 1 bloco; fclose descarrega o buffer para o disco."
      },
      "erroComum": "Encerrar o programa antes de fclose(fp) ou sem fflush(fp): o registro pode permanecer no buffer em RAM e não chegar ao disco.",
      "clips": [
        {
          "speech": "Aqui configuramos o próprio bâfer da abertura binária. Depois de checar se o ponteiro não voltou nul, criamos um vetor do tamanho de um bloco e passamos para séte vê bâf no modo completo. Quando éfe ráite roda, os dados ainda estão na RAM; só o éfe clôuz garante que o bloco desça para o disco antes de o programa encerrar.",
          "durationSeconds": 20,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 5 · setvbuf e fclose",
            "itens": [
              "Checar NULL",
              "setvbuf 4 KB",
              "fwrite + fclose"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Abre \"wb\" e testa NULL",
              "nota": "Proteção antes de usar fp",
              "item": 0,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 6.8,
              "pose": "point",
              "text": "setvbuf com _IOFBF de 4 KB",
              "nota": "Alinha RAM ao bloco físico",
              "item": 1,
              "linhas": [
                4,
                5
              ]
            },
            {
              "t": 11.92,
              "pose": "think",
              "text": "fwrite vai à RAM; fclose grava",
              "nota": "Sem fclose há perda de dados",
              "item": 2,
              "linhas": [
                7,
                9
              ]
            }
          ],
          "audio": "audio/s15-c1.mp3",
          "words": "audio/s15-c1.words.json"
        }
      ],
      "durationSeconds": 20
    },
    {
      "id": "s16",
      "fase": "exemplo",
      "title": "Aleatório versus contíguo em números",
      "layout": "exemplo-resolvido",
      "body": "Módulo 6 · HDD 7.200 RPM, seek médio 6 ms, 150 MB/s, blocos de 4 KB",
      "visual": {
        "problema": "Comparar a leitura de 1.000 blocos de 4 KB (~3,91 MB) em posições aleatórias versus sequência contígua.",
        "passos": [
          {
            "titulo": "1 acesso aleatório",
            "detalhe": "seek (6,0 ms) + 1/2 rotação (4,17 ms) + 4 KB (0,03 ms)",
            "resultado": "10,20 ms por bloco"
          },
          {
            "titulo": "1.000 blocos aleatórios",
            "detalhe": "1.000 × 10,20 ms",
            "resultado": "10,2 segundos"
          },
          {
            "titulo": "1.000 blocos contíguos",
            "detalhe": "1 posicionamento (10,17 ms) + transferência contínua (~26,7 ms)",
            "resultado": "~36,9 milissegundos"
          }
        ],
        "resultado": "Ler blocos contíguos é cerca de 276 vezes mais rápido do que saltos aleatórios no mesmo disco!"
      },
      "clips": [
        {
          "speech": "Vamos colocar números reais no modelo de custo. Em um agadêdê de sete mil e duzentas rotações por minuto, meia volta leva quatro vírgula dezessete milissegundos; somando seis milissegundos de síque e três centésimos de transferência, um bloco aleatório custa dez vírgula dois milissegundos. Para mil blocos espalhados, isso passa de dez segundos.",
          "durationSeconds": 23,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 6 · Aleatório",
            "itens": [
              "1 bloco = 10,2 ms",
              "1.000 = 10,2 s"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Seek + meia volta + 4 KB",
              "nota": "6,0 + 4,17 + 0,03 = 10,20 ms",
              "item": 0
            },
            {
              "t": 18.16,
              "pose": "think",
              "text": "1.000 aleatórios = 10,2 s!",
              "nota": "Cada bloco paga posicionamento",
              "item": 1
            }
          ],
          "audio": "audio/s16-c1.mp3",
          "words": "audio/s16-c1.words.json"
        },
        {
          "speech": "Agora veja os mesmos mil blocos gravados lado a lado. Pagamos o posicionamento inicial uma só vez e transferimos os quase quatro megabaites seguidos: cerca de trinta e sete milissegundos no total. É quase trezentas vezes mais rápido graças à localidade física.",
          "durationSeconds": 18,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 6 · Contíguo",
            "itens": [
              "1 posicionamento",
              "~36,9 ms total",
              "276× mais rápido"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Mesmos 1.000 blocos contíguos",
              "nota": "Só 1 seek + 1 rotação inicial",
              "item": 0
            },
            {
              "t": 9.76,
              "pose": "point",
              "text": "Total cai para ~36,9 ms!",
              "nota": "Transferência contínua na trilha",
              "item": 1
            },
            {
              "t": 12.8,
              "pose": "wave",
              "text": "276× mais rápido",
              "nota": "Poder da localidade física",
              "item": 2
            }
          ],
          "audio": "audio/s16-c2.mp3",
          "words": "audio/s16-c2.words.json"
        }
      ],
      "motivoClipeExtra": "O clipe 1 calcula o custo aleatório; o clipe 2 contrasta com a leitura contígua.",
      "durationSeconds": 41
    },
    {
      "id": "s17",
      "fase": "exemplo",
      "title": "Empacotando 10.000 registros em blocos",
      "layout": "exemplo-resolvido",
      "body": "Módulo 6 · Blocos B = 4.096 B e registros fixos R = 120 B (unspanned)",
      "visual": {
        "problema": "Calcular Bfr, fragmentação interna por bloco e total de blocos para 10.000 registros.",
        "passos": [
          {
            "titulo": "Fator de Bloco (Bfr)",
            "detalhe": "floor(4.096 / 120)",
            "resultado": "34 registros por bloco"
          },
          {
            "titulo": "Fragmentação interna",
            "detalhe": "4.096 - (34 × 120) = 4.096 - 4.080",
            "resultado": "16 bytes ociosos por bloco"
          },
          {
            "titulo": "Total de blocos para 10.000 registros",
            "detalhe": "ceil(10.000 / 34) → 294 cheios (9.996) + 1 com 4 regs",
            "resultado": "295 blocos"
          }
        ],
        "resultado": "Compactar o registro para caber mais por bloco reduz diretamente o total de blocos transferidos."
      },
      "clips": [
        {
          "speech": "Agora um exemplo completo de empacotamento. Com blocos de quatro mil e noventa e seis baites e registros de cento e vinte, dividindo encontramos trinta e quatro registros por bloco. Como trinta e quatro vezes cento e vinte dá quatro mil e oitenta, sobram dezesseis baites sem uso no final de cada bloco cheio.",
          "durationSeconds": 19,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 6 · Bfr e sobra",
            "itens": [
              "Bfr = 34",
              "Sobra = 16 B"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "4.096 ÷ 120 = 34 regs/bloco",
              "nota": "Fator de Bloco inteiro",
              "item": 0
            },
            {
              "t": 11.28,
              "pose": "point",
              "text": "4.096 - 4.080 = 16 B",
              "nota": "Fragmentação interna",
              "item": 1
            }
          ],
          "audio": "audio/s17-c1.mp3",
          "words": "audio/s17-c1.words.json"
        },
        {
          "speech": "Para guardar dez mil registros, dividimos dez mil por trinta e quatro e arredondamos para cima. Duzentos e noventa e quatro blocos ficam cheios, com nove mil novecentos e noventa e seis registros, e o bloco duzentos e noventa e cinco guarda os quatro registros finais.",
          "durationSeconds": 17,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 6 · Total de blocos",
            "itens": [
              "294 cheios (9.996)",
              "Bloco 295 (4 regs)"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "ceil(10.000 / 34) = 295 blocos",
              "nota": "294 blocos totalmente cheios",
              "item": 0
            },
            {
              "t": 12.08,
              "pose": "wave",
              "text": "Último bloco recebe os 4 finais",
              "nota": "Total: 295 blocos no arquivo",
              "item": 1
            }
          ],
          "audio": "audio/s17-c2.mp3",
          "words": "audio/s17-c2.words.json"
        }
      ],
      "motivoClipeExtra": "O clipe 1 calcula Bfr e sobra; o clipe 2 encontra o total de blocos.",
      "durationSeconds": 36
    },
    {
      "id": "s18",
      "fase": "exemplo",
      "title": "Simule: Bfr, sobra e total de blocos",
      "layout": "simulador",
      "body": "Módulo 6 · Bloco fixo de 4.096 bytes em organização não espalhada",
      "visual": {
        "parametros": [
          {
            "id": "R",
            "rotulo": "Tamanho do registro R (bytes)",
            "min": 32,
            "max": 1024,
            "passo": 8,
            "valor": 120
          },
          {
            "id": "n",
            "rotulo": "Quantidade de registros (n)",
            "min": 1000,
            "max": 100000,
            "passo": 1000,
            "valor": 10000,
            "escala": "log"
          }
        ],
        "saidas": [
          {
            "rotulo": "Fator de Bloco (Bfr)",
            "formula": "floor(4096 / R)",
            "unidade": "regs/bloco"
          },
          {
            "rotulo": "Fragmentação interna",
            "formula": "4096 - floor(4096 / R) * R",
            "unidade": "bytes/bloco"
          },
          {
            "rotulo": "Blocos necessários",
            "formula": "ceil(n / floor(4096 / R))",
            "unidade": "blocos"
          }
        ],
        "pergunta": "Observe o que acontece com o total de blocos quando o registro dobra de tamanho!"
      },
      "clips": [
        {
          "speech": "Experimente no simulador. Ajuste o tamanho do registro érre e a quantidade ene de registros. Repare como registros menores cabem em maior número dentro de cada bloco, derrubando a quantidade total de blocos e reduzindo a fragmentação interna.",
          "durationSeconds": 16,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 6 · Simulador",
            "itens": [
              "Ajuste R e n",
              "Observe Bfr",
              "Menos blocos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Varie R e n nos controles",
              "nota": "Bloco padrão de 4.096 B",
              "item": 0
            },
            {
              "t": 7.12,
              "pose": "point",
              "text": "Menor R → maior Bfr",
              "nota": "Mais registros por leitura",
              "item": 1
            },
            {
              "t": 11.6,
              "pose": "think",
              "text": "Menos blocos = menos E/S",
              "nota": "Impacto direto no desempenho",
              "item": 2
            }
          ],
          "audio": "audio/s18-c1.mp3",
          "words": "audio/s18-c1.words.json"
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s19",
      "fase": "pratica",
      "title": "Calcule Bfr para registros de 250 bytes",
      "layout": "quiz",
      "body": "Módulo 6 · Blocos de 4.096 bytes e 500 registros (unspanned)",
      "visual": {
        "pergunta": "Com blocos de 4.096 bytes e registros de 250 bytes (não espalhada), qual é o Bfr e quantos blocos guardam 500 registros?",
        "opcoes": [
          {
            "texto": "Bfr = 17 e 30 blocos",
            "feedback": "17 × 250 = 4.250 bytes, que ultrapassa os 4.096 bytes de um bloco!"
          },
          {
            "texto": "Bfr = 16 e 32 blocos",
            "correta": true,
            "feedback": "Correto! floor(4096 / 250) = 16 regs/bloco; ceil(500 / 16) = 32 blocos (31 cheios + 4 regs no último)."
          },
          {
            "texto": "Bfr = 16 e 31 blocos",
            "feedback": "31 × 16 = 496 registros; ainda faltam 4 registros que precisam do 32º bloco."
          }
        ],
        "dica": "Pegue o piso de 4.096 / 250 e depois arredonde 500 / Bfr para cima.",
        "tentativas": 2
      },
      "clips": [
        {
          "speech": "Agora é sua vez de calcular. Em um disco com blocos de quatro mil e noventa e seis baites e registros de duzentos e cinquenta baites, qual é o Fator de Bloco e quantos blocos cabem quinhentos registros? Pausei aqui para você responder.",
          "durationSeconds": 16,
          "pausa": true,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 6 · Desafio",
            "itens": [
              "Calcular Bfr",
              "Pausa para responder"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "B = 4.096 B, R = 250 B, n = 500",
              "nota": "Calcule Bfr e total de blocos",
              "item": 0
            },
            {
              "t": 12.72,
              "pose": "think",
              "text": "Pausa para calcular",
              "nota": "Marque a opção na tela",
              "item": 1
            }
          ],
          "audio": "audio/s19-c1.mp3",
          "words": "audio/s19-c1.words.json"
        },
        {
          "speech": "A resposta certa é Fator de Bloco dezesseis e trinta e dois blocos! Dezesseis vezes duzentos e cinquenta dá quatro mil baites, e dezessete já passaria do bloco. Como trinta e um blocos guardam quatrocentos e noventa e seis registros, precisamos do trigésimo segundo para os quatro restantes.",
          "durationSeconds": 20,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 6 · Correção",
            "itens": [
              "Bfr = 16",
              "31 × 16 = 496",
              "32 blocos no total"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Correto: Bfr = 16 e 32 blocos",
              "nota": "16 × 250 = 4.000 B (sobra 96)",
              "item": 0
            },
            {
              "t": 11.28,
              "pose": "point",
              "text": "31 blocos = 496 registros",
              "nota": "Faltam ainda 4 registros",
              "item": 1
            },
            {
              "t": 15.44,
              "pose": "point",
              "text": "Bloco 32 guarda os últimos 4",
              "nota": "Sempre arredonde para cima",
              "item": 2
            }
          ],
          "audio": "audio/s19-c2.mp3",
          "words": "audio/s19-c2.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: o clipe 1 pausa no quiz e o clipe 2 mostra o cálculo passo a passo.",
      "durationSeconds": 36
    },
    {
      "id": "s20",
      "fase": "pratica",
      "title": "Associe cada conceito ao seu papel",
      "layout": "associar",
      "body": "Módulo 6 · Demonstração interativa",
      "visual": {
        "pergunta": "Ligue cada conceito de memória secundária ao efeito que ele produz:",
        "pares": [
          [
            "Tempo de seek",
            "Custo mecânico para mover o braço até a trilha no HDD",
            "Nos acessos aleatórios em HDD, o movimento do braço até a trilha é uma das parcelas mais lentas."
          ],
          [
            "Fator de Bloco (Bfr)",
            "Define quantos registros inteiros vêm em um único bloco",
            "Quanto maior o Bfr, mais registros úteis são carregados por operação de E/S."
          ],
          [
            "Buffer em RAM",
            "Atende leituras vizinhas na RAM e agrupa escritas antes do disco",
            "O buffer evita ir ao disco a cada registro, exigindo fclose/fflush para descarregar gravações."
          ]
        ]
      },
      "clips": [
        {
          "speech": "Mais um exercício rápido. Ligue os três conceitos fundamentais ao papel de cada um no desempenho. Vou pausar enquanto você faz as associações.",
          "durationSeconds": 11,
          "pausa": true,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 6 · Associar",
            "itens": [
              "Ligue os pares",
              "Pausa para responder"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Conecte conceito e efeito",
              "nota": "Toque nos pares na tela",
              "item": 0
            },
            {
              "t": 6.96,
              "pose": "think",
              "text": "Pausa para responder",
              "nota": "Aguardo suas associações",
              "item": 1
            }
          ],
          "audio": "audio/s20-c1.mp3",
          "words": "audio/s20-c1.words.json"
        },
        {
          "speech": "Vamos conferir. O tempo de síque é o movimento mecânico do braço até a trilha. O Fator de Bloco diz quantos registros cabem em cada bloco, e o bâfer em RAM aproveita o bloco já carregado para evitar novas viagens ao disco.",
          "durationSeconds": 15,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 6 · Correção",
            "itens": [
              "Seek = braço",
              "Bfr = regs/bloco",
              "Buffer = menos E/S"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Seek: movimento até a trilha",
              "nota": "Dominante em saltos no HDD",
              "item": 0
            },
            {
              "t": 6.08,
              "pose": "point",
              "text": "Bfr: registros por bloco",
              "nota": "Menor R aumenta o Bfr",
              "item": 1
            },
            {
              "t": 9.84,
              "pose": "wave",
              "text": "Buffer: RAM entre código e disco",
              "nota": "Agrupa leituras e escritas",
              "item": 2
            }
          ],
          "audio": "audio/s20-c2.mp3",
          "words": "audio/s20-c2.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: o clipe 1 pausa na associação e o clipe 2 comenta as conexões.",
      "durationSeconds": 26
    },
    {
      "id": "s21",
      "fase": "pratica",
      "title": "Ordene a hierarquia dos dados",
      "layout": "ordenar",
      "body": "Módulo 6 · Do menor elemento até a unidade de transferência em disco",
      "visual": {
        "pergunta": "Coloque os níveis em ordem crescente (do menor para o maior):",
        "itens": [
          "Byte (unidade básica de 8 bits)",
          "Campo (menor dado com significado lógico)",
          "Registro (conjunto de campos de uma entidade)",
          "Bloco (unidade física transferida disco ↔ RAM)"
        ]
      },
      "clips": [
        {
          "speech": "Último desafio prático: coloque os quatro níveis de dados em ordem crescente, do menor até a unidade física transferida com o disco. Responda na tela e confira comigo.",
          "durationSeconds": 12,
          "pausa": true,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 6 · Ordenar",
            "itens": [
              "Ordem crescente",
              "Pausa para responder"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Do menor ao maior nível",
              "nota": "Toque nos itens em ordem",
              "item": 0
            },
            {
              "t": 8.8,
              "pose": "think",
              "text": "Pausa para responder",
              "nota": "Aguardo a sua sequência",
              "item": 1
            }
          ],
          "audio": "audio/s21-c1.mp3",
          "words": "audio/s21-c1.words.json"
        },
        {
          "speech": "A ordem correta é: baite, depois campo, depois registro e por último bloco — que juntos formam o arquivo. Ter essa escada clara facilita todo o estudo de arquivos a partir de agora.",
          "durationSeconds": 13,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 6 · Correção",
            "itens": [
              "1. Byte",
              "2. Campo e Registro",
              "3. Bloco"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Começa no Byte (8 bits)",
              "nota": "Base física dos dados",
              "item": 0
            },
            {
              "t": 2.32,
              "pose": "point",
              "text": "Campos formam o Registro",
              "nota": "Entidade lógica completa",
              "item": 1
            },
            {
              "t": 4.24,
              "pose": "wave",
              "text": "Registros vão para o Bloco",
              "nota": "Unidade de E/S do arquivo",
              "item": 2
            }
          ],
          "audio": "audio/s21-c2.mp3",
          "words": "audio/s21-c2.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: o clipe 1 pausa na ordenação e o clipe 2 confirma a escada.",
      "durationSeconds": 25
    },
    {
      "id": "s22",
      "fase": "sintese",
      "title": "Três regras para memória secundária",
      "layout": "recap",
      "body": "Síntese · Toque nos cartões para revisar antes de ir para Arquivos",
      "visual": {
        "cartoes": [
          {
            "frente": "Minimize acessos a blocos",
            "verso": "HDDs (ms) e SSDs (µs) são ordens de grandeza mais lentos que a RAM (ns); E/S é o gargalo."
          },
          {
            "frente": "Explore localidade física",
            "verso": "Blocos contíguos evitam seeks e latência rotacional; 1.000 blocos seguidos são centenas de vezes mais rápidos."
          },
          {
            "frente": "Compacte registros e use buffers",
            "verso": "Registros menores aumentam Bfr = floor(B/R); buffers atendem Bfr - 1 leituras em RAM e exigem fclose()."
          }
        ]
      },
      "conexao": {
        "texto": "Próximo módulo: Arquivos (topico2_arquivos.md) — visão lógica vs. física, texto vs. binário e cabeçalhos."
      },
      "clips": [
        {
          "speech": "Para fechar, guarde três regras. Primeiro: em AEDS dois, economizar acessos a blocos vale mais do que economizar instruções na CPU. Segundo: explore a localidade física, porque blocos vizinhos evitam o custo pesado de síque. Terceiro: aumente o Fator de Bloco e use bâfers com fechamento seguro. No próximo tópico, abrimos a estrutura interna dos Arquivos.",
          "durationSeconds": 27,
          "avatarLive": true,
          "card": {
            "titulo": "Síntese · Tópico 1",
            "itens": [
              "Menos E/S",
              "Localidade física",
              "Bfr e Tópico 2"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "rest",
              "text": "Três regras de ouro",
              "nota": "Revise nos cartões",
              "item": 0
            },
            {
              "t": 3.12,
              "pose": "point",
              "text": "1. Minimize acessos a blocos",
              "nota": "E/S domina o desempenho",
              "item": 0
            },
            {
              "t": 10.88,
              "pose": "point",
              "text": "2. Prefira blocos contíguos",
              "nota": "Evita seek e meia rotação",
              "item": 1
            },
            {
              "t": 17.6,
              "pose": "wave",
              "text": "3. Maior Bfr + buffer + fclose",
              "nota": "Próximo: Tópico 2, Arquivos",
              "item": 2
            }
          ],
          "audio": "audio/s22-c1.mp3",
          "words": "audio/s22-c1.words.json"
        }
      ],
      "durationSeconds": 27
    }
  ]
}
```
