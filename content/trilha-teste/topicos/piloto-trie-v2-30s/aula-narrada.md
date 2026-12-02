```aula-narrada
{
  "tema": "Árvore Trie — Piloto v2 (5 Slides · 30s)",
  "videoFolder": "videos",
  "config": {
    "personagem": "Professor 2D (Estúdio Claro)",
    "maxClipSeconds": 35,
    "charsPorSegundo": 14.5,
    "maxSlides": 18,
    "maxClipes": 36,
    "glossarioPronuncia": {
      "Trie": "trai",
      "AEDS II": "AEDS dois",
      "O(m)": "ó de eme"
    },
    "flow": {
      "modelo": "HyperFrames + Boneco 2D (Estúdio Claro)",
      "aspecto": "9:16",
      "resolucaoTeste": "720p",
      "resolucaoFinal": "720p"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "title": "Como o teclado sugere palavras na hora?",
      "layout": "gancho",
      "body": "Árvore Trie · AEDS 2",
      "visual": {
        "cenario": "Imagine um dicionário com 500 mil palavras em um buscador. Quando você digita apenas \"ca\", o sistema precisa listar todas as palavras que começam com esse prefixo antes da próxima tecla.",
        "palpite": {
          "tentativas": 2,
          "opcoes": [
            {
              "texto": "Comparar a palavra inteira em uma Árvore Binária de Busca",
              "correta": false,
              "feedback": "Na ABB, cada nó compara strings inteiras; achar um prefixo ainda mistura subárvores distintas."
            },
            {
              "texto": "Usar uma Tabela Hash para cada palavra completa",
              "correta": false,
              "feedback": "A Tabela Hash é ótima para busca exata, mas embaralha chaves parecidas e não acha prefixos."
            },
            {
              "texto": "Navegar letra por letra compartilhando o começo igual",
              "correta": true,
              "feedback": "Exato! Essa é a ideia central da Árvore Trie: compartilhar prefixos letra por letra."
            }
          ]
        }
      },
      "conexao": {
        "texto": "A Trie troca comparações de palavras inteiras por passos individuais de caracteres."
      },
      "clips": [
        {
          "speech": "Olá, estudante de AEDS dois! Já reparou que, quando você digita duas letras no celular, o teclado já sabe sugerir dezenas de palavras na hora? Se você guardar quinhentas mil palavras numa tabela hash, ela embaralha tudo e não encontra prefixos. Numa árvore binária comum, cada nó compara a string inteira. A árvore Trie vira esse jogo: ela caminha letra por letra, fazendo palavras com o mesmo início dividirem exatamente a mesma trilha.",
          "durationSeconds": 29,
          "direction": "warm smile, welcoming, glances to the side"
        }
      ],
      "durationSeconds": 29
    },
    {
      "id": "s02",
      "fase": "gancho",
      "title": "Objetivos de aprendizagem",
      "layout": "abertura",
      "body": "O que você vai dominar sobre Árvore Trie neste módulo.",
      "visual": {
        "topicos": [
          "Explicar por que a Trie é uma árvore de prefixos",
          "Representar um conjunto de palavras com raiz vazia",
          "Entender inserção, busca, busca por prefixo e remoção",
          "Analisar o custo em O(m) e comparar estruturas"
        ]
      },
      "glossario": {
        "Trie": "Do inglês retrieval (recuperação); árvore digital indexada pelos caracteres da chave.",
        "Prefixo": "Qualquer sequência inicial de caracteres de uma palavra (ex.: \"ca\" em \"casa\").",
        "Alfabeto (Σ)": "Conjunto fixo de símbolos válidos nas arestas, como as 26 letras minúsculas."
      },
      "conexao": {
        "texto": "Primeiro entendemos a geometria dos prefixos; só depois passamos para os ponteiros em C."
      },
      "clips": [
        {
          "speech": "Antes de abrir o código em C, vale alinhar nossos quatro objetivos. Primeiro, entender por que a Trie é chamada de árvore de prefixos. Segundo, visualizar como qualquer conjunto de palavras se encaixa nela partindo de uma raiz vazia. Terceiro, acompanhar inserção, busca exata, busca por prefixo e remoção. Por fim, analisar por que a busca depende apenas do tamanho eme da palavra, e não do total de registros guardados no dicionário.",
          "durationSeconds": 29,
          "direction": "calm and explanatory, glances briefly to the side"
        }
      ],
      "durationSeconds": 29
    },
    {
      "id": "s03",
      "fase": "conceito",
      "title": "A posição do nó define a palavra",
      "layout": "definicao",
      "body": "Os nós não guardam strings inteiras — o caminho da raiz até o nó forma a chave.",
      "visual": {
        "termo": "Árvore Trie (Árvore de Prefixos)",
        "definicao": "Árvore de busca digital onde a raiz representa a cadeia vazia, cada aresta carrega um caractere do alfabeto e nós finais marcam chaves válidas.",
        "exemplo": "As palavras \"casa\", \"caso\" e \"cama\" descem pelas mesmas arestas 'c' e 'a' antes de se separarem no terceiro nível.",
        "contraexemplo": "Não é uma Árvore Binária de Busca: na Trie não comparamos palavras em ordem alfabética dentro de um nó; o próprio caminho já codifica a palavra."
      },
      "erroComum": "Muita gente procura uma string dentro de cada struct de nó em C. Na Trie padrão, o nó guarda apenas ponteiros filhos e uma flag booleana!",
      "glossario": {
        "Raiz vazia": "O nó inicial de nível zero, correspondente ao prefixo vazio \"\" antes de ler qualquer letra."
      },
      "clips": [
        {
          "speech": "Muita atenção a esse detalhe que confunde muita gente no começo: o nó da Trie não guarda a palavra escrita dentro dele! Olhe a definição ao lado. A raiz representa a cadeia vazia, e cada aresta carrega uma única letra do alfabeto. Conforme você desce por c e depois por a, o próprio caminho percorrido vai montando o prefixo. Por isso casa, caso e cama compartilham exatamente os mesmos dois primeiros passos na árvore.",
          "durationSeconds": 30,
          "direction": "calm and explanatory, serious on warning"
        }
      ],
      "durationSeconds": 30
    },
    {
      "id": "s04",
      "fase": "conceito",
      "title": "O prefixo compartilhado na prática",
      "layout": "diagrama",
      "body": "Comece na raiz vazia e siga uma aresta por letra até o contorno duplo.",
      "visual": {
        "figura": "img/trie-exemplo.svg",
        "legenda": "Árvore Trie com as palavras casa, caso, cama, cao e dia; o prefixo ca é armazenado uma única vez e compartilhado por quatro palavras."
      },
      "erroComum": "Não confunda altura da árvore com quantidade de palavras: se todas têm até dez letras, a profundidade máxima é dez, mesmo com um milhão de chaves.",
      "aprofundamento": "Em C, cada nó costuma usar um vetor struct NoTrie *filhos[26] e o índice da letra c é calculado em O(1) por c - 'a'.",
      "clips": [
        {
          "speech": "Agora observe a figura ao lado com bastante calma. No topo está a raiz vazia. Pelo ramo da esquerda descem c e a, formando o prefixo ca uma única vez para casa, caso, cama e cao. Só a partir da terceira letra é que os caminhos se dividem. Já a palavra dia começa com outra letra, então abre um ramo próprio direto da raiz. Quando você chega ao contorno duplo verde, confirmou uma palavra inteira.",
          "durationSeconds": 29,
          "direction": "glances briefly to the side as if looking at the slide"
        }
      ],
      "durationSeconds": 29
    },
    {
      "id": "s05",
      "fase": "exemplo",
      "title": "Por que marcar o fim da palavra?",
      "layout": "exemplo-resolvido",
      "body": "Um caminho existente pode ser apenas um prefixo — nunca uma palavra cadastrada.",
      "visual": {
        "problema": "Inserimos apenas \"carro\" na Trie. Como saber se \"car\" foi inserida ou é só o começo de \"carro\"?",
        "passos": [
          {
            "titulo": "1. Inserir \"carro\"",
            "detalhe": "Criamos o caminho c → a → r → r → o e ligamos fimDePalavra apenas no último 'o'.",
            "resultado": "Nó do primeiro 'r' fica com fimDePalavra = false."
          },
          {
            "titulo": "2. Buscar \"car\"",
            "detalhe": "As três arestas existem na árvore, mas chegamos a um nó com a marca desligada.",
            "resultado": "Busca retorna NÃO encontrada (é só prefixo)."
          },
          {
            "titulo": "3. Inserir \"car\" depois",
            "detalhe": "Não criamos nenhum nó novo! Apenas ligamos fimDePalavra = true no nó onde já paramos.",
            "resultado": "Agora \"car\" e \"carro\" coexistem no mesmo ramo."
          }
        ],
        "resultado": "A flag booleana fimDePalavra separa prefixos parciais de chaves realmente cadastradas."
      },
      "erroComum": "Se você esquecer de verificar no->fimDePalavra no retorno da busca em C, qualquer prefixo de uma palavra longa vai dar falso positivo.",
      "conexao": {
        "texto": "Na próxima etapa, transformamos cada nó em uma struct NoTrie com filhos[26] e bool fimDePalavra em C."
      },
      "clips": [
        {
          "speech": "Para fechar os conceitos essenciais, veja o problema de car e carro aqui no passo a passo. Se você inseriu apenas carro, o caminho c, a, r já existe dentro da árvore. Como evitar que uma busca por car dê falso positivo? É para isso que existe a marca booleana fimDePalavra! Enquanto ela estiver desligada no primeiro erre, car é só um prefixo. E se depois cadastrarmos car, basta ligar essa flag sem alocar nenhum nó novo.",
          "durationSeconds": 30,
          "direction": "curious then satisfied smile, slow nod"
        }
      ],
      "durationSeconds": 30
    }
  ]
}
```
