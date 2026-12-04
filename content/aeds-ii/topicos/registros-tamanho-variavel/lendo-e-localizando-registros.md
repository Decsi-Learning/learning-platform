## Objetivos de aprendizagem

Ao final desta página, você vai conseguir:

- Ler um registro com separadores e um registro com prefixo de tamanho.
- Explicar por que não existe a conta com RRN e como o índice de offsets resolve isso.
- Percorrer o arquivo pulando registros com o prefixo.
- Descrever o que fazer quando um registro atualizado cresce.

## Conexão com a Trilha

Na página anterior vimos como marcar o fim de campos e registros. Agora vem a pergunta seguinte: como ler esses registros de volta e achar o registro n, já que a conta com o RRN do tamanho fixo não funciona mais.

### Como encontrar um registro?

Com tamanho fixo, a conta `cabeçalho + RRN × tamanho` leva direto ao registro. Com tamanho variável **essa conta não existe**, porque os registros têm tamanhos diferentes. Para achar o registro número `n` temos duas opções:

- **Percorrer o arquivo desde o início.** Com prefixo de tamanho dá para *pular*: lemos o prefixo (2 bytes) e avançamos tantos bytes quanto ele diz, sem ler os dados. Com separadores é pior, porque é preciso examinar byte por byte.
- **Manter um índice de byte offsets.** O índice guarda, para cada registro, o byte onde ele começa. É o "RRN" do mundo variável. O índice é pequeno e pode ficar na memória.

### Atualizações e remoções

Se um registro for atualizado e ficar **maior**, ele pode não caber no lugar antigo. Nesse caso gravamos o registro novo no fim do arquivo e marcamos o antigo como removido. Se ele ficar **menor**, cabe, mas sobra um pedaço de espaço.

Ao remover, o buraco deixado tem o **tamanho do registro removido**, que varia. Reaproveitar esses buracos é mais difícil do que com tamanho fixo. Esse é o assunto do tópico "Ordenação em disco e reutilização de espaço". Lá você verá os termos *first-fit*, *best-fit* e **fragmentação externa**.

## Estrutura

Veja três registros guardados com **prefixo de 2 bytes no registro e `;` entre os campos**. O número laranja no começo de cada registro é o prefixo: quantos bytes de dado vêm depois dele. O primeiro byte de cada registro (o "offset") é contado a partir do início do arquivo. Edite os textos para ver o arquivo mudar.

```leituraprefixo
{
  "title": "O arquivo de registros e a leitura com prefixo",
  "dica": "Escolha o registro a ler e clique em Próximo passo. Depois troque para Com índice de offsets e compare os contadores.",
  "registros": [
    "Ana Souza;Sistemas;Mariana",
    "Bruno Lima;Civil;Ouro Preto",
    "Carla;Minas;Itabirito"
  ],
  "alvo": 2,
  "modo": "sem"
}
```



## Código em C

Dois programas mostram como ler registros de tamanho variável. Clique em **Executar** em cada um e acompanhe a linha amarela.

### Lendo com separadores

O registro é `Ana;TI;BH#`. Os campos são separados por `;` e o registro termina com `#`. Para achar os separadores, o programa precisa **olhar cada byte**, um por um. Repare como o campo vai sendo montado, letra por letra.

