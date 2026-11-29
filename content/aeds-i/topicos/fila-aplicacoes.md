## Objetivos de aprendizagem

Ao final deste tópico, você deverá ser capaz de:

- Reconhecer problemas em que a regra FIFO resolve o que se pede.
- Explicar como uma fila define a ordem de visita na busca em largura.
- Descrever o uso de filas em impressão, buffers e escalonamento de processos.

## Introdução

Sempre que tarefas precisam ser tratadas **na ordem de chegada**, ou quando um algoritmo precisa explorar tudo o que está "mais perto" antes do que está "mais longe", a fila é a estrutura natural. Veremos um exemplo completo com código e, depois, usos do dia a dia.

## Busca em largura em uma árvore

Visitar os nós de uma árvore **nível por nível** (primeiro a raiz, depois os filhos dela, depois os netos) é a **busca em largura**. A fila faz esse trabalho:

- Enfileire a raiz.
- Enquanto a fila não estiver vazia: desenfileire um nó, visite-o e **enfileire seus filhos**.

Como os filhos entram no **fim** da fila, eles só serão visitados depois de todos os nós que já estavam esperando. Isso garante a ordem por níveis.

A animação abaixo vem de uma execução real do programa, em uma árvore em que o nó 1 tem filhos 2 e 3, o nó 2 tem filhos 4 e 5, e o nó 3 tem o filho 6. Acompanhe a fila a cada passo e a ordem de visita.

> **Atenção, este é um exemplo simplificado.** A árvore é fixa e pequena (6 nós) e o vetor `fila[8]` é **linear**: `fim` só cresce e as posições já desenfileiradas não são reaproveitadas. Por isso, nesse código, a capacidade precisa cobrir o **total de nós enfileirados** durante a busca (aqui, 6 nós cabem em 8 posições), e não apenas o máximo que espera ao mesmo tempo. Para uma árvore qualquer, use uma **fila circular** (que reaproveita posições, e então basta cobrir o máximo simultâneo) ou uma **fila encadeada/dinâmica**. Em **grafos com ciclos** a mesma ideia exige também um vetor de **visitados**, marcando cada nó ao enfileirar, senão o mesmo nó entraria na fila várias vezes e o laço poderia nunca terminar.

