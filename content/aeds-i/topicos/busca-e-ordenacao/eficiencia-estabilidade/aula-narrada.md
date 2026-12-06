```aula-narrada
{
  "tema": "Eficiência e Estabilidade na Ordenação",
  "config": {
    "personagem": "Rafa IA",
    "arquitetura": "avatarLive",
    "maxClipSeconds": 18,
    "charsPorSegundo": 14.5,
    "maxSlides": 14,
    "maxClipes": 26,
    "glossarioPronuncia": {
      "AEDS I": "Aédes um",
      "AEDS": "Aédes",
      "linguagem C": "linguagem Cê",
      "em C": "em Cê",
      "Mergesort": "Mérge sórte",
      "merge": "mérge",
      "Heapsort": "Rípi sórte",
      "heap": "rípi",
      "Quicksort": "Quíqui sórte",
      "Shellsort": "Xél sórte",
      "Insertion": "Insérxon",
      "Bubble": "Bâbou",
      "Selection": "Selécxon",
      "qsort": "quê sórte",
      "in-place": "in plêice",
      "struct": "istráct",
      "aux": "áux",
      "O(1)": "ordem de um",
      "O(n)": "ordem de êne",
      "O(log n)": "ordem de lóg de êne",
      "O(n log n)": "ordem de êne lóg de êne"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "Velocidade não é tudo na hora de ordenar",
      "layout": "gancho",
      "body": "O que mais importa quando ordenamos registros reais?",
      "visual": {
        "cenario": "Você tem uma lista de alunos já em ordem alfabética (Ana, Bruno, Carlos, Diana) e decide ordenar por nota decrescente. Ana e Carlos tiraram exatamente 8.5.",
        "palpite": {
          "pergunta": "Se, depois da ordenação por nota, Carlos aparecer antes de Ana, qual propriedade foi perdida?",
          "opcoes": [
            {
              "texto": "Estabilidade (preservação da ordem relativa em empates).",
              "correta": true,
              "feedback": "Exato! A lista continua ordenada por nota, mas o empate entre Ana e Carlos perdeu a ordem alfabética original."
            },
            {
              "texto": "Execução in-place (uso de memória extra constante).",
              "correta": false,
              "feedback": "In-place diz respeito à quantidade de memória auxiliar usada, não à ordem entre chaves iguais."
            },
            {
              "texto": "Corretude da ordenação por nota.",
              "correta": false,
              "feedback": "As notas continuam em ordem decrescente (9.0, 8.5, 8.5, 7.0), então o critério principal foi respeitado."
            }
          ],
          "dica": "Pense na propriedade que cuida do que acontece quando duas chaves têm exatamente o mesmo valor."
        }
      },
      "clips": [
        {
          "speech": "No módulo anterior, vimos que ordenar dados acelera muito as buscas. Mas na prática, raramente ordenamos só números soltos: ordenamos registros completos, como alunos com nome, matrícula e nota.",
          "durationSeconds": 14,
          "avatarLive": true,
          "card": {
            "titulo": "Ordenação no mundo real",
            "itens": [
              "Dados reais são structs",
              "Vários campos e empates",
              "Velocidade não é o único critério"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Do número solto ao registro real",
              "nota": "Structs têm múltiplos campos",
              "item": 0
            },
            {
              "t": 5.04,
              "pose": "think",
              "text": "Como escolher o melhor algoritmo?",
              "nota": "Precisamos de uma régua técnica",
              "item": 2
            }
          ],
          "audio": "audio/s01-c1.mp3",
          "words": "audio/s01-c1.words.json"
        },
        {
          "speech": "Imagine a turma já em ordem alfabética e você ordena por nota decrescente. Ana e Carlos empataram com oito e meio, mas Carlos acabou passando na frente de Ana. Antes de seguir, dê seu palpite na tela sobre qual propriedade se perdeu!",
          "durationSeconds": 16,
          "avatarLive": true,
          "card": {
            "titulo": "Dê seu palpite",
            "itens": [
              "Entrada: Ana antes de Carlos",
              "Empate: ambos com nota 8.5",
              "Responda na tela e avance"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Ana e Carlos empatam em 8.5",
              "nota": "Carlos pulou para antes de Ana",
              "item": 0
            },
            {
              "t": 11.04,
              "pose": "think",
              "text": "Qual critério foi violado?",
              "nota": "Escolha na tela antes de continuar",
              "item": 2
            }
          ],
          "audio": "audio/s01-c2.mp3",
          "words": "audio/s01-c2.words.json",
          "pausa": true,
          "focus": {
            "mostrar": "pergunta e opções"
          }
        },
        {
          "speech": "Isso mesmo: foi perdida a estabilidade! As notas continuam em ordem decrescente, mas o empate entre Ana e Carlos perdeu a ordem alfabética original.",
          "durationSeconds": 11,
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "Resposta do palpite",
            "itens": [
              "Propriedade: Estabilidade",
              "Notas continuam ordenadas",
              "Empate Ana/Carlos inverteu"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Perdeu-se a estabilidade!",
              "nota": "Critério que protege chaves empatadas",
              "item": 0
            },
            {
              "t": 3.52,
              "pose": "point",
              "text": "Ordem alfabética original quebrada",
              "nota": "Vamos formalizar esse conceito agora",
              "item": 2
            }
          ],
          "audio": "audio/s01-c3.mp3",
          "words": "audio/s01-c3.words.json"
        }
      ],
      "durationSeconds": 41,
      "motivoClipeExtra": "Atividade interativa: clipe anterior pausa esperando a resposta e o clipe final comenta a opção correta."
    },
    {
      "id": "s02",
      "fase": "previo",
      "title": "A régua técnica da trilha de ordenação",
      "layout": "abertura",
      "body": "Eficiência e Estabilidade · Objetivos deste módulo",
      "visual": {
        "topicos": [
          "Diferenciar comparações de chaves C(n) e movimentações de registros M(n)",
          "Identificar quando um algoritmo é in-place ou exige vetor auxiliar",
          "Entender estabilidade e por que trocas distantes podem quebrá-la",
          "Garantir estabilidade em C usando desempate por posição original"
        ]
      },
      "clips": [
        {
          "speech": "Antes de estudar os algoritmos de ordenação um a um, vamos montar nossa régua de análise. Você vai diferenciar comparações de movimentações, entender o que é um algoritmo in-place, ver como a estabilidade funciona na prática e aprender a garanti-la na linguagem C.",
          "durationSeconds": 17,
          "avatarLive": true,
          "card": {
            "titulo": "Roteiro da aula",
            "itens": [
              "Comparações vs. Movimentações",
              "Memória in-place e estabilidade",
              "Desempate seguro em C"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "A régua para comparar algoritmos",
              "nota": "Métricas além do tempo assintótico",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 9.2,
              "pose": "point",
              "text": "Memória extra e estabilidade",
              "nota": "O que cada algoritmo preserva ou custa",
              "item": 1,
              "linhas": [
                2,
                3
              ]
            },
            {
              "t": 14,
              "pose": "point",
              "text": "Estabilidade forçada em C",
              "nota": "Desempate usando ordem_original",
              "item": 2,
              "linhas": [
                4,
                4
              ]
            }
          ],
          "audio": "audio/s02-c1.mp3",
          "words": "audio/s02-c1.words.json"
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s03",
      "fase": "conceito",
      "title": "Comparações C(n) vs. Movimentações M(n)",
      "layout": "processo",
      "body": "Nem toda operação custa a mesma coisa na memória",
      "visual": {
        "etapas": [
          {
            "titulo": "Número de comparações — C(n)",
            "detalhe": "Quantas vezes comparamos duas chaves (ex.: V[i] > V[j]). Pesa muito em textos longos ou chaves compostas."
          },
          {
            "titulo": "Número de movimentações — M(n)",
            "detalhe": "Quantas vezes elementos são copiados, deslocados ou trocados. Pesa muito quando cada posição guarda uma struct grande."
          },
          {
            "titulo": "Equilíbrio na escolha",
            "detalhe": "Dois algoritmos com o mesmo tempo assintótico podem ter custos práticos bem diferentes conforme o tamanho do registro."
          }
        ]
      },
      "clips": [
        {
          "speech": "Para medir eficiência de verdade, olhamos duas contagens separadas. A primeira é C de n, o número de comparações entre chaves. Quando comparamos nomes compridos ou vários campos juntos, cada comparação pesa diretamente no tempo total.",
          "durationSeconds": 17,
          "avatarLive": true,
          "focus": {
            "passo": 0
          },
          "card": {
            "titulo": "Comparações C(n)",
            "itens": [
              "Testes do tipo V[i] > V[j]",
              "Caro em strings ou chaves compostas",
              "Primeira grandeza de análise"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Duas contagens complementares",
              "nota": "Comparações e movimentações",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 9.44,
              "pose": "think",
              "text": "Chaves longas encarecem C(n)",
              "nota": "Strings e múltiplos critérios",
              "item": 1,
              "linhas": [
                1,
                1
              ]
            }
          ],
          "audio": "audio/s03-c1.mp3",
          "words": "audio/s03-c1.words.json"
        },
        {
          "speech": "A segunda contagem é M de n, o número de movimentações: cópias, trocas e deslocamentos no vetor. Pense em uma struct de duzentos bytes para cada cliente! Copiar registros grandes o tempo todo pode sair bem mais caro do que apenas comparar suas chaves.",
          "durationSeconds": 18,
          "avatarLive": true,
          "focus": {
            "passo": 2
          },
          "card": {
            "titulo": "Movimentações M(n)",
            "itens": [
              "Cópias, trocas e deslocamentos",
              "Caro em structs volumosas",
              "Define o custo real em memória"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "M(n): mover dados no vetor",
              "nota": "Trocas e deslocamentos repetidos",
              "item": 0,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 7.28,
              "pose": "think",
              "text": "Structs grandes custam caro",
              "nota": "Compare C(n) e M(n) juntos",
              "item": 2,
              "linhas": [
                3,
                3
              ]
            }
          ],
          "audio": "audio/s03-c2.mp3",
          "words": "audio/s03-c2.words.json"
        }
      ],
      "durationSeconds": 35
    },
    {
      "id": "s04",
      "fase": "conceito",
      "title": "Uso de memória auxiliar: o que é in-place?",
      "layout": "definicao",
      "body": "Reorganizar no próprio local vs. alocar um segundo vetor",
      "visual": {
        "termo": "Algoritmo In-Place",
        "definicao": "Reorganiza os elementos usando apenas espaço extra constante O(1) — ou O(log n) na pilha de recursão — sem alocar um vetor auxiliar proporcional a n.",
        "exemplo": "Bubble, Selection, Insertion, Shellsort e Heapsort ordenam em O(1) de espaço extra; Quicksort usa O(log n) na pilha.",
        "contraexemplo": "O Mergesort clássico aloca um vetor auxiliar de tamanho O(n) para intercalar metades — ponto crítico em sistemas com pouca memória."
      },
      "clips": [
        {
          "speech": "O terceiro pilar de eficiência é a memória extra. Dizemos que um algoritmo é in-place — ou no próprio local — quando ele rearranja o vetor sem precisar duplicá-lo na memória, usando apenas poucas variáveis auxiliares ou a pilha da recursão.",
          "durationSeconds": 15,
          "avatarLive": true,
          "focus": {
            "passo": 0
          },
          "card": {
            "titulo": "Memória In-Place",
            "itens": [
              "Opera direto no vetor original",
              "Espaço extra O(1) ou O(log n)",
              "Não cria cópia de tamanho n"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "In-place = no próprio local",
              "nota": "Sem alocar segundo vetor de tamanho n",
              "item": 0
            },
            {
              "t": 10.8,
              "pose": "point",
              "text": "Poucas variáveis extras",
              "nota": "O(1) ou O(log n) na pilha recursiva",
              "item": 1
            }
          ],
          "audio": "audio/s04-c1.mp3",
          "words": "audio/s04-c1.words.json"
        },
        {
          "speech": "Por exemplo, o Heapsort e o Shellsort são in-place em ordem de um. Já o Mergesort clássico precisa de um vetor auxiliar de tamanho ordem de n para intercalar as metades. Se você estiver programando um dispositivo com pouca RAM, esse detalhe decide o projeto!",
          "durationSeconds": 18,
          "avatarLive": true,
          "focus": {
            "passo": 2
          },
          "card": {
            "titulo": "Na prática",
            "itens": [
              "In-place: Shellsort, Heapsort (O(1))",
              "Quicksort: O(log n) na pilha",
              "Mergesort: vetor auxiliar O(n)"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Heapsort e Shellsort: O(1) extra",
              "nota": "Ideais com memória limitada",
              "item": 0
            },
            {
              "t": 4.56,
              "pose": "think",
              "text": "Mergesort cobra O(n) de memória",
              "nota": "Trade-off entre espaço e estabilidade",
              "item": 2
            }
          ],
          "audio": "audio/s04-c2.mp3",
          "words": "audio/s04-c2.words.json"
        }
      ],
      "durationSeconds": 33
    },
    {
      "id": "s05",
      "fase": "conceito",
      "title": "Estabilidade: protegendo chaves empatadas",
      "layout": "definicao",
      "body": "Ordem relativa original entre registros com a mesma chave",
      "visual": {
        "termo": "Estabilidade na Ordenação",
        "definicao": "Se dois elementos A e B têm a mesma chave e A aparece antes de B na entrada, um algoritmo estável garante que A continue antes de B na saída.",
        "exemplo": "Ordenar inscrições por curso mantendo quem se inscreveu primeiro, ou ordenar por nota preservando a ordem alfabética dentro da mesma nota.",
        "contraexemplo": "Quando ordenamos inteiros simples sem dados associados, ou chaves únicas como CPF sem empates, a estabilidade não muda o resultado visível."
      },
      "clips": [
        {
          "speech": "Agora, o conceito que abre muitas portas em ordenações compostas: a estabilidade. Um algoritmo é estável quando preserva a ordem relativa de elementos com chaves iguais. Se Ana vinha antes de Carlos e ambos têm a mesma chave, Ana continua antes de Carlos. Isso só é irrelevante quando ordenamos inteiros puros ou chaves únicas como CPF.",
          "durationSeconds": 24,
          "avatarLive": true,
          "card": {
            "titulo": "Regra da estabilidade",
            "itens": [
              "Chave(A) == Chave(B): mantém ordem",
              "Essencial em ordenações em etapas",
              "Indiferente em chaves únicas/inteiros"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Empates preservam a ordem original",
              "nota": "Se A vinha antes de B, continua antes",
              "item": 0
            },
            {
              "t": 11.92,
              "pose": "point",
              "text": "Vital em múltiplos critérios",
              "nota": "Ex.: ordenar por nome, depois por nota",
              "item": 1
            },
            {
              "t": 17.92,
              "pose": "think",
              "text": "Sem efeito em chaves únicas",
              "nota": "Como CPF ou inteiros isolados",
              "item": 2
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
      "fase": "exemplo",
      "title": "Estável vs. Instável e o papel das trocas distantes",
      "layout": "diagrama",
      "body": "Veja na prática o que acontece com Ana e Carlos (nota 8.5)",
      "visual": {
        "figura": "img/estabilidade-ordenacao.svg",
        "legenda": "Na saída estável, Ana permanece antes de Carlos; na saída instável, Carlos ultrapassa Ana mesmo empatado."
      },
      "clips": [
        {
          "speech": "Olhe o diagrama na tela. Na entrada, temos Ana com oito e meio, Bruno com nove, Carlos com oito e meio e Diana com sete — já em ordem alfabética. Ao ordenar por nota decrescente de forma estável, Bruno vai para o topo, e Ana continua antes de Carlos. Na saída instável, Carlos pula na frente de Ana.",
          "durationSeconds": 22,
          "avatarLive": true,
          "card": {
            "titulo": "Lendo o diagrama",
            "itens": [
              "Entrada: Ana (0), Carlos (2)",
              "Estável: Ana fica antes de Carlos",
              "Instável: ordem do empate inverte"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Entrada ordenada por nome",
              "nota": "Ana e Carlos empatam em 8.5",
              "item": 0
            },
            {
              "t": 10.8,
              "pose": "point",
              "text": "Saída estável preserva o empate",
              "nota": "Bruno, Ana, Carlos, Diana",
              "item": 1
            },
            {
              "t": 18.08,
              "pose": "think",
              "text": "Saída instável inverte Ana e Carlos",
              "nota": "Perdeu a ordenação anterior por nome",
              "item": 2
            }
          ],
          "audio": "audio/s06-c1.mp3",
          "words": "audio/s06-c1.words.json"
        },
        {
          "speech": "Mas por que alguns algoritmos quebram a estabilidade? O segredo está no alcance das trocas! Métodos que só trocam vizinhos ou intercalam respeitando a esquerda mantêm empates intactos. Já algoritmos que fazem trocas de longa distância podem saltar por cima de um elemento igual e inverter quem estava na frente.",
          "durationSeconds": 20,
          "avatarLive": true,
          "card": {
            "titulo": "Por que quebra?",
            "itens": [
              "Trocas adjacentes: preservam empates",
              "Trocas de longa distância: saltam itens",
              "Salto sobre chave igual inverte ordem"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "O segredo está na distância da troca",
              "nota": "Vizinhos vs. saltos longos",
              "item": 0
            },
            {
              "t": 12.64,
              "pose": "point",
              "text": "Saltos longos podem inverter empates",
              "nota": "Acontece no Selection, Shell, Quick e Heap",
              "item": 2
            }
          ],
          "audio": "audio/s06-c2.mp3",
          "words": "audio/s06-c2.words.json"
        }
      ],
      "durationSeconds": 42
    },
    {
      "id": "s07",
      "fase": "aplicacao",
      "title": "Garantindo estabilidade em C com ordem original",
      "layout": "codigo",
      "body": "Como tornar estável até um algoritmo instável como o qsort",
      "visual": {
        "trecho": "typedef struct {\n    char nome[40];\n    float nota;\n    int ordem_original;\n} RegistroAluno;\n\nint comparar_por_nota_estavel(const void *p1, const void *p2) {\n    const RegistroAluno *a = (const RegistroAluno *)p1;\n    const RegistroAluno *b = (const RegistroAluno *)p2;\n    if (a->nota > b->nota) return -1;\n    if (a->nota < b->nota) return 1;\n    if (a->ordem_original < b->ordem_original) return -1;\n    if (a->ordem_original > b->ordem_original) return 1;\n    return 0;\n}",
        "explicacao": "Mesmo que qsort (<stdlib.h>) não garanta estabilidade por padrão, o desempate por ordem_original preserva Ana antes de Carlos."
      },
      "clips": [
        {
          "speech": "E se você quiser usar um algoritmo super rápido que não é estável por natureza, como o qsort da biblioteca padrão em linguagem C? Existe uma técnica muito elegante: guardamos na própria struct um campo inteiro chamado ordem original, marcando a posição de cada registro antes da ordenação.",
          "durationSeconds": 18,
          "avatarLive": true,
          "card": {
            "titulo": "Técnica na linguagem C",
            "itens": [
              "qsort não garante estabilidade",
              "Adicione campo ordem_original",
              "Guarde o índice antes de ordenar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "E se o algoritmo for instável?",
              "nota": "Como o qsort da stdlib.h",
              "item": 0,
              "linhas": [
                1,
                5
              ]
            },
            {
              "t": 8.24,
              "pose": "point",
              "text": "Campo int ordem_original na struct",
              "nota": "Registra a posição de entrada",
              "item": 1,
              "linhas": [
                4,
                4
              ]
            }
          ],
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json"
        },
        {
          "speech": "Na função de comparação, primeiro comparamos a nota para deixar a maior nota na frente. Se houver empate, passamos para as linhas doze e treze e desempatamos pelo menor índice original! Assim não existe mais empate real — e Ana fica garantidamente antes de Carlos.",
          "durationSeconds": 18,
          "avatarLive": true,
          "card": {
            "titulo": "Critério composto",
            "itens": [
              "1º critério: maior nota",
              "2º critério: menor ordem_original",
              "Elimina empates e garante estabilidade"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Prioridade 1: maior nota primeiro",
              "nota": "Retorna -1 se a->nota > b->nota",
              "item": 0,
              "linhas": [
                10,
                11
              ]
            },
            {
              "t": 5.68,
              "pose": "wave",
              "text": "Desempate pelo índice original",
              "nota": "Força estabilidade em qualquer método",
              "item": 2,
              "linhas": [
                12,
                14
              ]
            }
          ],
          "audio": "audio/s07-c2.mp3",
          "words": "audio/s07-c2.words.json"
        }
      ],
      "durationSeconds": 36
    },
    {
      "id": "s08",
      "fase": "verificacao",
      "title": "Cuidado com esta pegadinha clássica!",
      "layout": "mito-realidade",
      "body": "Não confunda estabilidade com complexidade constante",
      "visual": {
        "afirmacao": "Dizer que um algoritmo de ordenação é ESTÁVEL significa que ele tem sempre o mesmo tempo de execução no melhor e no pior caso.",
        "mito": true,
        "dica": "Releia a definição: estabilidade fala do tempo de execução ou da ordem entre chaves iguais?",
        "explicacao": "Mito! Estabilidade refere-se exclusivamente a preservar a ordem relativa de elementos com chaves iguais. O Insertion Sort, por exemplo, é estável, mas varia de O(n) no melhor caso para O(n²) no pior."
      },
      "clips": [
        {
          "speech": "Cuidado com um erro muito comum em provas! Muita gente lê a palavra estável e acha que significa ter sempre o mesmo tempo de execução. Leia a frase na tela, pause e marque se isso é mito ou realidade!",
          "durationSeconds": 14,
          "avatarLive": true,
          "card": {
            "titulo": "Pegadinha de prova",
            "itens": [
              "Estabilidade ≠ tempo constante",
              "Estabilidade = ordem nos empates",
              "Marque na tela e avance"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Pegadinha clássica sobre estabilidade",
              "nota": "Não confunda com desempenho constante",
              "item": 0
            },
            {
              "t": 9.2,
              "pose": "point",
              "text": "Mito ou realidade?",
              "nota": "Responda antes de seguir",
              "item": 2
            }
          ],
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json",
          "pausa": true,
          "focus": {
            "mostrar": "pergunta e opções"
          }
        },
        {
          "speech": "É mito! Estabilidade nunca tem a ver com manter tempo constante entre melhor e pior caso: ela garante apenas que registros com chaves iguais preservam sua ordem relativa original.",
          "durationSeconds": 12,
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "É mito!",
            "itens": [
              "Estabilidade ≠ tempo fixo",
              "Protege empates de chaves",
              "Insertion é estável mas varia O(n)..O(n²)"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Mito! Não é sobre tempo constante",
              "nota": "Pegadinha muito comum em provas",
              "item": 0
            },
            {
              "t": 6.32,
              "pose": "point",
              "text": "Estabilidade cuida dos empates",
              "nota": "Ordem relativa de chaves iguais",
              "item": 1
            }
          ],
          "audio": "audio/s08-c2.mp3",
          "words": "audio/s08-c2.words.json"
        }
      ],
      "durationSeconds": 26,
      "motivoClipeExtra": "Atividade interativa: clipe anterior pausa esperando a resposta e o clipe final comenta a opção correta."
    },
    {
      "id": "s09",
      "fase": "analise",
      "title": "Mapa dos algoritmos de ordenação da disciplina",
      "layout": "comparativo",
      "body": "Como cada família se comporta na nossa régua técnica",
      "visual": {
        "colunas": [
          "Algoritmo",
          "Pior Caso",
          "Caso Médio",
          "Espaço",
          "Estável?"
        ],
        "linhas": [
          [
            "Elementares (Bubble / Sel. / Ins.)",
            "O(n²)",
            "O(n²)",
            "O(1)",
            "Varia*"
          ],
          [
            "Shellsort",
            "Dep. do gap",
            "Dep. do gap",
            "O(1)",
            "Não"
          ],
          [
            "Quicksort",
            "O(n²)",
            "O(n log n)",
            "O(log n)",
            "Não"
          ],
          [
            "Mergesort",
            "O(n log n)",
            "O(n log n)",
            "O(n)",
            "Sim"
          ],
          [
            "Heapsort",
            "O(n log n)",
            "O(n log n)",
            "O(1)",
            "Não"
          ]
        ]
      },
      "conexao": {
        "texto": "*Nos métodos elementares: Insertion Sort e Bubble Sort (trocando só quando estritamente maior) são estáveis; Selection Sort padrão é instável."
      },
      "clips": [
        {
          "speech": "Esta tabela é o mapa completo do restante da trilha. Na base, os métodos elementares são quadráticos e in-place — sendo Insertion e Bubble estáveis, enquanto Selection é instável. Logo acima vem o Shellsort, que acelera o Insertion com saltos, continua in-place, mas perde a estabilidade.",
          "durationSeconds": 20,
          "avatarLive": true,
          "card": {
            "titulo": "Elementares e Shellsort",
            "itens": [
              "Elementares: O(n²), espaço O(1)",
              "Insertion/Bubble: estáveis",
              "Shellsort: saltos → instável"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Base quadrática e in-place",
              "nota": "Bons para vetores pequenos ou quase ordenados",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 12.24,
              "pose": "point",
              "text": "Shellsort: saltos ganham velocidade",
              "nota": "Mantém O(1), mas quebra estabilidade",
              "item": 2,
              "linhas": [
                2,
                2
              ]
            }
          ],
          "audio": "audio/s09-c1.mp3",
          "words": "audio/s09-c1.words.json"
        },
        {
          "speech": "E repare no trio avançado de ordem de n log n: o Quicksort brilha na prática mas pode cair para n ao quadrado com pivô ruim; o Mergesort garante n log n e estabilidade, porém cobra memória ordem de n; e o Heapsort garante n log n in-place, mas é instável. Cada problema pede uma escolha consciente!",
          "durationSeconds": 22,
          "avatarLive": true,
          "card": {
            "titulo": "Trio O(n log n)",
            "itens": [
              "Quicksort: rápido, pior caso O(n²)",
              "Mergesort: estável, memória O(n)",
              "Heapsort: O(n log n) e O(1), instável"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Quicksort: velocidade prática",
              "nota": "Atenção à escolha do pivô",
              "item": 0,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 8.08,
              "pose": "point",
              "text": "Mergesort: garantido e estável",
              "nota": "Custa vetor auxiliar O(n)",
              "item": 1,
              "linhas": [
                4,
                4
              ]
            },
            {
              "t": 14.32,
              "pose": "think",
              "text": "Heapsort: garantido e in-place",
              "nota": "Não existe algoritmo perfeito para tudo",
              "item": 2,
              "linhas": [
                5,
                5
              ]
            }
          ],
          "audio": "audio/s09-c2.mp3",
          "words": "audio/s09-c2.words.json"
        }
      ],
      "durationSeconds": 42
    },
    {
      "id": "s10",
      "fase": "verificacao",
      "title": "Desafio: pedidos por data e prioridade",
      "layout": "quiz",
      "body": "Aplique o conceito de estabilidade em um cenário real",
      "visual": {
        "pergunta": "Um sistema ordena pedidos primeiro pela data de chegada e, depois, pelo status de prioridade. Por que usar um algoritmo ESTÁVEL na segunda ordenação é importante?",
        "opcoes": [
          {
            "texto": "Porque, sem estabilidade, pedidos com a mesma prioridade podem perder a ordem de chegada (antiguidade).",
            "correta": true,
            "feedback": "Perfeito! A estabilidade preserva a data de chegada como desempate natural dentro de cada faixa de prioridade."
          },
          {
            "texto": "Porque a estabilidade reduz qualquer algoritmo de O(n²) para O(log n).",
            "correta": false,
            "feedback": "Estabilidade não melhora a complexidade assintótica — ela preserva a ordem relativa dos empates."
          },
          {
            "texto": "Porque a estabilidade impede que existam dois pedidos com o mesmo status de prioridade.",
            "correta": false,
            "feedback": "Empates continuam existindo; o algoritmo estável apenas garante que eles não sejam embaralhados."
          }
        ],
        "dica": "Pense no que acontece com dois pedidos urgentes que chegaram em datas diferentes.",
        "explicacao": "Em ordenações em múltiplas etapas, a estabilidade garante que o critério anterior (data de chegada) continue válido para desempatar itens com o mesmo valor no novo critério (prioridade)."
      },
      "clips": [
        {
          "speech": "Vamos testar em um sistema real! Você ordena uma fila de pedidos primeiro por data de chegada e depois por prioridade. Por que a estabilidade faz diferença nessa segunda ordenação? Pause, responda na tela e confira o feedback!",
          "durationSeconds": 17,
          "avatarLive": true,
          "card": {
            "titulo": "Teste prático",
            "itens": [
              "1ª etapa: data de chegada",
              "2ª etapa: prioridade",
              "Qual o papel da estabilidade?"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Ordenação em duas etapas",
              "nota": "Data de chegada → Prioridade",
              "item": 0
            },
            {
              "t": 8.48,
              "pose": "point",
              "text": "Responda antes de continuar",
              "nota": "Leia as três alternativas na tela",
              "item": 2
            }
          ],
          "audio": "audio/s10-c1.mp3",
          "words": "audio/s10-c1.words.json",
          "pausa": true,
          "focus": {
            "mostrar": "pergunta e opções"
          }
        },
        {
          "speech": "Exato! Sem estabilidade na segunda ordenação, pedidos com a mesma prioridade podem perder a ordem de chegada. A estabilidade mantém a antiguidade como desempate natural!",
          "durationSeconds": 13,
          "avatarLive": true,
          "focus": {
            "mostrar": "opção correta"
          },
          "card": {
            "titulo": "Resposta correta",
            "itens": [
              "Preserva a data de chegada",
              "Desempate natural na prioridade",
              "Essencial em ordenações compostas"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "Preserva a ordem de chegada!",
              "nota": "Mantém quem chegou primeiro na frente",
              "item": 0
            },
            {
              "t": 8.08,
              "pose": "point",
              "text": "Desempate natural em etapas",
              "nota": "Poder da ordenação estável",
              "item": 2
            }
          ],
          "audio": "audio/s10-c2.mp3",
          "words": "audio/s10-c2.words.json"
        }
      ],
      "durationSeconds": 30,
      "motivoClipeExtra": "Atividade interativa: clipe anterior pausa esperando a resposta e o clipe final comenta a opção correta."
    },
    {
      "id": "s11",
      "fase": "sintese",
      "title": "Cartões de revisão e próximo passo",
      "layout": "recap",
      "body": "Toque nos cartões para revisar a régua técnica de ordenação",
      "visual": {
        "cartoes": [
          {
            "frente": "Qual a diferença entre C(n) e M(n)?",
            "verso": "C(n) conta comparações entre chaves; M(n) conta movimentações/cópias de registros (crucial quando há structs grandes)."
          },
          {
            "frente": "O que caracteriza um algoritmo in-place?",
            "verso": "Ordenar no próprio vetor usando apenas memória extra O(1) — ou O(log n) na pilha — sem vetor auxiliar O(n)."
          },
          {
            "frente": "Quando um algoritmo é estável?",
            "verso": "Quando mantém a ordem relativa original entre elementos com chaves iguais; trocas distantes tendem a quebrar isso."
          },
          {
            "frente": "Como forçar estabilidade em C?",
            "verso": "Guarde o índice original (ordem_original) na struct e use-o como critério secundário de desempate no comparador."
          }
        ]
      },
      "conexao": {
        "texto": "Com a régua pronta, seguimos na trilha de ordenação para analisar cada algoritmo concreto em detalhes!"
      },
      "clips": [
        {
          "speech": "Toque nos quatro cartões da tela para fixar nossa régua técnica: comparações versus movimentações, memória in-place, estabilidade nos empates e o desempate por índice original em linguagem C. Agora que sabemos exatamente como avaliar qualquer algoritmo, estamos prontos para explorar os métodos de ordenação da trilha. Até a próxima aula!",
          "durationSeconds": 23,
          "avatarLive": true,
          "card": {
            "titulo": "Resumo do módulo",
            "itens": [
              "C(n) e M(n) + memória in-place",
              "Estabilidade preserva empates",
              "Régua pronta para os algoritmos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Revise nos flashcards interativos",
              "nota": "Toque cada cartão para virar",
              "item": 0
            },
            {
              "t": 12.56,
              "pose": "wave",
              "text": "Régua pronta para os algoritmos!",
              "nota": "Até a próxima aula!",
              "item": 2
            }
          ],
          "audio": "audio/s11-c1.mp3",
          "words": "audio/s11-c1.words.json"
        }
      ],
      "durationSeconds": 23
    }
  ]
}
```
