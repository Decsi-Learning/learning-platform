Simulado: Estruturas de Dados - Fila (Queue)

Chegou a hora de testar seus conhecimentos sobre Filas! Responda às questões abaixo para avaliar o seu entendimento sobre a regra FIFO, as operações básicas, as implementações e as aplicações dessa estrutura.

Boa sorte!

Questão 1: Regras de Organização
```quiz
{
  "question": "A estrutura de dados Fila (Queue) é baseada em qual princípio de organização de elementos?",
  "options": [
    { "text": "LIFO (Last In, First Out - O último a entrar é o primeiro a sair).", "correct": false },
    { "text": "FIFO (First In, First Out - O primeiro a entrar é o primeiro a sair).", "correct": true },
    { "text": "Acesso Aleatório (Qualquer elemento pode ser acessado a qualquer momento).", "correct": false }
  ],
  "correctFeedback": "✅ Correto! A regra FIFO garante que o elemento mais antigo da fila é sempre o primeiro a ser atendido.",
  "incorrectFeedback": "❌ Incorreto. Lembre-se da fila do banco: quem é atendido primeiro?"
}
```

Questão 2: Operações Básicas
```quiz
{
  "question": "Qual é a operação utilizada para INSERIR um novo elemento em uma fila?",
  "options": [
    { "text": "Desenfileirar (dequeue)", "correct": false },
    { "text": "Primeiro (front)", "correct": false },
    { "text": "Enfileirar (enqueue)", "correct": true }
  ],
  "correctFeedback": "✅ Exatamente! Enfileirar coloca o novo elemento no fim da fila.",
  "incorrectFeedback": "❌ Quase lá! Pense na operação que coloca alguém no fim da fila."
}
```

Questão 3: Manipulação de Dados
```quiz
{
  "question": "Uma fila inicialmente vazia recebe as operações Enfileira(10), Enfileira(20), Enfileira(30) e, em seguida, dois comandos Desenfileira(). Qual será o valor na frente da fila ao final?",
  "options": [
    { "text": "10", "correct": false },
    { "text": "20", "correct": false },
    { "text": "30", "correct": true }
  ],
  "correctFeedback": "✅ Perfeito! A fila ficou [10, 20, 30]. O primeiro Desenfileira removeu o 10 e o segundo removeu o 20. Sobrou só o 30, que agora está na frente.",
  "incorrectFeedback": "❌ Pense passo a passo. Na fila sai primeiro quem entrou primeiro. Quem sobra depois de remover os dois mais antigos?"
}
```

Questão 4: Casos de Uso Prático
```quiz
{
  "question": "Em qual dos cenários abaixo a estrutura de dados Fila seria a escolha mais adequada?",
  "options": [
    { "text": "Um recurso de 'Desfazer' (Ctrl+Z) em um editor de texto.", "correct": false },
    { "text": "Uma fila de impressão, em que os documentos são impressos na ordem em que foram enviados.", "correct": true },
    { "text": "Verificar se os parênteses de uma expressão estão balanceados.", "correct": false }
  ],
  "correctFeedback": "✅ Muito bem! Imprimir na ordem de envio é FIFO. As outras duas situações usam o mais recente primeiro, o que pede uma pilha.",
  "incorrectFeedback": "❌ Analise a ordem de entrada e saída. A opção correta deve exigir que o PRIMEIRO dado inserido seja o PRIMEIRO a ser utilizado."
}
```

Questão 5: Limites da Estrutura
```quiz
{
  "question": "O que acontece se tentarmos desenfileirar de uma fila que já está completamente vazia?",
  "options": [
    { "text": "Ocorre um underflow: não há elemento a remover e a operação precisa sinalizar o erro.", "correct": true },
    { "text": "Ocorre um overflow: a fila transborda.", "correct": false },
    { "text": "A fila insere o valor 0 automaticamente para evitar travamentos.", "correct": false }
  ],
  "correctFeedback": "✅ Correto! Underflow é tentar remover de uma estrutura vazia. Overflow seria tentar inserir em uma fila cheia.",
  "incorrectFeedback": "❌ Cuidado com os termos! Overflow significa transbordar (inserir com a fila cheia). Como se chama tirar algo de onde não há nada?"
}
```

