## Objetivos de aprendizagem

- Descrever **pratos, trilhas, setores e cilindros**.
- Explicar as **três partes do custo** de um acesso ao disco.
- Calcular o **fator de blocagem** e a **sobra** de cada bloco.
- Comparar a organização **espalhada** e a **não espalhada**.

## O disco por dentro

- Um disco é uma pilha de **pratos**. Cada prato tem **trilhas** (círculos), divididas em **setores**.
- As trilhas de mesmo número, em todos os pratos, formam um **cilindro**.
- O sistema lê e escreve **blocos** inteiros, mesmo que você peça só 1 byte.

```disco
{
  "title": "Dentro do disco",
  "dica": "Clique em um setor distante e, depois, no setor ao lado do que você leu. Compare os custos."
}
```

### Os três custos de um acesso

1. **Seek**: mover a cabeça até a trilha certa.
2. **Latência rotacional**: esperar o setor girar até a cabeça.
3. **Transferência**: ler os bytes de fato.

> O seek e a latência são os mais caros. **Ler em sequência é muito mais rápido do que pular de lugar em lugar.** Os SSDs não têm seek mecânico, mas também leem em blocos e são bem mais lentos que a RAM.

## Buffers

Um **buffer** é uma área da RAM que guarda um bloco inteiro lido do disco. Quando o programa pede o registro seguinte, ele muitas vezes **já está no buffer** e não precisa ir ao disco de novo. Gravar funciona ao contrário: os registros se acumulam no buffer e o bloco é escrito de uma vez.

Clique em **Executar** e conte os acessos ao disco: são 10 registros, mas só 3 idas ao disco.

