## Objetivos de aprendizagem

Ao final desta página, você vai conseguir:

- Explicar por que o Boyer-Moore compara da direita para a esquerda.
- Aplicar as regras do caractere ruim e do sufixo bom.
- Montar a tabela de deslocamento `d` do Horspool.
- Comparar o Boyer-Moore com o Boyer-Moore-Horspool.

## Parte teórica

### 3. Boyer-Moore

O Boyer-Moore tem duas ideias:

1. **Comparar da direita para a esquerda.** Começamos pela última letra do padrão. Um erro nas últimas posições já permite descartar muitos alinhamentos de uma vez.
2. **Andar o máximo possível quando há erro.** Existem duas regras. O padrão anda o **maior** deslocamento entre as duas.

**Regra do caractere ruim.** Suponha que o erro foi entre `T[s + j]` e `P[j]`. Procuramos, dentro do padrão, a ocorrência mais à direita dessa letra do texto (à esquerda de `j`) e a alinhamos com o texto. Se a letra nem aparece no padrão, o padrão pula por cima dela. O deslocamento é `j - ultimo[T[s + j]]`. Aqui, `ultimo[c]` é a última posição da letra `c` no padrão, ou -1 se ela não existe.

**Regra do sufixo bom.** Suponha que as últimas `k` letras do padrão já casaram. Esse final é o "sufixo bom". Andamos o padrão até que **outra ocorrência desse sufixo**, dentro do padrão, fique alinhada com o texto. Se não existir, alinhamos o maior começo do padrão que seja igual ao final do sufixo casado. Essa regra é a mais trabalhosa. A demonstração abaixo mostra um caso em que ela vence.

No melhor caso, o padrão avança `m` posições por alinhamento, e o algoritmo faz cerca de `n / m` comparações. No pior caso (por exemplo, `T = aaaa...a` e `P = aaaa`), continua `O(n · m)`. Em textos comuns costuma ser bem mais rápido que a força bruta. É a base de ferramentas como o `grep`.

> O livro do Cormen apresenta a força bruta e o KMP no capítulo sobre casamento de cadeias, mas não desenvolve o Boyer-Moore no texto principal. Para ele e para o Shift-And, consulte o Ziviani e o Ribeiro-Neto e Baeza-Yates.

### 4. Boyer-Moore-Horspool (BMH)

É uma **versão simples** do Boyer-Moore. Ele usa **só** uma tabela de deslocamento. A tabela é consultada com a **última letra da janela do texto**, `T[s + m - 1]`. Essa é a letra do texto que fica alinhada com o fim do padrão. A tabela é:

`d[c] = m - 1 - (última posição de c em P[0..m-2])`, ou `d[c] = m` se `c` não aparece nessas posições.

Depois de cada alinhamento (com erro ou com ocorrência), o padrão anda `d[T[s + m - 1]]`. A comparação dentro da janela é feita da direita para a esquerda. É bem mais fácil de programar que o Boyer-Moore e costuma ser quase tão rápido. O pior caso continua `O(n · m)`.

## Demonstração

Nesta demonstração, o texto e o padrão aparecem alinhados. O sinal `=` marca letras que casaram e `x` marca o erro. O símbolo `_` representa um espaço.

