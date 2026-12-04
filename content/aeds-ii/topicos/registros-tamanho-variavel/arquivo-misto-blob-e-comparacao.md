## Objetivos de aprendizagem

Ao final desta página, você vai conseguir:

- Explicar o que é um arquivo misto e para que serve o código de tipo de registro.
- Explicar o que é um BLOB e como ele é guardado.
- Relacionar registros variáveis e blocos (espalhada e não espalhada).
- Comparar registros fixos e variáveis em espaço, acesso e reaproveitamento.

## Conexão com a Trilha

Já sabemos delimitar e ler registros variáveis. Falta ver dois casos do dia a dia, os arquivos com tipos diferentes de registro e os campos muito grandes (BLOB), e comparar tudo com o tamanho fixo. Isso prepara o próximo tópico, sobre ordenação em disco e reutilização de espaço.

### Arquivo misto

Os registros de tamanho variável aparecem por vários motivos:

- campos de tamanho variável, como o nome;
- campos com vários valores;
- campos opcionais;
- **arquivos mistos**.

Em um **arquivo misto**, registros de **tipos diferentes** convivem no mesmo arquivo. Por exemplo, alunos e disciplinas. Cada registro começa com um **código de tipo de registro**. Com ele, o programa sabe como interpretar o que vem depois. O cabeçalho do arquivo descreve esses códigos.

Experimente no arquivo abaixo. Edite as linhas, acrescente um registro de outro tipo e depois troque para **Sem o código do tipo**: sem ele, o programa lê tudo como aluno, e as disciplinas saem erradas.

```arquivomisto
{
  "title": "Um arquivo misto: alunos e disciplinas",
  "dica": "Digite um tipo que o cabeçalho não conhece, como X ???, e tire ou ponha campos de uma linha.",
  "linhas": [
    "A Ana;Sistemas",
    "D AEDS2;60",
    "A Bruno;Civil",
    "D BD;45"
  ],
  "modo": "com"
}
```

### Campos grandes: BLOB

Um campo que guarda um objeto grande e sem estrutura é chamado de **BLOB**. Pode ser uma imagem, um vídeo, um áudio ou um texto livre.

Em geral o BLOB é guardado **separadamente** do registro, em blocos de disco próprios. O registro guarda só um **ponteiro** para ele.

Mude o tamanho da foto e a quantidade de alunos e compare: o que acontece com o custo de listar só os nomes quando a foto fica dentro do registro?

```blob
{
  "title": "Foto do aluno: separada ou dentro do registro",
  "dica": "Escolha uma foto grande e 10 000 alunos, e compare as duas linhas da parte 2.",
  "nome": "Ana Souza",
  "curso": "Sistemas",
  "bloco": 4096,
  "foto": 2,
  "qtd": 1
}
```

### Registros variáveis e blocos

Como vimos na blocagem, com registros de tamanho variável podemos usar dois tipos de organização:

- **Espalhada:** o registro pode cruzar de um bloco para outro. Assim aproveitamos toda a sobra.
- **Não espalhada:** cada registro fica inteiro dentro de um bloco. A sobra no fim de cada bloco passa a variar de bloco para bloco, porque não existe um tamanho de registro único.

Mude os tamanhos dos registros e do bloco e alterne entre as duas organizações. Repare que, na não espalhada, a sobra é diferente em cada bloco.

```blocosvariavel
{
  "title": "Registros de tamanhos diferentes em blocos",
  "dica": "Aumente um registro até ele não caber no fim do bloco e veja o que muda em cada organização.",
  "bloco": 100,
  "tamanhos": [30, 45, 28, 60, 38, 50],
  "espalhada": false
}
```

### Comparando com tamanho fixo

| Aspecto | Tamanho fixo | Tamanho variável |
|---|---|---|
| Espaço usado | Maior (fragmentação interna) | Menor |
| Achar o registro `n` | Conta direta com o RRN | Varrer o arquivo ou usar índice de offsets |
| Código | Simples | Mais trabalhoso |
| Reaproveitar buracos | Fácil (todos iguais) | Difícil (tamanhos diferentes) |
| Bom quando | Os dados têm tamanho parecido | Os tamanhos variam muito |

Agora compare na prática. Mude os registros e veja o espaço, a busca e o reaproveitamento de buracos nas duas formas. Tente deixar todos os registros do mesmo tamanho e depois muito diferentes, e grave no buraco um registro maior que o removido.