```codigo
{
  "title": "Lendo um registro com separadores passo a passo",
  "code": [
    "#include <stdio.h>",
    "#include <string.h>",
    "",
    "/* Lê um registro: campos separados por ';' e registro terminado por '#'.",
    "   Devolve quantos campos leu. */",
    "int lerRegistro(FILE *f, char campos[][20]) {",
    "    int n = 0, tam = 0, c;",
    "    while ((c = fgetc(f)) != EOF) {",
    "        if (c == ';' || c == '#') {",
    "            campos[n][tam] = '\\0';",
    "            n++;",
    "            tam = 0;",
    "            if (c == '#') {",
    "                break;",
    "            }",
    "        } else {",
    "            campos[n][tam++] = (char)c;",
    "        }",
    "    }",
    "    return n;",
    "}",
    "",
    "int main(void) {",
    "    FILE *f = fopen(\"reg.txt\", \"w+\");",
    "    fputs(\"Ana;TI;BH#\", f);",
    "    rewind(f);",
    "    char campos[3][20];",
    "    int n = lerRegistro(f, campos);",
    "    for (int i = 0; i < n; i++) {",
    "        printf(\"campo %d: %s\\n\", i, campos[i]);",
    "    }",
    "    fclose(f);",
    "    return 0;",
    "}"
  ],
  "steps": [
    {
      "line": 9,
      "caption": "Lemos o byte da posição 0: 'A'. Agora o programa olha: esse byte é um separador (';' ou '#')?",
      "vars": {"n": 0, "tam": 0},
      "rows": [[{"s": 0, "n": 10, "i": [["A", "c", 5], ["n", "", 2], ["a", "", 1], [";", "", 7], ["T", "", 0], ["I", "", 1], [";", "", 7], ["B", "", 6], ["H", "", 0], ["#", "", 1]], "l": "bytes do arquivo"}], [{"i": [], "l": "campo que está sendo montado"}], [{"i": [], "l": "campos prontos"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 17,
      "caption": "'A' não é separador, então é parte do campo. Colocamos a letra no campo que está sendo montado.",
      "vars": {"n": 0, "tam": 0},
      "rows": [[{"s": 0, "n": 10, "i": [["A", "p", 5], ["n", "", 2], ["a", "", 1], [";", "", 7], ["T", "", 0], ["I", "", 1], [";", "", 7], ["B", "", 6], ["H", "", 0], ["#", "", 1]], "l": "bytes do arquivo"}], [{"i": [["A", "p", 5]], "l": "campo que está sendo montado"}], [{"i": [], "l": "campos prontos"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 9,
      "caption": "Lemos o byte da posição 1: 'n'. Agora o programa olha: esse byte é um separador (';' ou '#')?",
      "vars": {"n": 0, "tam": 1},
      "rows": [[{"s": 0, "n": 10, "i": [["A", "", 5], ["n", "c", 2], ["a", "", 1], [";", "", 7], ["T", "", 0], ["I", "", 1], [";", "", 7], ["B", "", 6], ["H", "", 0], ["#", "", 1]], "l": "bytes do arquivo"}], [{"i": [["A", "", 5]], "l": "campo que está sendo montado"}], [{"i": [], "l": "campos prontos"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 17,
      "caption": "'n' não é separador, então é parte do campo. Colocamos a letra no campo que está sendo montado.",
      "vars": {"n": 0, "tam": 1},
      "rows": [[{"s": 0, "n": 10, "i": [["A", "", 5], ["n", "p", 2], ["a", "", 1], [";", "", 7], ["T", "", 0], ["I", "", 1], [";", "", 7], ["B", "", 6], ["H", "", 0], ["#", "", 1]], "l": "bytes do arquivo"}], [{"i": [["A", "", 5], ["n", "p", 2]], "l": "campo que está sendo montado"}], [{"i": [], "l": "campos prontos"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 9,
      "caption": "Lemos o byte da posição 2: 'a'. Agora o programa olha: esse byte é um separador (';' ou '#')?",
      "vars": {"n": 0, "tam": 2},
      "rows": [[{"s": 0, "n": 10, "i": [["A", "", 5], ["n", "", 2], ["a", "c", 1], [";", "", 7], ["T", "", 0], ["I", "", 1], [";", "", 7], ["B", "", 6], ["H", "", 0], ["#", "", 1]], "l": "bytes do arquivo"}], [{"i": [["A", "", 5], ["n", "", 2]], "l": "campo que está sendo montado"}], [{"i": [], "l": "campos prontos"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 17,
      "caption": "'a' não é separador, então é parte do campo. Colocamos a letra no campo que está sendo montado.",
      "vars": {"n": 0, "tam": 2},
      "rows": [[{"s": 0, "n": 10, "i": [["A", "", 5], ["n", "", 2], ["a", "p", 1], [";", "", 7], ["T", "", 0], ["I", "", 1], [";", "", 7], ["B", "", 6], ["H", "", 0], ["#", "", 1]], "l": "bytes do arquivo"}], [{"i": [["A", "", 5], ["n", "", 2], ["a", "p", 1]], "l": "campo que está sendo montado"}], [{"i": [], "l": "campos prontos"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 9,
      "caption": "Lemos o byte da posição 3: ';'. Agora o programa olha: esse byte é um separador (';' ou '#')?",
      "vars": {"n": 0, "tam": 3},
      "rows": [[{"s": 0, "n": 10, "i": [["A", "", 5], ["n", "", 2], ["a", "", 1], [";", "c", 7], ["T", "", 0], ["I", "", 1], [";", "", 7], ["B", "", 6], ["H", "", 0], ["#", "", 1]], "l": "bytes do arquivo"}], [{"i": [["A", "", 5], ["n", "", 2], ["a", "", 1]], "l": "campo que está sendo montado"}], [{"i": [], "l": "campos prontos"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 10,
      "caption": "É o separador ';': o campo acabou. O campo 1 (nome) ficou \"Ana\".",
      "vars": {"n": 0, "tam": 3},
      "rows": [[{"s": 0, "n": 10, "i": [["A", "", 5], ["n", "", 2], ["a", "", 1], [";", "c", 7], ["T", "", 0], ["I", "", 1], [";", "", 7], ["B", "", 6], ["H", "", 0], ["#", "", 1]], "l": "bytes do arquivo"}], [{"i": [["A", "p", 5], ["n", "p", 2], ["a", "p", 1]], "l": "campo que está sendo montado"}], [{"i": [], "l": "campos prontos"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 9,
      "caption": "Lemos o byte da posição 4: 'T'. Agora o programa olha: esse byte é um separador (';' ou '#')?",
      "vars": {"n": 1, "tam": 0},
      "rows": [[{"s": 0, "n": 10, "i": [["A", "", 5], ["n", "", 2], ["a", "", 1], [";", "", 7], ["T", "c", 0], ["I", "", 1], [";", "", 7], ["B", "", 6], ["H", "", 0], ["#", "", 1]], "l": "bytes do arquivo"}], [{"i": [], "l": "campo que está sendo montado"}], [{"i": [["Ana", "", 5]], "l": "campos prontos"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 17,
      "caption": "'T' não é separador, então é parte do campo. Colocamos a letra no campo que está sendo montado.",
      "vars": {"n": 1, "tam": 0},
      "rows": [[{"s": 0, "n": 10, "i": [["A", "", 5], ["n", "", 2], ["a", "", 1], [";", "", 7], ["T", "p", 0], ["I", "", 1], [";", "", 7], ["B", "", 6], ["H", "", 0], ["#", "", 1]], "l": "bytes do arquivo"}], [{"i": [["T", "p", 0]], "l": "campo que está sendo montado"}], [{"i": [["Ana", "", 5]], "l": "campos prontos"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 9,
      "caption": "Lemos o byte da posição 5: 'I'. Agora o programa olha: esse byte é um separador (';' ou '#')?",
      "vars": {"n": 1, "tam": 1},
      "rows": [[{"s": 0, "n": 10, "i": [["A", "", 5], ["n", "", 2], ["a", "", 1], [";", "", 7], ["T", "", 0], ["I", "c", 1], [";", "", 7], ["B", "", 6], ["H", "", 0], ["#", "", 1]], "l": "bytes do arquivo"}], [{"i": [["T", "", 0]], "l": "campo que está sendo montado"}], [{"i": [["Ana", "", 5]], "l": "campos prontos"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 17,
      "caption": "'I' não é separador, então é parte do campo. Colocamos a letra no campo que está sendo montado.",
      "vars": {"n": 1, "tam": 1},
      "rows": [[{"s": 0, "n": 10, "i": [["A", "", 5], ["n", "", 2], ["a", "", 1], [";", "", 7], ["T", "", 0], ["I", "p", 1], [";", "", 7], ["B", "", 6], ["H", "", 0], ["#", "", 1]], "l": "bytes do arquivo"}], [{"i": [["T", "", 0], ["I", "p", 1]], "l": "campo que está sendo montado"}], [{"i": [["Ana", "", 5]], "l": "campos prontos"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 9,
      "caption": "Lemos o byte da posição 6: ';'. Agora o programa olha: esse byte é um separador (';' ou '#')?",
      "vars": {"n": 1, "tam": 2},
      "rows": [[{"s": 0, "n": 10, "i": [["A", "", 5], ["n", "", 2], ["a", "", 1], [";", "", 7], ["T", "", 0], ["I", "", 1], [";", "c", 7], ["B", "", 6], ["H", "", 0], ["#", "", 1]], "l": "bytes do arquivo"}], [{"i": [["T", "", 0], ["I", "", 1]], "l": "campo que está sendo montado"}], [{"i": [["Ana", "", 5]], "l": "campos prontos"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 10,
      "caption": "É o separador ';': o campo acabou. O campo 2 (curso) ficou \"TI\".",
      "vars": {"n": 1, "tam": 2},
      "rows": [[{"s": 0, "n": 10, "i": [["A", "", 5], ["n", "", 2], ["a", "", 1], [";", "", 7], ["T", "", 0], ["I", "", 1], [";", "c", 7], ["B", "", 6], ["H", "", 0], ["#", "", 1]], "l": "bytes do arquivo"}], [{"i": [["T", "p", 0], ["I", "p", 1]], "l": "campo que está sendo montado"}], [{"i": [["Ana", "", 5]], "l": "campos prontos"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 9,
      "caption": "Lemos o byte da posição 7: 'B'. Agora o programa olha: esse byte é um separador (';' ou '#')?",
      "vars": {"n": 2, "tam": 0},
      "rows": [[{"s": 0, "n": 10, "i": [["A", "", 5], ["n", "", 2], ["a", "", 1], [";", "", 7], ["T", "", 0], ["I", "", 1], [";", "", 7], ["B", "c", 6], ["H", "", 0], ["#", "", 1]], "l": "bytes do arquivo"}], [{"i": [], "l": "campo que está sendo montado"}], [{"i": [["Ana", "", 5], ["TI", "", 0]], "l": "campos prontos"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 17,
      "caption": "'B' não é separador, então é parte do campo. Colocamos a letra no campo que está sendo montado.",
      "vars": {"n": 2, "tam": 0},
      "rows": [[{"s": 0, "n": 10, "i": [["A", "", 5], ["n", "", 2], ["a", "", 1], [";", "", 7], ["T", "", 0], ["I", "", 1], [";", "", 7], ["B", "p", 6], ["H", "", 0], ["#", "", 1]], "l": "bytes do arquivo"}], [{"i": [["B", "p", 6]], "l": "campo que está sendo montado"}], [{"i": [["Ana", "", 5], ["TI", "", 0]], "l": "campos prontos"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 9,
      "caption": "Lemos o byte da posição 8: 'H'. Agora o programa olha: esse byte é um separador (';' ou '#')?",
      "vars": {"n": 2, "tam": 1},
      "rows": [[{"s": 0, "n": 10, "i": [["A", "", 5], ["n", "", 2], ["a", "", 1], [";", "", 7], ["T", "", 0], ["I", "", 1], [";", "", 7], ["B", "", 6], ["H", "c", 0], ["#", "", 1]], "l": "bytes do arquivo"}], [{"i": [["B", "", 6]], "l": "campo que está sendo montado"}], [{"i": [["Ana", "", 5], ["TI", "", 0]], "l": "campos prontos"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 17,
      "caption": "'H' não é separador, então é parte do campo. Colocamos a letra no campo que está sendo montado.",
      "vars": {"n": 2, "tam": 1},
      "rows": [[{"s": 0, "n": 10, "i": [["A", "", 5], ["n", "", 2], ["a", "", 1], [";", "", 7], ["T", "", 0], ["I", "", 1], [";", "", 7], ["B", "", 6], ["H", "p", 0], ["#", "", 1]], "l": "bytes do arquivo"}], [{"i": [["B", "", 6], ["H", "p", 0]], "l": "campo que está sendo montado"}], [{"i": [["Ana", "", 5], ["TI", "", 0]], "l": "campos prontos"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 9,
      "caption": "Lemos o byte da posição 9: '#'. Agora o programa olha: esse byte é um separador (';' ou '#')?",
      "vars": {"n": 2, "tam": 2},
      "rows": [[{"s": 0, "n": 10, "i": [["A", "", 5], ["n", "", 2], ["a", "", 1], [";", "", 7], ["T", "", 0], ["I", "", 1], [";", "", 7], ["B", "", 6], ["H", "", 0], ["#", "c", 1]], "l": "bytes do arquivo"}], [{"i": [["B", "", 6], ["H", "", 0]], "l": "campo que está sendo montado"}], [{"i": [["Ana", "", 5], ["TI", "", 0]], "l": "campos prontos"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 10,
      "caption": "É o '#': além de terminar o campo, ele termina o registro. O último campo (cidade) ficou \"BH\".",
      "vars": {"n": 2, "tam": 2},
      "rows": [[{"s": 0, "n": 10, "i": [["A", "", 5], ["n", "", 2], ["a", "", 1], [";", "", 7], ["T", "", 0], ["I", "", 1], [";", "", 7], ["B", "", 6], ["H", "", 0], ["#", "c", 1]], "l": "bytes do arquivo"}], [{"i": [["B", "p", 6], ["H", "p", 0]], "l": "campo que está sendo montado"}], [{"i": [["Ana", "", 5], ["TI", "", 0]], "l": "campos prontos"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 14,
      "caption": "O '#' termina o registro. Lemos 3 campos. O laço para.",
      "vars": {"n": 3},
      "rows": [[{"s": 0, "n": 10, "i": [["A", "", 5], ["n", "", 2], ["a", "", 1], [";", "", 7], ["T", "", 0], ["I", "", 1], [";", "", 7], ["B", "", 6], ["H", "", 0], ["#", "c", 1]], "l": "bytes do arquivo"}], [{"i": [], "l": "campo que está sendo montado"}], [{"i": [["Ana", "", 5], ["TI", "", 0], ["BH", "", 6]], "l": "campos prontos"}]],
      "stack": "lerRegistro ← main"
    },
    {
      "line": 29,
      "caption": "Pronto: 3 campos lidos (\"Ana\", \"TI\", \"BH\"). Repare que precisamos olhar TODOS os bytes, um por um, para achar os separadores.",
      "vars": {"n": 3},
      "rows": [[{"s": 0, "n": 10, "i": [["A", "", 5], ["n", "", 2], ["a", "", 1], [";", "", 7], ["T", "", 0], ["I", "", 1], [";", "", 7], ["B", "", 6], ["H", "", 0], ["#", "", 1]], "l": "bytes do arquivo"}], [{"i": [], "l": "campo que está sendo montado"}], [{"i": [["Ana", "", 5], ["TI", "", 0], ["BH", "", 6]], "l": "campos prontos"}]],
      "stack": "main"
    }
  ]
}
```

