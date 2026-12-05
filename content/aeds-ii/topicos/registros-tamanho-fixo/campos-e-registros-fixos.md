## Objetivos de aprendizagem

- Entender o que é um registro de tamanho fixo.
- Declarar a `struct` e medir com `sizeof`.
- Descobrir por que o `sizeof` pode passar da soma dos campos.

## Conceitos

- **Campo**: a menor informação com nome (`nome`, `curso`).
- **Registro**: o conjunto de campos de uma mesma entidade, como um aluno.
- **Arquivo**: uma sequência de registros gravados em disco.

## O que é?

> Todo registro tem **o mesmo número de bytes**. Todo campo também.

O tamanho de cada campo é decidido **antes de gravar**. Isso gera dois casos:

- **Sobrou espaço**: o dado é menor que o campo e o resto fica reservado sem uso. É a **fragmentação interna**.
- **Faltou espaço**: o dado é maior que o campo e o excedente é **cortado** (truncado).

Atenção: o campo é medido em **bytes**, não em letras. Em UTF-8, uma letra acentuada (`ã`, `é`) ocupa 2 bytes.

| Campo | Tipo em C | Bytes |
|:---|:---|---:|
| `nome` | `char[30]` | 30 |
| `curso` | `char[20]` | 20 |
| `cidade` | `char[20]` | 20 |
| **Registro** | `Aluno` | **70** |

## Teste você mesmo

Digite nos campos e mexa nos tamanhos. O que sobra é **fragmentação interna**.

```registro
{
  "title": "Monte o registro de um aluno",
  "dica": "Escreva um nome bem longo, ou use acentos (`ã` ocupa 2 bytes). Depois diminua o campo no controle de tamanho.",
  "campos": [
    { "nome": "nome", "bytes": 30, "valor": "Ana Souza" },
    { "nome": "curso", "bytes": 20, "valor": "Sistemas" },
    { "nome": "cidade", "bytes": 20, "valor": "Mariana" }
  ]
}
```

- Campo **pequeno** demais: o dado é cortado.
- Campo **grande** demais: o espaço é desperdiçado.

### Como usar

- **Caixa de texto**: digite o valor do campo.
- **Controle "tamanho"**: muda quantos bytes o campo reserva. O texto ao lado mostra em que bytes do registro ele fica.
- **Quadradinhos**: cada um é 1 byte. Os coloridos guardam dado; os vazios são fragmentação interna.
- **Aviso ⚠**: aparece quando o texto não cabe e mostra o trecho que foi cortado.
- **Resumo no fim**: bytes com dado, bytes reservados, a porcentagem de desperdício e quanto isso daria com 1 milhão de registros.

## A struct em C

Passe o mouse (ou toque) em cada linha para ver o que ela faz.

```explicado c
typedef struct { @@ Define um novo tipo: um **registro** que agrupa vários campos.
    char nome[30]; @@ Campo de texto com **30 bytes** reservados, qualquer que seja o nome.
    char curso[20]; @@ Campo de texto com **20 bytes** reservados.
    char cidade[20]; @@ Campo de texto com **20 bytes** reservados.
} Aluno; @@ O tipo se chama `Aluno`. Total: 30 + 20 + 20 = **70 bytes** por registro.
```

- Use `char nome[30]`, nunca `char *nome`: o ponteiro guarda só um endereço, não o texto.
- Use `memset` para zerar o registro antes de preencher.

## Alinhamento

O processador lê a memória com mais eficiência quando um dado começa em um endereço **múltiplo do seu tamanho**: um `int` de 4 bytes começa no byte 0, 4, 8... Por isso o compilador segue duas regras:

1. Cada campo começa em um múltiplo do **seu alinhamento**. Se não der, ele insere bytes de **preenchimento** (*padding*) antes do campo.
2. O tamanho total da struct é múltiplo do **maior alinhamento** entre os campos. Se não for, o preenchimento vem no final.

Por isso o `sizeof` pode ser maior que a soma dos campos, e a **ordem** dos campos muda quanto preenchimento aparece.