```fixovariavel
{
  "title": "Os mesmos registros, de tamanho fixo e variável",
  "campos": ["nome", "curso", "cidade"],
  "tamanhos": [30, 20, 20],
  "cab": 0,
  "registros": [
    "Ana Souza;Sistemas;Mariana",
    "Bruno Lima;Civil;Ouro Preto",
    "Carla;Minas;Itabirito"
  ],
  "alvo": 2,
  "removido": 1,
  "novo": "Davi Alves de Medeiros;Medicina;Ouro Preto"
}
```

## Código em C

O arquivo abaixo é misto. Cada linha é um registro, e o primeiro caractere é o **código do tipo**. A letra `A` quer dizer aluno, a letra `D` quer dizer disciplina, e há uma linha `X` que o programa não conhece. Nas animações, cada tipo tem a sua cor.

Clique em **Executar**. Repare que o programa lê o código do tipo primeiro e só depois decide como interpretar os campos.

```codigo
{
  "title": "Arquivo misto passo a passo",
  "code": [
    "#include <stdio.h>",
    "#include <string.h>",
    "",
    "/* Arquivo misto: cada linha é um registro e o primeiro caractere é o código do tipo.",
    "   'A' = aluno (nome;curso)    'D' = disciplina (nome;carga horária) */",
    "void lerMisto(FILE *f) {",
    "    char linha[64];",
    "    for (int n = 0; fgets(linha, sizeof(linha), f) != NULL; n++) {",
    "        linha[strcspn(linha, \"\\n\")] = '\\0';",
    "        char tipo = linha[0];",
    "        char *dados = linha + 2;",
    "        if (tipo == 'A') {",
    "            char nome[20], curso[20];",
    "            sscanf(dados, \"%19[^;];%19s\", nome, curso);",
    "            printf(\"aluno: nome = %s, curso = %s\\n\", nome, curso);",
    "        } else if (tipo == 'D') {",
    "            char nome[20];",
    "            int carga;",
    "            sscanf(dados, \"%19[^;];%d\", nome, &carga);",
    "            printf(\"disciplina: nome = %s, carga = %d horas\\n\", nome, carga);",
    "        } else {",
    "            printf(\"tipo desconhecido: %c\\n\", tipo);",
    "        }",
    "    }",
    "}",
    "",
    "int main(void) {",
    "    FILE *f = fopen(\"misto.txt\", \"w+\");",
    "    fputs(\"A Ana;Sistemas\\n\", f);",
    "    fputs(\"D AEDS2;60\\n\", f);",
    "    fputs(\"A Bruno;Civil\\n\", f);",
    "    fputs(\"D BD;45\\n\", f);",
    "    fputs(\"X ???\\n\", f);",
    "    rewind(f);",
    "    lerMisto(f);",
    "    fclose(f);",
    "    return 0;",
    "}"
  ],
  "steps": [
    {
      "line": 12,
      "caption": "Lemos o registro 0. O primeiro caractere é o código do tipo de registro: 'A'. O programa decide o que fazer a partir dele.",
      "vars": {"n": 0, "tipo": "'A'"},
      "rows": [[{"s": 0, "n": 5, "i": [["A", "c", 6], ["D", "", 2], ["A", "", 6], ["D", "", 2], ["X", "", 0]], "l": "arquivo (A = aluno, D = disciplina)"}]],
      "stack": "lerMisto ← main"
    },
    {
      "line": 14,
      "caption": "O código 'A' quer dizer aluno. Então os dados são nome e curso, separados por ';'. O sscanf separa os dois campos: nome = Ana e curso = Sistemas.",
      "vars": {"n": 0},
      "rows": [[{"s": 0, "n": 5, "i": [["A", "p", 6], ["D", "", 2], ["A", "", 6], ["D", "", 2], ["X", "", 0]], "l": "arquivo (A = aluno, D = disciplina)"}], [{"i": [["Ana", "p", 5], ["Sistemas", "p", 0]], "l": "campos de um aluno (nome; curso)"}]],
      "stack": "lerMisto ← main"
    },
    {
      "line": 12,
      "caption": "Lemos o registro 1. O primeiro caractere é o código do tipo de registro: 'D'. O programa decide o que fazer a partir dele.",
      "vars": {"n": 1, "tipo": "'D'"},
      "rows": [[{"s": 0, "n": 5, "i": [["A", "", 6], ["D", "c", 2], ["A", "", 6], ["D", "", 2], ["X", "", 0]], "l": "arquivo (A = aluno, D = disciplina)"}]],
      "stack": "lerMisto ← main"
    },
    {
      "line": 19,
      "caption": "O código 'D' quer dizer disciplina. Então os dados são nome e carga horária (um número). O sscanf lê nome = AEDS2 e carga = 60.",
      "vars": {"n": 1},
      "rows": [[{"s": 0, "n": 5, "i": [["A", "", 6], ["D", "p", 2], ["A", "", 6], ["D", "", 2], ["X", "", 0]], "l": "arquivo (A = aluno, D = disciplina)"}], [{"i": [["AEDS2", "p", 5], ["60", "p", 7]], "l": "campos de uma disciplina (nome; carga horária)"}]],
      "stack": "lerMisto ← main"
    },
    {
      "line": 12,
      "caption": "Lemos o registro 2. O primeiro caractere é o código do tipo de registro: 'A'. O programa decide o que fazer a partir dele.",
      "vars": {"n": 2, "tipo": "'A'"},
      "rows": [[{"s": 0, "n": 5, "i": [["A", "", 6], ["D", "", 2], ["A", "c", 6], ["D", "", 2], ["X", "", 0]], "l": "arquivo (A = aluno, D = disciplina)"}]],
      "stack": "lerMisto ← main"
    },
    {
      "line": 14,
      "caption": "O código 'A' quer dizer aluno. Então os dados são nome e curso, separados por ';'. O sscanf separa os dois campos: nome = Bruno e curso = Civil.",
      "vars": {"n": 2},
      "rows": [[{"s": 0, "n": 5, "i": [["A", "", 6], ["D", "", 2], ["A", "p", 6], ["D", "", 2], ["X", "", 0]], "l": "arquivo (A = aluno, D = disciplina)"}], [{"i": [["Bruno", "p", 6], ["Civil", "p", 8]], "l": "campos de um aluno (nome; curso)"}]],
      "stack": "lerMisto ← main"
    },
    {
      "line": 12,
      "caption": "Lemos o registro 3. O primeiro caractere é o código do tipo de registro: 'D'. O programa decide o que fazer a partir dele.",
      "vars": {"n": 3, "tipo": "'D'"},
      "rows": [[{"s": 0, "n": 5, "i": [["A", "", 6], ["D", "", 2], ["A", "", 6], ["D", "c", 2], ["X", "", 0]], "l": "arquivo (A = aluno, D = disciplina)"}]],
      "stack": "lerMisto ← main"
    },
    {
      "line": 19,
      "caption": "O código 'D' quer dizer disciplina. Então os dados são nome e carga horária (um número). O sscanf lê nome = BD e carga = 45.",
      "vars": {"n": 3},
      "rows": [[{"s": 0, "n": 5, "i": [["A", "", 6], ["D", "", 2], ["A", "", 6], ["D", "p", 2], ["X", "", 0]], "l": "arquivo (A = aluno, D = disciplina)"}], [{"i": [["BD", "p", 6], ["45", "p", 5]], "l": "campos de uma disciplina (nome; carga horária)"}]],
      "stack": "lerMisto ← main"
    },
    {
      "line": 12,
      "caption": "Lemos o registro 4. O primeiro caractere é o código do tipo de registro: 'X'. O programa decide o que fazer a partir dele.",
      "vars": {"n": 4, "tipo": "'X'"},
      "rows": [[{"s": 0, "n": 5, "i": [["A", "", 6], ["D", "", 2], ["A", "", 6], ["D", "", 2], ["X", "c", 0]], "l": "arquivo (A = aluno, D = disciplina)"}]],
      "stack": "lerMisto ← main"
    },
    {
      "line": 22,
      "caption": "O código 'X' não está na lista de tipos conhecidos. O programa avisa e continua com o próximo registro.",
      "vars": {"n": 4, "tipo": "'X'"},
      "rows": [[{"s": 0, "n": 5, "i": [["A", "", 6], ["D", "", 2], ["A", "", 6], ["D", "", 2], ["X", "p", 0]], "l": "arquivo (A = aluno, D = disciplina)"}]],
      "stack": "lerMisto ← main"
    },
    {
      "line": 25,
      "caption": "Fim do arquivo. O mesmo arquivo guardou dois tipos de registro. O código do tipo, no começo de cada um, disse ao programa como interpretar o resto.",
      "vars": {},
      "rows": [[{"s": 0, "n": 5, "i": [["A", "", 6], ["D", "", 2], ["A", "", 6], ["D", "", 2], ["X", "", 0]], "l": "arquivo (A = aluno, D = disciplina)"}]],
      "stack": "lerMisto ← main"
    }
  ]
}
```

