## Recursão indireta

### Conceito

A **recursão indireta** (ou mútua) ocorre quando uma função chama outra, que eventualmente chama a primeira. Exemplo: `A → B → A`.

### Exemplo em C: par e ímpar

```c
#include <stdbool.h>

bool impar(int n);

bool par(int n) {
    if (n == 0) return true;
    return impar(n - 1);
}

bool impar(int n) {
    if (n == 0) return false;
    return par(n - 1);
}
```

O exemplo considera `n >= 0`. O protótipo `bool impar(int n);` permite que `par` chame a função antes de sua definição.



## Simulador interativo
Experimente inicialmente `par(3)` e observe como as funções `par` e `impar` chamam uma à outra até atingir o caso base, retornando falso como resultado final.
Avance pelos passos para acompanhar a execução.

```simulador
recursao-indireta
```

### Teste rápido

```quiz
{
  "question": "Qual situação caracteriza recursão indireta?",
  "options": [
    { "text": "A função A chama A diretamente.", "correct": false },
    { "text": "A chama B e B chama A novamente.", "correct": true },
    { "text": "Uma função executa um laço for.", "correct": false },
    { "text": "Uma função chama outra sem retorno.", "correct": false }
  ],
  "correctFeedback": "Isso: o ciclo passa por outra função.",
  "incorrectFeedback": "Observe se a função chama a si mesma ou se outra função está no caminho."
}
```


### Mais questões de fixação

```quiz
{
  "question": "Qual sequência representa recursão indireta?",
  "options": [
    {
      "text": "A → A → A",
      "correct": false
    },
    {
      "text": "A → B → A",
      "correct": true
    },
    {
      "text": "A → laço → fim",
      "correct": false
    }
  ],
  "correctFeedback": "Isso! O ciclo recursivo passa por outra função.",
  "incorrectFeedback": "Na recursão indireta, uma função chama outra que retorna à primeira."
}
```

```quiz
{
  "question": "No exemplo par(3), por que o processo termina?",
  "options": [
    {
      "text": "O argumento diminui até chegar a zero",
      "correct": true
    },
    {
      "text": "As funções deixam de se chamar após duas etapas",
      "correct": false
    },
    {
      "text": "O compilador remove todas as chamadas",
      "correct": false
    }
  ],
  "correctFeedback": "Correto: o argumento progride até o caso base.",
  "incorrectFeedback": "Acompanhe 3, 2, 1, 0: o valor se aproxima do caso base."
}
```

