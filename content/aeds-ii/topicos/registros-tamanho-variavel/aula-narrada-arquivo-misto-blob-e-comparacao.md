```aula-narrada
{
  "tema": "Arquivo misto, BLOB e comparação",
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
    "audioSubdir": "arquivo-misto-blob-e-comparacao"
  },
  "slides": [
    {
      "id": "s01",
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
          "audio": "audio/arquivo-misto-blob-e-comparacao/s01-c1.mp3",
          "words": "audio/arquivo-misto-blob-e-comparacao/s01-c1.words.json"
        }
      ],
      "durationSeconds": 26
    },
    {
      "id": "s02",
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
          "audio": "audio/arquivo-misto-blob-e-comparacao/s02-c1.mp3",
          "words": "audio/arquivo-misto-blob-e-comparacao/s02-c1.words.json"
        }
      ],
      "durationSeconds": 19
    },
    {
      "id": "s03",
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
          "audio": "audio/arquivo-misto-blob-e-comparacao/s03-c1.mp3",
          "words": "audio/arquivo-misto-blob-e-comparacao/s03-c1.words.json"
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s04",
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
              "t": 3,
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
          "audio": "audio/arquivo-misto-blob-e-comparacao/s04-c1.mp3",
          "words": "audio/arquivo-misto-blob-e-comparacao/s04-c1.words.json"
        }
      ],
      "durationSeconds": 21
    },
    {
      "id": "s05",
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
          "audio": "audio/arquivo-misto-blob-e-comparacao/s05-c1.mp3",
          "words": "audio/arquivo-misto-blob-e-comparacao/s05-c1.words.json"
        }
      ],
      "durationSeconds": 28
    }
  ]
}
```
