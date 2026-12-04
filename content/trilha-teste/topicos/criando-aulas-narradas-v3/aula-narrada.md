```aula-narrada
{
  "tema": "Como produzir uma aula narrada V3",
  "config": {
    "personagem": "Professor V3",
    "arquitetura": "avatarLive",
    "maxSlides": 18,
    "maxClipes": 18,
    "charsPorSegundo": 14.5,
    "glossarioPronuncia": {
      "V3": "vê três",
      "SVG": "ésse-vê-gê",
      "JSON": "jêissón",
      "FFmpeg": "éfe-éfe-éme-pêgue"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "Do texto à aula pronta",
      "layout": "gancho",
      "body": "Uma sequência de produção, revisão e publicação",
      "visual": {
        "cenario": "Você já tem um tópico escrito e quer transformá-lo em uma aula com slides, narração e avatar ao vivo. Como fazer isso sem perder a fonte nem gerar áudio antes da hora?",
        "objetivos": [
          "Preparar o ambiente e a voz",
          "Escrever e revisar o roteiro V3",
          "Gerar áudio e conferir no player"
        ]
      },
      "clips": [
        {
          "speech": "Imagine que o conteúdo do tópico já está pronto. Agora precisamos transformá-lo em uma aula que ensine, e não apenas leia o texto. Vamos percorrer o fluxo V3, da preparação até a conferência no player.",
          "durationSeconds": 13,
          "avatarLive": true,
          "audio": "audio/s01-c1.mp3",
          "words": "audio/s01-c1.words.json",
          "card": {
            "titulo": "Roteiro da produção",
            "itens": [
              "Preparar",
              "Revisar",
              "Publicar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "wave",
              "text": "O tópico já está escrito",
              "nota": "Começamos pela fonte existente",
              "item": 0
            },
            {
              "t": 4.7,
              "pose": "think",
              "text": "Não basta ler os slides",
              "nota": "A narração precisa ensinar",
              "item": 1
            },
            {
              "t": 9.3,
              "pose": "point",
              "text": "Do roteiro à conferência",
              "nota": "Fluxo completo da aula V3",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 13
    },
    {
      "id": "s02",
      "fase": "previo",
      "title": "O que você vai produzir",
      "layout": "previo",
      "body": "Objetivos de aprendizagem",
      "visual": {
        "topicos": [
          "Distinguir slide, narração e avatar",
          "Reconhecer os requisitos de produção",
          "Preparar roteiro, áudio e timestamps",
          "Vincular e testar a aula no site"
        ]
      },
      "clips": [
        {
          "speech": "Ao final, você saberá separar as funções do slide e da fala, preparar as ferramentas, estruturar o roteiro e revisar antes do áudio. Também vai saber conferir os arquivos e ligar a apresentação ao tópico no catálogo.",
          "durationSeconds": 14,
          "avatarLive": true,
          "audio": "audio/s02-c1.mp3",
          "words": "audio/s02-c1.words.json",
          "card": {
            "titulo": "Resultados esperados",
            "itens": [
              "Formato V3",
              "Fluxo seguro",
              "Aula vinculada"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Entender as partes da aula",
              "nota": "Slide, fala e avatar",
              "item": 0
            },
            {
              "t": 5,
              "pose": "think",
              "text": "Revisar antes de gerar",
              "nota": "Roteiro primeiro, áudio depois",
              "item": 1
            },
            {
              "t": 10,
              "pose": "point",
              "text": "Testar e vincular no site",
              "nota": "Conferência fecha o fluxo",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 14
    },
    {
      "id": "s03",
      "fase": "conceito",
      "title": "Três partes trabalham juntas",
      "layout": "definicao",
      "body": "O padrão de produção V3",
      "visual": {
        "termo": "Aula narrada V3",
        "definicao": "Apresentação em slides no player, com narração em áudio e avatar 2D em SVG animado ao vivo.",
        "exemplo": "Cada fala tem um clipe de áudio e timestamps de palavras para sincronizar os destaques.",
        "contraexemplo": "Não é uma sequência de clipes MP4 nem uma leitura literal do texto na tela."
      },
      "clips": [
        {
          "speech": "Pense na aula como três componentes coordenados. O slide oferece uma referência visual; a narração desenvolve o raciocínio; e o avatar em ésse-vê-gê acompanha a fala. Os timestamps ajudam a sincronizar as mudanças visuais com as palavras.",
          "durationSeconds": 16,
          "avatarLive": true,
          "audio": "audio/s03-c1.mp3",
          "words": "audio/s03-c1.words.json",
          "card": {
            "titulo": "Componentes V3",
            "itens": [
              "Slides",
              "Narração",
              "Avatar ao vivo"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "O slide orienta o olhar",
              "nota": "Síntese visual para consulta",
              "item": 0
            },
            {
              "t": 5,
              "pose": "think",
              "text": "A fala explica o raciocínio",
              "nota": "Complementa, não lê a tela",
              "item": 1
            },
            {
              "t": 10,
              "pose": "wave",
              "text": "O avatar acompanha o áudio",
              "nota": "SVG e tempos por palavra",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s04",
      "fase": "conceito",
      "title": "Slide e fala têm papéis distintos",
      "layout": "comparativo",
      "body": "A tela resume; a narração conecta",
      "visual": {
        "colunas": [
          "Elemento",
          "Função"
        ],
        "linhas": [
          [
            "Slide",
            "Síntese, exemplos e diagramas"
          ],
          [
            "Narração",
            "Explicação, contexto e transições"
          ],
          [
            "Card e beats",
            "Apoio visual sincronizado"
          ],
          [
            "Fonte",
            "Material escrito preservado"
          ]
        ]
      },
      "clips": [
        {
          "speech": "Se o slide já mostra uma definição, a fala não precisa repeti-la palavra por palavra. Ela pode explicar por que a definição importa, dar contexto e ligar uma ideia à próxima. Assim, os dois canais se complementam.",
          "durationSeconds": 12,
          "avatarLive": true,
          "audio": "audio/s04-c1.mp3",
          "words": "audio/s04-c1.words.json",
          "card": {
            "titulo": "Divisão do conteúdo",
            "itens": [
              "Síntese",
              "Explicação",
              "Sincronia"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "O slide é referência",
              "nota": "Poucas palavras, boa leitura",
              "item": 0
            },
            {
              "t": 4.7,
              "pose": "think",
              "text": "A fala constrói sentido",
              "nota": "Explica o porquê",
              "item": 1
            },
            {
              "t": 9.3,
              "pose": "point",
              "text": "Os beats guiam a atenção",
              "nota": "Mudanças acompanham a fala",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 12
    },
    {
      "id": "s05",
      "fase": "previo",
      "title": "Prepare as ferramentas necessárias",
      "layout": "processo",
      "body": "Instalação é feita uma vez por computador",
      "visual": {
        "etapas": [
          {
            "titulo": "Confira as versões",
            "detalhe": "Node.js 22+ e Python 3.12+"
          },
          {
            "titulo": "Instale mídia",
            "detalhe": "FFmpeg e FFprobe"
          },
          {
            "titulo": "Instale o gerador",
            "detalhe": "HyperFrames CLI e dependências Python"
          },
          {
            "titulo": "Prepare a transcrição",
            "detalhe": "Instale o modelo Parakeet"
          }
        ]
      },
      "clips": [
        {
          "speech": "Antes de produzir, confira os requisitos: Node.js vinte e dois ou mais recente, Python três ponto doze ou mais recente, FFmpeg e FFprobe. Depois instale as dependências de áudio e o modelo Parakeet, usado para reconhecer palavras e estimar seus tempos.",
          "durationSeconds": 19,
          "avatarLive": true,
          "audio": "audio/s05-c1.mp3",
          "words": "audio/s05-c1.words.json",
          "card": {
            "titulo": "Ambiente de trabalho",
            "itens": [
              "Versões",
              "Mídia",
              "Parakeet"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Confira Node e Python",
              "nota": "Node 22+ · Python 3.12+",
              "item": 0
            },
            {
              "t": 5.7,
              "pose": "point",
              "text": "Instale FFmpeg e FFprobe",
              "nota": "Ferramentas de áudio",
              "item": 1
            },
            {
              "t": 11.3,
              "pose": "think",
              "text": "Prepare o reconhecimento",
              "nota": "Parakeet estima timestamps",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 19
    },
    {
      "id": "s06",
      "fase": "previo",
      "title": "Instale as dependências",
      "layout": "codigo",
      "body": "No macOS ou Linux, na raiz do repositório",
      "visual": {
        "linguagem": "bash",
        "trecho": "npm install -g hyperframes\npython3 -m pip install --upgrade edge-tts kokoro-onnx soundfile\nhyperframes models install parakeet\nhyperframes doctor",
        "explicacao": "No Windows, use o setup.ps1 indicado no guia do projeto."
      },
      "clips": [
        {
          "speech": "No macOS ou Linux, estes comandos instalam o HyperFrames, as bibliotecas de áudio, o modelo Parakeet e executam um diagnóstico. No Windows, use o script de setup do projeto. Se já preparou este computador, pode pular a instalação.",
          "durationSeconds": 15,
          "avatarLive": true,
          "audio": "audio/s06-c1.mp3",
          "words": "audio/s06-c1.words.json",
          "card": {
            "titulo": "Instalação",
            "itens": [
              "CLI",
              "Dependências",
              "Diagnóstico"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Instale o HyperFrames CLI",
              "nota": "Interface das ferramentas",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 5.3,
              "pose": "point",
              "text": "Adicione os pacotes de áudio",
              "nota": "Dependências Python",
              "item": 1,
              "linhas": [
                2,
                2
              ]
            },
            {
              "t": 10.7,
              "pose": "think",
              "text": "Baixe o modelo e confira",
              "nota": "Parakeet · hyperframes doctor",
              "item": 2,
              "linhas": [
                3,
                4
              ]
            }
          ]
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s07",
      "fase": "previo",
      "title": "Use a voz padrão do projeto",
      "layout": "processo",
      "body": "Edge TTS · pt-BR-AntonioNeural",
      "visual": {
        "etapas": [
          {
            "titulo": "Provedor",
            "detalhe": "Edge TTS"
          },
          {
            "titulo": "Voz",
            "detalhe": "pt-BR-AntonioNeural"
          },
          {
            "titulo": "Configuração",
            "detalhe": "Sem chave ou arquivo .env"
          }
        ]
      },
      "erroComum": "Use a mesma voz em todos os clipes e confira o áudio gerado.",
      "clips": [
        {
          "speech": "A voz padrão do projeto usa Edge TTS com a voz Antônio Neural em português do Brasil. Não é necessário criar chave nem configurar um arquivo ponto env. Use a mesma voz em todos os clipes e confira a pronúncia e o ritmo.",
          "durationSeconds": 16,
          "avatarLive": true,
          "audio": "audio/s07-c1.mp3",
          "words": "audio/s07-c1.words.json",
          "card": {
            "titulo": "Voz final",
            "itens": [
              "Edge TTS",
              "Voz Antônio Neural",
              "Sem chave de API"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Use Edge TTS",
              "nota": "Padrão oficial de áudio",
              "item": 0
            },
            {
              "t": 5.7,
              "pose": "think",
              "text": "Escolha a voz Antonio Neural",
              "nota": "Português brasileiro",
              "item": 1
            },
            {
              "t": 11.3,
              "pose": "point",
              "text": "Não precisa de chave",
              "nota": "Sem configuração de .env",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s08",
      "fase": "exemplo",
      "title": "Peça um roteiro baseado na fonte",
      "layout": "processo",
      "body": "A IA deve ler os materiais antes de escrever",
      "visual": {
        "etapas": [
          {
            "titulo": "Indique a fonte",
            "detalhe": "Markdown integral do tópico"
          },
          {
            "titulo": "Indique as referências",
            "detalhe": "Guia e exemplo V3 do projeto"
          },
          {
            "titulo": "Defina o destino",
            "detalhe": "Pasta própria do tópico"
          },
          {
            "titulo": "Peça revisão",
            "detalhe": "Sem gerar áudio nesta etapa"
          }
        ]
      },
      "conexao": {
        "texto": "Preserve o Markdown original; a aula narrada é um complemento."
      },
      "clips": [
        {
          "speech": "Dê à IA o caminho do Markdown-fonte, do guia e de um exemplo V3. Informe onde salvar a aula e peça que preserve o material escrito e o catálogo. Primeiro, ela deve produzir e revisar o roteiro; o áudio vem depois da aprovação.",
          "durationSeconds": 16,
          "avatarLive": true,
          "audio": "audio/s08-c1.mp3",
          "words": "audio/s08-c1.words.json",
          "card": {
            "titulo": "Pedido bem definido",
            "itens": [
              "Fonte",
              "Destino",
              "Revisão"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Comece pelo tópico escrito",
              "nota": "Fonte teórica integral",
              "item": 0
            },
            {
              "t": 5.3,
              "pose": "point",
              "text": "Especifique a pasta de saída",
              "nota": "Aula separada do Markdown",
              "item": 1
            },
            {
              "t": 10.7,
              "pose": "think",
              "text": "Revise antes do áudio",
              "nota": "Aprovação precede a geração",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s09",
      "fase": "conceito",
      "title": "Estruture o arquivo em JSON",
      "layout": "codigo",
      "body": "Um único bloco aula-narrada",
      "visual": {
        "linguagem": "json",
        "trecho": "\"config\": { \"arquitetura\": \"avatarLive\" },\n\"clips\": [{\n  \"speech\": \"A fala explica o slide.\",\n  \"avatarLive\": true,\n  \"card\": { \"titulo\": \"Ideia\", \"itens\": [\"A\", \"B\"] },\n  \"beats\": [{ \"t\": 0, \"pose\": \"wave\", \"text\": \"Começo\" }]\n}]",
        "explicacao": "Cada clipe narrado precisa de fala, avatarLive, card e beats."
      },
      "clips": [
        {
          "speech": "O arquivo contém um único bloco aula-narrada com JSON válido. A configuração escolhe avatarLive. Em cada clipe, inclua a fala, avatarLive verdadeiro, um card e beats com tempos crescentes, texto de apoio e pose.",
          "durationSeconds": 15,
          "avatarLive": true,
          "audio": "audio/s09-c1.mp3",
          "words": "audio/s09-c1.words.json",
          "card": {
            "titulo": "Estrutura mínima",
            "itens": [
              "Configuração",
              "Clipe",
              "Beats"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Um único bloco JSON",
              "nota": "Sem texto fora do bloco",
              "item": 0,
              "linhas": [
                1,
                1
              ]
            },
            {
              "t": 5,
              "pose": "point",
              "text": "Marque o avatar ao vivo",
              "nota": "avatarLive verdadeiro",
              "item": 1,
              "linhas": [
                4,
                4
              ]
            },
            {
              "t": 10,
              "pose": "think",
              "text": "Sincronize card e beats",
              "nota": "Tempos em ordem crescente",
              "item": 2,
              "linhas": [
                5,
                6
              ]
            }
          ]
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s10",
      "fase": "pratica",
      "title": "Revise antes de gastar a cota",
      "layout": "checkpoint",
      "body": "Faça a revisão editorial e estrutural",
      "visual": {
        "itens": [
          "O conteúdo corresponde ao tópico-fonte?",
          "A sequência ensina em uma ordem clara?",
          "As falas complementam slides legíveis?",
          "O bloco e o JSON seguem o formato V3?"
        ]
      },
      "clips": [
        {
          "speech": "Antes de gerar qualquer áudio, confira quatro pontos: fidelidade ao tópico, sequência didática, clareza dos slides e naturalidade das falas. Por fim, valide o bloco JSON e os campos de cada clipe. Corrija o roteiro antes de avançar.",
          "durationSeconds": 15,
          "avatarLive": true,
          "audio": "audio/s10-c1.mp3",
          "words": "audio/s10-c1.words.json",
          "card": {
            "titulo": "Revisão do roteiro",
            "itens": [
              "Fidelidade",
              "Clareza",
              "Formato"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Compare com a fonte",
              "nota": "Conceitos e exemplos fiéis",
              "item": 0
            },
            {
              "t": 5,
              "pose": "point",
              "text": "Leia slides e falas em conjunto",
              "nota": "Cada parte tem sua função",
              "item": 1
            },
            {
              "t": 10,
              "pose": "point",
              "text": "Valide o formato V3",
              "nota": "JSON e clipes completos",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s11",
      "fase": "pratica",
      "title": "Simule sem gerar áudio",
      "layout": "codigo",
      "body": "A simulação não gera arquivos de áudio",
      "visual": {
        "linguagem": "bash",
        "trecho": "node \"Instruções Geração de Videos/scripts/gerar-avatar-live.mjs\" \\\n  --input \"content/<trilha>/topicos/<slug>/aula-narrada.md\" \\\n  --provider edge --dry-run",
        "explicacao": "Confira a lista de clipes e os lotes planejados."
      },
      "clips": [
        {
          "speech": "Com o roteiro revisado, faça primeiro uma simulação usando o gerador e a opção dry run. Ela lista os clipes planejados, mas não cria arquivos de áudio. Resolva qualquer erro antes de continuar.",
          "durationSeconds": 16,
          "avatarLive": true,
          "audio": "audio/s11-c1.mp3",
          "words": "audio/s11-c1.words.json",
          "card": {
            "titulo": "Prévia do gerador",
            "itens": [
              "Comando",
              "Lotes",
              "Sem custo de áudio"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Use a opção dry run",
              "nota": "Simulação do plano",
              "item": 0,
              "linhas": [
                1,
                3
              ]
            },
            {
              "t": 5.3,
              "pose": "think",
              "text": "Confira os clipes e lotes",
              "nota": "Corrija erros primeiro",
              "item": 1,
              "linhas": [
                3,
                3
              ]
            },
            {
              "t": 10.7,
              "pose": "wave",
              "text": "Nenhum áudio é gerado",
              "nota": "Sem consumo de cota",
              "item": 2,
              "linhas": [
                1,
                3
              ]
            }
          ]
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s12",
      "fase": "pratica",
      "title": "Gere os áudios aprovados",
      "layout": "codigo",
      "body": "Gere um áudio por clipe com Edge TTS",
      "visual": {
        "linguagem": "bash",
        "trecho": "node \"Instruções Geração de Videos/scripts/gerar-avatar-live.mjs\" \\\n  --input \"content/<trilha>/topicos/<slug>/aula-narrada.md\" \\\n  --provider edge --update-md",
        "explicacao": "O gerador cria MP3s e words.json e atualiza os dados no roteiro."
      },
      "erroComum": "Só execute após aprovar o roteiro e conferir a simulação.",
      "clips": [
        {
          "speech": "Depois da aprovação e da simulação correta, execute o gerador com Edge. Ele cria um arquivo de áudio e os timestamps das palavras para cada clipe. A opção update markdown atualiza os caminhos e as durações no roteiro.",
          "durationSeconds": 16,
          "avatarLive": true,
          "audio": "audio/s12-c1.mp3",
          "words": "audio/s12-c1.words.json",
          "card": {
            "titulo": "Geração final",
            "itens": [
              "Edge TTS",
              "MP3 e palavras",
              "Atualizar roteiro"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "think",
              "text": "Aprove o roteiro primeiro",
              "nota": "A geração usa cota",
              "item": 0,
              "linhas": [
                1,
                2
              ]
            },
            {
              "t": 5.3,
              "pose": "point",
              "text": "Gere em lotes",
              "nota": "MP3 e words.json",
              "item": 1,
              "linhas": [
                3,
                4
              ]
            },
            {
              "t": 10.7,
              "pose": "point",
              "text": "Atualize os metadados",
              "nota": "Caminhos e durações reais",
              "item": 2,
              "linhas": [
                4,
                4
              ]
            }
          ]
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s13",
      "fase": "exemplo",
      "title": "Ajuste a sincronia ouvindo",
      "layout": "processo",
      "body": "Os tempos reconhecidos são uma estimativa",
      "visual": {
        "etapas": [
          {
            "titulo": "Ouça os clipes",
            "detalhe": "Confira a fala e os cortes"
          },
          {
            "titulo": "Leia os timestamps",
            "detalhe": "Consulte o arquivo words.json"
          },
          {
            "titulo": "Ajuste os beats",
            "detalhe": "Altere t para acompanhar a fala"
          },
          {
            "titulo": "Ouça novamente",
            "detalhe": "Confirme a mudança visual"
          }
        ]
      },
      "clips": [
        {
          "speech": "Os tempos do Parakeet são estimativas, não uma garantia de sincronia perfeita. Ouça os MP3s e observe especialmente as transições entre clipes. Se um card ou destaque mudar fora de hora, ajuste o tempo t do beat correspondente e confira de novo.",
          "durationSeconds": 17,
          "avatarLive": true,
          "audio": "audio/s13-c1.mp3",
          "words": "audio/s13-c1.words.json",
          "card": {
            "titulo": "Ajuste fino",
            "itens": [
              "Ouvir",
              "Ajustar",
              "Confirmar"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Comece ouvindo o áudio",
              "nota": "Não confie só na estimativa",
              "item": 0
            },
            {
              "t": 5.7,
              "pose": "think",
              "text": "Ajuste o tempo do beat",
              "nota": "Acompanhe a palavra falada",
              "item": 1
            },
            {
              "t": 11.3,
              "pose": "point",
              "text": "Confira mais uma vez",
              "nota": "Card e destaque no momento certo",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s14",
      "fase": "pratica",
      "title": "Confira a aula no próprio player",
      "layout": "processo",
      "body": "Sirva o site por HTTP, não por file://",
      "visual": {
        "etapas": [
          {
            "titulo": "Inicie o servidor local",
            "detalhe": "python3 -m http.server 8000"
          },
          {
            "titulo": "Abra a trilha e o tópico",
            "detalhe": "Use as páginas do site"
          },
          {
            "titulo": "Teste a apresentação",
            "detalhe": "Temas, áudio, avatar e destaques"
          }
        ]
      },
      "clips": [
        {
          "speech": "Para a conferência final, inicie um servidor local e abra a página pelo endereço HTTP. Teste os temas claro e escuro, a navegação, o áudio, os movimentos do avatar, os cards e os destaques. O acesso por file não carrega os recursos corretamente.",
          "durationSeconds": 17,
          "avatarLive": true,
          "audio": "audio/s14-c1.mp3",
          "words": "audio/s14-c1.words.json",
          "card": {
            "titulo": "Teste no navegador",
            "itens": [
              "HTTP",
              "Reprodução",
              "Temas"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Sirva o site localmente",
              "nota": "Use HTTP na raiz",
              "item": 0
            },
            {
              "t": 5.7,
              "pose": "point",
              "text": "Teste áudio e avatar",
              "nota": "Play, poses e destaques",
              "item": 1
            },
            {
              "t": 11.3,
              "pose": "think",
              "text": "Confira os dois temas",
              "nota": "Claro e escuro",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s15",
      "fase": "pratica",
      "title": "Vincule a apresentação ao tópico",
      "layout": "comparativo",
      "body": "Preserve o material de estudo no catálogo",
      "visual": {
        "colunas": [
          "Campo",
          "Destino"
        ],
        "linhas": [
          [
            "file",
            "Markdown de estudo"
          ],
          [
            "narratedLesson",
            "slug/aula-narrada.md"
          ],
          [
            "audio/",
            "MP3s e timestamps"
          ],
          [
            "img/",
            "Diagramas usados, se houver"
          ]
        ]
      },
      "clips": [
        {
          "speech": "No catálogo, mantenha file apontando para o Markdown de estudo e acrescente narrated lesson com o caminho da apresentação. A aula fica numa pasta do tópico, com os áudios e eventuais diagramas. Não substitua nem mova a fonte.",
          "durationSeconds": 16,
          "avatarLive": true,
          "audio": "audio/s15-c1.mp3",
          "words": "audio/s15-c1.words.json",
          "card": {
            "titulo": "Vínculo no catálogo",
            "itens": [
              "Fonte preservada",
              "Aula ligada",
              "Arquivos conferidos"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Mantenha file",
              "nota": "Material de estudo original",
              "item": 0
            },
            {
              "t": 5.3,
              "pose": "point",
              "text": "Acrescente narratedLesson",
              "nota": "Caminho da apresentação",
              "item": 1
            },
            {
              "t": 10.7,
              "pose": "think",
              "text": "Confira os arquivos finais",
              "nota": "Sem chave ou temporários",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 16
    },
    {
      "id": "s16",
      "fase": "recap",
      "title": "Roteiro aprovado, aula conferida",
      "layout": "recap",
      "body": "Checklist de encerramento",
      "visual": {
        "pontos": [
          "Fonte preservada e roteiro revisado",
          "JSON V3 válido e simulação aprovada",
          "Áudio ouvido e sincronização conferida",
          "Catálogo vinculado e player testado"
        ]
      },
      "clips": [
        {
          "speech": "Recapitulando: parta do tópico escrito, prepare as ferramentas e configure a voz com segurança. Escreva e revise o JSON V3, simule, gere os áudios aprovados e confira a sincronia. Termine testando o player e o vínculo no catálogo.",
          "durationSeconds": 16,
          "avatarLive": true,
          "audio": "audio/s16-c1.mp3",
          "words": "audio/s16-c1.words.json",
          "card": {
            "titulo": "Fluxo completo",
            "itens": [
              "Roteiro",
              "Áudio",
              "Player"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Revise antes de gerar",
              "nota": "Fonte e JSON V3",
              "item": 0
            },
            {
              "t": 5.3,
              "pose": "think",
              "text": "Ouça e ajuste",
              "nota": "Sincronia dos beats",
              "item": 1
            },
            {
              "t": 10.7,
              "pose": "wave",
              "text": "Confira e publique",
              "nota": "Player e catálogo",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 16
    }
  ]
}
```