```codigo
{
  "title": "Buffer e blocagem passo a passo",
  "code": [
    "#include <stdio.h>",
    "",
    "#define BFR 4                      /* fator de blocagem: registros por bloco */",
    "",
    "struct buffer {",
    "    FILE *f;",
    "    int   registros[BFR];          /* o bloco que está na memória */",
    "    int   qtd;                     /* quantos registros o bloco tem */",
    "    int   pos;                     /* próximo registro a entregar */",
    "    int   acessos;                 /* quantas vezes fomos ao disco */",
    "};",
    "",
    "/* entrega o próximo registro; só vai ao disco quando o buffer acaba */",
    "int lerRegistro(struct buffer *b, int *registro) {",
    "    if (b->pos == b->qtd) {",
    "        b->qtd = (int)fread(b->registros, sizeof(int), BFR, b->f);",
    "        b->pos = 0;",
    "        if (b->qtd == 0) {",
    "            return 0;",
    "        }",
    "        b->acessos++;",
    "    }",
    "    *registro = b->registros[b->pos++];",
    "    return 1;",
    "}",
    "",
    "int main(void) {",
    "    FILE *f = fopen(\"numeros.dat\", \"w+b\");",
    "    for (int i = 1; i <= 10; i++) {",
    "        fwrite(&i, sizeof(i), 1, f);",
    "    }",
    "    rewind(f);",
    "    struct buffer b = {f, {0}, 0, 0, 0};",
    "    int r, lidos = 0;",
    "    while (lerRegistro(&b, &r)) {",
    "        lidos++;",
    "    }",
    "    printf(\"%d registros lidos com %d acessos ao disco\\n\", lidos, b.acessos);",
    "    fclose(f);",
    "    return 0;",
    "}"
  ],
  "steps": [
    {
      "line": 35,
      "caption": "O arquivo tem 10 registros (os números de 1 a 10). O disco entrega blocos de 4 registros, porque o fator de blocagem é 4. O buffer é uma caixa na memória que guarda um bloco inteiro.",
      "vars": {},
      "rows": [[{"s": 0, "n": 4, "l": "bloco 0", "i": [[1, "", 1], [2, "", 2], [3, "", 3], [4, "", 4]]}, {"s": 4, "n": 4, "l": "bloco 1", "i": [[5, "", 5], [6, "", 6], [7, "", 7], [8, "", 8]]}, {"s": 8, "n": 2, "l": "bloco 2", "i": [[9, "", 9], [10, "", 10]]}], [{"s": 0, "n": 4, "i": [["·", "g", 0], ["·", "g", 0], ["·", "g", 0], ["·", "g", 0]], "l": "buffer (na memória)"}]],
      "stack": "main"
    },
    {
      "line": 15,
      "caption": "O programa pede o primeiro registro, mas o buffer está vazio. Precisamos ir ao disco.",
      "vars": {"pos": 0, "qtd": 0, "acessos ao disco": 0},
      "rows": [[{"s": 0, "n": 4, "l": "bloco 0", "i": [[1, "", 1], [2, "", 2], [3, "", 3], [4, "", 4]]}, {"s": 4, "n": 4, "l": "bloco 1", "i": [[5, "", 5], [6, "", 6], [7, "", 7], [8, "", 8]]}, {"s": 8, "n": 2, "l": "bloco 2", "i": [[9, "", 9], [10, "", 10]]}], [{"s": 0, "n": 4, "i": [["·", "g", 0], ["·", "g", 0], ["·", "g", 0], ["·", "g", 0]], "l": "buffer (na memória)"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 22,
      "caption": "Acesso ao disco número 1: o bloco inteiro (4 registros) foi copiado para o buffer. Foi uma ida ao disco para vários registros.",
      "vars": {"acessos ao disco": 1},
      "rows": [[{"s": 0, "n": 4, "l": "bloco 0", "i": [[1, "", 1], [2, "", 2], [3, "", 3], [4, "", 4]], "a": 1}, {"s": 4, "n": 4, "l": "bloco 1", "i": [[5, "", 5], [6, "", 6], [7, "", 7], [8, "", 8]]}, {"s": 8, "n": 2, "l": "bloco 2", "i": [[9, "", 9], [10, "", 10]]}], [{"s": 0, "n": 4, "i": [[1, "", 1], [2, "", 2], [3, "", 3], [4, "", 4]], "l": "buffer (na memória)"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 23,
      "caption": "Entregamos o registro 1 ao programa e avançamos a posição do buffer.",
      "vars": {"pos": 0, "qtd": 4, "acessos ao disco": 1},
      "rows": [[{"s": 0, "n": 4, "l": "bloco 0", "i": [[1, "p", 1], [2, "", 2], [3, "", 3], [4, "", 4]]}, {"s": 4, "n": 4, "l": "bloco 1", "i": [[5, "", 5], [6, "", 6], [7, "", 7], [8, "", 8]]}, {"s": 8, "n": 2, "l": "bloco 2", "i": [[9, "", 9], [10, "", 10]]}], [{"s": 0, "n": 4, "i": [[1, "c", 1], [2, "", 2], [3, "", 3], [4, "", 4]], "l": "buffer (na memória)"}], [{"i": [[1, "p", 1]], "l": "último registro entregue"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 15,
      "caption": "O programa pede o próximo registro. O buffer ainda tem o registro da posição 1, então não precisamos ir ao disco.",
      "vars": {"pos": 1, "qtd": 4, "acessos ao disco": 1},
      "rows": [[{"s": 0, "n": 4, "l": "bloco 0", "i": [[1, "", 1], [2, "", 2], [3, "", 3], [4, "", 4]]}, {"s": 4, "n": 4, "l": "bloco 1", "i": [[5, "", 5], [6, "", 6], [7, "", 7], [8, "", 8]]}, {"s": 8, "n": 2, "l": "bloco 2", "i": [[9, "", 9], [10, "", 10]]}], [{"s": 0, "n": 4, "i": [[1, "", 1], [2, "c", 2], [3, "", 3], [4, "", 4]], "l": "buffer (na memória)"}], [{"i": [[1, "", 1]], "l": "último registro entregue"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 23,
      "caption": "Entregamos o registro 2 ao programa e avançamos a posição do buffer.",
      "vars": {"pos": 1, "qtd": 4, "acessos ao disco": 1},
      "rows": [[{"s": 0, "n": 4, "l": "bloco 0", "i": [[1, "", 1], [2, "p", 2], [3, "", 3], [4, "", 4]]}, {"s": 4, "n": 4, "l": "bloco 1", "i": [[5, "", 5], [6, "", 6], [7, "", 7], [8, "", 8]]}, {"s": 8, "n": 2, "l": "bloco 2", "i": [[9, "", 9], [10, "", 10]]}], [{"s": 0, "n": 4, "i": [[1, "", 1], [2, "c", 2], [3, "", 3], [4, "", 4]], "l": "buffer (na memória)"}], [{"i": [[2, "p", 2]], "l": "último registro entregue"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 15,
      "caption": "O programa pede o próximo registro. O buffer ainda tem o registro da posição 2, então não precisamos ir ao disco.",
      "vars": {"pos": 2, "qtd": 4, "acessos ao disco": 1},
      "rows": [[{"s": 0, "n": 4, "l": "bloco 0", "i": [[1, "", 1], [2, "", 2], [3, "", 3], [4, "", 4]]}, {"s": 4, "n": 4, "l": "bloco 1", "i": [[5, "", 5], [6, "", 6], [7, "", 7], [8, "", 8]]}, {"s": 8, "n": 2, "l": "bloco 2", "i": [[9, "", 9], [10, "", 10]]}], [{"s": 0, "n": 4, "i": [[1, "", 1], [2, "", 2], [3, "c", 3], [4, "", 4]], "l": "buffer (na memória)"}], [{"i": [[2, "", 2]], "l": "último registro entregue"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 23,
      "caption": "Entregamos o registro 3 ao programa e avançamos a posição do buffer.",
      "vars": {"pos": 2, "qtd": 4, "acessos ao disco": 1},
      "rows": [[{"s": 0, "n": 4, "l": "bloco 0", "i": [[1, "", 1], [2, "", 2], [3, "p", 3], [4, "", 4]]}, {"s": 4, "n": 4, "l": "bloco 1", "i": [[5, "", 5], [6, "", 6], [7, "", 7], [8, "", 8]]}, {"s": 8, "n": 2, "l": "bloco 2", "i": [[9, "", 9], [10, "", 10]]}], [{"s": 0, "n": 4, "i": [[1, "", 1], [2, "", 2], [3, "c", 3], [4, "", 4]], "l": "buffer (na memória)"}], [{"i": [[3, "p", 3]], "l": "último registro entregue"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 15,
      "caption": "O programa pede o próximo registro. O buffer ainda tem o registro da posição 3, então não precisamos ir ao disco.",
      "vars": {"pos": 3, "qtd": 4, "acessos ao disco": 1},
      "rows": [[{"s": 0, "n": 4, "l": "bloco 0", "i": [[1, "", 1], [2, "", 2], [3, "", 3], [4, "", 4]]}, {"s": 4, "n": 4, "l": "bloco 1", "i": [[5, "", 5], [6, "", 6], [7, "", 7], [8, "", 8]]}, {"s": 8, "n": 2, "l": "bloco 2", "i": [[9, "", 9], [10, "", 10]]}], [{"s": 0, "n": 4, "i": [[1, "", 1], [2, "", 2], [3, "", 3], [4, "c", 4]], "l": "buffer (na memória)"}], [{"i": [[3, "", 3]], "l": "último registro entregue"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 23,
      "caption": "Entregamos o registro 4 ao programa e avançamos a posição do buffer.",
      "vars": {"pos": 3, "qtd": 4, "acessos ao disco": 1},
      "rows": [[{"s": 0, "n": 4, "l": "bloco 0", "i": [[1, "", 1], [2, "", 2], [3, "", 3], [4, "p", 4]]}, {"s": 4, "n": 4, "l": "bloco 1", "i": [[5, "", 5], [6, "", 6], [7, "", 7], [8, "", 8]]}, {"s": 8, "n": 2, "l": "bloco 2", "i": [[9, "", 9], [10, "", 10]]}], [{"s": 0, "n": 4, "i": [[1, "", 1], [2, "", 2], [3, "", 3], [4, "c", 4]], "l": "buffer (na memória)"}], [{"i": [[4, "p", 4]], "l": "último registro entregue"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 15,
      "caption": "O programa pede um registro, mas já usamos os 4 registros do buffer. Precisamos buscar o próximo bloco no disco.",
      "vars": {"pos": 4, "qtd": 4, "acessos ao disco": 1},
      "rows": [[{"s": 0, "n": 4, "l": "bloco 0", "i": [[1, "", 1], [2, "", 2], [3, "", 3], [4, "", 4]]}, {"s": 4, "n": 4, "l": "bloco 1", "i": [[5, "", 5], [6, "", 6], [7, "", 7], [8, "", 8]]}, {"s": 8, "n": 2, "l": "bloco 2", "i": [[9, "", 9], [10, "", 10]]}], [{"s": 0, "n": 4, "i": [[1, "", 1], [2, "", 2], [3, "", 3], [4, "", 4]], "l": "buffer (na memória)"}], [{"i": [[4, "", 4]], "l": "último registro entregue"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 22,
      "caption": "Acesso ao disco número 2: o bloco inteiro (4 registros) foi copiado para o buffer. Foi uma ida ao disco para vários registros.",
      "vars": {"acessos ao disco": 2},
      "rows": [[{"s": 0, "n": 4, "l": "bloco 0", "i": [[1, "", 1], [2, "", 2], [3, "", 3], [4, "", 4]]}, {"s": 4, "n": 4, "l": "bloco 1", "i": [[5, "", 5], [6, "", 6], [7, "", 7], [8, "", 8]], "a": 1}, {"s": 8, "n": 2, "l": "bloco 2", "i": [[9, "", 9], [10, "", 10]]}], [{"s": 0, "n": 4, "i": [[5, "", 5], [6, "", 6], [7, "", 7], [8, "", 8]], "l": "buffer (na memória)"}], [{"i": [[4, "", 4]], "l": "último registro entregue"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 23,
      "caption": "Entregamos o registro 5 ao programa e avançamos a posição do buffer.",
      "vars": {"pos": 0, "qtd": 4, "acessos ao disco": 2},
      "rows": [[{"s": 0, "n": 4, "l": "bloco 0", "i": [[1, "", 1], [2, "", 2], [3, "", 3], [4, "", 4]]}, {"s": 4, "n": 4, "l": "bloco 1", "i": [[5, "p", 5], [6, "", 6], [7, "", 7], [8, "", 8]]}, {"s": 8, "n": 2, "l": "bloco 2", "i": [[9, "", 9], [10, "", 10]]}], [{"s": 0, "n": 4, "i": [[5, "c", 5], [6, "", 6], [7, "", 7], [8, "", 8]], "l": "buffer (na memória)"}], [{"i": [[5, "p", 5]], "l": "último registro entregue"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 15,
      "caption": "O programa pede o próximo registro. O buffer ainda tem o registro da posição 1, então não precisamos ir ao disco.",
      "vars": {"pos": 1, "qtd": 4, "acessos ao disco": 2},
      "rows": [[{"s": 0, "n": 4, "l": "bloco 0", "i": [[1, "", 1], [2, "", 2], [3, "", 3], [4, "", 4]]}, {"s": 4, "n": 4, "l": "bloco 1", "i": [[5, "", 5], [6, "", 6], [7, "", 7], [8, "", 8]]}, {"s": 8, "n": 2, "l": "bloco 2", "i": [[9, "", 9], [10, "", 10]]}], [{"s": 0, "n": 4, "i": [[5, "", 5], [6, "c", 6], [7, "", 7], [8, "", 8]], "l": "buffer (na memória)"}], [{"i": [[5, "", 5]], "l": "último registro entregue"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 23,
      "caption": "Entregamos o registro 6 ao programa e avançamos a posição do buffer.",
      "vars": {"pos": 1, "qtd": 4, "acessos ao disco": 2},
      "rows": [[{"s": 0, "n": 4, "l": "bloco 0", "i": [[1, "", 1], [2, "", 2], [3, "", 3], [4, "", 4]]}, {"s": 4, "n": 4, "l": "bloco 1", "i": [[5, "", 5], [6, "p", 6], [7, "", 7], [8, "", 8]]}, {"s": 8, "n": 2, "l": "bloco 2", "i": [[9, "", 9], [10, "", 10]]}], [{"s": 0, "n": 4, "i": [[5, "", 5], [6, "c", 6], [7, "", 7], [8, "", 8]], "l": "buffer (na memória)"}], [{"i": [[6, "p", 6]], "l": "último registro entregue"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 15,
      "caption": "O programa pede o próximo registro. O buffer ainda tem o registro da posição 2, então não precisamos ir ao disco.",
      "vars": {"pos": 2, "qtd": 4, "acessos ao disco": 2},
      "rows": [[{"s": 0, "n": 4, "l": "bloco 0", "i": [[1, "", 1], [2, "", 2], [3, "", 3], [4, "", 4]]}, {"s": 4, "n": 4, "l": "bloco 1", "i": [[5, "", 5], [6, "", 6], [7, "", 7], [8, "", 8]]}, {"s": 8, "n": 2, "l": "bloco 2", "i": [[9, "", 9], [10, "", 10]]}], [{"s": 0, "n": 4, "i": [[5, "", 5], [6, "", 6], [7, "c", 7], [8, "", 8]], "l": "buffer (na memória)"}], [{"i": [[6, "", 6]], "l": "último registro entregue"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 23,
      "caption": "Entregamos o registro 7 ao programa e avançamos a posição do buffer.",
      "vars": {"pos": 2, "qtd": 4, "acessos ao disco": 2},
      "rows": [[{"s": 0, "n": 4, "l": "bloco 0", "i": [[1, "", 1], [2, "", 2], [3, "", 3], [4, "", 4]]}, {"s": 4, "n": 4, "l": "bloco 1", "i": [[5, "", 5], [6, "", 6], [7, "p", 7], [8, "", 8]]}, {"s": 8, "n": 2, "l": "bloco 2", "i": [[9, "", 9], [10, "", 10]]}], [{"s": 0, "n": 4, "i": [[5, "", 5], [6, "", 6], [7, "c", 7], [8, "", 8]], "l": "buffer (na memória)"}], [{"i": [[7, "p", 7]], "l": "último registro entregue"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 15,
      "caption": "O programa pede o próximo registro. O buffer ainda tem o registro da posição 3, então não precisamos ir ao disco.",
      "vars": {"pos": 3, "qtd": 4, "acessos ao disco": 2},
      "rows": [[{"s": 0, "n": 4, "l": "bloco 0", "i": [[1, "", 1], [2, "", 2], [3, "", 3], [4, "", 4]]}, {"s": 4, "n": 4, "l": "bloco 1", "i": [[5, "", 5], [6, "", 6], [7, "", 7], [8, "", 8]]}, {"s": 8, "n": 2, "l": "bloco 2", "i": [[9, "", 9], [10, "", 10]]}], [{"s": 0, "n": 4, "i": [[5, "", 5], [6, "", 6], [7, "", 7], [8, "c", 8]], "l": "buffer (na memória)"}], [{"i": [[7, "", 7]], "l": "último registro entregue"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 23,
      "caption": "Entregamos o registro 8 ao programa e avançamos a posição do buffer.",
      "vars": {"pos": 3, "qtd": 4, "acessos ao disco": 2},
      "rows": [[{"s": 0, "n": 4, "l": "bloco 0", "i": [[1, "", 1], [2, "", 2], [3, "", 3], [4, "", 4]]}, {"s": 4, "n": 4, "l": "bloco 1", "i": [[5, "", 5], [6, "", 6], [7, "", 7], [8, "p", 8]]}, {"s": 8, "n": 2, "l": "bloco 2", "i": [[9, "", 9], [10, "", 10]]}], [{"s": 0, "n": 4, "i": [[5, "", 5], [6, "", 6], [7, "", 7], [8, "c", 8]], "l": "buffer (na memória)"}], [{"i": [[8, "p", 8]], "l": "último registro entregue"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 15,
      "caption": "O programa pede um registro, mas já usamos os 4 registros do buffer. Precisamos buscar o próximo bloco no disco.",
      "vars": {"pos": 4, "qtd": 4, "acessos ao disco": 2},
      "rows": [[{"s": 0, "n": 4, "l": "bloco 0", "i": [[1, "", 1], [2, "", 2], [3, "", 3], [4, "", 4]]}, {"s": 4, "n": 4, "l": "bloco 1", "i": [[5, "", 5], [6, "", 6], [7, "", 7], [8, "", 8]]}, {"s": 8, "n": 2, "l": "bloco 2", "i": [[9, "", 9], [10, "", 10]]}], [{"s": 0, "n": 4, "i": [[5, "", 5], [6, "", 6], [7, "", 7], [8, "", 8]], "l": "buffer (na memória)"}], [{"i": [[8, "", 8]], "l": "último registro entregue"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 22,
      "caption": "Acesso ao disco número 3: o bloco inteiro (2 registros) foi copiado para o buffer. Foi uma ida ao disco para vários registros.",
      "vars": {"acessos ao disco": 3},
      "rows": [[{"s": 0, "n": 4, "l": "bloco 0", "i": [[1, "", 1], [2, "", 2], [3, "", 3], [4, "", 4]]}, {"s": 4, "n": 4, "l": "bloco 1", "i": [[5, "", 5], [6, "", 6], [7, "", 7], [8, "", 8]]}, {"s": 8, "n": 2, "l": "bloco 2", "i": [[9, "", 9], [10, "", 10]], "a": 1}], [{"s": 0, "n": 4, "i": [[9, "", 9], [10, "", 10], ["·", "g", 0], ["·", "g", 0]], "l": "buffer (na memória)"}], [{"i": [[8, "", 8]], "l": "último registro entregue"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 23,
      "caption": "Entregamos o registro 9 ao programa e avançamos a posição do buffer.",
      "vars": {"pos": 0, "qtd": 2, "acessos ao disco": 3},
      "rows": [[{"s": 0, "n": 4, "l": "bloco 0", "i": [[1, "", 1], [2, "", 2], [3, "", 3], [4, "", 4]]}, {"s": 4, "n": 4, "l": "bloco 1", "i": [[5, "", 5], [6, "", 6], [7, "", 7], [8, "", 8]]}, {"s": 8, "n": 2, "l": "bloco 2", "i": [[9, "p", 9], [10, "", 10]]}], [{"s": 0, "n": 4, "i": [[9, "c", 9], [10, "", 10], ["·", "g", 0], ["·", "g", 0]], "l": "buffer (na memória)"}], [{"i": [[9, "p", 9]], "l": "último registro entregue"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 15,
      "caption": "O programa pede o próximo registro. O buffer ainda tem o registro da posição 1, então não precisamos ir ao disco.",
      "vars": {"pos": 1, "qtd": 2, "acessos ao disco": 3},
      "rows": [[{"s": 0, "n": 4, "l": "bloco 0", "i": [[1, "", 1], [2, "", 2], [3, "", 3], [4, "", 4]]}, {"s": 4, "n": 4, "l": "bloco 1", "i": [[5, "", 5], [6, "", 6], [7, "", 7], [8, "", 8]]}, {"s": 8, "n": 2, "l": "bloco 2", "i": [[9, "", 9], [10, "", 10]]}], [{"s": 0, "n": 4, "i": [[9, "", 9], [10, "c", 10], ["·", "g", 0], ["·", "g", 0]], "l": "buffer (na memória)"}], [{"i": [[9, "", 9]], "l": "último registro entregue"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 23,
      "caption": "Entregamos o registro 10 ao programa e avançamos a posição do buffer.",
      "vars": {"pos": 1, "qtd": 2, "acessos ao disco": 3},
      "rows": [[{"s": 0, "n": 4, "l": "bloco 0", "i": [[1, "", 1], [2, "", 2], [3, "", 3], [4, "", 4]]}, {"s": 4, "n": 4, "l": "bloco 1", "i": [[5, "", 5], [6, "", 6], [7, "", 7], [8, "", 8]]}, {"s": 8, "n": 2, "l": "bloco 2", "i": [[9, "", 9], [10, "p", 10]]}], [{"s": 0, "n": 4, "i": [[9, "", 9], [10, "c", 10], ["·", "g", 0], ["·", "g", 0]], "l": "buffer (na memória)"}], [{"i": [[10, "p", 10]], "l": "último registro entregue"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 15,
      "caption": "O programa pede um registro, mas já usamos os 2 registros do buffer. Precisamos buscar o próximo bloco no disco.",
      "vars": {"pos": 2, "qtd": 2, "acessos ao disco": 3},
      "rows": [[{"s": 0, "n": 4, "l": "bloco 0", "i": [[1, "", 1], [2, "", 2], [3, "", 3], [4, "", 4]]}, {"s": 4, "n": 4, "l": "bloco 1", "i": [[5, "", 5], [6, "", 6], [7, "", 7], [8, "", 8]]}, {"s": 8, "n": 2, "l": "bloco 2", "i": [[9, "", 9], [10, "", 10]]}], [{"s": 0, "n": 4, "i": [[9, "", 9], [10, "", 10], ["·", "g", 0], ["·", "g", 0]], "l": "buffer (na memória)"}], [{"i": [[10, "", 10]], "l": "último registro entregue"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 19,
      "caption": "O arquivo acabou: o fread não trouxe nenhum registro. A função devolve 0 e o laço termina.",
      "vars": {"acessos ao disco": 3},
      "rows": [[{"s": 0, "n": 4, "l": "bloco 0", "i": [[1, "", 1], [2, "", 2], [3, "", 3], [4, "", 4]]}, {"s": 4, "n": 4, "l": "bloco 1", "i": [[5, "", 5], [6, "", 6], [7, "", 7], [8, "", 8]]}, {"s": 8, "n": 2, "l": "bloco 2", "i": [[9, "", 9], [10, "", 10]]}], [{"s": 0, "n": 4, "i": [["·", "g", 0], ["·", "g", 0], ["·", "g", 0], ["·", "g", 0]], "l": "buffer (na memória)"}], [{"i": [[10, "", 10]], "l": "último registro entregue"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 38,
      "caption": "Pronto: 10 registros lidos com só 3 acessos ao disco. Sem buffer, teríamos feito 10 acessos, um para cada registro.",
      "vars": {"acessos ao disco": 3},
      "rows": [[{"s": 0, "n": 4, "l": "bloco 0", "i": [[1, "", 1], [2, "", 2], [3, "", 3], [4, "", 4]]}, {"s": 4, "n": 4, "l": "bloco 1", "i": [[5, "", 5], [6, "", 6], [7, "", 7], [8, "", 8]]}, {"s": 8, "n": 2, "l": "bloco 2", "i": [[9, "", 9], [10, "", 10]]}], [{"s": 0, "n": 4, "i": [["·", "g", 0], ["·", "g", 0], ["·", "g", 0], ["·", "g", 0]], "l": "buffer (na memória)"}], [{"i": [[10, "", 10]], "l": "último registro entregue"}]],
      "stack": "main"
    }
  ]
}
```