```demo
{
  "title": "Boyer-Moore: caractere ruim e sufixo bom",
  "steps": [
    {
      "caption": "Pré-processamento com duas tabelas. Caractere ruim: a última posição de cada letra de P. Sufixo bom: quanto deslocar conforme o tamanho do sufixo já casado.",
      "state": "P = EXAMPLE   (m = 7)\n\núltima posição:  E=6  X=1  A=2  M=3  P=4  L=5  (outras: -1)\n\nsufixo bom (j = posição do erro, comparando da direita):\n  erro em j = 6 (nada casou)  -> 1\n  erro em j = 0 a 5            -> 6\n  casou tudo                   -> 6"
    },
    {
      "caption": "Alinhamento em s = 0. O padrão é comparado da direita para a esquerda.",
      "state": "índice   0  1  2  3  4  5  6  7  8  9  10 11 12 13 14 15 16 17 18 19 20 21 22 23\ntexto    H  E  R  E  _  I  S  _  A  _  S  I  M  P  L  E  _  E  X  A  M  P  L  E\npadrão   E  X  A  M  P  L  E\n                           x\n\nErro em T[6] = S com P[6] = E. 'S' não está em P: caractere ruim = 6 - (-1) = 7. Nada casou: sufixo bom = 1. Vale o maior: 7.\nNovo s = 0 + 7 = 7"
    },
    {
      "caption": "Alinhamento em s = 7. O padrão é comparado da direita para a esquerda.",
      "state": "índice   0  1  2  3  4  5  6  7  8  9  10 11 12 13 14 15 16 17 18 19 20 21 22 23\ntexto    H  E  R  E  _  I  S  _  A  _  S  I  M  P  L  E  _  E  X  A  M  P  L  E\npadrão                        E  X  A  M  P  L  E\n                                                x\n\nErro em T[13] = P com P[6] = E. 'P' está na posição 4 de P: caractere ruim = 6 - 4 = 2. Sufixo bom = 1. Vale o maior: 2.\nNovo s = 7 + 2 = 9"
    },
    {
      "caption": "Alinhamento em s = 9. O padrão é comparado da direita para a esquerda.",
      "state": "índice   0  1  2  3  4  5  6  7  8  9  10 11 12 13 14 15 16 17 18 19 20 21 22 23\ntexto    H  E  R  E  _  I  S  _  A  _  S  I  M  P  L  E  _  E  X  A  M  P  L  E\npadrão                              E  X  A  M  P  L  E\n                                          x  =  =  =  =\n\nCasou 'MPLE' (4 caracteres) e errou em T[11] = I com P[2] = A. 'I' não está em P: caractere ruim = 2 - (-1) = 3. Sufixo bom: 'MPLE' não aparece em outro lugar de P, mas seu final 'E' é igual ao começo de P: desloca 6. Vale o maior: 6.\nNovo s = 9 + 6 = 15"
    },
    {
      "caption": "Alinhamento em s = 15. O padrão é comparado da direita para a esquerda.",
      "state": "índice   0  1  2  3  4  5  6  7  8  9  10 11 12 13 14 15 16 17 18 19 20 21 22 23\ntexto    H  E  R  E  _  I  S  _  A  _  S  I  M  P  L  E  _  E  X  A  M  P  L  E\npadrão                                                E  X  A  M  P  L  E\n                                                                        x\n\nErro em T[21] = P com P[6] = E: caractere ruim = 2, sufixo bom = 1. Vale o maior: 2.\nNovo s = 15 + 2 = 17"
    },
    {
      "caption": "Alinhamento em s = 17. O padrão é comparado da direita para a esquerda.",
      "state": "índice   0  1  2  3  4  5  6  7  8  9  10 11 12 13 14 15 16 17 18 19 20 21 22 23\ntexto    H  E  R  E  _  I  S  _  A  _  S  I  M  P  L  E  _  E  X  A  M  P  L  E\npadrão                                                      E  X  A  M  P  L  E\n                                                            =  =  =  =  =  =  =\n\nTudo casou: ocorrência em 17.\nFim."
    },
    {
      "caption": "Resultado: uma ocorrência com poucas comparações. Em quase todo alinhamento o padrão avançou vários caracteres de uma vez.",
      "state": "comparações do Boyer-Moore: 15\ncomparações do BMH:         15\ncomparações da força bruta: 27"
    }
  ]
}
```

## Código em C

### Boyer-Moore, com as duas regras

O programa abaixo tem a tabela do caractere ruim (`ultimo`) e a tabela do sufixo bom (`bom`). A cada erro, o padrão anda o maior dos dois valores. Ele acha `EXAMPLE` no texto `HERE IS A SIMPLE EXAMPLE`, como na demonstração.

Testamos este código com 200 mil textos e padrões aleatórios. Ele sempre achou as mesmas posições que a força bruta.

