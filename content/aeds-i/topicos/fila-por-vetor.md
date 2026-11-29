## Objetivos de aprendizagem

Ao final deste tópico, você deverá ser capaz de:

- Explicar por que uma fila em vetor com a frente fixa em `dados[0]` é lenta.
- Representar uma fila circular com um vetor, um índice `inicio` e um contador `n`.
- Calcular a posição de inserção com o operador `%`.
- Implementar enfileirar e desenfileirar em C, tratando overflow e underflow.

## Introdução

Para implementar a fila com um **vetor**, o primeiro impulso é deixar a frente sempre em `dados[0]` e o fim na última posição ocupada. Enfileirar fica fácil, basta escrever depois do último. O problema aparece ao desenfileirar: ao tirar o elemento de `dados[0]`, todos os outros precisam andar uma posição para a esquerda, para a frente voltar a ser `dados[0]`.

Com `n` elementos, isso são `n - 1` deslocamentos a cada remoção: custo **O(n)**. Em uma fila com milhares de itens, cada atendimento fica mais caro que o anterior.

## Como funciona

A saída é **não mover os elementos**, e sim mover a **frente**. Em vez de fixar a frente em `dados[0]`, guardamos o índice dela em `inicio`. Ao desenfileirar, basta avançar `inicio` uma posição.

Mas isso gera outro problema: com o tempo, `inicio` e o fim chegam ao último índice, mesmo com espaço livre no começo do vetor. A solução é tratar o vetor como um **círculo**: depois da última posição vem de novo a posição 0. Isso se faz com o operador `%` (resto da divisão).

A fila é representada por três campos:

- `dados`: o vetor de capacidade fixa `MAX`.
- `inicio`: índice do elemento da frente.
- `n`: quantos elementos a fila tem.

As posições úteis ficam sempre a partir de `inicio`, contando `n` posições com volta ao começo:

- Fila vazia: `n == 0`.
- Fila cheia: `n == MAX`.
- **Posição de inserção:** `(inicio + n) % MAX`, logo depois do último elemento.
- **Desenfileirar:** lê `dados[inicio]` e faz `inicio = (inicio + 1) % MAX`.

> **Por que guardar `n`?** Com apenas `inicio` e `fim`, a fila cheia e a fila vazia ficam com os mesmos valores, e não dá para distinguir uma da outra. O contador `n` resolve isso de forma simples.

## Exemplo

A animação abaixo vem de uma execução real do programa. Ela usa uma fila de capacidade 4: enfileira 10, 20 e 30, desenfileira um elemento, enfileira 40 e 50 (note o fim dando a volta no vetor) e, por fim, tenta enfileirar 60 em uma fila já cheia. Acompanhe `inicio` e `n` a cada passo.