## Blocagem: vários registros por bloco

Seja `B` o tamanho do bloco e `R` o do registro (`B ≥ R`).

- **Fator de blocagem**: `bfr = ⌊B / R⌋` registros inteiros por bloco.
- **Sobra** em cada bloco: `B − bfr × R` bytes.

Mexa nos tamanhos e alterne entre as duas organizações:

```blocos
{
  "title": "Blocagem na prática",
  "dica": "Aumente o registro até ele não caber no bloco. Depois, mude para a organização espalhada.",
  "bloco": 300,
  "registro": 70,
  "registros": 8,
  "espalhada": false
}
```

- **Não espalhada** (*unspanned*): nenhum registro atravessa o limite do bloco. É simples, mas a **sobra se perde**. É a mais usada com registros de tamanho fixo.
- **Espalhada** (*spanned*): usa a sobra, guardando parte do registro em um bloco e o resto em outro (com um ponteiro). É **obrigatória** quando o registro é maior que o bloco.

```desafio
{
  "tipo": "classificar",
  "title": "Espalhada ou não espalhada?",
  "opcoes": [
    "Espalhada",
    "Não espalhada"
  ],
  "itens": [
    {
      "texto": "É obrigatória quando o registro é maior que o bloco",
      "resposta": 0
    },
    {
      "texto": "Nenhum registro atravessa o limite de um bloco",
      "resposta": 1
    },
    {
      "texto": "Aproveita a sobra do fim de cada bloco",
      "resposta": 0
    },
    {
      "texto": "Mais simples de processar, mas a sobra fica sem uso",
      "resposta": 1
    }
  ],
  "resolucao": [
    "**Espalhada** aproveita o espaço, mas um registro pode custar duas leituras. **Não espalhada** é mais simples e desperdiça a sobra."
  ]
}
```