```codigo
{"title":"Busca em largura: a fila decide a ordem de visita","code":"#include <stdio.h>\n\n/* Árvore: 1 tem filhos 2 e 3; 2 tem filhos 4 e 5; 3 tem o filho 6. (0 = não tem filho) */\nint esq[7] = {0, 2, 4, 6, 0, 0, 0};\nint dir[7] = {0, 3, 5, 0, 0, 0, 0};\n\nvoid largura(int raiz) {\n    int fila[8];\n    int ini = 0, fim = 0;            /* a fila ocupa fila[ini] até fila[fim - 1] */\n    fila[fim++] = raiz;\n    while (ini < fim) {\n        int v = fila[ini++];         /* desenfileira o primeiro */\n        printf(\"%d\\n\", v);\n        if (esq[v]) {\n            fila[fim++] = esq[v];    /* enfileira o filho da esquerda */\n        }\n        if (dir[v]) {\n            fila[fim++] = dir[v];    /* enfileira o filho da direita */\n        }\n    }\n}\n\nint main(void) {\n    largura(1);\n    return 0;\n}","steps":[{"line":11,"caption":"Começamos pela raiz: o nó 1 entra na fila. A fila ocupa as posições de ini = 0 até fim - 1 = 0.","vars":{"ini":0,"fim":1},"rows":[[{"s":0,"n":8,"i":[["1","p",1],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0]],"l":"fila[0] a fila[7]  (ini = 0, fim = 1)"}],[{"i":[["·","g",0]],"l":"ordem de visita (saída)"}]],"stack":"largura ← main"},{"line":13,"caption":"Desenfileira o primeiro da fila: o nó 1. Ele era o que estava esperando há mais tempo. Agora ini = 1.","vars":{"ini":1,"fim":1},"rows":[[{"s":0,"n":8,"i":[["1","p",1],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0]],"l":"fila[0] a fila[7]  (ini = 1, fim = 1)"}],[{"i":[["·","g",0]],"l":"ordem de visita (saída)"}]],"stack":"largura ← main"},{"line":14,"caption":"Visitamos o nó 1: imprimimos o valor.","vars":{"ini":1,"fim":1},"rows":[[{"s":0,"n":8,"i":[["1","c",1],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0]],"l":"fila[0] a fila[7]  (ini = 1, fim = 1)"}],[{"i":[["1","",1]],"l":"ordem de visita (saída)"}]],"stack":"largura ← main"},{"line":15,"caption":"O nó 1 tem filho à esquerda: o nó 2 entra no fim da fila (fim = 2).","vars":{"ini":1,"fim":2},"rows":[[{"s":0,"n":8,"i":[["1","g",0],["2","p",2],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0]],"l":"fila[0] a fila[7]  (ini = 1, fim = 2)"}],[{"i":[["1","",1]],"l":"ordem de visita (saída)"}]],"stack":"largura ← main"},{"line":18,"caption":"O nó 1 tem filho à direita: o nó 3 entra no fim da fila (fim = 3).","vars":{"ini":1,"fim":3},"rows":[[{"s":0,"n":8,"i":[["1","g",0],["2","",2],["3","p",3],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0]],"l":"fila[0] a fila[7]  (ini = 1, fim = 3)"}],[{"i":[["1","",1]],"l":"ordem de visita (saída)"}]],"stack":"largura ← main"},{"line":20,"caption":"Terminamos o nó 1. A fila ainda tem 2 nós esperando, então o laço continua.","vars":{"ini":1,"fim":3},"rows":[[{"s":0,"n":8,"i":[["1","g",0],["2","",2],["3","",3],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0]],"l":"fila[0] a fila[7]  (ini = 1, fim = 3)"}],[{"i":[["1","",1]],"l":"ordem de visita (saída)"}]],"stack":"largura ← main"},{"line":13,"caption":"Desenfileira o primeiro da fila: o nó 2. Ele era o que estava esperando há mais tempo. Agora ini = 2.","vars":{"ini":2,"fim":3},"rows":[[{"s":0,"n":8,"i":[["1","g",0],["2","p",2],["3","",3],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0]],"l":"fila[0] a fila[7]  (ini = 2, fim = 3)"}],[{"i":[["1","",1]],"l":"ordem de visita (saída)"}]],"stack":"largura ← main"},{"line":14,"caption":"Visitamos o nó 2: imprimimos o valor.","vars":{"ini":2,"fim":3},"rows":[[{"s":0,"n":8,"i":[["1","g",0],["2","c",2],["3","",3],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0]],"l":"fila[0] a fila[7]  (ini = 2, fim = 3)"}],[{"i":[["1","",1],["2","",2]],"l":"ordem de visita (saída)"}]],"stack":"largura ← main"},{"line":15,"caption":"O nó 2 tem filho à esquerda: o nó 4 entra no fim da fila (fim = 4).","vars":{"ini":2,"fim":4},"rows":[[{"s":0,"n":8,"i":[["1","g",0],["2","g",0],["3","",3],["4","p",4],["·","g",0],["·","g",0],["·","g",0],["·","g",0]],"l":"fila[0] a fila[7]  (ini = 2, fim = 4)"}],[{"i":[["1","",1],["2","",2]],"l":"ordem de visita (saída)"}]],"stack":"largura ← main"},{"line":18,"caption":"O nó 2 tem filho à direita: o nó 5 entra no fim da fila (fim = 5).","vars":{"ini":2,"fim":5},"rows":[[{"s":0,"n":8,"i":[["1","g",0],["2","g",0],["3","",3],["4","",4],["5","p",5],["·","g",0],["·","g",0],["·","g",0]],"l":"fila[0] a fila[7]  (ini = 2, fim = 5)"}],[{"i":[["1","",1],["2","",2]],"l":"ordem de visita (saída)"}]],"stack":"largura ← main"},{"line":20,"caption":"Terminamos o nó 2. A fila ainda tem 3 nós esperando, então o laço continua.","vars":{"ini":2,"fim":5},"rows":[[{"s":0,"n":8,"i":[["1","g",0],["2","g",0],["3","",3],["4","",4],["5","",5],["·","g",0],["·","g",0],["·","g",0]],"l":"fila[0] a fila[7]  (ini = 2, fim = 5)"}],[{"i":[["1","",1],["2","",2]],"l":"ordem de visita (saída)"}]],"stack":"largura ← main"},{"line":13,"caption":"Desenfileira o primeiro da fila: o nó 3. Ele era o que estava esperando há mais tempo. Agora ini = 3.","vars":{"ini":3,"fim":5},"rows":[[{"s":0,"n":8,"i":[["1","g",0],["2","g",0],["3","p",3],["4","",4],["5","",5],["·","g",0],["·","g",0],["·","g",0]],"l":"fila[0] a fila[7]  (ini = 3, fim = 5)"}],[{"i":[["1","",1],["2","",2]],"l":"ordem de visita (saída)"}]],"stack":"largura ← main"},{"line":14,"caption":"Visitamos o nó 3: imprimimos o valor.","vars":{"ini":3,"fim":5},"rows":[[{"s":0,"n":8,"i":[["1","g",0],["2","g",0],["3","c",3],["4","",4],["5","",5],["·","g",0],["·","g",0],["·","g",0]],"l":"fila[0] a fila[7]  (ini = 3, fim = 5)"}],[{"i":[["1","",1],["2","",2],["3","",3]],"l":"ordem de visita (saída)"}]],"stack":"largura ← main"},{"line":15,"caption":"O nó 3 tem filho à esquerda: o nó 6 entra no fim da fila (fim = 6).","vars":{"ini":3,"fim":6},"rows":[[{"s":0,"n":8,"i":[["1","g",0],["2","g",0],["3","g",0],["4","",4],["5","",5],["6","p",6],["·","g",0],["·","g",0]],"l":"fila[0] a fila[7]  (ini = 3, fim = 6)"}],[{"i":[["1","",1],["2","",2],["3","",3]],"l":"ordem de visita (saída)"}]],"stack":"largura ← main"},{"line":20,"caption":"Terminamos o nó 3. A fila ainda tem 3 nós esperando, então o laço continua.","vars":{"ini":3,"fim":6},"rows":[[{"s":0,"n":8,"i":[["1","g",0],["2","g",0],["3","g",0],["4","",4],["5","",5],["6","",6],["·","g",0],["·","g",0]],"l":"fila[0] a fila[7]  (ini = 3, fim = 6)"}],[{"i":[["1","",1],["2","",2],["3","",3]],"l":"ordem de visita (saída)"}]],"stack":"largura ← main"},{"line":13,"caption":"Desenfileira o primeiro da fila: o nó 4. Ele era o que estava esperando há mais tempo. Agora ini = 4.","vars":{"ini":4,"fim":6},"rows":[[{"s":0,"n":8,"i":[["1","g",0],["2","g",0],["3","g",0],["4","p",4],["5","",5],["6","",6],["·","g",0],["·","g",0]],"l":"fila[0] a fila[7]  (ini = 4, fim = 6)"}],[{"i":[["1","",1],["2","",2],["3","",3]],"l":"ordem de visita (saída)"}]],"stack":"largura ← main"},{"line":14,"caption":"Visitamos o nó 4: imprimimos o valor.","vars":{"ini":4,"fim":6},"rows":[[{"s":0,"n":8,"i":[["1","g",0],["2","g",0],["3","g",0],["4","c",4],["5","",5],["6","",6],["·","g",0],["·","g",0]],"l":"fila[0] a fila[7]  (ini = 4, fim = 6)"}],[{"i":[["1","",1],["2","",2],["3","",3],["4","",4]],"l":"ordem de visita (saída)"}]],"stack":"largura ← main"},{"line":20,"caption":"Terminamos o nó 4. A fila ainda tem 2 nós esperando, então o laço continua.","vars":{"ini":4,"fim":6},"rows":[[{"s":0,"n":8,"i":[["1","g",0],["2","g",0],["3","g",0],["4","g",0],["5","",5],["6","",6],["·","g",0],["·","g",0]],"l":"fila[0] a fila[7]  (ini = 4, fim = 6)"}],[{"i":[["1","",1],["2","",2],["3","",3],["4","",4]],"l":"ordem de visita (saída)"}]],"stack":"largura ← main"},{"line":13,"caption":"Desenfileira o primeiro da fila: o nó 5. Ele era o que estava esperando há mais tempo. Agora ini = 5.","vars":{"ini":5,"fim":6},"rows":[[{"s":0,"n":8,"i":[["1","g",0],["2","g",0],["3","g",0],["4","g",0],["5","p",5],["6","",6],["·","g",0],["·","g",0]],"l":"fila[0] a fila[7]  (ini = 5, fim = 6)"}],[{"i":[["1","",1],["2","",2],["3","",3],["4","",4]],"l":"ordem de visita (saída)"}]],"stack":"largura ← main"},{"line":14,"caption":"Visitamos o nó 5: imprimimos o valor.","vars":{"ini":5,"fim":6},"rows":[[{"s":0,"n":8,"i":[["1","g",0],["2","g",0],["3","g",0],["4","g",0],["5","c",5],["6","",6],["·","g",0],["·","g",0]],"l":"fila[0] a fila[7]  (ini = 5, fim = 6)"}],[{"i":[["1","",1],["2","",2],["3","",3],["4","",4],["5","",5]],"l":"ordem de visita (saída)"}]],"stack":"largura ← main"},{"line":20,"caption":"Terminamos o nó 5. A fila ainda tem 1 nó esperando, então o laço continua.","vars":{"ini":5,"fim":6},"rows":[[{"s":0,"n":8,"i":[["1","g",0],["2","g",0],["3","g",0],["4","g",0],["5","g",0],["6","",6],["·","g",0],["·","g",0]],"l":"fila[0] a fila[7]  (ini = 5, fim = 6)"}],[{"i":[["1","",1],["2","",2],["3","",3],["4","",4],["5","",5]],"l":"ordem de visita (saída)"}]],"stack":"largura ← main"},{"line":13,"caption":"Desenfileira o primeiro da fila: o nó 6. Ele era o que estava esperando há mais tempo. Agora ini = 6.","vars":{"ini":6,"fim":6},"rows":[[{"s":0,"n":8,"i":[["1","g",0],["2","g",0],["3","g",0],["4","g",0],["5","g",0],["6","p",6],["·","g",0],["·","g",0]],"l":"fila[0] a fila[7]  (ini = 6, fim = 6)"}],[{"i":[["1","",1],["2","",2],["3","",3],["4","",4],["5","",5]],"l":"ordem de visita (saída)"}]],"stack":"largura ← main"},{"line":14,"caption":"Visitamos o nó 6: imprimimos o valor.","vars":{"ini":6,"fim":6},"rows":[[{"s":0,"n":8,"i":[["1","g",0],["2","g",0],["3","g",0],["4","g",0],["5","g",0],["6","c",6],["·","g",0],["·","g",0]],"l":"fila[0] a fila[7]  (ini = 6, fim = 6)"}],[{"i":[["1","",1],["2","",2],["3","",3],["4","",4],["5","",5],["6","",6]],"l":"ordem de visita (saída)"}]],"stack":"largura ← main"},{"line":20,"caption":"Terminamos o nó 6 e a fila ficou vazia (ini = fim): não há mais nós a visitar.","vars":{"ini":6,"fim":6},"rows":[[{"s":0,"n":8,"i":[["1","g",0],["2","g",0],["3","g",0],["4","g",0],["5","g",0],["6","g",0],["·","g",0],["·","g",0]],"l":"fila[0] a fila[7]  (ini = 6, fim = 6)"}],[{"i":[["1","",1],["2","",2],["3","",3],["4","",4],["5","",5],["6","",6]],"l":"ordem de visita (saída)"}]],"stack":"largura ← main"}]}
```