```codigo
{"title":"Enfileirando e desenfileirando em um vetor circular","code":"#include <stdio.h>\n\n#define MAX 4\n\ntypedef struct {\n    int dados[MAX];\n    int inicio;          /* índice do primeiro elemento da fila (a frente) */\n    int n;               /* quantos elementos a fila tem agora */\n} Fila;\n\nvoid inicia(Fila *f) {\n    f->inicio = 0;\n    f->n = 0;\n}\n\nint enfileira(Fila *f, int x) {\n    if (f->n == MAX) {\n        return 0;                                  /* overflow: não cabe mais */\n    }\n    f->dados[(f->inicio + f->n) % MAX] = x;       /* logo depois do último */\n    f->n++;\n    return 1;\n}\n\nint desenfileira(Fila *f, int *x) {\n    if (f->n == 0) return 0;                       /* underflow: não há o que remover */\n    *x = f->dados[f->inicio];\n    f->inicio = (f->inicio + 1) % MAX;             /* a frente avança e dá a volta */\n    f->n--;\n    return 1;\n}\n\nint main(void) {\n    Fila f;\n    int x;\n    inicia(&f);\n    enfileira(&f, 10);\n    enfileira(&f, 20);\n    enfileira(&f, 30);\n    desenfileira(&f, &x);\n    printf(\"saiu %d\\n\", x);\n    enfileira(&f, 40);\n    enfileira(&f, 50);\n    if (!enfileira(&f, 60)) printf(\"fila cheia\\n\");\n    return 0;\n}","steps":[{"line":12,"caption":"A fila acaba de ser criada: inicio = 0 e n = 0. Nenhum elemento, e nenhuma posição do vetor está em uso.","vars":{"inicio":0,"n":0},"rows":[[{"s":0,"n":4,"i":[["·","g",0],["·","g",0],["·","g",0],["·","g",0]],"l":"dados[0] a dados[3]  (inicio = 0, n = 0)"}],[{"i":[["·","g",0]],"l":"fila vazia"}]],"stack":"inicia ← main"},{"line":17,"caption":"Queremos enfileirar 10. Antes, o programa confere se ainda há espaço: a fila tem n = 0 elementos e a capacidade é 4.","vars":{"inicio":0,"n":0},"rows":[[{"s":0,"n":4,"i":[["·","g",0],["·","g",0],["·","g",0],["·","g",0]],"l":"dados[0] a dados[3]  (inicio = 0, n = 0)"}],[{"i":[["·","g",0]],"l":"fila vazia"}]],"stack":"enfileira ← main"},{"line":20,"caption":"Há espaço. O novo elemento vai para a posição (inicio + n) % 4 = (0 + 0) % 4 = 0, logo depois do último.","vars":{"inicio":0,"n":0},"rows":[[{"s":0,"n":4,"i":[["10","p",1],["·","g",0],["·","g",0],["·","g",0]],"l":"dados[0] a dados[3]  (inicio = 0, n = 0)"}],[{"i":[["·","g",0]],"l":"fila vazia"}]],"stack":"enfileira ← main"},{"line":22,"caption":"10 entrou no fim da fila. A fila agora tem 1 elemento; a frente continua na posição 0.","vars":{"inicio":0,"n":1},"rows":[[{"s":0,"n":4,"i":[["10","p",1],["·","g",0],["·","g",0],["·","g",0]],"l":"dados[0] a dados[3]  (inicio = 0, n = 1)"}],[{"i":[["10","",1]],"l":"fila (frente → fim)"}]],"stack":"enfileira ← main"},{"line":17,"caption":"Queremos enfileirar 20. Antes, o programa confere se ainda há espaço: a fila tem n = 1 elemento e a capacidade é 4.","vars":{"inicio":0,"n":1},"rows":[[{"s":0,"n":4,"i":[["10","",1],["·","g",0],["·","g",0],["·","g",0]],"l":"dados[0] a dados[3]  (inicio = 0, n = 1)"}],[{"i":[["10","",1]],"l":"fila (frente → fim)"}]],"stack":"enfileira ← main"},{"line":20,"caption":"Há espaço. O novo elemento vai para a posição (inicio + n) % 4 = (0 + 1) % 4 = 1, logo depois do último.","vars":{"inicio":0,"n":1},"rows":[[{"s":0,"n":4,"i":[["10","",1],["20","p",2],["·","g",0],["·","g",0]],"l":"dados[0] a dados[3]  (inicio = 0, n = 1)"}],[{"i":[["10","",1]],"l":"fila (frente → fim)"}]],"stack":"enfileira ← main"},{"line":22,"caption":"20 entrou no fim da fila. A fila agora tem 2 elementos; a frente continua na posição 0.","vars":{"inicio":0,"n":2},"rows":[[{"s":0,"n":4,"i":[["10","",1],["20","p",2],["·","g",0],["·","g",0]],"l":"dados[0] a dados[3]  (inicio = 0, n = 2)"}],[{"i":[["10","",1],["20","",2]],"l":"fila (frente → fim)"}]],"stack":"enfileira ← main"},{"line":17,"caption":"Queremos enfileirar 30. Antes, o programa confere se ainda há espaço: a fila tem n = 2 elementos e a capacidade é 4.","vars":{"inicio":0,"n":2},"rows":[[{"s":0,"n":4,"i":[["10","",1],["20","",2],["·","g",0],["·","g",0]],"l":"dados[0] a dados[3]  (inicio = 0, n = 2)"}],[{"i":[["10","",1],["20","",2]],"l":"fila (frente → fim)"}]],"stack":"enfileira ← main"},{"line":20,"caption":"Há espaço. O novo elemento vai para a posição (inicio + n) % 4 = (0 + 2) % 4 = 2, logo depois do último.","vars":{"inicio":0,"n":2},"rows":[[{"s":0,"n":4,"i":[["10","",1],["20","",2],["30","p",3],["·","g",0]],"l":"dados[0] a dados[3]  (inicio = 0, n = 2)"}],[{"i":[["10","",1],["20","",2]],"l":"fila (frente → fim)"}]],"stack":"enfileira ← main"},{"line":22,"caption":"30 entrou no fim da fila. A fila agora tem 3 elementos; a frente continua na posição 0.","vars":{"inicio":0,"n":3},"rows":[[{"s":0,"n":4,"i":[["10","",1],["20","",2],["30","p",3],["·","g",0]],"l":"dados[0] a dados[3]  (inicio = 0, n = 3)"}],[{"i":[["10","",1],["20","",2],["30","",3]],"l":"fila (frente → fim)"}]],"stack":"enfileira ← main"},{"line":26,"caption":"Queremos desenfileirar. Antes, o programa confere se há algo para tirar: n = 3 (n = 0 significaria fila vazia).","vars":{"inicio":0,"n":3},"rows":[[{"s":0,"n":4,"i":[["10","",1],["20","",2],["30","",3],["·","g",0]],"l":"dados[0] a dados[3]  (inicio = 0, n = 3)"}],[{"i":[["10","",1],["20","",2],["30","",3]],"l":"fila (frente → fim)"}]],"stack":"desenfileira ← main"},{"line":27,"caption":"Há elemento. Lemos o valor da frente (posição 0, valor 10) e guardamos em x. Depois a frente avança para a posição seguinte.","vars":{"inicio":0,"n":3},"rows":[[{"s":0,"n":4,"i":[["10","p",1],["20","",2],["30","",3],["·","g",0]],"l":"dados[0] a dados[3]  (inicio = 0, n = 3)"}],[{"i":[["10","",1],["20","",2],["30","",3]],"l":"fila (frente → fim)"}]],"stack":"desenfileira ← main"},{"line":30,"caption":"O 10 saiu pela frente. Agora inicio = 1 e n = 2. O número continua escrito no vetor (em cinza), mas está fora da fila: será sobrescrito quando o fim chegar nessa posição.","vars":{"inicio":1,"n":2,"x":10},"rows":[[{"s":0,"n":4,"i":[["10","g",0],["20","",2],["30","",3],["·","g",0]],"l":"dados[0] a dados[3]  (inicio = 1, n = 2)"}],[{"i":[["20","",2],["30","",3]],"l":"fila (frente → fim)"}]],"stack":"desenfileira ← main"},{"line":17,"caption":"Queremos enfileirar 40. Antes, o programa confere se ainda há espaço: a fila tem n = 2 elementos e a capacidade é 4.","vars":{"inicio":1,"n":2},"rows":[[{"s":0,"n":4,"i":[["10","g",0],["20","",2],["30","",3],["·","g",0]],"l":"dados[0] a dados[3]  (inicio = 1, n = 2)"}],[{"i":[["20","",2],["30","",3]],"l":"fila (frente → fim)"}]],"stack":"enfileira ← main"},{"line":20,"caption":"Há espaço. O novo elemento vai para a posição (inicio + n) % 4 = (1 + 2) % 4 = 3, logo depois do último.","vars":{"inicio":1,"n":2},"rows":[[{"s":0,"n":4,"i":[["10","g",0],["20","",2],["30","",3],["40","p",4]],"l":"dados[0] a dados[3]  (inicio = 1, n = 2)"}],[{"i":[["20","",2],["30","",3]],"l":"fila (frente → fim)"}]],"stack":"enfileira ← main"},{"line":22,"caption":"40 entrou no fim da fila. A fila agora tem 3 elementos; a frente continua na posição 1.","vars":{"inicio":1,"n":3},"rows":[[{"s":0,"n":4,"i":[["10","g",0],["20","",2],["30","",3],["40","p",4]],"l":"dados[0] a dados[3]  (inicio = 1, n = 3)"}],[{"i":[["20","",2],["30","",3],["40","",4]],"l":"fila (frente → fim)"}]],"stack":"enfileira ← main"},{"line":17,"caption":"Queremos enfileirar 50. Antes, o programa confere se ainda há espaço: a fila tem n = 3 elementos e a capacidade é 4.","vars":{"inicio":1,"n":3},"rows":[[{"s":0,"n":4,"i":[["10","g",0],["20","",2],["30","",3],["40","",4]],"l":"dados[0] a dados[3]  (inicio = 1, n = 3)"}],[{"i":[["20","",2],["30","",3],["40","",4]],"l":"fila (frente → fim)"}]],"stack":"enfileira ← main"},{"line":20,"caption":"Há espaço. O novo elemento vai para a posição (inicio + n) % 4 = (1 + 3) % 4 = 0, logo depois do último. A conta deu a volta: o fim da fila passou do último índice e voltou ao começo do vetor.","vars":{"inicio":1,"n":3},"rows":[[{"s":0,"n":4,"i":[["50","p",5],["20","",2],["30","",3],["40","",4]],"l":"dados[0] a dados[3]  (inicio = 1, n = 3)"}],[{"i":[["20","",2],["30","",3],["40","",4]],"l":"fila (frente → fim)"}]],"stack":"enfileira ← main"},{"line":22,"caption":"50 entrou no fim da fila. A fila agora tem 4 elementos; a frente continua na posição 1.","vars":{"inicio":1,"n":4},"rows":[[{"s":0,"n":4,"i":[["50","p",5],["20","",2],["30","",3],["40","",4]],"l":"dados[0] a dados[3]  (inicio = 1, n = 4)"}],[{"i":[["20","",2],["30","",3],["40","",4],["50","",5]],"l":"fila (frente → fim)"}]],"stack":"enfileira ← main"},{"line":17,"caption":"Queremos enfileirar 60. Antes, o programa confere se ainda há espaço: a fila tem n = 4 elementos e a capacidade é 4.","vars":{"inicio":1,"n":4},"rows":[[{"s":0,"n":4,"i":[["50","",5],["20","",2],["30","",3],["40","",4]],"l":"dados[0] a dados[3]  (inicio = 1, n = 4)"}],[{"i":[["20","",2],["30","",3],["40","",4],["50","",5]],"l":"fila (frente → fim)"}]],"stack":"enfileira ← main"},{"line":18,"caption":"n já é 4: o vetor inteiro está ocupado. O 60 não cabe. Esse é o overflow (estouro) da fila, e a função devolve 0 para avisar quem chamou.","vars":{"inicio":1,"n":4},"rows":[[{"s":0,"n":4,"i":[["50","c",5],["20","",2],["30","",3],["40","",4]],"l":"dados[0] a dados[3]  (inicio = 1, n = 4)"}],[{"i":[["20","",2],["30","",3],["40","",4],["50","",5]],"l":"fila (frente → fim)"}]],"stack":"enfileira ← main"}]}
```

