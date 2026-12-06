```aula-narrada
{
  "tema": "Complemento: armazenamento e alocação",
  "config": {
    "personagem": "Rafael Alexandre",
    "arquitetura": "avatarLive",
    "maxSlides": 30,
    "charsPorSegundo": 14.5,
    "duracaoAlvoClipe": 24,
    "glossarioPronuncia": {
      "AEDS 2": "AÉDIS dois",
      "RRN": "érre érre ene",
      "bytes": "baites",
      "buffer": "bâfer",
      "fseek": "éfe síque",
      "fread": "éfe ríd",
      "fwrite": "éfe ráite",
      "sizeof": "sáize óf",
      "UTF-8": "ú éfe tê oito",
      "O(1)": "ó de um",
      "CSV": "cê ésse vê"
    },
    "audioSubdir": "complemento-capitulo-17"
  },
  "slides": [
    {
      "id": "s01",
      "fase": "pratica",
      "title": "Ordene a leitura de um registro",
      "layout": "ordenar",
      "body": "Módulo 6 · Operações básicas sobre arquivos",
      "visual": {
        "pergunta": "Coloque em ordem as operações para abrir o arquivo, localizar e ler um registro:",
        "itens": [
          "Open: abrir o arquivo e ler o cabeçalho.",
          "Find: localizar o registro e carregar o bloco.",
          "Read: copiar o registro do buffer para uma variável.",
          "Reset: voltar ao início se for preciso recomeçar."
        ]
      },
      "clips": [
        {
          "speech": "Vamos fechar com uma sequência de operações. Organize abrir, localizar e ler um registro. Há também uma operação para voltar ao início quando for necessário recomeçar a busca. Ordene os passos na tela; depois revisamos a sequência.",
          "durationSeconds": 17,
          "pausa": true,
          "avatarLive": true,
          "audio": "audio/complemento-capitulo-17/s01-c1.mp3",
          "words": "audio/complemento-capitulo-17/s01-c1.words.json",
          "card": {
            "titulo": "Desafio · Operações",
            "itens": [
              "Open",
              "Find",
              "Read",
              "Reset"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "Organize as operações",
              "nota": "Abrir, localizar e ler",
              "item": 0
            },
            {
              "t": 6.4,
              "pose": "think",
              "text": "Quando entra o Reset?",
              "nota": "Pense em reiniciar a busca",
              "item": 3
            },
            {
              "t": 11.2,
              "pose": "think",
              "text": "Pausa para responder",
              "nota": "Monte a sequência na tela",
              "item": 2
            }
          ]
        },
        {
          "speech": "A ordem principal é ôupen, fáind e ríd. Primeiro abrimos o arquivo e lemos o cabeçalho. Depois localizamos o registro e carregamos seu bloco. Por fim, copiamos o registro do bâfer para uma variável. Rizét não é uma etapa obrigatória em toda leitura. Ele serve para voltar ao início quando a busca precisa recomeçar.",
          "durationSeconds": 23,
          "avatarLive": true,
          "audio": "audio/complemento-capitulo-17/s01-c2.mp3",
          "words": "audio/complemento-capitulo-17/s01-c2.words.json",
          "card": {
            "titulo": "Correção · Operações",
            "itens": [
              "Open",
              "Find",
              "Read",
              "Reset se necessário"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "point",
              "text": "1. Open: abrir e ler cabeçalho",
              "nota": "Preparar o arquivo",
              "item": 0
            },
            {
              "t": 5.2,
              "pose": "point",
              "text": "2. Find: localizar o registro",
              "nota": "Carregar o bloco",
              "item": 1
            },
            {
              "t": 10,
              "pose": "point",
              "text": "3. Read: copiar para a variável",
              "nota": "Registro sai do buffer",
              "item": 2
            },
            {
              "t": 15.6,
              "pose": "think",
              "text": "Reset só se precisar reiniciar",
              "nota": "Volta ao início do arquivo",
              "item": 3
            }
          ]
        }
      ],
      "motivoClipeExtra": "O primeiro clipe pausa para ordenar; o segundo comenta cada operação.",
      "durationSeconds": 40
    },
    {
      "id": "s02",
      "fase": "sintese",
      "title": "Escolha o formato e o acesso",
      "layout": "recap",
      "body": "Síntese · Estrutura, blocagem e navegação",
      "visual": {
        "cartoes": [
          {
            "frente": "Formato",
            "verso": "O programa define campos e registros. O cabeçalho descreve o arquivo."
          },
          {
            "frente": "Blocos e buffers",
            "verso": "O disco transfere blocos; fator, sobra e organização determinam seu aproveitamento."
          },
          {
            "frente": "Acesso",
            "verso": "Sequencial para percorrer; direto quando é possível calcular ou consultar a posição."
          }
        ]
      },
      "clips": [
        {
          "speech": "Leve três ideias desta aula. Primeiro, o programa define como os bytes representam campos e registros, e o cabeçalho descreve o arquivo. Segundo, disco e bâfer trabalham com blocos; fator de blocagem e organização determinam o espaço aproveitado. Terceiro, escolha acesso sequencial para percorrer e acesso direto quando a posição puder ser calculada ou consultada.",
          "durationSeconds": 25,
          "avatarLive": true,
          "audio": "audio/complemento-capitulo-17/s02-c1.mp3",
          "words": "audio/complemento-capitulo-17/s02-c1.words.json",
          "card": {
            "titulo": "Síntese",
            "itens": [
              "Formato",
              "Blocagem",
              "Acesso"
            ]
          },
          "beats": [
            {
              "t": 0,
              "pose": "rest",
              "text": "Três ideias para revisar",
              "nota": "Formato, blocagem e acesso",
              "item": 0
            },
            {
              "t": 4,
              "pose": "point",
              "text": "O programa define o formato",
              "nota": "Cabeçalho descreve o arquivo",
              "item": 0
            },
            {
              "t": 10,
              "pose": "point",
              "text": "Blocos e buffers organizam E/S",
              "nota": "Calcule fator e sobra",
              "item": 1
            },
            {
              "t": 16,
              "pose": "wave",
              "text": "Percorra ou salte",
              "nota": "Sequencial ou acesso direto",
              "item": 2
            }
          ]
        }
      ],
      "durationSeconds": 25
    }
  ]
}
```
