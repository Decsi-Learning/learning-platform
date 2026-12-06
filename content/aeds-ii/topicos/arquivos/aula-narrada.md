```aula-narrada
{
  "tema": "Arquivos: visão lógica e física, formatos, alocação e operações",
  "config": {
    "personagem": "Professor AEDS 2",
    "arquitetura": "avatarLive",
    "maxSlides": 30,
    "charsPorSegundo": 14.5,
    "glossarioPronuncia": {
      "AEDS 2": "AEDS dois",
      "bytes": "baites",
      "buffer": "bâfer",
      "NULL": "nul",
      "fwrite": "éfe ráite",
      "fread": "éfe ríd",
      "fclose": "éfe clôuz",
      "fseek": "éfe síque",
      "\"wb\"": "dáblio bê",
      "UTF-8": "u tê éfe oito",
      "PDF": "pê dê éfe",
      "PNG": "pê ene gê"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "Seu arquivo é mesmo contínuo?",
      "layout": "gancho",
      "body": "Módulo 1 · Do Tópico 1 para dentro do arquivo",
      "visual": {
        "cenario": "Seu programa em C pede: “leia os próximos 100 bytes do arquivo de alunos”. Para o código, o arquivo parece uma fita contínua de bytes.",
        "palpite": {
          "pergunta": "No HD ou no SSD, esses 100 bytes estão necessariamente gravados em sequência física contínua?",
          "opcoes": [
            {
              "texto": "Sim, o arquivo sempre ocupa uma faixa contínua do disco",
              "feedback": "A continuidade existe na visão do programador. No disco, o arquivo é guardado em blocos."
            },
            {
              "texto": "Não, o arquivo é fatiado em blocos que podem estar espalhados",
              "correta": true,
              "feedback": "Isso mesmo. O sistema operacional guarda o arquivo em blocos e traduz a posição lógica para a física."
            }
          ],
          "dica": "Separe o que o programa enxerga do que o disco realmente guarda."
        }
      },
      "clips": [
        {
          "speech": "No tópico anterior, você viu por que precisamos da memória secundária. Agora vamos abrir a caixa-preta do arquivo. Para o seu programa, ele parece uma fita contínua de baites. Mas será que ele está gravado assim no disco? Dê o seu palpite na tela.",
          "durationSeconds": 18,
          "pausa": true,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 1 · Contexto",
            "itens": [
              "Tópico 1",
              "Fita de bytes",
              "Seu palpite"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Abrindo a caixa-preta",
              "nota": "Do Tópico 1 ao arquivo por dentro",
              "item": 0
            },
            {
              "t": 8.08,
              "pose": "point",
              "text": "Para o código: fita contínua",
              "nota": "“Leia os próximos 100 bytes”",
              "item": 1
            },
            {
              "t": 15.6,
              "pose": "think",
              "text": "Qual é o seu palpite?",
              "nota": "Responda para continuar",
              "item": 2
            }
          ],
          "audio": "audio/s01-c1.mp3",
          "words": "audio/s01-c1.words.json"
        },
        {
          "speech": "Na prática, quase nunca. O sistema operacional fatia o arquivo em blocos, e esses blocos podem ficar espalhados pelo disco. Entender essa diferença é o ponto de partida de toda esta aula.",
          "durationSeconds": 13,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 1 · Resposta",
            "itens": [
              "Blocos",
              "Espalhados",
              "Ponto de partida"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Quase nunca é contínuo",
              "nota": "O arquivo vira blocos",
              "item": 0
            },
            {
              "t": 5.6,
              "pose": "think",
              "text": "Blocos espalhados pelo disco",
              "nota": "HD ou chips de memória flash",
              "item": 1
            },
            {
              "t": 8.8,
              "pose": "rest",
              "text": "Base de toda a aula",
              "nota": "Lógico × físico",
              "item": 2
            }
          ],
          "audio": "audio/s01-c2.mp3",
          "words": "audio/s01-c2.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: o clipe 1 pausa no palpite e o clipe 2 comenta a resposta.",
      "durationSeconds": 31
    },
    {
      "id": "s02",
      "fase": "previo",
      "title": "O que você vai dominar hoje",
      "layout": "abertura",
      "body": "Módulo 1 · Objetivos e conexão com o Tópico 1",
      "visual": {
        "topicos": [
          "Distinguir a visão lógica da visão física do arquivo",
          "Comparar arquivos de texto e arquivos binários",
          "Explicar a alocação de blocos e o cabeçalho",
          "Aplicar as operações sobre arquivos em C"
        ]
      },
      "conexao": {
        "texto": "Tópico 1: memória secundária e a hierarquia Campo → Registro → Bloco."
      },
      "clips": [
        {
          "speech": "No Tópico um, você conheceu campo, registro e bloco. Hoje vamos separar a visão lógica da visão física do arquivo e comparar texto com binário. Depois, veremos como os blocos são alocados no disco, para que serve o cabeçalho e como operar arquivos em C.",
          "durationSeconds": 18,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 1 · Objetivos",
            "itens": [
              "Lógico × físico",
              "Texto × binário",
              "Blocos e cabeçalho",
              "Operações em C"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Base: campo, registro e bloco",
              "nota": "Revisão do Tópico 1",
              "item": 0
            },
            {
              "t": 7.92,
              "pose": "point",
              "text": "Texto ou binário?",
              "nota": "Formato define espaço e velocidade",
              "item": 1
            },
            {
              "t": 10.24,
              "pose": "think",
              "text": "Alocação e cabeçalho",
              "nota": "Como o disco organiza blocos",
              "item": 2
            },
            {
              "t": 15.44,
              "pose": "point",
              "text": "Mãos no código em C",
              "nota": "fopen, fwrite, fread e fclose",
              "item": 3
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
      "title": "Visão lógica versus visão física",
      "layout": "definicao",
      "body": "Módulo 2 · Duas maneiras de enxergar o mesmo arquivo",
      "visual": {
        "termo": "Visão lógica × visão física",
        "definicao": "Lógica (programador): uma sequência contínua e linear de bytes, do byte 0 até o EOF. Física (hardware): o arquivo é fatiado em blocos, por exemplo de 4 KB, que podem estar espalhados pelo HD ou pelos chips de memória flash do SSD.",
        "exemplo": "O programa pede “os próximos 100 bytes” sem saber em qual trilha ou setor eles estão.",
        "contraexemplo": "Supor que bytes vizinhos na visão lógica ocupam posições vizinhas no disco."
      },
      "glossario": {
        "EOF (End of File)": "Fim do arquivo: a posição logo após o último byte.",
        "Bloco": "Fatia de tamanho fixo (por exemplo, 4 KB) em que o arquivo é guardado e transferido entre disco e RAM."
      },
      "clips": [
        {
          "speech": "Pense em duas lentes para o mesmo arquivo. Na visão lógica, ele começa no baite zero e segue em linha reta até o fim. Você só pede os próximos cem baites. Na visão física, esse mesmo arquivo foi fatiado em blocos, que podem estar em qualquer parte do disco.",
          "durationSeconds": 18,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Duas visões",
            "itens": [
              "Visão lógica",
              "Visão física",
              "Blocos espalhados"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "rest",
              "text": "Duas lentes, um só arquivo",
              "nota": "Programador × hardware",
              "item": 0
            },
            {
              "t": 3.04,
              "pose": "point",
              "text": "Lógica: do byte 0 ao EOF",
              "nota": "Peça só os próximos 100 bytes",
              "item": 0
            },
            {
              "t": 11.36,
              "pose": "point",
              "text": "Física: arquivo em blocos",
              "nota": "Blocos de 4 KB, por exemplo",
              "item": 1
            },
            {
              "t": 15.36,
              "pose": "think",
              "text": "Blocos podem estar espalhados",
              "nota": "Vizinho lógico ≠ vizinho físico",
              "item": 2
            }
          ],
          "audio": "audio/s03-c1.mp3",
          "words": "audio/s03-c1.words.json"
        }
      ],
      "durationSeconds": 18
    },
    {
      "id": "s04",
      "fase": "conceito",
      "title": "O sistema de arquivos faz a tradução",
      "layout": "processo",
      "body": "Módulo 2 · NTFS, ext4, FAT32 e APFS traduzem o lógico em físico",
      "visual": {
        "etapas": [
          {
            "titulo": "1. Pedido lógico",
            "detalhe": "O programa quer o Registro #5: bytes 500 a 599."
          },
          {
            "titulo": "2. Tradução",
            "detalhe": "O sistema de arquivos descobre que esses bytes estão no Bloco físico #8421."
          },
          {
            "titulo": "3. Transferência",
            "detalhe": "O disco transfere o Bloco #8421 inteiro para a memória RAM."
          },
          {
            "titulo": "4. Entrega",
            "detalhe": "O programa recebe os bytes pedidos sem precisar conhecer o bloco."
          }
        ]
      },
      "clips": [
        {
          "speech": "Quem faz essa tradução é o sistema operacional, por meio do sistema de arquivos. Você pede o registro cinco, dos baites quinhentos a quinhentos e noventa e nove. O sistema descobre que eles estão no bloco oito mil quatrocentos e vinte e um, e o disco transfere esse bloco inteiro para a memória RAM.",
          "durationSeconds": 19,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Tradução",
            "itens": [
              "Pedido lógico",
              "Tradução",
              "Bloco inteiro"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "rest",
              "text": "O SO faz a mágica",
              "nota": "Via sistema de arquivos",
              "item": 0
            },
            {
              "t": 5.44,
              "pose": "point",
              "text": "Pedido: bytes 500 a 599",
              "nota": "Registro #5 na visão lógica",
              "item": 0
            },
            {
              "t": 11.04,
              "pose": "point",
              "text": "Tradução para o Bloco #8421",
              "nota": "Endereço físico real",
              "item": 1
            },
            {
              "t": 15.44,
              "pose": "think",
              "text": "O bloco inteiro vai para a RAM",
              "nota": "A unidade de transferência é o bloco",
              "item": 2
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
      "title": "Texto e binário: outra forma de codificar",
      "layout": "definicao",
      "body": "Módulo 2 · No disco tudo é binário; muda a codificação dos bits",
      "visual": {
        "termo": "Arquivo de texto × arquivo binário",
        "definicao": "Texto (.txt, .csv, .json, .c): os dados viram códigos de caracteres legíveis, como ASCII ou UTF-8. Binário (.bin, .dat, .db, .jpg): os dados seguem um formato binário, que pode incluir codificação ou compressão.",
        "exemplo": "Um .csv abre normalmente no Bloco de Notas; um .dat mostra símbolos estranhos no mesmo editor.",
        "contraexemplo": "Achar que só o arquivo binário é gravado em 0s e 1s: no disco, todo arquivo é binário."
      },
      "clips": [
        {
          "speech": "No computador, absolutamente tudo vira zeros e uns. O que muda é a forma de codificar esses bits. No arquivo de texto, cada dado é convertido em caracteres legíveis, usando tabelas como ASCII ou u tê éfe oito. No binário, os dados seguem um formato próprio, que pode ou não copiar diretamente os baites da RAM.",
          "durationSeconds": 22,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Codificação",
            "itens": [
              "Tudo é binário",
              "Texto legível",
              "Formato binário"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Tudo vira 0s e 1s",
              "nota": "Muda só a codificação",
              "item": 0
            },
            {
              "t": 7.76,
              "pose": "point",
              "text": "Texto: caracteres legíveis",
              "nota": "Tabelas ASCII ou UTF-8",
              "item": 1
            },
            {
              "t": 15.2,
              "pose": "point",
              "text": "Binário: formato próprio",
              "nota": "Pode usar serialização",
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
      "fase": "exemplo",
      "title": "Gravando o inteiro 123456789",
      "layout": "exemplo-resolvido",
      "body": "Módulo 2 · Exemplo: int x = 123456789; em C, com int de 4 bytes",
      "visual": {
        "problema": "Quantos bytes x ocupa em um arquivo de texto e em um arquivo binário?",
        "passos": [
          {
            "titulo": "Arquivo de texto",
            "detalhe": "O número vira 9 caracteres: '1', '2', …, '9'. Cada caractere ASCII ocupa 1 byte.",
            "resultado": "9 bytes, e o tamanho muda conforme a quantidade de dígitos."
          },
          {
            "titulo": "Arquivo binário",
            "detalhe": "Os 4 bytes da variável x são copiados da RAM para o disco, sem conversão.",
            "resultado": "4 bytes, seja o valor 1 ou 123456789."
          },
          {
            "titulo": "Em escala: 1.000.000 de inteiros de 9 dígitos",
            "detalhe": "Multiplique o custo de cada número por um milhão.",
            "resultado": "9.000.000 bytes em texto contra 4.000.000 bytes em binário."
          }
        ],
        "resultado": "O binário ocupa menos espaço e mantém o mesmo tamanho para qualquer valor do tipo."
      },
      "clips": [
        {
          "speech": "Vamos medir com um exemplo. A variável xis guarda cento e vinte e três milhões, quatrocentos e cinquenta e seis mil, setecentos e oitenta e nove. Em texto, esse número vira nove caracteres, ou seja, nove baites. Em binário, o programa copia os quatro baites do inteiro, seja qual for o valor.",
          "durationSeconds": 22,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Exemplo",
            "itens": [
              "Texto: 9 bytes",
              "Binário: 4 bytes"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "int x = 123456789",
              "nota": "Um int ocupa 4 bytes na RAM",
              "item": 0
            },
            {
              "t": 10,
              "pose": "point",
              "text": "Texto: 9 caracteres = 9 bytes",
              "nota": "Um byte por dígito ASCII",
              "item": 0
            },
            {
              "t": 15.6,
              "pose": "point",
              "text": "Binário: sempre 4 bytes",
              "nota": "Cópia direta da variável",
              "item": 1
            }
          ],
          "audio": "audio/s06-c1.mp3",
          "words": "audio/s06-c1.words.json"
        },
        {
          "speech": "Agora pense em um milhão de números de nove dígitos. Em texto, são nove milhões de baites. Em binário, quatro milhões. E, além de ocupar menos, cada inteiro deste exemplo tem o mesmo tamanho.",
          "durationSeconds": 16,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Em escala",
            "itens": [
              "1 milhão de valores",
              "9 MB × 4 MB",
              "Tamanho fixo"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "E com um milhão de números?",
              "nota": "Multiplique o custo unitário",
              "item": 0
            },
            {
              "t": 3.84,
              "pose": "point",
              "text": "9.000.000 × 4.000.000 bytes",
              "nota": "Texto × binário",
              "item": 1
            },
            {
              "t": 10.08,
              "pose": "point",
              "text": "Tamanho fixo por valor",
              "nota": "Base do acesso direto",
              "item": 2
            }
          ],
          "audio": "audio/s06-c2.mp3",
          "words": "audio/s06-c2.words.json"
        }
      ],
      "motivoClipeExtra": "O clipe 2 leva o exemplo unitário para a escala de um milhão de valores.",
      "durationSeconds": 38
    },
    {
      "id": "s07",
      "fase": "conceito",
      "title": "Texto versus binário na prática",
      "layout": "comparativo",
      "body": "Módulo 2 · Leitura humana, espaço, velocidade e acesso direto",
      "visual": {
        "colunas": [
          "Característica",
          "Arquivo de texto",
          "Arquivo binário"
        ],
        "linhas": [
          [
            "Leitura humana",
            "Fácil: abre no Bloco de Notas",
            "Ilegível em editores comuns"
          ],
          [
            "Espaço ocupado",
            "Varia com os dígitos",
            "Pode ser menor"
          ],
          [
            "Velocidade (I/O)",
            "Pode converter texto ↔ número",
            "Pode evitar conversão textual"
          ],
          [
            "Acesso direto",
            "Difícil: tamanhos irregulares",
            "Posição calculável se tamanho fixo"
          ]
        ]
      },
      "clips": [
        {
          "speech": "O texto facilita a leitura humana. O binário pode economizar espaço e evitar conversão textual. Quando os registros têm tamanho fixo, podemos calcular diretamente onde cada registro começa.",
          "durationSeconds": 14,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Comparativo",
            "itens": [
              "Leitura humana",
              "Espaço e velocidade",
              "Acesso direto"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Texto facilita a leitura",
              "nota": "Abre em qualquer editor",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 4.32,
              "pose": "point",
              "text": "Binário: possíveis ganhos",
              "nota": "Sem conversão texto ↔ número",
              "item": 1,
              "linhas": [
                2,
                3
              ]
            },
            {
              "t": 10.4,
              "pose": "think",
              "text": "Posição calculável",
              "nota": "Tamanho fixo permite saltar",
              "item": 2,
              "linhas": [
                4,
                4
              ]
            }
          ],
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json"
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s08",
      "fase": "conceito",
      "title": "Por que AEDS 2 usa binários",
      "layout": "conceito",
      "body": "Módulo 2 · Desempenho e controle sobre o disco",
      "visual": {
        "pontos": [
          "Economia de espaço: mais registros por bloco (maior fator de bloco)",
          "Sem conversão textual: fwrite e fread copiam memória; fprintf e fscanf convertem",
          "Tamanho previsível: fwrite direto de struct de 64 bytes = 64 bytes no arquivo",
          "Consequência: saltar direto para qualquer registro"
        ]
      },
      "clips": [
        {
          "speech": "Em AEDS dois, queremos desempenho e controle sobre o disco. Registros menores significam mais registros em cada bloco. As funções binárias copiam memória sem gastar processamento com conversões. E uma estrutura de sessenta e quatro baites gravada diretamente ocupa exatamente sessenta e quatro baites no arquivo, o que permite saltar direto para qualquer registro.",
          "durationSeconds": 24,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Padrão AEDS 2",
            "itens": [
              "Fator de bloco",
              "Sem conversão",
              "Tamanho previsível"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "rest",
              "text": "Desempenho e controle",
              "nota": "Por que o binário é o padrão",
              "item": 0
            },
            {
              "t": 4.8,
              "pose": "point",
              "text": "Mais registros por bloco",
              "nota": "Maior fator de bloco",
              "item": 0
            },
            {
              "t": 8.96,
              "pose": "point",
              "text": "fwrite e fread: cópia direta",
              "nota": "fprintf e fscanf convertem",
              "item": 1
            },
            {
              "t": 14.16,
              "pose": "think",
              "text": "64 bytes com fwrite direto",
              "nota": "Salto direto ao registro",
              "item": 2
            }
          ],
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json"
        }
      ],
      "durationSeconds": 24
    },
    {
      "id": "s09",
      "fase": "conceito",
      "title": "Alocação contígua: blocos lado a lado",
      "layout": "diagrama",
      "body": "Módulo 3 · Rápida para ler, difícil para crescer",
      "visual": {
        "figura": "img/alocacao-contigua.png",
        "legenda": "Alocação contígua: cada arquivo ocupa blocos vizinhos; ao apagar B, sobram os blocos 3 a 5, e C não pode crescer porque D está logo à frente."
      },
      "glossario": {
        "Seek": "Movimento da cabeça de leitura até a posição do dado no disco.",
        "Fragmentação externa": "Sobras de espaço livre espalhadas, pequenas demais para novos arquivos."
      },
      "clips": [
        {
          "speech": "Quando o arquivo precisa de vários blocos, a primeira estratégia é guardá-los lado a lado. A leitura fica muito rápida, porque a cabeça do disco quase não se move. Agora veja a parte de baixo: o arquivo B foi apagado e deixou os blocos três a cinco livres. Essa sobra isolada é a fragmentação externa. E o arquivo C não consegue crescer, porque o D está logo à frente.",
          "durationSeconds": 26,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 3 · Contígua",
            "itens": [
              "Lado a lado",
              "Pouco seek",
              "Fragmentação externa",
              "Difícil crescer"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Blocos em sequência física",
              "nota": "Arquivos A a E lado a lado",
              "item": 0
            },
            {
              "t": 5.36,
              "pose": "point",
              "text": "Leitura rápida",
              "nota": "Baixo tempo de seek",
              "item": 1
            },
            {
              "t": 10.72,
              "pose": "point",
              "text": "B apagado: blocos 3 a 5 livres",
              "nota": "Sobra pequena e isolada",
              "item": 2
            },
            {
              "t": 20.72,
              "pose": "think",
              "text": "C não cresce: D está à frente",
              "nota": "Mesmo havendo espaço livre",
              "item": 3
            }
          ],
          "audio": "audio/s09-c1.mp3",
          "words": "audio/s09-c1.words.json"
        }
      ],
      "durationSeconds": 26
    },
    {
      "id": "s10",
      "fase": "conceito",
      "title": "Alocação encadeada: uma lista no disco",
      "layout": "diagrama",
      "body": "Módulo 3 · Cresce livremente, mas o acesso direto sofre",
      "visual": {
        "figura": "img/alocacao-encadeada.png",
        "legenda": "Alocação encadeada: o Arquivo A ocupa os blocos 2 → 8 → 15 → 18; cada bloco guarda o endereço do próximo, e o último aponta para o fim (-1)."
      },
      "clips": [
        {
          "speech": "A segunda estratégia funciona como uma lista encadeada. Os blocos podem ficar em qualquer lugar, e o final de cada um guarda o endereço do próximo. No diagrama, o arquivo A vai do bloco dois para o oito, depois para o quinze e termina no dezoito. Não há fragmentação externa, e o arquivo cresce à vontade. Mas, para chegar ao quinquagésimo bloco, o disco precisa ler os quarenta e nove anteriores.",
          "durationSeconds": 27,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 3 · Encadeada",
            "itens": [
              "Ponteiro no bloco",
              "2 → 8 → 15 → 18",
              "Cresce livre",
              "Acesso lento"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Uma lista encadeada no disco",
              "nota": "Blocos em qualquer lugar",
              "item": 0
            },
            {
              "t": 9.84,
              "pose": "point",
              "text": "Siga o Arquivo A",
              "nota": "Blocos 2 → 8 → 15 → 18",
              "item": 1
            },
            {
              "t": 16.4,
              "pose": "rest",
              "text": "Sem fragmentação externa",
              "nota": "O arquivo cresce à vontade",
              "item": 2
            },
            {
              "t": 20.88,
              "pose": "think",
              "text": "Bloco 50? Leia os 49 antes",
              "nota": "Péssimo para acesso direto",
              "item": 3
            }
          ],
          "audio": "audio/s10-c1.mp3",
          "words": "audio/s10-c1.words.json"
        }
      ],
      "durationSeconds": 27
    },
    {
      "id": "s11",
      "fase": "conceito",
      "title": "Alocação indexada: um sumário de blocos",
      "layout": "diagrama",
      "body": "Módulo 3 · Acesso direto sem fragmentação externa",
      "visual": {
        "figura": "img/alocacao-indexada.png",
        "legenda": "Alocação indexada: o bloco de índice 12 guarda os endereços 2, 8, 15 e 18 dos blocos de dados do Arquivo A."
      },
      "conexao": {
        "texto": "A alocação indexada é a base dos sistemas de arquivos modernos e das Árvores B, que você verá em AEDS 2."
      },
      "clips": [
        {
          "speech": "A terceira estratégia cria um bloco especial de índice. Ele funciona como um sumário: um vetor com os endereços de todos os blocos do arquivo. Aqui, o bloco doze guarda os endereços dois, oito, quinze e dezoito. Os dados continuam espalhados, mas basta consultar o índice para saltar direto ao bloco desejado. O custo é reservar um bloco inteiro para o índice, mesmo em arquivos pequenos.",
          "durationSeconds": 27,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 3 · Indexada",
            "itens": [
              "Bloco de índice",
              "Acesso direto",
              "Custo do índice"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Um bloco de índice",
              "nota": "Funciona como um sumário",
              "item": 0
            },
            {
              "t": 9.68,
              "pose": "point",
              "text": "Índice 12: 2, 8, 15 e 18",
              "nota": "Vetor de ponteiros",
              "item": 0
            },
            {
              "t": 15.12,
              "pose": "point",
              "text": "Salto direto ao bloco",
              "nota": "Sem fragmentação externa",
              "item": 1
            },
            {
              "t": 21.6,
              "pose": "think",
              "text": "Custo: um bloco só de índice",
              "nota": "Pesa mais em arquivos pequenos",
              "item": 2
            }
          ],
          "audio": "audio/s11-c1.mp3",
          "words": "audio/s11-c1.words.json"
        }
      ],
      "durationSeconds": 27
    },
    {
      "id": "s12",
      "fase": "conceito",
      "title": "Três estratégias, três compromissos",
      "layout": "comparativo",
      "body": "Módulo 3 · Compare antes de escolher",
      "visual": {
        "colunas": [
          "Estratégia",
          "Acesso direto",
          "Fragmentação externa",
          "Crescimento"
        ],
        "linhas": [
          [
            "Contígua",
            "Muito rápido",
            "Sim",
            "Difícil"
          ],
          [
            "Encadeada",
            "Péssimo: segue ponteiros",
            "Não",
            "Livre"
          ],
          [
            "Indexada",
            "Rápido, via índice",
            "Não",
            "Flexível"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Compare as três lado a lado. A contígua é rápida, mas fragmenta o disco e cresce mal. A encadeada resolve o espaço, mas destrói o acesso direto. A indexada combina acesso direto e blocos espalhados, pagando o preço de um bloco de índice.",
          "durationSeconds": 18,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 3 · Comparação",
            "itens": [
              "Contígua",
              "Encadeada",
              "Indexada"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Contígua: rápida e rígida",
              "nota": "Fragmenta e cresce mal",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 6.8,
              "pose": "point",
              "text": "Encadeada: flexível e lenta",
              "nota": "Acesso direto ruim",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 11.44,
              "pose": "think",
              "text": "Indexada: o melhor dos dois",
              "nota": "Custo: o bloco de índice",
              "item": 2,
              "linhas": [
                3,
                3
              ]
            }
          ],
          "audio": "audio/s12-c1.mp3",
          "words": "audio/s12-c1.words.json"
        }
      ],
      "durationSeconds": 18
    },
    {
      "id": "s13",
      "fase": "conceito",
      "title": "O cabeçalho guarda os metadados",
      "layout": "definicao",
      "body": "Módulo 3 · Os primeiros bytes descrevem o próprio arquivo",
      "visual": {
        "termo": "Cabeçalho (File Header)",
        "definicao": "Estrutura reservada nos primeiros bytes do arquivo. Guarda metadados (dados sobre os próprios dados) que permitem gerenciar o arquivo sem lê-lo inteiro.",
        "exemplo": "[Assinatura: \"AEDS2\"] [Versão: 1] [Total de registros: 500] [TopoLixo: -1] [Consistente: 1], e os registros começam logo depois, no byte 24 (com padding de alinhamento).",
        "contraexemplo": "Supor que todo formato exige um cabeçalho."
      },
      "glossario": {
        "Total de registros ativos": "Tamanho lógico do arquivo, conhecido sem varrer os dados.",
        "Topo da lista de removidos": "Endereço do primeiro espaço vazio disponível para reaproveitamento.",
        "Assinatura (magic number) e versão": "Bytes iniciais que identificam o formato do arquivo.",
        "Status de consistência": "Flag que indica se o arquivo foi fechado corretamente na última vez."
      },
      "clips": [
        {
          "speech": "Quando o formato prevê um cabeçalho, os primeiros baites formam essa estrutura, com dados sobre os próprios dados. Ali ficam a quantidade de registros ativos, o endereço do primeiro espaço removido, uma assinatura com a versão do formato e uma flag de consistência.",
          "durationSeconds": 17,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 3 · Cabeçalho",
            "itens": [
              "Total de registros",
              "Topo dos removidos",
              "Assinatura",
              "Consistência"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Antes dos dados, o cabeçalho",
              "nota": "Metadados no início do arquivo",
              "item": 0
            },
            {
              "t": 9.84,
              "pose": "point",
              "text": "Registros ativos",
              "nota": "Tamanho lógico sem varrer tudo",
              "item": 0
            },
            {
              "t": 12.96,
              "pose": "point",
              "text": "Primeiro espaço removido",
              "nota": "Para reaproveitar depois",
              "item": 1
            },
            {
              "t": 15.28,
              "pose": "point",
              "text": "Assinatura e versão",
              "nota": "Identidade do formato",
              "item": 2
            },
            {
              "t": 17.28,
              "pose": "think",
              "text": "Flag de consistência",
              "nota": "Pode indicar escrita interrompida",
              "item": 3
            }
          ],
          "audio": "audio/s13-c1.mp3",
          "words": "audio/s13-c1.words.json"
        },
        {
          "speech": "A assinatura permite ao sistema reconhecer um pê dê éfe ou um pê ene gê, mesmo que alguém troque o nome do arquivo. E a flag de consistência pode indicar uma escrita interrompida.",
          "durationSeconds": 12,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 3 · Por que importa",
            "itens": [
              "Magic number",
              "Travou?"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Assinatura: o magic number",
              "nota": "Formato real, além da extensão",
              "item": 0
            },
            {
              "t": 7.44,
              "pose": "think",
              "text": "Flag: fechou corretamente?",
              "nota": "Pode indicar escrita interrompida",
              "item": 1
            }
          ],
          "audio": "audio/s13-c2.mp3",
          "words": "audio/s13-c2.words.json"
        }
      ],
      "motivoClipeExtra": "O clipe 1 apresenta os campos; o clipe 2 explica por que assinatura e flag importam.",
      "durationSeconds": 29
    },
    {
      "id": "s14",
      "fase": "conceito",
      "title": "Três famílias de operações",
      "layout": "tabela",
      "body": "Módulo 4 · Controle, conteúdo e manutenção",
      "visual": {
        "colunas": [
          "Família",
          "Operações",
          "Para quê"
        ],
        "linhas": [
          [
            "Controle e gerenciamento",
            "create, open, close/flush, delete",
            "Ligar programa e SO"
          ],
          [
            "Manipulação (CRUD)",
            "read, write/append, update, remove",
            "Lidar com registros"
          ],
          [
            "Navegação e manutenção",
            "seek, compactação, ordenação externa",
            "Manter o acesso rápido"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Para construir estruturas em disco, combinamos três famílias de operações. As de controle preparam a conversa entre o seu programa e o sistema operacional. As de manipulação lidam com os registros dentro do arquivo. E as de navegação e manutenção mantêm o acesso rápido e organizado ao longo do tempo.",
          "durationSeconds": 21,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Operações",
            "itens": [
              "Controle",
              "CRUD",
              "Manutenção"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "rest",
              "text": "Três famílias de operações",
              "nota": "Base das estruturas em disco",
              "item": 0
            },
            {
              "t": 5.36,
              "pose": "point",
              "text": "Controle: programa ↔ SO",
              "nota": "create, open, close, delete",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 10.4,
              "pose": "point",
              "text": "CRUD: os registros",
              "nota": "read, write, update, remove",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 14.48,
              "pose": "point",
              "text": "Navegação e manutenção",
              "nota": "seek, compactação, ordenação",
              "item": 2,
              "linhas": [
                3,
                3
              ]
            }
          ],
          "audio": "audio/s14-c1.mp3",
          "words": "audio/s14-c1.words.json"
        }
      ],
      "durationSeconds": 21
    },
    {
      "id": "s15",
      "fase": "conceito",
      "title": "Ciclo de vida de um arquivo",
      "layout": "processo",
      "body": "Módulo 4 · Do create ao close, passando pelo buffer",
      "visual": {
        "etapas": [
          {
            "titulo": "Criar (create)",
            "detalhe": "Cria o arquivo; o programa grava o cabeçalho se necessário."
          },
          {
            "titulo": "Abrir (open)",
            "detalhe": "Abre um canal de comunicação (stream) e aloca um buffer na RAM."
          },
          {
            "titulo": "Ler e escrever (read/write)",
            "detalhe": "Os dados passam pelo buffer; o update reescreve no lugar se o tamanho se mantém."
          },
          {
            "titulo": "Fechar (close)",
            "detalhe": "Descarrega o buffer da biblioteca para o SO e fecha o fluxo."
          }
        ]
      },
      "clips": [
        {
          "speech": "Veja a sequência típica. Após criar o arquivo, o programa grava o cabeçalho, se previsto. Ao abrir, o sistema cria um canal de comunicação e reserva um bâfer na RAM. Leituras e escritas passam por esse bâfer, para economizar viagens ao disco. Por fim, fechar descarrega o buffer da biblioteca para o sistema operacional, sem garantir persistência física.",
          "durationSeconds": 25,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Ciclo de vida",
            "itens": [
              "create",
              "open",
              "read/write",
              "close"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Criar e gravar o cabeçalho",
              "nota": "create inicializa o arquivo",
              "item": 0
            },
            {
              "t": 5.68,
              "pose": "point",
              "text": "Abrir: stream e buffer",
              "nota": "Buffer reservado na RAM",
              "item": 1
            },
            {
              "t": 10.88,
              "pose": "point",
              "text": "Tudo passa pelo buffer",
              "nota": "Menos viagens ao disco",
              "item": 2
            },
            {
              "t": 16.32,
              "pose": "think",
              "text": "Fechar: flush do buffer",
              "nota": "Persistência física não garantida",
              "item": 3
            }
          ],
          "audio": "audio/s15-c1.mp3",
          "words": "audio/s15-c1.words.json"
        }
      ],
      "durationSeconds": 25
    },
    {
      "id": "s16",
      "fase": "conceito",
      "title": "O close() é mesmo opcional?",
      "layout": "mito-realidade",
      "body": "Módulo 4 · Caso especial: dados retidos no buffer",
      "visual": {
        "afirmacao": "Toda chamada de escrita grava os bytes imediatamente no disco; por isso, o close() é só uma formalidade.",
        "mito": true,
        "explicacao": "Mito. As escritas ficam temporariamente em um buffer na RAM para economizar viagens ao disco. Se o programa travar antes do close(), os dados ainda no buffer podem ser perdidos.",
        "dica": "Gravar byte por byte direto no disco seria muito lento. Onde os dados esperam?"
      },
      "erroComum": "Esquecer o close(), inclusive quando o programa termina por causa de um erro.",
      "clips": [
        {
          "speech": "Agora, um caso especial que derruba muita implementação. Leia a afirmação na tela e decida: mito ou realidade? Pense no que aconteceria se o programa travasse logo depois de escrever.",
          "durationSeconds": 13,
          "pausa": true,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Desafio",
            "itens": [
              "Mito?",
              "Realidade?"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Mito ou realidade?",
              "nota": "Leia a afirmação na tela",
              "item": 0
            },
            {
              "t": 8.48,
              "pose": "think",
              "text": "E se o programa travar?",
              "nota": "Responda para continuar",
              "item": 1
            }
          ],
          "audio": "audio/s16-c1.mp3",
          "words": "audio/s16-c1.words.json"
        },
        {
          "speech": "É mito. Para economizar viagens ao disco, as escritas ficam um tempo no bâfer da RAM. O fechamento descarrega esse bâfer para o sistema operacional, sem garantir persistência física. Se o programa travar antes, os registros mais recentes podem nunca chegar ao disco.",
          "durationSeconds": 19,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Correção",
            "itens": [
              "Buffer na RAM",
              "close() = flush",
              "Risco de perda"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "É mito!",
              "nota": "Escritas esperam no buffer",
              "item": 0
            },
            {
              "t": 6.88,
              "pose": "point",
              "text": "close() descarrega o buffer",
              "nota": "Entrega ao sistema operacional",
              "item": 1
            },
            {
              "t": 10.24,
              "pose": "think",
              "text": "Travou antes? Dados perdidos",
              "nota": "Registros recentes podem se perder",
              "item": 2
            }
          ],
          "audio": "audio/s16-c2.mp3",
          "words": "audio/s16-c2.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: o clipe 1 pausa no desafio e o clipe 2 comenta a resposta.",
      "durationSeconds": 32
    },
    {
      "id": "s17",
      "fase": "conceito",
      "title": "Remoções deixam buracos no arquivo",
      "layout": "conceito",
      "body": "Módulo 4 · Remoção lógica, compactação e ordenação externa",
      "visual": {
        "pontos": [
          "Remoção lógica: marca o espaço como livre, sem reescrever o arquivo",
          "Reorganização (compactação): cópia limpa só com os registros ativos",
          "Ordenação externa: o MergeSort Externo ordena 100 GB com poucos MB de RAM",
          "Posicionamento (seek): a base do acesso randômico, no Tópico 3"
        ]
      },
      "clips": [
        {
          "speech": "Remover um registro reescrevendo o arquivo inteiro seria caro demais. Por isso, a remoção costuma ser lógica: o espaço só é marcado como livre. Com o tempo, esses buracos se acumulam, e a reorganização cria uma cópia limpa, só com os registros ativos.",
          "durationSeconds": 18,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Manutenção",
            "itens": [
              "Remoção lógica",
              "Buracos",
              "Compactação"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Reescrever tudo? Caro demais",
              "nota": "Remover sem mover o arquivo",
              "item": 0
            },
            {
              "t": 4.72,
              "pose": "point",
              "text": "Remoção lógica",
              "nota": "Marca o espaço como livre",
              "item": 0
            },
            {
              "t": 10.4,
              "pose": "point",
              "text": "Buracos se acumulam",
              "nota": "Espaços vazios no arquivo",
              "item": 1
            },
            {
              "t": 13.2,
              "pose": "point",
              "text": "Compactação faz cópia limpa",
              "nota": "Mantém só registros ativos",
              "item": 2
            }
          ],
          "audio": "audio/s17-c1.mp3",
          "words": "audio/s17-c1.words.json"
        },
        {
          "speech": "Para arquivos enormes, a ordenação externa consegue ordenar cem gigabaites usando poucos megabaites de RAM. E o posicionamento, que leva o cursor direto a um baite do arquivo, será o tema do Tópico três.",
          "durationSeconds": 14,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Navegação",
            "itens": [
              "Ordenação externa",
              "seek"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Ordenação externa",
              "nota": "100 GB com poucos MB de RAM",
              "item": 0
            },
            {
              "t": 7.04,
              "pose": "point",
              "text": "seek: cursor direto ao byte",
              "nota": "Tema do Tópico 3",
              "item": 1
            }
          ],
          "audio": "audio/s17-c2.mp3",
          "words": "audio/s17-c2.words.json"
        }
      ],
      "motivoClipeExtra": "O clipe 1 trata remoção e compactação; o clipe 2, ordenação externa e seek.",
      "durationSeconds": 32
    },
    {
      "id": "s18",
      "fase": "exemplo",
      "title": "Gravando uma struct em binário",
      "layout": "codigo",
      "body": "Módulo 5 · fopen em modo \"wb\", fwrite e fclose",
      "visual": {
        "linguagem": "c",
        "trecho": "typedef struct {\n    int   matricula;\n    char  nome[56];\n    float cr;\n} Aluno;             /* 4 + 56 + 4 = 64 bytes */\n\nFILE *fp = fopen(\"alunos.bin\", \"wb\");\nif (fp == NULL) return 1;\nAluno a = { 202601, \"Ana Silva\", 8.75f };\nfwrite(&a, sizeof(Aluno), 1, fp);\nfclose(fp);         /* descarrega o buffer */",
        "explicacao": "Neste ambiente, com int e float de 4 bytes e alinhamento usual, a struct ocupa 64 bytes e é copiada para o arquivo sem nenhuma conversão para texto."
      },
      "clips": [
        {
          "speech": "Vamos para o código. Neste exemplo, a estrutura Aluno ocupa sessenta e quatro baites. Abrimos o arquivo no modo dáblio bê, de escrita binária, e sempre testamos se o ponteiro voltou nul. A função éfe ráite copia os sessenta e quatro baites da RAM para o bâfer, sem conversão. E o éfe clôuz descarrega o bâfer para o sistema operacional. Isso não garante persistência física.",
          "durationSeconds": 26,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 5 · Gravação",
            "itens": [
              "struct Aluno",
              "fopen \"wb\"",
              "fwrite",
              "fclose"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A struct Aluno: 64 bytes",
              "nota": "4 + 56 + 4 bytes",
              "item": 0,
              "linhas": [
                1,
                5
              ]
            },
            {
              "t": 5.52,
              "pose": "point",
              "text": "Modo \"wb\" e teste de NULL",
              "nota": "Escrita binária segura",
              "item": 1,
              "linhas": [
                7,
                8
              ]
            },
            {
              "t": 12.32,
              "pose": "point",
              "text": "fwrite copia os 64 bytes",
              "nota": "Da RAM para o buffer",
              "item": 2,
              "linhas": [
                9,
                10
              ]
            },
            {
              "t": 18.08,
              "pose": "think",
              "text": "fclose descarrega o buffer",
              "nota": "Flush do buffer",
              "item": 3,
              "linhas": [
                11,
                11
              ]
            }
          ],
          "audio": "audio/s18-c1.mp3",
          "words": "audio/s18-c1.words.json"
        }
      ],
      "durationSeconds": 26
    },
    {
      "id": "s19",
      "fase": "exemplo",
      "title": "O cabeçalho vira uma struct",
      "layout": "codigo",
      "body": "Módulo 5 · Gravado no byte 0, antes de qualquer registro",
      "visual": {
        "linguagem": "c",
        "trecho": "typedef struct {\n    char assinatura[6]; /* \"AEDS2\" */\n    int  versao;\n    int  totalRegistros;\n    int  topoLixo;      /* -1: nenhum removido */\n    int  consistente;   /* 1: atualização concluída */\n} Cabecalho;\n\nCabecalho cab = { \"AEDS2\", 1, 0, -1, 0 };\nfseek(fp, 0, SEEK_SET);\nfwrite(&cab, sizeof(Cabecalho), 1, fp);\n/* registros começam em sizeof(Cabecalho) = 24 bytes (com padding) */\n/* Após concluir e verificar as escritas dos registros: */\nif (fflush(fp) != 0) return 1;\ncab.consistente = 1;\nif (fseek(fp, 0, SEEK_SET) != 0 ||\n    fwrite(&cab, sizeof cab, 1, fp) != 1) return 1;\nif (fclose(fp) != 0) return 1;",
        "explicacao": "Neste ambiente, sizeof(Cabecalho) é 24 bytes (6 de assinatura + 2 de padding + 4 ints de 4 bytes). O programa marca 0 antes de alterar os dados e grava 1 ao concluir a atualização. Isso não garante recuperação após falha física."
      },
      "clips": [
        {
          "speech": "O cabeçalho também vira uma estrutura em C, com assinatura, versão, total de registros, topo da lista de removidos e a flag de consistência. A função éfe síque leva o cursor ao baite zero, e o cabeçalho é gravado ali. A flag começa em zero. Ao concluir a atualização, o programa deve gravar um no cabeçalho antes de fechar.",
          "durationSeconds": 23,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 5 · Cabeçalho em C",
            "itens": [
              "Campos",
              "fseek ao byte 0",
              "Flag de consistência"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Metadados viram campos",
              "nota": "Assinatura, versão, total, topo",
              "item": 0,
              "linhas": [
                1,
                7
              ]
            },
            {
              "t": 9.84,
              "pose": "point",
              "text": "fseek ao byte 0",
              "nota": "Cabeçalho antes dos registros",
              "item": 1,
              "linhas": [
                9,
                12
              ]
            },
            {
              "t": 15.44,
              "pose": "think",
              "text": "consistente = 0 durante atualização",
              "nota": "Programa grava 1 ao concluir",
              "item": 2,
              "linhas": [
                13,
                18
              ]
            }
          ],
          "audio": "audio/s19-c1.mp3",
          "words": "audio/s19-c1.words.json"
        }
      ],
      "durationSeconds": 23
    },
    {
      "id": "s20",
      "fase": "exemplo",
      "title": "Lendo com verificações defensivas",
      "layout": "codigo",
      "body": "Módulo 5 · Validar abertura, cabeçalho e fim de arquivo",
      "visual": {
        "linguagem": "c",
        "trecho": "FILE *fp = fopen(\"alunos.bin\", \"rb\");\nif (fp == NULL) { perror(\"fopen\"); return 1; }\n\nCabecalho cab;\nif (fread(&cab, sizeof cab, 1, fp) != 1 ||\n    memcmp(cab.assinatura, \"AEDS2\", 6) != 0) {\n    fclose(fp);\n    return 2;                 /* formato inválido */\n}\nif (!cab.consistente)\n    puts(\"Aviso: fechamento incompleto.\");\nAluno a;\nwhile (fread(&a, sizeof(Aluno), 1, fp) == 1) { /* ... */ }\nif (ferror(fp)) { fclose(fp); return 3; }\nif (fclose(fp) != 0) return 4;"
      },
      "erroComum": "Ignorar o retorno de fopen e fread: um ponteiro NULL ou uma leitura parcial compromete todo o processamento.",
      "clips": [
        {
          "speech": "Na leitura, o cuidado é ainda maior. Primeiro, conferimos se a abertura deu certo. Depois, lemos o cabeçalho e validamos a assinatura: se ela não bate, aquele arquivo não está no nosso formato. E se a flag de consistência estiver em zero, uma atualização pode ter sido interrompida.",
          "durationSeconds": 20,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 5 · Validação",
            "itens": [
              "fopen",
              "Assinatura",
              "Consistência"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Abertura deu certo?",
              "nota": "fopen pode devolver NULL",
              "item": 0,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 6.88,
              "pose": "point",
              "text": "Ler e validar o cabeçalho",
              "nota": "Assinatura \"AEDS2\"",
              "item": 1,
              "linhas": [
                4,
                9
              ]
            },
            {
              "t": 14.32,
              "pose": "think",
              "text": "Flag em 0: possível interrupção",
              "nota": "Avise antes de confiar",
              "item": 2,
              "linhas": [
                10,
                11
              ]
            }
          ],
          "audio": "audio/s20-c1.mp3",
          "words": "audio/s20-c1.words.json"
        },
        {
          "speech": "Só então lemos os alunos, um por vez. O laço para quando éfe ríd não devolve um registro completo, o que pode indicar fim do arquivo ou erro de leitura. E, no final, fechamos o arquivo.",
          "durationSeconds": 14,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 5 · Leitura",
            "itens": [
              "fread em laço",
              "EOF ou erro",
              "fclose"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Um aluno por vez",
              "nota": "fread lê 64 bytes por chamada",
              "item": 0,
              "linhas": [
                12,
                13
              ]
            },
            {
              "t": 3.44,
              "pose": "think",
              "text": "Retorno ≠ 1: EOF ou erro",
              "nota": "Verifique feof e ferror",
              "item": 1,
              "linhas": [
                13,
                14
              ]
            },
            {
              "t": 9.44,
              "pose": "rest",
              "text": "Sempre fechar",
              "nota": "fclose libera o arquivo",
              "item": 2,
              "linhas": [
                15,
                15
              ]
            }
          ],
          "audio": "audio/s20-c2.mp3",
          "words": "audio/s20-c2.words.json"
        }
      ],
      "motivoClipeExtra": "O clipe 1 trata as validações; o clipe 2, o laço de leitura e o fechamento.",
      "durationSeconds": 34
    },
    {
      "id": "s21",
      "fase": "exemplo",
      "title": "Cabeçalho, registros e blocos em números",
      "layout": "exemplo-resolvido",
      "body": "Módulo 6 · Cabeçalho de 24 bytes, registros de 64 bytes e blocos de 4 KB",
      "visual": {
        "problema": "Um arquivo binário tem cabeçalho de 24 bytes e 10.000 registros de 64 bytes, em blocos de 4.096 bytes. Quantos registros cabem em um bloco e onde começa o registro 500?",
        "passos": [
          {
            "titulo": "Capacidade do bloco",
            "detalhe": "4.096 ÷ 64; no primeiro: piso((4.096 − 24) ÷ 64)",
            "resultado": "64 sem cabeçalho; 63 completos no primeiro bloco"
          },
          {
            "titulo": "Espaço dos registros",
            "detalhe": "10.000 × 64 bytes",
            "resultado": "640.000 bytes"
          },
          {
            "titulo": "Início do registro 500 (contando do 0)",
            "detalhe": "24 + 500 × 64",
            "resultado": "byte 32.024"
          }
        ],
        "resultado": "Admitindo registros consecutivos que podem atravessar limites de blocos, a posição de qualquer registro é uma conta direta, base do acesso randômico do Tópico 3."
      },
      "clips": [
        {
          "speech": "Vamos juntar tudo em números. Com blocos de quatro mil e noventa e seis baites e registros de sessenta e quatro, cabem sessenta e quatro registros em um bloco sem cabeçalho. No primeiro, cabem sessenta e três completos. E os dez mil registros ocupam seiscentos e quarenta mil baites.",
          "durationSeconds": 19,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 6 · Em números",
            "itens": [
              "Capacidade do bloco",
              "Espaço total"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Juntando tudo em números",
              "nota": "Cabeçalho, registros e blocos",
              "item": 0
            },
            {
              "t": 6.88,
              "pose": "point",
              "text": "64 sem cabeçalho; 63 no primeiro",
              "nota": "Capacidade do bloco",
              "item": 0
            },
            {
              "t": 10.24,
              "pose": "point",
              "text": "10.000 × 64 = 640.000 bytes",
              "nota": "Espaço dos registros",
              "item": 1
            }
          ],
          "audio": "audio/s21-c1.mp3",
          "words": "audio/s21-c1.words.json"
        },
        {
          "speech": "E onde começa o registro quinhentos? Pulamos os vinte e quatro baites do cabeçalho e mais quinhentos registros de sessenta e quatro baites: chegamos ao baite trinta e dois mil e vinte e quatro. Essa conta direta é a base do acesso randômico, no Tópico três.",
          "durationSeconds": 17,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 6 · Posição",
            "itens": [
              "Pular cabeçalho",
              "Byte 32.024",
              "Tópico 3"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Onde começa o registro 500?",
              "nota": "Contando a partir do 0",
              "item": 0
            },
            {
              "t": 3.04,
              "pose": "point",
              "text": "24 + 500 × 64",
              "nota": "Cabeçalho + registros anteriores",
              "item": 0
            },
            {
              "t": 8.8,
              "pose": "point",
              "text": "Byte 32.024",
              "nota": "Sem varrer o arquivo",
              "item": 1
            },
            {
              "t": 12.08,
              "pose": "wave",
              "text": "Base do acesso randômico",
              "nota": "Próximo: Tópico 3",
              "item": 2
            }
          ],
          "audio": "audio/s21-c2.mp3",
          "words": "audio/s21-c2.words.json"
        }
      ],
      "motivoClipeExtra": "O clipe 1 calcula fator de bloco e espaço; o clipe 2, a posição do registro.",
      "durationSeconds": 36
    },
    {
      "id": "s22",
      "fase": "exemplo",
      "title": "Simule: texto ou binário em blocos",
      "layout": "simulador",
      "body": "Módulo 6 · Inteiros de 9 dígitos em blocos de 4.096 bytes",
      "visual": {
        "parametros": [
          {
            "id": "n",
            "rotulo": "Quantidade de inteiros (n)",
            "min": 1000,
            "max": 1000000,
            "passo": 1000,
            "valor": 10000,
            "escala": "log"
          }
        ],
        "saidas": [
          {
            "rotulo": "Texto (9 bytes por inteiro)",
            "formula": "n * 9",
            "unidade": "bytes"
          },
          {
            "rotulo": "Binário (4 bytes por inteiro)",
            "formula": "n * 4",
            "unidade": "bytes"
          },
          {
            "rotulo": "Blocos de 4 KB (texto)",
            "formula": "ceil(n * 9 / 4096)",
            "unidade": "blocos"
          },
          {
            "rotulo": "Blocos de 4 KB (binário)",
            "formula": "ceil(n * 4 / 4096)",
            "unidade": "blocos"
          }
        ],
        "pergunta": "Por que ocupar menos blocos acelera a leitura do arquivo inteiro?"
      },
      "clips": [
        {
          "speech": "Agora é com você. Arraste o controle e veja como a diferença de nove para quatro baites por número se transforma em blocos. Cada bloco a menos é uma transferência de disco a menos quando o arquivo é lido inteiro.",
          "durationSeconds": 14,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 6 · Simulador",
            "itens": [
              "Bytes",
              "Blocos",
              "Transferências"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Arraste o controle",
              "nota": "Teste valores de n",
              "item": 0
            },
            {
              "t": 6.56,
              "pose": "point",
              "text": "9 × 4 bytes vira blocos",
              "nota": "Compare as barras",
              "item": 1
            },
            {
              "t": 8.4,
              "pose": "think",
              "text": "Menos blocos, menos I/O",
              "nota": "Leitura completa mais rápida",
              "item": 2
            }
          ],
          "audio": "audio/s22-c1.mp3",
          "words": "audio/s22-c1.words.json"
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s23",
      "fase": "pratica",
      "title": "Associe cada alocação ao seu perfil",
      "layout": "associar",
      "body": "Módulo 6 · Demonstração interativa",
      "visual": {
        "pergunta": "Ligue cada estratégia de alocação ao comportamento que a define:",
        "pares": [
          [
            "Alocação contígua",
            "Acesso rápido, mas sofre fragmentação externa",
            "Blocos lado a lado aceleram o acesso, mas deixam sobras pequenas entre arquivos."
          ],
          [
            "Alocação encadeada",
            "Cresce livremente, mas o acesso direto é péssimo",
            "Para chegar a um bloco, é preciso seguir os ponteiros de todos os anteriores."
          ],
          [
            "Alocação indexada",
            "Acesso direto rápido sem fragmentação externa",
            "O bloco de índice funciona como um sumário com os endereços dos blocos."
          ]
        ]
      },
      "clips": [
        {
          "speech": "Hora de praticar. Ligue cada estratégia de alocação ao comportamento que a define. Vou pausar a narração enquanto você associa os pares.",
          "durationSeconds": 10,
          "pausa": true,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 6 · Desafio",
            "itens": [
              "Ligue os pares",
              "Pausa para responder"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Sua vez de associar",
              "nota": "Ligue estratégia e perfil",
              "item": 0
            },
            {
              "t": 5.92,
              "pose": "think",
              "text": "Pausa para responder",
              "nota": "Aguardo suas associações",
              "item": 1
            }
          ],
          "audio": "audio/s23-c1.mp3",
          "words": "audio/s23-c1.words.json"
        },
        {
          "speech": "Vamos conferir. A contígua é rápida, mas fragmenta. A encadeada cresce livremente, mas exige seguir ponteiros bloco a bloco. E a indexada, com o seu sumário de endereços, oferece acesso direto sem fragmentação externa.",
          "durationSeconds": 17,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 6 · Correção",
            "itens": [
              "Contígua",
              "Encadeada",
              "Indexada"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Contígua: rápida, fragmenta",
              "nota": "Blocos lado a lado",
              "item": 0
            },
            {
              "t": 4.88,
              "pose": "point",
              "text": "Encadeada: segue ponteiros",
              "nota": "Cresce sem fragmentar",
              "item": 1
            },
            {
              "t": 10.16,
              "pose": "wave",
              "text": "Indexada: sumário de blocos",
              "nota": "Acesso direto e flexível",
              "item": 2
            }
          ],
          "audio": "audio/s23-c2.mp3",
          "words": "audio/s23-c2.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: o clipe 1 pausa no desafio e o clipe 2 comenta a resposta.",
      "durationSeconds": 27
    },
    {
      "id": "s24",
      "fase": "pratica",
      "title": "Ordene uma gravação segura",
      "layout": "ordenar",
      "body": "Módulo 6 · Do open ao close",
      "visual": {
        "pergunta": "Coloque as etapas na ordem correta para gravar um novo registro:",
        "itens": [
          "Abrir o arquivo binário (o buffer é alocado)",
          "Ler e validar o cabeçalho",
          "Gravar o novo registro",
          "Atualizar o cabeçalho e fechar com close()"
        ]
      },
      "clips": [
        {
          "speech": "Último desafio. Organize as etapas para gravar um novo registro sem colocar o arquivo em risco. Responda na tela, e eu comento em seguida.",
          "durationSeconds": 11,
          "pausa": true,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 6 · Desafio",
            "itens": [
              "Ordem segura",
              "Pausa para responder"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Ordene a gravação segura",
              "nota": "Toque nos itens em ordem",
              "item": 0
            },
            {
              "t": 7.2,
              "pose": "think",
              "text": "Pausa para responder",
              "nota": "Aguardo a sua ordem",
              "item": 1
            }
          ],
          "audio": "audio/s24-c1.mp3",
          "words": "audio/s24-c1.words.json"
        },
        {
          "speech": "A ordem segura é: abrir o arquivo, validar o cabeçalho, gravar o registro e, por fim, atualizar o cabeçalho e fechar. O fechamento descarrega o bâfer da biblioteca para o sistema operacional, sem garantir persistência física.",
          "durationSeconds": 16,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 6 · Correção",
            "itens": [
              "1. Abrir e validar",
              "2. Gravar e atualizar",
              "3. Fechar (flush)"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Abrir e validar primeiro",
              "nota": "Cabeçalho confere o formato",
              "item": 0
            },
            {
              "t": 4.24,
              "pose": "point",
              "text": "Gravar e atualizar",
              "nota": "Total de registros em dia",
              "item": 1
            },
            {
              "t": 8.8,
              "pose": "think",
              "text": "close() por último",
              "nota": "Descarrega o buffer para o SO",
              "item": 2
            }
          ],
          "audio": "audio/s24-c2.mp3",
          "words": "audio/s24-c2.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: o clipe 1 pausa no desafio e o clipe 2 comenta a resposta.",
      "durationSeconds": 27
    },
    {
      "id": "s25",
      "fase": "sintese",
      "title": "Três ideias para levar",
      "layout": "recap",
      "body": "Síntese · Toque nos cartões para revisar",
      "visual": {
        "cartoes": [
          {
            "frente": "Visão lógica ≠ visão física",
            "verso": "Você programa pensando em uma fita contínua de bytes; o SO guarda tudo em blocos espalhados pelo disco."
          },
          {
            "frente": "Por que binários em AEDS 2?",
            "verso": "A gravação direta evita conversão textual e pode economizar espaço; registros fixos facilitam o acesso direto."
          },
          {
            "frente": "Cabeçalho e close()",
            "verso": "O cabeçalho organiza os metadados; o fechamento descarrega o buffer da biblioteca, sem garantir persistência física."
          }
        ]
      },
      "conexao": {
        "texto": "Próximo: Tópico 3, Acesso sequencial e randômico, com seek e cálculo de posição."
      },
      "clips": [
        {
          "speech": "Para fechar, guarde três ideias. Você programa pensando em uma fita contínua, mas o sistema guarda blocos espalhados. Em AEDS dois, usamos arquivos binários pela economia, pela velocidade e pelo tamanho previsível. E nunca esqueça o cabeçalho e o fechamento. No Tópico três, vamos usar o posicionamento para acessar registros diretamente.",
          "durationSeconds": 26,
          "avatarLive": true,
          "card": {
            "titulo": "Síntese · Tópico 2",
            "itens": [
              "Lógico × físico",
              "Binários",
              "Cabeçalho e close()"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "rest",
              "text": "Três ideias para levar",
              "nota": "Revise nos cartões",
              "item": 0
            },
            {
              "t": 3.2,
              "pose": "point",
              "text": "Fita lógica, blocos físicos",
              "nota": "O SO faz a tradução",
              "item": 0
            },
            {
              "t": 9.04,
              "pose": "point",
              "text": "Binário: o padrão de AEDS 2",
              "nota": "Economia, velocidade, previsão",
              "item": 1
            },
            {
              "t": 16.4,
              "pose": "think",
              "text": "Cabeçalho e close()",
              "nota": "Metadados e flush do buffer",
              "item": 2
            },
            {
              "t": 19.68,
              "pose": "wave",
              "text": "Próximo: acesso randômico",
              "nota": "Tópico 3 · seek",
              "item": 2
            }
          ],
          "audio": "audio/s25-c1.mp3",
          "words": "audio/s25-c1.words.json"
        }
      ],
      "durationSeconds": 26
    }
  ]
}
```