## Implementação em C

```explicado c
#define MAX 100

typedef struct {
    int dados[MAX];
    int inicio;
    int n;
} Fila;

void inicia(Fila *f) {
    f->inicio = 0; @@ A frente começa na posição 0.
    f->n = 0; @@ Nenhum elemento ainda.
}

int ehVazia(const Fila *f) {
    return f->n == 0; @@ Verdadeiro quando não há elementos.
}

int enfileira(Fila *f, int x) {
    if (f->n == MAX) return 0; @@ Overflow: o vetor está cheio e o valor não cabe.
    f->dados[(f->inicio + f->n) % MAX] = x; @@ Escreve logo depois do último, dando a volta se preciso.
    f->n++; @@ Um elemento a mais.
    return 1; @@ Sucesso.
}

int desenfileira(Fila *f, int *x) {
    if (ehVazia(f)) return 0; @@ Underflow: não há elemento para remover.
    *x = f->dados[f->inicio]; @@ Guarda o valor da frente em x.
    f->inicio = (f->inicio + 1) % MAX; @@ A frente avança e volta ao começo ao passar do último índice.
    f->n--; @@ Um elemento a menos.
    return 1; @@ Sucesso.
}

int primeiro(const Fila *f, int *x) {
    if (ehVazia(f)) return 0; @@ Sem elementos, não há frente para consultar.
    *x = f->dados[f->inicio]; @@ Só lê o valor: a fila não muda.
    return 1; @@ Sucesso.
}
```

