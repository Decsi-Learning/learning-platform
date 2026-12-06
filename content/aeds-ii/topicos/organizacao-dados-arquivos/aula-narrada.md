```aula-narrada
{
  "tema": "Organização de dados em arquivos",
  "config": {
    "personagem": "Rafael Alexandre",
    "arquitetura": "avatarLive",
    "maxSlides": 30,
    "charsPorSegundo": 14.5,
    "duracaoAlvoClipe": 24,
    "glossarioPronuncia": {
      "AEDS 2": "AÉDIS dois",
      "RRN": "érre érre ene",
      "bytes": "baites",
      "buffer": "bâfer",
      "fseek": "éfe síque",
      "fread": "éfe ríd",
      "fwrite": "éfe ráite",
      "sizeof": "sáize óf",
      "UTF-8": "ú éfe tê oito",
      "O(1)": "ó de um",
      "CSV": "cê ésse vê"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "Como os dados se organizam?",
      "layout": "gancho",
      "body": "Módulo 1 · Da sequência de bytes aos registros",
      "visual": {
        "cenario": "Um programa precisa entender campos, registros e arquivos armazenados em disco.",
        "palpite": {
          "pergunta": "Se um arquivo é uma sequência de bytes, quem define onde começam os campos?",
          "opcoes": [
            {
              "texto": "O próprio sistema operacional reconhece os registros",
              "feedback": "O arquivo é uma sequência de bytes; é o programa que define sua estrutura."
            },
            {
              "texto": "O programa interpreta os bytes conforme o formato definido",
              "correta": true,
              "feedback": "Isso mesmo. O programa precisa conhecer as regras para localizar campos e registros."
            }
          ],
          "dica": "Pense em quem escolhe como os dados são gravados."
        }
      },
      "clips": [
        {
          "speech": "Olá, eu sou o Rafael Alexandre, professor da disciplina de AÉDIS dois.",
          "durationSeconds": 6,
          "avatarLive": true,
          "audio": "audio/s01-c1.mp3",
          "words": "audio/s01-c1.words.json",
          "card": {
            "titulo": "Apresentação do professor",
            "itens": [
              "Rafael Alexandre",
              "Professor · AEDS 2"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Olá, sou Rafael Alexandre",
              "nota": "Professor da disciplina",
              "item": 0
            },
            {
              "t": 2.6,
              "pose": "point",
              "text": "Professor de AEDS 2",
              "nota": "Pronúncia: AÉDIS dois",
              "item": 1
            }
          ]
        },
        {
          "speech": "Nessa aula iremos aprender sobre organização de dados em arquivos.",
          "durationSeconds": 5,
          "avatarLive": true,
          "audio": "audio/s01-c2.mp3",
          "words": "audio/s01-c2.words.json",
          "card": {
            "titulo": "Tema desta aula",
            "itens": [
              "Dados",
              "Organização em arquivos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Nessa aula iremos aprender",
              "nota": "Organização de dados",
              "item": 0
            },
            {
              "t": 3,
              "pose": "point",
              "text": "Dados organizados em arquivos",
              "nota": "Tema desta aula",
              "item": 1
            }
          ]
        },
        {
          "speech": "Para o sistema operacional, um arquivo é apenas uma sequência de bytes. Como o programa sabe onde termina um campo e começa o próximo? E como encontra um registro sem interpretar os dados de qualquer jeito? Vamos construir essa resposta, da organização lógica até o acesso em disco.",
          "durationSeconds": 20,
          "avatarLive": true,
          "audio": "audio/s01-c3.mp3",
          "words": "audio/s01-c3.words.json",
          "card": {
            "titulo": "Módulo 1 · Desafio",
            "itens": [
              "Bytes no arquivo",
              "Regras do programa",
              "Acesso aos registros"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Um arquivo é uma sequência",
              "nota": "O sistema vê bytes",
              "item": 0
            },
            {
              "t": 7.2,
              "pose": "think",
              "text": "Quem separa os campos?",
              "nota": "O programa define o formato",
              "item": 1
            },
            {
              "t": 14.8,
              "pose": "point",
              "text": "Como localizar um registro?",
              "nota": "Vamos do formato ao acesso",
              "item": 2
            }
          ]
        }
      ],
      "motivoClipeExtra": "A abertura inclui, nesta ordem, apresentação do professor, tema da aula e gancho.",
      "durationSeconds": 31
    },
    {
      "id": "s02",
      "fase": "previo",
      "title": "O percurso desta aula",
      "layout": "abertura",
      "body": "Módulo 1 · Objetivos de aprendizagem",
      "visual": {
        "topicos": [
          "Diferenciar campos, registros, arquivos e chaves.",
          "Comparar formas de representar e agrupar dados.",
          "Explicar blocos, buffers e fator de blocagem.",
          "Escolher entre acesso sequencial e direto."
        ]
      },
      "conexao": {
        "texto": "A aula parte da representação dos dados e chega à leitura e à organização física em disco."
      },
      "clips": [
        {
          "speech": "Primeiro vamos distinguir campo, registro, arquivo e chave. Depois, veremos como representar e agrupar dados, e como o disco transfere blocos por meio de buffers. Por fim, vamos calcular posições e comparar acessos sequenciais e diretos.",
          "durationSeconds": 18,
          "avatarLive": true,
          "audio": "audio/s02-c1.mp3",
          "words": "audio/s02-c1.words.json",
          "card": {
            "titulo": "Objetivos",
            "itens": [
              "Vocabulário",
              "Formatos",
              "Blocos e buffers",
              "Acessos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Comece pelos conceitos",
              "nota": "Campo, registro e chave",
              "item": 0
            },
            {
              "t": 4.4,
              "pose": "point",
              "text": "Compare formatos de dados",
              "nota": "Representar e agrupar",
              "item": 1
            },
            {
              "t": 8.4,
              "pose": "point",
              "text": "Entenda disco e buffer",
              "nota": "Blocos e fator de blocagem",
              "item": 2
            },
            {
              "t": 12.8,
              "pose": "wave",
              "text": "Escolha a forma de acesso",
              "nota": "Sequencial ou direto",
              "item": 3
            }
          ]
        }
      ],
      "durationSeconds": 18
    },
    {
      "id": "s03",
      "fase": "conceito",
      "title": "Campo, registro e arquivo",
      "layout": "definicao",
      "body": "Módulo 2 · Três níveis da organização lógica",
      "visual": {
        "termo": "Campo, registro e arquivo",
        "definicao": "Campo é uma informação; registro reúne campos de uma entidade; arquivo reúne registros.",
        "exemplo": "Telefone de um aluno → dados de um aluno → cadastro dos alunos.",
        "contraexemplo": "Um campo isolado não representa, sozinho, o registro completo."
      },
      "clips": [
        {
          "speech": "Um campo representa uma informação, como o telefone de um aluno. O registro reúne os campos que descrevem uma mesma pessoa. Já o arquivo é o conjunto de registros guardado em memória secundária. Manter esses níveis separados ajuda a entender como os bytes serão interpretados.",
          "durationSeconds": 19,
          "avatarLive": true,
          "audio": "audio/s03-c1.mp3",
          "words": "audio/s03-c1.words.json",
          "card": {
            "titulo": "Níveis dos dados",
            "itens": [
              "Campo",
              "Registro",
              "Arquivo"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Uma informação: um campo",
              "nota": "Exemplo: telefone",
              "item": 0
            },
            {
              "t": 5.2,
              "pose": "point",
              "text": "Campos de uma entidade",
              "nota": "Juntos formam o registro",
              "item": 1
            },
            {
              "t": 11.6,
              "pose": "wave",
              "text": "Registros formam o arquivo",
              "nota": "Conjunto em memória secundária",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 19
    },
    {
      "id": "s04",
      "fase": "conceito",
      "title": "A chave identifica registros",
      "layout": "comparativo",
      "body": "Módulo 2 · Chave primária, secundária e forma canônica",
      "visual": {
        "colunas": [
          "Tipo",
          "Propriedade",
          "Exemplo"
        ],
        "linhas": [
          [
            "Primária",
            "Identifica um registro",
            "Matrícula"
          ],
          [
            "Secundária",
            "Pode se repetir",
            "Nome ou cidade"
          ],
          [
            "Forma canônica",
            "Regra única de escrita",
            "Maiúsculas"
          ]
        ]
      },
      "clips": [
        {
          "speech": "A chave é o campo usado para pesquisar um registro. A chave primária identifica um único registro, como a matrícula. Uma chave secundária pode se repetir, como o nome. A forma canônica padroniza a escrita: se o arquivo guarda nomes em maiúsculas, a busca também converte o texto para maiúsculas.",
          "durationSeconds": 21,
          "avatarLive": true,
          "audio": "audio/s04-c1.mp3",
          "words": "audio/s04-c1.words.json",
          "card": {
            "titulo": "Tipos de chave",
            "itens": [
              "Primária: única",
              "Secundária: pode repetir",
              "Forma canônica"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A chave serve para pesquisar",
              "nota": "Campo que identifica o registro",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 5.6,
              "pose": "point",
              "text": "Primária identifica um registro",
              "nota": "Matrícula",
              "item": 0,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 10,
              "pose": "think",
              "text": "Secundária pode se repetir",
              "nota": "Exemplo: nome",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 14.8,
              "pose": "point",
              "text": "Padronize antes de comparar",
              "nota": "Exemplo: converter para maiúsculas",
              "item": 2,
              "linhas": [
                4,
                4
              ]
            }
          ]
        }
      ],
      "durationSeconds": 21
    },
    {
      "id": "s05",
      "fase": "conceito",
      "title": "O programa interpreta os bytes",
      "layout": "conceito",
      "body": "Módulo 2 · O arquivo não conhece campos nem registros",
      "visual": {
        "pontos": [
          "Um arquivo é uma sequência de bytes.",
          "O sistema operacional não reconhece os campos.",
          "O programa define como interpretar os dados.",
          "O formato escolhido precisa ser conhecido na leitura."
        ]
      },
      "clips": [
        {
          "speech": "No nível mais básico, o arquivo é uma sequência de bytes. O sistema operacional não sabe que certos bytes formam um nome ou um curso. Essa estrutura vem das regras que o programa usa para gravar e ler. Se essas regras não forem conhecidas, não há como separar os dados corretamente.",
          "durationSeconds": 19,
          "avatarLive": true,
          "audio": "audio/s05-c1.mp3",
          "words": "audio/s05-c1.words.json",
          "card": {
            "titulo": "Formato do arquivo",
            "itens": [
              "Sequência de bytes",
              "Estrutura pelo programa",
              "Regras para ler"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "O arquivo guarda bytes",
              "nota": "Sem campos reconhecidos pelo SO",
              "item": 0
            },
            {
              "t": 5.6,
              "pose": "point",
              "text": "O programa define a estrutura",
              "nota": "Interpreta os mesmos bytes",
              "item": 1
            },
            {
              "t": 12,
              "pose": "think",
              "text": "Gravar e ler exigem regras",
              "nota": "Formato precisa ser conhecido",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 19
    },
    {
      "id": "s06",
      "fase": "conceito",
      "title": "Delimitadores e tamanhos marcam campos",
      "layout": "comparativo",
      "body": "Módulo 2 · Quatro maneiras de preservar limites",
      "visual": {
        "colunas": [
          "Técnica",
          "Como identifica o campo"
        ],
        "linhas": [
          [
            "Delimitador",
            "Símbolo entre campos"
          ],
          [
            "Tamanho fixo",
            "Capacidade previamente definida"
          ],
          [
            "Indicador",
            "Tamanho gravado antes do dado"
          ],
          [
            "Índice",
            "Posição inicial registrada"
          ]
        ]
      },
      "clips": [
        {
          "speech": "O programa precisa saber onde termina cada campo. Uma opção é separar os valores com um delimitador. Outra é reservar um tamanho fixo. Também podemos guardar o tamanho antes do campo ou consultar um índice com sua posição inicial. Cada formato estabelece uma regra diferente para recuperar os limites.",
          "durationSeconds": 21,
          "avatarLive": true,
          "audio": "audio/s06-c1.mp3",
          "words": "audio/s06-c1.words.json",
          "card": {
            "titulo": "Limites dos campos",
            "itens": [
              "Delimitador",
              "Tamanho fixo",
              "Indicador",
              "Índice"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Um símbolo separa os campos",
              "nota": "Delimitador",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 5,
              "pose": "point",
              "text": "Reserve uma capacidade fixa",
              "nota": "O tamanho não depende do valor",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 9.2,
              "pose": "point",
              "text": "Grave tamanho ou posição",
              "nota": "Indicador ou índice",
              "item": 2,
              "linhas": [
                3,
                4
              ]
            },
            {
              "t": 14.4,
              "pose": "think",
              "text": "Cada técnica marca limites",
              "nota": "O leitor segue o formato",
              "item": 3,
              "linhas": [
                1,
                4
              ]
            }
          ]
        }
      ],
      "durationSeconds": 21
    },
    {
      "id": "s07",
      "fase": "conceito",
      "title": "Campos podem ser agrupados de vários modos",
      "layout": "processo",
      "body": "Módulo 2 · Estratégias para identificar registros",
      "visual": {
        "etapas": [
          {
            "titulo": "Tamanho fixo",
            "detalhe": "Cada registro ocupa o mesmo número de bytes."
          },
          {
            "titulo": "Número fixo de campos",
            "detalhe": "Cada registro tem uma quantidade definida de campos."
          },
          {
            "titulo": "Indicador de tamanho",
            "detalhe": "O tamanho do registro é informado."
          },
          {
            "titulo": "Índice ou delimitador",
            "detalhe": "Posição inicial ou símbolo entre registros."
          }
        ]
      },
      "clips": [
        {
          "speech": "Há mais de uma forma de agrupar campos em registros. Podemos usar tamanho fixo ou uma quantidade fixa de campos. Também podemos registrar o tamanho de cada registro, manter um índice com as posições iniciais ou separar registros com delimitadores. O formato precisa permitir que o programa encontre o próximo registro.",
          "durationSeconds": 21,
          "avatarLive": true,
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json",
          "card": {
            "titulo": "Agrupamento de registros",
            "itens": [
              "Tamanho fixo",
              "Campos fixos",
              "Indicador",
              "Índice ou delimitador"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Tamanho fixo",
              "nota": "Registros com mesma extensão",
              "item": 0
            },
            {
              "t": 4.8,
              "pose": "point",
              "text": "Quantidade fixa de campos",
              "nota": "Regra por registro",
              "item": 1
            },
            {
              "t": 9.2,
              "pose": "point",
              "text": "Tamanho informado",
              "nota": "Indicador por registro",
              "item": 2
            },
            {
              "t": 13.6,
              "pose": "think",
              "text": "Índice ou delimitador",
              "nota": "Localize o próximo registro",
              "item": 3
            }
          ]
        }
      ],
      "durationSeconds": 21
    },
    {
      "id": "s08",
      "fase": "conceito",
      "title": "Texto é legível; binário é compacto",
      "layout": "comparativo",
      "body": "Módulo 2 · Representações do número 123456789",
      "visual": {
        "colunas": [
          "Formato",
          "Representação",
          "Tamanho neste exemplo"
        ],
        "linhas": [
          [
            "Texto",
            "9 dígitos legíveis",
            "9 bytes"
          ],
          [
            "Binário",
            "Um inteiro de 32 bits",
            "4 bytes"
          ]
        ]
      },
      "clips": [
        {
          "speech": "O exemplo usa um número com nove dígitos. Em texto, são nove bytes, um por dígito. Em binário, ele cabe em um inteiro de quatro bytes. Texto é legível e mais fácil de trocar entre programas; binário é compacto, mas ilegível em um editor.",
          "durationSeconds": 18,
          "avatarLive": true,
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json",
          "card": {
            "titulo": "Texto e binário",
            "itens": [
              "Texto: 9 bytes",
              "Binário: 4 bytes",
              "Legibilidade e espaço"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Texto: um byte por dígito",
              "nota": "Nove dígitos ocupam 9 bytes",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 6,
              "pose": "point",
              "text": "Binário: inteiro de 4 bytes",
              "nota": "Representação mais compacta",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 12,
              "pose": "think",
              "text": "Legível ou compacto?",
              "nota": "Cada representação tem seu uso",
              "item": 2,
              "linhas": [
                1,
                2
              ]
            }
          ]
        }
      ],
      "durationSeconds": 18
    },
    {
      "id": "s09",
      "fase": "conceito",
      "title": "O cabeçalho descreve o arquivo",
      "layout": "processo",
      "body": "Módulo 3 · Metadados antes dos registros",
      "visual": {
        "etapas": [
          {
            "titulo": "Cabeçalho",
            "detalhe": "Versão, tamanho do registro e quantidade."
          },
          {
            "titulo": "Registro 0",
            "detalhe": "Começa depois do cabeçalho."
          },
          {
            "titulo": "Registros seguintes",
            "detalhe": "Seguem conforme o formato descrito."
          }
        ]
      },
      "glossario": {
        "Cabeçalho": "Descritor no início do arquivo, com informações necessárias para interpretar seus dados."
      },
      "clips": [
        {
          "speech": "O cabeçalho, também chamado de descritor, fica no início do arquivo. Ele pode informar a versão do formato, o tamanho de cada registro e quantos registros existem. Assim, o programa não precisa adivinhar como separar os bytes. Os dados começam depois do cabeçalho.",
          "durationSeconds": 20,
          "avatarLive": true,
          "audio": "audio/s09-c1.mp3",
          "words": "audio/s09-c1.words.json",
          "card": {
            "titulo": "Cabeçalho",
            "itens": [
              "Versão",
              "Tamanho do registro",
              "Quantidade"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "O cabeçalho abre o arquivo",
              "nota": "Também chamado descritor",
              "item": 0
            },
            {
              "t": 5.2,
              "pose": "point",
              "text": "Descreve o formato",
              "nota": "Versão e tamanho do registro",
              "item": 1
            },
            {
              "t": 11.6,
              "pose": "think",
              "text": "Informa quantos registros há",
              "nota": "Evita adivinhar a estrutura",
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
      "title": "O disco transfere blocos",
      "layout": "conceito",
      "body": "Módulo 3 · Pratos, trilhas, setores e cilindros",
      "visual": {
        "pontos": [
          "Pratos são divididos em trilhas e setores.",
          "Trilhas de mesmo número formam um cilindro.",
          "A transferência ocorre em blocos inteiros.",
          "A CPU usa os dados depois que chegam à RAM."
        ]
      },
      "clips": [
        {
          "speech": "Em um disco magnético, os pratos têm trilhas, e as trilhas são divididas em setores. Trilhas de mesmo número, nos diferentes pratos, formam um cilindro. Para o programa, o ponto essencial é que o sistema transfere blocos inteiros, mesmo quando a solicitação envolve apenas um byte.",
          "durationSeconds": 19,
          "avatarLive": true,
          "audio": "audio/s10-c1.mp3",
          "words": "audio/s10-c1.words.json",
          "card": {
            "titulo": "Disco e blocos",
            "itens": [
              "Pratos e trilhas",
              "Setores e cilindros",
              "Blocos inteiros"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Trilhas divididas em setores",
              "nota": "Organização dos pratos",
              "item": 0
            },
            {
              "t": 6.4,
              "pose": "point",
              "text": "Trilhas correspondentes: cilindro",
              "nota": "Mesmo número nos pratos",
              "item": 1
            },
            {
              "t": 12.8,
              "pose": "think",
              "text": "A unidade transferida é o bloco",
              "nota": "Mesmo ao pedir um byte",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 19
    },
    {
      "id": "s11",
      "fase": "conceito",
      "title": "Acesso ao disco tem três custos",
      "layout": "processo",
      "body": "Módulo 3 · Posicionamento e transferência",
      "visual": {
        "etapas": [
          {
            "titulo": "Seek",
            "detalhe": "Mover a cabeça até a trilha."
          },
          {
            "titulo": "Latência rotacional",
            "detalhe": "Esperar o setor chegar à cabeça."
          },
          {
            "titulo": "Transferência",
            "detalhe": "Ler ou gravar os bytes."
          }
        ]
      },
      "clips": [
        {
          "speech": "No disco giratório, o acesso envolve três etapas. Primeiro, o síque move a cabeça até a trilha. Depois, há a espera pela rotação do setor. Por fim, ocorre a transferência dos bytes. Síque e latência costumam pesar mais; por isso, ler em sequência é mais rápido do que saltar de lugar em lugar.",
          "durationSeconds": 22,
          "avatarLive": true,
          "audio": "audio/s11-c1.mp3",
          "words": "audio/s11-c1.words.json",
          "card": {
            "titulo": "Custos do disco",
            "itens": [
              "Seek",
              "Latência rotacional",
              "Transferência"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Mover a cabeça: seek",
              "nota": "Até a trilha desejada",
              "item": 0
            },
            {
              "t": 5.2,
              "pose": "point",
              "text": "Esperar o setor girar",
              "nota": "Latência rotacional",
              "item": 1
            },
            {
              "t": 10,
              "pose": "point",
              "text": "Transferir os bytes",
              "nota": "Leitura ou gravação",
              "item": 2
            },
            {
              "t": 14.8,
              "pose": "think",
              "text": "Sequencial reduz saltos",
              "nota": "Seek e latência têm custo",
              "item": 0
            }
          ]
        }
      ],
      "durationSeconds": 22
    },
    {
      "id": "s12",
      "fase": "conceito",
      "title": "Buffer reúne registros em memória",
      "layout": "conceito",
      "body": "Módulo 3 · Menos idas ao disco durante a leitura",
      "visual": {
        "pontos": [
          "Buffer é uma área da RAM para um bloco.",
          "O programa consome os registros já carregados.",
          "Na gravação, dados se acumulam antes de escrever o bloco.",
          "10 registros, fator 4: 3 acessos ao disco."
        ]
      },
      "clips": [
        {
          "speech": "Um bâfer é uma área da memória erre á eme que guarda um bloco lido do disco. O programa pode consumir vários registros dali antes de pedir outro bloco. Na gravação, os dados também podem se acumular no bâfer antes da escrita. No exemplo da aula, dez registros com fator de blocagem quatro exigem três acessos ao disco.",
          "durationSeconds": 22,
          "avatarLive": true,
          "audio": "audio/s12-c1.mp3",
          "words": "audio/s12-c1.words.json",
          "card": {
            "titulo": "Buffer e blocos",
            "itens": [
              "Área na RAM",
              "Reuso do bloco",
              "10 registros: 3 acessos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Buffer guarda um bloco na RAM",
              "nota": "Área de memória",
              "item": 0
            },
            {
              "t": 6.4,
              "pose": "point",
              "text": "Consuma vários registros",
              "nota": "Antes de buscar outro bloco",
              "item": 1
            },
            {
              "t": 12.8,
              "pose": "think",
              "text": "10 registros em 3 acessos",
              "nota": "Fator de blocagem 4",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 22
    },
    {
      "id": "s13",
      "fase": "conceito",
      "title": "Fator de blocagem conta registros",
      "layout": "conceito",
      "body": "Módulo 4 · B é o bloco; R é o registro",
      "visual": {
        "pontos": [
          "bfr = ⌊B / R⌋",
          "Sobra = B − bfr × R",
          "Só contam registros inteiros.",
          "O último bloco pode ficar parcialmente vazio."
        ]
      },
      "clips": [
        {
          "speech": "Chamamos fator de blocagem a quantidade de registros inteiros que cabem em um bloco. Dividimos o tamanho do bloco pelo tamanho do registro e arredondamos para baixo. A sobra é o tamanho do bloco menos o espaço ocupado por esses registros. Se a quantidade total não completar o último bloco, ele ainda é contado.",
          "durationSeconds": 21,
          "avatarLive": true,
          "audio": "audio/s13-c1.mp3",
          "words": "audio/s13-c1.words.json",
          "card": {
            "titulo": "Fator e sobra",
            "itens": [
              "Divisão inteira",
              "Registros completos",
              "Sobra no bloco"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Divida bloco por registro",
              "nota": "Arredonde para baixo",
              "item": 0
            },
            {
              "t": 6.4,
              "pose": "think",
              "text": "Conte apenas registros inteiros",
              "nota": "Fator de blocagem",
              "item": 1
            },
            {
              "t": 12.4,
              "pose": "point",
              "text": "Calcule a sobra",
              "nota": "Bloco menos bytes ocupados",
              "item": 2
            },
            {
              "t": 16.8,
              "pose": "wave",
              "text": "O último bloco também conta",
              "nota": "Pode ficar incompleto",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 21
    },
    {
      "id": "s14",
      "fase": "conceito",
      "title": "Registros podem cruzar blocos",
      "layout": "comparativo",
      "body": "Módulo 4 · Organização não espalhada e espalhada",
      "visual": {
        "colunas": [
          "Organização",
          "Regra",
          "Trade-off"
        ],
        "linhas": [
          [
            "Não espalhada",
            "Registro inteiro em um bloco",
            "Sobra sem uso"
          ],
          [
            "Espalhada",
            "Registro pode cruzar blocos",
            "Usa a sobra; acesso pode ler dois blocos"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Na organização não espalhada, nenhum registro atravessa o limite de um bloco. É simples, mas a sobra fica sem uso. Na espalhada, parte de um registro pode ocupar o bloco seguinte, aproveitando melhor o espaço. Como consequência, um registro pode exigir a leitura de mais de um bloco. Se o registro for maior que o bloco, a organização espalhada é necessária.",
          "durationSeconds": 25,
          "avatarLive": true,
          "audio": "audio/s14-c1.mp3",
          "words": "audio/s14-c1.words.json",
          "card": {
            "titulo": "Duas organizações",
            "itens": [
              "Não espalhada",
              "Espalhada",
              "Espaço e acessos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Registro inteiro no bloco",
              "nota": "Não espalhada",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 6,
              "pose": "think",
              "text": "A sobra fica sem uso",
              "nota": "Mais simples de processar",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 10.4,
              "pose": "point",
              "text": "O registro pode cruzar",
              "nota": "Organização espalhada",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 16.4,
              "pose": "think",
              "text": "Pode exigir mais de um bloco",
              "nota": "Necessária se R > B",
              "item": 2,
              "linhas": [
                2,
                2
              ]
            }
          ]
        }
      ],
      "durationSeconds": 25
    },
    {
      "id": "s15",
      "fase": "exemplo",
      "title": "Calcule fator, sobra e blocos",
      "layout": "exemplo-resolvido",
      "body": "Módulo 4 · B = 512 bytes · R = 71 bytes · 10 000 registros",
      "visual": {
        "problema": "Armazene 10 000 registros de 71 bytes em blocos de 512 bytes.",
        "passos": [
          {
            "titulo": "Fator",
            "detalhe": "⌊512 ÷ 71⌋ = 7 registros."
          },
          {
            "titulo": "Sobra",
            "detalhe": "512 − 7 × 71 = 15 bytes por bloco."
          },
          {
            "titulo": "Não espalhada",
            "detalhe": "⌈10 000 ÷ 7⌉ = 1 429 blocos."
          },
          {
            "titulo": "Espalhada",
            "detalhe": "⌈710 000 ÷ 512⌉ = 1 387 blocos."
          }
        ],
        "resultado": "Não espalhada perde a sobra; espalhada aproveita o espaço dos blocos."
      },
      "clips": [
        {
          "speech": "Vamos usar os valores do exercício. Em um bloco de quinhentos e doze bytes cabem sete registros de setenta e um bytes. Isso ocupa quatrocentos e noventa e sete bytes e deixa quinze livres. Para dez mil registros, a organização não espalhada precisa de mil quatrocentos e vinte e nove blocos. A espalhada precisa de mil trezentos e oitenta e sete.",
          "durationSeconds": 24,
          "avatarLive": true,
          "audio": "audio/s15-c1.mp3",
          "words": "audio/s15-c1.words.json",
          "card": {
            "titulo": "Exemplo · Blocagem",
            "itens": [
              "Fator: 7",
              "Sobra: 15 bytes",
              "Não espalhada: 1 429",
              "Espalhada: 1 387"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "512 ÷ 71: fator 7",
              "nota": "Só registros inteiros",
              "item": 0
            },
            {
              "t": 6.4,
              "pose": "point",
              "text": "Sobram 15 bytes",
              "nota": "512 − 7 × 71",
              "item": 1
            },
            {
              "t": 11.2,
              "pose": "think",
              "text": "Não espalhada: 1 429 blocos",
              "nota": "A sobra não é aproveitada",
              "item": 2
            },
            {
              "t": 16.8,
              "pose": "point",
              "text": "Espalhada: 1 387 blocos",
              "nota": "Aproveita a sobra",
              "item": 3
            }
          ]
        }
      ],
      "durationSeconds": 24
    },
    {
      "id": "s16",
      "fase": "conceito",
      "title": "Sequencial lê; direto salta",
      "layout": "comparativo",
      "body": "Módulo 4 · Estratégias de acesso a registros",
      "visual": {
        "colunas": [
          "Acesso",
          "Como funciona",
          "Quando faz sentido"
        ],
        "linhas": [
          [
            "Sequencial",
            "Lê desde o início até encontrar",
            "Poucos dados ou leitura completa"
          ],
          [
            "Direto",
            "Calcula posição e reposiciona",
            "Registro específico"
          ]
        ]
      },
      "clips": [
        {
          "speech": "A busca sequencial lê do começo até encontrar o registro, ou até terminar o arquivo. Ela é razoável para arquivos pequenos, consultas raras ou relatórios que percorrem todos os registros. O acesso direto calcula a posição e salta até o local desejado. Para muitas consultas pontuais em arquivos grandes, vale usar índice ou hash.",
          "durationSeconds": 23,
          "avatarLive": true,
          "audio": "audio/s16-c1.mp3",
          "words": "audio/s16-c1.words.json",
          "card": {
            "titulo": "Sequencial ou direto",
            "itens": [
              "Ler em ordem",
              "Saltar à posição",
              "Escolher pelo uso"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Sequencial começa no início",
              "nota": "Lê até encontrar ou terminar",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 6.8,
              "pose": "point",
              "text": "Direto calcula a posição",
              "nota": "Vai ao registro desejado",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 12.8,
              "pose": "think",
              "text": "Leitura completa? Sequencial",
              "nota": "Poucos dados? Pode bastar",
              "item": 2,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 17.2,
              "pose": "point",
              "text": "Muitas consultas pontuais?",
              "nota": "Considere índice ou hash",
              "item": 2,
              "linhas": [
                2,
                2
              ]
            }
          ]
        }
      ],
      "durationSeconds": 23
    },
    {
      "id": "s17",
      "fase": "conceito",
      "title": "RRN e tamanho fixo calculam o offset",
      "layout": "conceito",
      "body": "Módulo 4 · Fórmula para registros fixos e colados",
      "visual": {
        "pontos": [
          "RRN conta registros a partir de zero.",
          "Com cabeçalho: offset = cabeçalho + RRN × tamanho.",
          "Sem cabeçalho: offset = RRN × tamanho.",
          "Tamanho variável exige índice de posições."
        ]
      },
      "erroComum": "A fórmula simples pressupõe registros fixos e colados; em blocos não espalhados, considere a sobra.",
      "clips": [
        {
          "speech": "O RRN, número relativo do registro, começa em zero. Com registros fixos e colados, calculamos o deslocamento multiplicando o RRN pelo tamanho do registro e somando o cabeçalho, se existir. Para registros de tamanho variável, a posição precisa vir de um índice. E, na organização não espalhada, os espaços perdidos entre blocos também afetam o cálculo.",
          "durationSeconds": 26,
          "avatarLive": true,
          "audio": "audio/s17-c1.mp3",
          "words": "audio/s17-c1.words.json",
          "card": {
            "titulo": "RRN e posição",
            "itens": [
              "Contagem começa em 0",
              "Cabeçalho + RRN × tamanho",
              "Índice ou blocos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "RRN começa em zero",
              "nota": "Posição lógica do registro",
              "item": 0
            },
            {
              "t": 5.2,
              "pose": "point",
              "text": "Cabeçalho + RRN × tamanho",
              "nota": "Registros fixos e colados",
              "item": 1
            },
            {
              "t": 12.8,
              "pose": "think",
              "text": "Tamanho variável: use índice",
              "nota": "A posição inicial precisa ser conhecida",
              "item": 2
            },
            {
              "t": 17.2,
              "pose": "point",
              "text": "Não espalhada: conte a sobra",
              "nota": "Blocos podem separar registros",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 26
    },
    {
      "id": "s18",
      "fase": "exemplo",
      "title": "Localize o RRN 20 em blocos",
      "layout": "codigo",
      "body": "Módulo 5 · Não espalhada · B = 512 · R = 71 · bfr = 7",
      "visual": {
        "linguagem": "c",
        "trecho": "int B = 512, R = 71, bfr = 7;\nint rrn = 20;\nint bloco = rrn / bfr;\nint dentro = (rrn % bfr) * R;\nint offset = bloco * B + dentro;"
      },
      "clips": [
        {
          "speech": "Agora vamos localizar o RRN vinte na organização não espalhada. Dividimos vinte pelo fator sete e obtemos o bloco dois. O resto é seis, então o registro começa seis vezes setenta e um bytes dentro do bloco: quatrocentos e vinte e seis. Somando dois blocos de quinhentos e doze, o ófset é mil quatrocentos e cinquenta.",
          "durationSeconds": 23,
          "avatarLive": true,
          "audio": "audio/s18-c1.mp3",
          "words": "audio/s18-c1.words.json",
          "card": {
            "titulo": "Cálculo em C",
            "itens": [
              "Bloco: 2",
              "Dentro: 426",
              "Offset: 1 450"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Divida o RRN pelo fator",
              "nota": "20 ÷ 7 = bloco 2",
              "item": 0,
              "linhas": [
                1,
                3
              ]
            },
            {
              "t": 7.2,
              "pose": "point",
              "text": "Use o resto dentro do bloco",
              "nota": "6 × 71 = 426 bytes",
              "item": 1,
              "linhas": [
                4,
                4
              ]
            },
            {
              "t": 13.6,
              "pose": "think",
              "text": "2 × 512 + 426 = 1 450",
              "nota": "Offset no arquivo",
              "item": 2,
              "linhas": [
                5,
                5
              ]
            }
          ]
        }
      ],
      "durationSeconds": 23
    },
    {
      "id": "s19",
      "fase": "exemplo",
      "title": "Leia um bloco por acesso direto",
      "layout": "codigo",
      "body": "Módulo 5 · fseek localiza o bloco; fread carrega seus registros",
      "visual": {
        "linguagem": "c",
        "trecho": "#include <stdio.h>\n#define POR_BLOCO 10\nstruct registro { int chave; int dado; };\n\nint direto(FILE *f, int rrn, int *acessos) {\n    struct registro bloco[POR_BLOCO];\n    fseek(f, (long)(rrn / POR_BLOCO) *\n          sizeof(bloco), SEEK_SET);\n    fread(bloco, sizeof(struct registro), POR_BLOCO, f);\n    (*acessos)++;\n    return bloco[rrn % POR_BLOCO].chave;\n}"
      },
      "clips": [
        {
          "speech": "Este trecho calcula em qual bloco está o RRN. A divisão inteira seleciona o bloco; o resto indica a posição dentro dele. A função éfe síque salta até o bloco e éfe ríd carrega seus registros para um vetor. Assim, o programa acessa os dados sem ler os blocos anteriores.",
          "durationSeconds": 20,
          "avatarLive": true,
          "audio": "audio/s19-c1.mp3",
          "words": "audio/s19-c1.words.json",
          "card": {
            "titulo": "Acesso direto em C",
            "itens": [
              "Bloco pelo RRN",
              "fseek posiciona",
              "fread carrega"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "RRN / POR_BLOCO escolhe o bloco",
              "nota": "Divisão inteira",
              "item": 0,
              "linhas": [
                6,
                6
              ]
            },
            {
              "t": 6.8,
              "pose": "point",
              "text": "fseek posiciona no bloco",
              "nota": "Salta sem ler os anteriores",
              "item": 1,
              "linhas": [
                7,
                8
              ]
            },
            {
              "t": 12.4,
              "pose": "point",
              "text": "fread carrega o bloco",
              "nota": "Resto escolhe o registro",
              "item": 2,
              "linhas": [
                9,
                11
              ]
            }
          ]
        }
      ],
      "durationSeconds": 20
    },
    {
      "id": "s20",
      "fase": "pratica",
      "title": "Confira a posição do RRN 20",
      "layout": "quiz",
      "body": "Módulo 6 · B = 512 bytes · R = 71 bytes · bfr = 7",
      "visual": {
        "pergunta": "Em organização não espalhada, sem cabeçalho, em que byte começa o RRN 20?",
        "opcoes": [
          {
            "texto": "1 420",
            "feedback": "Essa conta supõe registros colados e ignora a sobra entre blocos."
          },
          {
            "texto": "1 450",
            "correta": true,
            "feedback": "Correto: bloco 2 × 512 + posição 426 = byte 1 450."
          },
          {
            "texto": "1 024",
            "feedback": "Esse é apenas o início do bloco 2; ainda falta a posição dentro do bloco."
          }
        ],
        "dica": "Calcule o bloco com RRN ÷ bfr e depois a posição com RRN mod bfr."
      },
      "clips": [
        {
          "speech": "Agora tente calcular a posição do RRN vinte. O arquivo não tem cabeçalho e usa organização não espalhada. Considere blocos de quinhentos e doze bytes, registros de setenta e um e fator sete. Escolha a posição correta na tela; vou pausar para você resolver.",
          "durationSeconds": 19,
          "pausa": true,
          "avatarLive": true,
          "audio": "audio/s20-c1.mp3",
          "words": "audio/s20-c1.words.json",
          "card": {
            "titulo": "Desafio · RRN 20",
            "itens": [
              "Bloco e posição",
              "Atenção à sobra",
              "Pausa para calcular"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "RRN 20, fator 7",
              "nota": "Descubra o bloco e a posição",
              "item": 0
            },
            {
              "t": 5.2,
              "pose": "think",
              "text": "Não ignore a sobra",
              "nota": "Organização não espalhada",
              "item": 1
            },
            {
              "t": 11.6,
              "pose": "think",
              "text": "Escolha sua resposta",
              "nota": "Pausa para calcular",
              "item": 2
            }
          ]
        },
        {
          "speech": "A resposta é mil quatrocentos e cinquenta. Vinte dividido por sete dá bloco dois, com resto seis. Dentro desse bloco, seis vezes setenta e um resulta em quatrocentos e vinte e seis. Somamos dois vezes quinhentos e doze, que é mil e vinte e quatro, e chegamos ao ófset mil quatrocentos e cinquenta.",
          "durationSeconds": 21,
          "avatarLive": true,
          "audio": "audio/s20-c2.mp3",
          "words": "audio/s20-c2.words.json",
          "card": {
            "titulo": "Correção · RRN 20",
            "itens": [
              "Bloco 2",
              "Posição 426",
              "Offset 1 450"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Resposta: byte 1 450",
              "nota": "Não espalhada, sem cabeçalho",
              "item": 2
            },
            {
              "t": 5.2,
              "pose": "point",
              "text": "20 ÷ 7: bloco 2, resto 6",
              "nota": "Posição: 6 × 71 = 426",
              "item": 1
            },
            {
              "t": 12.8,
              "pose": "point",
              "text": "2 × 512 + 426 = 1 450",
              "nota": "Inclui os blocos anteriores",
              "item": 2
            }
          ]
        }
      ],
      "motivoClipeExtra": "O primeiro clipe pausa para o cálculo; o segundo apresenta a resolução passo a passo.",
      "durationSeconds": 40
    },
    {
      "id": "s21",
      "fase": "pratica",
      "title": "Ordene a leitura de um registro",
      "layout": "ordenar",
      "body": "Módulo 6 · Operações básicas sobre arquivos",
      "visual": {
        "pergunta": "Coloque em ordem as operações para abrir o arquivo, localizar e ler um registro:",
        "itens": [
          "Open: abrir o arquivo e ler o cabeçalho.",
          "Find: localizar o registro e carregar o bloco.",
          "Read: copiar o registro do buffer para uma variável.",
          "Reset: voltar ao início se for preciso recomeçar."
        ]
      },
      "clips": [
        {
          "speech": "Vamos fechar com uma sequência de operações. Organize abrir, localizar e ler um registro. Há também uma operação para voltar ao início quando for necessário recomeçar a busca. Ordene os passos na tela; depois revisamos a sequência.",
          "durationSeconds": 17,
          "pausa": true,
          "avatarLive": true,
          "audio": "audio/s21-c1.mp3",
          "words": "audio/s21-c1.words.json",
          "card": {
            "titulo": "Desafio · Operações",
            "itens": [
              "Open",
              "Find",
              "Read",
              "Reset"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Organize as operações",
              "nota": "Abrir, localizar e ler",
              "item": 0
            },
            {
              "t": 6.4,
              "pose": "think",
              "text": "Quando entra o Reset?",
              "nota": "Pense em reiniciar a busca",
              "item": 3
            },
            {
              "t": 11.2,
              "pose": "think",
              "text": "Pausa para responder",
              "nota": "Monte a sequência na tela",
              "item": 2
            }
          ]
        },
        {
          "speech": "A ordem principal é ôupen, fáind e ríd. Primeiro abrimos o arquivo e lemos o cabeçalho. Depois localizamos o registro e carregamos seu bloco. Por fim, copiamos o registro do bâfer para uma variável. Rizét não é uma etapa obrigatória em toda leitura. Ele serve para voltar ao início quando a busca precisa recomeçar.",
          "durationSeconds": 23,
          "avatarLive": true,
          "audio": "audio/s21-c2.mp3",
          "words": "audio/s21-c2.words.json",
          "card": {
            "titulo": "Correção · Operações",
            "itens": [
              "Open",
              "Find",
              "Read",
              "Reset se necessário"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "1. Open: abrir e ler cabeçalho",
              "nota": "Preparar o arquivo",
              "item": 0
            },
            {
              "t": 5.2,
              "pose": "point",
              "text": "2. Find: localizar o registro",
              "nota": "Carregar o bloco",
              "item": 1
            },
            {
              "t": 10,
              "pose": "point",
              "text": "3. Read: copiar para a variável",
              "nota": "Registro sai do buffer",
              "item": 2
            },
            {
              "t": 15.6,
              "pose": "think",
              "text": "Reset só se precisar reiniciar",
              "nota": "Volta ao início do arquivo",
              "item": 3
            }
          ]
        }
      ],
      "motivoClipeExtra": "O primeiro clipe pausa para ordenar; o segundo comenta cada operação.",
      "durationSeconds": 40
    },
    {
      "id": "s22",
      "fase": "sintese",
      "title": "Escolha o formato e o acesso",
      "layout": "recap",
      "body": "Síntese · Estrutura, blocagem e navegação",
      "visual": {
        "cartoes": [
          {
            "frente": "Formato",
            "verso": "O programa define campos e registros. O cabeçalho descreve o arquivo."
          },
          {
            "frente": "Blocos e buffers",
            "verso": "O disco transfere blocos; fator, sobra e organização determinam seu aproveitamento."
          },
          {
            "frente": "Acesso",
            "verso": "Sequencial para percorrer; direto quando é possível calcular ou consultar a posição."
          }
        ]
      },
      "clips": [
        {
          "speech": "Leve três ideias desta aula. Primeiro, o programa define como os bytes representam campos e registros, e o cabeçalho descreve o arquivo. Segundo, disco e bâfer trabalham com blocos; fator de blocagem e organização determinam o espaço aproveitado. Terceiro, escolha acesso sequencial para percorrer e acesso direto quando a posição puder ser calculada ou consultada.",
          "durationSeconds": 25,
          "avatarLive": true,
          "audio": "audio/s22-c1.mp3",
          "words": "audio/s22-c1.words.json",
          "card": {
            "titulo": "Síntese",
            "itens": [
              "Formato",
              "Blocagem",
              "Acesso"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "rest",
              "text": "Três ideias para revisar",
              "nota": "Formato, blocagem e acesso",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "O programa define o formato",
              "nota": "Cabeçalho descreve o arquivo",
              "item": 0
            },
            {
              "t": 10,
              "pose": "point",
              "text": "Blocos e buffers organizam E/S",
              "nota": "Calcule fator e sobra",
              "item": 1
            },
            {
              "t": 16,
              "pose": "wave",
              "text": "Percorra ou salte",
              "nota": "Sequencial ou acesso direto",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 25
    }
  ]
}
```
