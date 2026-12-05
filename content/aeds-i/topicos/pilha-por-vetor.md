## Objetivos de aprendizagem

Ao final deste tópico, você deverá ser capaz de:

- Representar uma pilha em um vetor com um índice `topo`.
- Implementar empilhar e desempilhar em C, tratando overflow e underflow.
- Explicar por que as duas operações custam O(1).
- Apontar a principal limitação da implementação por vetor: a capacidade fixa.

## Introdução

A forma mais direta de implementar uma pilha é usar um **vetor**. Como só mexemos no topo, nunca precisamos deslocar elementos, ao contrário do que acontece em uma lista por vetor. Basta lembrar **em que posição está o topo**.

## Como funciona

A pilha é um vetor `dados` de capacidade fixa `MAX` e um inteiro `topo` com o índice do elemento que está no topo:

- O **fundo** da pilha fica sempre em `dados[0]`.
- Pilha vazia: `topo == -1`.
- Pilha cheia: `topo == MAX - 1`.
- **Empilhar:** sobe o `topo` uma posição e grava o novo valor nela.
- **Desempilhar:** lê o valor de `dados[topo]` e desce o `topo` uma posição.

> **Detalhe importante:** ao desempilhar, o valor antigo não é apagado do vetor. Ele só deixa de fazer parte da pilha, porque está acima do `topo`. O próximo empilhar o sobrescreve.

## Exemplo

A animação abaixo vem de uma execução real do programa. Ela usa uma pilha de capacidade 4: empilha 10, 20 e 30, desempilha um elemento, empilha 40 e 50 e, por fim, tenta empilhar 60 em uma pilha já cheia. Acompanhe o valor de `topo` a cada passo.