As funções devolvem 1 em caso de sucesso e 0 quando a operação não pode ser feita. Assim, quem chama decide o que fazer com o erro.

## Comparação e complexidade

<div style="overflow-x:auto;max-width:100%">

| Operação | Descrição | Custo |
|:--|:--|--:|
| Enfileirar | Escreve em `(inicio+n)%MAX`, `n++` | O(1) |
| Desenfileirar | Lê `dados[inicio]` e avança `inicio` | O(1) |
| Primeiro | Lê `dados[inicio]` | O(1) |
| Está vazia? | Compara `n` com 0 | O(1) |

</div>

Na versão com a frente fixa em `dados[0]`, desenfileirar custaria O(n). A fila circular elimina esse custo sem gastar memória extra.

O custo de memória é fixo: o vetor ocupa `MAX` posições mesmo que a fila tenha poucos elementos, e nunca passa de `MAX`. Se a capacidade for subestimada, ocorre overflow.

## Teste de conhecimento

```quiz
{
  "question": "Em uma fila circular com MAX = 5, inicio = 3 e n = 2, em qual posição será escrito o próximo elemento enfileirado?",
  "options": [
    { "text": "0", "correct": true },
    { "text": "5", "correct": false },
    { "text": "2", "correct": false }
  ],
  "correctFeedback": "Correto! (inicio + n) % MAX = (3 + 2) % 5 = 0. A posição 5 não existe, então o fim dá a volta e volta ao índice 0.",
  "incorrectFeedback": "Use a fórmula (inicio + n) % MAX. Quanto vale 5 % 5?"
}
```

