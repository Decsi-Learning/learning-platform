## Introdução às Árvores B

A Árvore B é uma estrutura de dados hierárquica de busca balanceada, desenvolvida para organizar grandes volumes de informações.

Diferentemente de uma árvore binária de busca, cada nó pode armazenar várias chaves ordenadas e possuir mais de dois filhos. Isso permite reduzir a altura da árvore e a quantidade de acessos ao armazenamento.

**Principal objetivo:** permitir buscas, inserções e remoções eficientes, especialmente em sistemas que armazenam dados em disco.

## Estrutura e propriedades

Considerando uma Árvore B de ordem $m$, em que $m$ representa o número máximo de filhos de um nó:

- Cada nó possui, no máximo, $m-1$ chaves.
- Cada nó não raiz possui, no mínimo, $\lceil m/2\rceil-1$ chaves.
- Um nó interno com $k$ chaves possui $k+1$ filhos.
- As chaves de cada nó permanecem em ordem crescente.
- Todas as folhas ficam no mesmo nível.
- A raiz pode possuir menos chaves que os demais nós. Se não for uma folha, possui pelo menos dois filhos.
- Os registros ou referências aos registros podem estar tanto nos nós internos quanto nas folhas.

**Exemplo:** Árvore B de ordem 4:

```text
                 [20 | 40]
                /    |    \
         [5 | 10] [25 | 30] [50 | 60]
```

Cada nó pode possuir até três chaves e quatro filhos. Os valores menores que 20 ficam na primeira subárvore, os valores entre 20 e 40 ficam na segunda e os maiores que 40 ficam na terceira.

## Busca de elementos

A busca começa pela raiz e utiliza as chaves de cada nó para determinar qual caminho deve ser seguido.

1. Compare a chave procurada com as chaves do nó atual.
2. Se encontrar a chave, encerre a busca.
3. Caso contrário, escolha o filho correspondente ao intervalo em que a chave deveria estar.
4. Repita o processo até encontrar a chave ou chegar a uma folha sem encontrá-la.

**Exemplo:** na árvore anterior, para buscar 30, seguimos o filho entre 20 e 40 e encontramos a chave no nó `[25 | 30]`.

Diferentemente da Árvore B+, a busca pode terminar em um nó interno.

## Inserção e divisão de nós (Split)

A inserção de uma nova chave começa pela localização da folha correspondente. Quando um nó ultrapassa sua capacidade, é necessário dividi-lo.

**Passo a passo:**

1. **Encontrar a folha:** percorra a árvore seguindo os intervalos definidos pelas chaves.
2. **Inserir a chave:** coloque o novo valor na posição correta, mantendo a ordem crescente.
3. **Verificar a capacidade:** se o nó ultrapassar o limite de chaves, realize uma divisão.
4. **Dividir o nó:** escolha uma chave mediana, promova-a ao pai e distribua as demais chaves entre dois nós.
5. **Verificar o pai:** se o pai ultrapassar sua capacidade, repita o processo nos níveis superiores.
6. **Criar uma nova raiz:** se a raiz precisar ser dividida, crie uma nova raiz com a chave promovida.

**Exemplo:** inserção de 40 em uma Árvore B de ordem 4, utilizando divisão após o transbordamento:

```text
Antes:          [10 | 20 | 30]

Transbordamento: [10 | 20 | 30 | 40]

Depois:                [20]
                      /    \
                   [10]  [30 | 40]
```

A chave 20 é promovida à nova raiz e deixa de fazer parte da folha original. Os dois novos nós respeitam a ocupação mínima.

## Remoção e reorganização de nós

A remoção deve preservar a ordenação, a ocupação mínima e o balanceamento da árvore.

