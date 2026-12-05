## Objetivos de aprendizagem

Ao final deste tópico, você deverá ser capaz de:

- Compreender a diferença entre uma ABB comum e uma árvore AVL.
- Calcular a altura e o fator de balanceamento dos nós.
- Identificar e aplicar rotações simples e duplas.
- Compreender as operações de busca, inserção e remoção.
- Avaliar a complexidade das operações em uma AVL.

## Introdução

Uma **árvore AVL** é uma Árvore Binária de Busca (ABB) que mantém automaticamente seu balanceamento. Seu nome vem de seus criadores, Adelson-Velsky e Landis.

Uma ABB comum pode degenerar em uma lista quando recebe valores ordenados. A AVL evita esse problema por meio de rotações, mantendo a altura da árvore proporcional a $\log n$.

## Conceito principal

Além de respeitar a ordenação de uma ABB, uma AVL exige que, em cada nó, a diferença entre as alturas das subárvores esquerda e direita seja de no máximo uma unidade.

### Fator de balanceamento

Adotaremos a convenção:

$$FB = h(esq) - h(dir)$$

A altura de uma subárvore vazia é -1 e a altura de uma folha é 0.

| Fator | Significado |
|:--:|:--|
| +1 | Subárvore esquerda um nível mais alta |
| 0 | Subárvores com alturas iguais |
| -1 | Subárvore direita um nível mais alta |
| +2 ou -2 | Desbalanceamento após uma operação |

```text
          30 (FB = +1)
         /  \
       20    40
      /
    10
```

O nó 30 possui subárvore esquerda de altura 1 e direita de altura 0. Portanto, seu fator é +1.

> **Regra fundamental:** todos os nós de uma AVL devem possuir fator de balanceamento igual a -1, 0 ou +1.

---

## Exemplo

### 1. Rotações de balanceamento

As rotações reorganizam os ponteiros sem alterar a ordem crescente das chaves no percurso em-ordem.

**Caso esquerda-esquerda (EE): rotação simples à direita**

Inserção de 30, 20 e 10:

```text
      30                 20
     /                  /  \
   20        ──►      10    30
  /
10
```

**Caso direita-direita (DD): rotação simples à esquerda**

Inserção de 10, 20 e 30:

```text
10                       20
  \                     /  \
   20        ──►      10    30
     \
      30
```

**Caso esquerda-direita (ED): rotação dupla**

Inserção de 30, 10 e 20. Primeiro, rotacionamos 10 à esquerda; depois, 30 à direita.

```text
    30          30           20
   /           /            /  \
 10     ──►   20    ──►   10    30
   \         /
    20      10
```

**Caso direita-esquerda (DE): rotação dupla**

Inserção de 10, 30 e 20. Primeiro, rotacionamos 30 à direita; depois, 10 à esquerda.

```text
10          10               20
  \           \             /  \
   30  ──►     20   ──►   10    30
  /              \
20                30
```

### 2. Inserção

A inserção começa como em uma ABB: a nova chave é inserida em uma folha. Em seguida, no retorno pelo caminho até a raiz, atualizamos as alturas e verificamos os fatores de balanceamento. Caso necessário, aplicamos a rotação adequada.

### 3. Remoção

A remoção segue os três casos da ABB: nó folha, nó com um filho e nó com dois filhos. Neste último caso, podemos substituir a chave pelo sucessor em-ordem e removê-lo de sua posição original.

Após a remoção, atualizamos as alturas e verificamos o balanceamento dos ancestrais. Diferentemente da inserção, a remoção pode exigir correções em vários níveis.

```text
Antes de remover 40:     Após remover 40:     Após rotação:
       30                     30                  20
      /  \                   /                   /  \
    20    40               20                  10    30
   /                      /
 10                     10
```

### 4. Busca

A busca funciona exatamente como em uma ABB: se a chave procurada for menor que a chave atual, seguimos à esquerda; se for maior, seguimos à direita. A busca não altera a estrutura nem exige rotações.

### 5. Simulador interativo

Experimente inserir as sequências dos quatro casos de rotação e observe como a árvore recupera seu balanceamento. Teste também a remoção de nós e a busca por chaves existentes e inexistentes.

```simulador
avl
```

## Comparação e complexidade

O balanceamento garante altura $O(\log n)$ mesmo no pior caso. Considerando alturas armazenadas nos nós, cada rotação simples custa $O(1)$.

| Operação | ABB comum (pior caso) | AVL (pior caso) |
|:--|--:|--:|
| Buscar | O(n) | O(log n) |
| Inserir | O(n) | O(log n) |
| Remover | O(n) | O(log n) |
| Percorrer todos os nós | O(n) | O(n) |

A AVL exige manutenção adicional das alturas e eventuais rotações, mas oferece um limite mais previsível para o custo das operações.

## Teste de conhecimento

```quiz
{
  "question": "Qual propriedade diferencia uma AVL de uma ABB comum?",
  "options": [
    {
      "text": "Todos os nós possuem fator de balanceamento entre -1 e +1.",
      "correct": true
    },
    {
      "text": "Todos os nós possuem dois filhos.",
      "correct": false
    },
    {
      "text": "Todas as folhas ficam obrigatoriamente no mesmo nível.",
      "correct": false
    }
  ],
  "correctFeedback": "Correto! A AVL limita a diferença de altura das subárvores de cada nó.",
  "incorrectFeedback": "Revise o conceito: A AVL limita a diferença de altura das subárvores de cada nó."
}
```

```quiz
{
  "question": "Ao inserir 30, 10 e 20, quais rotações são necessárias?",
  "options": [
    {
      "text": "Direita em 30 e esquerda em 10.",
      "correct": false
    },
    {
      "text": "Esquerda em 10 e direita em 30.",
      "correct": true
    },
    {
      "text": "Somente direita em 30.",
      "correct": false
    }
  ],
  "correctFeedback": "Correto! O caso esquerda-direita exige duas rotações nessa ordem.",
  "incorrectFeedback": "Revise o conceito: O caso esquerda-direita exige duas rotações nessa ordem."
}
```

```quiz
{
  "question": "Qual é o custo da busca em uma AVL no pior caso?",
  "options": [
    {
      "text": "O(n)",
      "correct": false
    },
    {
      "text": "O(1)",
      "correct": false
    },
    {
      "text": "O(log n)",
      "correct": true
    }
  ],
  "correctFeedback": "Correto! A altura logarítmica limita o caminho percorrido pela busca.",
  "incorrectFeedback": "Revise o conceito: A altura logarítmica limita o caminho percorrido pela busca."
}
```
