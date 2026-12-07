## Recursão excessiva

### Objetivos de aprendizagem

Ao final desta página, você deverá ser capaz de:

- Reconhecer subproblemas repetidos.
- Comparar recursão simples, memoização e iteração.
- Analisar custos de tempo e espaço.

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

### Árvore de chamadas de fib(4)

```text
fib(4)
├── fib(3)
│   ├── fib(2)
│   │   ├── fib(1)
│   │   └── fib(0)
│   └── fib(1)
└── fib(2)
    ├── fib(1)
    └── fib(0)
```

São nove chamadas, embora existam apenas cinco argumentos distintos (0 a 4). O resultado é 3. A repetição de fib(2) ilustra a sobreposição de subproblemas.

### Memoização na prática

```c
int fib_memo(int n, int memo[]) {
    if (n <= 1) return n;
    if (memo[n] != -1) return memo[n];
    int a = fib_memo(n - 1, memo);
    int b = fib_memo(n - 2, memo);
    return memo[n] = a + b;
}
```

Antes da primeira chamada, inicialize um vetor de n+1 posições com -1. Considere n não negativo e resultados representáveis em int. Cada subproblema não trivial é calculado uma vez.

### Comparação

| Estratégia | Tempo | Espaço auxiliar |
|---|---|---|
| Recursão simples | O(2^n), limite superior | O(n) |
| Memoização | O(n) | O(n) |
| Iteração com dois valores | O(n) | O(1) |

Programação dinâmica também pode calcular os valores de baixo para cima. Nem toda recursão é excessiva: o problema surge quando há trabalho redundante ou profundidade desnecessária. Memoização é adequada quando o resultado depende apenas do estado usado como chave.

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