### Faça as contas

```desafio
{
  "tipo": "calculo",
  "title": "Blocagem com B = 512 e R = 71",
  "enunciado": "Blocos de **512 bytes**, registros de **71 bytes** e **10 000 registros**, na organização não espalhada.",
  "campos": [
    {
      "rotulo": "Fator de blocagem (registros por bloco)",
      "resposta": 7,
      "unidade": "registros",
      "dicas": [
        {
          "valor": 8,
          "texto": "Arredonde para baixo: só contam registros inteiros."
        }
      ]
    },
    {
      "rotulo": "Sobra em cada bloco",
      "resposta": 15,
      "unidade": "bytes",
      "dicas": [
        {
          "valor": 497,
          "texto": "497 é o que os registros ocupam. A sobra é 512 menos isso."
        }
      ]
    },
    {
      "rotulo": "Quantos blocos o arquivo ocupa?",
      "resposta": 1429,
      "unidade": "blocos",
      "dicas": [
        {
          "valor": 1428,
          "texto": "Arredonde para cima: o último bloco, mesmo incompleto, conta."
        }
      ]
    }
  ],
  "resolucao": [
    "`bfr = ⌊512 / 71⌋ = 7`. Sete registros ocupam 497 bytes, e sobram 512 − 497 = **15 bytes**.",
    "Blocos = ⌈10 000 / 7⌉ = **1 429**. Na espalhada, sem perder a sobra, seriam ⌈710 000 / 512⌉ = 1 387."
  ]
}
```

