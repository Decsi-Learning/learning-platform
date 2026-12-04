## Objetivos de aprendizagem

Ao final desta página, você vai conseguir:

- Explicar como a seleção por substituição cria arquivos ordenados maiores.
- Calcular quantas passadas uma intercalação de p vias faz.
- Comparar a intercalação balanceada com a polifásica.
- Acompanhar a polifásica usando a sequência de Fibonacci.

## Conexão com a Trilha

Na página anterior ordenamos um arquivo grande em duas fases e vimos que cada passada pelo disco é cara. Aqui buscamos reduzir o número de passadas, criando arquivos ordenados maiores e comparando a intercalação balanceada com a polifásica.

### Seleção por substituição: runs maiores

Na fase 1, em vez de ordenar blocos de `n` registros, dá para criar arquivos ordenados **maiores que a memória**. Esse truque se chama **seleção por substituição**. Veja como funciona:

1. Carregue `n` registros na memória.
2. Tire o **menor** deles e grave na run atual.
3. Leia o próximo registro do arquivo e coloque no lugar do que saiu.
   - Se ele for **maior ou igual** ao que acabou de sair, ainda cabe na run atual.
   - Se for **menor**, não cabe. Ele fica "congelado" e espera a **próxima** run.
4. Quando todos os registros da memória estiverem congelados, a run atual termina e começa outra.

Com dados em ordem aleatória, as runs saem com cerca de **2 × n** registros, em média. Esse é um resultado clássico, descrito por Knuth. Runs maiores significam menos arquivos (`k` menor) e menos trabalho na fase 2.

Acompanhe um exemplo com `n = 3` e 16 registros. Clique em **Próximo passo** e repare nos registros listrados: são os que chegaram **menores** que o último gravado e esperam a próxima run. Depois teste **Já em ordem** (uma run só, com qualquer `n`) e **Ordem inversa** (o pior caso: runs de tamanho `n`, sem ganho nenhum).

```selecao
{
  "title": "Seleção por substituição passo a passo",
  "dica": "Mude o n e embaralhe os dados várias vezes. Em média, as runs ficam com cerca de 2 × n registros, mas a última costuma ser menor.",
  "dados": [29, 14, 36, 8, 41, 22, 17, 50, 3, 33, 26, 45, 11, 38, 20, 31],
  "n": 3
}
```


### Quantas passadas?

O esquema da aula junta os `k` arquivos **de uma só vez** (`p = k`), em **uma** passada. Mas e se a memória não comporta `k + 1` buffers de bom tamanho? Então juntamos só `p` arquivos por vez, em várias passadas.

Cada passada divide a quantidade de arquivos por `p`. O número de passadas é `⌈log_p k⌉`, ou seja, quantas vezes precisamos dividir `k` por `p` até chegar a 1.

Exemplo: `T = 1 000 000` registros e `n = 10 000` criam `k = 100` arquivos ordenados.

| Vias (`p`) | Passadas de intercalação |
|---|---|
| 2 | 7 (porque 2⁷ = 128 ≥ 100) |
| 10 | 2 (porque 10² = 100) |
| 100 | 1 (é o esquema da aula, com `p = k`) |

Quanto maior o `p`, menos passadas. Mas os buffers ficam menores (`b = n / (p + 1)`). O disco também precisa "pular" mais entre os `p` arquivos, e esses pulos se chamam *seeks*. Por isso existe um ponto de equilíbrio.

### Intercalação balanceada

Na **intercalação balanceada de p vias** usamos `2p` arquivos: `p` de entrada e `p` de saída. Em cada passada, lemos as runs dos arquivos de entrada, juntamos e espalhamos o resultado pelos arquivos de saída. Na passada seguinte, trocamos os papéis dos arquivos.

O ponto fraco é que cada passada **copia todos os dados**.

Veja a balanceada de 2 vias, que usa 4 arquivos, com as mesmas 34 runs da polifásica. Clique em **Próxima passada** e compare o total de unidades gravadas com o da polifásica logo abaixo. Depois aumente o `p` e veja as passadas diminuírem.

```balanceada
{
  "title": "Intercalação balanceada: 4 arquivos, 34 runs",
  "dica": "Em cada passada, os arquivos de entrada esvaziam e os de saída viram a entrada da passada seguinte. Repare que todas as runs são copiadas a cada passada.",
  "runs": 34,
  "p": 2
}
```

### Intercalação polifásica