```quiz
{
  "question": "Por que a fila circular guarda o contador n, além de inicio?",
  "options": [
    { "text": "Porque o vetor em C não permite saber seu tamanho.", "correct": false },
    { "text": "Para distinguir fila cheia de fila vazia e calcular a posição de inserção.", "correct": true },
    { "text": "Para ordenar os elementos do vetor.", "correct": false }
  ],
  "correctFeedback": "Exato! Só com inicio e fim, a fila cheia e a fila vazia teriam os mesmos valores. O contador n elimina a ambiguidade.",
  "incorrectFeedback": "Pense em como saber se a fila está cheia ou vazia usando só o índice da frente. Tente novamente."
}
```

```quiz
{
  "question": "Por que desenfileirar custa O(1) na fila circular, mas custaria O(n) com a frente fixa em dados[0]?",
  "options": [
    { "text": "Na circular, nenhum elemento se move: só o índice inicio avança.", "correct": true },
    { "text": "Porque a fila circular usa busca binária.", "correct": false },
    { "text": "Porque a fila circular tem capacidade infinita.", "correct": false }
  ],
  "correctFeedback": "Correto! Com a frente fixa, todos os elementos precisam andar uma posição a cada remoção. Na circular, basta avançar o índice.",
  "incorrectFeedback": "Compare o que cada versão faz com os outros elementos ao remover o da frente. Tente novamente."
}
```