```alinhamento
{
  "title": "Arrume a struct",
  "dica": "Use as setas para mudar a ordem dos campos. Desafio: ache uma ordem **sem** preenchimento.",
  "campos": [
    { "decl": "char tipo", "bytes": 1, "align": 1 },
    { "decl": "int codigo", "bytes": 4, "align": 4 },
    { "decl": "char sigla[3]", "bytes": 3, "align": 1 }
  ]
}
```

### Como usar

- **Lista de campos**: use ↑ e ↓ para trocar a ordem em que eles são declarados na struct.
- **Faixa de memória**: cada quadrado é 1 byte, colorido pelo campo a que pertence. Os vermelhos (`pad`) são preenchimento. A régua embaixo numera os bytes.
- **Resumo**: compara a soma dos campos com o `sizeof` e mostra quantos bytes são preenchimento.
- **Mostrar uma boa ordem**: aplica uma ordem sem desperdício. **Reiniciar** volta à ordem original.

> Nunca some os campos de cabeça. Use sempre `sizeof(Aluno)`.

## Código em C

Grava dois registros e pergunta ao arquivo quantos bytes ele tem. Clique em **Executar** e acompanhe a linha amarela.

- **▶ Executar** roda os passos sozinho. **Próximo ›** e **‹ Anterior** andam um passo por vez.
- A **linha amarela** marca o ponto do código em que o programa está. A legenda abaixo do desenho explica o que ela faz.
- Em cima está o registro `a` na memória, campo por campo. O bonequinho **colorido** é o dado; o **apagado** é espaço reservado e sem uso (fragmentação interna).
- Embaixo está o arquivo: cada **R** é um registro de 70 bytes e o número abaixo dele é o byte onde ele começa.

