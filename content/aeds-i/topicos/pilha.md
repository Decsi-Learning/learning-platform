## Objetivos de aprendizagem

Ao final deste tópico, você deverá ser capaz de:

- Explicar a regra LIFO e reconhecer quando uma pilha é a estrutura adequada.
- Descrever as operações do TAD Pilha com seus protótipos.
- Acompanhar o estado de uma pilha após uma sequência de empilhar e desempilhar.
- Distinguir overflow (pilha cheia) de underflow (pilha vazia).
- Relacionar a pilha com a lista, de que ela é um caso particular.

## Introdução

Pense em uma pilha de pratos na pia. Você coloca o prato limpo por cima e, quando precisa de um, pega o que está por cima. Tentar tirar um prato do meio faz a pilha inteira desmoronar. O mesmo vale para uma pilha de livros sobre a mesa.

Na programação, uma **pilha** (*stack*) funciona do mesmo jeito: só se mexe em uma ponta, o **topo**. Por ser tão simples, ela aparece em todo lugar: no botão Desfazer, no botão Voltar do navegador e até na forma como o computador controla as chamadas de função.

## Conceito principal

Uma pilha é uma sequência de elementos em que **inserções e remoções acontecem sempre na mesma extremidade**, o topo. A outra extremidade, a **base**, só é alterada quando a pilha fica vazia.

![Pilha com os valores 10, 20 e 30 empilhados nessa ordem, com o 30 no topo e o 10 na base](imagens/pilha-conceito.svg){align=center width=78%}

### A regra LIFO

O comportamento é resumido pela sigla **LIFO**, do inglês *Last In, First Out*: o **último** elemento a entrar é o **primeiro** a sair.

Se inserirmos 10, 20 e 30 (nessa ordem), eles só poderão sair na ordem 30, 20 e 10. Não existe forma de chegar ao 10 sem antes remover o 20 e o 30.

> **Regra fundamental:** a pilha só permite acessar o elemento do topo. Se você precisa ler ou alterar um elemento do meio, ela não é a estrutura certa.

### Um exemplo passo a passo

Veja uma pilha de livros começando vazia (o topo é o último da lista):

```text
Empilha "Harry Potter"        [ Harry Potter ]
Empilha "Senhor dos Anéis"    [ Harry Potter, Senhor dos Anéis ]
Empilha "Dom Casmurro"        [ Harry Potter, Senhor dos Anéis, Dom Casmurro ]
Desempilha                    sai "Dom Casmurro"
                              [ Harry Potter, Senhor dos Anéis ]
Topo (só consulta)            devolve "Senhor dos Anéis"; a pilha não muda
```

Repare que o último livro empilhado foi o primeiro a sair, e que consultar o topo não remove nada.

## O TAD Pilha

O TAD define **o que** a estrutura oferece, sem dizer **como** ela é implementada. As operações padrão são:

```text
Pilha_Inicia(Pilha)          inicia uma pilha vazia.
Pilha_Empilha(Pilha, x)      insere o item x no topo (push).
Pilha_Desempilha(Pilha)      remove e retorna o item do topo (pop).
Pilha_Topo(Pilha)            retorna o item do topo sem removê-lo (peek).
Pilha_EhVazia(Pilha)         retorna true se a pilha não tem itens.
Pilha_Tamanho(Pilha)         retorna quantos itens a pilha tem.
```

Duas situações de erro precisam ser tratadas:

- **Underflow:** tentar desempilhar (ou consultar o topo) de uma pilha vazia. Não há elemento para devolver.
- **Overflow:** tentar empilhar em uma pilha cheia. Só acontece em implementações com capacidade fixa, como a feita com vetor.

<div style="overflow-x:auto;max-width:100%">

| Operação | O que faz | Altera a pilha? |
|:--|:--|:--:|
| Empilhar (push) | Coloca um elemento no topo | Sim |
| Desempilhar (pop) | Remove e devolve o elemento do topo | Sim |
| Topo (peek) | Devolve o elemento do topo | Não |
| É vazia? | Informa se não há elementos | Não |

</div>

## Relação com a lista

Uma pilha é uma **lista com restrição**: em vez de inserir e remover em qualquer posição, só se permite mexer em uma ponta. Essa restrição é justamente o que a torna simples e rápida: empilhar e desempilhar custam O(1) em qualquer das duas implementações que veremos a seguir (por vetor e por nós encadeados).

## Vídeo: como funcionam as pilhas

Assista à explicação em vídeo:

[Como funcionam as pilhas — AEDS I](https://pub-9d9cbda2b3df472fb4e59e0e826b272f.r2.dev/AEDs%20I/YTDown.com_YouTube_Media_BpG0SZZ5IEo_AEDS-20-Pilha-1-Como-funcionam-as-PILHAS_004_144p.mp4)

## Teste de conhecimento

```quiz
{
  "question": "Se você inserir os números 1, 2 e 3 em uma pilha (nesta exata ordem), qual será o PRIMEIRO número a ser removido?",
  "options": [
    { "text": "O número 1, pois foi o primeiro a entrar.", "correct": false },
    { "text": "O número 2, pois ele está no meio.", "correct": false },
    { "text": "O número 3, pois foi o último a entrar e está no topo.", "correct": true }
  ],
  "correctFeedback": "Perfeito! A regra LIFO garante que o último elemento adicionado (o 3) fica no topo e é o primeiro a sair.",
  "incorrectFeedback": "Lembre-se da pilha de pratos: qual é o primeiro prato que você pega para lavar? Tente novamente."
}
```

```quiz
{
  "question": "Qual é a diferença entre as operações Pop (desempilhar) e Peek/Topo?",
  "options": [
    { "text": "Pop adiciona um elemento, Peek remove.", "correct": false },
    { "text": "Pop remove e retorna o elemento do topo; Peek apenas retorna o elemento do topo, sem removê-lo.", "correct": true },
    { "text": "Não há diferença, ambos removem o elemento do topo.", "correct": false }
  ],
  "correctFeedback": "Exatamente! O Peek serve só para consulta, enquanto o Pop tira o item da estrutura.",
  "incorrectFeedback": "Pense no Peek como dar uma espiadinha. Será que ele altera a pilha? Tente novamente."
}
```

```quiz
{
  "question": "Uma pilha vazia recebe, em ordem: Push(5), Push(8), Pop(), Push(2), Push(9), Pop(). Qual é o elemento no topo ao final?",
  "options": [
    { "text": "2", "correct": true },
    { "text": "5", "correct": false },
    { "text": "8", "correct": false }
  ],
  "correctFeedback": "Correto! Após Push(5), Push(8): [5, 8]. O Pop remove o 8: [5]. Push(2), Push(9): [5, 2, 9]. O último Pop remove o 9 e sobra [5, 2], com o 2 no topo.",
  "incorrectFeedback": "Acompanhe a pilha operação por operação, sempre anotando quem está no topo. Tente novamente."
}
```

```quiz
{
  "question": "Por que dizemos que a pilha é uma lista com restrição?",
  "options": [
    { "text": "Porque ela só pode ser implementada com vetor.", "correct": false },
    { "text": "Porque inserções e remoções só podem acontecer em uma das extremidades, o topo.", "correct": true },
    { "text": "Porque ela guarda no máximo três elementos.", "correct": false }
  ],
  "correctFeedback": "Isso mesmo! A lista permite operar em qualquer posição; a pilha restringe tudo ao topo.",
  "incorrectFeedback": "Compare: onde a lista permite inserir e remover, e onde a pilha permite? Tente novamente."
}
```
