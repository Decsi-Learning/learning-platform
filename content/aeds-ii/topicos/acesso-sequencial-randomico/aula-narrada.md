```aula-narrada
{
  "tema": "Acesso Sequencial e Acesso Randômico em Arquivos",
  "config": {
    "personagem": "Professor AEDS 2",
    "arquitetura": "avatarLive",
    "maxSlides": 30,
    "charsPorSegundo": 14.5,
    "glossarioPronuncia": {
      "AEDS 2": "AEDS dois",
      "RRN": "érre érre ene",
      "bytes": "baites",
      "buffer": "bâfer",
      "CSV": "cê ésse vê",
      "\"r+b\"": "érre mais bê",
      "fseek": "éfe síque",
      "ftell": "éfe tél",
      "fread": "éfe ríd",
      "fwrite": "éfe ráite",
      "rewind": "ri-uáind",
      "sizeof": "sáize óf",
      "long": "lóng",
      "O(1)": "ó de um",
      "O(B)": "ó de bê",
      "O(log n)": "ó de log de ene"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "Como achar um cliente entre milhões?",
      "layout": "gancho",
      "body": "Módulo 1 · Navegando nos bytes de um arquivo em disco",
      "visual": {
        "cenario": "Um arquivo ordenado guarda 5 milhões de clientes em disco. Seu sistema precisa localizar exatamente 1 cadastro pelo código.",
        "palpite": {
          "pergunta": "Qual estratégia evita ler milhões de registros anteriores em disco?",
          "opcoes": [
            {
              "texto": "Acesso sequencial, lendo do início até encontrar a chave",
              "feedback": "Mesmo ordenado, o acesso sequencial precisa passar pelos blocos anteriores, lendo até metade ou todo o arquivo."
            },
            {
              "texto": "Acesso randômico, saltando direto para posições calculadas do arquivo",
              "correta": true,
              "feedback": "Isso mesmo! Com acesso randômico, podemos saltar diretamente pelo arquivo sem ler tudo o que vem antes."
            }
          ],
          "dica": "Pense na diferença entre ler um livro página por página e abrir direto na página desejada."
        }
      },
      "clips": [
        {
          "speech": "Nos tópicos anteriores, vimos como organizar dados em blocos e registros no disco. Agora vem a pergunta central: como o seu programa navega até o registro certo entre cinco milhões de clientes? Dê o seu palpite na tela antes de continuar.",
          "durationSeconds": 17,
          "pausa": true,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 1 · Desafio",
            "itens": [
              "Tópico anterior",
              "Navegar em disco",
              "Seu palpite"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Do armazenamento à navegação",
              "nota": "Como chegar ao registro certo?",
              "item": 0
            },
            {
              "t": 8.08,
              "pose": "point",
              "text": "Cinco milhões de clientes",
              "nota": "Como evitar leituras inúteis?",
              "item": 1
            },
            {
              "t": 13.04,
              "pose": "think",
              "text": "Qual estratégia escolher?",
              "nota": "Responda para continuar",
              "item": 2
            }
          ],
          "audio": "audio/s01-c1.mp3",
          "words": "audio/s01-c1.words.json"
        },
        {
          "speech": "Quando queremos localizar um único registro rapidamente, o caminho é o acesso randômico. Ele permite reposicionar a leitura direto para o ponto certo, sem ter que passar por todos os blocos anteriores.",
          "durationSeconds": 14,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 1 · Resposta",
            "itens": [
              "Acesso randômico",
              "Salto direto"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A resposta é acesso randômico",
              "nota": "Para consultas pontuais rápidas",
              "item": 0
            },
            {
              "t": 6,
              "pose": "think",
              "text": "Salto direto ao ponto",
              "nota": "Sem ler registros anteriores",
              "item": 1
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
      "body": "Módulo 1 · Objetivos de aprendizagem e conexão com a trilha",
      "visual": {
        "topicos": [
          "Controlar o ponteiro de arquivo (cursor) em bytes",
          "Comparar custos em E/S do acesso sequencial e randômico",
          "Calcular deslocamentos com tamanho fixo e RRN",
          "Implementar leitura, atualização in-place e busca binária em C"
        ]
      },
      "conexao": {
        "texto": "Conecta Memória Secundária (blocos e seek) e Arquivos (registros fixos, variáveis e cabeçalho)."
      },
      "clips": [
        {
          "speech": "Nesta aula, você vai entender como o ponteiro de arquivo controla a posição em baites e como medir o custo real de leitura no disco. Depois, vamos ligar tamanho fixo ao érre érre ene e implementar busca binária e atualização no lugar em C.",
          "durationSeconds": 16,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 1 · Objetivos",
            "itens": [
              "Cursor em bytes",
              "Custos em E/S",
              "RRN e código em C"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Ponteiro de arquivo",
              "nota": "Controle exato em bytes",
              "item": 0
            },
            {
              "t": 4.88,
              "pose": "point",
              "text": "Métrica: acessos a blocos",
              "nota": "Custo real em disco",
              "item": 1
            },
            {
              "t": 8.08,
              "pose": "think",
              "text": "RRN, fseek e busca binária",
              "nota": "Implementação segura em C",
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
      "title": "O ponteiro de arquivo marca o byte",
      "layout": "diagrama",
      "body": "Módulo 2 · O cursor indica onde ocorrerá a próxima operação",
      "visual": {
        "figura": "img/ponteirodearquivo.png",
        "legenda": "Ponteiro de arquivo (cursor) no byte 0; ler ou escrever k bytes avança o cursor em k posições."
      },
      "glossario": {
        "Cursor (file offset)": "Número inteiro que indica em qual byte ocorrerá a próxima leitura ou escrita.",
        "EOF (End of File)": "Marca lógica após o último byte válido do arquivo."
      },
      "clips": [
        {
          "speech": "Ao abrir um arquivo, o sistema operacional mantém um número inteiro chamado ponteiro de arquivo, ou cursor. Quando você lê ou grava cá baites, esse cursor avança cá posições para a frente. No acesso sequencial ele só anda em ordem; no randômico, você move o cursor para qualquer posição.",
          "durationSeconds": 20,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Cursor",
            "itens": [
              "Ponteiro de arquivo",
              "Avanço automático",
              "Sequencial × randômico"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Um número inteiro no SO",
              "nota": "Indica o próximo byte",
              "item": 0
            },
            {
              "t": 6.88,
              "pose": "point",
              "text": "Leu k bytes? Avança k",
              "nota": "Movimento automático",
              "item": 1
            },
            {
              "t": 12.48,
              "pose": "think",
              "text": "Mover define o padrão",
              "nota": "Em ordem ou por salto direto",
              "item": 2
            }
          ],
          "audio": "audio/s03-c1.mp3",
          "words": "audio/s03-c1.words.json"
        }
      ],
      "durationSeconds": 20
    },
    {
      "id": "s04",
      "fase": "conceito",
      "title": "Acesso sequencial segue um após outro",
      "layout": "definicao",
      "body": "Módulo 2 · Leitura em ordem do início ao EOF",
      "visual": {
        "termo": "Acesso sequencial",
        "definicao": "Os registros são lidos ou gravados em ordem, um após o outro, do byte 0 até encontrar a chave ou atingir o EOF.",
        "exemplo": "Ler uma fita cassete ou um caderno sem índice: para chegar à 50ª anotação, passe pelas 49 anteriores.",
        "contraexemplo": "Tentar saltar direto para o meio de um arquivo de texto CSV sem saber quantos bytes cada linha ocupa."
      },
      "clips": [
        {
          "speech": "No acesso sequencial, o programa percorre o arquivo do início ao fim, um registro depois do outro. É como ouvir uma fita cassete ou procurar a quinquagésima linha de um caderno sem índice: você precisa passar pelas quarenta e nove anteriores. Por seguir a ordem exata, ele funciona tanto com tamanho fixo quanto com tamanho variável.",
          "durationSeconds": 21,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Sequencial",
            "itens": [
              "Ordem contínua",
              "Analogia do caderno",
              "Fixo ou variável"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "rest",
              "text": "Do início até o fim",
              "nota": "Um registro após o outro",
              "item": 0
            },
            {
              "t": 6.72,
              "pose": "point",
              "text": "Sem pular etapas",
              "nota": "49 antes do 50º registro",
              "item": 1
            },
            {
              "t": 15.12,
              "pose": "think",
              "text": "Aceita tamanho variável",
              "nota": "Sem desperdício com padding",
              "item": 2
            }
          ],
          "audio": "audio/s04-c1.mp3",
          "words": "audio/s04-c1.words.json"
        }
      ],
      "durationSeconds": 21
    },
    {
      "id": "s05",
      "fase": "conceito",
      "title": "Indicador de tamanho evita ambiguidade",
      "layout": "diagrama",
      "body": "Módulo 2 · Registros variáveis precisam marcar onde terminam",
      "visual": {
        "figura": "img/indicadordetamanho.png",
        "legenda": "Um inteiro antes de cada registro informa quantos bytes ler em seguida: 24, depois 31, depois 19 até o EOF."
      },
      "clips": [
        {
          "speech": "Veja como o acesso sequencial lida com registros de tamanhos diferentes sem se perder. Antes de cada registro vem um indicador de tamanho: vinte e quatro baites para Ana, trinta e um para Carlos Eduardo, dezenove para Lia. Outra opção são delimitadores, como ponto e vírgula e quebra de linha nos arquivos cê ésse vê.",
          "durationSeconds": 20,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Variável",
            "itens": [
              "Indicador de tamanho",
              "Leitura exata",
              "Delimitadores"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Tamanhos misturados",
              "nota": "Cada registro ocupa o necessário",
              "item": 0
            },
            {
              "t": 5.52,
              "pose": "point",
              "text": "24, depois 31, depois 19 bytes",
              "nota": "O prefixo guia o cursor",
              "item": 1
            },
            {
              "t": 14.24,
              "pose": "think",
              "text": "Ou use delimitadores",
              "nota": "Como ; e \\n no CSV",
              "item": 2
            }
          ],
          "audio": "audio/s05-c1.mp3",
          "words": "audio/s05-c1.words.json"
        }
      ],
      "durationSeconds": 20
    },
    {
      "id": "s06",
      "fase": "conceito",
      "title": "Custos em E/S no acesso sequencial",
      "layout": "tabela",
      "body": "Módulo 2 · Arquivo com n registros em B blocos no disco",
      "visual": {
        "colunas": [
          "Operação",
          "Funcionamento",
          "Custo em E/S"
        ],
        "linhas": [
          [
            "Percurso completo",
            "Lê do início ao EOF",
            "O(B)"
          ],
          [
            "Busca desordenada",
            "Lê até achar ou EOF",
            "Médio B/2 · Pior O(B)"
          ],
          [
            "Busca ordenada",
            "Para se chave > alvo",
            "Médio B/2 · Pior O(B)"
          ],
          [
            "Inserção no fim",
            "Grava após o último byte",
            "O(1)"
          ],
          [
            "Alterar/remover meio",
            "Exige reescrever arquivo",
            "O(B)"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Em memória secundária, o que pesa é o número de blocos bê transferidos do disco. Para varrer tudo ou buscar uma chave, lemos bloco por bloco em ordem. Mesmo com o arquivo ordenado, você só pode parar antes quando encontra uma chave maior; no pior caso, ainda lê ó de bê blocos.",
          "durationSeconds": 19,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Leitura e busca",
            "itens": [
              "Métrica em blocos B",
              "Parada antecipada",
              "Pior caso O(B)"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Medimos acessos a blocos B",
              "nota": "Não apenas comparações na CPU",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 5.36,
              "pose": "point",
              "text": "Busca lê em média B/2 blocos",
              "nota": "Do início até achar ou EOF",
              "item": 1,
              "linhas": [
                2,
                3
              ]
            },
            {
              "t": 12.24,
              "pose": "think",
              "text": "Ordenado? Para se chave > alvo",
              "nota": "Pior caso segue O(B)",
              "item": 2,
              "linhas": [
                3,
                3
              ]
            }
          ],
          "audio": "audio/s06-c1.mp3",
          "words": "audio/s06-c1.words.json"
        },
        {
          "speech": "Inserir no final do arquivo custa ó de um, porque basta gravar depois do último baite. Já inserir ordenado, alterar ou apagar fisicamente um registro variável no meio desloca tudo o que vem depois. Na prática, isso obriga a reescrever o arquivo inteiro, custando ó de bê.",
          "durationSeconds": 19,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Escrita e custo",
            "itens": [
              "Append O(1)",
              "Meio exige reescrita"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "No fim (append): apenas O(1)",
              "nota": "Não desloca outros registros",
              "item": 0,
              "linhas": [
                4,
                4
              ]
            },
            {
              "t": 6.16,
              "pose": "think",
              "text": "No meio: reescrever tudo O(B)",
              "nota": "Deslocamentos seguintes mudam",
              "item": 1,
              "linhas": [
                5,
                5
              ]
            }
          ],
          "audio": "audio/s06-c2.mp3",
          "words": "audio/s06-c2.words.json"
        }
      ],
      "motivoClipeExtra": "O clipe 1 analisa leitura e busca; o clipe 2 compara append e reescrita no meio.",
      "durationSeconds": 38
    },
    {
      "id": "s07",
      "fase": "conceito",
      "title": "Acesso randômico salta direto ao byte",
      "layout": "definicao",
      "body": "Módulo 2 · Posicionar o cursor sem ler registros anteriores",
      "visual": {
        "termo": "Acesso randômico (direto)",
        "definicao": "O programa reposiciona o cursor diretamente para o deslocamento em bytes do registro desejado, sem ler os anteriores.",
        "exemplo": "Abrir um livro direto na página 184 ou acessar v[42] em um vetor na memória RAM.",
        "contraexemplo": "Tentar calcular o byte inicial de um registro de tamanho variável sem manter uma tabela de índices."
      },
      "clips": [
        {
          "speech": "No acesso randômico, também chamado de acesso direto, o programa salta direto para o baite desejado. É como abrir um livro na página cento e oitenta e quatro ou ler a posição quarenta e dois de um vetor na RAM. Mas atenção: sem um índice, você não consegue fazer esse salto se os registros tiverem tamanhos variados.",
          "durationSeconds": 20,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Randômico",
            "itens": [
              "Salto direto",
              "Como v[42] na RAM",
              "Exige cálculo ou índice"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Salto direto ao byte certo",
              "nota": "Sem ler registros anteriores",
              "item": 0
            },
            {
              "t": 6.88,
              "pose": "point",
              "text": "Como acessar v[42] na RAM",
              "nota": "Vai direto ao ponto",
              "item": 1
            },
            {
              "t": 13.12,
              "pose": "think",
              "text": "Tamanho variável sem índice?",
              "nota": "Não há fórmula direta",
              "item": 2
            }
          ],
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json"
        }
      ],
      "durationSeconds": 20
    },
    {
      "id": "s08",
      "fase": "conceito",
      "title": "Tamanho fixo e a fórmula do RRN",
      "layout": "conceito",
      "body": "Módulo 3 · offset = tamanho_cabecalho + RRN × tamanho_registro",
      "visual": {
        "pontos": [
          "RRN (Relative Record Number): numera registros de 0 até n - 1",
          "Com cabeçalho: offset = tamanho_cabecalho + RRN × tamanho_registro",
          "Sem cabeçalho: offset = RRN × tamanho_registro",
          "Tamanho variável exige índice com offsets (próximo módulo)"
        ]
      },
      "erroComum": "Somar manualmente os tamanhos dos campos em vez de usar sizeof(Struct); o padding altera o tamanho real.",
      "clips": [
        {
          "speech": "Quando todos os registros têm o mesmo tamanho fixo, numeramos cada um a partir do zero: é o érre érre ene. Com essa numeração, uma única multiplicação diz em que baite o registro começa, somando o tamanho do cabeçalho quando existir. E em C, use sempre sáize óf da estrutura, porque o compilador pode inserir preenchimento entre os campos.",
          "durationSeconds": 23,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 3 · Fórmula RRN",
            "itens": [
              "RRN começa em 0",
              "Multiplicação direta",
              "Use sizeof em C"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Registros iguais → RRN 0, 1, 2...",
              "nota": "Relative Record Number",
              "item": 0
            },
            {
              "t": 7.52,
              "pose": "point",
              "text": "cabeçalho + RRN × tamanho",
              "nota": "Fórmula exata do offset",
              "item": 1
            },
            {
              "t": 15.68,
              "pose": "think",
              "text": "Sempre use sizeof(Registro)",
              "nota": "Evita erro por padding da struct",
              "item": 2
            }
          ],
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json"
        }
      ],
      "durationSeconds": 23
    },
    {
      "id": "s09",
      "fase": "conceito",
      "title": "Exemplo visual: cabeçalho e RRN 2",
      "layout": "diagrama",
      "body": "Módulo 3 · Cabeçalho de 16 bytes e registros fixos de 52 bytes",
      "visual": {
        "figura": "img/registrofixoerrn.png",
        "legenda": "Cabeçalho nos bytes 0–15; RRN 0 em 16–67, RRN 1 em 68–119 e RRN 2 em 120–171 (120 = 16 + 2 × 52)."
      },
      "clips": [
        {
          "speech": "Observe o mapa de baites na figura. O cabeçalho ocupa os primeiros dezesseis baites, do zero ao quinze. Depois vêm os alunos, cada um com cinquenta e dois baites: registro zero no dezesseis, registro um no sessenta e oito. Para ler o érre érre ene dois, multiplicamos dois por cinquenta e dois e somamos dezesseis: salto direto para o baite cento e vinte.",
          "durationSeconds": 25,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 3 · Mapa de bytes",
            "itens": [
              "Cabeçalho: 0 a 15",
              "Registros de 52 B",
              "RRN 2 → byte 120"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Cabeçalho nos bytes 0 a 15",
              "nota": "Primeiros 16 bytes reservados",
              "item": 0
            },
            {
              "t": 7.68,
              "pose": "point",
              "text": "Cada aluno ocupa 52 bytes",
              "nota": "RRN 0 no 16, RRN 1 no 68",
              "item": 1
            },
            {
              "t": 15.76,
              "pose": "think",
              "text": "16 + 2 × 52 = byte 120",
              "nota": "Salta sem ler 0 e 1",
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
      "title": "Primitivas de controle do cursor em C",
      "layout": "tabela",
      "body": "Módulo 3 · Movendo e consultando o ponteiro em stdio.h",
      "visual": {
        "colunas": [
          "Ação",
          "Função em C",
          "Referência"
        ],
        "linhas": [
          [
            "Mover do início",
            "fseek(fp, offset, SEEK_SET)",
            "Byte 0"
          ],
          [
            "Mover da posição atual",
            "fseek(fp, delta, SEEK_CUR)",
            "Cursor atual"
          ],
          [
            "Mover a partir do fim",
            "fseek(fp, delta, SEEK_END)",
            "EOF"
          ],
          [
            "Consultar byte atual",
            "ftell(fp)",
            "Retorna long"
          ],
          [
            "Voltar ao início",
            "rewind(fp)",
            "Equivale a byte 0"
          ]
        ]
      },
      "aprofundamento": "Com total_bytes = ftell(fp) no EOF, n = (total_bytes - tamanho_cabecalho) / sizeof(Registro) em O(1).",
      "clips": [
        {
          "speech": "Na biblioteca padrão de C, éfe síque move o cursor a partir de três referências: do início do arquivo, da posição atual ou do fim. A função éfe tél devolve em qual baite o cursor está agora, e ri-uáind volta direto para o zero. Um truque clássico é ir até o fim e chamar éfe tél: dividindo pelo tamanho do registro, você descobre quantos registros existem em ó de um.",
          "durationSeconds": 24,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 3 · Primitivas C",
            "itens": [
              "fseek (3 origens)",
              "ftell e rewind",
              "Contar registros O(1)"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "fseek: início, atual ou fim",
              "nota": "SEEK_SET, SEEK_CUR, SEEK_END",
              "item": 0,
              "linhas": [
                1,
                3
              ]
            },
            {
              "t": 8.88,
              "pose": "point",
              "text": "ftell lê posição; rewind zera",
              "nota": "Controle completo em stdio.h",
              "item": 1,
              "linhas": [
                4,
                5
              ]
            },
            {
              "t": 15.2,
              "pose": "think",
              "text": "SEEK_END + ftell → total n",
              "nota": "Tamanho total em O(1)",
              "item": 2,
              "linhas": [
                3,
                4
              ]
            }
          ],
          "audio": "audio/s10-c1.mp3",
          "words": "audio/s10-c1.words.json"
        }
      ],
      "durationSeconds": 24
    },
    {
      "id": "s11",
      "fase": "conceito",
      "title": "Sequencial versus randômico em resumo",
      "layout": "comparativo",
      "body": "Módulo 3 · Custos e usos típicos dos dois padrões",
      "visual": {
        "colunas": [
          "Critério",
          "Acesso sequencial",
          "Acesso randômico"
        ],
        "linhas": [
          [
            "Leitura do registro k",
            "O(k) — lê anteriores",
            "O(1) — salto por offset"
          ],
          [
            "Busca (ordenado)",
            "O(B) com parada antecipada",
            "O(log n) — pesquisa binária"
          ],
          [
            "Atualização",
            "O(B) — reescrita",
            "O(1) — in-place"
          ],
          [
            "Remoção",
            "O(B) — física",
            "O(1) — lógica (lápide)"
          ],
          [
            "Varredura de 100%",
            "Excelente (prefetching)",
            "Mais lenta se aleatória"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Compare os dois modelos. Para ler um registro específico, o randômico salta em ó de um, enquanto o sequencial lê todos os anteriores. Em arquivo ordenado, o acesso direto permite pesquisa binária em ó de log de ene leituras, contra ó de bê na varredura sequencial.",
          "durationSeconds": 18,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 3 · Leitura e busca",
            "itens": [
              "Salto O(1)",
              "Binária O(log n)"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Registro k: O(k) × O(1)",
              "nota": "Salto direto vence no pontual",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 9.6,
              "pose": "point",
              "text": "Ordenado: O(B) × O(log n)",
              "nota": "Pesquisa binária no disco",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            }
          ],
          "audio": "audio/s11-c1.mp3",
          "words": "audio/s11-c1.words.json"
        },
        {
          "speech": "Na manutenção de tamanho fixo, o randômico atualiza no mesmo lugar e remove marcando uma lápide, ambos em ó de um. Mas olhe a última linha: quando você precisa ler todos os dados do arquivo, o sequencial aproveita blocos contíguos e leitura antecipada.",
          "durationSeconds": 17,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 3 · Escrita e varredura",
            "itens": [
              "In-place e lápide O(1)",
              "Varredura: sequencial vence"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Atualizar/remover: O(1)",
              "nota": "Sem reescrever o restante",
              "item": 0,
              "linhas": [
                3,
                4
              ]
            },
            {
              "t": 7.84,
              "pose": "think",
              "text": "Ler 100%? Sequencial vence",
              "nota": "Aproveita buffer e prefetching",
              "item": 1,
              "linhas": [
                5,
                5
              ]
            }
          ],
          "audio": "audio/s11-c2.mp3",
          "words": "audio/s11-c2.words.json"
        }
      ],
      "motivoClipeExtra": "O clipe 1 compara leitura pontual e busca; o clipe 2 compara alteração/remoção e varredura total.",
      "durationSeconds": 35
    },
    {
      "id": "s12",
      "fase": "conceito",
      "title": "Pesquisa binária direto no disco",
      "layout": "processo",
      "body": "Módulo 4 · Registros de tamanho fixo ordenados pela chave · O(log n)",
      "visual": {
        "etapas": [
          {
            "titulo": "1. Calcular meio",
            "detalhe": "meio = esq + (dir - esq) / 2"
          },
          {
            "titulo": "2. Saltar ao meio",
            "detalhe": "fseek(arq, meio * sizeof(Registro), SEEK_SET)"
          },
          {
            "titulo": "3. Ler e comparar",
            "detalhe": "Lê apenas 1 registro e compara a chave"
          },
          {
            "titulo": "4. Descartar metade",
            "detalhe": "Ajusta esq ou dir; 1.000.000 de registros ≤ 20 leituras"
          }
        ]
      },
      "clips": [
        {
          "speech": "Quando o arquivo tem tamanho fixo e está ordenado pela chave, rodamos a pesquisa binária direto no disco. A cada passo, calculamos o índice do meio, saltamos para lá com éfe síque e lemos um único registro. Em um milhão de registros, o pior caso faz no máximo vinte leituras, contra até todo o arquivo na busca sequencial.",
          "durationSeconds": 21,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Binária em disco",
            "itens": [
              "Calcula meio",
              "Salta e lê 1",
              "1M ≤ 20 leituras"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Tamanho fixo + ordenado",
              "nota": "Pré-condição da busca binária",
              "item": 0
            },
            {
              "t": 6.56,
              "pose": "point",
              "text": "Calcula meio, fseek, lê 1",
              "nota": "Descarta metade por iteração",
              "item": 1
            },
            {
              "t": 13.52,
              "pose": "think",
              "text": "1 milhão → até 20 leituras",
              "nota": "teto de log2(1.000.000) = 20",
              "item": 2
            }
          ],
          "audio": "audio/s12-c1.mp3",
          "words": "audio/s12-c1.words.json"
        }
      ],
      "durationSeconds": 21
    },
    {
      "id": "s13",
      "fase": "conceito",
      "title": "Atualização no lugar e remoção lógica",
      "layout": "processo",
      "body": "Módulo 4 · Alterar sem reescrever o arquivo inteiro",
      "visual": {
        "etapas": [
          {
            "titulo": "1. Ler o registro",
            "detalhe": "fseek até o offset do RRN e fread para a RAM"
          },
          {
            "titulo": "2. Modificar na RAM",
            "detalhe": "Altera o campo (ex.: nota) ou marca lápide ativo = 0"
          },
          {
            "titulo": "3. Voltar o cursor",
            "detalhe": "Reposiciona para o MESMO offset antes de gravar"
          },
          {
            "titulo": "4. Sobrescrever (in-place)",
            "detalhe": "fwrite grava por cima sem mover os demais registros"
          }
        ]
      },
      "erroComum": "Esquecer de chamar fseek novamente após fread: a escrita acaba sobrescrevendo o registro rrn + 1.",
      "clips": [
        {
          "speech": "Para atualizar um campo ou remover logicamente em ó de um, o registro precisa manter o mesmo tamanho. Você lê o registro para a RAM, muda a nota ou marca a lápide de removido, e grava por cima. O detalhe que derruba em prova: o éfe ríd avança o cursor, então você precisa voltar ao mesmo deslocamento antes do éfe ráite.",
          "durationSeconds": 22,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · In-place e lápide",
            "itens": [
              "Ler para a RAM",
              "Alterar ou lápide",
              "Voltar cursor antes"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Lê o registro no offset",
              "nota": "Atualização ou lápide em O(1)",
              "item": 0
            },
            {
              "t": 8.56,
              "pose": "point",
              "text": "Altera na RAM ou marca lápide",
              "nota": "Mesmo tamanho em bytes",
              "item": 1
            },
            {
              "t": 12.8,
              "pose": "think",
              "text": "fread avançou! Volte o cursor",
              "nota": "Ou sobrescreve o RRN seguinte",
              "item": 2
            }
          ],
          "audio": "audio/s13-c1.mp3",
          "words": "audio/s13-c1.words.json"
        }
      ],
      "durationSeconds": 22
    },
    {
      "id": "s14",
      "fase": "conceito",
      "title": "Acesso randômico é sempre mais rápido?",
      "layout": "mito-realidade",
      "body": "Módulo 4 · Caso especial: 1.000.000 de registros em 10.000 blocos",
      "visual": {
        "afirmacao": "Como ler 1 registro custa O(1), o acesso randômico é sempre mais rápido que o sequencial, mesmo para ler todo o arquivo.",
        "mito": true,
        "explicacao": "Mito! Para ler 100% dos dados, o sequencial lê cada um dos 10.000 blocos uma única vez com prefetching. Um milhão de saltos aleatórios desperdiça 99 registros por bloco e multiplica seeks.",
        "dica": "Pense em quantos registros cabem em cada bloco de disco carregado."
      },
      "clips": [
        {
          "speech": "Cuidado com um mito clássico! Leia a afirmação na tela: o acesso randômico é sempre mais rápido, até para varrer o arquivo inteiro? Pense nos cem registros que vêm juntos em cada bloco e dê sua resposta.",
          "durationSeconds": 15,
          "pausa": true,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Mito ou verdade?",
            "itens": [
              "Saltos O(1)?",
              "E os blocos?"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Randômico sempre vence?",
              "nota": "Leia a afirmação na tela",
              "item": 0
            },
            {
              "t": 9.52,
              "pose": "think",
              "text": "100 registros por bloco!",
              "nota": "Responda para continuar",
              "item": 1
            }
          ],
          "audio": "audio/s14-c1.mp3",
          "words": "audio/s14-c1.words.json"
        },
        {
          "speech": "É mito! Para gerar um relatório com todos os registros, o sequencial lê os dez mil blocos uma única vez, aproveitando o bâfer do sistema. A regra de ouro em AEDS dois é clara: use sequencial para processar grande parte do arquivo e randômico para consultas e alterações pontuais.",
          "durationSeconds": 20,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Regra de ouro",
            "itens": [
              "É mito!",
              "Sequencial: lote",
              "Randômico: pontual"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Mito! Varredura: sequencial",
              "nota": "Lê os 10.000 blocos uma vez",
              "item": 0
            },
            {
              "t": 13.2,
              "pose": "point",
              "text": "Grande volume → sequencial",
              "nota": "Aproveita buffer e prefetch",
              "item": 1
            },
            {
              "t": 16.16,
              "pose": "think",
              "text": "Registro específico → randômico",
              "nota": "Consultas e updates em O(1)",
              "item": 2
            }
          ],
          "audio": "audio/s14-c2.mp3",
          "words": "audio/s14-c2.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: o clipe 1 pausa no mito-realidade e o clipe 2 apresenta a regra de ouro.",
      "durationSeconds": 35
    },
    {
      "id": "s15",
      "fase": "exemplo",
      "title": "Estrutura Aluno e leitura sequencial",
      "layout": "codigo",
      "body": "Módulo 5 · Varredura do início ao EOF ignorando lápides",
      "visual": {
        "linguagem": "c",
        "trecho": "typedef struct {\n    int matricula; char nome[40];\n    float nota; int ativo; /* 1=ativo, 0=lapide */\n} Aluno;\n\nvoid listarSequencial(FILE *arq) {\n    Aluno a; int rrn = 0;\n    rewind(arq);\n    while (fread(&a, sizeof(Aluno), 1, arq) == 1) {\n        if (a.ativo)\n            printf(\"[%d] %s\\n\", rrn, a.nome);\n        rrn++;\n    }\n}",
        "explicacao": "rewind(arq) garante o cursor no byte 0 e cada fread avança sizeof(Aluno) bytes automaticamente."
      },
      "clips": [
        {
          "speech": "Vamos ao código em C. A estrutura Aluno tem tamanho fixo e traz o campo ativo, que funciona como lápide. Na listagem sequencial, ri-uáind garante o início no baite zero. A cada volta do laço, éfe ríd lê um registro e já avança o cursor; só imprimimos se o aluno estiver ativo.",
          "durationSeconds": 20,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 5 · Sequencial em C",
            "itens": [
              "struct Aluno",
              "rewind ao byte 0",
              "Laço com fread"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "struct Aluno com lápide",
              "nota": "Campo ativo marca remoção",
              "item": 0,
              "linhas": [
                1,
                4
              ]
            },
            {
              "t": 7.84,
              "pose": "point",
              "text": "rewind(arq) volta ao byte 0",
              "nota": "Garante início da varredura",
              "item": 1,
              "linhas": [
                6,
                8
              ]
            },
            {
              "t": 12.4,
              "pose": "point",
              "text": "fread avança sizeof(Aluno)",
              "nota": "Filtra ativos e soma rrn",
              "item": 2,
              "linhas": [
                9,
                13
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
      "title": "Leitura direta por RRN em C",
      "layout": "codigo",
      "body": "Módulo 5 · Salto em O(1) usando fseek e fread",
      "visual": {
        "linguagem": "c",
        "trecho": "/* Arquivo aberto com modo \"r+b\" */\nint lerPorRRN(FILE *arq, int rrn, Aluno *saida) {\n    long offset = (long)rrn * sizeof(Aluno);\n    if (fseek(arq, offset, SEEK_SET) != 0) {\n        return 0; /* Erro no posicionamento */\n    }\n    return fread(saida, sizeof(Aluno), 1, arq) == 1\n        && saida->ativo;\n}",
        "explicacao": "Convertemos rrn para long antes de multiplicar por sizeof(Aluno) para evitar estouro em arquivos grandes."
      },
      "clips": [
        {
          "speech": "Para ler diretamente pelo érre érre ene, multiplicamos o índice por sáize óf de Aluno, convertendo para lóng para não estourar em arquivos grandes. Depois chamamos éfe síque a partir do início e testamos se ele retornou zero. Por fim, a leitura só vale se éfe ríd trouxe um registro inteiro e se o campo ativo for verdadeiro.",
          "durationSeconds": 21,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 5 · Leitura por RRN",
            "itens": [
              "Cast para long",
              "Checar fseek == 0",
              "Checar ativo"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "offset = (long)rrn * sizeof",
              "nota": "Evita overflow no cálculo",
              "item": 0,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 9.68,
              "pose": "point",
              "text": "fseek != 0 trata erro",
              "nota": "Não confie em posição cega",
              "item": 1,
              "linhas": [
                4,
                6
              ]
            },
            {
              "t": 14.8,
              "pose": "think",
              "text": "fread == 1 && saida->ativo",
              "nota": "Ignora registro com lápide",
              "item": 2,
              "linhas": [
                7,
                8
              ]
            }
          ],
          "audio": "audio/s16-c1.mp3",
          "words": "audio/s16-c1.words.json"
        }
      ],
      "durationSeconds": 21
    },
    {
      "id": "s17",
      "fase": "exemplo",
      "title": "Atualização in-place em C",
      "layout": "codigo",
      "body": "Módulo 5 · Ler, alterar na RAM, reposicionar e sobrescrever",
      "visual": {
        "linguagem": "c",
        "trecho": "int atualizarNota(FILE *arq, int rrn, float novaNota) {\n    Aluno a;\n    long offset = (long)rrn * sizeof(Aluno);\n    if (fseek(arq, offset, SEEK_SET) != 0 ||\n        fread(&a, sizeof(Aluno), 1, arq) != 1)\n        return 0;\n    if (!a.ativo) return 0;\n    a.nota = novaNota;\n    fseek(arq, offset, SEEK_SET); /* volta o cursor */\n    return fwrite(&a, sizeof(Aluno), 1, arq) == 1;\n}",
        "explicacao": "O arquivo deve estar em modo \"r+b\". O segundo fseek é obrigatório antes do fwrite."
      },
      "erroComum": "Sem o fseek da linha 9, fwrite grava a nova versão por cima do registro rrn + 1.",
      "clips": [
        {
          "speech": "Na atualização no lugar, abrimos o arquivo em modo érre mais bê, que lê e escreve sem apagar o conteúdo. Primeiro saltamos para o deslocamento, lemos o registro atual e conferimos se ele está ativo. Então trocamos a nota apenas na variável em memória RAM.",
          "durationSeconds": 17,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 5 · Ler e alterar",
            "itens": [
              "Modo \"r+b\"",
              "Ler e checar ativo",
              "Alterar na RAM"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Modo \"r+b\" preserva dados",
              "nota": "Leitura e escrita binária",
              "item": 0,
              "linhas": [
                1,
                3
              ]
            },
            {
              "t": 6.88,
              "pose": "point",
              "text": "fseek + fread + checa ativo",
              "nota": "Garante registro válido",
              "item": 1,
              "linhas": [
                4,
                7
              ]
            },
            {
              "t": 12.96,
              "pose": "point",
              "text": "a.nota = novaNota na RAM",
              "nota": "Ainda não mudou no disco",
              "item": 2,
              "linhas": [
                8,
                8
              ]
            }
          ],
          "audio": "audio/s17-c1.mp3",
          "words": "audio/s17-c1.words.json"
        },
        {
          "speech": "Agora atenção à linha nove! Como o éfe ríd já moveu o cursor para o aluno seguinte, precisamos chamar éfe síque de novo antes do éfe ráite. Só assim o registro alterado sobrescreve exatamente a sua própria posição.",
          "durationSeconds": 15,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 5 · Reposicionar",
            "itens": [
              "fread avançou cursor",
              "2º fseek obrigatório",
              "fwrite no lugar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Atenção à linha 9!",
              "nota": "Momento mais cobrado em prova",
              "item": 0,
              "linhas": [
                9,
                9
              ]
            },
            {
              "t": 2.72,
              "pose": "point",
              "text": "fseek volta ao mesmo offset",
              "nota": "Corrige o avanço do fread",
              "item": 1,
              "linhas": [
                9,
                9
              ]
            },
            {
              "t": 10.08,
              "pose": "rest",
              "text": "fwrite sobrescreve o RRN",
              "nota": "Atualização in-place segura",
              "item": 2,
              "linhas": [
                10,
                10
              ]
            }
          ],
          "audio": "audio/s17-c2.mp3",
          "words": "audio/s17-c2.words.json"
        }
      ],
      "motivoClipeExtra": "O clipe 1 mostra a leitura e alteração na RAM; o clipe 2 destaca a armadilha do segundo fseek.",
      "durationSeconds": 32
    },
    {
      "id": "s18",
      "fase": "exemplo",
      "title": "Remoção lógica com lápide em C",
      "layout": "codigo",
      "body": "Módulo 5 · Remove em O(1) sem invalidar os outros RRNs",
      "visual": {
        "linguagem": "c",
        "trecho": "int removerLogicamente(FILE *arq, int rrn) {\n    Aluno a;\n    long offset = (long)rrn * sizeof(Aluno);\n    if (fseek(arq, offset, SEEK_SET) != 0 ||\n        fread(&a, sizeof(Aluno), 1, arq) != 1)\n        return 0;\n    a.ativo = 0; /* marca como removido (lapide) */\n    fseek(arq, offset, SEEK_SET);\n    return fwrite(&a, sizeof(Aluno), 1, arq) == 1;\n}",
        "explicacao": "Os RRNs seguintes não mudam de posição e os espaços livres podem ser reaproveitados via avail list."
      },
      "clips": [
        {
          "speech": "A remoção lógica segue exatamente o mesmo desenho da atualização no lugar. Lemos o registro, trocamos ativo para zero, voltamos o cursor e gravamos por cima. A vantagem é dupla: custa ó de um e mantém todos os outros érre érre enes intactos, permitindo reaproveitar esse espaço depois.",
          "durationSeconds": 20,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 5 · Lápide em C",
            "itens": [
              "Mesmo padrão in-place",
              "a.ativo = 0",
              "RRNs intactos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Mesma estrutura do update",
              "nota": "Lê, altera, volta, grava",
              "item": 0,
              "linhas": [
                1,
                6
              ]
            },
            {
              "t": 4.88,
              "pose": "point",
              "text": "a.ativo = 0 e fseek de volta",
              "nota": "Grava a lápide no mesmo byte",
              "item": 1,
              "linhas": [
                7,
                9
              ]
            },
            {
              "t": 11.04,
              "pose": "think",
              "text": "O(1) e RRNs preservados",
              "nota": "Pronto para avail list",
              "item": 2,
              "linhas": [
                7,
                9
              ]
            }
          ],
          "audio": "audio/s18-c1.mp3",
          "words": "audio/s18-c1.words.json"
        }
      ],
      "durationSeconds": 20
    },
    {
      "id": "s19",
      "fase": "exemplo",
      "title": "Busca binária diretamente em arquivo",
      "layout": "codigo",
      "body": "Módulo 5 · Pressupõe registros fixos ordenados por matrícula",
      "visual": {
        "linguagem": "c",
        "trecho": "int buscaBinariaArquivo(FILE *arq, int alvo) {\n    fseek(arq, 0, SEEK_END);\n    int n = (int)(ftell(arq) / sizeof(Aluno));\n    int esq = 0, dir = n - 1; Aluno a;\n    while (esq <= dir) {\n        int meio = esq + (dir - esq) / 2;\n        fseek(arq, (long)meio * sizeof(Aluno), SEEK_SET);\n        if (fread(&a, sizeof(Aluno), 1, arq) != 1) break;\n        if (a.matricula == alvo) return a.ativo ? meio : -1;\n        if (a.matricula < alvo) esq = meio + 1;\n        else dir = meio - 1;\n    }\n    return -1;\n}",
        "explicacao": "Cada iteração faz um único fseek + fread no índice meio e descarta metade do intervalo."
      },
      "clips": [
        {
          "speech": "Na busca binária em arquivo, começamos indo ao fim com éfe síque para medir o total de baites via éfe tél. Dividindo por sáize óf de Aluno, temos a quantidade ene de registros e definimos os limites esquerda e direita.",
          "durationSeconds": 15,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 5 · Inicialização",
            "itens": [
              "SEEK_END + ftell",
              "Total n de registros",
              "Limites esq e dir"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Vai ao fim para medir bytes",
              "nota": "fseek(..., SEEK_END)",
              "item": 0,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 7.12,
              "pose": "point",
              "text": "n = ftell(arq) / sizeof",
              "nota": "Descobre n sem varrer",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 9.52,
              "pose": "point",
              "text": "Intervalo [0 .. n - 1]",
              "nota": "Prepara o laço binário",
              "item": 2,
              "linhas": [
                4,
                4
              ]
            }
          ],
          "audio": "audio/s19-c1.mp3",
          "words": "audio/s19-c1.words.json"
        },
        {
          "speech": "Dentro do laço, saltamos direto para o registro do meio e lemos apenas ele. Se a matrícula bater, ainda checamos se o aluno está ativo antes de devolver o érre érre ene; senão, ajustamos esquerda ou direita.",
          "durationSeconds": 14,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 5 · Laço binário",
            "itens": [
              "Salto ao meio",
              "Checar ativo",
              "Ajuste esq/dir"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "fseek + fread só no meio",
              "nota": "1 acesso por iteração",
              "item": 0,
              "linhas": [
                5,
                8
              ]
            },
            {
              "t": 5.28,
              "pose": "think",
              "text": "Achou? Checa a.ativo",
              "nota": "Lápide retorna -1",
              "item": 1,
              "linhas": [
                9,
                9
              ]
            },
            {
              "t": 11.2,
              "pose": "point",
              "text": "Descarta metade do arquivo",
              "nota": "Complexidade O(log n)",
              "item": 2,
              "linhas": [
                10,
                13
              ]
            }
          ],
          "audio": "audio/s19-c2.mp3",
          "words": "audio/s19-c2.words.json"
        }
      ],
      "motivoClipeExtra": "O clipe 1 calcula n com SEEK_END e ftell; o clipe 2 percorre o laço binário.",
      "durationSeconds": 29
    },
    {
      "id": "s20",
      "fase": "exemplo",
      "title": "Rastreamento: busca binária no disco",
      "layout": "exemplo-resolvido",
      "body": "Módulo 6 · 8 registros de 52 bytes, matrículas [10..80], alvo = 50",
      "visual": {
        "problema": "Rastrear buscaBinariaArquivo para alvo = 50 em 8 registros fixos de 52 bytes (sem cabeçalho).",
        "passos": [
          {
            "titulo": "Passo 1: esq=0, dir=7 → meio=3",
            "detalhe": "offset = 3 × 52 = byte 156; lê matrícula 40",
            "resultado": "40 < 50 → esq = 4"
          },
          {
            "titulo": "Passo 2: esq=4, dir=7 → meio=5",
            "detalhe": "offset = 5 × 52 = byte 260; lê matrícula 60",
            "resultado": "60 > 50 → dir = 4"
          },
          {
            "titulo": "Passo 3: esq=4, dir=4 → meio=4",
            "detalhe": "offset = 4 × 52 = byte 208; lê matrícula 50",
            "resultado": "Encontrado no RRN 4!"
          }
        ],
        "resultado": "Apenas 3 saltos e 3 leituras. Para 1.000.000 de registros, o pior caso faz no máximo 20 leituras."
      },
      "clips": [
        {
          "speech": "Vamos rastrear a busca pela matrícula cinquenta em oito registros de cinquenta e dois baites. No início, entre zero e sete, o meio é três: saltamos para o baite cento e cinquenta e seis, lemos quarenta e subimos a esquerda para quatro. Depois, entre quatro e sete, o meio é cinco: no baite duzentos e sessenta está sessenta, então a direita cai para quatro.",
          "durationSeconds": 24,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 6 · Rastreamento",
            "itens": [
              "meio 3 → byte 156",
              "meio 5 → byte 260"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "8 registros de 52 bytes",
              "nota": "Alvo = matrícula 50",
              "item": 0
            },
            {
              "t": 5.76,
              "pose": "point",
              "text": "RRN 3 (byte 156): leu 40",
              "nota": "40 < 50 → esq = 4",
              "item": 0
            },
            {
              "t": 15.2,
              "pose": "point",
              "text": "RRN 5 (byte 260): leu 60",
              "nota": "60 > 50 → dir = 4",
              "item": 1
            }
          ],
          "audio": "audio/s20-c1.mp3",
          "words": "audio/s20-c1.words.json"
        },
        {
          "speech": "Por último, esquerda e direita valem quatro. Saltamos para o baite duzentos e oito, lemos cinquenta e devolvemos o érre érre ene quatro. Com apenas três leituras resolvemos o caso; e mesmo com um milhão de registros, nunca passamos de vinte leituras.",
          "durationSeconds": 17,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 6 · Resultado",
            "itens": [
              "meio 4 → byte 208",
              "3 leituras (1M ≤ 20)"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "RRN 4 (byte 208): leu 50!",
              "nota": "Encontrado e ativo",
              "item": 0
            },
            {
              "t": 9.6,
              "pose": "wave",
              "text": "Só 3 leituras no disco",
              "nota": "Escala para 1M em ≤ 20",
              "item": 1
            }
          ],
          "audio": "audio/s20-c2.mp3",
          "words": "audio/s20-c2.words.json"
        }
      ],
      "motivoClipeExtra": "O clipe 1 traça os dois primeiros saltos; o clipe 2 conclui no RRN 4 e mostra a escala.",
      "durationSeconds": 41
    },
    {
      "id": "s21",
      "fase": "exemplo",
      "title": "Simule: leituras no disco por estratégia",
      "layout": "simulador",
      "body": "Módulo 6 · Arquivo ordenado com 100 registros por bloco",
      "visual": {
        "parametros": [
          {
            "id": "n",
            "rotulo": "Quantidade de registros (n)",
            "min": 1000,
            "max": 10000000,
            "passo": 1000,
            "valor": 1000000,
            "escala": "log"
          }
        ],
        "saidas": [
          {
            "rotulo": "Sequencial — pior caso",
            "formula": "ceil(n / 100)",
            "unidade": "blocos"
          },
          {
            "rotulo": "Sequencial — caso médio",
            "formula": "ceil(n / 200)",
            "unidade": "blocos"
          },
          {
            "rotulo": "Pesquisa binária (randômico)",
            "formula": "ceil(log2(n))",
            "unidade": "leituras"
          },
          {
            "rotulo": "Acesso direto por RRN",
            "formula": "1",
            "unidade": "leitura"
          }
        ],
        "pergunta": "Observe o crescimento em escala logarítmica: quantos blocos o sequencial lê quando n chega a 10 milhões?"
      },
      "clips": [
        {
          "speech": "Agora teste os números no simulador, considerando cem registros por bloco. Arraste o controle para aumentar a quantidade de registros até dez milhões. Veja como a busca sequencial dispara para cem mil blocos no pior caso, enquanto a pesquisa binária mal passa de vinte leituras e o salto direto por érre érre ene fica sempre em uma leitura.",
          "durationSeconds": 22,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 6 · Simulador",
            "itens": [
              "Até 10M registros",
              "Sequencial dispara",
              "Binária e RRN"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Teste valores até 10M",
              "nota": "100 registros por bloco",
              "item": 0
            },
            {
              "t": 8.16,
              "pose": "point",
              "text": "Sequencial cresce com n",
              "nota": "Até 100 mil blocos",
              "item": 1
            },
            {
              "t": 11.68,
              "pose": "think",
              "text": "Binária ≤ 24; RRN sempre 1",
              "nota": "Poder do salto direto",
              "item": 2
            }
          ],
          "audio": "audio/s21-c1.mp3",
          "words": "audio/s21-c1.words.json"
        }
      ],
      "durationSeconds": 22
    },
    {
      "id": "s22",
      "fase": "pratica",
      "title": "Calcule o offset do RRN 10",
      "layout": "quiz",
      "body": "Módulo 6 · Cabeçalho de 12 bytes e registros de 80 bytes",
      "visual": {
        "pergunta": "Em um arquivo binário com cabeçalho de 12 bytes e registros de 80 bytes (RRN iniciando em 0), onde começa o RRN = 10?",
        "opcoes": [
          {
            "texto": "800 bytes",
            "feedback": "Faltou somar os 12 bytes do cabeçalho antes do primeiro registro."
          },
          {
            "texto": "812 bytes",
            "correta": true,
            "feedback": "Correto! 12 + 10 × 80 = 812 bytes."
          },
          {
            "texto": "732 bytes",
            "feedback": "Atenção: com RRN começando em 0, não subtraia 1 do índice 10."
          },
          {
            "texto": "892 bytes",
            "feedback": "892 bytes seria o início do RRN = 11."
          }
        ],
        "dica": "Aplique offset = tamanho_cabecalho + RRN × tamanho_registro com RRN a partir de zero.",
        "tentativas": 2
      },
      "clips": [
        {
          "speech": "Hora de treinar a conta de deslocamento. Um arquivo tem cabeçalho de doze baites e registros de oitenta baites. Em qual baite começa o registro dez? Pausei aqui para você calcular e marcar a resposta.",
          "durationSeconds": 15,
          "pausa": true,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 6 · Quiz RRN",
            "itens": [
              "Calcular offset",
              "Pausa para responder"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "12 B cabeçalho + 80 B registro",
              "nota": "Onde começa o RRN = 10?",
              "item": 0
            },
            {
              "t": 11.12,
              "pose": "think",
              "text": "Pausa para calcular",
              "nota": "Responda na tela",
              "item": 1
            }
          ],
          "audio": "audio/s22-c1.mp3",
          "words": "audio/s22-c1.words.json"
        },
        {
          "speech": "A resposta é oitocentos e doze baites! Como o érre érre ene começa em zero, pulamos dez registros de oitenta baites, que dão oitocentos, e somamos os doze baites do cabeçalho no início do arquivo.",
          "durationSeconds": 14,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 6 · Correção",
            "itens": [
              "Resposta: 812 B",
              "10 × 80 = 800",
              "+ 12 cabeçalho"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Resposta: 812 bytes!",
              "nota": "RRN começa em 0",
              "item": 0
            },
            {
              "t": 5.92,
              "pose": "point",
              "text": "10 × 80 = 800 bytes",
              "nota": "Os registros 0 a 9",
              "item": 1
            },
            {
              "t": 9.76,
              "pose": "point",
              "text": "800 + 12 = 812 bytes",
              "nota": "Nunca esqueça o cabeçalho",
              "item": 2
            }
          ],
          "audio": "audio/s22-c2.mp3",
          "words": "audio/s22-c2.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: o clipe 1 pausa no quiz e o clipe 2 explica o cálculo.",
      "durationSeconds": 29
    },
    {
      "id": "s23",
      "fase": "pratica",
      "title": "Ordene a atualização in-place segura",
      "layout": "ordenar",
      "body": "Módulo 6 · Evitando sobrescrever o registro seguinte",
      "visual": {
        "pergunta": "Coloque os passos na ordem correta para atualizar um registro em C:",
        "itens": [
          "Calcular offset e posicionar com fseek",
          "Ler o registro com fread (cursor avança)",
          "Modificar o campo na RAM e chamar fseek de volta",
          "Sobrescrever o registro com fwrite"
        ]
      },
      "clips": [
        {
          "speech": "Último desafio prático. Coloque na ordem correta os quatro passos para atualizar um registro no próprio lugar sem corromper o vizinho. Responda na tela, e eu comento em seguida.",
          "durationSeconds": 13,
          "pausa": true,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 6 · Desafio",
            "itens": [
              "Ordem in-place",
              "Pausa para responder"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Ordene os 4 passos em C",
              "nota": "Toque nos chips na ordem",
              "item": 0
            },
            {
              "t": 8.88,
              "pose": "think",
              "text": "Pausa para responder",
              "nota": "Aguardo a sua ordem",
              "item": 1
            }
          ],
          "audio": "audio/s23-c1.mp3",
          "words": "audio/s23-c1.words.json"
        },
        {
          "speech": "A sequência segura é: calcular e posicionar, ler com éfe ríd, alterar na RAM voltando o cursor com éfe síque e, por fim, gravar com éfe ráite. Sem voltar o cursor depois da leitura, você estragaria o próximo aluno do arquivo.",
          "durationSeconds": 16,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 6 · Correção",
            "itens": [
              "1. Posicionar",
              "2. Ler",
              "3. Voltar e gravar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "1. fseek até o offset",
              "nota": "2. fread traz para a RAM",
              "item": 0
            },
            {
              "t": 4.72,
              "pose": "point",
              "text": "Alterar e voltar o cursor",
              "nota": "fseek antes de escrever",
              "item": 1
            },
            {
              "t": 7.68,
              "pose": "think",
              "text": "fwrite sobrescreve o RRN",
              "nota": "Sem corromper o RRN + 1",
              "item": 2
            }
          ],
          "audio": "audio/s23-c2.mp3",
          "words": "audio/s23-c2.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: o clipe 1 pausa na ordenação e o clipe 2 comenta a ordem segura.",
      "durationSeconds": 29
    },
    {
      "id": "s24",
      "fase": "sintese",
      "title": "Síntese: escolhendo o padrão de acesso",
      "layout": "recap",
      "body": "Síntese · Toque nos cartões para revisar antes do próximo módulo",
      "visual": {
        "cartoes": [
          {
            "frente": "Acesso sequencial",
            "verso": "Lê do início ao fim; aceita tamanho variável e brilha em varreduras completas (O(B) com prefetch)."
          },
          {
            "frente": "Acesso randômico e RRN",
            "verso": "Com tamanho fixo, offset = cabeçalho + RRN × tamanho; permite O(1) direto, in-place e busca binária O(log n)."
          },
          {
            "frente": "Armadilha do in-place em C",
            "verso": "fread avança o cursor: chame fseek de volta ao mesmo offset antes de chamar fwrite."
          }
        ]
      },
      "conexao": {
        "texto": "Próximo módulo: Organização de Dados em Arquivos — layout de registros, heaps e controle de espaço livre."
      },
      "clips": [
        {
          "speech": "Para fechar, leve três ideias com você. Use o acesso sequencial quando precisar ler grande parte do arquivo ou trabalhar com tamanhos variados. Use o acesso randômico com tamanho fixo para saltar pelo érre érre ene, fazer busca binária e atualizar no lugar — sem nunca esquecer de voltar o cursor após a leitura. No próximo módulo, vamos aprofundar a organização de dados em arquivos.",
          "durationSeconds": 26,
          "avatarLive": true,
          "card": {
            "titulo": "Síntese · Tópico 3",
            "itens": [
              "Sequencial",
              "Randômico + RRN",
              "Próximo módulo"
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
              "t": 3.6,
              "pose": "point",
              "text": "Sequencial: lote e variável",
              "nota": "Leitura contínua eficiente",
              "item": 0
            },
            {
              "t": 10.08,
              "pose": "point",
              "text": "Randômico: O(1) e O(log n)",
              "nota": "Lembre do fseek antes do fwrite",
              "item": 1
            },
            {
              "t": 20.96,
              "pose": "wave",
              "text": "Próximo: Organização de Dados",
              "nota": "Registros, heap e espaço livre",
              "item": 2
            }
          ],
          "audio": "audio/s24-c1.mp3",
          "words": "audio/s24-c1.words.json"
        }
      ],
      "durationSeconds": 26
    }
  ]
}
```
