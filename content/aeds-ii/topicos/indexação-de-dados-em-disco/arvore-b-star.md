## Introdução às Árvores B\*

- A Árvore B\* é uma variação da Árvore B que busca melhorar o aproveitamento do espaço disponível nos nós.
- Sua principal característica é manter os nós mais preenchidos, exigindo uma ocupação mínima de aproximadamente 2/3 da capacidade.
- Para isso, antes de dividir um nó, a árvore tenta redistribuir suas chaves com os nós irmãos.
- É utilizada principalmente em bancos de dados e sistemas de armazenamento.

## Estrutura e propriedades

- **Nós com múltiplas chaves:** cada nó armazena várias chaves em ordem crescente e pode possuir vários filhos.
- **Capacidade:** os nós não raiz armazenam até m-1 chaves. Nesta implementação, a raiz tem um limite especial: pode armazenar até o dobro da ocupação mínima dos nós não raiz (por exemplo, 8 chaves na ordem 7), dividindo-se quando esse limite é ultrapassado.
- **Ocupação mínima:** os nós não raiz devem permanecer preenchidos em pelo menos aproximadamente 2/3 da capacidade.
- **Redistribuição:** antes de dividir um nó cheio, a árvore tenta transferir chaves para um nó irmão que tenha espaço.
- **Divisão 2 para 3:** quando dois nós irmãos estão cheios e não podem receber mais chaves, suas chaves, junto com uma chave do pai, são distribuídas entre três nós.
- **Balanceamento:** todas as folhas permanecem no mesmo nível, garantindo uma altura equilibrada.
- **Busca:** A busca na Árvore B\* funciona da mesma forma que na Árvore B.

**Principal diferença em relação à Árvore B:** a Árvore B\* exige maior ocupação dos nós, utilizando redistribuição e divisões mais eficientes para aproveitar melhor o espaço.


## Inserção e divisão de nós

A inserção na Árvore B\* possui uma diferença importante em relação à Árvore B: antes de dividir um nó, tenta-se redistribuir suas chaves com um irmão.

**Passo a passo:**

1. **Encontrar o nó:** percorremos a árvore até localizar a folha onde a nova chave deve ser inserida.
2. **Inserir a chave:** adicionamos o elemento na posição correta, mantendo a ordem crescente.
3. **Verificar o espaço:** se o nó ainda tiver espaço, a inserção termina.
4. **Tentar redistribuir:** se o nó estiver cheio, verificamos se algum irmão possui espaço disponível. Se possuir, distribuímos as chaves entre eles e atualizamos a chave separadora no pai.
5. **Divisão 2 para 3:** se o nó e seu irmão estiverem cheios, os elementos dos dois nós, junto com a chave separadora do pai, são redistribuídos entre três nós. O pai recebe uma nova chave separadora.
6. **Propagação:** se o nó pai também ficar cheio, o mesmo processo de redistribuição ou divisão pode acontecer nos níveis superiores.

## Remoção e reorganização de nós

A remoção na Árvore B\* começa pela localização e retirada da chave. Caso a quantidade de chaves fique abaixo do mínimo permitido, é necessário reorganizar os nós.

**Passo a passo:**

1. **Encontrar a chave:** percorremos a árvore até localizar o nó que contém o elemento.
2. **Remover a chave:** retiramos o elemento, mantendo as demais chaves ordenadas.
3. **Verificar a ocupação:** se o nó continuar com pelo menos 2/3 de sua capacidade, nenhuma reorganização será necessária.
4. **Redistribuição:** se ocorrer underflow, tentamos pegar chaves emprestadas de um irmão que possua elementos suficientes. As chaves separadoras do pai são atualizadas.
5. **Fusão:** se não for possível redistribuir, os nós podem ser combinados, reorganizando também as chaves do nó pai.
6. **Reorganização dos níveis superiores:** se o pai ficar abaixo da ocupação mínima, o processo pode continuar nos níveis acima.

## Altura, tempo e complexidade

- **Altura:** a Árvore B\* mantém-se balanceada, com todas as folhas no mesmo nível. Sua maior ocupação dos nós contribui para reduzir a altura.
- **Busca:** $O(\log n)$.
- **Inserção:** $O(\log n)$, considerando a busca e as possíveis redistribuições e divisões.
- **Remoção:** $O(\log n)$, considerando a busca e as possíveis reorganizações.

**Vantagem:** por manter os nós mais preenchidos, a Árvore B\* tende a apresentar uma altura menor e aproveitar melhor o espaço de armazenamento do que a Árvore B tradicional.



```simulador
arvore-b-estrela
```


## Aplicações e conclusão


**Aplicações:**

- Bancos de dados, na organização de índices.
- Sistemas de arquivos, para armazenamento e localização de informações.
- Sistemas que trabalham com grandes volumes de dados em disco.
- Estruturas que precisam reduzir acessos ao armazenamento.

**Conclusão:** A Árvore B\* aprimora a Árvore B ao aumentar a ocupação mínima dos nós para aproximadamente 2/3 de sua capacidade. Por meio da redistribuição e da divisão 2 para 3, aproveita melhor o espaço e reduz a necessidade de divisões. Assim, mantém operações de busca, inserção e remoção eficientes, com complexidade $O(\log n)$.

## Exercícios

```quiz
{
  "question": "Qual é a ocupação mínima aproximada dos nós não raiz?",
  "options": [
    {
      "text": "1/3 da capacidade.",
      "correct": false
    },
    {
      "text": "2/3 da capacidade.",
      "correct": true
    },
    {
      "text": "100% da capacidade.",
      "correct": false
    }
  ],
  "correctFeedback": "Correto! A B* busca manter aproximadamente 2/3 da capacidade ocupada.",
  "incorrectFeedback": "Revise o conceito: A B* busca manter aproximadamente 2/3 da capacidade ocupada."
}
```

```quiz
{
  "question": "O que se tenta antes de dividir um nó cheio?",
  "options": [
    {
      "text": "Redistribuir chaves com um irmão.",
      "correct": true
    },
    {
      "text": "Remover a raiz.",
      "correct": false
    },
    {
      "text": "Eliminar uma chave.",
      "correct": false
    }
  ],
  "correctFeedback": "Correto! A redistribuição aproveita o espaço disponível nos irmãos.",
  "incorrectFeedback": "Revise o conceito: A redistribuição aproveita o espaço disponível nos irmãos."
}
```

```quiz
{
  "question": "Quando dois nós irmãos estão cheios, como funciona a divisão descrita?",
  "options": [
    {
      "text": "Dois nós se tornam um.",
      "correct": false
    },
    {
      "text": "Um nó se torna dois.",
      "correct": false
    },
    {
      "text": "Dois nós se tornam três.",
      "correct": true
    }
  ],
  "correctFeedback": "Correto! As chaves dos dois nós e uma chave do pai são redistribuídas entre três nós.",
  "incorrectFeedback": "Revise o conceito: As chaves dos dois nós e uma chave do pai são redistribuídas entre três nós."
}
```
