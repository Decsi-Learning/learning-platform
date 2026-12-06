```aula-narrada
{
  "tema": "Campos, registros e chaves",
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
    },
    "audioSubdir": "campos-registros-e-chaves"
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
          "audio": "audio/campos-registros-e-chaves/s01-c1.mp3",
          "words": "audio/campos-registros-e-chaves/s01-c1.words.json",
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
          "audio": "audio/campos-registros-e-chaves/s01-c2.mp3",
          "words": "audio/campos-registros-e-chaves/s01-c2.words.json",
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
          "audio": "audio/campos-registros-e-chaves/s01-c3.mp3",
          "words": "audio/campos-registros-e-chaves/s01-c3.words.json",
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
          "audio": "audio/campos-registros-e-chaves/s02-c1.mp3",
          "words": "audio/campos-registros-e-chaves/s02-c1.words.json",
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
          "audio": "audio/campos-registros-e-chaves/s03-c1.mp3",
          "words": "audio/campos-registros-e-chaves/s03-c1.words.json",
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
          "audio": "audio/campos-registros-e-chaves/s04-c1.mp3",
          "words": "audio/campos-registros-e-chaves/s04-c1.words.json",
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
          "audio": "audio/campos-registros-e-chaves/s05-c1.mp3",
          "words": "audio/campos-registros-e-chaves/s05-c1.words.json",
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
          "audio": "audio/campos-registros-e-chaves/s06-c1.mp3",
          "words": "audio/campos-registros-e-chaves/s06-c1.words.json",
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
          "audio": "audio/campos-registros-e-chaves/s07-c1.mp3",
          "words": "audio/campos-registros-e-chaves/s07-c1.words.json",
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
          "audio": "audio/campos-registros-e-chaves/s08-c1.mp3",
          "words": "audio/campos-registros-e-chaves/s08-c1.words.json",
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
          "audio": "audio/campos-registros-e-chaves/s09-c1.mp3",
          "words": "audio/campos-registros-e-chaves/s09-c1.words.json",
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
    }
  ]
}
```