```codigo
{"title":"Empilhando e desempilhando em um vetor","code":"#include <stdio.h>\n\n#define MAX 4\n\ntypedef struct {\n    int dados[MAX];\n    int topo;            /* índice do elemento do topo; -1 = pilha vazia */\n} Pilha;\n\nvoid inicia(Pilha *p) {\n    p->topo = -1;\n}\n\nint empilha(Pilha *p, int x) {\n    if (p->topo == MAX - 1) {\n        return 0;                         /* overflow: não cabe mais */\n    }\n    p->dados[++p->topo] = x;\n    return 1;\n}\n\nint desempilha(Pilha *p, int *x) {\n    if (p->topo == -1) return 0;          /* underflow: não há o que remover */\n    *x = p->dados[p->topo--];\n    return 1;\n}\n\nint main(void) {\n    Pilha p;\n    int x;\n    inicia(&p);\n    empilha(&p, 10);\n    empilha(&p, 20);\n    empilha(&p, 30);\n    desempilha(&p, &x);\n    printf(\"saiu %d\\n\", x);\n    empilha(&p, 40);\n    empilha(&p, 50);\n    if (!empilha(&p, 60)) printf(\"pilha cheia\\n\");\n    return 0;\n}","steps":[{"line":11,"caption":"A pilha acaba de ser criada. Ainda não existe nenhum elemento, e nenhuma posição do vetor está em uso.","vars":{"topo":-1},"rows":[[{"s":0,"n":4,"i":[["·","g",0],["·","g",0],["·","g",0],["·","g",0]],"l":"dados[0] a dados[3]  (pilha vazia)"}]],"stack":"inicia ← main"},{"line":15,"caption":"Queremos empilhar 10. Antes de escrever, o programa confere se ainda há espaço: o topo está em -1 e a última posição do vetor é 3.","vars":{"topo":-1},"rows":[[{"s":0,"n":4,"i":[["·","g",0],["·","g",0],["·","g",0],["·","g",0]],"l":"dados[0] a dados[3]  (pilha vazia)"}]],"stack":"empilha ← main"},{"line":18,"caption":"Há espaço. O topo sobe de -1 para 0 e o valor 10 é gravado nessa posição. Só mexemos na ponta de cima.","vars":{"topo":-1},"rows":[[{"s":0,"n":4,"i":[["·","g",0],["·","g",0],["·","g",0],["·","g",0]],"l":"dados[0] a dados[3]  (pilha vazia)"}]],"stack":"empilha ← main"},{"line":19,"caption":"10 está no topo. A pilha agora tem 1 elemento.","vars":{"topo":0},"rows":[[{"s":0,"n":4,"i":[["10","p",1],["·","g",0],["·","g",0],["·","g",0]],"l":"dados[0] a dados[3]  (topo = 0)"}]],"stack":"empilha ← main"},{"line":15,"caption":"Queremos empilhar 20. Antes de escrever, o programa confere se ainda há espaço: o topo está em 0 e a última posição do vetor é 3.","vars":{"topo":0},"rows":[[{"s":0,"n":4,"i":[["10","",1],["·","g",0],["·","g",0],["·","g",0]],"l":"dados[0] a dados[3]  (topo = 0)"}]],"stack":"empilha ← main"},{"line":18,"caption":"Há espaço. O topo sobe de 0 para 1 e o valor 20 é gravado nessa posição. Só mexemos na ponta de cima.","vars":{"topo":0},"rows":[[{"s":0,"n":4,"i":[["10","",1],["·","g",0],["·","g",0],["·","g",0]],"l":"dados[0] a dados[3]  (topo = 0)"}]],"stack":"empilha ← main"},{"line":19,"caption":"20 está no topo. A pilha agora tem 2 elementos.","vars":{"topo":1},"rows":[[{"s":0,"n":4,"i":[["10","",1],["20","p",2],["·","g",0],["·","g",0]],"l":"dados[0] a dados[3]  (topo = 1)"}]],"stack":"empilha ← main"},{"line":15,"caption":"Queremos empilhar 30. Antes de escrever, o programa confere se ainda há espaço: o topo está em 1 e a última posição do vetor é 3.","vars":{"topo":1},"rows":[[{"s":0,"n":4,"i":[["10","",1],["20","",2],["·","g",0],["·","g",0]],"l":"dados[0] a dados[3]  (topo = 1)"}]],"stack":"empilha ← main"},{"line":18,"caption":"Há espaço. O topo sobe de 1 para 2 e o valor 30 é gravado nessa posição. Só mexemos na ponta de cima.","vars":{"topo":1},"rows":[[{"s":0,"n":4,"i":[["10","",1],["20","",2],["·","g",0],["·","g",0]],"l":"dados[0] a dados[3]  (topo = 1)"}]],"stack":"empilha ← main"},{"line":19,"caption":"30 está no topo. A pilha agora tem 3 elementos.","vars":{"topo":2},"rows":[[{"s":0,"n":4,"i":[["10","",1],["20","",2],["30","p",3],["·","g",0]],"l":"dados[0] a dados[3]  (topo = 2)"}]],"stack":"empilha ← main"},{"line":23,"caption":"Queremos desempilhar. Antes, o programa confere se há algo para tirar: o topo está em 2 (valor -1 significaria pilha vazia).","vars":{"topo":2},"rows":[[{"s":0,"n":4,"i":[["10","",1],["20","",2],["30","",3],["·","g",0]],"l":"dados[0] a dados[3]  (topo = 2)"}]],"stack":"desempilha ← main"},{"line":24,"caption":"Há elemento. Lemos o valor do topo (30), guardamos em x e só então o topo desce para 1. Quem estava por baixo vira o novo topo.","vars":{"topo":2},"rows":[[{"s":0,"n":4,"i":[["10","",1],["20","",2],["30","p",3],["·","g",0]],"l":"dados[0] a dados[3]  (topo = 2)"}]],"stack":"desempilha ← main"},{"line":25,"caption":"O 30 saiu, e o topo agora é 1. O número continua escrito no vetor (em cinza), mas está fora da pilha: ele será sobrescrito no próximo empilha.","vars":{"topo":1,"x":30},"rows":[[{"s":0,"n":4,"i":[["10","",1],["20","",2],["30","g",0],["·","g",0]],"l":"dados[0] a dados[3]  (topo = 1)"}]],"stack":"desempilha ← main"},{"line":15,"caption":"Queremos empilhar 40. Antes de escrever, o programa confere se ainda há espaço: o topo está em 1 e a última posição do vetor é 3.","vars":{"topo":1},"rows":[[{"s":0,"n":4,"i":[["10","",1],["20","",2],["30","g",0],["·","g",0]],"l":"dados[0] a dados[3]  (topo = 1)"}]],"stack":"empilha ← main"},{"line":18,"caption":"Há espaço. O topo sobe de 1 para 2 e o valor 40 é gravado nessa posição. Só mexemos na ponta de cima.","vars":{"topo":1},"rows":[[{"s":0,"n":4,"i":[["10","",1],["20","",2],["30","g",0],["·","g",0]],"l":"dados[0] a dados[3]  (topo = 1)"}]],"stack":"empilha ← main"},{"line":19,"caption":"40 está no topo. A pilha agora tem 3 elementos.","vars":{"topo":2},"rows":[[{"s":0,"n":4,"i":[["10","",1],["20","",2],["40","p",4],["·","g",0]],"l":"dados[0] a dados[3]  (topo = 2)"}]],"stack":"empilha ← main"},{"line":15,"caption":"Queremos empilhar 50. Antes de escrever, o programa confere se ainda há espaço: o topo está em 2 e a última posição do vetor é 3.","vars":{"topo":2},"rows":[[{"s":0,"n":4,"i":[["10","",1],["20","",2],["40","",4],["·","g",0]],"l":"dados[0] a dados[3]  (topo = 2)"}]],"stack":"empilha ← main"},{"line":18,"caption":"Há espaço. O topo sobe de 2 para 3 e o valor 50 é gravado nessa posição. Só mexemos na ponta de cima.","vars":{"topo":2},"rows":[[{"s":0,"n":4,"i":[["10","",1],["20","",2],["40","",4],["·","g",0]],"l":"dados[0] a dados[3]  (topo = 2)"}]],"stack":"empilha ← main"},{"line":19,"caption":"50 está no topo. A pilha agora tem 4 elementos.","vars":{"topo":3},"rows":[[{"s":0,"n":4,"i":[["10","",1],["20","",2],["40","",4],["50","p",5]],"l":"dados[0] a dados[3]  (topo = 3)"}]],"stack":"empilha ← main"},{"line":15,"caption":"Queremos empilhar 60. Antes de escrever, o programa confere se ainda há espaço: o topo está em 3 e a última posição do vetor é 3.","vars":{"topo":3},"rows":[[{"s":0,"n":4,"i":[["10","",1],["20","",2],["40","",4],["50","",5]],"l":"dados[0] a dados[3]  (topo = 3)"}]],"stack":"empilha ← main"},{"line":16,"caption":"O topo já está em 3: o vetor inteiro está ocupado. O 60 não cabe. Esse é o overflow (estouro) da pilha, e a função devolve 0 para avisar quem chamou.","vars":{"topo":3},"rows":[[{"s":0,"n":4,"i":[["10","",1],["20","",2],["40","",4],["50","c",5]],"l":"dados[0] a dados[3]  (topo = 3)"}]],"stack":"empilha ← main"}]}
```

