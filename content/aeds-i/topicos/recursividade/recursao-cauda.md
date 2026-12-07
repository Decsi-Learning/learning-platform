## Recursão de cauda

### Objetivos de aprendizagem

Ao final desta página, você deverá ser capaz de:

- Reconhecer chamadas em posição de cauda.
- Rastrear o acumulador.
- Converter uma recursão de cauda em laço.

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

### Rastreio do acumulador

| Chamada | Resultado parcial |
|---|---:|
| soma_cauda(3, 0) | 0 |
| soma_cauda(2, 3) | 3 |
| soma_cauda(1, 5) | 5 |
| soma_cauda(0, 6) | 6 |

O resultado 6 retorna sem novas somas. Em contraste, `return n + soma(n-1);` deixa uma soma pendente em cada chamada.

### Versão equivalente com laço

```c
int soma_iterativa(int n, int acumulador) {
    while (n > 0) {
        acumulador += n;
        n--;
    }
    return acumulador;
}
```

Para n não negativo e sem estouro aritmético, ambas calculam a mesma soma. O invariante é que o acumulador mais a soma dos números ainda não processados permanece constante.

### Custo e aplicações

O tempo é O(n). Sem otimização de cauda, o espaço auxiliar recursivo é O(n); com eliminação das chamadas de cauda pode ser O(1), assim como o laço. A técnica é útil em somas, contagens e percursos que mantêm um estado acumulado. Não confunda a última chamada escrita com uma chamada em posição de cauda: se houver uma operação pendente após seu retorno, ela não é de cauda.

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

