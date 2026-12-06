## Recursão de cauda

### Conceito

A **recursão de cauda** ocorre quando a chamada recursiva é a última operação da função. Não há cálculo pendente depois que ela retorna.

```c
int soma_cauda(int n, int acumulador) {
    if (n == 0) return acumulador;
    return soma_cauda(n - 1, acumulador + n);
}
```

O parâmetro `acumulador` guarda o resultado parcial, evitando deixar somas pendentes na pilha.


### Atenção

Recursão de cauda pode facilitar a transformação em laço, mas C não garante que o compilador elimine as chamadas recursivas.

## Simulador interativo

Experimente inicialmente `soma_cauda(3, 0)` e observe como o acumulador é atualizado a cada chamada recursiva até atingir o caso base e retornar o resultado final de 6.
Avance pelos passos para acompanhar a execução.

```simulador
recursao-cauda
```

### Teste rápido

```quiz
{
  "question": "Qual trecho usa recursão de cauda?",
  "options": [
    { "text": "return n * f(n - 1);", "correct": false },
    { "text": "return n + f(n - 1);", "correct": false },
    { "text": "return f(n - 1, acumulador + n);", "correct": true },
    { "text": "return f(n - 1) + 1;", "correct": false }
  ],
  "correctFeedback": "Correto: a chamada é a última operação.",
  "incorrectFeedback": "Verifique se existe alguma operação depois da chamada recursiva."
}
```


### Mais questões de fixação

```quiz
{
  "question": "Por que o acumulador ajuda na recursão de cauda?",
  "options": [
    {
      "text": "Ele guarda o resultado parcial antes da próxima chamada",
      "correct": true
    },
    {
      "text": "Ele substitui o caso base",
      "correct": false
    },
    {
      "text": "Ele faz a chamada recursiva acontecer duas vezes",
      "correct": false
    }
  ],
  "correctFeedback": "Exato. O resultado parcial é transportado nos parâmetros.",
  "incorrectFeedback": "Observe que o acumulador é atualizado antes da chamada seguinte."
}
```

```quiz
{
  "question": "Em C, recursão de cauda garante que a pilha não crescerá?",
  "options": [
    {
      "text": "Sim, sempre",
      "correct": false
    },
    {
      "text": "Não; o compilador C não garante otimização de chamada de cauda",
      "correct": true
    },
    {
      "text": "Só quando a função retorna void",
      "correct": false
    }
  ],
  "correctFeedback": "Correto. A otimização depende do compilador e das condições.",
  "incorrectFeedback": "A forma de cauda facilita otimização, mas não é garantia da linguagem C."
}
```