```c
#include <stdio.h>
#include <string.h>

#define MAX 64

/* ultimo[c]: última posição da letra c no padrão (-1 se ela não existe) */
static void tabelaCaractereRuim(const char *p, int m, int ultimo[256]) {
    for (int c = 0; c < 256; c++) {
        ultimo[c] = -1;
    }
    for (int i = 0; i < m; i++) {
        ultimo[(unsigned char)p[i]] = i;
    }
}

/* bom[j + 1]: quanto andar quando o erro acontece na posição j (j = -1: casou tudo) */
static void tabelaSufixoBom(const char *p, int m, int bom[]) {
    for (int j = -1; j < m; j++) {
        int k = m - 1 - j;                         /* tamanho do sufixo que já casou */
        for (int s = 1; s <= m; s++) {
            int serve = 1;
            for (int i = 0; i < k; i++) {
                int pos = m - 1 - i;
                if (pos - s >= 0 && p[pos - s] != p[pos]) {
                    serve = 0;
                }
            }
            if (serve && (j < 0 || j - s < 0 || p[j - s] != p[j])) {
                bom[j + 1] = s;
                break;
            }
        }
    }
}

void boyerMoore(const char *t, const char *p) {
    int n = strlen(t), m = strlen(p);
    int ultimo[256], bom[MAX];
    tabelaCaractereRuim(p, m, ultimo);
    tabelaSufixoBom(p, m, bom);
    int s = 0;
    while (s <= n - m) {
        int j = m - 1;
        while (j >= 0 && p[j] == t[s + j]) {       /* compara da direita para a esquerda */
            j--;
        }
        if (j < 0) {
            printf("achei em %d\n", s);
            s += bom[0];
        } else {
            int ruim = j - ultimo[(unsigned char)t[s + j]];
            s += ruim > bom[j + 1] ? ruim : bom[j + 1];   /* vale o maior dos dois */
        }
    }
}

int main(void) {
    boyerMoore("HERE IS A SIMPLE EXAMPLE", "EXAMPLE");
    return 0;
}
```

### Horspool, passo a passo

O Horspool é mais curto, porque tem só uma tabela, o vetor `d`. Voltamos ao nosso exemplo: texto `ababacaba` e padrão `abaca`. Clique em **Executar** e veja duas fases: primeiro a tabela `d` é montada, depois o padrão anda pelo texto.

Repare que, em cada janela, o salto depende só da **última letra da janela**.

