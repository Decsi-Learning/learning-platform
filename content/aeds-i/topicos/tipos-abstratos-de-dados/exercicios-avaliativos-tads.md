## Orientações para os exercícios avaliativos

Esta página reúne dez questões sobre TADs, especificação, interface, implementação e aplicações clássicas. Analise cada situação e justifique sua escolha antes de conferir o feedback.

## Exercícios interativos

### Questão 1

```quiz
{
  "question": "Uma equipe precisa controlar documentos aguardando processamento. O documento mais antigo deve ser processado primeiro, independentemente do seu tamanho. Qual política atende ao requisito?",
  "options": [
    {
      "text": "LIFO, priorizando o documento mais recente.",
      "correct": false
    },
    {
      "text": "FIFO, respeitando a ordem de chegada.",
      "correct": true
    },
    {
      "text": "Prioridade pelo menor tamanho do documento.",
      "correct": false
    },
    {
      "text": "Prioridade pelo menor tempo estimado de processamento.",
      "correct": false
    }
  ],
  "correctFeedback": "FIFO preserva a ordem de chegada, independentemente do tamanho ou do tempo de processamento.",
  "incorrectFeedback": "Compare o critério de seleção de cada política com a ordem de chegada exigida."
}
```

### Questão 2

```quiz
{
  "question": "Qual afirmação distingue corretamente o TAD lista de uma lista encadeada?",
  "options": [
    {
      "text": "O TAD lista determina que cada elemento tenha um ponteiro para o próximo.",
      "correct": false
    },
    {
      "text": "A lista encadeada define o contrato e o TAD lista define a alocação dos nós.",
      "correct": false
    },
    {
      "text": "O TAD lista define operações e comportamento; a lista encadeada é uma representação possível.",
      "correct": true
    },
    {
      "text": "O TAD lista exige acesso direto a qualquer posição em tempo constante.",
      "correct": false
    }
  ],
  "correctFeedback": "O contrato abstrato não fixa a representação interna nem exige acesso constante por posição.",
  "incorrectFeedback": "Separe as operações observáveis das escolhas de armazenamento e desempenho."
}
```

### Questão 3

```quiz
{
  "question": "Uma operação remover(x) de um conjunto deve preservar a ausência de duplicatas. Qual comportamento de fronteira precisa ser definido no contrato?",
  "options": [
    {
      "text": "A estratégia de busca utilizada para localizar x.",
      "correct": false
    },
    {
      "text": "A quantidade de memória reservada para cada elemento.",
      "correct": false
    },
    {
      "text": "A posição física ocupada por x antes da remoção.",
      "correct": false
    },
    {
      "text": "O resultado da operação quando x não pertence ao conjunto.",
      "correct": true
    }
  ],
  "correctFeedback": "O contrato deve esclarecer o resultado de uma tentativa de remover um elemento ausente.",
  "incorrectFeedback": "O comportamento diante de um elemento ausente é observável pelo cliente; os demais itens são decisões internas."
}
```

### Questão 4

```quiz
{
  "question": "Um cliente utiliza uma fila somente por sua interface pública. A implementação muda de vetor circular para lista encadeada. Em que condição o código cliente pode permanecer inalterado?",
  "options": [
    {
      "text": "A nova implementação preserva as assinaturas e o comportamento especificado, inclusive o tratamento de erros.",
      "correct": true
    },
    {
      "text": "A nova implementação mantém o mesmo custo de memória, mesmo alterando a política de remoção.",
      "correct": false
    },
    {
      "text": "A nova implementação mantém os mesmos índices internos, mesmo alterando as assinaturas.",
      "correct": false
    },
    {
      "text": "A nova implementação preserva FIFO, mas exige acesso direto aos nós pelo cliente.",
      "correct": false
    }
  ],
  "correctFeedback": "Preservar a interface e o contrato permite substituir a representação sem alterar o código cliente.",
  "incorrectFeedback": "Manter apenas FIFO ou os custos não basta se as assinaturas ou outros comportamentos públicos mudarem."
}
```

### Questão 5

```quiz
{
  "question": "Uma pilha contém A, B e C, com C no topo. A aplicação chama topo() e depois desempilhar(). Qual é o resultado?",
  "options": [
    {
      "text": "As duas operações retornam C e a pilha permanece com três elementos.",
      "correct": false
    },
    {
      "text": "topo() retorna C; desempilhar() remove e retorna C; B passa a ser o topo.",
      "correct": true
    },
    {
      "text": "topo() remove C; desempilhar() remove B; A passa a ser o topo.",
      "correct": false
    },
    {
      "text": "topo() retorna C; desempilhar() remove A; C permanece no topo.",
      "correct": false
    }
  ],
  "correctFeedback": "A consulta não altera a pilha; a remoção retira C e deixa B no topo.",
  "incorrectFeedback": "Diferencie consultar de remover e aplique a regra LIFO."
}
```