Se preferir ler o programa inteiro, com uma explicação em cada linha, passe o mouse (ou toque) sobre as linhas abaixo:

```explicado c
#include <stdio.h> @@ Funções de arquivo e de tela.
#include <string.h> @@ Funções de texto.

/* Lê um registro: campos separados por ';' e registro terminado por '#'. @@ Comentário: os campos são separados por `;` e o registro termina em `#`.
   Devolve quantos campos leu. */ @@ A função devolve quantos campos leu.
int lerRegistro(FILE *f, char campos[][20]) { @@ Lê um registro e guarda cada campo em `campos`.
    int n = 0, tam = 0, c; @@ `n` é o campo atual, `tam` é quantas letras ele já tem e `c` é o caractere lido.
    while ((c = fgetc(f)) != EOF) { @@ Lê um caractere por vez, até o arquivo acabar.
        if (c == ';' || c == '#') { @@ Achou um separador: o campo terminou.
            campos[n][tam] = '\0'; @@ Fecha o texto do campo.
            n++; @@ Passa para o próximo campo.
            tam = 0; @@ O próximo campo começa vazio.
            if (c == '#') { @@ O `#` marca o fim do **registro**.
                break; @@ Para de ler: o registro acabou.
            } @@ Fim do `if (c == '#')`.
        } else { @@ Se não for separador, é uma letra do campo.
            campos[n][tam++] = (char)c; @@ Uma letra comum: guarda no campo atual.
        } @@ Fim do `if/else`.
    } @@ Fim do `while`: volta para ler o próximo caractere.
    return n; @@ Devolve quantos campos foram lidos.
} @@ Fim da função `lerRegistro`.

