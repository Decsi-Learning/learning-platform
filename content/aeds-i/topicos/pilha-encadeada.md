## Objetivos de aprendizagem

Ao final deste tópico, você deverá ser capaz de:

- Representar uma pilha com nós encadeados, onde o topo é o primeiro nó da lista.
- Implementar empilhar e desempilhar em C, com `malloc` e `free`.
- Explicar por que a inserção e a remoção são feitas no início da lista.
- Comparar a pilha encadeada com a pilha por vetor.

## Introdução

Na implementação por vetor, a capacidade é fixa. Quando não sabemos quantos elementos a pilha terá, podemos usar **nós alocados dinamicamente**, exatamente como na lista simplesmente encadeada: cada elemento ocupa um nó que aponta para o nó de baixo.

O ponto-chave é onde fica o topo. Em uma lista encadeada simples, inserir e remover **no início** custa O(1), mas no final custa O(n). Por isso o topo da pilha é o **primeiro nó**, apontado diretamente por `topo`.

## Como funciona

![Pilha encadeada com o ponteiro topo apontando para o nó 30, que aponta para o nó 20, que aponta para o nó 10 e depois para NULL](imagens/pilha-encadeada.svg){align=center width=78%}

- Cada nó guarda o dado (`info`) e o endereço do nó de baixo (`prox`).
- O ponteiro `topo` guarda o endereço do nó que está no topo. Pilha vazia: `topo == NULL`.
- **Empilhar:** cria um nó, faz ele apontar para o antigo topo e atualiza `topo`.
- **Desempilhar:** guarda o nó do topo, avança `topo` para o próximo e libera o nó removido.

```text
Empilhar 40 em [30, 20, 10]:

Passo 1: novo->prox = topo
  novo ──► [ 40 | ● ] ──► [ 30 | ● ] ──► [ 20 | ● ] ──► [ 10 | NULL ]
                           ▲
                          topo

Passo 2: topo = novo
  topo ──► [ 40 | ● ] ──► [ 30 | ● ] ──► [ 20 | ● ] ──► [ 10 | NULL ]
```

> **Ordem importa:** primeiro o novo nó aponta para o antigo topo; só depois o `topo` é atualizado. Inverter os passos perderia o resto da pilha.

## Implementação em C

```explicado c
#include <stdio.h>
#include <stdlib.h>

typedef struct No {
    int info;
    struct No *prox;
} No;

typedef struct {
    No *topo;
    int tamanho;
} Pilha;

void inicia(Pilha *p) {
    p->topo = NULL; @@ Pilha vazia: nenhum nó.
    p->tamanho = 0; @@ Nenhum elemento ainda.
}

int empilha(Pilha *p, int x) {
    No *novo = (No *) malloc(sizeof(No)); @@ Aloca um nó novo na memória dinâmica.
    if (novo == NULL) return 0; @@ Sem memória: não foi possível empilhar.
    novo->info = x; @@ Guarda o valor no nó.
    novo->prox = p->topo; @@ O novo nó aponta para o antigo topo.
    p->topo = novo; @@ O novo nó passa a ser o topo.
    p->tamanho++; @@ Um elemento a mais.
    return 1; @@ Sucesso.
}

int desempilha(Pilha *p, int *x) {
    if (p->topo == NULL) return 0; @@ Underflow: pilha vazia.
    No *remover = p->topo; @@ Guarda o nó do topo para poder liberá-lo.
    *x = remover->info; @@ Devolve o valor ao chamador.
    p->topo = remover->prox; @@ O nó de baixo vira o novo topo.
    free(remover); @@ Libera a memória do nó removido.
    p->tamanho--; @@ Um elemento a menos.
    return 1; @@ Sucesso.
}

void libera(Pilha *p) {
    int descartado;
    while (desempilha(p, &descartado)) { } @@ Desempilha tudo para devolver a memória.
}
```

> **Cuidado com vazamento de memória:** cada nó criado com `malloc` precisa de um `free`. Ao terminar de usar a pilha, esvazie-a (função `libera`) antes de encerrar o programa.

## Comparação com a pilha por vetor

<div style="overflow-x:auto;max-width:100%">

| Característica | Por vetor | Encadeada |
|:--|:--|:--|
| Capacidade | Fixa (`MAX`) | Limitada só pela memória |
| Overflow | Possível quando `topo == MAX - 1` | Só se `malloc` falhar |
| Empilhar e desempilhar | O(1) | O(1) |
| Memória por elemento | Só o dado | Dado e um ponteiro |
| Memória não usada | Posições vazias do vetor | Nenhuma |
| Cuidados extras | Escolher bem o `MAX` | `malloc`/`free` em cada operação |

</div>

Quando o tamanho máximo é conhecido e pequeno, o vetor é mais simples e mais compacto. Quando a pilha pode crescer sem limite previsível, a versão encadeada é mais flexível.

## Teste de conhecimento

```quiz
{
  "question": "Por que o topo da pilha encadeada fica no início da lista, e não no final?",
  "options": [
    { "text": "Porque inserir e remover no início custa O(1), enquanto no final exigiria percorrer a lista inteira (O(n)).", "correct": true },
    { "text": "Porque a linguagem C só permite alterar o primeiro nó.", "correct": false },
    { "text": "Porque assim a pilha fica ordenada.", "correct": false }
  ],
  "correctFeedback": "Correto! Com o ponteiro topo apontando para o primeiro nó, empilhar e desempilhar mexem só nele, sem percorrer nada.",
  "incorrectFeedback": "Lembre-se do custo de chegar ao último nó de uma lista simplesmente encadeada que só guarda a cabeça. Tente novamente."
}
```

```quiz
{
  "question": "Ao empilhar em uma pilha encadeada, qual é a ordem correta das atribuições?",
  "options": [
    { "text": "topo = novo; e depois novo->prox = topo;", "correct": false },
    { "text": "novo->prox = topo; e depois topo = novo;", "correct": true },
    { "text": "Basta topo = novo; os demais ponteiros se ajustam sozinhos.", "correct": false }
  ],
  "correctFeedback": "Exato! Primeiro o novo nó aponta para o antigo topo; só então topo passa a apontar para ele. Na ordem inversa, o novo nó apontaria para si mesmo e o resto da pilha seria perdido.",
  "incorrectFeedback": "Se topo mudar primeiro, quem guarda o endereço do antigo topo? Tente novamente."
}
```

```quiz
{
  "question": "O que acontece se a função desempilha não executar free(remover)?",
  "options": [
    { "text": "A pilha continua correta, mas cada nó removido fica ocupando memória sem uso (vazamento de memória).", "correct": true },
    { "text": "O programa dá erro de compilação.", "correct": false },
    { "text": "O topo volta automaticamente ao nó removido.", "correct": false }
  ],
  "correctFeedback": "Correto! Sem o free, o nó sai da pilha, mas sua memória nunca é devolvida ao sistema.",
  "incorrectFeedback": "Pense em quem é responsável por devolver memória alocada com malloc. Tente novamente."
}
```
