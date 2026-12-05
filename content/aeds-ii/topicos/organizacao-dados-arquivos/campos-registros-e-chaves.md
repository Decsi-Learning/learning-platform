## Objetivos de aprendizagem

- Diferenciar **campo**, **registro**, **arquivo** e **chave**.
- Distinguir chave **primária**, **secundária** e **forma canônica**.
- Comparar as técnicas para **manter os campos** e **agrupar registros**.
- Comparar arquivo de **texto** e **binário** e explicar o **cabeçalho**.

## Por que arquivos?

| | Memória (RAM) | Disco |
|:--|:--|:--|
| Guarda os dados com o PC desligado? | Não | **Sim** |
| Tamanho | Pequena | Enorme |
| Tempo de acesso | nanossegundos | **milissegundos** |

> A pergunta central deste tópico: **quantas vezes preciso ir ao disco?** Quase toda técnica de arquivos tenta diminuir esse número.

## Campo, registro, arquivo e chave

Pense numa agenda de papel:

- **Campo**: uma informação com significado (o telefone).
- **Registro**: os campos de uma coisa só (a página de um contato).
- **Arquivo**: um conjunto de registros no disco (a agenda inteira).
- **Chave**: o campo que **identifica** o registro. É por ela que pesquisamos.

Teste se você já separa bem os conceitos:

```desafio
{
  "tipo": "classificar",
  "title": "Campo, registro ou arquivo?",
  "enunciado": "Escolha o nível de cada item.",
  "opcoes": [
    "Campo",
    "Registro",
    "Arquivo"
  ],
  "itens": [
    {
      "texto": "O telefone de um aluno",
      "resposta": 0,
      "dica": "É uma única informação."
    },
    {
      "texto": "Todos os dados de um aluno (matrícula, nome, curso)",
      "resposta": 1,
      "dica": "É um conjunto de campos de uma coisa só."
    },
    {
      "texto": "O cadastro de todos os alunos",
      "resposta": 2,
      "dica": "É um conjunto de registros guardado no disco."
    },
    {
      "texto": "O nome de um livro",
      "resposta": 0,
      "dica": "Uma informação só, dentro do registro do livro."
    }
  ],
  "resolucao": [
    "Campo = uma informação. Registro = campos de uma coisa só. Arquivo = registros guardados em memória secundária."
  ]
}
```

## Chave de pesquisa

- **Primária**: identifica **um único** registro (matrícula, CPF).
- **Secundária**: pode se repetir (nome, cidade) e serve para achar **vários** de uma vez.
- **Forma canônica**: uma só maneira de escrever a chave, definida por uma regra (por exemplo, MAIÚSCULAS). O arquivo guarda a chave assim, e a busca converte o que o usuário digitou para a mesma forma.

```busca-chave
{
  "title": "Pesquise um aluno",
  "dica": "Veja quantos registros cada tipo de chave precisa ler.",
  "campo": "nome",
  "busca": "ana",
  "registros": [
    {
      "matricula": 1001,
      "nome": "ANA"
    },
    {
      "matricula": 1002,
      "nome": "BETO"
    },
    {
      "matricula": 1003,
      "nome": "LUIZ"
    },
    {
      "matricula": 1004,
      "nome": "ANA"
    },
    {
      "matricula": 1005,
      "nome": "EVA"
    }
  ]
}
```

Experimente:

1. Pesquise `ana` **desligando** a forma canônica. O que acontece?
2. Troque para **matrícula** e pesquise `1002`. A busca para cedo. Por quê?
3. Pesquise uma matrícula que não existe.

## O arquivo é só uma sequência de bytes

Para o sistema operacional, um arquivo é apenas uma **sequência de bytes**. Ele não sabe o que é campo ou registro: **quem dá essa estrutura é o seu programa**.

### Como não perder os campos

Digite nos campos e compare as quatro técnicas. Repare no total de bytes de cada uma.