> **E se fosse uma pilha?** Trocando a fila por uma pilha, o último filho enfileirado seria o primeiro a ser visitado, e o percurso desceria até o fundo antes de voltar: é a busca em profundidade. A estrutura escolhida define a ordem de visita.

## Outros usos da fila

- **Fila de impressão:** os documentos são impressos na ordem em que foram enviados.
- **Buffers de comunicação:** dados que chegam pela rede ou pelo teclado ficam em uma fila até o programa conseguir processá-los, sem trocar a ordem.
- **Atendimento de requisições:** servidores guardam os pedidos recebidos em uma fila e atendem um de cada vez, na ordem de chegada.
- **Escalonamento de processos:** o sistema operacional mantém uma fila de processos prontos para usar o processador.

### Exemplo: escalonamento circular (round-robin)

Cada processo usa o processador por um tempo curto (um *quantum*). Se não terminar, volta para o **fim** da fila. Com os processos A, B e C, cada um precisando de 2, 1 e 3 unidades de tempo e um quantum de 1 unidade:

```text
Fila: [ A(2), B(1), C(3) ]

Executa A por 1:  A precisa de mais 1, volta ao fim    [ B(1), C(3), A(1) ]
Executa B por 1:  B terminou e sai                      [ C(3), A(1) ]
Executa C por 1:  C precisa de mais 2, volta ao fim    [ A(1), C(2) ]
Executa A por 1:  A terminou e sai                      [ C(2) ]
Executa C por 1:  C precisa de mais 1, volta ao fim    [ C(1) ]
Executa C por 1:  C terminou e sai                      [ ]

Ordem de término: B, A, C.
```

