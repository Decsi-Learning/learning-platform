## Especificação, Interface e Implementação de TADs

## Objetivos de aprendizagem

- Distinguir especificação, interface e implementação.
- Identificar pré-condições, pós-condições e invariantes.
- Implementar e utilizar uma fila com tipo opaco em C.

## Conexão com a Trilha

Após definir o comportamento de um TAD, precisamos expressar seu contrato em uma interface utilizável pelo código cliente.

## 1. Do problema ao contrato

Projetar um TAD começa pela compreensão do problema. É preciso identificar quais informações serão manipuladas, quais operações os usuários precisam executar e quais regras devem ser respeitadas.

O resultado dessa etapa é um **contrato**: uma descrição do que cada operação recebe, do que produz e de como deve se comportar.

Uma especificação não precisa começar com código. Ela pode ser escrita em linguagem natural, tabela, pseudocódigo ou uma interface de funções.

## 2. Interface

A interface apresenta as operações disponíveis. Por exemplo, uma interface conceitual para um TAD Fila pode conter:

```text
criar()
enfileirar(elemento)
desenfileirar()
primeiro()
estaVazia()
```

A interface não precisa revelar se a fila usa vetor circular, lista encadeada ou outra representação.

## 3. Pré-condições e pós-condições

Uma **pré-condição** informa o que deve ser verdadeiro antes da execução de uma operação. Uma **pós-condição** descreve o que deve ser verdadeiro depois que ela termina corretamente.

Exemplo para `desenfileirar()`:

- Pré-condição: a fila não está vazia.
- Pós-condição: o elemento que estava no início foi removido e retornado.

Há diferentes maneiras de tratar uma chamada que viola uma pré-condição: lançar exceção, retornar um código de erro ou utilizar outro mecanismo documentado. O importante é que o contrato seja claro.

## 4. Implementação

A implementação escolhe as estruturas e os algoritmos que realizam as operações. Para uma fila, por exemplo:

- com vetor simples, pode ser necessário deslocar elementos em algumas estratégias;
- com vetor circular, índices avançam de forma circular;
- com lista encadeada, nós são ligados por referências ou ponteiros.

Essas escolhas podem afetar consumo de memória e tempo de execução, mas não devem alterar o comportamento público definido pelo TAD.

## 5. Encapsulamento e invariantes

O **encapsulamento** protege os detalhes internos e orienta o acesso por meio das operações da interface.

Um **invariante** é uma propriedade que deve permanecer verdadeira nos estados válidos da estrutura. Em uma fila implementada por vetor circular, por exemplo, os índices de início e fim devem respeitar as regras de ocupação e capacidade definidas pela implementação.

O cliente não deve modificar diretamente os campos internos de maneira que viole esses invariantes.

## 6. Troca de implementação

Suponha que um sistema use uma fila implementada por vetor circular. Mais tarde, a equipe decide utilizar uma lista encadeada porque a capacidade fixa deixou de ser adequada.

Se a nova implementação preservar as operações e o comportamento especificados, o código cliente pode continuar funcionando sem conhecer a mudança interna. Essa é uma das principais vantagens da separação entre interface e implementação.

## 7. Testes orientados ao contrato

Os testes devem verificar o comportamento prometido pela interface. Para uma fila, alguns casos importantes são:

- criar uma fila e verificar se está vazia;
- inserir um elemento e consultar o primeiro;
- inserir vários elementos e confirmar a ordem FIFO;
- remover elementos até esvaziar;
- testar a operação de remoção quando a fila está vazia, conforme o contrato.

## Exemplo completo em C: fila com tipo opaco

Neste exemplo, a fila armazena inteiros e possui capacidade fixa positiva. As operações retornam `true` quando realizadas com sucesso e `false` quando não podem ser realizadas. A criação retorna `NULL` em caso de falha de alocação ou capacidade inválida.

### Interface pública — `fila.h`

```c
#ifndef FILA_H
#define FILA_H

#include <stdbool.h>
#include <stddef.h>

typedef struct Fila Fila;

/* Cria uma fila vazia; retorna NULL em caso de falha. */
Fila *fila_criar(size_t capacidade);

/* Libera a fila; aceita NULL. */
void fila_destruir(Fila *f);

/* Insere no final; falha se cheia ou f == NULL. */
bool fila_enfileirar(Fila *f, int valor);

/* Remove o primeiro; falha se vazia ou ponteiros nulos. */
bool fila_desenfileirar(Fila *f, int *valor);

/* Consulta sem remover; mesmas condições de sucesso. */
bool fila_primeiro(const Fila *f, int *valor);

/* Retorna true se a fila válida estiver vazia. */
bool fila_vazia(const Fila *f);

#endif
```

O tipo `Fila` é incompleto para o cliente: ele pode manipular um ponteiro para a fila, mas não acessar seus campos internos.

### Implementação privada — `fila.c`

