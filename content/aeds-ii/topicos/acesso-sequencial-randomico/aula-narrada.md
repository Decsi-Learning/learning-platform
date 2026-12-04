```aula-narrada
{
  "tema": "Acesso Sequencial e Randômico",
  "config": {
    "personagem": "Rafa IA",
    "maxClipSeconds": 15,
    "charsPorSegundo": 14.5,
    "maxSlides": 18,
    "maxClipes": 36,
    "flow": {
      "modelo": "Omni Flash 1.2",
      "modo": "Ingredients",
      "aspecto": "9:16",
      "resolucaoTeste": "360p",
      "resolucaoFinal": "720p",
      "mencaoPersonagem": "@Rafa IA",
      "cena": "medium close-up, centered, plain white background, static camera, soft studio light"
    },
    "glossarioPronuncia": {
      "RRN": "érre érre ene",
      "fseek": "efesique",
      "ftell": "efetél",
      "fread": "eferid",
      "fwrite": "eferáit",
      "rewind": "riuaind",
      "sizeof": "saizeof",
      "O(1)": "ó de um",
      "O(B)": "ó de bê",
      "O(log n)": "ó de log de ene"
    }
  },
  "slides": [
    {
      "id": "s01",
      "title": "Como navegar nos bytes de um arquivo",
      "layout": "abertura",
      "body": "Acesso Sequencial e Randômico · AEDS II",
      "visual": {
        "topicos": [
          "Controlar o ponteiro de arquivo em bytes",
          "Medir acessos a disco nos dois padrões",
          "Calcular deslocamentos usando tamanho fixo e RRN",
          "Implementar leitura, atualização e busca binária em C"
        ]
      },
      "clips": [
        {
          "speech": "Depois de gravar registros em disco, como o programa chega ao dado certo sem desperdiçar leituras? Vamos comparar dois caminhos de navegação: passo a passo ou por salto direto.",
          "durationSeconds": 14,
          "direction": "warm smile, welcoming"
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s02",
      "title": "Em disco, cada bloco lido custa caro",
      "layout": "conceito",
      "body": "A métrica dominante em memória secundária é o número de acessos a blocos.",
      "visual": {
        "pontos": [
          "Disco transfere páginas inteiras, muito mais lentas que a RAM",
          "Registros podem ter tamanho fixo ou variável",
          "A escolha do acesso define o custo de E/S"
        ]
      },
      "clips": [
        {
          "speech": "Na memória principal, medimos comparações. Em disco, cada operação traz um bloco inteiro, com custo físico alto. Por isso, o jeito como você percorre o arquivo muda todo o desempenho.",
          "durationSeconds": 14,
          "direction": "calm and explanatory, small natural head movements"
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s03",
      "title": "O cursor marca o próximo byte",
      "layout": "diagrama",
      "body": "O Sistema Operacional mantém um inteiro indicando a posição atual no arquivo.",
      "visual": {
        "figura": "img/ponteirodearquivo.png",
        "legenda": "Ponteiro de arquivo (cursor) indicando a posição atual de leitura ou escrita em bytes"
      },
      "clips": [
        {
          "speech": "Sempre que você lê ou grava uma quantidade de bytes, esse cursor avança na mesma medida. No acesso sequencial ele só anda para a frente. No randômico, você salta para qualquer byte.",
          "durationSeconds": 14,
          "direction": "glances briefly to the side as if looking at the slide"
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s04",
      "title": "Acesso sequencial lê um após o outro",
      "layout": "conceito",
      "body": "Do início ao fim do arquivo, até encontrar a chave ou o EOF.",
      "visual": {
        "pontos": [
          "Funciona com registros de tamanho fixo",
          "Aceita tamanho variável com delimitadores ou indicador",
          "Sem desperdício de espaço com preenchimento"
        ]
      },
      "clips": [
        {
          "speech": "Como a leitura segue a ordem dos registros, o programa sempre sabe onde um termina e o próximo começa. Por isso o acesso sequencial aceita bem registros de tamanho variável.",
          "durationSeconds": 13,
          "direction": "calm and explanatory, small natural head movements"
        }
      ],
      "durationSeconds": 13
    },
    {
      "id": "s05",
      "title": "Indicador de tamanho evita ambiguidade",
      "layout": "diagrama",
      "body": "Um inteiro antes do registro informa exatamente quantos bytes ler.",
      "visual": {
        "figura": "img/indicadordetamanho.png",
        "legenda": "Registro variável precedido por indicador de tamanho que guia o avanço sequencial"
      },
      "clips": [
        {
          "speech": "Olhe o número antes de cada registro. Ele diz ao programa quantos bytes puxar em seguida. Mesmo com nomes curtos e longos misturados, o cursor nunca se perde na varredura.",
          "durationSeconds": 13,
          "direction": "glances briefly to the side as if looking at the slide"
        }
      ],
      "durationSeconds": 13
    },
    {
      "id": "s06",
      "title": "Custos em blocos no acesso sequencial",
      "layout": "tabela",
      "body": "Arquivo com B blocos no disco; busca ordenada permite parada antecipada.",
      "visual": {
        "colunas": [
          "Operação",
          "Como funciona",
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
            "Médio B/2, pior O(B)"
          ],
          [
            "Busca ordenada",
            "Para se chave > alvo",
            "Médio B/2, pior O(B)"
          ],
          [
            "Inserção no fim",
            "Grava após último byte",
            "O(1)"
          ],
          [
            "Alterar no meio",
            "Exige reescrever arquivo",
            "O(B)"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Para varrer tudo ou buscar uma chave, você percorre os blocos em sequência. Mesmo ordenado, o arquivo sequencial não salta blocos, então o pior caso continua em ó de bê.",
          "durationSeconds": 13,
          "direction": "glances briefly to the side as if looking at the slide",
          "focus": {
            "linhas": [
              1,
              3
            ]
          }
        },
        {
          "speech": "Gravar no final custa ó de um. Mas inserir no meio ou apagar um registro variável muda os deslocamentos seguintes. Você acaba precisando reescrever o arquivo inteiro.",
          "durationSeconds": 13,
          "direction": "serious, careful tone, leans slightly toward the camera",
          "focus": {
            "linhas": [
              4,
              5
            ]
          }
        }
      ],
      "motivoClipeExtra": "O primeiro clipe analisa leitura e busca; o segundo compara inserção e reescrita.",
      "durationSeconds": 26
    },
    {
      "id": "s07",
      "title": "Acesso randômico salta por tamanho fixo",
      "layout": "conceito",
      "body": "offset = tamanho_cabecalho + RRN × tamanho_registro",
      "visual": {
        "pontos": [
          "RRN numera registros a partir de zero",
          "Fórmula dá o byte exato em O(1)",
          "Tamanho variável impede o cálculo sem índice"
        ]
      },
      "clips": [
        {
          "speech": "Para pular direto ao registro desejado, você precisa saber em qual byte ele começa. Quando todos têm o mesmo tamanho, basta multiplicar o érre érre ene pelo tamanho do registro.",
          "durationSeconds": 14,
          "direction": "calm and explanatory, small natural head movements"
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s08",
      "title": "Cálculo direto com cabeçalho e RRN",
      "layout": "diagrama",
      "body": "Cabeçalho de 16 bytes e registros de 52 bytes: RRN 2 começa no byte 120.",
      "visual": {
        "figura": "img/registrofixoerrn.png",
        "legenda": "Exemplo de acesso direto: cabeçalho de 16 bytes seguido de registros fixos de 52 bytes"
      },
      "clips": [
        {
          "speech": "Veja o exemplo. O cabeçalho ocupa dezesseis bytes. Cada aluno ocupa cinquenta e dois. Para ler o registro dois, multiplique dois por cinquenta e dois e some dezesseis: cento e vinte.",
          "durationSeconds": 14,
          "direction": "glances briefly to the side as if looking at the slide"
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s09",
      "title": "Primitivas para mover o cursor em C",
      "layout": "tabela",
      "body": "fseek(fp, 0, SEEK_END) + ftell(fp) revela o total de registros em O(1).",
      "visual": {
        "colunas": [
          "Ação",
          "Função em C",
          "Referência"
        ],
        "linhas": [
          [
            "Ir ao offset",
            "fseek(fp, off, SEEK_SET)",
            "Início do arquivo"
          ],
          [
            "Deslocar",
            "fseek(fp, delta, SEEK_CUR)",
            "Posição atual"
          ],
          [
            "Ir para o fim",
            "fseek(fp, delta, SEEK_END)",
            "Fim do arquivo"
          ],
          [
            "Consultar byte",
            "ftell(fp)",
            "Byte atual"
          ],
          [
            "Voltar ao zero",
            "rewind(fp)",
            "Início do arquivo"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Em cê, efesique move o cursor a partir do início, do ponto atual ou do fim. Vá ao fim e chame efetél para ver o total de bytes. Dividindo pelo registro, você conta tudo em ó de um.",
          "durationSeconds": 14,
          "direction": "calm and explanatory, small natural head movements"
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s10",
      "title": "Defina a struct e use sizeof",
      "layout": "codigo",
      "body": "ativo: 1 = ativo, 0 = removido logicamente (lápide); nunca some campos à mão.",
      "visual": {
        "linguagem": "c",
        "origem": "Estrutura do Registro · Aluno",
        "trecho": "typedef struct {\n    int matricula;   // Chave de identificação\n    char nome[40];   // Campo de tamanho fixo\n    float nota;\n    int ativo;       /* ... */\n} Aluno;"
      },
      "clips": [
        {
          "speech": "O campo ativo serve como lápide: um vale ativo e zero vale removido. Ao calcular deslocamentos, use sempre saizeof, pois o compilador pode inserir bytes de alinhamento.",
          "durationSeconds": 13,
          "direction": "glances briefly to the side as if looking at the slide"
        }
      ],
      "durationSeconds": 13
    },
    {
      "id": "s11",
      "title": "Varredura sequencial avança o cursor sozinha",
      "layout": "codigo",
      "body": "fread lê sizeof(Aluno) bytes e move o ponteiro para o próximo registro.",
      "visual": {
        "linguagem": "c",
        "origem": "Exemplo 1 · listarSequencial",
        "trecho": "void listarSequencial(FILE *arq) {\n    Aluno a;\n    rewind(arq);\n    int rrn = 0;\n    while (fread(&a, sizeof(Aluno), 1, arq) == 1) {\n        if (a.ativo) {\n            /* ... */\n        }\n        rrn++;\n    }\n}"
      },
      "clips": [
        {
          "speech": "Começamos com riuaind para garantir o cursor no byte zero. A cada chamada bem-sucedida, eferid carrega um aluno e já deixa o ponteiro pronto para o registro seguinte.",
          "durationSeconds": 13,
          "direction": "glances briefly to the side as if looking at the slide",
          "focus": {
            "linhas": [
              3,
              6
            ]
          }
        }
      ],
      "durationSeconds": 13
    },
    {
      "id": "s12",
      "title": "Atualizar no lugar exige voltar o cursor",
      "layout": "codigo",
      "body": "Modo \"r+b\" altera um registro fixo em O(1) sem reescrever o arquivo.",
      "visual": {
        "linguagem": "c",
        "origem": "Exemplo 2 · atualizarNota",
        "trecho": "int atualizarNota(FILE *arq, int rrn, float novaNota) {\n    Aluno a;\n    long offset = (long)rrn * sizeof(Aluno);\n    if (fseek(arq, offset, SEEK_SET) != 0 ||\n        fread(&a, sizeof(Aluno), 1, arq) != 1) {\n        return 0;\n    }\n    if (!a.ativo) return 0;\n    a.nota = novaNota;\n    fseek(arq, offset, SEEK_SET);\n    return fwrite(&a, sizeof(Aluno), 1, arq) == 1;\n}"
      },
      "clips": [
        {
          "speech": "Calculamos o deslocamento uma vez e saltamos direto para o registro. Depois de ler os dados com eferid, alteramos a nota na memória antes de gravar de volta.",
          "durationSeconds": 12,
          "direction": "glances briefly to the side as if looking at the slide",
          "focus": {
            "linhas": [
              3,
              5
            ]
          }
        },
        {
          "speech": "Cuidado clássico de prova! Eferid já avançou o cursor para o aluno seguinte. Sem esse efesique antes de eferáit, você sobrescreveria o próximo registro por engano.",
          "durationSeconds": 13,
          "direction": "serious, careful tone, leans slightly toward the camera",
          "focus": {
            "linhas": [
              10,
              11
            ]
          }
        }
      ],
      "motivoClipeExtra": "O primeiro clipe mostra a leitura pelo RRN; o segundo destaca o retorno obrigatório do cursor.",
      "durationSeconds": 25
    },
    {
      "id": "s13",
      "title": "Pesquisa binária direto no arquivo ordenado",
      "layout": "codigo",
      "body": "Com registros fixos ordenados por matrícula, a busca em disco custa O(log n).",
      "visual": {
        "linguagem": "c",
        "origem": "Exemplo 3 · buscaBinariaArquivo",
        "trecho": "    int esq = 0, dir = n - 1;\n    while (esq <= dir) {\n        int meio = esq + (dir - esq) / 2;\n        fseek(arq, (long)meio * sizeof(Aluno), SEEK_SET);\n        fread(&a, sizeof(Aluno), 1, arq);\n        if (a.matricula == matriculaAlvo) {\n            return a.ativo ? meio : -1;\n        } else if (a.matricula < matriculaAlvo) {\n            esq = meio + 1;\n        } else {\n            dir = meio - 1;\n        }\n    }\n    return -1;"
      },
      "clips": [
        {
          "speech": "Se o arquivo está ordenado por matrícula, cada passo calcula o meio e salta direto com efesique. Lemos apenas UM registro por iteração e descartamos metade do intervalo.",
          "durationSeconds": 13,
          "direction": "glances briefly to the side as if looking at the slide",
          "focus": {
            "linhas": [
              3,
              5
            ]
          }
        },
        {
          "speech": "Em um milhão de alunos, a busca binária em disco faz no máximo vinte leituras. No acesso sequencial, esse mesmo cenário poderia exigir todo o arquivo.",
          "durationSeconds": 12,
          "direction": "slow nod on the key word",
          "focus": {
            "linhas": [
              6,
              12
            ]
          }
        }
      ],
      "motivoClipeExtra": "O primeiro clipe acompanha o salto binário; o segundo interpreta o ganho assintótico.",
      "durationSeconds": 25
    },
    {
      "id": "s14",
      "title": "Sequencial versus randômico em operações chave",
      "layout": "comparativo",
      "body": "Cada padrão vence em um tipo de carga de trabalho.",
      "visual": {
        "colunas": [
          "Operação",
          "Sequencial",
          "Randômico"
        ],
        "linhas": [
          [
            "Leitura do RRN k",
            "O(k)",
            "O(1)"
          ],
          [
            "Busca (ordenado)",
            "O(B) blocos",
            "O(log n)"
          ],
          [
            "Atualização",
            "O(B) (reescrita)",
            "O(1) in-place"
          ],
          [
            "Remoção",
            "O(B) (física)",
            "O(1) (lápide)"
          ],
          [
            "Varredura 100%",
            "Ótima (contígua)",
            "Lenta se aleatória"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Para acessar um registro específico ou atualizar no lugar, o acesso randômico custa ó de um. Na busca ordenada, cai para ó de log de ene.",
          "durationSeconds": 11,
          "direction": "glances briefly to the side as if looking at the slide",
          "focus": {
            "linhas": [
              1,
              4
            ]
          }
        },
        {
          "speech": "Já para varrer todos os dados, o acesso sequencial lê blocos contíguos uma única vez. Assim, ele aproveita a leitura antecipada do sistema.",
          "durationSeconds": 11,
          "direction": "slow nod on the key word",
          "focus": {
            "linhas": [
              5,
              5
            ]
          }
        }
      ],
      "motivoClipeExtra": "O primeiro clipe compara operações pontuais; o segundo destaca a varredura completa.",
      "durationSeconds": 22
    },
    {
      "id": "s15",
      "title": "Quando escolher cada padrão na prática",
      "layout": "aplicacao",
      "body": "1.000.000 de registros em 10.000 blocos: a carga de trabalho define o vencedor.",
      "visual": {
        "itens": [
          {
            "nome": "Relatórios e batch",
            "detalhe": "Sequencial lê os 10.000 blocos sem seeks espalhados"
          },
          {
            "nome": "Logs e streaming",
            "detalhe": "Gravação contínua no fim em O(1) e tamanho variável"
          },
          {
            "nome": "Consultas OLTP",
            "detalhe": "Randômico acha 1 cliente em 1 ou 20 leituras"
          },
          {
            "nome": "Remoção com avail list",
            "detalhe": "Lápide em O(1) e reuso de espaços sem reescrever"
          }
        ]
      },
      "clips": [
        {
          "speech": "Acesso randômico NÃO é sempre mais rápido. Para gerar um relatório completo, ler em sequência aproveita cada bloco carregado. Você evita saltos caros no disco.",
          "durationSeconds": 12,
          "direction": "serious, careful tone, leans slightly toward the camera"
        }
      ],
      "durationSeconds": 12
    },
    {
      "id": "s16",
      "title": "Teste sua leitura da atualização no lugar",
      "layout": "quiz",
      "body": "",
      "visual": {
        "pergunta": "Em atualizarNota, o que ocorre se omitir fseek antes de fwrite após ler com fread?",
        "opcoes": [
          "Atualiza o mesmo registro normalmente",
          "Sobrescreve o registro seguinte",
          "Trunca o arquivo no meio"
        ],
        "correta": 1
      },
      "clips": [
        {
          "speech": "Você chamou eferid para ler o aluno e logo depois chamou eferáit sem reposicionar o cursor. O que acontece no arquivo? Pense no movimento do ponteiro e escolha uma opção.",
          "durationSeconds": 13,
          "direction": "looks expectantly at the camera, encouraging smile",
          "focus": {
            "mostrar": "pergunta e opções"
          }
        },
        {
          "speech": "A segunda opção está correta. Toda leitura com eferid avança o cursor pelo tamanho do registro. Sem voltar ao deslocamento original, você grava por cima do próximo aluno.",
          "durationSeconds": 13,
          "direction": "slow nod on the key word",
          "focus": {
            "mostrar": "opção correta"
          }
        }
      ],
      "motivoClipeExtra": "O primeiro clipe apresenta o problema; o segundo revela e explica a resposta.",
      "durationSeconds": 26
    },
    {
      "id": "s17",
      "title": "Três regras para escolher o acesso",
      "layout": "recap",
      "body": "Conecte o cursor em bytes à organização dos registros no arquivo.",
      "visual": {
        "pontos": [
          "Sequencial brilha em varredura total e tamanho variável",
          "Randômico exige tamanho fixo (ou índice) para RRN",
          "Consultas pontuais pedem salto; relatórios pedem sequência"
        ]
      },
      "clips": [
        {
          "speech": "Para fechar, lembre de três ideias. O cursor conta bytes e avança em toda leitura. Tamanho fixo libera o acesso direto por érre érre ene. E varreduras completas preferem sequência.",
          "durationSeconds": 14,
          "direction": "satisfied smile, confident tone"
        }
      ],
      "durationSeconds": 14
    }
  ]
}
```