## Implementação em C

```explicado c
#define MAX 100

typedef struct {
    int dados[MAX];
    int topo;
} Pilha;

void inicia(Pilha *p) {
    p->topo = -1; @@ Pilha vazia: nenhum índice válido ainda.
}

int ehVazia(const Pilha *p) {
    return p->topo == -1; @@ Verdadeiro quando não há elementos.
}

int empilha(Pilha *p, int x) {
    if (p->topo == MAX - 1) return 0; @@ Overflow: o vetor está cheio e o valor não cabe.
    p->dados[++p->topo] = x; @@ Sobe o topo e grava o valor na nova posição.
    return 1; @@ Sucesso.
}

int desempilha(Pilha *p, int *x) {
    if (ehVazia(p)) return 0; @@ Underflow: não há elemento para remover.
    *x = p->dados[p->topo--]; @@ Guarda o valor do topo em x e só então desce o topo.
    return 1; @@ Sucesso.
}

int topoDaPilha(const Pilha *p, int *x) {
    if (ehVazia(p)) return 0; @@ Sem elementos, não há topo para consultar.
    *x = p->dados[p->topo]; @@ Só lê o valor: o topo não muda.
    return 1; @@ Sucesso.
}
```

As funções devolvem 1 em caso de sucesso e 0 quando a operação não pode ser feita. Assim, quem chama decide o que fazer com o erro.