```tecnicas-campos
{
  "title": "O mesmo registro, quatro jeitos de guardar",
  "dica": "Tente um nome longo e depois digite | em um campo.",
  "tecnica": "delimitador",
  "campos": [
    {
      "nome": "nome",
      "bytes": 14,
      "valor": "Ana Souza"
    },
    {
      "nome": "curso",
      "bytes": 10,
      "valor": "Sistemas"
    },
    {
      "nome": "cidade",
      "bytes": 10,
      "valor": "Mariana"
    }
  ]
}
```

### Como agrupar os campos em registros

1. Registros de **tamanho fixo**.
2. **Número fixo de campos** por registro.
3. Um **indicador** com o tamanho do registro.
4. Um **índice** com a posição inicial de cada registro.
5. Um **delimitador** entre os registros.

O método 1 é o tema do tópico "Registros de tamanho fixo". Os métodos de 2 a 5 aparecem em "Registros de tamanho variável".

### Arquivo de texto ou binário?

```desafio
{
  "tipo": "classificar",
  "title": "Texto ou binário?",
  "enunciado": "Guardar o número `123456789`: no texto, cada dígito é 1 caractere de 1 byte. No binário, o número cabe em 1 inteiro de 4 bytes.",
  "opcoes": [
    "Texto",
    "Binário"
  ],
  "itens": [
    {
      "texto": "Abre no bloco de notas e dá para ler",
      "resposta": 0
    },
    {
      "texto": "O número 123456789 ocupa 4 bytes",
      "resposta": 1,
      "dica": "Um inteiro de 32 bits."
    },
    {
      "texto": "O número 123456789 ocupa 9 bytes",
      "resposta": 0,
      "dica": "9 dígitos, 1 byte cada."
    },
    {
      "texto": "Com registros de tamanho fixo, permite acesso direto fácil",
      "resposta": 1,
      "dica": "No texto os tamanhos costumam variar."
    },
    {
      "texto": "É mais fácil de trocar entre programas diferentes",
      "resposta": 0
    }
  ],
  "resolucao": [
    "**Texto**: legível e fácil de trocar, mas maior. **Binário**: compacto e bom para acesso direto, mas ilegível em um editor."
  ]
}
```

### Cabeçalho do arquivo

O **cabeçalho** (ou *descritor de arquivo*) fica no início e descreve o próprio arquivo: tamanho do registro, quantidade de registros, versão do formato. Sem ele, quem abre o arquivo precisa **adivinhar** a estrutura.

```estrutura
ARQUIVO alunos.dat

 offset 0    +----------------------------------------+
             | CABEÇALHO (64 bytes)                   |
             |  versão .............. 1 byte          |
             |  tamanho do registro . 4 bytes (= 100) |
             |  qtd. de registros ... 4 bytes         |
             |  (reservado) ......... 55 bytes        |
 offset 64   +----------------------------------------+
             | REGISTRO 0 (100 bytes)                 |
             |  matrícula  4 bytes                    |
             |  nome       60 bytes                   |
             |  curso      30 bytes                   |
             |  ano        4 bytes                    |
             |  (vazio)    2 bytes                    |
 offset 164  +----------------------------------------+
             | REGISTRO 1 (100 bytes)                 |
 offset 264  +----------------------------------------+
             | REGISTRO 2 (100 bytes)                 |
             +----------------------------------------+
                           ...
```

## Código em C

### Chaves em ação

Clique em **Executar**. Veja a forma canônica transformar `ana` em `ANA` e a diferença entre as duas buscas: a secundária lê tudo, a primária para ao achar.