```desafio
{
  "tipo": "calculo",
  "title": "Onde está o registro de RRN 20?",
  "enunciado": "Mesmo arquivo (B = 512, R = 71, **não espalhada**, sem cabeçalho). O RRN começa em 0 e o `bfr` é 7.",
  "campos": [
    {
      "rotulo": "Em que bloco ele está? (blocos contados de 0)",
      "resposta": 2,
      "unidade": "",
      "dicas": [
        {
          "valor": 3,
          "texto": "Divida o RRN pelo bfr e arredonde para baixo: 20 ÷ 7."
        }
      ]
    },
    {
      "rotulo": "Em que byte do arquivo ele começa?",
      "resposta": 1450,
      "unidade": "byte",
      "dicas": [
        {
          "valor": 1420,
          "texto": "20 × 71 supõe registros colados. Aqui cada bloco anterior perdeu 15 bytes de sobra."
        }
      ]
    }
  ],
  "resolucao": [
    "Bloco = ⌊20 / 7⌋ = 2. Posição no bloco = 20 mod 7 = 6, ou seja, byte 6 × 71 = 426 dentro do bloco.",
    "Byte no arquivo = 2 × 512 + 426 = **1 450**. A conta RRN × R (1 420) falha porque os 2 blocos anteriores perderam 15 bytes cada."
  ]
}
```