## Comparação e complexidade

<div style="overflow-x:auto;max-width:100%">

| Operação | Descrição | Custo |
|:--|:--|--:|
| Empilhar | Escreve em `dados[topo + 1]` e atualiza `topo` | O(1) |
| Desempilhar | Lê `dados[topo]` e atualiza `topo` | O(1) |
| Topo | Lê `dados[topo]` | O(1) |
| Está vazia? | Compara `topo` com -1 | O(1) |

</div>

O custo de memória é fixo: o vetor ocupa `MAX` posições mesmo que a pilha tenha poucos elementos, e nunca passa de `MAX`. Se a capacidade for subestimada, ocorre overflow; se for exagerada, há desperdício.

## Teste de conhecimento

```quiz
{
  "question": "Em uma pilha por vetor com MAX = 5, qual valor de topo indica que a pilha está cheia?",
  "options": [
    { "text": "5", "correct": false },
    { "text": "4", "correct": true },
    { "text": "-1", "correct": false }
  ],
  "correctFeedback": "Correto! Os índices vão de 0 a 4, então topo == MAX - 1 == 4 indica que a última posição está ocupada. O valor -1 indica pilha vazia.",
  "incorrectFeedback": "Lembre-se de que os índices começam em 0. Qual é o último índice válido de um vetor com 5 posições?"
}
```

```quiz
{
  "question": "Uma pilha por vetor está com topo = 2 e dados = [10, 20, 30, ?]. Após um desempilha, o que acontece?",
  "options": [
    { "text": "O valor 30 é devolvido, o topo passa a ser 1 e o 30 continua escrito no vetor, mas fora da pilha.", "correct": true },
    { "text": "Todos os elementos são deslocados uma posição para a esquerda.", "correct": false },
    { "text": "O valor 10 é devolvido, pois é o mais antigo.", "correct": false }
  ],
  "correctFeedback": "Exato! Desempilhar só devolve dados[topo] e diminui o topo. Nenhum elemento se move, e o valor antigo apenas fica acima do topo até ser sobrescrito.",
  "incorrectFeedback": "Releia a regra: só o topo é acessado, e desempilhar apenas desce o índice topo. Tente novamente."
}
```

```quiz
{
  "question": "Por que empilhar e desempilhar custam O(1) na implementação por vetor?",
  "options": [
    { "text": "Porque o vetor é ordenado e a busca é binária.", "correct": false },
    { "text": "Porque nenhum elemento precisa ser deslocado: cada operação mexe só em dados[topo] e no índice topo.", "correct": true },
    { "text": "Porque o compilador otimiza a chamada para tempo constante.", "correct": false }
  ],
  "correctFeedback": "Correto! O número de passos não depende de quantos elementos há na pilha.",
  "incorrectFeedback": "Conte quantas posições do vetor cada operação toca. Depende do tamanho da pilha?"
}
```
