## Introdução às Árvores B+

- A Árvore B+ é uma variação da Árvore B, desenvolvida para organizar grandes volumes de dados e permitir consultas eficientes.
- Diferentemente da Árvore B, os dados ficam armazenados somente nas folhas. Os nós internos armazenam chaves que funcionam como referências para direcionar as buscas.
- Todas as folhas ficam no mesmo nível, mantendo a árvore balanceada.
- As folhas são interligadas entre si, permitindo percorrer os dados em sequência com facilidade.
- É muito utilizada em bancos de dados e sistemas de arquivos, principalmente em operações de busca e consulta por intervalos.

**Principal objetivo:** otimizar o acesso a grandes conjuntos de dados, facilitando tanto as buscas individuais quanto a leitura sequencial de informações.


## Estrutura e propriedades

- **Nós internos:** armazenam chaves que direcionam a busca para a região correta da árvore.
- **Folhas:** armazenam todas as chaves e os registros associados aos dados.
- **Chaves duplicadas:** uma chave presente em uma folha também pode aparecer em um nó interno, funcionando como referência.
- **Folhas interligadas:** possuem ligações entre si, permitindo percorrer os registros em sequência.
- **Balanceamento:** todas as folhas permanecem no mesmo nível. Na B+, os nós internos servem apenas como índices, enquanto os dados ficam concentrados nas folhas.

## Busca de elementos

- A busca sempre começa pela raiz.
- Em cada nó interno, comparamos o valor procurado com as chaves para escolher o filho correspondente.
- Repetimos o processo até chegar a uma folha.
- Nas folhas, verificamos se a chave existe. Se não estiver presente, o elemento não existe na árvore.
- Mesmo que a chave apareça em um nó interno, a busca continua até a folha, onde o dado está armazenado.

**Vantagem:** como as folhas são interligadas, também é possível realizar buscas por intervalos, percorrendo os elementos em sequência.


**Complexidade:** $O(\log n)$ para uma busca individual.


## Inserção e divisão de nós (Split)

A inserção em uma Árvore B+ é realizada sempre nas folhas, pois é nelas que os dados ficam armazenados.

**Passo a passo:**

1. **Encontrar a folha:** percorremos a árvore a partir da raiz, seguindo as chaves dos nós internos até encontrar a folha correta.
2. **Inserir a chave:** adicionamos a nova chave na folha, mantendo a ordem crescente.
3. **Verificar o limite:** se a folha ultrapassar o número máximo de chaves permitido, será necessário realizar uma divisão (Split).
4. **Dividir a folha:** as chaves são distribuídas entre duas folhas, mantendo a ordem. A primeira chave da nova folha é copiada para o nó pai, servindo como referência para as buscas.
5. **Verificar o nó pai:** se o nó interno também ultrapassar seu limite de chaves, ele deverá ser dividido. Nesse caso, uma chave separadora é promovida ao nível superior.
6. **Criar uma nova raiz:** se a divisão chegar até a raiz e ela também precisar ser dividida, uma nova raiz será criada, aumentando a altura da árvore.

## Remoção e reorganização de nós

A remoção de elementos em uma Árvore B+ acontece sempre nas folhas, pois é nelas que os dados estão armazenados.

**Passo a passo:**

1. **Encontrar a chave:** percorremos a árvore até localizar a folha que contém o elemento.
2. **Remover a chave:** retiramos o elemento da folha, mantendo as demais chaves ordenadas.
3. **Verificar a quantidade de chaves:** se a folha continuar com o número mínimo permitido, nenhuma reorganização será necessária.
4. **Redistribuição:** se ocorrer uma quantidade insuficiente de chaves (underflow), podemos pegar uma chave emprestada de uma folha irmã que tenha chaves sobrando. A chave separadora no nó pai também deve ser atualizada.
5. **Fusão (Merge):** se os irmãos não tiverem chaves sobrando, as folhas podem ser unidas em uma única folha. A referência correspondente é removida do nó pai.
6. **Reorganização dos nós internos:** se a remoção de uma referência deixar um nó interno com chaves insuficientes, a redistribuição ou fusão também poderá ser aplicada nele.
7. **Atualização da raiz:** se a raiz ficar sem chaves e possuir apenas um filho, esse filho passa a ser a nova raiz, reduzindo a altura da árvore.

## Altura, tempo e complexidade

- **Altura:** a Árvore B+ mantém todas as folhas no mesmo nível, garantindo que a árvore permaneça balanceada.
- **Busca:** $O(\log n)$.
- **Inserção:** $O(\log n)$, devido à busca pela folha e às possíveis divisões.
- **Remoção:** $O(\log n)$, devido à busca e às possíveis reorganizações.
- **Busca por intervalos:** muito eficiente, pois, após encontrar o primeiro elemento, podemos percorrer as folhas interligadas sem precisar voltar aos nós internos.



```simulador
arvore-b-plus
```

## Aplicações e conclusão


**Aplicações:**

- Bancos de dados, na organização de índices.
- Sistemas de arquivos, para localizar arquivos e diretórios.
- Sistemas que trabalham com grandes volumes de dados armazenados em disco.
- Consultas por intervalos, como buscar todos os registros dentro de determinada faixa de valores.

**Conclusão:** A Árvore B+ aprimora a organização de grandes volumes de dados ao concentrar os registros nas folhas e utilizar os nós internos como índices. Suas folhas interligadas tornam as consultas sequenciais e por intervalos mais eficientes. Assim como a Árvore B, mantém operações de busca, inserção e remoção com complexidade $O(\log n)$.

## Exercícios

```quiz
{
  "question": "Onde ficam armazenados os registros da Árvore B+?",
  "options": [
    {
      "text": "Nos nós internos.",
      "correct": false
    },
    {
      "text": "Nas folhas.",
      "correct": true
    },
    {
      "text": "Apenas na raiz.",
      "correct": false
    }
  ],
  "correctFeedback": "Correto! Os registros ficam nas folhas; os nós internos direcionam a busca.",
  "incorrectFeedback": "Revise o conceito: Os registros ficam nas folhas; os nós internos direcionam a busca."
}
```

```quiz
{
  "question": "O que acontece com a primeira chave da nova folha após uma divisão?",
  "options": [
    {
      "text": "É descartada.",
      "correct": false
    },
    {
      "text": "É retirada da folha.",
      "correct": false
    },
    {
      "text": "É copiada para o nó pai.",
      "correct": true
    }
  ],
  "correctFeedback": "Correto! A chave é copiada para o pai como referência.",
  "incorrectFeedback": "Revise o conceito: A chave é copiada para o pai como referência."
}
```

```quiz
{
  "question": "O que facilita as consultas por intervalos?",
  "options": [
    {
      "text": "As ligações entre as folhas.",
      "correct": true
    },
    {
      "text": "A ausência de balanceamento.",
      "correct": false
    },
    {
      "text": "A remoção dos índices.",
      "correct": false
    }
  ],
  "correctFeedback": "Correto! As folhas interligadas permitem percorrer os registros em sequência.",
  "incorrectFeedback": "Revise o conceito: As folhas interligadas permitem percorrer os registros em sequência."
}
```