A **polifásica** aproveita melhor os arquivos. Ela usa `p + 1` arquivos. Em cada fase, `p` arquivos são de entrada e **1 é de saída**. Quando um arquivo de entrada **esvazia**, ele vira a saída da fase seguinte. Assim, os dados não são copiados por inteiro a cada passada.

Para funcionar sem desperdício, as runs são distribuídas no começo seguindo os **números de Fibonacci**: 1, 1, 2, 3, 5, 8, 13, 21, 34, ... Com 3 arquivos e 34 runs, colocamos 21 runs em um arquivo e 13 no outro. Se a quantidade de runs não bate com a sequência, completamos com **runs fictícias**, que são vazias.

Veja a conta na demonstração abaixo. A polifásica com 3 arquivos ordena 34 runs em 7 fases e escreve 180 "unidades" de dados. Cada unidade é o tamanho de uma run inicial. A balanceada de 2 vias, com 4 arquivos, faria 6 passadas completas: 6 × 34 = 204 unidades. E ela usa um arquivo a mais.

## Demonstração

Clique em **Próxima fase** (ou em **Executar**) para ver a polifásica com 3 arquivos e 34 runs. Depois troque as quantidades de runs, e use **Usar Fibonacci** para voltar ao exemplo da aula.

```polifasica
{
  "title": "Intercalação polifásica: 3 arquivos, 34 runs",
  "dica": "Comece com 21 e 13 (Fibonacci). Depois mude as quantidades com os controles e veja o que acontece quando a distribuição não é de Fibonacci.",
  "a": 21,
  "b": 13
}
```

## Código em C

Vamos ver a polifásica em um exemplo menor: **8 runs**, distribuídas em 5 e 3 (dois números de Fibonacci seguidos). Cada arquivo é representado por uma lista com os tamanhos das suas runs. Na vida real seriam arquivos de verdade. Aqui simulamos, para você enxergar só a lógica.

Clique em **Executar** e preste atenção em três coisas:

- Cada bichinho é uma run, e o número é o tamanho dela (quantas runs iniciais ela contém).
- Quando um arquivo esvazia, ele vira a saída da fase seguinte.
- Os tamanhos que aparecem são 1, 2, 3, 5 e 8. É a sequência de Fibonacci.

