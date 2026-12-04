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

```c
typedef struct {
    char nome[30];
    char curso[20];
    char cidade[20];
} Aluno;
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

Grava dois registros e pergunta ao arquivo quantos bytes ele tem.

```c
#include <stdio.h>
#include <string.h>

typedef struct {
    char nome[30];
    char curso[20];
    char cidade[20];
} Aluno;

int main(void) {
    Aluno a;
    memset(&a, 0, sizeof(a));          /* zera tudo: sem lixo no arquivo */
    strcpy(a.nome, "Ana Souza");
    strcpy(a.curso, "Sistemas");
    strcpy(a.cidade, "Mariana");

    printf("tamanho do registro: %zu bytes\n", sizeof(Aluno));
    printf("bytes usados pelos dados: %zu\n", strlen(a.nome) + strlen(a.curso) + strlen(a.cidade));

    FILE *f = fopen("alunos.dat", "wb");
    fwrite(&a, sizeof(Aluno), 1, f);
    fwrite(&a, sizeof(Aluno), 1, f);
    fclose(f);

    f = fopen("alunos.dat", "rb");
    fseek(f, 0, SEEK_END);
    printf("tamanho do arquivo com 2 registros: %ld bytes\n", ftell(f));
    fclose(f);
    return 0;
}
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