int main(void) { @@ Início do programa.
    FILE *f = fopen("reg.txt", "w+"); @@ Cria o arquivo de teste.
    fputs("Ana;TI;BH#", f); @@ Um registro com três campos.
    rewind(f); @@ Volta ao início para ler.
    char campos[3][20]; @@ Espaço para até 3 campos de 19 letras.
    int n = lerRegistro(f, campos); @@ Lê o registro e guarda quantos campos vieram.
    for (int i = 0; i < n; i++) { @@ Percorre os campos lidos.
        printf("campo %d: %s\n", i, campos[i]); @@ Mostra cada campo lido.
    } @@ Fim do `for`.
    fclose(f); @@ Fecha o arquivo.
    return 0; @@ Termina o programa sem erro.
} @@ Fim do `main`.
```

Ao executar, o programa escreve na tela:

```text
campo 0: Ana
campo 1: TI
campo 2: BH
```

### Lendo com prefixo e com índice de offsets

Agora os registros começam com 2 bytes de prefixo, como na demonstração. O programa quer o registro 2 (o terceiro). Primeiro ele **pula** os registros 0 e 1, lendo só os prefixos. Depois ele monta um **índice de offsets** e vai direto ao registro 1 com um único `fseek`.

```codigo
{
  "title": "Prefixo de tamanho e índice de offsets passo a passo",
  "code": [
    "#include <stdio.h>",
    "#include <string.h>",
    "",
    "/* grava um registro: 2 bytes com o tamanho, depois os dados */",
    "void grava(FILE *f, const char *dados) {",
    "    unsigned short tam = (unsigned short)strlen(dados);",
    "    fwrite(&tam, sizeof(tam), 1, f);",
    "    fwrite(dados, 1, tam, f);",
    "}",
    "",
    "/* vai até o registro n, pulando de prefixo em prefixo (sem ler os dados) */",
    "void localiza(FILE *f, int n) {",
    "    unsigned short tam;",
    "    rewind(f);",
    "    for (int i = 0; i < n; i++) {",
    "        fread(&tam, sizeof(tam), 1, f);",
    "        fseek(f, tam, SEEK_CUR);",
    "    }",
    "}",
    "",
    "/* lê o registro que começa na posição atual */",
    "void le(FILE *f, char *dados) {",
    "    unsigned short tam;",
    "    fread(&tam, sizeof(tam), 1, f);",
    "    fread(dados, 1, tam, f);",
    "    dados[tam] = '\\0';",
    "}",
    "",
    "int main(void) {",
    "    FILE *f = fopen(\"reg.dat\", \"w+b\");",
    "    grava(f, \"Ana Souza;Sistemas;Mariana\");",
    "    grava(f, \"Bruno Lima;Civil;Ouro Preto\");",
    "    grava(f, \"Carla;Minas;Itabirito\");",
    "    char dados[64];",
    "",
    "    localiza(f, 2);                                /* sem índice: pula os registros 0 e 1 */",
    "    le(f, dados);",
    "    printf(\"registro 2: %s\\n\", dados);",
    "",
    "    long indice[3];                                /* índice de byte offsets, montado em uma varredura */",
    "    rewind(f);",
    "    for (int i = 0; i < 3; i++) {",
    "        unsigned short tam;",
    "        indice[i] = ftell(f);",
    "        fread(&tam, sizeof(tam), 1, f);",
    "        fseek(f, tam, SEEK_CUR);",
    "    }",
    "    fseek(f, indice[1], SEEK_SET);                 /* com índice: um único fseek */",
    "    le(f, dados);",
    "    printf(\"registro 1: %s\\n\", dados);",
    "    fclose(f);",
    "    return 0;",
    "}"
  ],
  "steps": [
    {
      "line": 34,
      "caption": "O programa gravou 3 registros. Cada um começa com 2 bytes que dizem quantos bytes de dados vêm depois (o prefixo). Os dados têm 26, 27, 21 bytes. Por isso os registros começam nos bytes 0, 28, 57, e o arquivo termina no byte 80.",
      "vars": {"cabeça (byte)": 80},
      "rows": [[{"s": 0, "n": 4, "i": [["A", "", 5], ["B", "", 6], ["C", "", 7], ["·", "g", 0]], "l": "registros (A = Ana, B = Bruno, C = Carla)"}], [{"s": 0, "n": 4, "i": [["0", "", 5], ["28", "", 6], ["57", "", 7], ["80", "", 0]], "l": "byte onde cada registro começa (o último é o fim do arquivo)"}], [{"s": 0, "n": 4, "i": [["?", "", 0], ["?", "", 0], ["?", "", 0], ["·", "g", 0]], "l": "prefixo (tamanho dos dados)"}]],
      "stack": "main"
    },
    {
      "line": 36,
      "caption": "Queremos o registro 2 (o terceiro). Sem índice, vamos pular os registros 0 e 1 sem ler os dados deles.",
      "vars": {},
      "rows": [[{"s": 0, "n": 4, "i": [["A", "", 5], ["B", "", 6], ["C", "", 7], ["·", "g", 0]], "l": "registros (A = Ana, B = Bruno, C = Carla)"}], [{"s": 0, "n": 4, "i": [["0", "", 5], ["28", "", 6], ["57", "", 7], ["80", "", 0]], "l": "byte onde cada registro começa (o último é o fim do arquivo)"}], [{"s": 0, "n": 4, "i": [["?", "", 0], ["?", "", 0], ["?", "", 0], ["·", "g", 0]], "l": "prefixo (tamanho dos dados)"}]],
      "stack": "main"
    },
    {
      "line": 16,
      "caption": "A cabeça de leitura está no byte 0, onde começa o registro 0. Vamos ler os 2 bytes do prefixo.",
      "vars": {"cabeça (byte)": 0},
      "rows": [[{"s": 0, "n": 4, "i": [["A", "c", 5], ["B", "", 6], ["C", "", 7], ["·", "g", 0]], "l": "registros (A = Ana, B = Bruno, C = Carla)"}], [{"s": 0, "n": 4, "i": [["0", "c", 5], ["28", "", 6], ["57", "", 7], ["80", "", 0]], "l": "byte onde cada registro começa (o último é o fim do arquivo)"}], [{"s": 0, "n": 4, "i": [["?", "", 0], ["?", "", 0], ["?", "", 0], ["·", "g", 0]], "l": "prefixo (tamanho dos dados)"}]],
      "stack": "localiza ← main"
    },
    {
      "line": 17,
      "caption": "O prefixo vale 26. O fseek pula 26 bytes de dados e vai para o byte 28, onde começa o próximo registro.",
      "vars": {"cabeça (byte)": 2, "tam": 26},
      "rows": [[{"s": 0, "n": 4, "i": [["A", "c", 5], ["B", "", 6], ["C", "", 7], ["·", "g", 0]], "l": "registros (A = Ana, B = Bruno, C = Carla)"}], [{"s": 0, "n": 4, "i": [["0", "c", 5], ["28", "", 6], ["57", "", 7], ["80", "", 0]], "l": "byte onde cada registro começa (o último é o fim do arquivo)"}], [{"s": 0, "n": 4, "i": [["26", "", 5], ["?", "", 0], ["?", "", 0], ["·", "g", 0]], "l": "prefixo (tamanho dos dados)"}]],
      "stack": "localiza ← main"
    },
    {
      "line": 16,
      "caption": "A cabeça de leitura está no byte 28, onde começa o registro 1. Vamos ler os 2 bytes do prefixo.",
      "vars": {"cabeça (byte)": 28},
      "rows": [[{"s": 0, "n": 4, "i": [["A", "", 5], ["B", "c", 6], ["C", "", 7], ["·", "g", 0]], "l": "registros (A = Ana, B = Bruno, C = Carla)"}], [{"s": 0, "n": 4, "i": [["0", "", 5], ["28", "c", 6], ["57", "", 7], ["80", "", 0]], "l": "byte onde cada registro começa (o último é o fim do arquivo)"}], [{"s": 0, "n": 4, "i": [["26", "", 5], ["?", "", 0], ["?", "", 0], ["·", "g", 0]], "l": "prefixo (tamanho dos dados)"}]],
      "stack": "localiza ← main"
    },
    {
      "line": 17,
      "caption": "O prefixo vale 27. O fseek pula 27 bytes de dados e vai para o byte 57, onde começa o próximo registro.",
      "vars": {"cabeça (byte)": 30, "tam": 27},
      "rows": [[{"s": 0, "n": 4, "i": [["A", "", 5], ["B", "c", 6], ["C", "", 7], ["·", "g", 0]], "l": "registros (A = Ana, B = Bruno, C = Carla)"}], [{"s": 0, "n": 4, "i": [["0", "", 5], ["28", "c", 6], ["57", "", 7], ["80", "", 0]], "l": "byte onde cada registro começa (o último é o fim do arquivo)"}], [{"s": 0, "n": 4, "i": [["26", "", 5], ["27", "", 6], ["?", "", 0], ["·", "g", 0]], "l": "prefixo (tamanho dos dados)"}]],
      "stack": "localiza ← main"
    },
    {
      "line": 19,
      "caption": "Chegamos ao byte 57: é aqui que começa o registro 2. Pulamos 2 registros sem ler nenhum dado deles, só os prefixos.",
      "vars": {"cabeça (byte)": 57},
      "rows": [[{"s": 0, "n": 4, "i": [["A", "", 5], ["B", "", 6], ["C", "c", 7], ["·", "g", 0]], "l": "registros (A = Ana, B = Bruno, C = Carla)"}], [{"s": 0, "n": 4, "i": [["0", "", 5], ["28", "", 6], ["57", "c", 7], ["80", "", 0]], "l": "byte onde cada registro começa (o último é o fim do arquivo)"}], [{"s": 0, "n": 4, "i": [["26", "", 5], ["27", "", 6], ["?", "", 0], ["·", "g", 0]], "l": "prefixo (tamanho dos dados)"}]],
      "stack": "localiza ← main"
    },
    {
      "line": 24,
      "caption": "Estamos no byte 57. Lemos o prefixo do registro.",
      "vars": {"cabeça (byte)": 57},
      "rows": [[{"s": 0, "n": 4, "i": [["A", "", 5], ["B", "", 6], ["C", "c", 7], ["·", "g", 0]], "l": "registros (A = Ana, B = Bruno, C = Carla)"}], [{"s": 0, "n": 4, "i": [["0", "", 5], ["28", "", 6], ["57", "c", 7], ["80", "", 0]], "l": "byte onde cada registro começa (o último é o fim do arquivo)"}], [{"s": 0, "n": 4, "i": [["26", "", 5], ["27", "", 6], ["?", "", 0], ["·", "g", 0]], "l": "prefixo (tamanho dos dados)"}]],
      "stack": "le ← main"
    },
    {
      "line": 25,
      "caption": "O prefixo vale 21. Então lemos exatamente 21 bytes de dados, sem precisar olhar o conteúdo.",
      "vars": {"cabeça (byte)": 59, "tam": 21},
      "rows": [[{"s": 0, "n": 4, "i": [["A", "", 5], ["B", "", 6], ["C", "c", 7], ["·", "g", 0]], "l": "registros (A = Ana, B = Bruno, C = Carla)"}], [{"s": 0, "n": 4, "i": [["0", "", 5], ["28", "", 6], ["57", "c", 7], ["80", "", 0]], "l": "byte onde cada registro começa (o último é o fim do arquivo)"}], [{"s": 0, "n": 4, "i": [["26", "", 5], ["27", "", 6], ["21", "", 7], ["·", "g", 0]], "l": "prefixo (tamanho dos dados)"}]],
      "stack": "le ← main"
    },
    {
      "line": 38,
      "caption": "Registro 2 lido: Carla;Minas;Itabirito.",
      "vars": {},
      "rows": [[{"s": 0, "n": 4, "i": [["A", "", 5], ["B", "", 6], ["C", "", 7], ["·", "g", 0]], "l": "registros (A = Ana, B = Bruno, C = Carla)"}], [{"s": 0, "n": 4, "i": [["0", "", 5], ["28", "", 6], ["57", "", 7], ["80", "", 0]], "l": "byte onde cada registro começa (o último é o fim do arquivo)"}], [{"s": 0, "n": 4, "i": [["26", "", 5], ["27", "", 6], ["21", "", 7], ["·", "g", 0]], "l": "prefixo (tamanho dos dados)"}], [{"i": [["C", "p", 7]], "l": "registro 2 lido"}]],
      "stack": "main"
    },
    {
      "line": 45,
      "caption": "Montando o índice: o registro 0 começa no byte 0. Guardamos esse número em indice[0].",
      "vars": {"cabeça (byte)": 0},
      "rows": [[{"s": 0, "n": 4, "i": [["A", "c", 5], ["B", "", 6], ["C", "", 7], ["·", "g", 0]], "l": "registros (A = Ana, B = Bruno, C = Carla)"}], [{"s": 0, "n": 4, "i": [["0", "c", 5], ["28", "", 6], ["57", "", 7], ["80", "", 0]], "l": "byte onde cada registro começa (o último é o fim do arquivo)"}], [{"s": 0, "n": 4, "i": [["26", "", 5], ["27", "", 6], ["21", "", 7], ["·", "g", 0]], "l": "prefixo (tamanho dos dados)"}]],
      "stack": "main"
    },
    {
      "line": 45,
      "caption": "Montando o índice: o registro 1 começa no byte 28. Guardamos esse número em indice[1].",
      "vars": {"cabeça (byte)": 28},
      "rows": [[{"s": 0, "n": 4, "i": [["A", "", 5], ["B", "c", 6], ["C", "", 7], ["·", "g", 0]], "l": "registros (A = Ana, B = Bruno, C = Carla)"}], [{"s": 0, "n": 4, "i": [["0", "", 5], ["28", "c", 6], ["57", "", 7], ["80", "", 0]], "l": "byte onde cada registro começa (o último é o fim do arquivo)"}], [{"s": 0, "n": 4, "i": [["26", "", 5], ["27", "", 6], ["21", "", 7], ["·", "g", 0]], "l": "prefixo (tamanho dos dados)"}]],
      "stack": "main"
    },
    {
      "line": 45,
      "caption": "Montando o índice: o registro 2 começa no byte 57. Guardamos esse número em indice[2].",
      "vars": {"cabeça (byte)": 57},
      "rows": [[{"s": 0, "n": 4, "i": [["A", "", 5], ["B", "", 6], ["C", "c", 7], ["·", "g", 0]], "l": "registros (A = Ana, B = Bruno, C = Carla)"}], [{"s": 0, "n": 4, "i": [["0", "", 5], ["28", "", 6], ["57", "c", 7], ["80", "", 0]], "l": "byte onde cada registro começa (o último é o fim do arquivo)"}], [{"s": 0, "n": 4, "i": [["26", "", 5], ["27", "", 6], ["21", "", 7], ["·", "g", 0]], "l": "prefixo (tamanho dos dados)"}]],
      "stack": "main"
    },
    {
      "line": 48,
      "caption": "Agora, com o índice, vamos direto ao byte 28: um único fseek, sem pular registro nenhum.",
      "vars": {"cabeça (byte)": 28},
      "rows": [[{"s": 0, "n": 4, "i": [["A", "", 5], ["B", "c", 6], ["C", "", 7], ["·", "g", 0]], "l": "registros (A = Ana, B = Bruno, C = Carla)"}], [{"s": 0, "n": 4, "i": [["0", "", 5], ["28", "c", 6], ["57", "", 7], ["80", "", 0]], "l": "byte onde cada registro começa (o último é o fim do arquivo)"}], [{"s": 0, "n": 4, "i": [["26", "", 5], ["27", "", 6], ["21", "", 7], ["·", "g", 0]], "l": "prefixo (tamanho dos dados)"}]],
      "stack": "main"
    },
    {
      "line": 24,
      "caption": "Estamos no byte 28. Lemos o prefixo do registro.",
      "vars": {"cabeça (byte)": 28},
      "rows": [[{"s": 0, "n": 4, "i": [["A", "", 5], ["B", "c", 6], ["C", "", 7], ["·", "g", 0]], "l": "registros (A = Ana, B = Bruno, C = Carla)"}], [{"s": 0, "n": 4, "i": [["0", "", 5], ["28", "c", 6], ["57", "", 7], ["80", "", 0]], "l": "byte onde cada registro começa (o último é o fim do arquivo)"}], [{"s": 0, "n": 4, "i": [["26", "", 5], ["27", "", 6], ["21", "", 7], ["·", "g", 0]], "l": "prefixo (tamanho dos dados)"}]],
      "stack": "le ← main"
    },
    {
      "line": 25,
      "caption": "O prefixo vale 27. Então lemos exatamente 27 bytes de dados, sem precisar olhar o conteúdo.",
      "vars": {"cabeça (byte)": 30, "tam": 27},
      "rows": [[{"s": 0, "n": 4, "i": [["A", "", 5], ["B", "c", 6], ["C", "", 7], ["·", "g", 0]], "l": "registros (A = Ana, B = Bruno, C = Carla)"}], [{"s": 0, "n": 4, "i": [["0", "", 5], ["28", "c", 6], ["57", "", 7], ["80", "", 0]], "l": "byte onde cada registro começa (o último é o fim do arquivo)"}], [{"s": 0, "n": 4, "i": [["26", "", 5], ["27", "", 6], ["21", "", 7], ["·", "g", 0]], "l": "prefixo (tamanho dos dados)"}]],
      "stack": "le ← main"
    },
    {
      "line": 50,
      "caption": "Registro 1 lido: Bruno Lima;Civil;Ouro Preto.",
      "vars": {},
      "rows": [[{"s": 0, "n": 4, "i": [["A", "", 5], ["B", "", 6], ["C", "", 7], ["·", "g", 0]], "l": "registros (A = Ana, B = Bruno, C = Carla)"}], [{"s": 0, "n": 4, "i": [["0", "", 5], ["28", "", 6], ["57", "", 7], ["80", "", 0]], "l": "byte onde cada registro começa (o último é o fim do arquivo)"}], [{"s": 0, "n": 4, "i": [["26", "", 5], ["27", "", 6], ["21", "", 7], ["·", "g", 0]], "l": "prefixo (tamanho dos dados)"}], [{"i": [["B", "p", 6]], "l": "registro 1 lido"}]],
      "stack": "main"
    }
  ]
}
```

Se preferir ler o programa inteiro, com uma explicação em cada linha, passe o mouse (ou toque) sobre as linhas abaixo:

```explicado c
#include <stdio.h> @@ Funções de arquivo e de tela.
#include <string.h> @@ `strlen`, para medir cada registro.