Se preferir ler o programa inteiro, com uma explicação em cada linha, passe o mouse (ou toque) sobre as linhas abaixo:

```explicado c
#include <stdio.h> @@ Funções de arquivo e de tela.
#include <string.h> @@ `strcspn`, para tirar o `\n` do fim da linha.

/* Arquivo misto: cada linha é um registro e o primeiro caractere é o código do tipo. @@ Comentário: cada linha do arquivo é um registro, e a primeira letra diz o tipo.
   'A' = aluno (nome;curso)    'D' = disciplina (nome;carga horária) */ @@ Tipo `A` é aluno (nome;curso) e tipo `D` é disciplina (nome;carga horária).
void lerMisto(FILE *f) { @@ Lê o arquivo inteiro e mostra cada registro conforme o seu tipo.
    char linha[64]; @@ Guarda uma linha (um registro) por vez.
    for (int n = 0; fgets(linha, sizeof(linha), f) != NULL; n++) { @@ Lê o arquivo linha por linha, até acabar.
        linha[strcspn(linha, "\n")] = '\0'; @@ Troca o `\n` do fim por fim de texto.
        char tipo = linha[0]; @@ O primeiro caractere diz que tipo de registro é.
        char *dados = linha + 2; @@ Os dados começam depois do tipo e do espaço.
        if (tipo == 'A') { @@ Registro de **aluno**: nome e curso.
            char nome[20], curso[20]; @@ Espaço para os dois campos do aluno.
            sscanf(dados, "%19[^;];%19s", nome, curso); @@ Separa os campos no `;`: o nome vai até o `;` e o curso é o resto.
            printf("aluno: nome = %s, curso = %s\n", nome, curso); @@ Mostra o aluno lido.
        } else if (tipo == 'D') { @@ Registro de **disciplina**: nome e carga horária.
            char nome[20]; @@ Espaço para o nome da disciplina.
            int carga; @@ A carga horária é um número inteiro.
            sscanf(dados, "%19[^;];%d", nome, &carga); @@ O segundo campo é lido como número.
            printf("disciplina: nome = %s, carga = %d horas\n", nome, carga); @@ Mostra a disciplina lida.
        } else { @@ Qualquer outro tipo cai aqui.
            printf("tipo desconhecido: %c\n", tipo); @@ Um tipo que o programa não conhece.
        } @@ Fim do `if/else`: o tipo já foi tratado.
    } @@ Fim do `for`: passa para a próxima linha do arquivo.
} @@ Fim da função `lerMisto`.

int main(void) { @@ Início do programa.
    FILE *f = fopen("misto.txt", "w+"); @@ Cria o arquivo, aberto para escrita e leitura.
    fputs("A Ana;Sistemas\n", f); @@ Aluno.
    fputs("D AEDS2;60\n", f); @@ Disciplina.
    fputs("A Bruno;Civil\n", f); @@ Mais um aluno.
    fputs("D BD;45\n", f); @@ Mais uma disciplina.
    fputs("X ???\n", f); @@ Um tipo inventado, para mostrar o caso desconhecido.
    rewind(f); @@ Volta ao início do arquivo para ler.
    lerMisto(f); @@ Lê o arquivo e mostra cada registro na tela.
    fclose(f); @@ Fecha o arquivo.
    return 0; @@ Termina o programa sem erro.
} @@ Fim do `main`.
```