Questão 6: Implementação por vetor
```quiz
{
  "question": "Em uma fila circular com MAX = 4, inicio = 2 e n = 3, em qual posição do vetor será escrito o próximo elemento enfileirado?",
  "options": [
    { "text": "Na posição 5.", "correct": false },
    { "text": "Na posição 1.", "correct": true },
    { "text": "Na posição 3.", "correct": false }
  ],
  "correctFeedback": "✅ Correto! (inicio + n) % MAX = (2 + 3) % 4 = 1. O fim deu a volta e voltou ao começo do vetor. Como n = 3 < 4, ainda há uma posição livre.",
  "incorrectFeedback": "❌ Use a fórmula (inicio + n) % MAX. Quanto vale 5 % 4?"
}
```

Questão 7: Implementação por vetor
```quiz
{
  "question": "Em uma fila circular com MAX = 4, inicio = 3 e n = 1, ocorre um Desenfileira. Quais são os novos valores de inicio e n?",
  "options": [
    { "text": "inicio = 4 e n = 0.", "correct": false },
    { "text": "inicio = 0 e n = 0.", "correct": true },
    { "text": "inicio = 3 e n = 0.", "correct": false }
  ],
  "correctFeedback": "✅ Exato! inicio = (3 + 1) % 4 = 0 e n diminui para 0. A frente deu a volta ao começo do vetor.",
  "incorrectFeedback": "❌ Lembre-se de que inicio avança com (inicio + 1) % MAX, e n diminui em 1. O índice 4 não existe em um vetor de 4 posições."
}
```

Questão 8: Implementação encadeada
```quiz
{
  "question": "Na fila encadeada, por que existe um ponteiro para o último nó (fim)?",
  "options": [
    { "text": "Para que enfileirar seja O(1), sem percorrer a lista até o último nó.", "correct": true },
    { "text": "Para que a fila fique ordenada.", "correct": false },
    { "text": "Para impedir que a fila fique vazia.", "correct": false }
  ],
  "correctFeedback": "✅ Correto! O ponteiro fim permite ligar o novo nó ao último em tempo constante.",
  "incorrectFeedback": "❌ Pense em como achar o último nó de uma lista encadeada que só guarda o ponteiro do início. Tente novamente."
}
```

Questão 9: Implementação encadeada
```quiz
{
  "question": "Ao desenfileirar o último elemento de uma fila encadeada, além de liberar o nó, o que mais deve ser feito?",
  "options": [
    { "text": "Nada além de liberar o nó.", "correct": false },
    { "text": "Atribuir NULL ao ponteiro fim, que ainda apontaria para o nó liberado.", "correct": true },
    { "text": "Atribuir ao fim o valor do inicio.", "correct": false }
  ],
  "correctFeedback": "✅ Exato! Com a fila vazia, inicio e fim devem ser NULL. Sem isso, o fim ficaria apontando para memória liberada.",
  "incorrectFeedback": "❌ Quem ainda aponta para o nó que foi liberado depois de a fila esvaziar?"
}
```

Questão 10: Aplicação
```quiz
{
  "question": "Na busca em largura de uma árvore, a fila contém [C, D] depois de visitar A e B. O nó C tem o filho E. Qual será o conteúdo da fila depois de visitar C?",
  "options": [
    { "text": "[D, E]", "correct": true },
    { "text": "[E, D]", "correct": false },
    { "text": "[E]", "correct": false }
  ],
  "correctFeedback": "✅ Correto! Sai C e seu filho E entra no fim da fila, atrás de D: [D, E].",
  "incorrectFeedback": "❌ O filho entra no FIM da fila, depois de quem já estava esperando. Tente novamente."
}
```