/* grava um registro: 2 bytes com o tamanho, depois os dados */ @@ Comentário: grava o tamanho (2 bytes) e depois os dados.
void grava(FILE *f, const char *dados) { @@ Grava um registro no arquivo.
    unsigned short tam = (unsigned short)strlen(dados); @@ O tamanho dos dados cabe em 2 bytes.
    fwrite(&tam, sizeof(tam), 1, f); @@ Grava o prefixo (o tamanho) primeiro...
    fwrite(dados, 1, tam, f); @@ ...e os dados logo depois.
} @@ Fim da função `grava`.

/* vai até o registro n, pulando de prefixo em prefixo (sem ler os dados) */ @@ Comentário: pula de prefixo em prefixo, sem ler os dados.
void localiza(FILE *f, int n) { @@ Posiciona o arquivo no início do registro `n`.
    unsigned short tam; @@ Guarda o tamanho lido do prefixo.
    rewind(f); @@ Começa no início do arquivo.
    for (int i = 0; i < n; i++) { @@ Passa pelos `n` registros anteriores.
        fread(&tam, sizeof(tam), 1, f); @@ Lê só o prefixo, para saber o tamanho.
        fseek(f, tam, SEEK_CUR); @@ Pula os dados, sem lê-los.
    } @@ Fim do `for`.
} @@ Fim da função `localiza`.

