## Projeto e Comparação de Implementações de TADs

## Objetivos de aprendizagem

- Comparar implementações de pilhas e filas.
- Interpretar custos de tempo e memória.
- Explicar o avanço circular de índices.

## Conexão com a Trilha

Depois de conhecer os contratos de pilha, fila, lista e conjunto, podemos aplicar a análise de complexidade para escolher suas representações.

## 1. Um TAD, diferentes implementações

Um mesmo TAD pode ser implementado de diferentes maneiras. A escolha deve considerar as operações mais frequentes, os limites de memória, o volume de dados e os requisitos do problema.

Por exemplo, uma pilha pode usar:

- **Vetor:** os elementos ficam em posições contíguas; uma variável pode indicar o topo.
- **Lista encadeada:** cada nó armazena um elemento e uma ligação para o próximo nó; o topo pode apontar para o primeiro nó.

As duas alternativas podem respeitar o mesmo contrato de pilha.

## 2. Comparação qualitativa: pilha

| Aspecto | Vetor | Lista encadeada |
|---|---|---|
| Armazenamento | posições contíguas | nós ligados |
| Capacidade | pode ser fixa ou redimensionável | cresce conforme a memória disponível |
| `topo` | acesso direto pelo índice | acesso direto ao nó do topo, se mantido um ponteiro |
| `empilhar` | \(O(1)\) amortizado com crescimento geométrico; expansão \(O(n)\) | \(O(1)\), inserindo no início |
| `desempilhar` | \(O(1)\), sem redução de capacidade | \(O(1)\), removendo do início |
| Memória extra | baixa por elemento | ponteiro(s) por nó |

Os custos dependem dos detalhes da implementação. A tabela apresenta implementações comuns, não uma regra obrigatória para toda solução.

## 3. Comparação qualitativa: fila

Uma fila com vetor circular mantém índices para o início e para a próxima posição de inserção. O avanço dos índices é feito de forma circular, evitando deslocar todos os elementos a cada remoção.

Uma fila com lista encadeada pode manter referências para o primeiro e o último nó. Assim, inserir no final e remover do início podem ser realizadas em tempo constante.

### Comparação das implementações de fila

| Aspecto | Vetor circular de capacidade fixa | Lista encadeada com início e fim |
|---|---|---|
| Enfileirar | \(O(1)\), se houver espaço | \(O(1)\), considerando alocação de nó constante |
| Desenfileirar | \(O(1)\) | \(O(1)\), considerando liberação de nó constante |
| Consultar primeiro | \(O(1)\) | \(O(1)\) |
| Capacidade | Definida na criação | Limitada pela memória e pelo contrato |
| Memória | Espaço reservado para a capacidade | Espaço por elemento e ponteiro por nó |

Em um vetor circular redimensionável, uma expansão pode custar \(O(n)\); com crescimento geométrico, a inserção tem custo amortizado \(O(1)\). A tabela considera o modelo usual de custo das operações elementares.

### Avanço circular em C

```c
#include <stdio.h>

int main(void) {
    int capacidade = 4;
    int fim = 2;

    for (int i = 0; i < 4; i++) {
        printf("%d -> ", fim);
        fim = (fim + 1) % capacidade;
        printf("%d\n", fim);
    }
    return 0;
}
```

A sequência de transições é `2 -> 3`, `3 -> 0`, `0 -> 1`, `1 -> 2`. O operador `%` calcula o resto da divisão e permite retornar à primeira posição quando o índice chega ao limite.

Este exemplo demonstra apenas o avanço do índice, não uma fila completa. Para inserir de fato, é necessário verificar se há espaço e atualizar a quantidade de elementos, como na implementação do módulo anterior.

## 4. Complexidade não muda a definição do TAD

A complexidade ajuda a comparar implementações, mas não define sozinha o TAD. Duas implementações podem ter custos diferentes e ainda oferecer exatamente o mesmo comportamento público.

Por exemplo, duas implementações de conjunto podem permitir `inserir`, `remover` e `pertence`, mas apresentar tempos diferentes dependendo de como os elementos são organizados.