### As mesmas contas em C

Passe o mouse (ou toque) em cada linha.

```explicado c
#include <stdio.h>

int main(void) {
    int B = 512; @@ Tamanho do bloco, em bytes.
    int R = 71; @@ Tamanho do registro, em bytes.
    int total = 10000; @@ Quantos registros o arquivo tem.

    int bfr = B / R; @@ Fator de blocagem. A divisão de inteiros já **arredonda para baixo**.
    int sobra = B - bfr * R; @@ Bytes sem uso em cada bloco (organização não espalhada).
    int blocosNao = (total + bfr - 1) / bfr; @@ Teto de `total / bfr`: o último bloco, mesmo incompleto, conta.
    int blocosEsp = (total * R + B - 1) / B; @@ Espalhada: aproveita a sobra, então basta dividir os bytes totais pelo bloco.

    printf("bfr = %d, sobra por bloco = %d bytes\n", bfr, sobra); @@ Mostra o fator de blocagem e a sobra.
    printf("blocos (nao espalhada) = %d\n", blocosNao); @@ Mostra os blocos da organização não espalhada.
    printf("blocos (espalhada)     = %d\n", blocosEsp); @@ Mostra os blocos da organização espalhada.

    int rrn = 20; @@ Onde está o registro de RRN 20?
    int bloco = rrn / bfr; @@ Número do bloco, contado a partir de 0.
    int dentro = (rrn % bfr) * R; @@ Byte dentro do bloco: posição no bloco vezes o tamanho do registro.
    printf("RRN %d: bloco %d, byte %d do bloco, byte %d do arquivo\n", rrn, bloco, dentro, bloco * B + dentro); @@ Mostra a posição do registro no bloco e no arquivo.
    return 0;
}
```