```codigo
{
  "title": "Intercalação polifásica passo a passo",
  "code": [
    "#include <stdio.h>",
    "",
    "#define MAX 16",
    "",
    "int run[3][MAX];   /* run[f][i]: tamanho da i-ésima run do arquivo f (em runs iniciais) */",
    "int qtd[3];        /* quantas runs cada arquivo tem agora */",
    "",
    "/* junta a última run de a com a última run de b em uma run maior, gravada em saida */",
    "void fundeUma(int a, int b, int saida) {",
    "    int tamanho = run[a][qtd[a] - 1] + run[b][qtd[b] - 1];",
    "    qtd[a]--;",
    "    qtd[b]--;",
    "    run[saida][qtd[saida]++] = tamanho;",
    "}",
    "",
    "int main(void) {",
    "    int saida = 2, fase = 0;                       /* o arquivo 2 começa vazio e é a saída */",
    "    for (int i = 0; i < 5; i++) run[0][qtd[0]++] = 1;   /* distribuição de Fibonacci: 5 runs... */",
    "    for (int i = 0; i < 3; i++) run[1][qtd[1]++] = 1;   /* ...e 3 runs */",
    "    while (qtd[0] + qtd[1] + qtd[2] > 1) {         /* ainda há mais de uma run no total */",
    "        int a = (saida + 1) % 3, b = (saida + 2) % 3;",
    "        int vezes = qtd[a] < qtd[b] ? qtd[a] : qtd[b];   /* até o menor arquivo esvaziar */",
    "        fase++;",
    "        for (int i = 0; i < vezes; i++)",
    "            fundeUma(a, b, saida);",
    "        saida = qtd[a] == 0 ? a : b;               /* quem esvaziou vira a próxima saída */",
    "    }",
    "    printf(\"fases: %d\\n\", fase);",
    "    return 0;",
    "}"
  ],
  "steps": [
    {
      "line": 20,
      "caption": "Distribuição inicial das 8 runs (cada uma com tamanho 1): 5 no arquivo 1 e 3 no arquivo 2. São números de Fibonacci seguidos (3, 5, 8). O arquivo 3 está vazio e será a primeira saída.",
      "vars": {},
      "rows": [[{"s": 0, "n": 5, "i": [1, 1, 1, 1, 1], "l": "arquivo 1"}], [{"s": 0, "n": 5, "i": [1, 1, 1], "l": "arquivo 2"}], [{"s": 0, "n": 5, "i": [], "l": "arquivo 3"}]],
      "stack": "main"
    },
    {
      "line": 24,
      "caption": "Fase 1: lemos dos arquivos 1 e 2 e gravamos no arquivo 3. Vamos juntar 3 pares de runs, até o menor dos dois arquivos esvaziar.",
      "vars": {"fase": 1, "vezes": 3},
      "rows": [[{"s": 0, "n": 5, "i": [1, 1, 1, 1, 1], "l": "arquivo 1"}], [{"s": 0, "n": 5, "i": [1, 1, 1], "l": "arquivo 2"}], [{"s": 0, "n": 5, "i": [], "l": "arquivo 3 (saída)", "a": 1}]],
      "stack": "main"
    },
    {
      "line": 10,
      "caption": "Pegamos a última run do arquivo 1 (tamanho 1) e a última do arquivo 2 (tamanho 1). Vamos somar os tamanhos.",
      "vars": {},
      "rows": [[{"s": 0, "n": 5, "i": [1, 1, 1, 1, [1, "c"]], "l": "arquivo 1"}], [{"s": 0, "n": 5, "i": [1, 1, [1, "c"]], "l": "arquivo 2"}], [{"s": 0, "n": 5, "i": [], "l": "arquivo 3 (saída)", "a": 1}]],
      "stack": "fundeUma ← main"
    },
    {
      "line": 13,
      "caption": "As duas runs saíram dos arquivos de entrada. A run nova tem tamanho 2 e vai para o arquivo 3.",
      "vars": {"tamanho": 2},
      "rows": [[{"s": 0, "n": 5, "i": [1, 1, 1, 1], "l": "arquivo 1"}], [{"s": 0, "n": 5, "i": [1, 1], "l": "arquivo 2"}], [{"s": 0, "n": 5, "i": [], "l": "arquivo 3 (saída)", "a": 1}]],
      "stack": "fundeUma ← main"
    },
    {
      "line": 10,
      "caption": "Pegamos a última run do arquivo 1 (tamanho 1) e a última do arquivo 2 (tamanho 1). Vamos somar os tamanhos.",
      "vars": {},
      "rows": [[{"s": 0, "n": 5, "i": [1, 1, 1, [1, "c"]], "l": "arquivo 1"}], [{"s": 0, "n": 5, "i": [1, [1, "c"]], "l": "arquivo 2"}], [{"s": 0, "n": 5, "i": [2], "l": "arquivo 3 (saída)", "a": 1}]],
      "stack": "fundeUma ← main"
    },
    {
      "line": 13,
      "caption": "As duas runs saíram dos arquivos de entrada. A run nova tem tamanho 2 e vai para o arquivo 3.",
      "vars": {"tamanho": 2},
      "rows": [[{"s": 0, "n": 5, "i": [1, 1, 1], "l": "arquivo 1"}], [{"s": 0, "n": 5, "i": [1], "l": "arquivo 2"}], [{"s": 0, "n": 5, "i": [2], "l": "arquivo 3 (saída)", "a": 1}]],
      "stack": "fundeUma ← main"
    },
    {
      "line": 10,
      "caption": "Pegamos a última run do arquivo 1 (tamanho 1) e a última do arquivo 2 (tamanho 1). Vamos somar os tamanhos.",
      "vars": {},
      "rows": [[{"s": 0, "n": 5, "i": [1, 1, [1, "c"]], "l": "arquivo 1"}], [{"s": 0, "n": 5, "i": [[1, "c"]], "l": "arquivo 2"}], [{"s": 0, "n": 5, "i": [2, 2], "l": "arquivo 3 (saída)", "a": 1}]],
      "stack": "fundeUma ← main"
    },
    {
      "line": 13,
      "caption": "As duas runs saíram dos arquivos de entrada. A run nova tem tamanho 2 e vai para o arquivo 3.",
      "vars": {"tamanho": 2},
      "rows": [[{"s": 0, "n": 5, "i": [1, 1], "l": "arquivo 1"}], [{"s": 0, "n": 5, "i": [], "l": "arquivo 2"}], [{"s": 0, "n": 5, "i": [2, 2], "l": "arquivo 3 (saída)", "a": 1}]],
      "stack": "fundeUma ← main"
    },
    {
      "line": 26,
      "caption": "O arquivo 2 esvaziou. Ele não precisa ser copiado nem apagado: na próxima fase ele vira a saída.",
      "vars": {"fase": 1},
      "rows": [[{"s": 0, "n": 5, "i": [1, 1], "l": "arquivo 1"}], [{"s": 0, "n": 5, "i": [], "l": "arquivo 2", "a": 1}], [{"s": 0, "n": 5, "i": [2, 2, 2], "l": "arquivo 3"}]],
      "stack": "main"
    },
    {
      "line": 24,
      "caption": "Fase 2: lemos dos arquivos 3 e 1 e gravamos no arquivo 2. Vamos juntar 2 pares de runs, até o menor dos dois arquivos esvaziar.",
      "vars": {"fase": 2, "vezes": 2},
      "rows": [[{"s": 0, "n": 5, "i": [1, 1], "l": "arquivo 1"}], [{"s": 0, "n": 5, "i": [], "l": "arquivo 2 (saída)", "a": 1}], [{"s": 0, "n": 5, "i": [2, 2, 2], "l": "arquivo 3"}]],
      "stack": "main"
    },
    {
      "line": 10,
      "caption": "Pegamos a última run do arquivo 3 (tamanho 2) e a última do arquivo 1 (tamanho 1). Vamos somar os tamanhos.",
      "vars": {},
      "rows": [[{"s": 0, "n": 5, "i": [1, [1, "c"]], "l": "arquivo 1"}], [{"s": 0, "n": 5, "i": [], "l": "arquivo 2 (saída)", "a": 1}], [{"s": 0, "n": 5, "i": [2, 2, [2, "c"]], "l": "arquivo 3"}]],
      "stack": "fundeUma ← main"
    },
    {
      "line": 13,
      "caption": "As duas runs saíram dos arquivos de entrada. A run nova tem tamanho 3 e vai para o arquivo 2.",
      "vars": {"tamanho": 3},
      "rows": [[{"s": 0, "n": 5, "i": [1], "l": "arquivo 1"}], [{"s": 0, "n": 5, "i": [], "l": "arquivo 2 (saída)", "a": 1}], [{"s": 0, "n": 5, "i": [2, 2], "l": "arquivo 3"}]],
      "stack": "fundeUma ← main"
    },
    {
      "line": 10,
      "caption": "Pegamos a última run do arquivo 3 (tamanho 2) e a última do arquivo 1 (tamanho 1). Vamos somar os tamanhos.",
      "vars": {},
      "rows": [[{"s": 0, "n": 5, "i": [[1, "c"]], "l": "arquivo 1"}], [{"s": 0, "n": 5, "i": [3], "l": "arquivo 2 (saída)", "a": 1}], [{"s": 0, "n": 5, "i": [2, [2, "c"]], "l": "arquivo 3"}]],
      "stack": "fundeUma ← main"
    },
    {
      "line": 13,
      "caption": "As duas runs saíram dos arquivos de entrada. A run nova tem tamanho 3 e vai para o arquivo 2.",
      "vars": {"tamanho": 3},
      "rows": [[{"s": 0, "n": 5, "i": [], "l": "arquivo 1"}], [{"s": 0, "n": 5, "i": [3], "l": "arquivo 2 (saída)", "a": 1}], [{"s": 0, "n": 5, "i": [2], "l": "arquivo 3"}]],
      "stack": "fundeUma ← main"
    },
    {
      "line": 26,
      "caption": "O arquivo 1 esvaziou. Ele não precisa ser copiado nem apagado: na próxima fase ele vira a saída.",
      "vars": {"fase": 2},
      "rows": [[{"s": 0, "n": 5, "i": [], "l": "arquivo 1", "a": 1}], [{"s": 0, "n": 5, "i": [3, 3], "l": "arquivo 2"}], [{"s": 0, "n": 5, "i": [2], "l": "arquivo 3"}]],
      "stack": "main"
    },
    {
      "line": 24,
      "caption": "Fase 3: lemos dos arquivos 2 e 3 e gravamos no arquivo 1. Vamos juntar 1 par de runs, até o menor dos dois arquivos esvaziar.",
      "vars": {"fase": 3, "vezes": 1},
      "rows": [[{"s": 0, "n": 5, "i": [], "l": "arquivo 1 (saída)", "a": 1}], [{"s": 0, "n": 5, "i": [3, 3], "l": "arquivo 2"}], [{"s": 0, "n": 5, "i": [2], "l": "arquivo 3"}]],
      "stack": "main"
    },
    {
      "line": 10,
      "caption": "Pegamos a última run do arquivo 2 (tamanho 3) e a última do arquivo 3 (tamanho 2). Vamos somar os tamanhos.",
      "vars": {},
      "rows": [[{"s": 0, "n": 5, "i": [], "l": "arquivo 1 (saída)", "a": 1}], [{"s": 0, "n": 5, "i": [3, [3, "c"]], "l": "arquivo 2"}], [{"s": 0, "n": 5, "i": [[2, "c"]], "l": "arquivo 3"}]],
      "stack": "fundeUma ← main"
    },
    {
      "line": 13,
      "caption": "As duas runs saíram dos arquivos de entrada. A run nova tem tamanho 5 e vai para o arquivo 1.",
      "vars": {"tamanho": 5},
      "rows": [[{"s": 0, "n": 5, "i": [], "l": "arquivo 1 (saída)", "a": 1}], [{"s": 0, "n": 5, "i": [3], "l": "arquivo 2"}], [{"s": 0, "n": 5, "i": [], "l": "arquivo 3"}]],
      "stack": "fundeUma ← main"
    },
    {
      "line": 26,
      "caption": "O arquivo 3 esvaziou. Ele não precisa ser copiado nem apagado: na próxima fase ele vira a saída.",
      "vars": {"fase": 3},
      "rows": [[{"s": 0, "n": 5, "i": [5], "l": "arquivo 1"}], [{"s": 0, "n": 5, "i": [3], "l": "arquivo 2"}], [{"s": 0, "n": 5, "i": [], "l": "arquivo 3", "a": 1}]],
      "stack": "main"
    },
    {
      "line": 24,
      "caption": "Fase 4: lemos dos arquivos 1 e 2 e gravamos no arquivo 3. Vamos juntar 1 par de runs, até o menor dos dois arquivos esvaziar.",
      "vars": {"fase": 4, "vezes": 1},
      "rows": [[{"s": 0, "n": 5, "i": [5], "l": "arquivo 1"}], [{"s": 0, "n": 5, "i": [3], "l": "arquivo 2"}], [{"s": 0, "n": 5, "i": [], "l": "arquivo 3 (saída)", "a": 1}]],
      "stack": "main"
    },
    {
      "line": 10,
      "caption": "Pegamos a última run do arquivo 1 (tamanho 5) e a última do arquivo 2 (tamanho 3). Vamos somar os tamanhos.",
      "vars": {},
      "rows": [[{"s": 0, "n": 5, "i": [[5, "c"]], "l": "arquivo 1"}], [{"s": 0, "n": 5, "i": [[3, "c"]], "l": "arquivo 2"}], [{"s": 0, "n": 5, "i": [], "l": "arquivo 3 (saída)", "a": 1}]],
      "stack": "fundeUma ← main"
    },
    {
      "line": 13,
      "caption": "As duas runs saíram dos arquivos de entrada. A run nova tem tamanho 8 e vai para o arquivo 3.",
      "vars": {"tamanho": 8},
      "rows": [[{"s": 0, "n": 5, "i": [], "l": "arquivo 1"}], [{"s": 0, "n": 5, "i": [], "l": "arquivo 2"}], [{"s": 0, "n": 5, "i": [], "l": "arquivo 3 (saída)", "a": 1}]],
      "stack": "fundeUma ← main"
    },
    {
      "line": 26,
      "caption": "O arquivo 1 esvaziou. Ele não precisa ser copiado nem apagado: na próxima fase ele vira a saída.",
      "vars": {"fase": 4},
      "rows": [[{"s": 0, "n": 5, "i": [], "l": "arquivo 1", "a": 1}], [{"s": 0, "n": 5, "i": [], "l": "arquivo 2"}], [{"s": 0, "n": 5, "i": [8], "l": "arquivo 3"}]],
      "stack": "main"
    },
    {
      "line": 28,
      "caption": "Sobrou uma única run, de tamanho 8, no arquivo 3. É o arquivo ordenado! Foram 4 fases, sempre com 3 arquivos.",
      "vars": {"fase": 4},
      "rows": [[{"s": 0, "n": 5, "i": [], "l": "arquivo 1"}], [{"s": 0, "n": 5, "i": [], "l": "arquivo 2"}], [{"s": 0, "n": 5, "i": [[8, "p"]], "l": "arquivo 3", "a": 1}]],
      "stack": "main"
    }
  ]
}
```

