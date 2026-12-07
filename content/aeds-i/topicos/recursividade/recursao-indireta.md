## Recursão indireta

### Objetivos de aprendizagem

Ao final desta página, você deverá ser capaz de:

- Identificar ciclos de chamadas entre funções.
- Acompanhar parâmetros, casos base e retornos.
- Distinguir recursão direta, indireta e de cauda.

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



### Execução de par(3)

| Etapa | Função ativa | Ação |
|---|---|---|
| 1 | par(3) | chama impar(2) |
| 2 | impar(2) | chama par(1) |
| 3 | par(1) | chama impar(0) |
| 4 | impar(0) | retorna false |
| 5 | par(1) | retorna false |
| 6 | impar(2) | retorna false |
| 7 | par(3) | retorna false |

Cada função verifica seu próprio caso base. O argumento diminui em todas as chamadas, garantindo término para n não negativo.

### Comparação e aplicações

Na recursão direta, A chama A. Na indireta, o ciclo pode envolver duas ou mais funções, como A → B → C → A. O exemplo de paridade também tem chamadas em posição de cauda: essas classificações não são excludentes.

A recursão mútua aparece em analisadores de expressões e algoritmos com estados alternados. Para paridade, `n % 2 == 0` é uma solução mais simples e de custo constante. O exemplo recursivo usa O(n) tempo e, sem otimização, O(n) espaço auxiliar.

### Erros comuns

Não basta que uma das funções tenha um caso base: todo ciclo de chamadas alcançável deve progredir até uma condição de parada. Valores negativos não pertencem ao domínio deste exemplo.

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