## 5. Critérios para escolher

Antes de escolher, responda:

1. Quais operações serão mais frequentes?
2. O acesso por posição é importante?
3. A quantidade de elementos é conhecida ou varia bastante?
4. Há limite rígido de memória?
5. A simplicidade ou a eficiência de determinada operação é prioritária?

A melhor escolha depende do cenário. Evite afirmar que vetor ou lista encadeada é sempre superior.

## 6. Exemplo de decisão

Considere um sistema de atendimento que insere pessoas no final e remove sempre do início. Uma fila com vetor circular ou uma lista encadeada com ponteiros para início e fim pode atender ao contrato. A decisão pode depender de capacidade máxima conhecida, política de alocação e requisitos de desempenho.

## 7. Resumo

O TAD define o contrato. A implementação escolhe estruturas e algoritmos para cumprir esse contrato. A análise de complexidade permite comparar essas escolhas de maneira fundamentada.


## Simulador interativo

As duas representações respondem às mesmas operações. Compare a organização e a memória reservada.

```simulador
tads-complexidade
```

## Ponte para o Próximo Módulo

Após os exercícios avaliativos, a trilha de estruturas lineares aprofundará a implementação de listas e suas operações.

## Exercícios interativos

### Questão 1

```quiz
{
  "question": "Duas implementações de pilha oferecem as mesmas operações e regras, mas possuem custos de memória diferentes. Isso significa que:",
  "options": [
    {
      "text": "O TAD define o comportamento, não exige custos internos idênticos",
      "correct": true
    },
    {
      "text": "Custos diferentes implicam contratos diferentes",
      "correct": false
    },
    {
      "text": "As duas precisam usar a mesma representação para cumprir o contrato",
      "correct": false
    },
    {
      "text": "A equivalência depende de ambas terem o mesmo custo assintótico",
      "correct": false
    }
  ],
  "correctFeedback": "Correto. O mesmo contrato pode ser implementado com custos e representações diferentes.",
  "incorrectFeedback": "A equivalência do TAD depende do comportamento especificado, não de as implementações terem os mesmos custos."
}
```

### Questão 2

```quiz
{
  "question": "Uma pilha implementada por vetor dinâmico precisa aumentar sua capacidade quando fica cheia. O que pode ocorrer nesse momento?",
  "options": [
    {
      "text": "O redimensionamento sempre custa O(1) no pior caso",
      "correct": false
    },
    {
      "text": "O custo amortizado passa necessariamente a O(n) com crescimento geométrico",
      "correct": false
    },
    {
      "text": "Uma operação de redimensionamento com custo maior que o usual",
      "correct": true
    },
    {
      "text": "Todos os elementos precisam ser deslocados em cada inserção, mesmo sem expansão",
      "correct": false
    }
  ],
  "correctFeedback": "Correto. A expansão pode copiar n elementos, mas com crescimento geométrico a inserção tem custo O(1) amortizado.",
  "incorrectFeedback": "O crescimento do vetor pode exigir copiar elementos para uma área maior."
}
```

### Questão 3

```quiz
{
  "question": "Uma lista encadeada usada como pilha insere e remove elementos pelo início. Qual é o custo típico dessas operações?",
  "options": [
    {
      "text": "O(n) para ambas, pois é preciso percorrer todos os nós",
      "correct": false
    },
    {
      "text": "O(1) para ambas, mantendo o ponteiro do início",
      "correct": true
    },
    {
      "text": "O(1) para inserir e O(n) para remover, pois é preciso localizar o predecessor",
      "correct": false
    },
    {
      "text": "O(n) para inserir e O(1) para remover, pois é preciso localizar o último nó",
      "correct": false
    }
  ],
  "correctFeedback": "Correto. Com acesso direto ao primeiro nó, inserir e remover no início exigem quantidade constante de operações.",
  "incorrectFeedback": "A chave é que o ponteiro para o início já está disponível; não é necessário percorrer a lista."
}
```