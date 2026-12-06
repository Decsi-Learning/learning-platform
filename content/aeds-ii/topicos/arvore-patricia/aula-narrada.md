```aula-narrada
{
  "tema": "Árvore Patricia",
  "config": {
    "personagem": "Professor AEDS 2",
    "arquitetura": "avatarLive",
    "maxSlides": 30,
    "charsPorSegundo": 14.5,
    "glossarioPronuncia": {
      "AEDS 2": "AEDS dois",
      "Trie": "trai",
      "O(b)": "ó de bê",
      "O(n)": "ó de ene",
      "log₂ n": "log na base dois de ene",
      "2n − 1": "dois ene menos um"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "Quando a Trie desperdiça nós",
      "layout": "gancho",
      "body": "Módulo 1 · Caminhos sem bifurcação",
      "visual": {
        "cenario": "Com chaves longas e poucas, a Trie fica cheia de nós com um único filho: eles não separam chave nenhuma, mas ocupam memória e aumentam a altura.",
        "objetivos": [
          "Testar só os bits que distinguem as chaves",
          "Pesquisar, inserir e remover bit a bit",
          "Comparar custo e espaço com a Trie"
        ]
      },
      "conexao": {
        "texto": "Continua a Árvore Trie: a Patricia é uma Trie binária compactada."
      },
      "clips": [
        {
          "speech": "Na trai, cada nível consome um símbolo da chave. Com chaves longas e poucas, surgem longos caminhos sem bifurcação: nós de um filho só, que ocupam memória e não ajudam a separar nada.",
          "durationSeconds": 13,
          "direction": "warm smile, welcoming",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 1 · O problema",
            "itens": [
              "Um nível por símbolo",
              "Filho único",
              "Memória e altura"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Na Trie, um nível por símbolo",
              "nota": "Chaves longas = árvore alta",
              "item": 0
            },
            {
              "t": 3.82,
              "pose": "think",
              "text": "Caminhos sem bifurcação",
              "nota": "Nós com um único filho",
              "item": 1
            },
            {
              "t": 9.5,
              "pose": "point",
              "text": "Custo sem benefício",
              "nota": "Memória gasta e altura maior",
              "item": 2
            }
          ],
          "audio": "audio/s01-c1.mp3",
          "words": "audio/s01-c1.words.json"
        }
      ],
      "durationSeconds": 13
    },
    {
      "id": "s02",
      "fase": "previo",
      "title": "Objetivos desta aula sobre Patricia",
      "layout": "abertura",
      "body": "Módulo 1 · Árvore Patricia em AEDS 2",
      "visual": {
        "topicos": [
          "Explicar o problema da Trie que a Patricia resolve",
          "Interpretar nós internos e folhas",
          "Pesquisar e inserir bit a bit, com a comparação final",
          "Comparar custo e espaço com outras estruturas"
        ]
      },
      "conexao": {
        "texto": "Pré-requisitos: Árvore Trie e árvores binárias."
      },
      "clips": [
        {
          "speech": "Nesta aula de AEDS dois, você vai ver como a Patricia elimina esses nós inúteis, ler o que guardam os nós internos e as folhas, executar pesquisa e inserção bit a bit e comparar seu custo com o da trai.",
          "durationSeconds": 13,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 1 · Objetivos",
            "itens": [
              "Compactação",
              "Nós e folhas",
              "Custo"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Eliminar nós inúteis",
              "nota": "A ideia central da Patricia",
              "item": 0
            },
            {
              "t": 5.1,
              "pose": "point",
              "text": "Nós internos e folhas",
              "nota": "Papéis diferentes em cada nó",
              "item": 1
            },
            {
              "t": 10.38,
              "pose": "think",
              "text": "Custo e espaço",
              "nota": "Patricia × Trie × outras",
              "item": 2
            }
          ],
          "audio": "audio/s02-c1.mp3",
          "words": "audio/s02-c1.words.json"
        }
      ],
      "durationSeconds": 13
    },
    {
      "id": "s03",
      "fase": "conceito",
      "title": "Patricia: Trie binária compactada",
      "layout": "definicao",
      "body": "Módulo 2 · Definição e origem",
      "visual": {
        "termo": "Árvore Patricia",
        "definicao": "*Practical Algorithm To Retrieve Information Coded In Alphanumeric*, proposta por Morrison em 1968: árvore binária que testa só os bits que distinguem as chaves armazenadas.",
        "exemplo": "Se duas chaves só diferem no bit 5, a árvore vai direto do bit 2 para o bit 5.",
        "contraexemplo": "Uma Trie binária comum, que gasta um nível para cada bit da chave."
      },
      "glossario": {
        "Nó interno": "Guarda o índice do bit a testar e dois filhos.",
        "Folha (nó externo)": "Guarda a chave inteira.",
        "Índice do bit": "Posição testada na chave, de 1 (mais à esquerda) até b.",
        "Radix tree": "Mesma ideia de juntar caminhos sem bifurcação, com caracteres em vez de bits."
      },
      "clips": [
        {
          "speech": "Patricia é uma sigla, proposta por Morrison em mil novecentos e sessenta e oito. A ideia é simples: em vez de testar todos os bits da chave, um depois do outro, a árvore testa só os bits que separam as chaves guardadas e pula o resto.",
          "durationSeconds": 15,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Definição",
            "itens": [
              "Morrison, 1968",
              "Bits que distinguem",
              "Pular o resto"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Uma sigla de 1968",
              "nota": "Proposta por Morrison",
              "item": 0
            },
            {
              "t": 5.1,
              "pose": "point",
              "text": "Só os bits que separam",
              "nota": "Os demais bits são pulados",
              "item": 1
            },
            {
              "t": 13.34,
              "pose": "think",
              "text": "Menos níveis que a Trie",
              "nota": "Nada de nó com filho único",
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
      "fase": "conceito",
      "title": "Como a Patricia está organizada",
      "layout": "conceito",
      "body": "Módulo 2 · Propriedades estruturais",
      "visual": {
        "pontos": [
          "Nó interno: guarda o índice de um bit",
          "Bit 0 vai para a esquerda; bit 1, para a direita",
          "Folhas guardam as chaves inteiras",
          "Da raiz até a folha, os índices são crescentes"
        ]
      },
      "clips": [
        {
          "speech": "Cada nó interno diz qual bit olhar. Se esse bit da chave vale zero, siga para a esquerda; se vale um, para a direita. As chaves completas ficam só nas folhas, e os índices sempre crescem conforme você desce.",
          "durationSeconds": 15,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Propriedades",
            "itens": [
              "Índice do bit",
              "0 esquerda, 1 direita",
              "Chave na folha"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Nó interno guarda um índice",
              "nota": "Qual bit da chave testar",
              "item": 0
            },
            {
              "t": 2.78,
              "pose": "point",
              "text": "Zero à esquerda, um à direita",
              "nota": "Decisão binária em cada nó",
              "item": 1
            },
            {
              "t": 8.54,
              "pose": "think",
              "text": "Chave só na folha",
              "nota": "Índices crescem ao descer",
              "item": 2
            }
          ],
          "audio": "audio/s04-c1.mp3",
          "words": "audio/s04-c1.words.json"
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s05",
      "fase": "conceito",
      "title": "Trie binária × Patricia",
      "layout": "comparativo",
      "body": "Módulo 2 · O que a compactação muda",
      "visual": {
        "colunas": [
          "Aspecto",
          "Trie binária",
          "Patricia"
        ],
        "linhas": [
          [
            "Nós com um filho só",
            "Muitos",
            "Nenhum"
          ],
          [
            "Níveis até a folha",
            "Um por bit",
            "Só bits que distinguem"
          ],
          [
            "Total de nós",
            "Até O(n · b)",
            "2n − 1"
          ],
          [
            "Comparação da chave",
            "Nenhuma",
            "Uma, na folha"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Compare as colunas. A trai binária pode ter muitos nós de filho único; a Patricia não tem nenhum. Por isso, com ene chaves ela tem sempre dois ene menos um nós. O preço é uma comparação da chave inteira no final.",
          "durationSeconds": 16,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Comparação",
            "itens": [
              "Filho único",
              "2n − 1 nós",
              "Comparação final"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Nenhum nó de filho único",
              "nota": "Todo interno tem dois filhos",
              "item": 0,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 7.18,
              "pose": "point",
              "text": "Sempre 2n − 1 nós",
              "nota": "n folhas e n − 1 internos",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 11.82,
              "pose": "think",
              "text": "Uma comparação no final",
              "nota": "Ela compensa os bits pulados",
              "item": 2,
              "linhas": [
                4,
                4
              ]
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
      "fase": "conceito",
      "title": "Chaves de bits e notação",
      "layout": "conceito",
      "body": "Módulo 2 · Representação usada na aula",
      "visual": {
        "pontos": [
          "Chaves: sequências de b bits, todas do mesmo tamanho",
          "Bits numerados de 1 a b, da esquerda para a direita",
          "n chaves geram n folhas e n − 1 nós internos",
          "Total: 2n − 1 nós, qualquer que seja b"
        ]
      },
      "clips": [
        {
          "speech": "Nesta aula, toda chave tem o mesmo número de bits, que chamamos de bê. Os bits são numerados a partir de um, da esquerda para a direita. Com ene chaves, a árvore tem ene folhas e ene menos um nós internos.",
          "durationSeconds": 15,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 2 · Notação",
            "itens": [
              "b bits",
              "Numeração 1..b",
              "n e n − 1"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Chaves de b bits",
              "nota": "Todas com o mesmo tamanho",
              "item": 0
            },
            {
              "t": 5.1,
              "pose": "point",
              "text": "Bit 1 é o mais à esquerda",
              "nota": "Numeração de 1 até b",
              "item": 1
            },
            {
              "t": 9.5,
              "pose": "think",
              "text": "n folhas, n − 1 internos",
              "nota": "Não depende do tamanho b",
              "item": 2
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
      "fase": "conceito",
      "title": "As seis chaves do exemplo",
      "layout": "tabela",
      "body": "Módulo 3 · Posição da letra no alfabeto, em 5 bits",
      "visual": {
        "colunas": [
          "Chave",
          "Bits 1–5",
          "Chave",
          "Bits 1–5"
        ],
        "linhas": [
          [
            "B = 2",
            "00010",
            "J = 10",
            "01010"
          ],
          [
            "C = 3",
            "00011",
            "Q = 17",
            "10001"
          ],
          [
            "H = 8",
            "01000",
            "W = 23",
            "10111"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Cada letra vira o número da sua posição no alfabeto, escrito com cinco bits. Bê é dois, ou zero zero zero um zero. Repare que bê e cê só diferem no último bit, e quê e dábliu já se separam no terceiro.",
          "durationSeconds": 15,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 3 · As chaves",
            "itens": [
              "Letra → número",
              "5 bits",
              "Onde diferem"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Letra vira número",
              "nota": "Posição no alfabeto",
              "item": 0,
              "linhas": [
                1,
                3
              ]
            },
            {
              "t": 5.26,
              "pose": "point",
              "text": "B = 2 = 00010",
              "nota": "Cinco bits, do 1 ao 5",
              "item": 1,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 8.86,
              "pose": "think",
              "text": "B e C diferem no bit 5",
              "nota": "Q e W já diferem no bit 3",
              "item": 2,
              "linhas": [
                2,
                3
              ]
            }
          ],
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json"
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s08",
      "fase": "conceito",
      "title": "A Patricia das seis chaves",
      "layout": "diagrama",
      "body": "Módulo 3 · Nós internos testam bits; folhas guardam chaves",
      "visual": {
        "figura": "img/patricia-exemplo.svg",
        "legenda": "Árvore Patricia com B, C, H, J, Q e W: os nós internos testam os bits 1, 2, 3, 4 e 5 e as folhas guardam as chaves."
      },
      "clips": [
        {
          "speech": "Siga o diagrama a partir da raiz, que testa o bit um. À esquerda ficam as chaves que começam com zero; à direita, quê e dábliu. Cada nó interno mostra o bit testado, e cada folha guarda uma chave completa.",
          "durationSeconds": 15,
          "direction": "glances briefly to the side as if looking at the slide",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 3 · Estrutura",
            "itens": [
              "Raiz: bit 1",
              "Dois lados",
              "Folhas"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A raiz testa o bit 1",
              "nota": "Primeiro bit que separa tudo",
              "item": 0
            },
            {
              "t": 3.98,
              "pose": "point",
              "text": "Bit 1 = 0 à esquerda",
              "nota": "B, C, H e J; Q e W à direita",
              "item": 1
            },
            {
              "t": 9.34,
              "pose": "think",
              "text": "Interno testa, folha guarda",
              "nota": "Cinco internos para seis folhas",
              "item": 2
            }
          ],
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json"
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s09",
      "fase": "conceito",
      "title": "Bits que a árvore pula",
      "layout": "conceito",
      "body": "Módulo 3 · Onde está a compactação",
      "visual": {
        "pontos": [
          "B e C: depois do bit 2, salta direto para o bit 5",
          "Os bits 3 e 4 são iguais em B e C",
          "Q e W: o bit 2 é igual, então é pulado",
          "No máximo 3 testes até qualquer folha, contra 5"
        ]
      },
      "clips": [
        {
          "speech": "Agora repare nos saltos. Entre bê e cê, a árvore vai do bit dois direto para o bit cinco, porque os bits três e quatro são iguais. No ramo de quê e dábliu, o bit dois é pulado. Resultado: no máximo três testes, em vez de cinco.",
          "durationSeconds": 19,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 3 · Saltos",
            "itens": [
              "Pula 3 e 4",
              "Pula o bit 2",
              "3 testes, não 5"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Os saltos",
              "nota": "Bits iguais não são testados",
              "item": 0
            },
            {
              "t": 2.3,
              "pose": "point",
              "text": "B e C: do bit 2 ao bit 5",
              "nota": "Bits 3 e 4 são iguais",
              "item": 0
            },
            {
              "t": 9.98,
              "pose": "point",
              "text": "Q e W: bit 2 pulado",
              "nota": "Separam-se no bit 3",
              "item": 1
            },
            {
              "t": 13.9,
              "pose": "think",
              "text": "No máximo 3 testes",
              "nota": "A Trie binária faria 5",
              "item": 2
            }
          ],
          "audio": "audio/s09-c1.mp3",
          "words": "audio/s09-c1.words.json"
        }
      ],
      "durationSeconds": 19
    },
    {
      "id": "s10",
      "fase": "conceito",
      "title": "O que deve continuar verdadeiro",
      "layout": "conceito",
      "body": "Módulo 3 · Invariantes após cada operação",
      "visual": {
        "pontos": [
          "Todo nó interno tem exatamente dois filhos",
          "Índices crescentes da raiz até as folhas",
          "Chaves só nas folhas, nunca repetidas",
          "n folhas e n − 1 nós internos"
        ]
      },
      "erroComum": "Pendurar o nó novo abaixo de um nó que testa um bit maior quebra a ordem crescente dos índices.",
      "clips": [
        {
          "speech": "Estas regras precisam valer depois de inserir ou remover. A mais importante é a segunda: descendo, o índice testado sempre aumenta. É ela que garante que a pesquisa avance pela chave sem nunca voltar a um bit já testado.",
          "durationSeconds": 15,
          "direction": "serious, careful tone, leans slightly toward the camera",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 3 · Invariantes",
            "itens": [
              "Dois filhos",
              "Índices crescentes",
              "n e n − 1"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Regras após cada operação",
              "nota": "Inserção e remoção preservam",
              "item": 0
            },
            {
              "t": 3.82,
              "pose": "think",
              "text": "Índices sempre crescentes",
              "nota": "Da raiz até a folha",
              "item": 1
            },
            {
              "t": 9.18,
              "pose": "point",
              "text": "A pesquisa só avança",
              "nota": "Nunca volta a um bit testado",
              "item": 1
            }
          ],
          "audio": "audio/s10-c1.mp3",
          "words": "audio/s10-c1.words.json"
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s11",
      "fase": "conceito",
      "title": "Estratégia: testar só o necessário",
      "layout": "conceito",
      "body": "Módulo 4 · Ideia central e contrato das operações",
      "visual": {
        "pontos": [
          "Entrada: a raiz e a chave k",
          "Em cada nó interno: olhar um bit de k e escolher o lado",
          "Na folha: uma única comparação da chave inteira",
          "Saída: achou ou não achou; na inserção, a nova raiz"
        ]
      },
      "clips": [
        {
          "speech": "As três operações compartilham a mesma descida. Em cada nó interno, olhe um único bit da chave e escolha o lado. Ao chegar a uma folha, compare a chave inteira, uma vez só. Essa comparação final é obrigatória.",
          "durationSeconds": 16,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Estratégia",
            "itens": [
              "Descida por bits",
              "Comparação final",
              "Contrato"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Uma descida para tudo",
              "nota": "Pesquisa, inserção e remoção",
              "item": 0
            },
            {
              "t": 3.5,
              "pose": "point",
              "text": "Um bit decide o lado",
              "nota": "0 esquerda, 1 direita",
              "item": 0
            },
            {
              "t": 8.22,
              "pose": "think",
              "text": "Na folha, compare tudo",
              "nota": "Uma única comparação",
              "item": 1
            }
          ],
          "audio": "audio/s11-c1.mp3",
          "words": "audio/s11-c1.words.json"
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s12",
      "fase": "conceito",
      "title": "Pesquisa passo a passo",
      "layout": "processo",
      "body": "Módulo 4 · Descer pelos bits e confirmar na folha",
      "visual": {
        "etapas": [
          {
            "titulo": "Árvore vazia?",
            "detalhe": "Se a árvore estiver vazia, a chave não está"
          },
          {
            "titulo": "Descer",
            "detalhe": "Enquanto o nó for interno, testar o bit indice de k"
          },
          {
            "titulo": "Escolher o lado",
            "detalhe": "Bit 0: esquerda; bit 1: direita"
          },
          {
            "titulo": "Comparar na folha",
            "detalhe": "Achou só se a chave da folha for igual a k"
          }
        ]
      },
      "clips": [
        {
          "speech": "Para pesquisar, desça enquanto o nó for interno, sempre testando o bit que ele indica. Quando chegar a uma folha, ainda não terminou: só responda que achou se a chave dela for exatamente igual à procurada.",
          "durationSeconds": 13,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Pesquisa",
            "itens": [
              "Descer",
              "Bit decide",
              "Confirmar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Desça enquanto for interno",
              "nota": "Testando o bit indicado",
              "item": 0
            },
            {
              "t": 5.5,
              "pose": "think",
              "text": "Folha não é resposta",
              "nota": "Ainda falta conferir",
              "item": 2
            },
            {
              "t": 8.3,
              "pose": "point",
              "text": "Achou se for igual",
              "nota": "Chave da folha igual à procurada",
              "item": 2
            }
          ],
          "audio": "audio/s12-c1.mp3",
          "words": "audio/s12-c1.words.json"
        }
      ],
      "durationSeconds": 13
    },
    {
      "id": "s13",
      "fase": "conceito",
      "title": "Inserção em três etapas",
      "layout": "processo",
      "body": "Módulo 4 · Descer, achar o bit diferente, criar o nó",
      "visual": {
        "etapas": [
          {
            "titulo": "Descer até uma folha",
            "detalhe": "Como na pesquisa"
          },
          {
            "titulo": "Achar o primeiro bit diferente",
            "detalhe": "Comparar k com a chave da folha; nenhum: k já existe"
          },
          {
            "titulo": "Descer de novo a partir da raiz",
            "detalhe": "Parar numa folha ou num nó que testa bit maior que i"
          },
          {
            "titulo": "Criar o nó que testa o bit i",
            "detalhe": "A folha de k vai para o lado do seu bit i"
          }
        ]
      },
      "clips": [
        {
          "speech": "Inserir tem três etapas. Desça até uma folha e compare a nova chave com a dela para achar o primeiro bit diferente, o bit i. Depois, desça de novo desde a raiz e crie o nó que testa i antes de qualquer nó com índice maior.",
          "durationSeconds": 15,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Inserção",
            "itens": [
              "Descer",
              "Bit diferente",
              "Novo nó"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Desça até uma folha",
              "nota": "Igual à pesquisa",
              "item": 0
            },
            {
              "t": 3.82,
              "pose": "think",
              "text": "Primeiro bit diferente: i",
              "nota": "Se não houver, k já existe",
              "item": 1
            },
            {
              "t": 8.94,
              "pose": "point",
              "text": "Novo nó antes de índice > i",
              "nota": "Índices continuam crescentes",
              "item": 2
            }
          ],
          "audio": "audio/s13-c1.mp3",
          "words": "audio/s13-c1.words.json"
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s14",
      "fase": "conceito",
      "title": "Remoção: o irmão sobe",
      "layout": "processo",
      "body": "Módulo 4 · Folha e pai saem juntos",
      "visual": {
        "etapas": [
          {
            "titulo": "Descer como na pesquisa",
            "detalhe": "Até o nó cujo filho do lado de k é folha"
          },
          {
            "titulo": "Conferir a chave",
            "detalhe": "Se a folha for diferente, k não está e nada muda"
          },
          {
            "titulo": "Liberar folha e pai",
            "detalhe": "O pai ficaria com um filho só"
          },
          {
            "titulo": "O irmão sobe",
            "detalhe": "Folha ou subárvore inteira ocupa o lugar do pai"
          }
        ]
      },
      "clips": [
        {
          "speech": "Na remoção, liberar só a folha não basta. O nó interno pai ficaria com um único filho, e isso a Patricia não permite. Então o pai também sai, e o irmão da folha, seja uma folha ou uma subárvore inteira, sobe para o lugar dele.",
          "durationSeconds": 16,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Remoção",
            "itens": [
              "Conferir",
              "Folha + pai",
              "Irmão sobe"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Achar e conferir a folha",
              "nota": "Chave diferente: nada muda",
              "item": 0
            },
            {
              "t": 3.42,
              "pose": "think",
              "text": "O pai ficaria com um filho",
              "nota": "Isso quebra a invariante",
              "item": 1
            },
            {
              "t": 8.78,
              "pose": "point",
              "text": "O irmão sobe",
              "nota": "Folha ou subárvore inteira",
              "item": 2
            }
          ],
          "audio": "audio/s14-c1.mp3",
          "words": "audio/s14-c1.words.json"
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s15",
      "fase": "conceito",
      "title": "Chegou na folha, então achou?",
      "layout": "mito-realidade",
      "body": "Módulo 4 · Por que comparar a chave no final",
      "visual": {
        "afirmacao": "Se a pesquisa por uma chave chegou a uma folha, a chave procurada está na árvore.",
        "mito": true,
        "dica": "O que acontece com os bits que a árvore pulou?",
        "explicacao": "D = `00100` chega à folha B = `00010`: os bits testados (1, 2 e 5) coincidem, mas os bits 3 e 4, pulados, são diferentes."
      },
      "motivoClipeExtra": "Atividade interativa: Clipe 1 pausa no desafio e Clipe 2 comenta a resposta após o aluno responder.",
      "erroComum": "Outros casos de borda: árvore vazia, chave repetida (todos os bits iguais) e remover chave ausente.",
      "clips": [
        {
          "speech": "Leia a afirmação na tela. Se a pesquisa chegou a uma folha, a chave procurada está na árvore? Lembre que alguns bits foram pulados. Decida se é mito ou realidade. Vou pausar esperando você.",
          "durationSeconds": 15,
          "direction": "looks expectantly at the camera, encouraging smile",
          "pausa": true,
          "avatarLive": true,
          "focus": {
            "mostrar": "afirmação e opções"
          },
          "card": {
            "titulo": "Mito ou realidade?",
            "itens": [
              "Leia a afirmação",
              "Bits pulados",
              "Pausa ativa"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Mito ou realidade?",
              "nota": "Chegar à folha basta?",
              "item": 0
            },
            {
              "t": 6.78,
              "pose": "think",
              "text": "E os bits pulados?",
              "nota": "Ninguém olhou para eles",
              "item": 1
            },
            {
              "t": 12.62,
              "pose": "rest",
              "text": "Pausa para sua resposta",
              "nota": "Clique em Mito ou Realidade",
              "item": 2
            }
          ],
          "audio": "audio/s15-c1.mp3",
          "words": "audio/s15-c1.words.json"
        },
        {
          "speech": "É mito. Procure dê, zero zero um zero zero. Os bits um, dois e cinco valem zero e levam à folha bê. Só que dê e bê diferem nos bits três e quatro, que a árvore pulou. Por isso a comparação final é obrigatória.",
          "durationSeconds": 17,
          "direction": "satisfied smile, confident tone",
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "Gabarito comentado",
            "itens": [
              "Mito",
              "D chega em B",
              "Comparação final"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "É mito!",
              "nota": "Folha não garante a chave",
              "item": 0
            },
            {
              "t": 1.26,
              "pose": "point",
              "text": "D = 00100 chega em B",
              "nota": "Bits 1, 2 e 5 coincidem",
              "item": 1
            },
            {
              "t": 9.02,
              "pose": "think",
              "text": "Diferem nos bits pulados",
              "nota": "Por isso compara a chave inteira",
              "item": 2
            }
          ],
          "audio": "audio/s15-c2.mp3",
          "words": "audio/s15-c2.words.json"
        }
      ],
      "durationSeconds": 32
    },
    {
      "id": "s16",
      "fase": "exemplo",
      "title": "Inserindo as seis chaves",
      "layout": "exemplo-resolvido",
      "body": "Módulo 5 · Execução manual a partir da árvore vazia",
      "visual": {
        "problema": "Inserir `B`, `C`, `H`, `J`, `Q` e `W`, nessa ordem.",
        "passos": [
          {
            "titulo": "B e C",
            "detalhe": "Diferem no bit 5",
            "resultado": "Raiz testa o bit 5"
          },
          {
            "titulo": "H e J",
            "detalhe": "H difere de B no bit 2; J difere de H no bit 4",
            "resultado": "Bit 2 entra acima do bit 5"
          },
          {
            "titulo": "Q",
            "detalhe": "Difere de C já no bit 1",
            "resultado": "Nova raiz testando o bit 1"
          },
          {
            "titulo": "W",
            "detalhe": "Difere de Q no bit 3",
            "resultado": "Nó do bit 3 separa Q e W"
          }
        ],
        "resultado": "Raiz bit 1; à esquerda, bit 2 com bit 5 (B, C) e bit 4 (H, J); à direita, bit 3 (Q, W)."
      },
      "clips": [
        {
          "speech": "Bê e cê só diferem no bit cinco, então a primeira raiz testa o bit cinco. Agá difere de bê no bit dois, e esse nó entra acima do bit cinco. Quê difere de cê já no bit um e cria uma nova raiz. Dábliu se separa de quê no bit três.",
          "durationSeconds": 17,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 5 · Inserções",
            "itens": [
              "B e C",
              "H e J",
              "Q e W"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "B e C: bit 5",
              "nota": "Primeira raiz",
              "item": 0
            },
            {
              "t": 5.18,
              "pose": "point",
              "text": "H: bit 2 entra acima",
              "nota": "J se separa de H no bit 4",
              "item": 1
            },
            {
              "t": 10.3,
              "pose": "think",
              "text": "Q: nova raiz no bit 1",
              "nota": "Índice menor sobe na árvore",
              "item": 2
            },
            {
              "t": 14.06,
              "pose": "wave",
              "text": "W: bit 3 separa Q e W",
              "nota": "Árvore completa",
              "item": 2
            }
          ],
          "audio": "audio/s16-c1.mp3",
          "words": "audio/s16-c1.words.json"
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s17",
      "fase": "exemplo",
      "title": "Removendo C, B e D",
      "layout": "exemplo-resolvido",
      "body": "Módulo 5 · Rastreamento da remoção",
      "visual": {
        "problema": "Na árvore com B, C, H, J, Q e W, remover `C`, depois `B`, e tentar remover `D`.",
        "passos": [
          {
            "titulo": "Remover C",
            "detalhe": "Libera C e o nó do bit 5",
            "resultado": "O irmão B (folha) sobe"
          },
          {
            "titulo": "Remover B",
            "detalhe": "Libera B e o nó do bit 2",
            "resultado": "O irmão bit 4 (com H e J) sobe"
          },
          {
            "titulo": "Tentar remover D",
            "detalhe": "Desce até a folha H, que é diferente de D",
            "resultado": "Nada muda"
          }
        ],
        "resultado": "Restam H, J, Q e W: raiz bit 1, com bit 4 (H, J) à esquerda e bit 3 (Q, W) à direita."
      },
      "clips": [
        {
          "speech": "Ao retirar cê, saem a folha e o nó do bit cinco, e a folha bê sobe. Ao retirar bê, sai o nó do bit dois, e quem sobe é um nó interno inteiro, o do bit quatro. Já dê leva à folha agá, que é diferente, então nada muda.",
          "durationSeconds": 17,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 5 · Remoções",
            "itens": [
              "Sobe folha",
              "Sobe subárvore",
              "Nada muda"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Remover C: B sobe",
              "nota": "Folha no lugar do bit 5",
              "item": 0
            },
            {
              "t": 5.42,
              "pose": "think",
              "text": "Remover B: sobe o bit 4",
              "nota": "Uma subárvore inteira",
              "item": 1
            },
            {
              "t": 12.22,
              "pose": "point",
              "text": "Remover D: nada muda",
              "nota": "A folha H é diferente",
              "item": 2
            }
          ],
          "audio": "audio/s17-c1.mp3",
          "words": "audio/s17-c1.words.json"
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s18",
      "fase": "pratica",
      "title": "Qual bit o novo nó testa?",
      "layout": "quiz",
      "body": "Módulo 5 · Verificação: inserção",
      "visual": {
        "pergunta": "Na árvore com B, C, H, J, Q e W, vamos inserir K = 11 = `01011`. Que nó interno é criado?",
        "opcoes": [
          {
            "texto": "Um nó que testa o bit 4",
            "correta": false,
            "feedback": "O bit 4 já separa H e J, e K tem o mesmo bit 4 que J."
          },
          {
            "texto": "Um nó que testa o bit 5, separando J e K",
            "correta": true,
            "feedback": "Isso! K desce até a folha J, e as duas só diferem no bit 5."
          },
          {
            "texto": "Uma nova raiz que testa o bit 1",
            "correta": false,
            "feedback": "K começa com 0, como B, C, H e J: o bit 1 não a separa deles."
          }
        ],
        "dica": "Desça com K até uma folha e compare as duas chaves bit a bit.",
        "explicacao": "K desce bit 1 = 0, bit 2 = 1, bit 4 = 1 até a folha J = 01010; o primeiro bit diferente é o 5."
      },
      "motivoClipeExtra": "Atividade interativa: Clipe 1 pausa no desafio e Clipe 2 comenta a resposta após o aluno responder.",
      "clips": [
        {
          "speech": "Sua vez. Vamos inserir cá, que vale onze, zero um zero um um. Desça com ela pela árvore até uma folha, compare e descubra qual nó interno vai ser criado. Escolha uma alternativa. Vou pausar esperando você.",
          "durationSeconds": 17,
          "direction": "looks expectantly at the camera, encouraging smile",
          "pausa": true,
          "avatarLive": true,
          "focus": {
            "mostrar": "pergunta e opções"
          },
          "card": {
            "titulo": "Desafio · Inserção",
            "itens": [
              "K = 01011",
              "Desça até a folha",
              "Pausa ativa"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Inserir K = 01011",
              "nota": "Onze, em cinco bits",
              "item": 0
            },
            {
              "t": 5.9,
              "pose": "think",
              "text": "Desça até uma folha",
              "nota": "Depois compare bit a bit",
              "item": 1
            },
            {
              "t": 12.06,
              "pose": "rest",
              "text": "Pausa para sua resposta",
              "nota": "Clique em uma alternativa",
              "item": 2
            }
          ],
          "audio": "audio/s18-c1.mp3",
          "words": "audio/s18-c1.words.json"
        },
        {
          "speech": "A resposta é o bit cinco. Cá tem bit um zero, bit dois um e bit quatro um, então chega à folha jota. Jota e cá só diferem no último bit. O novo nó testa o bit cinco, com jota à esquerda e cá à direita.",
          "durationSeconds": 16,
          "direction": "satisfied smile, confident tone",
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "Gabarito comentado",
            "itens": [
              "Bit 5",
              "Folha J",
              "J e K"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Resposta: bit 5",
              "nota": "Novo nó separa J e K",
              "item": 0
            },
            {
              "t": 2.3,
              "pose": "point",
              "text": "K desce até a folha J",
              "nota": "Bits 1, 2 e 4: 0, 1, 1",
              "item": 1
            },
            {
              "t": 11.02,
              "pose": "point",
              "text": "J à esquerda, K à direita",
              "nota": "Bit 5: J = 0, K = 1",
              "item": 2
            }
          ],
          "audio": "audio/s18-c2.mp3",
          "words": "audio/s18-c2.words.json"
        }
      ],
      "durationSeconds": 33
    },
    {
      "id": "s19",
      "fase": "conceito",
      "title": "Custo cresce com os bits",
      "layout": "tabela",
      "body": "Análise de complexidade · n chaves, b bits por chave",
      "visual": {
        "colunas": [
          "Operação",
          "Custo",
          "Observação"
        ],
        "linhas": [
          [
            "Pesquisa",
            "O(b)",
            "Desce até b níveis e compara uma vez"
          ],
          [
            "Inserção",
            "O(b)",
            "Descida, comparação e segunda descida"
          ],
          [
            "Remoção",
            "O(b)",
            "Uma descida e ajuste de ponteiros"
          ],
          [
            "Espaço",
            "O(n) nós",
            "n folhas e n − 1 internos; as folhas guardam as chaves"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Pesquisa, inserção e remoção custam ó de bê, porque os índices crescem e a descida tem no máximo bê níveis. Na prática, com chaves bem distribuídas, a altura costuma ficar perto de log na base dois de ene, mas isso não é garantido. A árvore tem ó de ene nós, qualquer que seja o tamanho da chave. Mas as folhas guardam as chaves inteiras, então a memória total também cresce com o tamanho delas.",
          "durationSeconds": 27,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Complexidade",
            "itens": [
              "Tempo O(b)",
              "Altura real",
              "O(n) nós"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Operações em O(b)",
              "nota": "No máximo b níveis",
              "item": 0,
              "linhas": [
                1,
                3
              ]
            },
            {
              "t": 7.44,
              "pose": "think",
              "text": "Altura perto de log₂ n",
              "nota": "Esperado, não garantido",
              "item": 1,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 16,
              "pose": "point",
              "text": "O(n) nós",
              "nota": "Folhas guardam as chaves inteiras",
              "item": 2,
              "linhas": [
                4,
                4
              ]
            }
          ],
          "audio": "audio/s19-c1.mp3",
          "words": "audio/s19-c1.words.json"
        }
      ],
      "durationSeconds": 27
    },
    {
      "id": "s20",
      "fase": "conceito",
      "title": "Patricia, Trie ou árvore balanceada?",
      "layout": "comparativo",
      "body": "Comparação com outras estruturas",
      "visual": {
        "colunas": [
          "Estrutura",
          "Pesquisa",
          "Comparações da chave",
          "Espaço"
        ],
        "linhas": [
          [
            "Árvore binária balanceada",
            "O(log n)",
            "O(log n)",
            "O(n)"
          ],
          [
            "Trie binária",
            "O(b)",
            "Nenhuma",
            "Até O(n · b) nós"
          ],
          [
            "Árvore Patricia",
            "O(b), perto de log₂ n",
            "1, na folha",
            "2n − 1 nós"
          ]
        ]
      },
      "clips": [
        {
          "speech": "A árvore balanceada compara a chave inteira em cada nível. A trai binária nunca compara a chave, mas pode gastar muitos nós. A Patricia fica no meio: testa bits como a trai, usa dois ene menos um nós e compara a chave uma única vez.",
          "durationSeconds": 16,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Comparação",
            "itens": [
              "Balanceada",
              "Trie",
              "Patricia"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Balanceada: O(log n) comparações",
              "nota": "Chave inteira em cada nível",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 3.9,
              "pose": "think",
              "text": "Trie: muitos nós",
              "nota": "Até O(n · b)",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 8.78,
              "pose": "point",
              "text": "Patricia: o melhor dos dois",
              "nota": "2n − 1 nós e 1 comparação",
              "item": 2,
              "linhas": [
                3,
                3
              ]
            }
          ],
          "audio": "audio/s20-c1.mp3",
          "words": "audio/s20-c1.words.json"
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s21",
      "fase": "exemplo",
      "title": "Onde a Patricia é usada",
      "layout": "aplicacao",
      "body": "Aplicações e cenários reais",
      "visual": {
        "itens": [
          {
            "nome": "Roteamento IP",
            "detalhe": "Tabelas de rotas clássicas, como a do BSD Unix"
          },
          {
            "nome": "Bancos de dados e arquivos",
            "detalhe": "Índice de chaves numéricas longas, como inodes"
          },
          {
            "nome": "Texto e bioinformática",
            "detalhe": "Estruturas derivadas, como árvores de sufixos compactas"
          },
          {
            "nome": "Blockchain",
            "detalhe": "Merkle Patricia Trie do Ethereum: inspirada, mas diferente"
          }
        ]
      },
      "clips": [
        {
          "speech": "Roteadores clássicos, como o do BSD Unix, usam a Patricia para achar o maior prefixo comum. Bancos de dados e sistemas de arquivos a usam como índice de chaves longas. Já a estrutura do Ethereum é só inspirada nela: ramifica por dígitos hexadecimais e liga os nós por hashes.",
          "durationSeconds": 20,
          "direction": "calm and explanatory, small natural head movements",
          "avatarLive": true,
          "card": {
            "titulo": "Aplicações",
            "itens": [
              "Roteamento",
              "Índices",
              "Blockchain"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Roteamento IP",
              "nota": "Maior prefixo comum",
              "item": 0
            },
            {
              "t": 6.86,
              "pose": "point",
              "text": "Índice de chaves longas",
              "nota": "Registros e inodes",
              "item": 1
            },
            {
              "t": 11.98,
              "pose": "think",
              "text": "Ethereum: só inspirada",
              "nota": "Nibbles e hashes, não bits",
              "item": 2
            }
          ],
          "audio": "audio/s21-c1.mp3",
          "words": "audio/s21-c1.words.json"
        }
      ],
      "durationSeconds": 20
    },
    {
      "id": "s22",
      "fase": "sintese",
      "title": "Quatro ideias para levar",
      "layout": "recap",
      "body": "Síntese da aula",
      "visual": {
        "cartoes": [
          {
            "frente": "O que a Patricia elimina?",
            "verso": "Os nós com um único filho da Trie binária."
          },
          {
            "frente": "O que guarda um nó interno?",
            "verso": "O índice do bit a testar; as chaves ficam só nas folhas."
          },
          {
            "frente": "Por que comparar na folha?",
            "verso": "Porque bits foram pulados: chegar à folha não garante a chave."
          },
          {
            "frente": "Quantos nós com n chaves?",
            "verso": "2n − 1: n folhas e n − 1 internos."
          }
        ]
      },
      "clips": [
        {
          "speech": "Para fechar: a Patricia elimina os nós de filho único, os nós internos guardam só o bit a testar, a comparação na folha compensa os bits pulados e, com ene chaves, são sempre dois ene menos um nós. Vire os cartões para revisar. Bom estudo!",
          "durationSeconds": 17,
          "direction": "satisfied smile, confident tone, slow nod on the key word",
          "avatarLive": true,
          "card": {
            "titulo": "Síntese · Patricia",
            "itens": [
              "Sem filho único",
              "Comparação final",
              "2n − 1 nós"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Sem nós de filho único",
              "nota": "Internos guardam só o bit",
              "item": 0
            },
            {
              "t": 6.06,
              "pose": "point",
              "text": "Compare na folha",
              "nota": "Compensa os bits pulados",
              "item": 1
            },
            {
              "t": 9.02,
              "pose": "wave",
              "text": "Sempre 2n − 1 nós",
              "nota": "Vire os cartões para revisar",
              "item": 2
            }
          ],
          "audio": "audio/s22-c1.mp3",
          "words": "audio/s22-c1.words.json"
        }
      ],
      "durationSeconds": 17
    }
  ]
}
```