```c
#include "fila.h"
#include <stdint.h>
#include <stdlib.h>

struct Fila {
    int *dados;
    size_t capacidade;
    size_t inicio;
    size_t fim;
    size_t quantidade;
};

Fila *fila_criar(size_t capacidade) {
    if (capacidade == 0 ||
        capacidade > SIZE_MAX / sizeof(int))
        return NULL;

    Fila *f = malloc(sizeof *f);
    if (!f) return NULL;

    f->dados = malloc(capacidade * sizeof *f->dados);
    if (!f->dados) {
        free(f);
        return NULL;
    }

    f->capacidade = capacidade;
    f->inicio = f->fim = f->quantidade = 0;
    return f;
}

void fila_destruir(Fila *f) {
    if (f) {
        free(f->dados);
        free(f);
    }
}

bool fila_enfileirar(Fila *f, int valor) {
    if (!f || f->quantidade == f->capacidade)
        return false;

    f->dados[f->fim] = valor;
    f->fim = (f->fim + 1) % f->capacidade;
    f->quantidade++;
    return true;
}

bool fila_desenfileirar(Fila *f, int *valor) {
    if (!f || !valor || f->quantidade == 0)
        return false;

    *valor = f->dados[f->inicio];
    f->inicio = (f->inicio + 1) % f->capacidade;
    f->quantidade--;
    return true;
}

bool fila_primeiro(const Fila *f, int *valor) {
    if (!f || !valor || f->quantidade == 0)
        return false;

    *valor = f->dados[f->inicio];
    return true;
}

bool fila_vazia(const Fila *f) {
    return f && f->quantidade == 0;
}
```

### Código cliente — `main.c`

```c
#include "fila.h"
#include <stdio.h>

int main(void) {
    Fila *f = fila_criar(3);
    if (!f) return 1;

    if (!fila_enfileirar(f, 10) ||
        !fila_enfileirar(f, 20) ||
        !fila_enfileirar(f, 30)) {
        fila_destruir(f);
        return 1;
    }

    int valor;
    while (fila_desenfileirar(f, &valor))
        printf("%d\n", valor);

    fila_destruir(f);
    return 0;
}
```

Salve os três arquivos na mesma pasta. Compile com `gcc -std=c11 -Wall -Wextra fila.c main.c -o fila`. Execute `./fila` (ou `.\fila.exe` no PowerShell).

A saída esperada é:

```text
10
20
30
```

### Entendendo o contrato e os invariantes

- Em uma inserção bem-sucedida, o valor passa a ocupar o final lógico da fila e a quantidade aumenta em um.
- Em uma remoção bem-sucedida, o primeiro elemento é devolvido pelo ponteiro de saída e a quantidade diminui em um.
- Uma operação que retorna `false` não altera a fila nem o valor de saída.
- Nos estados válidos, `quantidade` está entre zero e `capacidade`, e ambos os índices estão entre zero e `capacidade - 1`.
- A quantidade distingue uma fila cheia de uma vazia, mesmo quando os índices coincidem.

O cliente usa somente as funções públicas. Uma implementação encadeada poderia substituí-la sem alterar o cliente, desde que preservasse também a capacidade e as regras de erro do contrato.

## 8. Resumo

A especificação define o contrato; a interface apresenta as operações; a implementação realiza essas operações; e os invariantes ajudam a manter a estrutura em estados válidos.


## Ponte para o Próximo Módulo

No próximo módulo, aplicaremos esses conceitos aos TADs pilha, fila, lista e conjunto.

## Exercícios interativos

### Questão 1

```quiz
{
  "question": "Uma operação remover() exige que a lista não esteja vazia. Essa exigência é um exemplo de:",
  "options": [
    {
      "text": "Pós-condição",
      "correct": false
    },
    {
      "text": "Pré-condição",
      "correct": true
    },
    {
      "text": "Invariante que exige lista sempre não vazia",
      "correct": false
    },
    {
      "text": "Detalhe de representação interna",
      "correct": false
    }
  ],
  "correctFeedback": "Correto. A condição precisa ser verdadeira antes da chamada para que a operação seja executada conforme o contrato.",
  "incorrectFeedback": "A condição descreve o estado necessário antes da execução, portanto é uma pré-condição."
}
```

### Questão 2

```quiz
{
  "question": "Após desenfileirar() terminar corretamente, a primeira ocorrência foi removida e a quantidade diminuiu em um. Isso descreve uma:",
  "options": [
    {
      "text": "Pré-condição",
      "correct": false
    },
    {
      "text": "Invariante que exige fila sempre vazia",
      "correct": false
    },
    {
      "text": "Assinatura da função",
      "correct": false
    },
    {
      "text": "Pós-condição",
      "correct": true
    }
  ],
  "correctFeedback": "Isso mesmo. A pós-condição descreve o resultado esperado depois da operação.",
  "incorrectFeedback": "Pergunte quando a propriedade deve valer: antes da chamada ou depois de sua conclusão?"
}
```

### Questão 3

```quiz
{
  "question": "Qual informação pertence à interface de um TAD?",
  "options": [
    {
      "text": "As operações disponíveis e suas assinaturas",
      "correct": true
    },
    {
      "text": "O algoritmo interno de alocação",
      "correct": false
    },
    {
      "text": "A definição privada dos campos da estrutura",
      "correct": false
    },
    {
      "text": "A sequência de endereços dos nós",
      "correct": false
    }
  ],
  "correctFeedback": "Correto. A interface informa como o cliente pode interagir com o TAD.",
  "incorrectFeedback": "A interface mostra as operações públicas, não os detalhes de como elas são executadas."
}
```

