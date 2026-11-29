## Objetivos de aprendizagem

Ao final deste tópico, você deverá ser capaz de:

- Explicar a regra FIFO e reconhecer quando uma fila é a estrutura adequada.
- Descrever as operações do TAD Fila com seus protótipos.
- Acompanhar o estado de uma fila após uma sequência de enfileirar e desenfileirar.
- Distinguir overflow (fila cheia) de underflow (fila vazia).
- Comparar a fila com a pilha e com a lista.

## Introdução

Pense na fila do banco ou do caixa do mercado. Quem chega entra no **fim** da fila, e quem é atendido sai pelo **início**. Furar a fila é injusto justamente porque a regra é: quem chegou primeiro é atendido primeiro.

Na programação, uma **fila** (*queue*) funciona do mesmo jeito. Ela aparece sempre que as tarefas precisam ser tratadas **na ordem em que chegaram**: impressão de documentos, pedidos em um servidor, mensagens trocadas entre programas e a busca em largura em árvores e grafos.

## Conceito principal

Uma fila é uma sequência de elementos em que **as inserções acontecem sempre em uma extremidade (o fim) e as remoções na outra (o início ou frente)**. Diferente da pilha, que mexe em uma ponta só, a fila usa as duas, cada uma para uma função.

![Fila com os valores 10, 20 e 30 enfileirados nessa ordem, com o 10 na frente e o 30 no fim](imagens/fila-conceito.svg){align=center width=78%}

### A regra FIFO

O comportamento é resumido pela sigla **FIFO**, do inglês *First In, First Out*: o **primeiro** elemento a entrar é o **primeiro** a sair.

Se inserirmos 10, 20 e 30 (nessa ordem), eles sairão na ordem 10, 20 e 30. A ordem de saída é igual à ordem de entrada.

> **Regra fundamental:** só se insere no fim e só se remove na frente. O TAD Fila não tem operação para acessar o elemento do meio: quem usa a fila só enxerga a frente. (Isso é uma restrição do TAD, não uma impossibilidade da implementação: o vetor, por baixo, até permitiria ler qualquer posição, mas então já não estaríamos usando uma fila.)

### Um exemplo passo a passo

Veja uma fila de pessoas em um guichê, começando vazia (a frente é o primeiro da lista):

```text
Enfileira "Ana"       [ Ana ]
Enfileira "Bruno"     [ Ana, Bruno ]
Enfileira "Carla"     [ Ana, Bruno, Carla ]
Desenfileira          sai "Ana"
                      [ Bruno, Carla ]
Primeiro (só consulta) devolve "Bruno"; a fila não muda
```

Repare que quem saiu foi a Ana, a primeira a chegar. A consulta ao primeiro elemento não remove ninguém.

## O TAD Fila

O TAD define **o que** a estrutura oferece, sem dizer **como** ela é implementada. As operações padrão são:

```text
Fila_Inicia(Fila)           inicia uma fila vazia.
Fila_Enfileira(Fila, x)     insere o item x no fim da fila (enqueue).
Fila_Desenfileira(Fila)     remove e retorna o item da frente (dequeue).
Fila_Primeiro(Fila)         retorna o item da frente sem removê-lo (front).
Fila_EhVazia(Fila)          retorna true se a fila não tem itens.
Fila_Tamanho(Fila)          retorna quantos itens a fila tem.
```

Duas situações de erro precisam ser tratadas:

- **Underflow:** tentar desenfileirar (ou consultar o primeiro) de uma fila vazia. Não há elemento para devolver.
- **Overflow:** tentar enfileirar em uma fila cheia. Só acontece em implementações com capacidade fixa, como a feita com vetor.

<div style="overflow-x:auto;max-width:100%">

| Operação | O que faz | Altera? |
|:--|:--|:--:|
| Enfileirar | Coloca um elemento no fim | Sim |
| Desenfileirar | Remove e devolve a frente | Sim |
| Primeiro | Devolve a frente | Não |
| É vazia? | Informa se está vazia | Não |

