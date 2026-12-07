
## Fundamentos da Recursividade

### Objetivos de aprendizagem

Ao final deste conteúdo, você será capaz de:

- Compreender o conceito de recursividade.
- Identificar o caso base e o passo recursivo de uma função.
- Entender como uma função pode chamar a si mesma.
- Acompanhar a execução de algoritmos recursivos.
- Identificar erros comuns na implementação da recursividade.
- Reconhecer situações em que a recursividade pode ser utilizada.

---

## 1. O que é recursividade?

A **recursividade** é uma técnica de programação que permite resolver um problema utilizando soluções de versões menores ou mais simples desse mesmo problema.

Na programação, isso pode ser feito por meio de uma função que chama a si mesma.

Imagine que você precisa realizar uma contagem regressiva a partir do número 5.

Para realizar essa tarefa, podemos seguir duas instruções:

1. Mostrar o número atual.
2. Repetir o procedimento utilizando um número menor.

Quando chegarmos a zero, encerramos a contagem.

```text
5
4
3
2
1
Fim!
```

Observe que o procedimento é sempre o mesmo. O que muda é o número utilizado a cada repetição.

Essa é a ideia fundamental da recursividade: **repetir a solução de um problema utilizando versões progressivamente mais simples até alcançar uma condição de parada.**

---

## 2. Nossa primeira função recursiva

Vamos implementar a contagem regressiva utilizando a linguagem C.

```c
#include <stdio.h>

void contagem(int n) {
    if (n <= 0) {
        printf("Fim!\n");
        return;
    }

    printf("%d\n", n);
    contagem(n - 1);
}

int main() {
    contagem(5);
    return 0;
}
```

Observe que, dentro da função `contagem`, existe uma chamada para a própria função:

```c
contagem(n - 1);
```

Essa chamada é denominada **chamada recursiva**.

A cada chamada, o valor de `n` diminui em uma unidade, aproximando a execução da condição de parada.

### Acompanhando a execução

| Chamada | Valor de n | Ação realizada |
| --- | --- | --- |
| contagem(5) | 5 | Mostra 5 e chama contagem(4) |
| contagem(4) | 4 | Mostra 4 e chama contagem(3) |
| contagem(3) | 3 | Mostra 3 e chama contagem(2) |
| contagem(2) | 2 | Mostra 2 e chama contagem(1) |
| contagem(1) | 1 | Mostra 1 e chama contagem(0) |
| contagem(0) | 0 | Mostra "Fim!" e encerra |

Cada chamada recebe seu próprio valor de `n`. Portanto, chamar `contagem(4)` não modifica o parâmetro da chamada anterior, `contagem(5)`.

---

## 3. Elementos fundamentais da recursividade

Para construir uma função recursiva que termine corretamente, precisamos identificar dois elementos fundamentais: o **caso base** e o **passo recursivo**.

### 3.1. Caso base

O caso base é a condição em que o problema pode ser resolvido diretamente, sem realizar outra chamada recursiva.

Na função de contagem regressiva, temos:

```c
if (n <= 0) {
    printf("Fim!\n");
    return;
}
```

Quando `n` chega a zero, a função não precisa continuar chamando a si mesma.

Uma função pode possuir mais de um caso base, dependendo do problema que está sendo resolvido.

### 3.2. Passo recursivo

O passo recursivo é a parte da função responsável por realizar uma nova chamada, utilizando uma versão mais simples do problema.

No exemplo anterior:

```c
contagem(n - 1);
```

A cada chamada, o valor diminui até alcançar o caso base.

### 3.3. Relação entre os dois elementos

| Elemento | Responsabilidade |
| --- | --- |
| Caso base | Resolver diretamente uma situação e interromper as chamadas. |
| Passo recursivo | Aproximar o problema de uma situação que possa ser resolvida diretamente. |

Não basta possuir um caso base. É necessário garantir que as chamadas recursivas consigam alcançá-lo.

---

## 4. Exemplo: soma dos números naturais

Considere o problema de calcular a soma dos números naturais de 1 até um determinado número inteiro não negativo `n`.

Para `n = 4`, temos:

```text
4 + 3 + 2 + 1 = 10
```

Podemos perceber que a soma até 4 depende da soma até 3:

```text
soma(4) = 4 + soma(3)
```

Da mesma maneira:

```text
soma(3) = 3 + soma(2)
soma(2) = 2 + soma(1)
soma(1) = 1 + soma(0)
```

Quando chegamos a zero, não existem mais números positivos para somar.

### Implementação em C

```c
int soma(int n) {
    if (n == 0) {
        return 0;
    }

    return n + soma(n - 1);
}
```

Essa função considera entradas maiores ou iguais a zero.

### Como os resultados são calculados?

