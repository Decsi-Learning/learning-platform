```aula-narrada
{
  "tema": "Tabelas Hash",
  "config": {
    "personagem": "Professor AEDS 2",
    "arquitetura": "avatarLive",
    "maxSlides": 30,
    "charsPorSegundo": 14.5,
    "duracaoAlvoClipe": 22,
    "glossarioPronuncia": {
      "AEDS 2": "AEDS dois",
      "AEDS 1": "AEDS um",
      "O(1)": "ó de um",
      "O(n)": "ó de ene",
      "O(log n)": "ó de log de ene",
      "h(k)": "agá de cá",
      "α": "alfa",
      "NULL": "nul",
      "->": "seta",
      "struct": "istráct",
      "tombstone": "túmbistône",
      "rehashing": "rirréchin"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "Achar um dado sem varrer tudo",
      "layout": "gancho",
      "body": "Módulo 1 · Contextualização e motivação das Tabelas Hash",
      "visual": {
        "cenario": "Imagine uma biblioteca onde cada livro tem uma etiqueta que indica direto o número da prateleira a partir do título. Em vez de percorrer corredor por corredor, você calcula o endereço e vai direto ao ponto.",
        "objetivos": [
          "Transformar chaves em índices com funções de dispersão",
          "Resolver colisões com encadeamento ou sondagem",
          "Manter tempo médio O(1) controlando o fator de carga"
        ]
      },
      "conexao": {
        "texto": "Retoma os TADs Conjunto e Dicionário de AEDS 1 e a ideia de acesso direto por cálculo de endereço vista em RRN de AEDS 2."
      },
      "clips": [
        {
          "speech": "Bem-vindo à aula de Tabelas Hash em AEDS dois! Pense numa biblioteca gigante. Em vez de procurar livro por livro, e se o próprio título já revelasse a prateleira exata? Essa é a intuição que permite buscar dados em tempo médio ó de um.",
          "durationSeconds": 17,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 1 · Ideia Central",
            "itens": [
              "Acesso direto",
              "Chave para índice",
              "Tempo médio O(1)"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Boas-vindas a Tabelas Hash",
              "nota": "AEDS 2 · Acesso direto em O(1)",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "Título vira número de prateleira",
              "nota": "Sem varrer a coleção inteira",
              "item": 1
            },
            {
              "t": 12.56,
              "pose": "think",
              "text": "Meta: custo médio constante",
              "nota": "Inserir, buscar e remover em O(1)",
              "item": 2
            }
          ],
          "audio": "audio/s01-c1.mp3",
          "words": "audio/s01-c1.words.json"
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s02",
      "fase": "previo",
      "title": "Objetivos da aula de Tabelas Hash",
      "layout": "abertura",
      "body": "Módulo 1 · Percurso completo do tópico em AEDS 2",
      "visual": {
        "topicos": [
          "Aplicar funções de dispersão para inteiros e strings",
          "Comparar encadeamento separado e endereçamento aberto",
          "Calcular fator de carga α, sondagens e rehashing",
          "Implementar busca segura em C e escolher bem a estrutura"
        ]
      },
      "conexao": {
        "texto": "Apoia-se em análise assintótica, listas encadeadas e árvores balanceadas estudadas em AEDS 1."
      },
      "clips": [
        {
          "speech": "Nesta aula vamos percorrer toda a trilha de Tabelas Hash. Primeiro entendemos a função de dispersão, depois vemos como tratar colisões, escrevemos as estruturas essenciais em linguagem C e fechamos com análise de eficiência, aplicações e prática.",
          "durationSeconds": 16,
          "avatarLive": true,
          "card": {
            "titulo": "Percurso dos 6 Módulos",
            "itens": [
              "Dispersão",
              "Colisões e C",
              "Eficiência e uso"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Quatro metas da nossa trilha",
              "nota": "Da teoria à implementação em C",
              "item": 0
            },
            {
              "t": 6.56,
              "pose": "point",
              "text": "Colisões e estruturas em C",
              "nota": "Encadeamento, sondagem e tombstone",
              "item": 1
            },
            {
              "t": 11.76,
              "pose": "wave",
              "text": "Eficiência, casos reais e prática",
              "nota": "Quando usar e quando evitar hash",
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
      "title": "Função de dispersão mapeia chaves",
      "layout": "definicao",
      "body": "Módulo 2 · Definição formal h : U → {0, 1, …, m − 1}",
      "visual": {
        "termo": "Função de dispersão h(k)",
        "definicao": "Mapeia qualquer chave do universo U para um índice válido de 0 até m − 1 em um vetor de tamanho m.",
        "exemplo": "Com divisão e m = 11, a chave 25 vai para h(25) = 25 mod 11 = 3.",
        "contraexemplo": "Não garante índice exclusivo para cada chave, pois o universo U é muito maior que m."
      },
      "glossario": {
        "Determinística": "A mesma chave sempre produz exatamente o mesmo índice em todas as chamadas.",
        "Hashing uniforme simples": "Hipótese ideal em que cada chave cai em qualquer posição com probabilidade 1/m."
      },
      "clips": [
        {
          "speech": "A peça central da tabela é a função de dispersão agá de cá. Ela recebe uma chave de um universo enorme, como nomes ou números, e devolve um índice entre zero e eme menos um. Como cabem muito menos posições do que chaves possíveis, colisões sempre podem acontecer.",
          "durationSeconds": 19,
          "avatarLive": true,
          "card": {
            "titulo": "Definição · h(k)",
            "itens": [
              "Domínio U → 0..m-1",
              "Exemplo: 25 mod 11",
              "Colisão é natural"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Chave entra, índice sai",
              "nota": "h : U → {0, ..., m - 1}",
              "item": 0
            },
            {
              "t": 4.32,
              "pose": "wave",
              "text": "Exemplo rápido: 25 mod 11 = 3",
              "nota": "Cálculo direto da posição",
              "item": 1
            },
            {
              "t": 12,
              "pose": "think",
              "text": "Universo maior que a tabela",
              "nota": "Por isso colisões são inevitáveis",
              "item": 2
            }
          ],
          "audio": "audio/s03-c1.mp3",
          "words": "audio/s03-c1.words.json"
        }
      ],
      "durationSeconds": 19
    },
    {
      "id": "s04",
      "fase": "conceito",
      "title": "Quatro propriedades de uma boa hash",
      "layout": "conceito",
      "body": "Módulo 2 · Critérios que definem a qualidade da tabela",
      "visual": {
        "pontos": [
          "Determinística: a mesma chave sempre gera o mesmo índice",
          "Eficiente: cálculo em O(1) ou proporcional ao tamanho da chave",
          "Uniforme: espalha as chaves com equilíbrio nas m posições",
          "Dispersora: chaves parecidas caem em posições bem distintas"
        ]
      },
      "erroComum": "Somar apenas os códigos dos caracteres é ruim para strings: anagramas como \"abc\" e \"cba\" sempre colidem.",
      "clips": [
        {
          "speech": "Uma boa função de dispersão precisa cumprir quatro regras. Sem determinismo, você nunca reencontraria o dado inserido. Além de rápida, ela deve espalhar bem chaves parecidas. Em texto, somar só os códigos dos caracteres falha porque anagramas sempre caem juntos.",
          "durationSeconds": 19,
          "avatarLive": true,
          "card": {
            "titulo": "Propriedades da Função",
            "itens": [
              "Determinística",
              "Rápida e uniforme",
              "Cuidado com anagramas"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Determinismo é obrigatório",
              "nota": "Mesma chave, mesmo endereço",
              "item": 0
            },
            {
              "t": 8.72,
              "pose": "point",
              "text": "Espalhar chaves semelhantes",
              "nota": "Evita filas em poucos índices",
              "item": 1
            },
            {
              "t": 13.04,
              "pose": "think",
              "text": "Armadilha da soma de letras",
              "nota": "\"abc\" e \"cba\" geram igual",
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
      "title": "Métodos clássicos de dispersão",
      "layout": "tabela",
      "body": "Módulo 2 · Como calcular índices para inteiros e strings",
      "visual": {
        "colunas": [
          "Método",
          "Fórmula",
          "Escolha de m",
          "Destaque"
        ],
        "linhas": [
          [
            "Divisão",
            "k mod m",
            "Primo longe de 2^p",
            "Simples e rápido"
          ],
          [
            "Multiplicação",
            "⌊m · (k·A mod 1)⌋",
            "Pode ser 2^p",
            "A ≈ 0,618 (Knuth)"
          ],
          [
            "Polinomial (strings)",
            "Σ s_i · 31^(n−1−i) mod m",
            "Primo",
            "Posição da letra importa"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Temos três métodos clássicos. Na divisão, usamos cá módulo eme e escolhemos eme primo para evitar padrões, como múltiplos de dez caindo todos no zero. Na multiplicação, a constante á perto de zero vírgula seiscentos e dezoito permite usar potências de dois. Já em strings, o polinômio com base trinta e um diferencia a posição de cada letra.",
          "durationSeconds": 24,
          "avatarLive": true,
          "card": {
            "titulo": "Três Métodos Clássicos",
            "itens": [
              "Divisão (m primo)",
              "Multiplicação (Knuth)",
              "Polinomial ×31"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Divisão: k mod m com m primo",
              "nota": "Evita agrupamento por múltiplos",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 10.8,
              "pose": "point",
              "text": "Multiplicação com A ≈ 0,618",
              "nota": "m pode ser potência de 2",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 17.84,
              "pose": "think",
              "text": "Strings: base 31 diferencia ordem",
              "nota": "Anagramas deixam de colidir",
              "item": 2,
              "linhas": [
                3,
                3
              ]
            }
          ],
          "audio": "audio/s05-c1.mp3",
          "words": "audio/s05-c1.words.json"
        }
      ],
      "durationSeconds": 24
    },
    {
      "id": "s06",
      "fase": "conceito",
      "title": "Hash criptográfico serve em tabela?",
      "layout": "mito-realidade",
      "body": "Módulo 2 · Velocidade de dispersão vs. segurança criptográfica",
      "visual": {
        "afirmacao": "Funções criptográficas como SHA-256 ou bcrypt são a melhor escolha para a função de dispersão de uma tabela hash comum.",
        "mito": true,
        "dica": "Pense no objetivo principal de cada tipo de hash: resistência a ataques ou velocidade?",
        "explicacao": "SHA-256 e bcrypt são lentos de propósito para proteger senhas e dificultar reversão. Tabelas hash priorizam velocidade e distribuição equilibrada."
      },
      "clips": [
        {
          "speech": "Antes de avançarmos, responda aí na tela: usar funções criptográficas como o SHA duzentos e cinquenta e seis numa tabela hash comum é mito ou realidade? Vou pausar para você escolher.",
          "durationSeconds": 12,
          "pausa": true,
          "avatarLive": true,
          "card": {
            "titulo": "Desafio · Mito ou Realidade",
            "itens": [
              "Hash de tabela",
              "Hash criptográfico",
              "Sua escolha"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "SHA-256 em tabela hash?",
              "nota": "Avalie o objetivo da função",
              "item": 0
            },
            {
              "t": 9.68,
              "pose": "think",
              "text": "Pausa para sua resposta",
              "nota": "Clique em Mito ou Realidade",
              "item": 2
            }
          ],
          "audio": "audio/s06-c1.mp3",
          "words": "audio/s06-c1.words.json"
        },
        {
          "speech": "Isso mesmo, é mito! Embora ambos sejam determinísticos, o hash criptográfico é propositalmente lento para resistir a ataques e proteger senhas. Na tabela hash, queremos cálculo ultrarrápido e boa dispersão.",
          "durationSeconds": 15,
          "avatarLive": true,
          "card": {
            "titulo": "Correção Comentada",
            "itens": [
              "Ambos determinísticos",
              "Cripto = segurança",
              "Tabela = velocidade"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "É mito: objetivos bem distintos",
              "nota": "Criptografia prioriza segurança",
              "item": 1
            },
            {
              "t": 10.16,
              "pose": "point",
              "text": "Tabela hash prioriza rapidez",
              "nota": "Divisão, multiplicação ou polinomial",
              "item": 2
            }
          ],
          "audio": "audio/s06-c2.mp3",
          "words": "audio/s06-c2.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: Clipe 1 pausa no desafio Mito ou Realidade e Clipe 2 explica a diferença.",
      "durationSeconds": 27
    },
    {
      "id": "s07",
      "fase": "conceito",
      "title": "Da chave ao índice no vetor",
      "layout": "diagrama",
      "body": "Módulo 3 · Mapeamento visual e inevitabilidade das colisões",
      "visual": {
        "figura": "img/hash-funcao.svg",
        "legenda": "Chaves ana, bia, caio e dani passam por h(k) = k mod m e ocupam posições do vetor (m = 7)"
      },
      "glossario": {
        "Casa dos pombos": "Se há mais chaves do que posições m, pelo menos duas chaves compartilham um índice.",
        "Paradoxo do aniversário": "Com apenas 23 chaves em 365 posições, a chance de colisão já passa de 50%."
      },
      "clips": [
        {
          "speech": "Veja no diagrama como as chaves passam por agá de cá e chegam direto às posições do vetor de tamanho sete. Mesmo com poucos dados, colisões aparecem cedo: pelo paradoxo do aniversário, vinte e três chaves em trezentos e sessenta e cinco posições já dão mais de cinquenta por cento de chance de colisão.",
          "durationSeconds": 19,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 3 · Arquitetura",
            "itens": [
              "Mapeamento h(k)",
              "Casa dos pombos",
              "Paradoxo do aniversário"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Chaves vão direto ao vetor",
              "nota": "ana→3, bia→0, caio→5, dani→2",
              "item": 0
            },
            {
              "t": 6.88,
              "pose": "think",
              "text": "Colisões chegam muito antes",
              "nota": "Mesmo com a tabela quase vazia",
              "item": 1
            },
            {
              "t": 12.16,
              "pose": "point",
              "text": "23 chaves em 365 → > 50%",
              "nota": "Tratar colisões é indispensável",
              "item": 2
            }
          ],
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json"
        }
      ],
      "durationSeconds": 19
    },
    {
      "id": "s08",
      "fase": "conceito",
      "title": "Encadeamento separado usa listas",
      "layout": "diagrama",
      "body": "Módulo 3 · Primeira família de tratamento de colisões",
      "visual": {
        "figura": "img/encadeamento.svg",
        "legenda": "Cada posição do vetor (m = 5) aponta para uma lista encadeada com as chaves daquele índice"
      },
      "conexao": {
        "texto": "Cada balde da tabela é uma Lista Simplesmente Encadeada de AEDS 1."
      },
      "clips": [
        {
          "speech": "No encadeamento separado, cada posição do vetor guarda o ponteiro para uma lista encadeada. Repare no índice um, onde trinta e quatro e doze convivem juntos na mesma lista. É simples de implementar e permite até guardar mais elementos do que posições do vetor, ao custo de memória extra para ponteiros e menos localidade de cache.",
          "durationSeconds": 21,
          "avatarLive": true,
          "card": {
            "titulo": "Encadeamento Separado",
            "itens": [
              "Lista por balde",
              "Aceita α > 1",
              "Custo de ponteiros"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Cada índice aponta para lista",
              "nota": "Balde 1 guarda 34 → 12 → NULL",
              "item": 0
            },
            {
              "t": 11.44,
              "pose": "wave",
              "text": "Remoção direta e degradação suave",
              "nota": "Suporta mais chaves que m",
              "item": 1
            },
            {
              "t": 16.48,
              "pose": "think",
              "text": "Trade-off de memória e cache",
              "nota": "Ponteiros espalhados na RAM",
              "item": 2
            }
          ],
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json"
        }
      ],
      "durationSeconds": 21
    },
    {
      "id": "s09",
      "fase": "conceito",
      "title": "Endereçamento aberto guarda no vetor",
      "layout": "diagrama",
      "body": "Módulo 3 · Segunda família: sondagem dentro do próprio vetor",
      "visual": {
        "figura": "img/sondagem-linear.svg",
        "legenda": "Sondagem linear (m = 7): 10, 17 e 24 têm h′ = 3 e ocupam as posições 3, 4 e 5"
      },
      "erroComum": "A sondagem linear sofre de agrupamento primário: blocos contíguos ocupados crescem e atraem novas colisões.",
      "clips": [
        {
          "speech": "Já no endereçamento aberto, todos os elementos moram dentro do próprio vetor, sem ponteiros extras. Veja o exemplo com eme igual a sete: dez ocupa a posição três. Quando dezessete e vinte e quatro também caem no três, a sondagem linear testa a casa seguinte até achar vaga em quatro e cinco. Isso ajuda o cache, mas cria blocos contínuos chamados agrupamento primário.",
          "durationSeconds": 25,
          "avatarLive": true,
          "card": {
            "titulo": "Endereçamento Aberto",
            "itens": [
              "Tudo no vetor",
              "Sondagem linear",
              "Agrupamento primário"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Zero listas externas na RAM",
              "nota": "Melhor localidade de cache",
              "item": 0
            },
            {
              "t": 6.88,
              "pose": "point",
              "text": "10→3, 17→4 e 24→5",
              "nota": "Avança uma posição por colisão",
              "item": 1
            },
            {
              "t": 19.52,
              "pose": "think",
              "text": "Risco: agrupamento primário",
              "nota": "Blocos longos atrasam novas buscas",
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
      "title": "Encadeamento vs. endereçamento aberto",
      "layout": "comparativo",
      "body": "Módulo 3 · Critérios técnicos para escolher a arquitetura",
      "visual": {
        "colunas": [
          "Critério",
          "Encadeamento",
          "Endereçamento aberto"
        ],
        "linhas": [
          [
            "Onde armazena",
            "Listas fora do vetor",
            "Dentro do próprio vetor"
          ],
          [
            "Fator de carga α",
            "Pode passar de 1",
            "Sempre α ≤ 1"
          ],
          [
            "Remoção",
            "Simples na lista",
            "Exige marcador (tombstone)"
          ],
          [
            "Memória e cache",
            "Mais RAM, pior cache",
            "Menos RAM, melhor cache"
          ],
          [
            "Sensibilidade a α alto",
            "Baixa (degrada suave)",
            "Alta (explode perto de 1)"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Essa comparação resume as escolhas de projeto. O encadeamento tolera fator de carga maior que um e remove facilmente, enquanto o endereçamento aberto aproveita muito melhor o cache do processador, mas exige marcador na remoção e sofre muito quando a tabela fica cheia.",
          "durationSeconds": 17,
          "avatarLive": true,
          "card": {
            "titulo": "Comparativo · Arquiteturas",
            "itens": [
              "Limite de α",
              "Remoção e cache",
              "Tabela cheia"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Encadeamento: α livre e fácil",
              "nota": "Listas fora do vetor principal",
              "item": 0,
              "linhas": [
                1,
                3
              ]
            },
            {
              "t": 8.08,
              "pose": "point",
              "text": "Aberto: menos RAM e melhor cache",
              "nota": "Porém exige marcador na remoção",
              "item": 1,
              "linhas": [
                3,
                4
              ]
            },
            {
              "t": 14.16,
              "pose": "think",
              "text": "Cuidado quando α chega perto de 1",
              "nota": "Desempenho cai rápido no aberto",
              "item": 2,
              "linhas": [
                5,
                5
              ]
            }
          ],
          "audio": "audio/s10-c1.mp3",
          "words": "audio/s10-c1.words.json"
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s11",
      "fase": "conceito",
      "title": "Sequências de sondagem no vetor",
      "layout": "tabela",
      "body": "Módulo 4 · Três formas de calcular h(k, i) = (h′(k) + f(i)) mod m",
      "visual": {
        "colunas": [
          "Sondagem",
          "Fórmula h(k, i)",
          "Comportamento"
        ],
        "linhas": [
          [
            "Linear",
            "(h′(k) + i) mod m",
            "Agrupamento primário"
          ],
          [
            "Quadrática",
            "(h′(k) + c₁·i + c₂·i²) mod m",
            "Reduz primário; cria secundário"
          ],
          [
            "Hash duplo",
            "(h₁(k) + i·h₂(k)) mod m",
            "Passo único; h₂(k) ≠ 0 e coprimo com m"
          ]
        ]
      },
      "clips": [
        {
          "speech": "No endereçamento aberto, a função de sondagem decide o próximo salto. A linear soma i e gera agrupamento primário. A quadrática espalha mais os saltos, mas chaves com o mesmo índice inicial ainda seguem juntas no agrupamento secundário. O hash duplo resolve isso usando uma segunda função agá dois para variar o passo, exigindo que agá dois nunca seja zero e seja coprimo com eme.",
          "durationSeconds": 25,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 4 · Sondagens",
            "itens": [
              "Linear (+i)",
              "Quadrática (+i²)",
              "Hash duplo (h₂)"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Linear: passo fixo de 1 em 1",
              "nota": "Simples, mas gera blocos contíguos",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 8.16,
              "pose": "point",
              "text": "Quadrática: saltos crescentes",
              "nota": "Ainda gera agrupamento secundário",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 15.68,
              "pose": "think",
              "text": "Hash duplo: passo por chave",
              "nota": "h₂(k) ≠ 0 e coprimo com m primo",
              "item": 2,
              "linhas": [
                3,
                3
              ]
            }
          ],
          "audio": "audio/s11-c1.mp3",
          "words": "audio/s11-c1.words.json"
        }
      ],
      "durationSeconds": 25
    },
    {
      "id": "s12",
      "fase": "conceito",
      "title": "Por que a remoção exige tombstone?",
      "layout": "processo",
      "body": "Módulo 4 · Mantendo íntegra a cadeia de sondagem na remoção",
      "visual": {
        "etapas": [
          {
            "titulo": "Localizar a chave",
            "detalhe": "Percorre a sequência h(k, i) a partir de i = 0 até encontrar a chave ou uma célula LIVRE."
          },
          {
            "titulo": "Marcar como REMOVIDO (tombstone)",
            "detalhe": "Nunca apenas esvazie a posição; grave o estado especial REMOVIDO."
          },
          {
            "titulo": "Busca atravessa o marcador",
            "detalhe": "Consultas futuras não param em REMOVIDO e continuam sondando até achar a chave ou LIVRE."
          },
          {
            "titulo": "Inserção reutiliza a vaga",
            "detalhe": "Uma nova chave pode aproveitar a primeira posição REMOVIDO sem quebrar a busca."
          }
        ]
      },
      "erroComum": "Se você apenas marcar a célula como LIVRE ao remover, chaves inseridas depois dela na mesma sondagem ficam inalcançáveis.",
      "clips": [
        {
          "speech": "Um erro clássico em endereçamento aberto é simplesmente apagar a posição na remoção. Como a busca para ao ver uma casa livre, apagar o meio da cadeia esconderia todas as chaves que vieram depois. Por isso gravamos um marcador chamado tombstone: a busca passa direto por ele, enquanto uma nova inserção pode reaproveitar a vaga.",
          "durationSeconds": 21,
          "avatarLive": true,
          "card": {
            "titulo": "Remoção com Tombstone",
            "itens": [
              "Não marcar LIVRE",
              "Busca atravessa",
              "Inserção reutiliza"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Apagar direto quebra a busca!",
              "nota": "A busca para ao ver célula LIVRE",
              "item": 0
            },
            {
              "t": 12.4,
              "pose": "point",
              "text": "Grave o estado REMOVIDO",
              "nota": "Tombstone preserva a sondagem",
              "item": 1
            },
            {
              "t": 17.44,
              "pose": "wave",
              "text": "Vaga volta a servir na inserção",
              "nota": "Sem perder chaves seguintes",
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
      "title": "Rehashing mantém inserções em O(1)",
      "layout": "processo",
      "body": "Módulo 4 · Redimensionamento dinâmico quando α ultrapassa o limite",
      "visual": {
        "etapas": [
          {
            "titulo": "Monitorar o fator de carga α = n / m",
            "detalhe": "Quando α passa do limite (por exemplo, 0,75), dispara o rehashing."
          },
          {
            "titulo": "Alocar um novo vetor maior",
            "detalhe": "Geralmente com cerca do dobro do tamanho, escolhendo um número primo próximo."
          },
          {
            "titulo": "Recalcular h(k) com o novo m",
            "detalhe": "Não basta copiar os índices antigos, porque k mod m muda quando m muda."
          },
          {
            "titulo": "Reinserir e diluir o custo",
            "detalhe": "Cada rehashing custa O(n), mas ocorre raramente: o custo amortizado segue O(1)."
          }
        ]
      },
      "clips": [
        {
          "speech": "Mesmo com boa função hash, uma tabela que cresce sem parar acaba lotando. Quando o fator de carga alfa ultrapassa um limite como zero vírgula setenta e cinco, fazemos o rehashing: alocamos um vetor com cerca do dobro do tamanho e reinserimos cada elemento recalculando o índice. Embora o redimensionamento custe ó de ene, ele acontece raramente e o custo amortizado continua ó de um.",
          "durationSeconds": 25,
          "avatarLive": true,
          "card": {
            "titulo": "Rehashing Dinâmico",
            "itens": [
              "Limite de α",
              "Dobrar e recalcular",
              "O(1) amortizado"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Gatilho: α acima do limite",
              "nota": "Exemplo típico: α > 0,75",
              "item": 0
            },
            {
              "t": 10,
              "pose": "think",
              "text": "Obrigatório recalcular h(k)",
              "nota": "Novo m muda todos os restos",
              "item": 1
            },
            {
              "t": 17.36,
              "pose": "wave",
              "text": "O(n) raro → O(1) amortizado",
              "nota": "Custo se dilui nas inserções",
              "item": 2
            }
          ],
          "audio": "audio/s13-c1.mp3",
          "words": "audio/s13-c1.words.json"
        }
      ],
      "durationSeconds": 25
    },
    {
      "id": "s14",
      "fase": "exemplo",
      "title": "Funções hash em C: divisão e strings",
      "layout": "codigo",
      "body": "Módulo 5 · Implementação em C dos métodos da divisão e polinomial",
      "visual": {
        "linguagem": "c",
        "trecho": "int hash_div(int k, int m) {\n  int r = k % m;\n  return r < 0 ? r + m : r;\n}\n\nint hash_str(const char *s, int m) {\n  unsigned long h = 0;\n  for (int i = 0; s[i] != '\\0'; i++) {\n    h = h * 31 + (unsigned char)s[i];\n  }\n  return (int)(h % (unsigned long)m);\n}"
      },
      "clips": [
        {
          "speech": "Vamos levar a teoria para a linguagem C. Na função de divisão, repare no ajuste para chaves negativas, garantindo que o resto nunca fique menor que zero. Na função para strings, acumulamos o polinômio multiplicando por trinta e um em um inteiro sem sinal para evitar estouro com sinal antes de aplicar o módulo eme.",
          "durationSeconds": 20,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 5 · Hash em C",
            "itens": [
              "Ajuste de negativos",
              "Polinômio ×31",
              "unsigned long"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Proteção contra resto negativo",
              "nota": "r < 0 ? r + m : r em C",
              "item": 0,
              "linhas": [
                1,
                4
              ]
            },
            {
              "t": 10.96,
              "pose": "point",
              "text": "Hash polinomial percorre a string",
              "nota": "Cada caractere pesa pela posição",
              "item": 1,
              "linhas": [
                6,
                10
              ]
            },
            {
              "t": 15.44,
              "pose": "think",
              "text": "unsigned evita overflow indefinido",
              "nota": "Redução final com % m",
              "item": 2,
              "linhas": [
                7,
                11
              ]
            }
          ],
          "audio": "audio/s14-c1.mp3",
          "words": "audio/s14-c1.words.json"
        }
      ],
      "durationSeconds": 20
    },
    {
      "id": "s15",
      "fase": "exemplo",
      "title": "Estrutura da tabela encadeada em C",
      "layout": "codigo",
      "body": "Módulo 5 · Definição de structs e alocação segura dos baldes",
      "visual": {
        "linguagem": "c",
        "trecho": "typedef struct No {\n  int chave;\n  int valor;\n  struct No *prox;\n} No;\n\ntypedef struct {\n  No **baldes;\n  int m;\n  int n;\n} TabelaHash;\n/* calloc(m, sizeof(No *)) inicia tudo em NULL */"
      },
      "erroComum": "Esquecer de inicializar os baldes com NULL (usando calloc) ou não verificar retorno NULL do malloc causa falha de segmentação.",
      "clips": [
        {
          "speech": "No encadeamento separado em C, cada nó guarda a chave, o valor e o ponteiro seta próximo. Já a tabela guarda um vetor de ponteiros para nós, além do tamanho eme e da contagem ene para calcular o fator de carga. Use calloc ao criar os baldes para que todas as listas comecem em nul e sempre valide se a alocação não retornou nul.",
          "durationSeconds": 21,
          "avatarLive": true,
          "card": {
            "titulo": "Structs · Encadeamento",
            "itens": [
              "struct No",
              "baldes, m e n",
              "calloc → NULL"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Nó guarda chave, valor e prox",
              "nota": "Lista encadeada por posição",
              "item": 0,
              "linhas": [
                1,
                5
              ]
            },
            {
              "t": 6.24,
              "pose": "point",
              "text": "Tabela controla m e n",
              "nota": "Permite checar α = n / m",
              "item": 1,
              "linhas": [
                7,
                11
              ]
            },
            {
              "t": 13.68,
              "pose": "think",
              "text": "Sempre inicializar baldes em NULL",
              "nota": "Evita ponteiros com lixo na RAM",
              "item": 2,
              "linhas": [
                12,
                12
              ]
            }
          ],
          "audio": "audio/s15-c1.mp3",
          "words": "audio/s15-c1.words.json"
        }
      ],
      "durationSeconds": 21
    },
    {
      "id": "s16",
      "fase": "exemplo",
      "title": "Busca com sondagem e tombstone em C",
      "layout": "codigo",
      "body": "Módulo 5 · Como tratar LIVRE, OCUPADO e REMOVIDO com segurança",
      "visual": {
        "linguagem": "c",
        "trecho": "enum Estado { LIVRE, OCUPADO, REMOVIDO };\n\nint buscar_linear(Slot *v, int m, int k) {\n  int base = hash_div(k, m);\n  for (int i = 0; i < m; i++) {\n    int idx = (base + i) % m;\n    if (v[idx].est == LIVRE) return -1;\n    if (v[idx].est == OCUPADO &&\n        v[idx].chave == k) return idx;\n  }\n  return -1;\n}"
      },
      "erroComum": "Trocar o laço limitado por i < m por um while(1) pode travar em loop infinito se a tabela ficar cheia de tombstones.",
      "clips": [
        {
          "speech": "Olhe como o tombstone aparece no código em C. O laço testa no máximo eme posições, evitando travamento se o vetor estiver lotado de removidos. Quando a célula está livre, podemos parar e retornar menos um. Se estiver removida, o laço simplesmente segue adiante até encontrar a chave ocupada ou concluir a volta.",
          "durationSeconds": 22,
          "avatarLive": true,
          "card": {
            "titulo": "Busca Linear Segura",
            "itens": [
              "3 estados na célula",
              "Parar só em LIVRE",
              "Limite i < m"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Estados e limite i < m",
              "nota": "Evita loop em vetor sem vagas",
              "item": 2,
              "linhas": [
                1,
                6
              ]
            },
            {
              "t": 10.24,
              "pose": "point",
              "text": "LIVRE encerra a busca (-1)",
              "nota": "Garante que a chave não existe",
              "item": 1,
              "linhas": [
                7,
                7
              ]
            },
            {
              "t": 14.8,
              "pose": "think",
              "text": "REMOVIDO continua sondando",
              "nota": "Só retorna se OCUPADO e chave == k",
              "item": 0,
              "linhas": [
                8,
                11
              ]
            }
          ],
          "audio": "audio/s16-c1.mp3",
          "words": "audio/s16-c1.words.json"
        }
      ],
      "durationSeconds": 22
    },
    {
      "id": "s17",
      "fase": "exemplo",
      "title": "Trace: sondagem linear e remoção",
      "layout": "exemplo-resolvido",
      "body": "Módulo 6 · Rastreamento passo a passo com m = 7 e h′(k) = k mod 7",
      "visual": {
        "problema": "Com m = 7 e sondagem linear, insira 10, 17 e 24, remova 17 e depois busque 24.",
        "passos": [
          {
            "titulo": "Inserir 10, 17 e 24 (todos com h′ = 3)",
            "detalhe": "10 ocupa [3]; 17 encontra [3] ocupada e vai para [4]; 24 pula [3] e [4] e vai para [5].",
            "resultado": "Vetor: [3]=10, [4]=17, [5]=24"
          },
          {
            "titulo": "Remover 17 na posição [4]",
            "detalhe": "Busca começa em [3], acha 17 em [4] e grava o marcador REMOVIDO (tombstone).",
            "resultado": "Vetor: [3]=10, [4]=REMOVIDO, [5]=24"
          },
          {
            "titulo": "Buscar 24 após a remoção",
            "detalhe": "Calcula h′(24) = 3 ([3]=10), atravessa [4]=REMOVIDO sem parar e acha 24 em [5].",
            "resultado": "Encontrado na posição 5"
          }
        ],
        "resultado": "Sem o marcador REMOVIDO na posição 4, a busca pararia antes de chegar ao 24."
      },
      "clips": [
        {
          "speech": "Vamos acompanhar um rastreamento completo com eme igual a sete. Inserimos dez, dezessete e vinte e quatro, todos com resto três, preenchendo as casas três, quatro e cinco. Ao remover dezessete, marcamos a posição quatro como removida. Quando buscamos vinte e quatro, passamos pelo três, atravessamos o marcador no quatro e encontramos vinte e quatro no índice cinco.",
          "durationSeconds": 25,
          "avatarLive": true,
          "card": {
            "titulo": "Módulo 6 · Rastreamento",
            "itens": [
              "Inserir 10, 17, 24",
              "Tombstone em [4]",
              "Achar 24 em [5]"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Três chaves caem em h′ = 3",
              "nota": "Ocupam [3], [4] e [5]",
              "item": 0
            },
            {
              "t": 12.08,
              "pose": "think",
              "text": "Remover 17 grava REMOVIDO",
              "nota": "Posição [4] não vira LIVRE",
              "item": 1
            },
            {
              "t": 17.12,
              "pose": "wave",
              "text": "Busca atravessa [4] e acha 24",
              "nota": "Integridade da tabela garantida",
              "item": 2
            }
          ],
          "audio": "audio/s17-c1.mp3",
          "words": "audio/s17-c1.words.json"
        }
      ],
      "durationSeconds": 25
    },
    {
      "id": "s18",
      "fase": "exemplo",
      "title": "Fator de carga e explosão de sondagens",
      "layout": "diagrama",
      "body": "Módulo 6 · Desempenho médio: Θ(1 + α) vs. 1 / (1 − α)",
      "visual": {
        "figura": "img/curva-sondagens.svg",
        "legenda": "Sondagens esperadas crescem suavemente no encadeamento (1 + α) e disparam perto de α = 1 no endereçamento aberto"
      },
      "clips": [
        {
          "speech": "Observe a curva de desempenho em função do fator de carga alfa igual a ene sobre eme. No encadeamento, a linha tracejada cresce devagar, como teta de um mais alfa. No endereçamento aberto, a busca sem sucesso segue um sobre um menos alfa: em meio são duas sondagens, em zero vírgula nove já são dez, e em zero vírgula noventa e nove explode para cem. Por isso mantemos alfa entre meio e zero vírgula sete.",
          "durationSeconds": 28,
          "avatarLive": true,
          "card": {
            "titulo": "Eficiência · Curva de α",
            "itens": [
              "α = n / m",
              "Aberto: 1 / (1 − α)",
              "Faixa segura 0,5–0,7"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Encadeamento cresce de forma linear",
              "nota": "Tempo médio Θ(1 + α)",
              "item": 0
            },
            {
              "t": 11.36,
              "pose": "think",
              "text": "Aberto dispara quando α → 1",
              "nota": "α=0,5→2 | α=0,9→10 | α=0,99→100",
              "item": 1
            },
            {
              "t": 23.52,
              "pose": "point",
              "text": "Mantenha α entre 0,5 e 0,7",
              "nota": "Evita o pior caso O(n)",
              "item": 2
            }
          ],
          "audio": "audio/s18-c1.mp3",
          "words": "audio/s18-c1.words.json"
        }
      ],
      "durationSeconds": 28
    },
    {
      "id": "s19",
      "fase": "pratica",
      "title": "Simule o impacto do fator de carga",
      "layout": "simulador",
      "body": "Módulo 6 · Arraste α e compare as sondagens esperadas",
      "visual": {
        "parametros": [
          {
            "id": "alpha",
            "rotulo": "Fator de carga α (n / m)",
            "min": 0.1,
            "max": 0.95,
            "passo": 0.05,
            "valor": 0.5
          }
        ],
        "saidas": [
          {
            "rotulo": "Encadeamento (1 + α)",
            "formula": "1 + alpha",
            "unidade": "passos"
          },
          {
            "rotulo": "Aberto · busca com sucesso",
            "formula": "(1 / alpha) * ln(1 / (1 - alpha))",
            "unidade": "sondagens"
          },
          {
            "rotulo": "Aberto · busca sem sucesso",
            "formula": "1 / (1 - alpha)",
            "unidade": "sondagens"
          }
        ],
        "pergunta": "O que acontece com a busca sem sucesso quando você leva α de 0,50 para 0,95?"
      },
      "clips": [
        {
          "speech": "Agora experimente no simulador ao lado. Arraste o fator de carga alfa de zero vírgula cinquenta até zero vírgula noventa e cinco e compare as três barras. Note como o encadeamento quase não se mexe, enquanto o endereçamento aberto salta para vinte sondagens por busca sem sucesso.",
          "durationSeconds": 18,
          "avatarLive": true,
          "card": {
            "titulo": "Simulador Interativo",
            "itens": [
              "Ajuste o α",
              "Compare as barras",
              "Veja o salto em 0,95"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Mova o controle de α no slide",
              "nota": "De 0,10 até 0,95 em tempo real",
              "item": 0
            },
            {
              "t": 8.16,
              "pose": "point",
              "text": "Compare encadeamento e aberto",
              "nota": "Mesma ocupação, custos opostos",
              "item": 1
            },
            {
              "t": 13.44,
              "pose": "think",
              "text": "Em α = 0,95 o custo dispara",
              "nota": "Por isso o rehashing é vital",
              "item": 2
            }
          ],
          "audio": "audio/s19-c1.mp3",
          "words": "audio/s19-c1.words.json"
        }
      ],
      "durationSeconds": 18
    },
    {
      "id": "s20",
      "fase": "exemplo",
      "title": "Onde tabelas hash brilham e seus limites",
      "layout": "aplicacao",
      "body": "Módulo 6 · Aplicações reais e quando trocar por árvores",
      "visual": {
        "itens": [
          {
            "nome": "Dicionários e conjuntos",
            "detalhe": "dict do Python (aberto), HashMap do Java (encadeamento com α = 0,75) e unordered_map do C++."
          },
          {
            "nome": "Cache e contagem",
            "detalhe": "Redis, Memcached, memoização, frequência de palavras e detecção de duplicatas em O(1)."
          },
          {
            "nome": "Compiladores e bancos",
            "detalhe": "Tabela de símbolos, índices hash por igualdade e hash join em SGBDs."
          },
          {
            "nome": "Sistemas distribuídos",
            "detalhe": "Distribuição de carga por hash(chave) mod N e hashing consistente quando N muda."
          }
        ]
      },
      "conexao": {
        "texto": "Precisa de chaves ordenadas, mínimo/máximo ou buscas por intervalo? Use Árvores Balanceadas, Árvore B+ ou Trie em vez de hash."
      },
      "clips": [
        {
          "speech": "Tabelas hash estão por toda parte: nos dicionários do Python e do Java, em caches como Redis, na tabela de símbolos de compiladores, em índices de bancos de dados e na distribuição de servidores. Só lembre do limite delas: como a dispersão embaralha as chaves, para buscas ordenadas ou por intervalo prefira árvores balanceadas ou árvores B mais.",
          "durationSeconds": 23,
          "avatarLive": true,
          "card": {
            "titulo": "Aplicações e Limites",
            "itens": [
              "dict, HashMap, Redis",
              "Compiladores e SGBD",
              "Ordem → Árvores"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Presentes nas linguagens e caches",
              "nota": "Python dict, Java HashMap, Redis",
              "item": 0
            },
            {
              "t": 5.84,
              "pose": "point",
              "text": "Compiladores, bancos e servidores",
              "nota": "Hash join e hashing consistente",
              "item": 1
            },
            {
              "t": 12.24,
              "pose": "think",
              "text": "Sem ordem nem busca por faixa",
              "nota": "Para isso use árvores balanceadas",
              "item": 2
            }
          ],
          "audio": "audio/s20-c1.mp3",
          "words": "audio/s20-c1.words.json"
        }
      ],
      "durationSeconds": 23
    },
    {
      "id": "s21",
      "fase": "pratica",
      "title": "Ordene a busca no endereçamento aberto",
      "layout": "ordenar",
      "body": "Módulo 6 · Demonstração interativa dos passos de busca",
      "visual": {
        "pergunta": "Coloque em ordem os passos para buscar uma chave k com sondagem linear:",
        "itens": [
          "Calcular o índice inicial h′(k) = k mod m",
          "Se a célula atual estiver LIVRE, encerrar (chave ausente)",
          "Se estiver OCUPADA com a chave k, retornar a posição",
          "Se estiver ocupada por outra chave ou REMOVIDA, testar o próximo índice"
        ]
      },
      "clips": [
        {
          "speech": "Agora é sua vez de testar o algoritmo! Clique nos passos na tela para montar a ordem correta de uma busca com sondagem linear e marcador de remoção. Vou pausar enquanto você ordena.",
          "durationSeconds": 13,
          "pausa": true,
          "avatarLive": true,
          "card": {
            "titulo": "Atividade · Ordenar Busca",
            "itens": [
              "Índice inicial",
              "Checar LIVRE",
              "Seguir sondagem"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Monte a sequência da busca",
              "nota": "Clique nos quatro chips em ordem",
              "item": 0
            },
            {
              "t": 10.32,
              "pose": "think",
              "text": "Pausa para você responder",
              "nota": "Atenção ao estado REMOVIDO",
              "item": 2
            }
          ],
          "audio": "audio/s21-c1.mp3",
          "words": "audio/s21-c1.words.json"
        },
        {
          "speech": "Excelente! Primeiro calculamos o índice base com a função hash. Depois checamos se a casa está livre para parar cedo, conferimos se é a chave procurada e, se houver outra chave ou um tombstone, avançamos para o próximo passo da sondagem.",
          "durationSeconds": 17,
          "avatarLive": true,
          "card": {
            "titulo": "Correção Comentada",
            "itens": [
              "1. Calcular h′(k)",
              "2. LIVRE → parar",
              "3. REMOVIDO → avançar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Ordem correta confirmada!",
              "nota": "Começa sempre em h′(k)",
              "item": 0
            },
            {
              "t": 5.52,
              "pose": "point",
              "text": "LIVRE prova ausência da chave",
              "nota": "Checagem antes de avançar",
              "item": 1
            },
            {
              "t": 10.96,
              "pose": "point",
              "text": "Tombstone mantém o laço vivo",
              "nota": "Avança até achar ou dar a volta",
              "item": 2
            }
          ],
          "audio": "audio/s21-c2.mp3",
          "words": "audio/s21-c2.words.json"
        }
      ],
      "motivoClipeExtra": "Atividade interativa: Clipe 1 pausa para o estudante ordenar os passos e Clipe 2 comenta a solução.",
      "durationSeconds": 30
    },
    {
      "id": "s22",
      "fase": "sintese",
      "title": "Revisão em cartões: Tabelas Hash",
      "layout": "recap",
      "body": "Fechamento · Toque nos cartões para revisar os quatro pilares",
      "visual": {
        "cartoes": [
          {
            "frente": "Por que escolher m primo na divisão?",
            "verso": "Reduz padrões nos restos, evitando que múltiplos de um fator de m caiam todos no mesmo índice."
          },
          {
            "frente": "Por que usar tombstone no aberto?",
            "verso": "Para a busca não parar cedo em uma célula esvaziada e continuar alcançando chaves sondadas depois dela."
          },
          {
            "frente": "Como manter O(1) quando a tabela enche?",
            "verso": "Controlando α = n/m e aplicando rehashing (dobrar m e reinserir recalculando h(k)), com custo O(1) amortizado."
          },
          {
            "frente": "Quando NÃO usar tabela hash?",
            "verso": "Quando precisa de acesso ordenado, mínimo/máximo ou buscas por intervalo — nesses casos use árvores."
          }
        ]
      },
      "clips": [
        {
          "speech": "Para fechar, teste sua memória nos quatro cartões de revisão ao lado: escolha de eme primo, marcador de remoção, rehashing para manter ó de um e os casos em que árvores são melhores. Depois, explore os laboratórios interativos e resolva os exercícios da trilha. Bons estudos em AEDS dois!",
          "durationSeconds": 20,
          "avatarLive": true,
          "card": {
            "titulo": "Fechamento · Tabelas Hash",
            "itens": [
              "4 pilares revisados",
              "Laboratórios da trilha",
              "Exercícios finais"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Toque nos cartões para revisar",
              "nota": "Função, colisão, α e limites",
              "item": 0
            },
            {
              "t": 11.76,
              "pose": "point",
              "text": "Pratique nos laboratórios abaixo",
              "nota": "Simulador e distribuição de chaves",
              "item": 1
            },
            {
              "t": 17.12,
              "pose": "wave",
              "text": "Bons estudos em AEDS 2!",
              "nota": "Resolva a lista de 10 questões",
              "item": 2
            }
          ],
          "audio": "audio/s22-c1.mp3",
          "words": "audio/s22-c1.words.json"
        }
      ],
      "durationSeconds": 20
    }
  ]
}
```