```codigo
{"title":"Gravando registros de tamanho fixo passo a passo","code":"#include <stdio.h>\n#include <string.h>\n\ntypedef struct {\n    char nome[30];\n    char curso[20];\n    char cidade[20];\n} Aluno;\n\nint main(void) {\n    Aluno a;\n    memset(&a, 0, sizeof(a));          /* zera tudo: sem lixo no arquivo */\n    strcpy(a.nome, \"Ana Souza\");\n    strcpy(a.curso, \"Sistemas\");\n    strcpy(a.cidade, \"Mariana\");\n\n    printf(\"tamanho do registro: %zu bytes\\n\", sizeof(Aluno));\n    printf(\"bytes usados pelos dados: %zu\\n\", strlen(a.nome) + strlen(a.curso) + strlen(a.cidade));\n\n    FILE *f = fopen(\"alunos.dat\", \"wb\");\n    fwrite(&a, sizeof(Aluno), 1, f);\n    fwrite(&a, sizeof(Aluno), 1, f);\n    fclose(f);\n\n    f = fopen(\"alunos.dat\", \"rb\");\n    fseek(f, 0, SEEK_END);\n    printf(\"tamanho do arquivo com 2 registros: %ld bytes\\n\", ftell(f));\n    fclose(f);\n    return 0;\n}","steps":[{"line":11,"caption":"`Aluno a;` reserva 70 bytes na memória (30 + 20 + 20), um campo depois do outro. Ainda não escrevemos nada, então esses bytes têm **lixo**: o que estava ali antes.","vars":{},"rows":[[{"s":0,"n":3.2,"i":[["lixo","",0]],"l":"nome: 30 bytes"},{"s":3.2,"n":2.4,"i":[["lixo","",0]],"l":"curso: 20 bytes"},{"s":5.6,"n":2.4,"i":[["lixo","",0]],"l":"cidade: 20 bytes"}]],"stack":"main"},{"line":12,"caption":"`memset` preenche os 70 bytes com zero. Agora todos os campos estão **vazios**. Isso evita gravar lixo no arquivo.","vars":{"bytes zerados":70},"rows":[[{"s":0,"n":3.2,"i":[["vazio","g",0]],"l":"nome: 30 bytes"},{"s":3.2,"n":2.4,"i":[["vazio","g",0]],"l":"curso: 20 bytes"},{"s":5.6,"n":2.4,"i":[["vazio","g",0]],"l":"cidade: 20 bytes"}]],"stack":"main"},{"line":13,"caption":"`strcpy` copia as 9 letras de \"Ana Souza\" para o campo `nome`, que reservou 30 bytes. Os outros 21 bytes continuam zerados: é a **fragmentação interna**.","vars":{},"rows":[[{"s":0,"n":3.2,"i":[["Ana Souza","p",6]],"l":"nome: 9 de 30"},{"s":3.2,"n":2.4,"i":[["vazio","g",0]],"l":"curso: 20 bytes"},{"s":5.6,"n":2.4,"i":[["vazio","g",0]],"l":"cidade: 20 bytes"}]],"stack":"main"},{"line":14,"caption":"Mesma coisa no `curso`: 8 letras em um campo de 20 bytes. Sobram 12.","vars":{},"rows":[[{"s":0,"n":3.2,"i":[["Ana Souza","",6]],"l":"nome: 9 de 30"},{"s":3.2,"n":2.4,"i":[["Sistemas","p",4]],"l":"curso: 8 de 20"},{"s":5.6,"n":2.4,"i":[["vazio","g",0]],"l":"cidade: 20 bytes"}]],"stack":"main"},{"line":15,"caption":"E na `cidade`: 7 letras em 20 bytes. Sobram 13. O registro está preenchido.","vars":{},"rows":[[{"s":0,"n":3.2,"i":[["Ana Souza","",6]],"l":"nome: 9 de 30"},{"s":3.2,"n":2.4,"i":[["Sistemas","",4]],"l":"curso: 8 de 20"},{"s":5.6,"n":2.4,"i":[["Mariana","p",2]],"l":"cidade: 7 de 20"}]],"stack":"main"},{"line":17,"caption":"`sizeof(Aluno)` = 30 + 20 + 20 = **70** bytes. É o tamanho dos **campos**, não do texto: seria 70 mesmo com o registro vazio. (Só há `char`, então o compilador não precisa de preenchimento.)","vars":{"sizeof(Aluno)":70},"rows":[[{"s":0,"n":3.2,"i":[["Ana Souza","",6]],"l":"nome: 9 de 30","a":1},{"s":3.2,"n":2.4,"i":[["Sistemas","",4]],"l":"curso: 8 de 20","a":1},{"s":5.6,"n":2.4,"i":[["Mariana","",2]],"l":"cidade: 7 de 20","a":1}]],"stack":"main"},{"line":18,"caption":"`strlen` conta só as letras: 9 + 8 + 7 = **24** bytes de dado. Os outros 70 − 24 = **46** bytes (os apagados) são fragmentação interna.","vars":{"bytes de dado":24,"bytes sem uso":46},"rows":[[{"s":0,"n":3.2,"i":[["9","p",6],["21","g",0]],"l":"nome: 9 + 21"},{"s":3.2,"n":2.4,"i":[["8","p",4],["12","g",0]],"l":"curso: 8 + 12"},{"s":5.6,"n":2.4,"i":[["7","p",2],["13","g",0]],"l":"cidade: 7 + 13"}]],"stack":"main"},{"line":20,"caption":"`fopen` com `\"wb\"` cria o arquivo `alunos.dat` vazio, em modo binário. A cabeça de gravação está no byte 0.","vars":{"cabeça (byte)":0},"rows":[[{"s":0,"n":3.2,"i":[["Ana Souza","",6]],"l":"nome: 9 de 30"},{"s":3.2,"n":2.4,"i":[["Sistemas","",4]],"l":"curso: 8 de 20"},{"s":5.6,"n":2.4,"i":[["Mariana","",2]],"l":"cidade: 7 de 20"}],[{"s":0,"n":8,"i":[["·","g",0]],"l":"alunos.dat (vazio)"}]],"stack":"main"},{"line":21,"caption":"`fwrite` copia **70 bytes** (`sizeof(Aluno)` × 1 registro) de `a` para o arquivo, inclusive os bytes vazios. O registro R0 fica nos bytes 0 a 69.","vars":{"cabeça (byte)":70},"rows":[[{"s":0,"n":3.2,"i":[["Ana Souza","",6]],"l":"nome: 9 de 30","a":1},{"s":3.2,"n":2.4,"i":[["Sistemas","",4]],"l":"curso: 8 de 20","a":1},{"s":5.6,"n":2.4,"i":[["Mariana","",2]],"l":"cidade: 7 de 20","a":1}],[{"s":0,"n":8,"i":[["R0","p",6],["·","g",0]],"l":"alunos.dat"}],[{"s":0,"n":8,"i":[["0","",6],["70","",0]],"l":"byte onde começa cada registro"}]],"stack":"main"},{"line":22,"caption":"Gravamos o mesmo registro de novo. Ele vai logo depois do primeiro: R1 ocupa os bytes 70 a 139. Cada registro tem exatamente 70 bytes, sem separador entre eles.","vars":{"cabeça (byte)":140},"rows":[[{"s":0,"n":3.2,"i":[["Ana Souza","",6]],"l":"nome: 9 de 30","a":1},{"s":3.2,"n":2.4,"i":[["Sistemas","",4]],"l":"curso: 8 de 20","a":1},{"s":5.6,"n":2.4,"i":[["Mariana","",2]],"l":"cidade: 7 de 20","a":1}],[{"s":0,"n":8,"i":[["R0","",6],["R1","p",7],["·","g",0]],"l":"alunos.dat"}],[{"s":0,"n":8,"i":[["0","",6],["70","",7],["140","",0]],"l":"byte onde começa cada registro"}]],"stack":"main"},{"line":26,"caption":"Depois de `fclose`, o arquivo é aberto de novo, só para leitura. `fseek(f, 0, SEEK_END)` leva a cabeça de leitura até o **fim** do arquivo, sem ler nada.","vars":{"cabeça (byte)":140},"rows":[[{"s":0,"n":8,"i":[["R0","",6],["R1","",7],["fim","c",0]],"l":"alunos.dat"}],[{"s":0,"n":8,"i":[["0","",6],["70","",7],["140","c",0]],"l":"byte onde começa cada registro"}]],"stack":"main"},{"line":27,"caption":"`ftell` diz em que byte a cabeça está: **140**. Como ela está no fim, esse número é o tamanho do arquivo: 2 registros × 70 bytes. Com tamanho fixo, dá para prever o tamanho do arquivo só com uma conta.","vars":{"cabeça (byte)":140,"2 × 70":140},"rows":[[{"s":0,"n":8,"i":[["R0","",6],["R1","",7],["fim","c",0]],"l":"alunos.dat"}],[{"s":0,"n":8,"i":[["0","",6],["70","",7],["140","c",0]],"l":"byte onde começa cada registro"}]],"stack":"main"}]}
```

A saída do programa é:

```text
tamanho do registro: 70 bytes
bytes usados pelos dados: 24
tamanho do arquivo com 2 registros: 140 bytes
```

> 2 registros × 70 bytes = **140 bytes**. Essa regularidade é a chave da próxima página.

## Teste rápido

```quiz
{
  "question": "Em um arquivo de registros de tamanho fixo, o campo nome tem 30 bytes. Quantos bytes o campo ocupa para o nome \"Rui\"?",
  "options": [
    { "text": "3 bytes, só os caracteres do nome", "correct": false },
    { "text": "30 bytes, o tamanho reservado para o campo", "correct": true },
    { "text": "4 bytes, o nome mais o terminador", "correct": false }
  ],
  "correctFeedback": "✅ Correto! O campo tem sempre o mesmo tamanho. O que sobra fica sem uso e é fragmentação interna.",
  "incorrectFeedback": "❌ Ainda não. No tamanho fixo, o espaço do campo é reservado de antemão e não muda com o dado."
}
```

```quiz
{
  "question": "Por que se deve usar sizeof(Aluno), e não somar os tamanhos dos campos à mão?",
  "options": [
    { "text": "Porque o compilador pode inserir bytes de preenchimento (padding) e o sizeof já os conta", "correct": true },
    { "text": "Porque a soma dos campos é sempre maior que o sizeof", "correct": false },
    { "text": "Porque o sizeof só funciona com campos de texto", "correct": false }
  ],
  "correctFeedback": "✅ Correto! O alinhamento pode deixar o sizeof maior que a soma dos campos, e é o sizeof que vale para gravar e para calcular posições.",
  "incorrectFeedback": "❌ Ainda não. O compilador alinha os campos na memória e pode acrescentar bytes entre eles. O sizeof devolve o tamanho real da struct."
}
```