Diferentemente da contagem regressiva, agora cada chamada precisa aguardar o resultado da próxima para realizar uma operação.

Primeiro, as chamadas acontecem:

```text
soma(4) = 4 + soma(3)
soma(3) = 3 + soma(2)
soma(2) = 2 + soma(1)
soma(1) = 1 + soma(0)
soma(0) = 0
```

Depois de alcançar o caso base, os resultados são calculados:

```text
soma(0) = 0
soma(1) = 1 + 0 = 1
soma(2) = 2 + 1 = 3
soma(3) = 3 + 3 = 6
soma(4) = 4 + 6 = 10
```

O resultado final é 10.

Essa característica é importante: uma chamada recursiva pode precisar aguardar a conclusão de outra chamada antes de terminar sua própria execução.

---

## 5. Exemplo clássico: cálculo do fatorial

O fatorial de um número inteiro não negativo é representado pelo símbolo `!`.

Ele corresponde à multiplicação dos números inteiros positivos de 1 até o número escolhido.

### Exemplos

| Número | Fatorial | Resultado |
| --- | --- | --- |
| 0 | 0! | 1 |
| 1 | 1! | 1 |
| 2 | 2 × 1 | 2 |
| 3 | 3 × 2 × 1 | 6 |
| 4 | 4 × 3 × 2 × 1 | 24 |
| 5 | 5 × 4 × 3 × 2 × 1 | 120 |

Por definição, o fatorial de zero é igual a 1.

Observe que podemos calcular o fatorial de um número utilizando o fatorial do número anterior:

```text
5! = 5 × 4!
4! = 4 × 3!
3! = 3 × 2!
```

Essa relação torna o fatorial um exemplo adequado para a aplicação da recursividade.

### Implementação em C

```c
int fatorial(int n) {
    if (n <= 1) {
        return 1;
    }

    return n * fatorial(n - 1);
}
```

Neste exemplo, consideramos apenas números inteiros não negativos e resultados que possam ser representados pelo tipo `int`.

### Identificando os elementos da função

**Caso base:**

```c
if (n <= 1) {
    return 1;
}
```

Quando o valor de `n` é zero ou um, o resultado é conhecido e não precisamos realizar outra chamada.

**Passo recursivo:**

```c
return n * fatorial(n - 1);
```

A função calcula o fatorial de um número menor e multiplica o resultado pelo valor atual de `n`.

---

## 6. Entendendo a execução de fatorial(4)

Vamos acompanhar detalhadamente o cálculo de `fatorial(4)`.

### Etapa 1 — Chamadas recursivas

A primeira chamada recebe o valor 4.

Como ainda não alcançamos o caso base, precisamos calcular o fatorial de 3.

```text
fatorial(4)
    4 × fatorial(3)
        3 × fatorial(2)
            2 × fatorial(1)
                1
```

Ao chegar em `fatorial(1)`, encontramos o caso base.

Nesse momento, nenhuma nova chamada recursiva é necessária.

### Etapa 2 — Retorno dos resultados

Agora, cada chamada pode concluir sua multiplicação utilizando o resultado recebido.

| Chamada | Operação | Resultado |
| --- | --- | --- |
| fatorial(1) | Caso base | 1 |
| fatorial(2) | 2 × 1 | 2 |
| fatorial(3) | 3 × 2 | 6 |
| fatorial(4) | 4 × 6 | 24 |

O resultado final é:

```text
fatorial(4) = 24
```

É importante perceber que `fatorial(4)` não realiza imediatamente a multiplicação por 4. Primeiro, precisa obter o resultado de `fatorial(3)`.

---

## 7. Simulador interativo

Utilize o simulador abaixo para acompanhar visualmente a execução da função fatorial.

Cada personagem representa uma chamada da função.

Observe como os valores dos parâmetros mudam a cada chamada e como os resultados são devolvidos após alcançar o caso base.

```simulador
fatorial
```

### Experimente

1. Execute `fatorial(4)` e acompanhe todas as chamadas.
2. Identifique o momento em que o caso base é alcançado.
3. Observe a ordem em que os resultados são calculados.
4. Execute `fatorial(1)` e compare com a execução anterior.
5. Tente prever o resultado de `fatorial(5)` antes de executar o simulador.

---

## 8. Recursividade e repetição

Alguns problemas podem ser resolvidos tanto por funções recursivas quanto por estruturas de repetição, como `for` e `while`.

Quando utilizamos estruturas de repetição, estamos utilizando uma abordagem denominada **iterativa**.

Vamos comparar duas formas de calcular o fatorial.

### Solução recursiva

```c
int fatorial(int n) {
    if (n <= 1) {
        return 1;
    }

    return n * fatorial(n - 1);
}
```

### Solução iterativa

```c
int fatorial(int n) {
    int resultado = 1;

    for (int i = 2; i <= n; i++) {
        resultado = resultado * i;
    }

    return resultado;
}
```

