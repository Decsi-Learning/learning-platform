## Objetivos de aprendizagem

Ao final desta página, você vai conseguir:

- Comparar os cinco algoritmos pelo pré-processamento e pelo pior caso.
- Entender as tabelas que cada algoritmo prepara a partir do padrão.
- Escolher o algoritmo certo para cada situação.

## Parte teórica

### Comparando os algoritmos

Na tabela, `σ` (sigma) é o tamanho do alfabeto, isto é, quantas letras diferentes podem aparecer.

| Algoritmo | Pré-processamento | Pior caso | Destaque |
|---|---|---|---|
| Força bruta | Nenhum | O(n · m) | Simples. Boa para padrões e textos pequenos |
| Shift-And | O(m + σ) | O(n) se m cabe em uma palavra | Muito flexível. Lê o texto uma vez |
| Boyer-Moore | O(m + σ) | O(n · m) na versão apresentada | Muitas vezes sublinear: pula pedaços do texto |
| Boyer-Moore-Horspool | O(m + σ) | O(n · m) | Simples e muito rápido na prática |
| KMP | O(m) | O(n + m) | Nunca volta no texto. Tempo garantido |

### Qual escolher?

- **Texto e padrão pequenos:** a força bruta basta. É a mais simples de escrever.
- **Texto grande e uso geral:** o Horspool ou o Boyer-Moore costumam ser os mais rápidos na prática.
- **Dados que chegam em fluxo:** o KMP, porque nunca volta no texto e tem tempo garantido.
- **Classes de letras ou casamento aproximado:** o Shift-And, porque aceita essas variações com facilidade.

## Estrutura

As tabelas de pré-processamento para o padrão `P = abracadabra` (`m = 11`).

```estrutura
PADRÃO P:  a  b  r  a  c  a  d  a  b  r  a        m = 11
índice i:  0  1  2  3  4  5  6  7  8  9  10

--- KMP: função de falha π ---------------------------------
π[i]:      0  0  0  1  0  1  0  1  2  3  4
           π[10] = 4: 'abra' é, ao mesmo tempo, prefixo e
           sufixo de 'abracadabra'.

--- BMH: tabela de deslocamento d[c] ------------------------
d[c] = m - 1 - (última posição de c em P[0..9])

   c      a   b   r   c   d   qualquer outro
   d[c]   3   2   1   6   4   11

--- Shift-And: máscaras (bit da esquerda = P[0]) -----------
   P = aba      M[a] = 101      M[b] = 010      M[outros] = 000

--- Janela do texto e deslocamento -------------------------
 texto:   ...  x  y  z  a  b  r  a  c  a  d  a  b  r  a  ...
 padrão:         |<------------- janela de m = 11 ------->|
                  s                                  s+m-1
 BMH e Boyer-Moore comparam da direita para a esquerda,
 começando em T[s + m - 1].
```

## Teste rápido

```quiz
{
  "question": "Qual destes algoritmos garante tempo O(n + m) no pior caso?",
  "options": [
    {
      "text": "Força bruta",
      "correct": false
    },
    {
      "text": "Boyer-Moore-Horspool",
      "correct": false
    },
    {
      "text": "KMP",
      "correct": true
    }
  ],
  "correctFeedback": "✅ Correto! O KMP lê o texto uma única vez e faz o pré-processamento em O(m).",
  "incorrectFeedback": "❌ Ainda não. A força bruta e o Horspool têm pior caso O(n · m). O KMP é o que garante O(n + m)."
}
```

## Exercícios de fixação desta página

1. Qual algoritmo garante O(n + m) no pior caso?
2. Qual algoritmo você escolheria para dados que chegam em fluxo e não podem ser relidos?
3. Qual algoritmo aceita classes de letras com facilidade?
4. Por que o pré-processamento do Boyer-Moore também depende do tamanho do alfabeto?
