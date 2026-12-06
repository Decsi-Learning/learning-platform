## Recursividade

### O que é?

Uma função é **recursiva** quando chama a si mesma para resolver uma versão menor do problema. Toda recursão precisa de:

- **Caso base:** condição que encerra as chamadas.
- **Passo recursivo:** chamada que aproxima o problema do caso base.

Sem progresso em direção ao caso base, a função pode continuar chamando a si mesma até ocorrer estouro de pilha.

### Exemplo: fatorial

\(n! = n \times (n-1)!\), para \(n \geq 2\), com \(0! = 1\) e \(1! = 1\).

```c
int fatorial(int n) {
    if (n <= 1) return 1;       // caso base
    return n * fatorial(n - 1); // passo recursivo
}
```

## Simulador interativo

Cada bonequinho representa uma chamada da função. Avance pelos passos para observar a pilha de execução, o caso base e o retorno dos resultados.

Experimente inicialmente `fatorial(4)` e observe como as chamadas recursivas são empilhadas até atingir o caso base e como os resultados retornam até obter o valor final de 24.

```simulador
fatorial
```

### Teste rápido

```quiz
{
  "question": "Qual é a função do caso base?",
  "options": [
    { "text": "Fazer a função chamar a si mesma para sempre.", "correct": false },
    { "text": "Encerrar as chamadas recursivas com uma resposta conhecida.", "correct": true },
    { "text": "Guardar todas as chamadas em um vetor.", "correct": false },
    { "text": "Aumentar o problema a cada chamada.", "correct": false }
  ],
  "correctFeedback": "Isso! O caso base é a condição de parada.",
  "incorrectFeedback": "Procure a condição que interrompe as chamadas."
}
```


### Mais questões de fixação

```quiz
{
  "question": "Quando a função f(n) chama f(n-1), qual condição torna essa recursão segura para terminar?",
  "options": [
    {
      "text": "Uma condição base alcançável",
      "correct": true
    },
    {
      "text": "Um parâmetro que nunca muda",
      "correct": false
    },
    {
      "text": "Uma chamada dentro de um laço infinito",
      "correct": false
    }
  ],
  "correctFeedback": "Isso! O caso base precisa ser alcançado pelo passo recursivo.",
  "incorrectFeedback": "Sem caso base alcançável, as chamadas podem continuar até estourar a pilha."
}
```

```quiz
{
  "question": "Em fatorial(4), quando fatorial(1) retorna, o que acontece?",
  "options": [
    {
      "text": "As chamadas pendentes retornam e calculam os produtos",
      "correct": true
    },
    {
      "text": "A função começa novamente em fatorial(4)",
      "correct": false
    },
    {
      "text": "O programa ignora os valores anteriores",
      "correct": false
    }
  ],
  "correctFeedback": "Correto: cada chamada resolve a operação que estava aguardando.",
  "incorrectFeedback": "As chamadas anteriores ficam aguardando o resultado da chamada mais profunda."
}
```