Se preferir ler o programa inteiro, com uma explicação em cada linha, passe o mouse (ou toque) sobre as linhas abaixo:

```explicado c
#include <stdio.h> @@ Para usar o `printf`.

#define MAX 16 @@ Número máximo de runs que cada arquivo pode guardar.

int run[3][MAX]; @@ `run[f][i]` é o tamanho da `i`-ésima run do arquivo `f` (em runs iniciais). São 3 arquivos.
int qtd[3]; @@ Quantas runs cada arquivo tem agora.

/* junta a última run de a com a última run de b em uma run maior, gravada em saida */ @@ Comentário: junta duas runs em uma run maior.
void fundeUma(int a, int b, int saida) { @@ Junta a última run de `a` com a de `b` e grava em `saida`.
    int tamanho = run[a][qtd[a] - 1] + run[b][qtd[b] - 1]; @@ O tamanho da run nova é a soma dos tamanhos das duas que foram juntadas.
    qtd[a]--; @@ A run de `a` foi consumida.
    qtd[b]--; @@ A run de `b` também.
    run[saida][qtd[saida]++] = tamanho; @@ A run maior é gravada no arquivo de saída.
} @@ Fim da função `fundeUma`.

int main(void) { @@ Início do programa.
    int saida = 2, fase = 0; @@ O arquivo 2 começa vazio e é a saída; `fase` conta as fases.
    for (int i = 0; i < 5; i++) run[0][qtd[0]++] = 1; @@ Distribuição de Fibonacci: 5 runs de tamanho 1 no arquivo 0...
    for (int i = 0; i < 3; i++) run[1][qtd[1]++] = 1; @@ ...e 3 runs de tamanho 1 no arquivo 1.
    while (qtd[0] + qtd[1] + qtd[2] > 1) { @@ Repete enquanto houver mais de uma run no total.
        int a = (saida + 1) % 3, b = (saida + 2) % 3; @@ `a` e `b` são os dois arquivos que **não** são a saída.
        int vezes = qtd[a] < qtd[b] ? qtd[a] : qtd[b]; @@ Quantas junções fazer: até o arquivo menor esvaziar.
        fase++; @@ Começou uma nova fase.
        for (int i = 0; i < vezes; i++) @@ Faz todas as junções da fase.
            fundeUma(a, b, saida); @@ Junta um par de runs, gravando o resultado na saída.
        saida = qtd[a] == 0 ? a : b; @@ Quem esvaziou vira a saída da próxima fase.
    } @@ Fim do `while`.
    printf("fases: %d\n", fase); @@ Mostra quantas fases foram necessárias.
    return 0; @@ Termina o programa sem erro.
} @@ Fim do `main`.
```