As duas implementações produzem o mesmo resultado para entradas válidas, desde que o resultado caiba no tipo utilizado.

Entretanto, utilizam estratégias diferentes.

| Recursividade | Iteração |
| --- | --- |
| Utiliza chamadas de funções. | Utiliza estruturas de repetição. |
| Resolve versões menores do problema. | Atualiza valores durante as repetições. |
| Utiliza um caso base para interromper as chamadas. | Utiliza uma condição para encerrar o laço. |

Nenhuma das duas abordagens é necessariamente melhor em todas as situações.

A escolha depende das características do problema e da maneira como podemos representá-lo.

---


## 9. Onde a recursividade pode ser utilizada?

A recursividade é especialmente útil quando um problema pode ser dividido em problemas semelhantes e menores.

Algumas aplicações são:

- Cálculos matemáticos, como fatorial e potência.
- Processamento de sequências de números.
- Busca de informações em conjuntos organizados.
- Exploração de pastas e subpastas de um computador.
- Resolução de labirintos.
- Exploração de diferentes possibilidades para encontrar uma solução.

Ao longo da disciplina, conheceremos outras aplicações da recursividade e diferentes maneiras de implementar funções recursivas.

---

## 10. Como construir uma função recursiva?

Antes de escrever uma função recursiva, procure responder às seguintes perguntas:

1. Qual problema desejo resolver?
2. Qual é a situação mais simples desse problema?
3. Consigo resolver essa situação diretamente?
4. Como transformar o problema atual em uma versão menor ou mais simples?
5. As chamadas conseguirão alcançar o caso base?
6. Como utilizar o resultado da chamada recursiva para obter a resposta final?

### Exemplo: potência

Vamos calcular uma potência com expoente inteiro não negativo.

```text
2³ = 2 × 2 × 2 = 8
```

Podemos representar o problema da seguinte maneira:

```text
potencia(2, 3) = 2 × potencia(2, 2)
potencia(2, 2) = 2 × potencia(2, 1)
potencia(2, 1) = 2 × potencia(2, 0)
potencia(2, 0) = 1
```

O caso base ocorre quando o expoente é zero.

A cada chamada, diminuímos o expoente em uma unidade.

```c
int potencia(int base, int expoente) {
    if (expoente == 0) {
        return 1;
    }

    return base * potencia(base, expoente - 1);
}
```

Assim, conseguimos aplicar a mesma estratégia utilizada no fatorial para resolver outro problema.

---


## Exercícios de fixação

### Questão 1 — Caso base

```quiz
{
  "question": "Qual é a principal finalidade do caso base em uma função recursiva?",
  "options": [
    {
      "text": "Aumentar o número de chamadas da função.",
      "correct": false
    },
    {
      "text": "Resolver uma situação diretamente, sem realizar outra chamada recursiva.",
      "correct": true
    },
    {
      "text": "Substituir todos os parâmetros da função.",
      "correct": false
    },
    {
      "text": "Obrigar a função a utilizar um laço de repetição.",
      "correct": false
    }
  ],
  "correctFeedback": "Correto! O caso base permite encerrar as chamadas recursivas.",
  "incorrectFeedback": "Lembre-se de que o caso base representa uma situação que pode ser resolvida sem uma nova chamada."
}
```

### Questão 2 — Passo recursivo

```quiz
{
  "question": "Uma função possui o caso base n == 0 e recebe inicialmente um número inteiro positivo. Qual chamada aproxima a execução desse caso base?",
  "options": [
    {
      "text": "f(n + 1)",
      "correct": false
    },
    {
      "text": "f(n)",
      "correct": false
    },
    {
      "text": "f(n - 1)",
      "correct": true
    },
    {
      "text": "f(n * 2)",
      "correct": false
    }
  ],
  "correctFeedback": "Correto! Diminuir n em uma unidade aproxima o argumento de zero.",
  "incorrectFeedback": "Observe qual operação diminui o valor de n até alcançar zero."
}
```

### Questão 3 — Fatorial

```quiz
{
  "question": "Qual é o resultado de fatorial(4)?",
  "options": [
    {
      "text": "10",
      "correct": false
    },
    {
      "text": "16",
      "correct": false
    },
    {
      "text": "120",
      "correct": false
    },
    {
      "text": "24",
      "correct": true
    }
  ],
  "correctFeedback": "Correto! 4 × 3 × 2 × 1 = 24.",
  "incorrectFeedback": "O fatorial é calculado multiplicando os números inteiros positivos de 1 até o número informado."
}
```

---

## Próximo conteúdo

Agora que compreendemos os fundamentos da recursividade, podemos estudar uma forma particular de organizar as chamadas recursivas: a **recursão de cauda**.