Ao executar, o programa escreve na tela:

```text
aluno: nome = Ana, curso = Sistemas
disciplina: nome = AEDS2, carga = 60 horas
aluno: nome = Bruno, curso = Civil
disciplina: nome = BD, carga = 45 horas
tipo desconhecido: X
```

## Teste rápido

```quiz
{
  "question": "Um arquivo de cadastro tem campos como \"observações\" que variam de 0 a 2000 bytes. Qual organização tende a usar MENOS espaço?",
  "options": [
    { "text": "Registros de tamanho fixo, reservando 2000 bytes para observações", "correct": false },
    { "text": "Registros de tamanho variável", "correct": true },
    { "text": "As duas usam o mesmo espaço", "correct": false }
  ],
  "correctFeedback": "✅ Correto! No tamanho fixo, a maioria dos registros desperdiçaria quase todo o espaço reservado.",
  "incorrectFeedback": "❌ Ainda não. Reservar o pior caso em todos os registros desperdiça muito espaço (fragmentação interna). O tamanho variável usa só o necessário."
}
```

```quiz
{
  "question": "Em um arquivo misto com registros de alunos e de disciplinas, para que serve o código de tipo de registro?",
  "options": [
    { "text": "Guardar o tamanho do registro em bytes", "correct": false },
    { "text": "Marcar o fim do arquivo", "correct": false },
    { "text": "Dizer ao programa como interpretar o que vem depois dele", "correct": true }
  ],
  "correctFeedback": "✅ Correto! O código de tipo, no começo de cada registro, indica se o que vem a seguir é um aluno ou uma disciplina.",
  "incorrectFeedback": "❌ Ainda não. O tamanho e o fim do arquivo são outras informações. O código de tipo só identifica o tipo do registro, para o programa saber como ler os campos."
}
```