Aqui cada processo é desenfileirado da frente e, se ainda não terminou, **enfileirado de novo**. Todos recebem o processador de forma justa.

## Teste de conhecimento

```quiz
{
  "question": "Na busca em largura, por que os filhos de um nó só são visitados depois de todos os nós que já estavam na fila?",
  "options": [
    { "text": "Porque os filhos entram no fim da fila e a fila remove sempre pela frente.", "correct": true },
    { "text": "Porque a fila ordena os nós pelo valor.", "correct": false },
    { "text": "Porque os filhos são sempre maiores que o pai.", "correct": false }
  ],
  "correctFeedback": "Correto! A regra FIFO faz quem entrou antes ser visitado antes, o que produz o percurso nível por nível.",
  "incorrectFeedback": "Pense em onde os filhos entram na fila e de onde os nós saem. Tente novamente."
}
```

```quiz
{
  "question": "Qual será a ordem de visita na busca em largura de uma árvore em que o nó A tem filhos B e C, e o nó B tem o filho D?",
  "options": [
    { "text": "A, B, C, D", "correct": true },
    { "text": "A, B, D, C", "correct": false },
    { "text": "D, B, C, A", "correct": false }
  ],
  "correctFeedback": "Correto! Fila: [A]. Sai A, entram B e C: [B, C]. Sai B, entra D: [C, D]. Saem C e depois D. A ordem é A, B, C, D (por níveis).",
  "incorrectFeedback": "Acompanhe a fila: ao visitar um nó, seus filhos entram no fim. Quem sai primeiro? Tente novamente."
}
```

```quiz
{
  "question": "Qual destas situações é um bom uso de uma fila?",
  "options": [
    { "text": "Desfazer a última ação em um editor de texto.", "correct": false },
    { "text": "Atender pedidos de um servidor na ordem em que chegaram.", "correct": true },
    { "text": "Verificar se parênteses estão balanceados.", "correct": false }
  ],
  "correctFeedback": "Isso mesmo! Atender na ordem de chegada é FIFO. Desfazer e conferir parênteses usam o mais recente primeiro, ou seja, uma pilha.",
  "incorrectFeedback": "Pergunte-se: o primeiro a chegar deve ser o primeiro a ser tratado? Tente novamente."
}
```
