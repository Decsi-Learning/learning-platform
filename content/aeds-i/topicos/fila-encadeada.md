## Objetivos de aprendizagem

Ao final deste tópico, você deverá ser capaz de:

- Representar uma fila com nós encadeados e dois ponteiros: `inicio` e `fim`.
- Explicar por que a fila guarda o ponteiro para o último nó.
- Implementar enfileirar e desenfileirar em C, tratando o caso da fila vazia.
- Comparar a fila encadeada com a fila circular por vetor.

## Introdução

A fila circular tem capacidade fixa. Quando não sabemos quantos elementos virão, podemos usar **nós alocados dinamicamente**, como na lista simplesmente encadeada: cada nó guarda o dado e o endereço do próximo.

Aqui existe uma diferença em relação à pilha. Na pilha, tudo acontece no início da lista, então um único ponteiro (`topo`) basta. Na fila, as inserções ocorrem no **fim** e as remoções no **início**. Se guardássemos só o ponteiro do início, enfileirar exigiria percorrer a lista inteira até o último nó: custo O(n). Por isso a fila guarda **dois ponteiros**.

## Como funciona

![Fila encadeada com o ponteiro inicio apontando para o nó 10, que aponta para o nó 20, depois o nó 30 e NULL, e o ponteiro fim apontando para o nó 30](imagens/fila-encadeada.svg){align=center width=78%}

- Cada nó guarda o dado (`info`) e o endereço do nó seguinte (`prox`).
- `inicio` aponta para o primeiro nó (a frente) e `fim` aponta para o último.
- Fila vazia: `inicio == NULL` e `fim == NULL`.
- **Enfileirar:** cria um nó, faz o antigo último apontar para ele e atualiza `fim`.
- **Desenfileirar:** guarda o primeiro nó, avança `inicio` para o próximo e libera o nó removido.

```text
Enfileirar 40 em [10, 20, 30]:

Passo 1: fim->prox = novo
  inicio ──► [ 10 | ● ] ──► [ 20 | ● ] ──► [ 30 | ● ] ──► [ 40 | NULL ]
                                              ▲
                                             fim

Passo 2: fim = novo
  inicio ──► [ 10 | ● ] ──► [ 20 | ● ] ──► [ 30 | ● ] ──► [ 40 | NULL ]
                                                              ▲
                                                             fim
```

> **Dois casos especiais:** ao enfileirar em fila vazia, o novo nó é ao mesmo tempo o `inicio` e o `fim`. Ao desenfileirar o último elemento, a fila fica vazia e o `fim` também precisa voltar a `NULL`. Esquecer isso deixa um ponteiro apontando para um nó já liberado.

## Implementação em C

```explicado c
#include <stdio.h>
#include <stdlib.h>

typedef struct No {
    int info;
    struct No *prox;
} No;

typedef struct {
    No *inicio;
    No *fim;
    int tamanho;
} Fila;

void inicia(Fila *f) {
    f->inicio = NULL; @@ Fila vazia: nenhum nó.
    f->fim = NULL; @@ Sem primeiro, também não há último.
    f->tamanho = 0; @@ Nenhum elemento ainda.
}

int enfileira(Fila *f, int x) {
    No *novo = (No *) malloc(sizeof(No)); @@ Aloca um nó novo na memória dinâmica.
    if (novo == NULL) return 0; @@ Sem memória: não foi possível enfileirar.
    novo->info = x; @@ Guarda o valor no nó.
    novo->prox = NULL; @@ O novo nó será o último, então não aponta para ninguém.
    if (f->fim == NULL) f->inicio = novo; @@ Fila vazia: o novo nó também é o primeiro.
    else f->fim->prox = novo; @@ Senão, o antigo último passa a apontar para o novo.
    f->fim = novo; @@ O novo nó passa a ser o último.
    f->tamanho++; @@ Um elemento a mais.
    return 1; @@ Sucesso.
}

int desenfileira(Fila *f, int *x) {
    if (f->inicio == NULL) return 0; @@ Underflow: fila vazia.
    No *remover = f->inicio; @@ Guarda o primeiro nó para poder liberá-lo.
    *x = remover->info; @@ Devolve o valor ao chamador.
    f->inicio = remover->prox; @@ O segundo nó vira o primeiro.
    if (f->inicio == NULL) f->fim = NULL; @@ Se a fila ficou vazia, o fim também deixa de apontar para o nó removido.
    free(remover); @@ Libera a memória do nó removido.
    f->tamanho--; @@ Um elemento a menos.
    return 1; @@ Sucesso.
}

void libera(Fila *f) {
    int descartado;
    while (desenfileira(f, &descartado)) { } @@ Desenfileira tudo para devolver a memória.
}
```