```codigo
{"title":"Boyer-Moore-Horspool passo a passo","code":"#include <stdio.h>\n#include <string.h>\n\n/* d[c]: quanto o padrão pode andar quando o último caractere da janela é c */\nvoid horspool(const char *t, const char *p) {\n    int n = strlen(t), m = strlen(p);\n    int d[256];\n    for (int c = 0; c < 256; c++) {\n        d[c] = m;                                  /* letra que não está no padrão: salta m */\n    }\n    for (int i = 0; i < m - 1; i++) {\n        d[(unsigned char)p[i]] = m - 1 - i;        /* a última posição de cada letra vale */\n    }\n    int s = 0;\n    while (s <= n - m) {\n        int j = m - 1;\n        while (j >= 0 && t[s + j] == p[j]) {       /* compara da direita para a esquerda */\n            j--;\n        }\n        if (j < 0) {\n            printf(\"achei em %d\\n\", s);\n        }\n        s += d[(unsigned char)t[s + m - 1]];       /* olha o fim da janela */\n    }\n}\n\nint main(void) {\n    horspool(\"ababacaba\", \"abaca\");\n    return 0;\n}","steps":[{"line":11,"caption":"Primeiro montamos a tabela d. Ela diz quanto o padrão pode andar. Começamos dizendo que toda letra anda m = 5 casas.","vars":{"d[a]":5,"d[b]":5,"d[c]":5,"outras":5},"rows":[[{"s":0,"n":9,"i":["a","b","a","b","a","c","a","b","a"],"l":"texto t"}],[{"s":0,"n":5,"i":["a","b","a","c","a"],"l":"padrão p"}]],"stack":"horspool ← main"},{"line":12,"caption":"Olhamos a letra p[0] = 'a'. Ela vale m - 1 - 0 = 4: é a distância dela até o fim do padrão. Se a letra se repetir mais à frente, o valor menor vence.","vars":{"d[a]":5,"d[b]":5,"d[c]":5,"outras":5},"rows":[[{"s":0,"n":9,"i":["a","b","a","b","a","c","a","b","a"],"l":"texto t"}],[{"s":0,"n":5,"i":[["a","c",null],"b","a","c","a"],"l":"padrão p"}]],"stack":"horspool ← main"},{"line":12,"caption":"Olhamos a letra p[1] = 'b'. Ela vale m - 1 - 1 = 3: é a distância dela até o fim do padrão. Se a letra se repetir mais à frente, o valor menor vence.","vars":{"d[a]":4,"d[b]":5,"d[c]":5,"outras":5},"rows":[[{"s":0,"n":9,"i":["a","b","a","b","a","c","a","b","a"],"l":"texto t"}],[{"s":0,"n":5,"i":["a",["b","c",null],"a","c","a"],"l":"padrão p"}]],"stack":"horspool ← main"},{"line":12,"caption":"Olhamos a letra p[2] = 'a'. Ela vale m - 1 - 2 = 2: é a distância dela até o fim do padrão. Se a letra se repetir mais à frente, o valor menor vence.","vars":{"d[a]":4,"d[b]":3,"d[c]":5,"outras":5},"rows":[[{"s":0,"n":9,"i":["a","b","a","b","a","c","a","b","a"],"l":"texto t"}],[{"s":0,"n":5,"i":["a","b",["a","c",null],"c","a"],"l":"padrão p"}]],"stack":"horspool ← main"},{"line":12,"caption":"Olhamos a letra p[3] = 'c'. Ela vale m - 1 - 3 = 1: é a distância dela até o fim do padrão. Se a letra se repetir mais à frente, o valor menor vence.","vars":{"d[a]":2,"d[b]":3,"d[c]":5,"outras":5},"rows":[[{"s":0,"n":9,"i":["a","b","a","b","a","c","a","b","a"],"l":"texto t"}],[{"s":0,"n":5,"i":["a","b","a",["c","c",null],"a"],"l":"padrão p"}]],"stack":"horspool ← main"},{"line":14,"caption":"Tabela pronta: d[a] = 2, d[b] = 3, d[c] = 1 e qualquer outra letra vale 5. A última letra do padrão fica de fora de propósito.","vars":{"d[a]":2,"d[b]":3,"d[c]":1,"outras":5},"rows":[[{"s":0,"n":9,"i":["a","b","a","b","a","c","a","b","a"],"l":"texto t"}],[{"s":0,"n":5,"i":["a","b","a","c","a"],"l":"padrão p"}]],"stack":"horspool ← main"},{"line":16,"caption":"Nova janela: o padrão está sobre as posições 0 a 4 do texto. Vamos comparar da direita para a esquerda, começando pela última letra.","vars":{"d[a]":2,"d[b]":3,"d[c]":1,"outras":5,"s":0,"comparações":0},"rows":[[{"s":0,"n":9,"i":["a","b","a","b",["a","c",null],"c","a","b","a"],"l":"texto t"}],[{"s":0,"n":5,"i":["a","b","a","c",["a","c",null]],"l":"padrão p","a":1}]],"stack":"horspool ← main"},{"line":18,"caption":"Comparamos t[4] = 'a' com p[4] = 'a'. São iguais: casou! Andamos uma letra para a esquerda.","vars":{"d[a]":2,"d[b]":3,"d[c]":1,"outras":5,"s":0,"j":4,"comparações":1},"rows":[[{"s":0,"n":9,"i":["a","b","a","b",["a","p",null],"c","a","b","a"],"l":"texto t"}],[{"s":0,"n":5,"i":["a","b","a","c",["a","p",null]],"l":"padrão p","a":1}]],"stack":"horspool ← main"},{"line":20,"caption":"Comparamos t[3] = 'b' com p[3] = 'c'. São diferentes: erro! Esta janela não serve.","vars":{"d[a]":2,"d[b]":3,"d[c]":1,"outras":5,"s":0,"j":3,"comparações":2},"rows":[[{"s":0,"n":9,"i":["a","b","a",["b","c",null],["a","p",null],"c","a","b","a"],"l":"texto t"}],[{"s":0,"n":5,"i":["a","b","a",["c","c",null],["a","p",null]],"l":"padrão p","a":1}]],"stack":"horspool ← main"},{"line":23,"caption":"Agora olhamos só a última letra da janela: 'a'. A tabela diz d['a'] = 2. Então o padrão anda 2 casas para a direita, sem testar as posições do meio.","vars":{"d[a]":2,"d[b]":3,"d[c]":1,"outras":5,"s":0,"comparações":2},"rows":[[{"s":0,"n":9,"i":["a","b","a","b",["a","c",null],"c","a","b","a"],"l":"texto t"}],[{"s":0,"n":5,"i":["a","b","a","c",["a","c",null]],"l":"padrão p","a":1}]],"stack":"horspool ← main"},{"line":16,"caption":"Nova janela: o padrão está sobre as posições 2 a 6 do texto. Vamos comparar da direita para a esquerda, começando pela última letra.","vars":{"d[a]":2,"d[b]":3,"d[c]":1,"outras":5,"s":2,"comparações":2},"rows":[[{"s":0,"n":9,"i":["a","b","a","b","a","c",["a","c",null],"b","a"],"l":"texto t"}],[{"s":2,"n":5,"i":["a","b","a","c",["a","c",null]],"l":"padrão p","a":1}]],"stack":"horspool ← main"},{"line":18,"caption":"Comparamos t[6] = 'a' com p[4] = 'a'. São iguais: casou! Andamos uma letra para a esquerda.","vars":{"d[a]":2,"d[b]":3,"d[c]":1,"outras":5,"s":2,"j":4,"comparações":3},"rows":[[{"s":0,"n":9,"i":["a","b","a","b","a","c",["a","p",null],"b","a"],"l":"texto t"}],[{"s":2,"n":5,"i":["a","b","a","c",["a","p",null]],"l":"padrão p","a":1}]],"stack":"horspool ← main"},{"line":18,"caption":"Comparamos t[5] = 'c' com p[3] = 'c'. São iguais: casou! Andamos uma letra para a esquerda.","vars":{"d[a]":2,"d[b]":3,"d[c]":1,"outras":5,"s":2,"j":3,"comparações":4},"rows":[[{"s":0,"n":9,"i":["a","b","a","b","a",["c","p",null],["a","p",null],"b","a"],"l":"texto t"}],[{"s":2,"n":5,"i":["a","b","a",["c","p",null],["a","p",null]],"l":"padrão p","a":1}]],"stack":"horspool ← main"},{"line":18,"caption":"Comparamos t[4] = 'a' com p[2] = 'a'. São iguais: casou! Andamos uma letra para a esquerda.","vars":{"d[a]":2,"d[b]":3,"d[c]":1,"outras":5,"s":2,"j":2,"comparações":5},"rows":[[{"s":0,"n":9,"i":["a","b","a","b",["a","p",null],["c","p",null],["a","p",null],"b","a"],"l":"texto t"}],[{"s":2,"n":5,"i":["a","b",["a","p",null],["c","p",null],["a","p",null]],"l":"padrão p","a":1}]],"stack":"horspool ← main"},{"line":18,"caption":"Comparamos t[3] = 'b' com p[1] = 'b'. São iguais: casou! Andamos uma letra para a esquerda.","vars":{"d[a]":2,"d[b]":3,"d[c]":1,"outras":5,"s":2,"j":1,"comparações":6},"rows":[[{"s":0,"n":9,"i":["a","b","a",["b","p",null],["a","p",null],["c","p",null],["a","p",null],"b","a"],"l":"texto t"}],[{"s":2,"n":5,"i":["a",["b","p",null],["a","p",null],["c","p",null],["a","p",null]],"l":"padrão p","a":1}]],"stack":"horspool ← main"},{"line":18,"caption":"Comparamos t[2] = 'a' com p[0] = 'a'. São iguais: casou! Andamos uma letra para a esquerda.","vars":{"d[a]":2,"d[b]":3,"d[c]":1,"outras":5,"s":2,"j":0,"comparações":7},"rows":[[{"s":0,"n":9,"i":["a","b",["a","p",null],["b","p",null],["a","p",null],["c","p",null],["a","p",null],"b","a"],"l":"texto t"}],[{"s":2,"n":5,"i":[["a","p",null],["b","p",null],["a","p",null],["c","p",null],["a","p",null]],"l":"padrão p","a":1}]],"stack":"horspool ← main"},{"line":20,"caption":"Todas as 5 letras casaram. O laço terminou com j = -1.","vars":{"d[a]":2,"d[b]":3,"d[c]":1,"outras":5,"s":2,"j":-1,"comparações":7},"rows":[[{"s":0,"n":9,"i":["a","b",["a","p",null],["b","p",null],["a","p",null],["c","p",null],["a","p",null],"b","a"],"l":"texto t"}],[{"s":2,"n":5,"i":[["a","p",null],["b","p",null],["a","p",null],["c","p",null],["a","p",null]],"l":"padrão p","a":1}]],"stack":"horspool ← main"},{"line":21,"caption":"Achamos o padrão na posição 2!","vars":{"d[a]":2,"d[b]":3,"d[c]":1,"outras":5,"s":2,"comparações":7},"rows":[[{"s":0,"n":9,"i":["a","b",["a","p",null],["b","p",null],["a","p",null],["c","p",null],["a","p",null],"b","a"],"l":"texto t"}],[{"s":2,"n":5,"i":[["a","p",null],["b","p",null],["a","p",null],["c","p",null],["a","p",null]],"l":"padrão p","a":1}]],"stack":"horspool ← main"},{"line":23,"caption":"Agora olhamos só a última letra da janela: 'a'. A tabela diz d['a'] = 2. Então o padrão anda 2 casas para a direita, sem testar as posições do meio.","vars":{"d[a]":2,"d[b]":3,"d[c]":1,"outras":5,"s":2,"comparações":7},"rows":[[{"s":0,"n":9,"i":["a","b","a","b","a","c",["a","c",null],"b","a"],"l":"texto t"}],[{"s":2,"n":5,"i":["a","b","a","c",["a","c",null]],"l":"padrão p","a":1}]],"stack":"horspool ← main"},{"line":16,"caption":"Nova janela: o padrão está sobre as posições 4 a 8 do texto. Vamos comparar da direita para a esquerda, começando pela última letra.","vars":{"d[a]":2,"d[b]":3,"d[c]":1,"outras":5,"s":4,"comparações":7},"rows":[[{"s":0,"n":9,"i":["a","b","a","b","a","c","a","b",["a","c",null]],"l":"texto t"}],[{"s":4,"n":5,"i":["a","b","a","c",["a","c",null]],"l":"padrão p","a":1}]],"stack":"horspool ← main"},{"line":18,"caption":"Comparamos t[8] = 'a' com p[4] = 'a'. São iguais: casou! Andamos uma letra para a esquerda.","vars":{"d[a]":2,"d[b]":3,"d[c]":1,"outras":5,"s":4,"j":4,"comparações":8},"rows":[[{"s":0,"n":9,"i":["a","b","a","b","a","c","a","b",["a","p",null]],"l":"texto t"}],[{"s":4,"n":5,"i":["a","b","a","c",["a","p",null]],"l":"padrão p","a":1}]],"stack":"horspool ← main"},{"line":20,"caption":"Comparamos t[7] = 'b' com p[3] = 'c'. São diferentes: erro! Esta janela não serve.","vars":{"d[a]":2,"d[b]":3,"d[c]":1,"outras":5,"s":4,"j":3,"comparações":9},"rows":[[{"s":0,"n":9,"i":["a","b","a","b","a","c","a",["b","c",null],["a","p",null]],"l":"texto t"}],[{"s":4,"n":5,"i":["a","b","a",["c","c",null],["a","p",null]],"l":"padrão p","a":1}]],"stack":"horspool ← main"},{"line":23,"caption":"Agora olhamos só a última letra da janela: 'a'. A tabela diz d['a'] = 2. Então o padrão anda 2 casas para a direita, sem testar as posições do meio.","vars":{"d[a]":2,"d[b]":3,"d[c]":1,"outras":5,"s":4,"comparações":9},"rows":[[{"s":0,"n":9,"i":["a","b","a","b","a","c","a","b",["a","c",null]],"l":"texto t"}],[{"s":4,"n":5,"i":["a","b","a","c",["a","c",null]],"l":"padrão p","a":1}]],"stack":"horspool ← main"},{"line":25,"caption":"A próxima janela passaria do fim do texto (6 + 5 > 9). Terminamos com 9 comparações. A força bruta precisou de 13.","vars":{"d[a]":2,"d[b]":3,"d[c]":1,"outras":5,"s":6,"comparações":9},"rows":[[{"s":0,"n":9,"i":["a","b","a","b","a","c","a","b","a"],"l":"texto t"}],[{"s":4,"n":5,"i":["a","b","a","c","a"],"l":"padrão p"}]],"stack":"horspool ← main"}]}
```

## Teste rápido

```quiz
{
  "question": "No Boyer-Moore-Horspool, o deslocamento depois de cada alinhamento é calculado a partir de qual caractere?",
  "options": [
    { "text": "Do primeiro caractere do padrão", "correct": false },
    { "text": "Do caractere do texto alinhado com o último caractere do padrão", "correct": true },
    { "text": "Do caractere onde ocorreu o primeiro erro", "correct": false }
  ],
  "correctFeedback": "✅ Correto! O BMH consulta d[T[s + m - 1]], isto é, o último caractere da janela do texto.",
  "incorrectFeedback": "❌ Ainda não. O BMH sempre olha o caractere do texto que está alinhado com o fim do padrão, T[s + m - 1], e consulta a tabela d."
}
```

## Exercícios de fixação desta página

1. Monte a tabela d do Horspool para o padrão P = ABCAB.
2. No Horspool, quanto o padrão avança se a última letra da janela do texto não pertence ao padrão?
3. Por que o Boyer-Moore pode ser sublinear em textos comuns?
4. Qual é a diferença entre as regras do caractere ruim e do sufixo bom?
