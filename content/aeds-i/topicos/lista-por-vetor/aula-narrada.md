```aula-narrada
{
  "tema": "Lista por vetor",
  "config": {
    "personagem": "Rafa IA",
    "arquitetura": "avatarLive",
    "maxClipSeconds": 17,
    "maxSlides": 9,
    "maxClipes": 9,
    "charsPorSegundo": 14.5,
    "glossarioPronuncia": {
      "MAX": "máx",
      "O(1)": "ordem de um",
      "O(n)": "ordem de ene"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "Abrir espaço tem um custo",
      "layout": "gancho",
      "body": "Lista por vetor · Organização e deslocamentos",
      "visual": {
        "cenario": "Uma prateleira tem itens em posições numeradas. Para colocar um novo item no meio, os que vêm depois precisam mudar de lugar.",
        "objetivos": [
          "Representar a lista com vetor e contador",
          "Entender inserção e remoção por deslocamento",
          "Implementar as operações em C",
          "Comparar os custos das operações"
        ]
      },
      "clips": [
        {
          "speech": "Imagine uma prateleira com lugares numerados e ocupados em sequência. Para colocar um item no meio, não basta escrever no lugar escolhido: é preciso abrir espaço sem perder o que já estava ali. É isso que vamos resolver com um vetor.",
          "durationSeconds": 15,
          "avatarLive": true,
          "card": {
            "titulo": "A ideia central",
            "itens": [
              "Posições contíguas",
              "Abrir espaço",
              "Preservar os itens"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Uma posição para cada item",
              "nota": "A lista ocupa lugares em sequência",
              "item": 0
            },
            {
              "t": 5.3,
              "pose": "think",
              "text": "Inserir no meio abre espaço",
              "nota": "Os itens seguintes precisam se mover",
              "item": 1
            },
            {
              "t": 10.7,
              "pose": "point",
              "text": "Sem perder dados",
              "nota": "A ordem original deve ser preservada",
              "item": 2
            }
          ],
          "audio": "audio/s01-c1.mp3",
          "words": "audio/s01-c1.words.json"
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s02",
      "fase": "conceito",
      "title": "Vetor e contador representam a lista",
      "layout": "codigo",
      "body": "A capacidade não é o mesmo que o tamanho",
      "visual": {
        "linguagem": "c",
        "trecho": "#define MAX 100\n\ntypedef struct {\n    int itens[MAX];\n    int n;\n} Lista;",
        "explicacao": "MAX é a capacidade fixa. n conta quantos elementos estão na lista; somente os índices de 0 até n - 1 são válidos."
      },
      "clips": [
        {
          "speech": "A estrutura guarda um vetor com capacidade máxima e um contador chamado ene. A capacidade informa quantos lugares existem; ene informa quantos estão ocupados. Por isso, os elementos válidos ficam de zero até ene menos um.",
          "durationSeconds": 15,
          "avatarLive": true,
          "card": {
            "titulo": "Capacidade e tamanho",
            "itens": [
              "MAX lugares disponíveis",
              "n elementos ocupados",
              "Índices válidos: 0 a n - 1"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "MAX define a capacidade",
              "nota": "O número total de posições do vetor",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 5.3,
              "pose": "point",
              "text": "n conta os elementos ocupados",
              "nota": "Tamanho atual da lista",
              "item": 1,
              "linhas": [
                4,
                5
              ]
            },
            {
              "t": 10.7,
              "pose": "think",
              "text": "Só a parte ocupada é válida",
              "nota": "Do índice zero até n menos um",
              "item": 2,
              "linhas": [
                4,
                5
              ]
            }
          ],
          "audio": "audio/s02-c1.mp3",
          "words": "audio/s02-c1.words.json"
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s03",
      "fase": "exemplo",
      "title": "Inserir exige deslocar de trás para frente",
      "layout": "exemplo-resolvido",
      "body": "Inserção de 7 na posição 1",
      "visual": {
        "problema": "A lista tem 10, 25 e 30, com n igual a 3. Insira 7 na posição 1.",
        "passos": [
          {
            "titulo": "Comece pelo último",
            "detalhe": "Mova 30 do índice 2 para o índice 3."
          },
          {
            "titulo": "Continue para trás",
            "detalhe": "Mova 25 do índice 1 para o índice 2."
          },
          {
            "titulo": "Escreva e atualize",
            "detalhe": "Coloque 7 no índice 1 e incremente n."
          }
        ],
        "resultado": "Índices: 0  1  2  3 · Itens: 10  7  25  30 · n = 4"
      },
      "clips": [
        {
          "speech": "Para inserir 7 na posição um, primeiro movemos 30 para a posição três. Depois, 25 vai para a posição dois. Agora a posição um está livre: escrevemos 7 e aumentamos o contador para quatro.",
          "durationSeconds": 15,
          "avatarLive": true,
          "card": {
            "titulo": "Deslocamento para a direita",
            "itens": [
              "Comece pelo fim",
              "Abra a posição",
              "Atualize n"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Mova 30 primeiro",
              "nota": "Do índice 2 para o índice 3",
              "item": 0
            },
            {
              "t": 5,
              "pose": "point",
              "text": "Depois mova 25",
              "nota": "Do índice 1 para o índice 2",
              "item": 1
            },
            {
              "t": 10,
              "pose": "wave",
              "text": "Escreva 7 e incremente n",
              "nota": "A lista passa a ter quatro elementos",
              "item": 2
            }
          ],
          "audio": "audio/s03-c1.mp3",
          "words": "audio/s03-c1.words.json"
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s04",
      "fase": "implementacao",
      "title": "A inserção protege a capacidade",
      "layout": "codigo",
      "body": "Valide a posição e desloque do fim",
      "visual": {
        "linguagem": "c",
        "trecho": "int inserir(Lista *L, int pos, int x) {\n    if (L->n == MAX || pos < 0 || pos > L->n) return 0;\n    for (int i = L->n; i > pos; i--) {\n        L->itens[i] = L->itens[i - 1];\n    }\n    L->itens[pos] = x;\n    L->n++;\n    return 1;\n}",
        "explicacao": "Rejeite lista cheia ou posição fora do intervalo. Percorra para trás, copie os elementos, escreva x e só então aumente n."
      },
      "clips": [
        {
          "speech": "A inserção falha se a lista estiver cheia ou se a posição não estiver entre zero e ene. O laço começa em ene e anda para trás, copiando cada item para a direita. Depois grava o novo valor e incrementa ene.",
          "durationSeconds": 14,
          "avatarLive": true,
          "card": {
            "titulo": "Função inserir",
            "itens": [
              "Validar",
              "Deslocar para trás",
              "Gravar e contar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Confira capacidade e posição",
              "nota": "Rejeite entradas inválidas",
              "item": 0,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 5.7,
              "pose": "point",
              "text": "O laço começa no fim",
              "nota": "Cópias da direita para a esquerda",
              "item": 1,
              "linhas": [
                3,
                5
              ]
            },
            {
              "t": 11.3,
              "pose": "wave",
              "text": "Grave o item e aumente n",
              "nota": "Só depois de abrir o espaço",
              "item": 2,
              "linhas": [
                7,
                8
              ]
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
      "fase": "exemplo",
      "title": "Remover fecha o espaço para a esquerda",
      "layout": "exemplo-resolvido",
      "body": "Remoção da posição 1",
      "visual": {
        "problema": "A lista contém 10, 7, 25 e 30. Remova o elemento do índice 1.",
        "passos": [
          {
            "titulo": "Valide a posição",
            "detalhe": "A posição precisa estar entre 0 e n - 1."
          },
          {
            "titulo": "Desloque para a esquerda",
            "detalhe": "Copie 25 para o índice 1 e 30 para o índice 2."
          },
          {
            "titulo": "Diminua o tamanho",
            "detalhe": "Decremente n; o índice 3 fica fora da lista."
          }
        ],
        "resultado": "Parte válida: 10  25  30 · n = 3"
      },
      "clips": [
        {
          "speech": "Para remover o valor na posição um, copiamos o próximo elemento para esse lugar. Então 30 também avança uma posição à esquerda. Por fim, diminuímos ene. O índice que ficou sobrando não pertence mais à lista.",
          "durationSeconds": 16,
          "avatarLive": true,
          "card": {
            "titulo": "Deslocamento para a esquerda",
            "itens": [
              "Valide a posição",
              "Feche o espaço",
              "Decremente n"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A posição deve estar ocupada",
              "nota": "Entre zero e n menos um",
              "item": 0
            },
            {
              "t": 5.3,
              "pose": "point",
              "text": "Copie os próximos elementos",
              "nota": "Avance da esquerda para a direita",
              "item": 1
            },
            {
              "t": 10.7,
              "pose": "think",
              "text": "Ajuste n",
              "nota": "O último índice deixa de ser válido",
              "item": 2
            }
          ],
          "audio": "audio/s05-c1.mp3",
          "words": "audio/s05-c1.words.json"
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s06",
      "fase": "implementacao",
      "title": "A remoção percorre para a esquerda",
      "layout": "codigo",
      "body": "Valide, copie os sucessores e diminua n",
      "visual": {
        "linguagem": "c",
        "trecho": "int remover(Lista *L, int pos) {\n    if (pos < 0 || pos >= L->n) return 0;\n    for (int i = pos; i < L->n - 1; i++) {\n        L->itens[i] = L->itens[i + 1];\n    }\n    L->n--;\n    return 1;\n}",
        "explicacao": "A posição deve pertencer à parte ocupada. Copie os sucessores uma posição à esquerda e reduza o contador."
      },
      "clips": [
        {
          "speech": "A função rejeita uma posição negativa ou que não esteja ocupada. O laço copia cada sucessor para a posição anterior, avançando pelo vetor. Quando o espaço está fechado, ene diminui e a remoção termina com sucesso.",
          "durationSeconds": 15,
          "avatarLive": true,
          "card": {
            "titulo": "Função remover",
            "itens": [
              "Validar",
              "Copiar à esquerda",
              "Reduzir n"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Rejeite posições inválidas",
              "nota": "A posição precisa estar ocupada",
              "item": 0,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 5.7,
              "pose": "point",
              "text": "Copie os sucessores",
              "nota": "Cada item ocupa o lugar anterior",
              "item": 1,
              "linhas": [
                3,
                5
              ]
            },
            {
              "t": 11.3,
              "pose": "wave",
              "text": "Diminua n",
              "nota": "O último índice sai da parte válida",
              "item": 2,
              "linhas": [
                6,
                7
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
      "fase": "analise",
      "title": "O custo depende da posição",
      "layout": "comparativo",
      "body": "Acesso direto, mas deslocamentos podem ser lineares",
      "visual": {
        "colunas": [
          "Operação",
          "Custo",
          "Motivo"
        ],
        "linhas": [
          [
            "Acessar por índice",
            "O(1)",
            "Acesso direto"
          ],
          [
            "Inserir ou remover no fim",
            "O(1)",
            "Sem deslocamentos"
          ],
          [
            "Inserir ou remover no início ou meio",
            "O(n)",
            "Desloca elementos"
          ],
          [
            "Buscar por valor",
            "O(n)",
            "Compara item a item"
          ]
        ]
      },
      "clips": [
        {
          "speech": "O vetor permite acesso imediato por índice. No fim, inserir ou remover não exige deslocar elementos, desde que haja capacidade para inserir. No início ou no meio, o custo cresce com ene. A busca também pode percorrer a lista toda.",
          "durationSeconds": 17,
          "avatarLive": true,
          "card": {
            "titulo": "Complexidade",
            "itens": [
              "Índice: O de um",
              "Fim: O de um",
              "Meio e busca: O de ene"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Índice permite acesso direto",
              "nota": "Custo constante",
              "item": 0,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 5.7,
              "pose": "point",
              "text": "No fim, não há deslocamentos",
              "nota": "A inserção ainda precisa de espaço",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 11.3,
              "pose": "think",
              "text": "Meio e busca podem percorrer n itens",
              "nota": "Custo linear",
              "item": 2,
              "linhas": [
                4,
                5
              ]
            }
          ],
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json"
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s08",
      "fase": "pratica",
      "title": "Confira a direção do deslocamento",
      "layout": "quiz",
      "body": "Uma escolha evita sobrescrever dados",
      "visual": {
        "pergunta": "Ao inserir um elemento no meio do vetor, em que direção o laço deve deslocar os itens?",
        "opcoes": [
          {
            "texto": "Do último elemento em direção à posição de inserção.",
            "correta": true
          },
          {
            "texto": "Da posição de inserção em direção ao último elemento.",
            "correta": false
          },
          {
            "texto": "A ordem não importa, pois cada item será copiado uma vez.",
            "correta": false
          }
        ],
        "dica": "Pense em qual valor seria sobrescrito se o primeiro movimento fosse para a direita.",
        "explicacao": "Na inserção, o deslocamento começa no último item e segue para trás. Assim, cada valor é copiado antes de sua posição ser ocupada pelo item anterior."
      },
      "clips": [
        {
          "speech": "Antes de responder, imagine que você começa copiando o elemento da posição de inserção para a direita. O que acontece com o valor que já estava no destino? Escolha a direção que preserva todos os dados.",
          "durationSeconds": 14,
          "avatarLive": true,
          "card": {
            "titulo": "Pense no primeiro movimento",
            "itens": [
              "Destino ocupado",
              "Preservar valores",
              "Escolha a direção"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Observe o destino",
              "nota": "Já existe um valor nessa posição",
              "item": 0
            },
            {
              "t": 4.7,
              "pose": "point",
              "text": "Preserve o valor que será movido",
              "nota": "Não sobrescreva dados ainda necessários",
              "item": 1
            },
            {
              "t": 9.3,
              "pose": "wave",
              "text": "Marque sua resposta",
              "nota": "Comece pelo último elemento",
              "item": 2
            }
          ],
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json"
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s09",
      "fase": "sintese",
      "title": "Escolha o vetor pelo que a aplicação precisa",
      "layout": "recap",
      "body": "Lista por vetor · Síntese",
      "visual": {
        "pontos": [
          "O vetor tem capacidade fixa e usa n para indicar o tamanho atual.",
          "Inserção desloca para a direita, começando pelo fim.",
          "Remoção desloca para a esquerda e reduz n.",
          "Acesso por índice é O(1); deslocamentos e busca podem custar O(n).",
          "O vetor favorece tamanho máximo conhecido e acesso frequente por índice."
        ]
      },
      "clips": [
        {
          "speech": "Guarde estas ideias: o vetor tem capacidade fixa e o contador define a parte ocupada. Inserir desloca para a direita começando pelo fim; remover desloca para a esquerda. O acesso por índice é direto, mas buscar e deslocar podem custar ordem de ene.",
          "durationSeconds": 17,
          "avatarLive": true,
          "card": {
            "titulo": "O essencial",
            "itens": [
              "Capacidade e n",
              "Deslocar na ordem certa",
              "Comparar custos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Controle a parte ocupada",
              "nota": "n separa elementos válidos e capacidade livre",
              "item": 0
            },
            {
              "t": 5.7,
              "pose": "point",
              "text": "Desloque sem perder valores",
              "nota": "Inserção para trás; remoção para frente",
              "item": 1
            },
            {
              "t": 11.3,
              "pose": "wave",
              "text": "A posição e a operação importam",
              "nota": "Índice direto, busca e deslocamentos",
              "item": 2
            }
          ],
          "audio": "audio/s09-c1.mp3",
          "words": "audio/s09-c1.words.json"
        }
      ],
      "durationSeconds": 17
    }
  ]
}
```