A saída do programa é:

```text
bfr = 7, sobra por bloco = 15 bytes
blocos (nao espalhada) = 1429
blocos (espalhada)     = 1387
RRN 20: bloco 2, byte 426 do bloco, byte 1450 do arquivo
```

## Teste rápido

```quiz
{
  "question": "Qual parte do custo de ler um dado do disco giratório costuma ser a MAIS cara?",
  "options": [
    { "text": "A transferência dos bytes", "correct": false },
    { "text": "O seek e a latência rotacional", "correct": true },
    { "text": "A cópia do bloco para o buffer na RAM", "correct": false }
  ],
  "correctFeedback": "✅ Correto! Mover a cabeça e esperar o setor passar custam bem mais do que transferir os bytes.",
  "incorrectFeedback": "❌ Ainda não. Depois que a cabeça está no lugar, transferir bytes é barato. O caro é o seek e a espera pela rotação."
}
```

```quiz
{
  "question": "Um bloco tem 1024 bytes e cada registro tem 200 bytes. Quantos registros inteiros cabem em um bloco (fator de blocagem)?",
  "options": [
    { "text": "4", "correct": false },
    { "text": "5", "correct": true },
    { "text": "6", "correct": false }
  ],
  "correctFeedback": "✅ Correto! bfr = piso(1024 / 200) = piso(5,12) = 5. Sobram 1024 - 1000 = 24 bytes.",
  "incorrectFeedback": "❌ Ainda não. Divida o tamanho do bloco pelo do registro e arredonde PARA BAIXO: 1024 / 200 = 5,12."
}
```