/* lê o registro que começa na posição atual */ @@ Comentário: lê o registro que começa na posição atual.
void le(FILE *f, char *dados) { @@ Lê um registro e guarda os dados em `dados`.
    unsigned short tam; @@ Guarda o tamanho lido do prefixo.
    fread(&tam, sizeof(tam), 1, f); @@ Lê o tamanho do registro.
    fread(dados, 1, tam, f); @@ Lê exatamente `tam` bytes de dados.
    dados[tam] = '\0'; @@ Fecha o texto para poder imprimir.
} @@ Fim da função `le`.

int main(void) { @@ Início do programa.
    FILE *f = fopen("reg.dat", "w+b"); @@ Cria o arquivo binário, aberto para escrita e leitura.
    grava(f, "Ana Souza;Sistemas;Mariana"); @@ Registro 0.
    grava(f, "Bruno Lima;Civil;Ouro Preto"); @@ Registro 1.
    grava(f, "Carla;Minas;Itabirito"); @@ Registro 2.
    char dados[64]; @@ Recebe os dados do registro lido.

    localiza(f, 2); @@ Sem índice: pula os registros 0 e 1, lendo só os prefixos.
    le(f, dados); @@ Lê o registro que está na posição atual.
    printf("registro 2: %s\n", dados); @@ Mostra o registro 2.

    long indice[3]; @@ Índice de *byte offsets*: onde cada registro começa.
    rewind(f); @@ Volta ao início do arquivo para varrer tudo.
    for (int i = 0; i < 3; i++) { @@ Uma única varredura para montar o índice.
        unsigned short tam; @@ Guarda o tamanho do registro.
        indice[i] = ftell(f); @@ Anota a posição em que o registro `i` começa.
        fread(&tam, sizeof(tam), 1, f); @@ Lê o prefixo (o tamanho).
        fseek(f, tam, SEEK_CUR); @@ Pula os dados, indo para o próximo prefixo.
    } @@ Fim do `for`: o índice está completo.
    fseek(f, indice[1], SEEK_SET); @@ Com o índice: um único salto direto ao registro 1.
    le(f, dados); @@ Lê o registro 1, que está na posição do índice.
    printf("registro 1: %s\n", dados); @@ Mostra o registro 1.
    fclose(f); @@ Fecha o arquivo.
    return 0; @@ Termina o programa sem erro.
} @@ Fim do `main`.
```

Ao executar, o programa escreve na tela:

```text
registro 2: Carla;Minas;Itabirito
registro 1: Bruno Lima;Civil;Ouro Preto
```

## Teste rápido

```quiz
{
  "question": "Em um arquivo de registros de tamanho variável sem índice, por que não conseguimos calcular a posição do registro n com uma fórmula?",
  "options": [
    { "text": "Porque os registros têm tamanhos diferentes", "correct": true },
    { "text": "Porque o arquivo não tem cabeçalho", "correct": false },
    { "text": "Porque o disco não permite acesso direto", "correct": false }
  ],
  "correctFeedback": "✅ Correto! A fórmula com RRN depende de todos os registros terem o mesmo tamanho.",
  "incorrectFeedback": "❌ Ainda não. A conta cabeçalho + n x tamanho exige que todo registro tenha o mesmo tamanho. Aqui isso não vale."
}
```

```quiz
{
  "question": "Em um arquivo com prefixo de tamanho, como o programa chega ao próximo registro sem ler os dados do registro atual?",
  "options": [
    { "text": "Soma o tamanho do cabeçalho ao número do registro", "correct": false },
    { "text": "Lê o prefixo e avança tantos bytes quanto ele indica", "correct": true },
    { "text": "Lê byte por byte até achar um separador", "correct": false }
  ],
  "correctFeedback": "✅ Correto! O prefixo diz quantos bytes de dados vêm depois, então dá para pular direto para o próximo registro.",
  "incorrectFeedback": "❌ Ainda não. Ler byte por byte até um separador é o que se faz sem prefixo. Com prefixo, basta ler o tamanho e pular os dados."
}
```

