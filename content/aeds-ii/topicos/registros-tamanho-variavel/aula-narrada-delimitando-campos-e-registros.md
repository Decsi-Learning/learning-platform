```aula-narrada
{
  "tema": "Delimitando campos e registros",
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
    },
    "audioSubdir": "delimitando-campos-e-registros"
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
              "t": 8,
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
          "audio": "audio/delimitando-campos-e-registros/s01-c1.mp3",
          "words": "audio/delimitando-campos-e-registros/s01-c1.words.json"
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
          "audio": "audio/delimitando-campos-e-registros/s02-c1.mp3",
          "words": "audio/delimitando-campos-e-registros/s02-c1.words.json"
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
          "audio": "audio/delimitando-campos-e-registros/s03-c1.mp3",
          "words": "audio/delimitando-campos-e-registros/s03-c1.words.json"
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
          "audio": "audio/delimitando-campos-e-registros/s04-c1.mp3",
          "words": "audio/delimitando-campos-e-registros/s04-c1.words.json"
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
          "audio": "audio/delimitando-campos-e-registros/s05-c1.mp3",
          "words": "audio/delimitando-campos-e-registros/s05-c1.words.json"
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
          "audio": "audio/delimitando-campos-e-registros/s06-c1.mp3",
          "words": "audio/delimitando-campos-e-registros/s06-c1.words.json"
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
          "audio": "audio/delimitando-campos-e-registros/s07-c1.mp3",
          "words": "audio/delimitando-campos-e-registros/s07-c1.words.json"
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
          "audio": "audio/delimitando-campos-e-registros/s07-c2.mp3",
          "words": "audio/delimitando-campos-e-registros/s07-c2.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: o Clipe 1 pausa no desafio e o Clipe 2 comenta a resposta.",
      "durationSeconds": 34
    }
  ]
}
```
