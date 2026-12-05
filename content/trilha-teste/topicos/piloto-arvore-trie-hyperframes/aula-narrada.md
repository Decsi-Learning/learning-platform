```aula-narrada
{
  "tema": "Árvore Trie (Piloto HyperFrames 2D)",
  "videoFolder": "videos",
  "config": {
    "personagem": "Professor 2D (HyperFrames)",
    "maxClipSeconds": 18,
    "charsPorSegundo": 14.5,
    "maxSlides": 18,
    "maxClipes": 36,
    "glossarioPronuncia": {
      "Trie": "trai"
    },
    "flow": {
      "modelo": "HyperFrames + Boneco 2D",
      "modo": "2D SVG/GSAP + Charon / Edge",
      "aspecto": "9:16",
      "resolucaoTeste": "720p",
      "resolucaoFinal": "720p"
    }
  },
  "slides": [
    {
      "id": "s01",
      "title": "Uma árvore para procurar palavras",
      "layout": "abertura",
      "body": "Árvore Trie · AEDS II (Piloto HyperFrames)",
      "visual": {
        "topicos": [
          "Desenhar palavras por prefixos",
          "Inserir, consultar e remover chaves",
          "Comparar tempo e memória"
        ]
      },
      "clips": [
        {
          "speech": "Desenhe um caminho para sol. Agora acrescente solo. Quantas ligações novas você precisa criar? Vamos usar esse desenho para entender como uma árvore de prefixos guarda palavras.",
          "durationSeconds": 17,
          "direction": "warm smile, welcoming"
        }
      ],
      "durationSeconds": 17
    },
    {
      "id": "s02",
      "title": "O começo já orienta a consulta",
      "layout": "conceito",
      "body": "Ao digitar ca, quais palavras ainda podem completar a busca?",
      "visual": {
        "pontos": [
          "casa · caso · cama",
          "dia começa em outro ramo"
        ]
      },
      "clips": [
        {
          "speech": "Você começa a digitar uma palavra e o teclado já sugere finais. Se as primeiras letras coincidem, faz sentido reunir essas opções no mesmo ramo e explorar só o que vem depois.",
          "durationSeconds": 15,
          "direction": "calm and explanatory, small natural head movements"
        }
      ],
      "durationSeconds": 15
    },
    {
      "id": "s03",
      "title": "O caminho forma a chave",
      "layout": "diagrama",
      "body": "Comece na raiz e siga uma aresta por letra.",
      "visual": {
        "figura": "img/trie-exemplo.svg",
        "legenda": "Árvore Trie com as palavras casa, caso, cama, cao e dia; o prefixo ca é compartilhado por quatro palavras"
      },
      "clips": [
        {
          "speech": "Parta da raiz vazia e tente localizar casa. Leia uma letra em cada aresta até alcançar o nó de contorno duplo. Esse contorno indica uma palavra guardada.",
          "durationSeconds": 12,
          "direction": "glances briefly to the side as if looking at the slide"
        }
      ],
      "durationSeconds": 12
    }
  ]
}
```