### Questão 6

```quiz
{
  "question": "Uma fila usa uma lista simplesmente encadeada não circular, sem sentinela, mantendo apenas o ponteiro para o primeiro nó. Qual é o custo de inserir no final no pior caso, considerando n elementos e alocação de custo constante?",
  "options": [
    {
      "text": "O(1), porque o primeiro nó fornece acesso direto ao último.",
      "correct": false
    },
    {
      "text": "O(log n), porque os ponteiros permitem dividir a busca ao meio.",
      "correct": false
    },
    {
      "text": "O(n), porque pode ser necessário percorrer todos os nós até o último.",
      "correct": true
    },
    {
      "text": "O(n²), porque cada ligação precisa ser reconstruída.",
      "correct": false
    }
  ],
  "correctFeedback": "Sem ponteiro para o último nó, localizar o final exige uma travessia linear no pior caso.",
  "incorrectFeedback": "Ter acesso ao primeiro nó não significa ter acesso direto ao último; conte os nós percorridos."
}
```

### Questão 7

```quiz
{
  "question": "Em uma fila implementada por vetor circular, qual alternativa separa corretamente interface e implementação?",
  "options": [
    {
      "text": "O índice de início pertence à interface; desenfileirar() pertence apenas à implementação.",
      "correct": false
    },
    {
      "text": "A capacidade física e a posição de cada elemento precisam ser expostas na interface.",
      "correct": false
    },
    {
      "text": "A fórmula de avanço circular faz parte do contrato FIFO de qualquer fila.",
      "correct": false
    },
    {
      "text": "desenfileirar() é uma operação pública; atualizar índices circulares é um detalhe interno.",
      "correct": true
    }
  ],
  "correctFeedback": "O cliente conhece a operação pública, sem precisar conhecer a atualização dos índices.",
  "incorrectFeedback": "A interface descreve como interagir com o TAD; a fórmula de atualização pertence à representação escolhida."
}
```

### Questão 8

```quiz
{
  "question": "O contrato de consulta ao topo estabelece que, se a pilha estiver vazia, a função retorna false e não modifica o parâmetro de saída. Qual comportamento respeita esse contrato?",
  "options": [
    {
      "text": "Retornar false e preservar o valor anterior do parâmetro de saída.",
      "correct": true
    },
    {
      "text": "Retornar false e escrever zero no parâmetro de saída.",
      "correct": false
    },
    {
      "text": "Retornar true e preservar o parâmetro de saída.",
      "correct": false
    },
    {
      "text": "Retornar true e escrever um valor sentinela no parâmetro de saída.",
      "correct": false
    }
  ],
  "correctFeedback": "A operação deve indicar falha e preservar o parâmetro de saída, exatamente como especificado.",
  "incorrectFeedback": "Verifique simultaneamente o valor de retorno e o efeito sobre o parâmetro de saída."
}
```

### Questão 9

```quiz
{
  "question": "Um editor registra ações em ordem de execução e precisa desfazer sempre a mais recente ainda não desfeita. Qual TAD é mais diretamente adequado?",
  "options": [
    {
      "text": "Fila, porque mantém a ordem cronológica das ações.",
      "correct": false
    },
    {
      "text": "Conjunto, porque permite consultar ações sem duplicatas.",
      "correct": false
    },
    {
      "text": "Pilha, porque permite recuperar e remover a ação mais recente pelo topo.",
      "correct": true
    },
    {
      "text": "Lista ordenada pelo tipo de ação, porque agrupa operações semelhantes.",
      "correct": false
    }
  ],
  "correctFeedback": "A pilha implementa naturalmente a política LIFO exigida pelo desfazer.",
  "incorrectFeedback": "O critério é a ordem inversa de execução, não a ordem de chegada ou o tipo da ação."
}
```

### Questão 10

```quiz
{
  "question": "Um conjunto é implementado com árvore de busca em uma versão e tabela hash em outra. Ambas oferecem as mesmas operações e preservam o mesmo contrato, sem exigir ordem de iteração. Qual conclusão é válida?",
  "options": [
    {
      "text": "As duas versões precisam apresentar a mesma complexidade para cada operação.",
      "correct": false
    },
    {
      "text": "As duas versões implementam o mesmo TAD, embora possam apresentar custos diferentes.",
      "correct": true
    },
    {
      "text": "A versão com árvore necessariamente define um TAD diferente por organizar os elementos internamente.",
      "correct": false
    },
    {
      "text": "A versão com tabela hash precisa expor os índices internos para preservar o contrato.",
      "correct": false
    }
  ],
  "correctFeedback": "A equivalência do contrato não exige igualdade de representação ou de desempenho, salvo garantias explicitamente especificadas.",
  "incorrectFeedback": "Compare o comportamento público, não a organização interna ou os custos que o contrato não exige."
}
```