> **Cuidado com vazamento de memória:** cada nó criado com `malloc` precisa de um `free`. Ao terminar de usar a fila, esvazie-a (função `libera`) antes de encerrar o programa.

## Comparação com a fila por vetor

<div style="overflow-x:auto;max-width:100%">

| Característica | Circular por vetor | Encadeada |
|:--|:--|:--|
| Capacidade | Fixa (`MAX`) | Só pela memória |
| Overflow | Se `n == MAX` | Se `malloc` falhar |
| Enfileirar e desenfileirar | O(1) | O(1) |
| Memória por elemento | Só o dado | Dado + ponteiro |
| Memória não usada | Posições vazias | Nenhuma |
| Campos de controle | `inicio` e `n` | `inicio` e `fim` |
| Cuidados extras | Escolher o `MAX` e o `%` | `malloc`/`free`, fila vazia |

</div>

Quando o tamanho máximo é conhecido e pequeno, o vetor é mais simples e mais compacto. Quando a fila pode crescer sem limite previsível, a versão encadeada é mais flexível.

## Teste de conhecimento

```quiz
{
  "question": "Por que a fila encadeada precisa do ponteiro fim, enquanto a pilha encadeada só precisa do topo?",
  "options": [
    { "text": "Porque a fila insere em uma ponta e remove na outra; sem o fim, enfileirar exigiria percorrer a lista toda (O(n)).", "correct": true },
    { "text": "Porque a fila guarda mais elementos que a pilha.", "correct": false },
    { "text": "Porque o ponteiro fim serve para ordenar os nós.", "correct": false }
  ],
  "correctFeedback": "Correto! Com o ponteiro fim, enfileirar custa O(1): basta ligar o novo nó ao último e atualizar o fim.",
  "incorrectFeedback": "Compare onde cada estrutura insere e onde remove. Qual ponta exigiria percorrer a lista sem um ponteiro direto?"
}
```

```quiz
{
  "question": "Ao desenfileirar o ÚNICO elemento de uma fila encadeada, o que precisa acontecer além de liberar o nó?",
  "options": [
    { "text": "Nada: o inicio já fica NULL e isso basta.", "correct": false },
    { "text": "O fim também precisa voltar a NULL; senão ele aponta para um nó já liberado.", "correct": true },
    { "text": "O fim passa a apontar para o inicio.", "correct": false }
  ],
  "correctFeedback": "Exato! Com a fila vazia, inicio e fim devem ser NULL. Deixar o fim apontando para o nó liberado causaria um erro no próximo enfileira.",
  "incorrectFeedback": "Releia o caso especial: quando a fila fica vazia, quem mais aponta para o nó removido? Tente novamente."
}
```

```quiz
{
  "question": "Ao enfileirar em uma fila vazia, quais ponteiros precisam apontar para o novo nó?",
  "options": [
    { "text": "Somente o inicio.", "correct": false },
    { "text": "Somente o fim.", "correct": false },
    { "text": "Tanto o inicio quanto o fim.", "correct": true }
  ],
  "correctFeedback": "Correto! Com um único elemento, ele é ao mesmo tempo o primeiro e o último da fila.",
  "incorrectFeedback": "Se há só um nó, ele é a frente e também o fim. Tente novamente."
}
```