```codigo
{
  "title": "Chave primária, chave secundária e forma canônica passo a passo",
  "code": [
    "#include <stdio.h>",
    "#include <string.h>",
    "#include <ctype.h>",
    "",
    "struct aluno {",
    "    int  matricula;                /* chave primária: identifica UM aluno */",
    "    char nome[12];                 /* chave secundária: pode repetir; guardado em MAIÚSCULAS */",
    "};",
    "",
    "/* forma canônica da chave: tudo em maiúsculas */",
    "void canonica(char *s) {",
    "    for (; *s; s++) {",
    "        *s = (char)toupper((unsigned char)*s);",
    "    }",
    "}",
    "",
    "/* chave secundária: acha TODOS os alunos com esse nome */",
    "int buscaPorNome(FILE *f, const char *digitado) {",
    "    struct aluno a;",
    "    char chave[12];",
    "    int achados = 0;",
    "    strcpy(chave, digitado);",
    "    canonica(chave);",
    "    rewind(f);",
    "    for (int rrn = 0; fread(&a, sizeof(a), 1, f) == 1; rrn++) {",
    "        if (strcmp(a.nome, chave) == 0) {",
    "            printf(\"achei a matricula %d\\n\", a.matricula);",
    "            achados++;",
    "        }",
    "    }",
    "    return achados;",
    "}",
    "",
    "/* chave primária: para no primeiro registro, porque só existe um */",
    "int buscaPorMatricula(FILE *f, int matricula, struct aluno *a) {",
    "    rewind(f);",
    "    for (int rrn = 0; fread(a, sizeof(*a), 1, f) == 1; rrn++) {",
    "        if (a->matricula == matricula) {",
    "            return 1;",
    "        }",
    "    }",
    "    return 0;",
    "}",
    "",
    "int main(void) {",
    "    FILE *f = fopen(\"alunos.dat\", \"w+b\");",
    "    struct aluno alunos[5] = { {1001, \"ANA\"}, {1002, \"BETO\"}, {1003, \"LUIZ\"}, {1004, \"ANA\"}, {1005, \"EVA\"}};",
    "    fwrite(alunos, sizeof(alunos[0]), 5, f);",
    "    buscaPorNome(f, \"ana\");",
    "    struct aluno a;",
    "    buscaPorMatricula(f, 1003, &a);",
    "    printf(\"matricula 1003: %s\\n\", a.nome);",
    "    fclose(f);",
    "    return 0;",
    "}"
  ],
  "steps": [
    {
      "line": 49,
      "caption": "O arquivo alunos.dat tem 5 registros. Cada um tem uma matrícula, que é a chave primária e não se repete, e um nome, que é uma chave secundária e pode se repetir. Os nomes estão guardados em letras maiúsculas.",
      "vars": {},
      "rows": [[{"s": 0, "n": 5, "i": [["ANA", "", 5], ["BETO", "", 6], ["LUIZ", "", 4], ["ANA", "", 5], ["EVA", "", 9]], "l": "nome (chave secundária)"}], [{"s": 0, "n": 5, "i": [["1001", "", 5], ["1002", "", 6], ["1003", "", 4], ["1004", "", 5], ["1005", "", 9]], "l": "matrícula (chave primária)"}]],
      "stack": "main"
    },
    {
      "line": 23,
      "caption": "O usuário digitou \"ana\" em letras minúsculas. Se comparássemos assim, nenhum nome do arquivo seria igual, porque ali está \"ANA\".",
      "vars": {},
      "rows": [[{"s": 0, "n": 5, "i": [["ANA", "", 5], ["BETO", "", 6], ["LUIZ", "", 4], ["ANA", "", 5], ["EVA", "", 9]], "l": "nome (chave secundária)"}], [{"s": 0, "n": 5, "i": [["1001", "", 5], ["1002", "", 6], ["1003", "", 4], ["1004", "", 5], ["1005", "", 9]], "l": "matrícula (chave primária)"}], [{"i": [["a", "c", 1], ["n", "c", 2], ["a", "c", 1]], "l": "chave usada na busca"}]],
      "stack": "buscaPorNome ← main"
    },
    {
      "line": 24,
      "caption": "Aplicamos a forma canônica da chave: tudo em maiúsculas. Agora a chave é \"ANA\" e pode ser comparada com o arquivo.",
      "vars": {},
      "rows": [[{"s": 0, "n": 5, "i": [["ANA", "", 5], ["BETO", "", 6], ["LUIZ", "", 4], ["ANA", "", 5], ["EVA", "", 9]], "l": "nome (chave secundária)"}], [{"s": 0, "n": 5, "i": [["1001", "", 5], ["1002", "", 6], ["1003", "", 4], ["1004", "", 5], ["1005", "", 9]], "l": "matrícula (chave primária)"}], [{"i": [["A", "p", 5], ["N", "p", 6], ["A", "p", 5]], "l": "chave usada na busca"}]],
      "stack": "buscaPorNome ← main"
    },
    {
      "line": 26,
      "caption": "Registro 0 (matrícula 1001): o nome é \"ANA\". Será igual a \"ANA\"? Sim! Achamos um.",
      "vars": {"rrn": 0},
      "rows": [[{"s": 0, "n": 5, "i": [["ANA", "p", 5], ["BETO", "", 6], ["LUIZ", "", 4], ["ANA", "", 5], ["EVA", "", 9]], "l": "nome (chave secundária)"}], [{"s": 0, "n": 5, "i": [["1001", "p", 5], ["1002", "", 6], ["1003", "", 4], ["1004", "", 5], ["1005", "", 9]], "l": "matrícula (chave primária)"}]],
      "stack": "buscaPorNome ← main"
    },
    {
      "line": 26,
      "caption": "Registro 1 (matrícula 1002): o nome é \"BETO\". Será igual a \"ANA\"? Não.",
      "vars": {"rrn": 1},
      "rows": [[{"s": 0, "n": 5, "i": [["ANA", "", 5], ["BETO", "c", 6], ["LUIZ", "", 4], ["ANA", "", 5], ["EVA", "", 9]], "l": "nome (chave secundária)"}], [{"s": 0, "n": 5, "i": [["1001", "", 5], ["1002", "c", 6], ["1003", "", 4], ["1004", "", 5], ["1005", "", 9]], "l": "matrícula (chave primária)"}]],
      "stack": "buscaPorNome ← main"
    },
    {
      "line": 26,
      "caption": "Registro 2 (matrícula 1003): o nome é \"LUIZ\". Será igual a \"ANA\"? Não.",
      "vars": {"rrn": 2},
      "rows": [[{"s": 0, "n": 5, "i": [["ANA", "", 5], ["BETO", "", 6], ["LUIZ", "c", 4], ["ANA", "", 5], ["EVA", "", 9]], "l": "nome (chave secundária)"}], [{"s": 0, "n": 5, "i": [["1001", "", 5], ["1002", "", 6], ["1003", "c", 4], ["1004", "", 5], ["1005", "", 9]], "l": "matrícula (chave primária)"}]],
      "stack": "buscaPorNome ← main"
    },
    {
      "line": 26,
      "caption": "Registro 3 (matrícula 1004): o nome é \"ANA\". Será igual a \"ANA\"? Sim! Achamos um.",
      "vars": {"rrn": 3},
      "rows": [[{"s": 0, "n": 5, "i": [["ANA", "", 5], ["BETO", "", 6], ["LUIZ", "", 4], ["ANA", "p", 5], ["EVA", "", 9]], "l": "nome (chave secundária)"}], [{"s": 0, "n": 5, "i": [["1001", "", 5], ["1002", "", 6], ["1003", "", 4], ["1004", "p", 5], ["1005", "", 9]], "l": "matrícula (chave primária)"}]],
      "stack": "buscaPorNome ← main"
    },
    {
      "line": 26,
      "caption": "Registro 4 (matrícula 1005): o nome é \"EVA\". Será igual a \"ANA\"? Não.",
      "vars": {"rrn": 4},
      "rows": [[{"s": 0, "n": 5, "i": [["ANA", "", 5], ["BETO", "", 6], ["LUIZ", "", 4], ["ANA", "", 5], ["EVA", "c", 9]], "l": "nome (chave secundária)"}], [{"s": 0, "n": 5, "i": [["1001", "", 5], ["1002", "", 6], ["1003", "", 4], ["1004", "", 5], ["1005", "c", 9]], "l": "matrícula (chave primária)"}]],
      "stack": "buscaPorNome ← main"
    },
    {
      "line": 31,
      "caption": "Fim do arquivo. A chave secundária achou 2 registros (matrículas 1001 e 1004). Precisamos ler o arquivo todo, porque podia haver mais alunos com esse nome.",
      "vars": {},
      "rows": [[{"s": 0, "n": 5, "i": [["ANA", "", 5], ["BETO", "", 6], ["LUIZ", "", 4], ["ANA", "", 5], ["EVA", "", 9]], "l": "nome (chave secundária)"}], [{"s": 0, "n": 5, "i": [["1001", "", 5], ["1002", "", 6], ["1003", "", 4], ["1004", "", 5], ["1005", "", 9]], "l": "matrícula (chave primária)"}]],
      "stack": "buscaPorNome ← main"
    },
    {
      "line": 51,
      "caption": "Agora a busca pela chave primária: queremos a matrícula 1003.",
      "vars": {},
      "rows": [[{"s": 0, "n": 5, "i": [["ANA", "", 5], ["BETO", "", 6], ["LUIZ", "", 4], ["ANA", "", 5], ["EVA", "", 9]], "l": "nome (chave secundária)"}], [{"s": 0, "n": 5, "i": [["1001", "", 5], ["1002", "", 6], ["1003", "", 4], ["1004", "", 5], ["1005", "", 9]], "l": "matrícula (chave primária)"}]],
      "stack": "main"
    },
    {
      "line": 38,
      "caption": "Registro 0: a matrícula é 1001. É igual a 1003? Não.",
      "vars": {"rrn": 0},
      "rows": [[{"s": 0, "n": 5, "i": [["ANA", "c", 5], ["BETO", "", 6], ["LUIZ", "", 4], ["ANA", "", 5], ["EVA", "", 9]], "l": "nome (chave secundária)"}], [{"s": 0, "n": 5, "i": [["1001", "c", 5], ["1002", "", 6], ["1003", "", 4], ["1004", "", 5], ["1005", "", 9]], "l": "matrícula (chave primária)"}]],
      "stack": "buscaPorMatricula ← main"
    },
    {
      "line": 38,
      "caption": "Registro 1: a matrícula é 1002. É igual a 1003? Não.",
      "vars": {"rrn": 1},
      "rows": [[{"s": 0, "n": 5, "i": [["ANA", "", 5], ["BETO", "c", 6], ["LUIZ", "", 4], ["ANA", "", 5], ["EVA", "", 9]], "l": "nome (chave secundária)"}], [{"s": 0, "n": 5, "i": [["1001", "", 5], ["1002", "c", 6], ["1003", "", 4], ["1004", "", 5], ["1005", "", 9]], "l": "matrícula (chave primária)"}]],
      "stack": "buscaPorMatricula ← main"
    },
    {
      "line": 38,
      "caption": "Registro 2: a matrícula é 1003. É igual a 1003? Sim!",
      "vars": {"rrn": 2},
      "rows": [[{"s": 0, "n": 5, "i": [["ANA", "", 5], ["BETO", "", 6], ["LUIZ", "p", 4], ["ANA", "", 5], ["EVA", "", 9]], "l": "nome (chave secundária)"}], [{"s": 0, "n": 5, "i": [["1001", "", 5], ["1002", "", 6], ["1003", "p", 4], ["1004", "", 5], ["1005", "", 9]], "l": "matrícula (chave primária)"}]],
      "stack": "buscaPorMatricula ← main"
    },
    {
      "line": 39,
      "caption": "Achamos: é o aluno LUIZ. Como a matrícula é única, podemos parar aqui. Não precisamos ler o resto do arquivo.",
      "vars": {"rrn": 2},
      "rows": [[{"s": 0, "n": 5, "i": [["ANA", "", 5], ["BETO", "", 6], ["LUIZ", "p", 4], ["ANA", "", 5], ["EVA", "", 9]], "l": "nome (chave secundária)"}], [{"s": 0, "n": 5, "i": [["1001", "", 5], ["1002", "", 6], ["1003", "p", 4], ["1004", "", 5], ["1005", "", 9]], "l": "matrícula (chave primária)"}]],
      "stack": "buscaPorMatricula ← main"
    }
  ]
}
```