1. **Localizar a chave:** realize uma busca pelo elemento.
2. **Remover de uma folha:** retire diretamente a chave encontrada.
3. **Remover de um nó interno:** substitua a chave pelo seu predecessor ou sucessor em ordem e remova a chave correspondente da folha.
4. **Verificar a ocupação:** caso um nó não raiz fique abaixo do mínimo permitido, ocorre um underflow.
5. **Redistribuição:** se um irmão adjacente possuir chaves acima do mínimo, transfira uma chave por meio do pai, atualizando a chave separadora e os filhos, quando existirem.
6. **Fusão (Merge):** se não for possível redistribuir, combine o nó com um irmão e a chave separadora do pai, respeitando a capacidade máxima.
7. **Reorganizar os níveis superiores:** se o pai ficar abaixo do mínimo, repita o processo. Se a raiz ficar sem chaves e possuir apenas um filho, esse filho torna-se a nova raiz.

**Exemplo de fusão:** em uma Árvore B de ordem 4, ao remover 10:

```text
Antes:             [20]
                  /    \
               [10]    [30]

Depois:          [20 | 30]
```

A folha esquerda fica vazia e é fundida com a folha direita e a chave separadora. A antiga raiz é eliminada, reduzindo a altura da árvore.

## Altura, tempo e complexidade

Todas as folhas permanecem no mesmo nível. Como cada nó pode possuir vários filhos, a altura tende a ser pequena mesmo para grandes conjuntos de dados.

| Operação | Complexidade (ordem fixa) |
| --- | --- |
| Busca | $O(\log n)$ |
| Inserção | $O(\log n)$ |
| Remoção | $O(\log n)$ |
| Espaço | $O(n)$ |

Considerando $n$ chaves e ordem fixa, as operações percorrem uma quantidade logarítmica de níveis. Uma ordem maior permite armazenar mais chaves por nó e pode reduzir a quantidade de acessos a disco.



```simulador
arvore-b
```

## Aplicações e conclusão

**Aplicações:**

- Organização de índices em bancos de dados.
- Sistemas de arquivos e armazenamento secundário.
- Gerenciamento de grandes conjuntos de dados ordenados.

A Árvore B combina múltiplas chaves por nó com balanceamento automático. Suas operações de divisão, redistribuição e fusão preservam as propriedades da estrutura. Ela também serve de base para as variantes B+ e B*.

## Exercícios interativos

```quiz
{
  "question": "Em uma Árvore B de ordem 4, qual é o número máximo de chaves por nó?",
  "options": [
    {
      "text": "2 chaves.",
      "correct": false
    },
    {
      "text": "3 chaves.",
      "correct": true
    },
    {
      "text": "4 chaves.",
      "correct": false
    }
  ],
  "correctFeedback": "Correto! Uma árvore de ordem m possui até m - 1 chaves por nó.",
  "incorrectFeedback": "Revise o conceito: Uma árvore de ordem m possui até m - 1 chaves por nó."
}
```

```quiz
{
  "question": "O que acontece com a chave mediana durante a divisão de um nó?",
  "options": [
    {
      "text": "É promovida ao nó pai.",
      "correct": true
    },
    {
      "text": "É descartada.",
      "correct": false
    },
    {
      "text": "Permanece duplicada nos dois novos nós.",
      "correct": false
    }
  ],
  "correctFeedback": "Correto! Na Árvore B, a chave mediana é promovida ao pai.",
  "incorrectFeedback": "Revise o conceito: Na Árvore B, a chave mediana é promovida ao pai."
}
```

```quiz
{
  "question": "O que pode acontecer quando um nó fica abaixo da ocupação mínima?",
  "options": [
    {
      "text": "Todas as folhas mudam de nível independentemente.",
      "correct": false
    },
    {
      "text": "A árvore deixa de ser balanceada permanentemente.",
      "correct": false
    },
    {
      "text": "Ocorre redistribuição ou fusão de nós.",
      "correct": true
    }
  ],
  "correctFeedback": "Correto! A redistribuição ou fusão restaura a ocupação mínima dos nós.",
  "incorrectFeedback": "Revise o conceito: A redistribuição ou fusão restaura a ocupação mínima dos nós."
}
```

