## Recursão excessiva

### Conceito

A recursão pode ser ineficiente quando repete cálculos já realizados. Um exemplo clássico é Fibonacci:

```c
int fib(int n) {
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);
}
```


### Como reduzir repetições?

- **Memoização:** guardar resultados e reutilizá-los.
- **Programação dinâmica:** organizar o cálculo dos subproblemas.
- **Iteração:** substituir recursão por laço quando adequado.

A versão simples de Fibonacci tem tempo exponencial (frequentemente limitado por `O(2^n)`). Com memoização, o cálculo pode ser feito em `O(n)` tempo e `O(n)` espaço.

## Simulador interativo

Experimente inicialmente `fib(4)` e observe como algumas chamadas recursivas são repetidas, realizando cálculos que já foram feitos anteriormente.
Avance pelos passos para acompanhar a execução.

```simulador
fibonacci
```

### Teste rápido

```quiz
{
  "question": "Por que Fibonacci recursivo simples é ineficiente?",
  "options": [
    { "text": "Não possui caso base.", "correct": false },
    { "text": "Recalcula subproblemas como fib(3) em vários ramos.", "correct": true },
    { "text": "Não pode retornar valores inteiros.", "correct": false },
    { "text": "Usa apenas uma chamada recursiva.", "correct": false }
  ],
  "correctFeedback": "Exato: há trabalho repetido.",
  "incorrectFeedback": "Observe a árvore de chamadas e os subproblemas que aparecem em mais de um ramo."
}
```


### Mais questões de fixação

```quiz
{
  "question": "Qual técnica armazena resultados já calculados para reutilizá-los?",
  "options": [
    {
      "text": "Memoização",
      "correct": true
    },
    {
      "text": "Backtracking",
      "correct": false
    },
    {
      "text": "Recursão indireta",
      "correct": false
    }
  ],
  "correctFeedback": "Correto. Memoização evita repetir o mesmo subproblema.",
  "incorrectFeedback": "A técnica guarda respostas anteriores em uma estrutura de memória."
}
```

```quiz
{
  "question": "Qual problema aparece no Fibonacci recursivo simples?",
  "options": [
    {
      "text": "Calcula fib(1) apenas uma vez",
      "correct": false
    },
    {
      "text": "Repete cálculos de subproblemas em vários ramos",
      "correct": true
    },
    {
      "text": "Não possui caso base",
      "correct": false
    }
  ],
  "correctFeedback": "Isso. A árvore de chamadas contém subproblemas repetidos.",
  "incorrectFeedback": "Veja fib(2) ou fib(3) aparecerem em ramos diferentes da árvore."
}
```