### Lendo campos separados por `|`

Passe o mouse (ou toque) em cada linha para ver o que ela faz.

```explicado c
#include <stdio.h>
#include <string.h>

int lerCampo(FILE *f, char *campo, char delimitador) { @@ Lê o próximo campo e devolve o tamanho dele, ou -1 se o arquivo acabou.
    int tam = 0, c; @@ `tam` conta os caracteres do campo; `c` guarda cada caractere lido.
    while ((c = fgetc(f)) != EOF) { @@ Lê um caractere por vez até o fim do arquivo.
        if (c == delimitador) { @@ Achou o separador: o campo terminou.
            campo[tam] = '\0'; @@ Fecha o texto do campo.
            return tam; @@ Devolve o tamanho (pode ser 0, se o campo estiver vazio).
        }
        campo[tam++] = (char)c; @@ Ainda é dado do campo: guarda o caractere e avança.
    }
    campo[tam] = '\0'; @@ Fim do arquivo: fecha o último campo, que não tem `|` no final.
    return tam > 0 ? tam : -1; @@ Se não sobrou nada, devolve -1 e o laço do programa principal termina.
}

int main(void) {
    FILE *f = fopen("campos.txt", "w+"); @@ Abre (e cria) um arquivo de texto para escrever e ler.
    fputs("Ana Souza|Sistemas|Mariana", f); @@ Grava três campos separados por `|`.
    rewind(f); @@ Volta ao início do arquivo para poder ler.
    char campo[50]; @@ Área onde cada campo lido será guardado.
    int contador = 0; @@ Conta quantos campos já foram lidos.
    while (lerCampo(f, campo, '|') >= 0) { @@ Repete enquanto ainda existir campo para ler.
        contador++; @@ Mais um campo lido.
        printf("Campo #%d: %s\n", contador, campo); @@ Mostra o número e o conteúdo do campo.
    }
    fclose(f); @@ Fecha o arquivo.
    return 0;
}
```

A saída do programa é:

```text
Campo #1: Ana Souza
Campo #2: Sistemas
Campo #3: Mariana
```

## Teste rápido

```quiz
{
  "question": "Em um arquivo de alunos, a matrícula de cada aluno é usada para localizar o registro. Como chamamos a matrícula?",
  "options": [
    { "text": "Registro", "correct": false },
    { "text": "Chave", "correct": true },
    { "text": "Buffer", "correct": false }
  ],
  "correctFeedback": "✅ Correto! A chave é o campo que identifica o registro e é usada na pesquisa.",
  "incorrectFeedback": "❌ Ainda não. O registro é o conjunto de campos; o campo que identifica o registro é a chave."
}
```

```quiz
{
  "question": "Em um cadastro de alunos, qual campo é a melhor escolha de chave primária?",
  "options": [
    { "text": "Nome", "correct": false },
    { "text": "Matrícula", "correct": true },
    { "text": "Curso", "correct": false }
  ],
  "correctFeedback": "✅ Correto! A matrícula identifica um único aluno. Nome e curso se repetem, então servem melhor como chaves secundárias.",
  "incorrectFeedback": "❌ Ainda não. A chave primária precisa identificar UM registro. Nomes e cursos se repetem entre alunos."
}
```