</div>

## Fila, pilha e lista

Assim como a pilha, a fila é uma **lista com restrição**: em vez de operar em qualquer posição, só se permite inserir no fim e remover no início. A diferença para a pilha está em quem sai primeiro.

<div style="overflow-x:auto;max-width:100%">

| Estrutura | Regra | Insere | Remove |
|:--|:--|:--|:--|
| Lista | Posição livre | Qualquer | Qualquer |
| Pilha | LIFO | Topo | Topo |
| Fila | FIFO | Fim | Início |

</div>

Escolha a **fila** quando a ordem de atendimento precisa respeitar a ordem de chegada, e a **pilha** quando o mais recente precisa ser tratado primeiro (por exemplo, desfazer uma ação).

## Teste de conhecimento

```quiz
{
  "question": "Se você inserir os números 1, 2 e 3 em uma fila (nesta exata ordem), qual será o PRIMEIRO número a ser removido?",
  "options": [
    { "text": "O número 1, pois foi o primeiro a entrar e está na frente.", "correct": true },
    { "text": "O número 3, pois foi o último a entrar.", "correct": false },
    { "text": "O número 2, pois ele está no meio.", "correct": false }
  ],
  "correctFeedback": "Perfeito! A regra FIFO garante que o primeiro elemento inserido (o 1) é o primeiro a sair.",
  "incorrectFeedback": "Lembre-se da fila do banco: quem é atendido primeiro? Tente novamente."
}
```

```quiz
{
  "question": "Uma fila vazia recebe, em ordem: Enfileira(5), Enfileira(8), Desenfileira(), Enfileira(2), Enfileira(9), Desenfileira(). Qual elemento está na frente ao final?",
  "options": [
    { "text": "2", "correct": true },
    { "text": "8", "correct": false },
    { "text": "9", "correct": false }
  ],
  "correctFeedback": "Correto! Após Enfileira(5) e Enfileira(8): [5, 8]. O primeiro Desenfileira remove o 5: [8]. Enfileira(2) e Enfileira(9): [8, 2, 9]. O último Desenfileira remove o 8 e sobra [2, 9], com o 2 na frente.",
  "incorrectFeedback": "Acompanhe a fila operação por operação, sempre anotando quem está na frente. Lembre que o Desenfileira remove o mais antigo. Tente novamente."
}
```

```quiz
{
  "question": "Qual é a principal diferença entre fila e pilha?",
  "options": [
    { "text": "A pilha usa vetor e a fila usa lista encadeada.", "correct": false },
    { "text": "Na pilha sai primeiro o último a entrar; na fila sai primeiro o primeiro a entrar.", "correct": true },
    { "text": "A fila permite acessar qualquer elemento; a pilha só o do topo.", "correct": false }
  ],
  "correctFeedback": "Isso mesmo! A pilha é LIFO e a fila é FIFO. Ambas podem ser implementadas com vetor ou com nós encadeados, e, como TADs, nenhuma delas oferece operação para acessar o meio.",
  "incorrectFeedback": "Pense na ordem de saída dos elementos em cada estrutura. Tente novamente."
}
```

```quiz
{
  "question": "O que acontece ao executar Desenfileira em uma fila vazia?",
  "options": [
    { "text": "Underflow: não há elemento para remover e a operação precisa sinalizar o erro.", "correct": true },
    { "text": "Overflow: a fila transborda.", "correct": false },
    { "text": "A fila devolve automaticamente o valor 0.", "correct": false }
  ],
  "correctFeedback": "Correto! Remover de uma estrutura vazia é underflow. Overflow é tentar inserir em uma estrutura que já está cheia.",
  "incorrectFeedback": "Cuidado com os termos: overflow é transbordar (inserir quando está cheia). Qual termo descreve remover quando está vazia?"
}
```
