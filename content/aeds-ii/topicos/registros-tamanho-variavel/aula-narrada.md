```aula-narrada
{
  "tema": "Registros de tamanho variável",
  "config": {
    "personagem": "Professor Rafael Alexandre",
    "arquitetura": "avatarLive",
    "maxSlides": 26,
    "charsPorSegundo": 14.5,
    "duracaoAlvoClipe": 24,
    "glossarioPronuncia": {
      "AEDS 2": "AEDS dois",
      "RRN": "érre érre ene",
      "byte": "baite",
      "byte offset": "baite ófset",
      "BLOB": "blob",
      "JSON": "Jeison",
      "fseek": "éfe sik",
      "ftell": "éfe tél",
      "fwrite": "éfe ráit"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "Registros de tamanho variável",
      "layout": "gancho",
      "body": "Módulo 1 · Apresentação do tópico",
      "visual": {
        "cenario": "No tópico anterior, o campo nome reservava 30 bytes, mesmo para “Rui”. Agora cada registro ocupa só o que precisa.",
        "objetivos": [
          "Delimitar campos e registros",
          "Ler e localizar registros",
          "Arquivo misto, BLOB e comparação"
        ]
      },
      "clips": [
        {
          "speech": "Olá, eu sou o professor Rafael Alexandre. Neste tópico, vamos estudar os registros de tamanho variável. No tópico anterior, o tamanho fixo reservava o máximo para cada campo. O campo nome tinha trinta baites, mesmo para o nome Rui. Agora cada registro vai ocupar só o espaço de que precisa. Em troca, muda a forma de marcar, ler e achar os dados.",
          "durationSeconds": 26,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 1 · Apresentação",
            "itens": [
              "Apresentação",
              "Tamanho fixo",
              "Desperdício",
              "Tamanho variável"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Professor Rafael Alexandre",
              "nota": "Registros de tamanho variável",
              "item": 0
            },
            {
              "t": 8.0,
              "pose": "point",
              "text": "Antes: registros de tamanho fixo",
              "nota": "Cada campo reserva o máximo",
              "item": 1
            },
            {
              "t": 13.1,
              "pose": "think",
              "text": "Milhões de registros: desperdício",
              "nota": "Rui usa 3 dos 30 bytes",
              "item": 2
            },
            {
              "t": 17.4,
              "pose": "point",
              "text": "Só o espaço necessário",
              "nota": "Mas muda como ler e achar",
              "item": 3
            }
          ],
          "audio": "audio/s01-c1.mp3",
          "words": "audio/s01-c1.words.json"
        }
      ],
      "durationSeconds": 26
    },
    {
      "id": "s02",
      "fase": "previo",
      "title": "O que vamos aprender hoje",
      "layout": "abertura",
      "body": "Módulo 1 · Três partes, com exemplos e exercícios",
      "visual": {
        "topicos": [
          "Delimitando campos e registros",
          "Lendo e localizando registros",
          "Arquivo misto, BLOB e comparação",
          "Algoritmos passo a passo e exercícios"
        ]
      },
      "conexao": {
        "texto": "No tamanho fixo, o RRN levava direto ao registro. Aqui essa conta deixa de existir."
      },
      "clips": [
        {
          "speech": "Lembra da conta com o érre érre ene, que levava direto ao registro? Com tamanho variável, essa conta deixa de existir. Por isso a aula tem três partes. Primeiro, delimitando campos e registros. Depois, lendo e localizando registros, com os algoritmos passo a passo. Por fim, arquivo misto, blob e a comparação com o tamanho fixo. No caminho, você resolve três exercícios.",
          "durationSeconds": 29,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 1 · Roteiro da aula",
            "itens": [
              "Do RRN ao variável",
              "Delimitar",
              "Ler e localizar",
              "Misto e BLOB"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Ligação com o tamanho fixo",
              "nota": "A conta do RRN não vale mais",
              "item": 0
            },
            {
              "t": 11.5,
              "pose": "point",
              "text": "Parte 1: delimitar",
              "nota": "Campos e registros",
              "item": 1
            },
            {
              "t": 15.1,
              "pose": "point",
              "text": "Parte 2: ler e localizar",
              "nota": "Algoritmos passo a passo",
              "item": 2
            },
            {
              "t": 20.5,
              "pose": "point",
              "text": "Parte 3: misto, BLOB, comparação",
              "nota": "Fecha com a comparação",
              "item": 3
            }
          ],
          "audio": "audio/s02-c1.mp3",
          "words": "audio/s02-c1.words.json"
        }
      ],
      "durationSeconds": 29
    },
    {
      "id": "s03",
      "fase": "conceito",
      "title": "Registro de tamanho variável",
      "layout": "definicao",
      "body": "Módulo 2 · Delimitando campos e registros",
      "visual": {
        "termo": "Registro de tamanho variável",
        "definicao": "Registro que ocupa só os bytes de que precisa. O tamanho muda de um registro para outro.",
        "exemplo": "Ana Souza;Sistemas;Mariana#  (27 bytes)",
        "contraexemplo": "Registro fixo: o nome sempre ocupa 30 bytes, até para “Rui”."
      },
      "glossario": {
        "Campo": "Cada informação do registro, como nome ou curso.",
        "Byte offset": "Posição, em bytes, onde um registro começa no arquivo."
      },
      "clips": [
        {
          "speech": "Um registro de tamanho variável ocupa só os baites de que precisa. Ana Souza, Sistemas, Mariana cabe em vinte e sete baites. No tamanho fixo, o mesmo registro ocuparia setenta. Mas surgem dois problemas. Onde termina um campo? E onde termina um registro?",
          "durationSeconds": 21,
          "avatarLive": true,
          "card": {
            "titulo": "Definição · registro variável",
            "itens": [
              "Só o necessário",
              "27 bytes",
              "Fixo: 70 bytes",
              "Dois problemas"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Só os bytes necessários",
              "nota": "O tamanho muda a cada registro",
              "item": 0
            },
            {
              "t": 4.4,
              "pose": "point",
              "text": "Exemplo: 27 bytes",
              "nota": "Ana Souza;Sistemas;Mariana#",
              "item": 1
            },
            {
              "t": 9.2,
              "pose": "think",
              "text": "No tamanho fixo seriam 70 bytes",
              "nota": "Cada campo reserva o máximo",
              "item": 2
            },
            {
              "t": 13.5,
              "pose": "point",
              "text": "Dois problemas novos",
              "nota": "Fim do campo e fim do registro",
              "item": 3
            }
          ],
          "audio": "audio/s03-c1.mp3",
          "words": "audio/s03-c1.words.json"
        }
      ],
      "durationSeconds": 21
    },
    {
      "id": "s04",
      "fase": "conceito",
      "title": "Cinco formas de delimitar campos",
      "layout": "tabela",
      "body": "Módulo 2 · Delimitando campos",
      "visual": {
        "colunas": [
          "Técnica",
          "Como funciona",
          "Exemplo"
        ],
        "linhas": [
          [
            "Estrutura",
            "Tamanho combinado de antemão",
            "struct em C"
          ],
          [
            "Prefixo",
            "Número antes do campo",
            "[9]Ana Souza"
          ],
          [
            "Separador",
            "Caractere marca o fim",
            "Ana Souza;Sistemas"
          ],
          [
            "Palavra-chave",
            "Nome junto do valor",
            "nome=Ana Souza"
          ],
          [
            "Código de tipo",
            "Número no lugar do nome",
            "1=Ana Souza"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Existem cinco técnicas para delimitar campos. Na estrutura, o tamanho é combinado de antemão, como em uma struct. No prefixo, um número antes do campo diz quantos baites ele tem. No separador, um caractere marca o fim. Na palavra-chave, cada campo traz o próprio nome, como no Jeison: flexível, mas mais caro. O código de tipo troca o nome por um número curto.",
          "durationSeconds": 27,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Campos",
            "itens": [
              "Cinco técnicas",
              "Prefixo",
              "Separador",
              "Palavra-chave"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Cinco técnicas para campos",
              "nota": "Da estrutura ao código de tipo",
              "item": 0,
              "linhas": [
                1,
                5
              ]
            },
            {
              "t": 8.6,
              "pose": "point",
              "text": "Prefixo: o tamanho vem antes",
              "nota": "Número antes do campo",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 13.4,
              "pose": "point",
              "text": "Separador: um caractere marca o fim",
              "nota": "Simples, com uma restrição",
              "item": 2,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 16.8,
              "pose": "think",
              "text": "Palavra-chave: flexível, mais cara",
              "nota": "O nome se repete em cada registro",
              "item": 3,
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
      "durationSeconds": 27
    },
    {
      "id": "s05",
      "fase": "conceito",
      "title": "Como delimitar os registros",
      "layout": "tabela",
      "body": "Módulo 2 · Delimitando registros",
      "visual": {
        "colunas": [
          "Método",
          "Como funciona"
        ],
        "linhas": [
          [
            "Tamanho fixo",
            "Todos com o mesmo número de bytes"
          ],
          [
            "Prefixo",
            "Número com o tamanho do registro"
          ],
          [
            "Delimitador",
            "# ou quebra de linha no fim"
          ],
          [
            "Número fixo de campos",
            "Ao ler o último, acabou"
          ],
          [
            "Arquivo de índice",
            "Guarda onde cada registro começa"
          ]
        ]
      },
      "erroComum": "Prefixo de 1 byte só representa tamanhos até 255; com 2 bytes, até 65 535.",
      "clips": [
        {
          "speech": "Os registros também têm cinco métodos de delimitação. O prefixo guarda, antes do registro, quantos baites de dados vêm depois. O delimitador marca o fim com uma cerquilha ou uma quebra de linha. Com número fixo de campos, ao ler o último, o registro acabou. E o arquivo de índice guarda o baite ófset onde cada registro começa. Cuidado: prefixo de um baite só vai até duzentos e cinquenta e cinco.",
          "durationSeconds": 29,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Registros",
            "itens": [
              "Cinco métodos",
              "Prefixo",
              "Delimitador",
              "Índice"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Cinco métodos para registros",
              "nota": "A mesma ideia, agora no registro",
              "item": 0,
              "linhas": [
                1,
                5
              ]
            },
            {
              "t": 3.7,
              "pose": "point",
              "text": "Prefixo com o tamanho",
              "nota": "Dois bytes antes dos dados",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 9.3,
              "pose": "point",
              "text": "Delimitador de registro",
              "nota": "# ou quebra de linha",
              "item": 2,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 18.5,
              "pose": "point",
              "text": "Arquivo de índice",
              "nota": "Byte offset de cada registro",
              "item": 3,
              "linhas": [
                5,
                5
              ]
            },
            {
              "t": 23.4,
              "pose": "think",
              "text": "O prefixo tem limite",
              "nota": "1 byte: até 255",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            }
          ],
          "audio": "audio/s05-c1.mp3",
          "words": "audio/s05-c1.words.json"
        }
      ],
      "durationSeconds": 29
    },
    {
      "id": "s06",
      "fase": "conceito",
      "title": "Um registro, quatro formas",
      "layout": "diagrama",
      "body": "Módulo 2 · Mesmo registro, tamanhos diferentes",
      "visual": {
        "figura": "img/formas-do-registro.svg",
        "legenda": "O registro Ana Souza, Sistemas, Mariana guardado de quatro formas, com 70, 27, 28 e 27 bytes."
      },
      "clips": [
        {
          "speech": "Veja o mesmo registro guardado de quatro formas. No tamanho fixo, ocupa setenta baites. Com separadores, vinte e sete. Com prefixo no registro, vinte e oito, porque entram dois baites de tamanho. Com prefixo em cada campo, de novo vinte e sete.",
          "durationSeconds": 20,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Quatro formas",
            "itens": [
              "Mesmo registro",
              "Fixo: 70",
              "Separadores: 27",
              "Prefixos: 28 e 27"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "O mesmo registro, quatro formas",
              "nota": "Ana Souza;Sistemas;Mariana",
              "item": 0
            },
            {
              "t": 3.7,
              "pose": "point",
              "text": "Fixo: 70 bytes",
              "nota": "Cada campo reserva o máximo",
              "item": 1
            },
            {
              "t": 7.3,
              "pose": "point",
              "text": "Separadores: 27 bytes",
              "nota": "; entre campos e # no fim",
              "item": 2
            },
            {
              "t": 10.1,
              "pose": "point",
              "text": "Prefixos: 28 e 27 bytes",
              "nota": "2 bytes no registro ou 1 por campo",
              "item": 3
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
      "title": "Separador nunca dá problema?",
      "layout": "mito-realidade",
      "body": "Módulo 2 · Exercício 1: mito ou realidade",
      "visual": {
        "afirmacao": "Um ponto e vírgula como separador de campos nunca causa problema.",
        "mito": true,
        "dica": "Pense em um endereço como Rua A; casa 2.",
        "explicacao": "Se o dado tem o separador, o programa conta um campo a mais. O prefixo de tamanho evita isso."
      },
      "clips": [
        {
          "speech": "Hora do primeiro exercício. Um ponto e vírgula como separador de campos nunca causa problema. Pense em um endereço como Rua A, ponto e vírgula, casa dois. Escolha no slide.",
          "durationSeconds": 14,
          "avatarLive": true,
          "card": {
            "titulo": "Exercício 1",
            "itens": [
              "Desafio",
              "Pense no endereço"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Exercício 1: mito ou realidade?",
              "nota": "Escolha uma opção no slide",
              "item": 0
            },
            {
              "t": 6.5,
              "pose": "think",
              "text": "Imagine: Rua A; casa 2",
              "nota": "Há um ; dentro do dado",
              "item": 1
            }
          ],
          "pausa": true,
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json"
        },
        {
          "speech": "É um mito. Se o dado tiver o separador, o programa enxerga um campo a mais. Há três saídas. Escolher um caractere que nunca apareça nos dados, usar um caractere de escape, ou usar prefixo de tamanho. O prefixo nunca olha o conteúdo para achar o fim do campo.",
          "durationSeconds": 20,
          "avatarLive": true,
          "card": {
            "titulo": "Correção comentada",
            "itens": [
              "É um mito",
              "Três saídas",
              "Prefixo"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "É um mito",
              "nota": "O separador pode aparecer no dado",
              "item": 0
            },
            {
              "t": 6.1,
              "pose": "point",
              "text": "Três saídas",
              "nota": "Caractere raro, escape ou prefixo",
              "item": 1
            },
            {
              "t": 15.4,
              "pose": "think",
              "text": "O prefixo ignora o conteúdo",
              "nota": "Só confia no número",
              "item": 2
            }
          ],
          "audio": "audio/s07-c2.mp3",
          "words": "audio/s07-c2.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: o Clipe 1 pausa no desafio e o Clipe 2 comenta a resposta.",
      "durationSeconds": 34
    },
    {
      "id": "s08",
      "fase": "conceito",
      "title": "Achar o registro sem a conta",
      "layout": "conceito",
      "body": "Módulo 3 · Lendo e localizando registros",
      "visual": {
        "pontos": [
          "Fixo: cabeçalho + RRN × tamanho",
          "Variável: essa conta não existe",
          "Opção 1: percorrer, pulando prefixos",
          "Opção 2: índice de byte offsets"
        ]
      },
      "clips": [
        {
          "speech": "Agora, a parte dois: lendo e localizando registros. No tamanho fixo, a posição vinha de uma conta: cabeçalho mais érre érre ene vezes o tamanho. Com tamanho variável, os registros têm tamanhos diferentes, e essa conta não existe. Percorrer o arquivo desde o início, pulando de prefixo em prefixo. Ou guardar um índice com o baite ófset de cada registro.",
          "durationSeconds": 26,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 3 · Localizar",
            "itens": [
              "Antes: a conta",
              "Sem a conta",
              "Percorrer",
              "Índice"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "rest",
              "text": "Antes: a posição vinha da conta",
              "nota": "Cabeçalho + RRN × tamanho",
              "item": 0
            },
            {
              "t": 11.2,
              "pose": "think",
              "text": "Sem a conta do RRN",
              "nota": "Tamanhos diferentes",
              "item": 1
            },
            {
              "t": 17.2,
              "pose": "point",
              "text": "Opção 1: percorrer o arquivo",
              "nota": "Pulando de prefixo em prefixo",
              "item": 2
            },
            {
              "t": 22.0,
              "pose": "point",
              "text": "Opção 2: índice de offsets",
              "nota": "É o RRN do mundo variável",
              "item": 3
            }
          ],
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json"
        }
      ],
      "durationSeconds": 26
    },
    {
      "id": "s09",
      "fase": "conceito",
      "title": "Percorrendo com prefixo",
      "layout": "processo",
      "body": "Módulo 3 · Algoritmo passo a passo",
      "visual": {
        "etapas": [
          {
            "titulo": "Ir ao início do arquivo",
            "detalhe": "rewind(f)"
          },
          {
            "titulo": "Ler o prefixo",
            "detalhe": "Diz quantos bytes de dados vêm depois"
          },
          {
            "titulo": "Pular os dados",
            "detalhe": "fseek(f, tam, SEEK_CUR), sem ler"
          },
          {
            "titulo": "Repetir até o registro n",
            "detalhe": "Só nele lemos os dados"
          }
        ]
      },
      "clips": [
        {
          "speech": "Primeiro, voltamos ao início do arquivo. Depois lemos só o prefixo, para saber o tamanho. Então pulamos os dados com éfe sik, sem lê-los. Repetimos até o registro ene. Só nele lemos os dados.",
          "durationSeconds": 17,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 3 · Percurso",
            "itens": [
              "Voltar ao início",
              "Ler o prefixo",
              "Pular os dados",
              "Repetir até n"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Voltar ao início do arquivo",
              "nota": "rewind(f)",
              "item": 0
            },
            {
              "t": 3.3,
              "pose": "point",
              "text": "Ler só o prefixo",
              "nota": "Descobre o tamanho do registro",
              "item": 1
            },
            {
              "t": 7.1,
              "pose": "point",
              "text": "Pular os dados sem ler",
              "nota": "fseek com SEEK_CUR",
              "item": 2
            },
            {
              "t": 11.3,
              "pose": "think",
              "text": "Repetir até o registro n",
              "nota": "Só nele lemos os dados",
              "item": 3
            }
          ],
          "audio": "audio/s09-c1.mp3",
          "words": "audio/s09-c1.words.json"
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s10",
      "fase": "exemplo",
      "title": "Lendo campos com separadores",
      "layout": "codigo",
      "body": "Módulo 4 · Lê um caractere por vez até achar #",
      "visual": {
        "linguagem": "c",
        "trecho": "int lerRegistro(FILE *f, char campos[][20]) {\n    int n = 0, tam = 0, c;\n    while ((c = fgetc(f)) != EOF) {\n        if (c == ';' || c == '#') {\n            campos[n][tam] = '\\0';\n            n++;\n            tam = 0;\n            if (c == '#') break;\n        } else {\n            campos[n][tam++] = (char)c;\n        }\n    }\n    return n;\n}"
      },
      "clips": [
        {
          "speech": "Primeiro, a leitura com separadores. A função lê um caractere por vez, porque precisa olhar cada baite. Se o caractere é ponto e vírgula ou cerquilha, o campo terminou. Então fechamos o texto com barra zero, passamos ao próximo campo e zeramos o tamanho. Se foi a cerquilha, o registro acabou, e o laço para. Qualquer outro caractere é letra do campo.",
          "durationSeconds": 26,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Separadores",
            "itens": [
              "Um caractere",
              "Fim do campo",
              "Fim do registro",
              "Letra do campo"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Leitura com separadores",
              "nota": "Um caractere por vez",
              "item": 0,
              "linhas": [
                1,
                3
              ]
            },
            {
              "t": 8.0,
              "pose": "point",
              "text": "O separador acha o fim do campo",
              "nota": "; fecha o campo, # fecha o registro",
              "item": 1,
              "linhas": [
                4,
                7
              ]
            },
            {
              "t": 18.2,
              "pose": "point",
              "text": "A cerquilha encerra o registro",
              "nota": "break sai do laço",
              "item": 2,
              "linhas": [
                8,
                8
              ]
            },
            {
              "t": 22.7,
              "pose": "think",
              "text": "Outro caractere é letra do campo",
              "nota": "Guardado em campos[n][tam++]",
              "item": 3,
              "linhas": [
                10,
                10
              ]
            }
          ],
          "audio": "audio/s10-c1.mp3",
          "words": "audio/s10-c1.words.json"
        }
      ],
      "durationSeconds": 26
    },
    {
      "id": "s11",
      "fase": "exemplo",
      "title": "Pulando de prefixo em prefixo",
      "layout": "codigo",
      "body": "Módulo 4 · Localiza o registro n sem ler os dados",
      "visual": {
        "linguagem": "c",
        "trecho": "void localiza(FILE *f, int n) {\n    unsigned short tam;\n    rewind(f);\n    for (int i = 0; i < n; i++) {\n        fread(&tam, sizeof(tam), 1, f);\n        fseek(f, tam, SEEK_CUR);\n    }\n}"
      },
      "clips": [
        {
          "speech": "Com prefixo, a leitura é mais rápida. Esta função posiciona o arquivo no começo do registro ene. Ela volta ao início e repete ene vezes. A cada volta, lê só o prefixo e pula os dados com éfe sik, sem lê-los. O sik cur significa: pule a partir de onde você está.",
          "durationSeconds": 21,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Localização",
            "itens": [
              "Posicionar",
              "Repetir n vezes",
              "Prefixo e salto",
              "SEEK_CUR"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Posicionar no registro n",
              "nota": "Sem ler os dados",
              "item": 0,
              "linhas": [
                1,
                8
              ]
            },
            {
              "t": 7.4,
              "pose": "point",
              "text": "Volta ao início e repete n vezes",
              "nota": "rewind e for",
              "item": 1,
              "linhas": [
                3,
                4
              ]
            },
            {
              "t": 10.7,
              "pose": "point",
              "text": "Lê o prefixo e pula os dados",
              "nota": "fread seguido de fseek",
              "item": 2,
              "linhas": [
                5,
                6
              ]
            },
            {
              "t": 16.2,
              "pose": "think",
              "text": "SEEK_CUR: a partir de agora",
              "nota": "Avança sem ler os dados",
              "item": 3,
              "linhas": [
                6,
                6
              ]
            }
          ],
          "audio": "audio/s11-c1.mp3",
          "words": "audio/s11-c1.words.json"
        }
      ],
      "durationSeconds": 21
    },
    {
      "id": "s12",
      "fase": "exemplo",
      "title": "Índice de byte offsets",
      "layout": "codigo",
      "body": "Módulo 4 · Uma varredura monta o índice, um salto lê",
      "visual": {
        "linguagem": "c",
        "trecho": "long indice[3];\nrewind(f);\nfor (int i = 0; i < 3; i++) {\n    unsigned short tam;\n    indice[i] = ftell(f);\n    fread(&tam, sizeof(tam), 1, f);\n    fseek(f, tam, SEEK_CUR);\n}\nfseek(f, indice[1], SEEK_SET);\nle(f, dados);\nprintf(\"registro 1: %s\\n\", dados);"
      },
      "clips": [
        {
          "speech": "O índice evita percorrer toda vez. Uma única varredura percorre o arquivo. Em cada volta, éfe tél anota a posição em que o registro começa. Depois lemos o prefixo e pulamos os dados, como antes. Com o índice pronto, um único éfe sik vai direto ao registro um, sem varrer o arquivo de novo.",
          "durationSeconds": 22,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Índice",
            "itens": [
              "Uma varredura",
              "Anotar a posição",
              "Prefixo e salto",
              "Salto direto"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Montando o índice",
              "nota": "Uma varredura do arquivo",
              "item": 0,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 6.0,
              "pose": "point",
              "text": "ftell anota onde o registro começa",
              "nota": "indice[i] = ftell(f)",
              "item": 1,
              "linhas": [
                5,
                5
              ]
            },
            {
              "t": 10.7,
              "pose": "point",
              "text": "Lê o prefixo e pula os dados",
              "nota": "Como no algoritmo anterior",
              "item": 2,
              "linhas": [
                6,
                7
              ]
            },
            {
              "t": 15.2,
              "pose": "think",
              "text": "Um salto leva ao registro",
              "nota": "fseek(f, indice[1], SEEK_SET)",
              "item": 3,
              "linhas": [
                9,
                11
              ]
            }
          ],
          "audio": "audio/s12-c1.mp3",
          "words": "audio/s12-c1.words.json"
        }
      ],
      "durationSeconds": 22
    },
    {
      "id": "s13",
      "fase": "conceito",
      "title": "Arquivo com prefixos e índice",
      "layout": "diagrama",
      "body": "Módulo 4 · Como o arquivo fica no disco",
      "visual": {
        "figura": "img/prefixo-e-indice.svg",
        "legenda": "Três registros com prefixo de 2 bytes. O índice guarda onde cada um começa: 0, 28 e 57."
      },
      "clips": [
        {
          "speech": "Veja isso no arquivo. Cada registro começa com dois baites de prefixo, em laranja. O primeiro começa no baite zero, o segundo no vinte e oito, o terceiro no cinquenta e sete. Esses números formam o índice, que é pequeno e cabe na memória.",
          "durationSeconds": 17,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Prefixos e índice",
            "itens": [
              "O arquivo",
              "Prefixo",
              "Offsets",
              "Índice"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "O arquivo no disco",
              "nota": "Prefixo e dados, registro a registro",
              "item": 0
            },
            {
              "t": 2.1,
              "pose": "point",
              "text": "Prefixo de 2 bytes",
              "nota": "Diz o tamanho dos dados",
              "item": 1
            },
            {
              "t": 6.8,
              "pose": "point",
              "text": "Começos: 0, 28 e 57",
              "nota": "Cada registro tem o seu offset",
              "item": 2
            },
            {
              "t": 12.9,
              "pose": "think",
              "text": "Índice de byte offsets",
              "nota": "Pequeno e na memória",
              "item": 3
            }
          ],
          "audio": "audio/s13-c1.mp3",
          "words": "audio/s13-c1.words.json"
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s14",
      "fase": "exemplo",
      "title": "Calculando os byte offsets",
      "layout": "exemplo-resolvido",
      "body": "Módulo 4 · Exemplo resolvido, passo a passo",
      "visual": {
        "problema": "Os dados dos registros têm 26, 27 e 21 bytes, e cada um tem prefixo de 2 bytes. Onde começa o registro 2?",
        "passos": [
          {
            "titulo": "Registro 0",
            "detalhe": "Começa no byte 0 e ocupa 2 + 26 = 28 bytes"
          },
          {
            "titulo": "Registro 1",
            "detalhe": "Começa no byte 28 e ocupa 2 + 27 = 29 bytes"
          },
          {
            "titulo": "Registro 2",
            "detalhe": "Começa no byte 28 + 29 = 57"
          }
        ],
        "resultado": "Índice de offsets: [0, 28, 57]. Um fseek no byte 57 chega direto ao registro 2."
      },
      "clips": [
        {
          "speech": "Vamos calcular os baites ófset passo a passo. Os dados têm vinte e seis, vinte e sete e vinte e um baites, cada um com prefixo de dois. O registro zero começa no baite zero e ocupa vinte e oito. O registro um começa no vinte e oito e ocupa vinte e nove. Somando, o registro dois começa no baite cinquenta e sete.",
          "durationSeconds": 23,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Offsets",
            "itens": [
              "Os dados",
              "Registro 0",
              "Registro 1",
              "Registro 2"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Calculando os byte offsets",
              "nota": "Prefixo de 2 bytes em cada registro",
              "item": 0
            },
            {
              "t": 9.6,
              "pose": "point",
              "text": "Registro 0: do byte 0 ao 27",
              "nota": "2 + 26 = 28 bytes",
              "item": 1
            },
            {
              "t": 13.7,
              "pose": "point",
              "text": "Registro 1 começa no byte 28",
              "nota": "2 + 27 = 29 bytes",
              "item": 2
            },
            {
              "t": 17.7,
              "pose": "think",
              "text": "Registro 2 começa no byte 57",
              "nota": "28 + 29 = 57",
              "item": 3
            }
          ],
          "audio": "audio/s14-c1.mp3",
          "words": "audio/s14-c1.words.json"
        }
      ],
      "durationSeconds": 23
    },
    {
      "id": "s15",
      "fase": "exemplo",
      "title": "Rastreando a leitura do registro 2",
      "layout": "tabela",
      "body": "Módulo 4 · Posição do arquivo a cada passo",
      "visual": {
        "colunas": [
          "Passo",
          "Prefixo lido",
          "Posição depois"
        ],
        "linhas": [
          [
            "Início",
            "—",
            "0"
          ],
          [
            "Pula o registro 0",
            "26",
            "28"
          ],
          [
            "Pula o registro 1",
            "27",
            "57"
          ],
          [
            "Lê o registro 2",
            "21",
            "80"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Agora o rastreamento da leitura do registro dois, sem índice. Lemos o prefixo vinte e seis e pulamos o registro zero. A posição vai para vinte e oito. Lemos vinte e sete e pulamos o registro um. A posição vai para cinquenta e sete. No registro dois, o prefixo é vinte e um, e lemos os dados. O arquivo termina na posição oitenta.",
          "durationSeconds": 26,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Rastreamento",
            "itens": [
              "Início",
              "Pula o 0",
              "Pula o 1",
              "Lê o 2"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Rastreando a leitura sem índice",
              "nota": "Registro 2, passo a passo",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 4.5,
              "pose": "point",
              "text": "Pula o registro 0: posição 28",
              "nota": "26 de dados mais 2 do prefixo",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 11.2,
              "pose": "point",
              "text": "Pula o registro 1: posição 57",
              "nota": "27 de dados mais 2 do prefixo",
              "item": 2,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 17.5,
              "pose": "think",
              "text": "Lê o registro 2: termina em 80",
              "nota": "57 + 2 + 21 = 80",
              "item": 3,
              "linhas": [
                4,
                4
              ]
            }
          ],
          "audio": "audio/s15-c1.mp3",
          "words": "audio/s15-c1.words.json"
        }
      ],
      "durationSeconds": 26
    },
    {
      "id": "s16",
      "fase": "pratica",
      "title": "Ordene a localização do registro",
      "layout": "ordenar",
      "body": "Módulo 4 · Exercício 2: ordene os passos",
      "visual": {
        "pergunta": "Coloque em ordem os passos para localizar o registro n sem índice:",
        "itens": [
          "Voltar ao início do arquivo",
          "Ler o prefixo do registro",
          "Pular os dados com fseek",
          "Repetir até o registro n e ler"
        ]
      },
      "clips": [
        {
          "speech": "Exercício dois. Monte a sequência para localizar o registro ene sem índice. Clique nos passos na ordem certa. Eu espero você responder.",
          "durationSeconds": 12,
          "avatarLive": true,
          "card": {
            "titulo": "Exercício 2",
            "itens": [
              "Ordenar os passos",
              "Aguardando"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Exercício 2: ordene os passos",
              "nota": "Clique nos passos na ordem",
              "item": 0
            },
            {
              "t": 8.9,
              "pose": "think",
              "text": "Pausa para responder",
              "nota": "Aguardo a sua escolha",
              "item": 1
            }
          ],
          "pausa": true,
          "audio": "audio/s16-c1.mp3",
          "words": "audio/s16-c1.words.json"
        },
        {
          "speech": "Muito bem. Primeiro voltamos ao início do arquivo. Depois lemos só o prefixo, que diz o tamanho. Então pulamos os dados e repetimos até o registro ene. Só no último passo lemos os dados.",
          "durationSeconds": 15,
          "avatarLive": true,
          "card": {
            "titulo": "Correção comentada",
            "itens": [
              "Voltar ao início",
              "Ler e pular",
              "Ler o registro"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Ordem validada",
              "nota": "Começa no início do arquivo",
              "item": 0
            },
            {
              "t": 4.4,
              "pose": "point",
              "text": "Prefixo antes dos dados",
              "nota": "O prefixo diz quanto pular",
              "item": 1
            },
            {
              "t": 12.2,
              "pose": "think",
              "text": "Dados só no último passo",
              "nota": "Até chegar ao registro n",
              "item": 2
            }
          ],
          "audio": "audio/s16-c2.mp3",
          "words": "audio/s16-c2.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: o Clipe 1 pausa no desafio e o Clipe 2 comenta a solução.",
      "durationSeconds": 27
    },
    {
      "id": "s17",
      "fase": "conceito",
      "title": "Atualizar e remover é mais difícil",
      "layout": "conceito",
      "body": "Módulo 4 · Atualização e remoção",
      "visual": {
        "pontos": [
          "Registro maior: vai para o fim, o antigo é removido",
          "Registro menor: cabe, mas sobra um pedaço",
          "Remoção deixa um buraco de tamanho variável",
          "Reaproveitar buracos: próximo tópico"
        ]
      },
      "clips": [
        {
          "speech": "Se o registro ficar maior, talvez não caiba no lugar antigo. Então gravamos o novo no fim do arquivo e marcamos o antigo como removido. Se ficar menor, cabe, mas sobra um pedaço de espaço. Ao remover, o buraco tem o tamanho do registro, que varia. Reaproveitar esses buracos é o assunto do próximo tópico.",
          "durationSeconds": 23,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Atualizar e remover",
            "itens": [
              "Atualizar",
              "Fica maior",
              "Fica menor",
              "Remover"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Se ficar maior, talvez não caiba",
              "nota": "Atualizar muda o tamanho",
              "item": 1
            },
            {
              "t": 4.4,
              "pose": "point",
              "text": "Novo no fim, antigo removido",
              "nota": "O antigo é marcado como removido",
              "item": 1
            },
            {
              "t": 9.4,
              "pose": "point",
              "text": "Menor: cabe e sobra um pedaço",
              "nota": "Fica espaço desperdiçado",
              "item": 2
            },
            {
              "t": 13.7,
              "pose": "point",
              "text": "Remoção deixa buraco variável",
              "nota": "Reaproveitar é o próximo tópico",
              "item": 3
            }
          ],
          "audio": "audio/s17-c1.mp3",
          "words": "audio/s17-c1.words.json"
        }
      ],
      "durationSeconds": 23
    },
    {
      "id": "s18",
      "fase": "conceito",
      "title": "Arquivo misto: código de tipo",
      "layout": "tabela",
      "body": "Módulo 5 · Arquivo misto",
      "visual": {
        "colunas": [
          "Registro",
          "Tipo",
          "Interpretação"
        ],
        "linhas": [
          [
            "A Ana;Sistemas",
            "A",
            "Aluno: nome e curso"
          ],
          [
            "D BD;45",
            "D",
            "Disciplina: nome e carga"
          ],
          [
            "X ???",
            "X",
            "Tipo desconhecido"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Agora a parte três: arquivo misto, blob e comparação. Em um arquivo misto, registros de tipos diferentes convivem no mesmo arquivo. Cada registro começa com um código de tipo, que diz como ler o resto. Um tipo desconhecido, como o xis, precisa ser tratado à parte. Sem o código, tudo seria lido como aluno, e as disciplinas sairiam erradas.",
          "durationSeconds": 26,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 5 · Arquivo misto",
            "itens": [
              "Um só arquivo",
              "A e D",
              "Desconhecido",
              "Sem o código"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Tipos diferentes, um só arquivo",
              "nota": "O código de tipo vem primeiro",
              "item": 0,
              "linhas": [
                1,
                3
              ]
            },
            {
              "t": 9.8,
              "pose": "point",
              "text": "A é aluno, D é disciplina",
              "nota": "Campos diferentes por tipo",
              "item": 1,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 14.8,
              "pose": "think",
              "text": "Tipo desconhecido: tratar à parte",
              "nota": "Como a linha X",
              "item": 2,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 19.9,
              "pose": "point",
              "text": "Sem o código, tudo vira aluno",
              "nota": "Os campos são lidos errado",
              "item": 3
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
      "fase": "conceito",
      "title": "BLOB fica fora do registro",
      "layout": "conceito",
      "body": "Módulo 5 · Campos muito grandes",
      "visual": {
        "pontos": [
          "BLOB: imagem, vídeo, áudio ou texto livre",
          "Guardado em blocos de disco próprios",
          "O registro guarda só um ponteiro",
          "Listar nomes não lê a foto"
        ]
      },
      "clips": [
        {
          "speech": "Alguns campos são enormes, como uma foto, um vídeo ou um texto livre. Esses campos se chamam blob. Em geral, o blob fica em blocos de disco separados, e o registro guarda só um ponteiro. Assim, listar os nomes dos alunos não precisa ler nenhuma foto.",
          "durationSeconds": 19,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 5 · BLOB",
            "itens": [
              "Campo enorme",
              "Blocos próprios",
              "Ponteiro",
              "Listagem barata"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Campos muito grandes",
              "nota": "Imagem, vídeo, áudio ou texto",
              "item": 0
            },
            {
              "t": 7.9,
              "pose": "point",
              "text": "BLOB em blocos próprios",
              "nota": "O registro guarda um ponteiro",
              "item": 1
            },
            {
              "t": 14.2,
              "pose": "think",
              "text": "Listar nomes fica barato",
              "nota": "Sem ler as fotos",
              "item": 3
            }
          ],
          "audio": "audio/s19-c1.mp3",
          "words": "audio/s19-c1.words.json"
        }
      ],
      "durationSeconds": 19
    },
    {
      "id": "s20",
      "fase": "conceito",
      "title": "Registros variáveis e blocos",
      "layout": "comparativo",
      "body": "Módulo 5 · Organização espalhada e não espalhada",
      "visual": {
        "colunas": [
          "Organização",
          "Registro",
          "Sobra no bloco"
        ],
        "linhas": [
          [
            "Espalhada",
            "Pode cruzar blocos",
            "Aproveita toda a sobra"
          ],
          [
            "Não espalhada",
            "Inteiro em um bloco",
            "Varia de bloco para bloco"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Registros variáveis também precisam caber em blocos de disco. Na espalhada, o registro pode cruzar de um bloco para outro, aproveitando toda a sobra. Na não espalhada, cada registro fica inteiro em um bloco, e a sobra varia de bloco para bloco.",
          "durationSeconds": 17,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 5 · Blocos",
            "itens": [
              "Blocos de disco",
              "Espalhada",
              "Não espalhada"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Variáveis também usam blocos",
              "nota": "O disco é lido em blocos",
              "item": 0,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 4.3,
              "pose": "point",
              "text": "Espalhada: cruza blocos",
              "nota": "Aproveita toda a sobra",
              "item": 1,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 10.2,
              "pose": "point",
              "text": "Não espalhada: inteiro no bloco",
              "nota": "A sobra varia por bloco",
              "item": 2,
              "linhas": [
                2,
                2
              ]
            }
          ],
          "audio": "audio/s20-c1.mp3",
          "words": "audio/s20-c1.words.json"
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s21",
      "fase": "sintese",
      "title": "Fixo ou variável?",
      "layout": "comparativo",
      "body": "Módulo 5 · Comparação objetiva",
      "visual": {
        "colunas": [
          "Aspecto",
          "Fixo",
          "Variável"
        ],
        "linhas": [
          [
            "Espaço usado",
            "Maior",
            "Menor"
          ],
          [
            "Achar o registro n",
            "Conta com RRN",
            "Varrer ou índice"
          ],
          [
            "Código",
            "Simples",
            "Mais trabalhoso"
          ],
          [
            "Reaproveitar buracos",
            "Fácil",
            "Difícil"
          ],
          [
            "Bom quando",
            "Tamanhos parecidos",
            "Tamanhos variam muito"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Para fechar, compare as duas formas. O fixo acha o registro com uma conta, enquanto o variável precisa varrer ou usar índice. O código do variável é mais trabalhoso, e reaproveitar buracos é mais difícil. Use o fixo quando os dados têm tamanho parecido, e o variável quando os tamanhos variam muito.",
          "durationSeconds": 21,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 5 · Comparação",
            "itens": [
              "Espaço",
              "Acesso",
              "Custo e buracos",
              "Escolha"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Fixo ou variável?",
              "nota": "Compare os aspectos",
              "item": 0,
              "linhas": [
                1,
                5
              ]
            },
            {
              "t": 3.0,
              "pose": "point",
              "text": "Achar o registro n",
              "nota": "RRN contra varredura ou índice",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 8.9,
              "pose": "point",
              "text": "Código e buracos custam mais",
              "nota": "O preço da economia",
              "item": 2,
              "linhas": [
                3,
                4
              ]
            },
            {
              "t": 14.5,
              "pose": "think",
              "text": "Escolha pelo tipo de dado",
              "nota": "Parecido: fixo. Variado: variável",
              "item": 3,
              "linhas": [
                5,
                5
              ]
            }
          ],
          "audio": "audio/s21-c1.mp3",
          "words": "audio/s21-c1.words.json"
        }
      ],
      "durationSeconds": 21
    },
    {
      "id": "s22",
      "fase": "pratica",
      "title": "Em que byte começa o registro 2?",
      "layout": "quiz",
      "body": "Módulo 6 · Exercício 3: calcule o byte offset",
      "visual": {
        "pergunta": "Os dados de três registros têm 10, 20 e 30 bytes, cada um com prefixo de 2 bytes. Em que byte começa o registro 2?",
        "opcoes": [
          {
            "texto": "No byte 30",
            "correta": false,
            "feedback": "Faltou somar os prefixos: 10 + 20 ignora os 2 bytes de cada registro."
          },
          {
            "texto": "No byte 32",
            "correta": false,
            "feedback": "Você contou só um prefixo. Cada registro anterior tem o seu."
          },
          {
            "texto": "No byte 34",
            "correta": true,
            "feedback": "Correto! O registro 0 ocupa 12 bytes, o registro 1 ocupa 22, e 12 + 22 = 34."
          },
          {
            "texto": "No byte 36",
            "correta": false,
            "feedback": "36 é onde ficam os dados do registro 2, depois do prefixo dele. O registro começa antes, no prefixo."
          }
        ],
        "dica": "O registro 2 começa depois dos registros 0 e 1 inteiros, com prefixo.",
        "explicacao": "Offset do registro 2 = (2 + 10) + (2 + 20) = 34."
      },
      "clips": [
        {
          "speech": "Exercício três, para fechar. Os dados de três registros têm dez, vinte e trinta baites, cada um com prefixo de dois. Em que baite começa o registro dois? Responda no slide. Eu espero você.",
          "durationSeconds": 16,
          "avatarLive": true,
          "card": {
            "titulo": "Exercício 3",
            "itens": [
              "Calcular o offset",
              "Aguardando"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Exercício 3: calcule o offset",
              "nota": "Some registros inteiros, com prefixo",
              "item": 0
            },
            {
              "t": 12.2,
              "pose": "think",
              "text": "Pausa para responder",
              "nota": "Aguardo a sua escolha",
              "item": 1
            }
          ],
          "pausa": true,
          "audio": "audio/s22-c1.mp3",
          "words": "audio/s22-c1.words.json"
        },
        {
          "speech": "O certo é trinta e quatro. O registro zero ocupa doze baites, e o registro um ocupa vinte e dois. Doze mais vinte e dois dá trinta e quatro. Quem respondeu trinta esqueceu os prefixos.",
          "durationSeconds": 14,
          "avatarLive": true,
          "card": {
            "titulo": "Correção comentada",
            "itens": [
              "Resposta 34",
              "12 + 22",
              "Prefixos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Resposta: byte 34",
              "nota": "Cada registro entra com o prefixo",
              "item": 0
            },
            {
              "t": 2.1,
              "pose": "point",
              "text": "12 + 22 = 34",
              "nota": "Registros 0 e 1, inteiros",
              "item": 1
            },
            {
              "t": 10.4,
              "pose": "think",
              "text": "Não esqueça os prefixos",
              "nota": "30 ignora 2 bytes por registro",
              "item": 2
            }
          ],
          "audio": "audio/s22-c2.mp3",
          "words": "audio/s22-c2.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: o Clipe 1 pausa no exercício e o Clipe 2 comenta a resposta.",
      "durationSeconds": 30
    },
    {
      "id": "s23",
      "fase": "sintese",
      "title": "Resumo da aula",
      "layout": "recap",
      "body": "Síntese · Toque nos cartões para ver a resposta",
      "visual": {
        "cartoes": [
          {
            "frente": "Por que variável?",
            "verso": "Cada registro ocupa só o necessário, sem desperdício."
          },
          {
            "frente": "Como marcar os limites?",
            "verso": "Prefixo de tamanho, separador ou índice de offsets."
          },
          {
            "frente": "Achar o registro n",
            "verso": "Pular de prefixo em prefixo ou usar o índice de offsets."
          },
          {
            "frente": "Misto e BLOB",
            "verso": "Código de tipo no começo do registro. BLOB fora, com ponteiro."
          }
        ]
      },
      "clips": [
        {
          "speech": "Vamos resumir. Marcamos os limites com prefixo, separador ou índice, e o prefixo evita o problema do separador. Para achar o registro ene, pulamos de prefixo em prefixo ou usamos o índice de baite ófset. Um arquivo misto usa o código de tipo, e o blob fica fora do registro, com um ponteiro. No próximo tópico, vamos ordenar arquivos grandes e reaproveitar os buracos das remoções.",
          "durationSeconds": 28,
          "avatarLive": true,
          "card": {
            "titulo": "Síntese · Resumo",
            "itens": [
              "Só o necessário",
              "Marcar limites",
              "Localizar",
              "Misto e BLOB"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Resumo da aula",
              "nota": "Toque nos cartões para revisar",
              "item": 0
            },
            {
              "t": 1.7,
              "pose": "point",
              "text": "Prefixo, separador ou índice",
              "nota": "Três formas de marcar limites",
              "item": 1
            },
            {
              "t": 8.7,
              "pose": "point",
              "text": "Achar o registro n",
              "nota": "Pular prefixos ou usar o índice",
              "item": 2
            },
            {
              "t": 14.9,
              "pose": "think",
              "text": "Misto e BLOB",
              "nota": "Código de tipo e ponteiro",
              "item": 3
            }
          ],
          "audio": "audio/s23-c1.mp3",
          "words": "audio/s23-c1.words.json"
        }
      ],
      "durationSeconds": 28
    }
  ]
}
```