Ao executar, o programa escreve na tela:

```text
fases: 4
```

## Teste rápido

```quiz
{
  "question": "Foram gerados k = 100 arquivos ordenados. Se cada passada intercala p = 10 arquivos de uma vez, quantas passadas de intercalação são necessárias?",
  "options": [
    { "text": "1", "correct": false },
    { "text": "2", "correct": true },
    { "text": "7", "correct": false },
    { "text": "10", "correct": false }
  ],
  "correctFeedback": "✅ Correto! 100 arquivos viram 10 na primeira passada e 1 na segunda: ⌈log₁₀ 100⌉ = 2.",
  "incorrectFeedback": "❌ Ainda não. Cada passada divide a quantidade de arquivos por 10: 100 → 10 → 1."
}
```

```quiz
{
  "question": "O que há de característico na intercalação polifásica?",
  "options": [
    { "text": "Ela usa p+1 arquivos e o arquivo de entrada que esvazia vira a próxima saída", "correct": true },
    { "text": "Ela usa 2p arquivos, metade de entrada e metade de saída o tempo todo", "correct": false },
    { "text": "Ela ordena o arquivo inteiro na memória e dispensa arquivos auxiliares", "correct": false }
  ],
  "correctFeedback": "✅ Correto! Os papéis dos arquivos vão mudando conforme eles esvaziam, e as runs são distribuídas inicialmente seguindo números de Fibonacci.",
  "incorrectFeedback": "❌ Ainda não. A balanceada usa 2p arquivos. A polifásica usa p+1 e reaproveita como saída o arquivo que acabou de esvaziar."
}
```

