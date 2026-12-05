## Recursão aninhada

### Conceito

Na **recursão aninhada**, uma chamada recursiva aparece como argumento de outra chamada recursiva. Não confunda com a recursão indireta, em que funções diferentes se chamam.

### Exemplo: McCarthy 91

```c
int m91(int n) {
    if (n > 100) return n - 10;
    return m91(m91(n + 11));
}
```

Para `n <= 100`, a função faz uma chamada interna e usa o resultado como argumento da chamada externa.

### Simulador de recursão aninhada

**Ideia-chave:** uma chamada recursiva é avaliada dentro de outra chamada da mesma função.

Cada bonequinho representa uma chamada ativa. Observe como a chamada interna precisa retornar antes que a chamada externa possa começar. Experimente inicialmente `m91(99)`.

```simulador
recursao-aninhada
```

### Teste rápido

```quiz
{
  "question": "O que torna uma chamada recursiva aninhada?",
  "options": [
    { "text": "Uma função chama outra função diferente.", "correct": false },
    { "text": "A chamada recursiva é usada como argumento de outra chamada recursiva.", "correct": true },
    { "text": "A função contém dois casos base.", "correct": false },
    { "text": "A chamada é a última operação da função.", "correct": false }
  ],
  "correctFeedback": "Correto: uma chamada está dentro da outra.",
  "incorrectFeedback": "Procure uma chamada recursiva dentro dos argumentos de outra."
}
```


### Mais questões de fixação

```quiz
{
  "question": "O que caracteriza recursão aninhada?",
  "options": [
    {
      "text": "A função chama outra função sem recursão",
      "correct": false
    },
    {
      "text": "Uma chamada recursiva é argumento de outra chamada recursiva",
      "correct": true
    },
    {
      "text": "Duas funções se alternam",
      "correct": false
    }
  ],
  "correctFeedback": "Correto: uma chamada recursiva é avaliada dentro de outra.",
  "incorrectFeedback": "A característica é a chamada recursiva usada como argumento de outra chamada."
}
```

```quiz
{
  "question": "Em m91(99), por que m91(110) é avaliada antes da chamada externa?",
  "options": [
    {
      "text": "Porque o argumento da chamada externa precisa ser calculado primeiro",
      "correct": true
    },
    {
      "text": "Porque 110 é o caso base da função",
      "correct": false
    },
    {
      "text": "Porque toda recursão aninhada usa laços",
      "correct": false
    }
  ],
  "correctFeedback": "Isso! Primeiro se calcula o argumento interno.",
  "incorrectFeedback": "A chamada externa precisa receber o resultado da chamada que está dentro do argumento."
}
```

