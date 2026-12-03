## Exercícios avaliativos — Árvores B, B+ e B\*

Responda às dez questões sobre as três estruturas e confira o feedback de cada resposta.

## Parte 1 — Árvore B

### Questão 1 — Filhos de um nó

```quiz
{
  "question": "Um nó interno de uma Árvore B possui 3 chaves. Quantos filhos ele possui?",
  "options": [
    {
      "text": "2",
      "correct": false
    },
    {
      "text": "3",
      "correct": false
    },
    {
      "text": "4",
      "correct": true
    },
    {
      "text": "5",
      "correct": false
    }
  ],
  "correctFeedback": "Correto! Um nó interno com k chaves possui k + 1 filhos.",
  "incorrectFeedback": "Revise o conceito: Um nó interno com k chaves possui k + 1 filhos."
}
```

### Questão 2 — Caminho de busca

```quiz
{
  "question": "Na raiz [20 | 40] de uma Árvore B, qual filho deve ser visitado para buscar 35?",
  "options": [
    {
      "text": "O primeiro.",
      "correct": false
    },
    {
      "text": "O segundo.",
      "correct": true
    },
    {
      "text": "O terceiro.",
      "correct": false
    },
    {
      "text": "Nenhum, pois 35 está na raiz.",
      "correct": false
    }
  ],
  "correctFeedback": "Correto! 35 está entre 20 e 40, portanto pertence à segunda subárvore.",
  "incorrectFeedback": "Revise o conceito: 35 está entre 20 e 40, portanto pertence à segunda subárvore."
}
```

### Questão 3 — Remoção interna

```quiz
{
  "question": "Como podemos remover uma chave de um nó interno de uma Árvore B?",
  "options": [
    {
      "text": "Eliminar todos os filhos.",
      "correct": false
    },
    {
      "text": "Mover a chave para a raiz.",
      "correct": false
    },
    {
      "text": "Remover uma folha arbitrária.",
      "correct": false
    },
    {
      "text": "Substituir a chave pelo predecessor ou sucessor e remover a ocorrência correspondente na folha.",
      "correct": true
    }
  ],
  "correctFeedback": "Correto! A substituição preserva a ordenação; depois é necessário verificar a ocupação dos nós.",
  "incorrectFeedback": "Revise o conceito: A substituição preserva a ordenação; depois é necessário verificar a ocupação dos nós."
}
```

## Parte 2 — Árvore B+

### Questão 4 — Busca em nó interno

```quiz
{
  "question": "Na Árvore B+, a chave procurada aparece em um nó interno. O que fazer?",
  "options": [
    {
      "text": "Continuar até a folha correspondente.",
      "correct": true
    },
    {
      "text": "Encerrar imediatamente a busca.",
      "correct": false
    },
    {
      "text": "Reiniciar pela raiz.",
      "correct": false
    },
    {
      "text": "Percorrer todas as folhas desde a primeira.",
      "correct": false
    }
  ],
  "correctFeedback": "Correto! Os nós internos são índices; os registros estão nas folhas.",
  "incorrectFeedback": "Revise o conceito: Os nós internos são índices; os registros estão nas folhas."
}
```

### Questão 5 — Divisão de folha

```quiz
{
  "question": "Uma folha da B+ é dividida em [10 | 20] e [30 | 40]. Qual chave é copiada para o pai como separadora?",
  "options": [
    {
      "text": "10",
      "correct": false
    },
    {
      "text": "20",
      "correct": false
    },
    {
      "text": "30",
      "correct": true
    },
    {
      "text": "40",
      "correct": false
    }
  ],
  "correctFeedback": "Correto! A primeira chave da folha direita, 30, é copiada para o pai e permanece na folha.",
  "incorrectFeedback": "Revise o conceito: A primeira chave da folha direita, 30, é copiada para o pai e permanece na folha."
}
```

### Questão 6 — Redução da altura

```quiz
{
  "question": "Após uma fusão na Árvore B+, a raiz interna fica sem chaves e com apenas um filho. O que ocorre?",
  "options": [
    {
      "text": "A árvore inteira é apagada.",
      "correct": false
    },
    {
      "text": "O único filho torna-se a nova raiz.",
      "correct": true
    },
    {
      "text": "Uma nova folha vazia é criada.",
      "correct": false
    },
    {
      "text": "A altura aumenta.",
      "correct": false
    }
  ],
  "correctFeedback": "Correto! O único filho substitui a raiz antiga, reduzindo a altura.",
  "incorrectFeedback": "Revise o conceito: O único filho substitui a raiz antiga, reduzindo a altura."
}
```

## Parte 3 — Árvore B\*

### Questão 7 — Ocupação mínima

```quiz
{
  "question": "Qual é a ocupação mínima aproximada característica dos nós não raiz da Árvore B*?",
  "options": [
    {
      "text": "1/4",
      "correct": false
    },
    {
      "text": "1/3",
      "correct": false
    },
    {
      "text": "1/2",
      "correct": false
    },
    {
      "text": "2/3",
      "correct": true
    }
  ],
  "correctFeedback": "Correto! A B* busca manter os nós aproximadamente dois terços preenchidos, conforme a ordem adotada.",
  "incorrectFeedback": "Revise o conceito: A B* busca manter os nós aproximadamente dois terços preenchidos, conforme a ordem adotada."
}
```

### Questão 8 — Redistribuição

```quiz
{
  "question": "Na B*, um nó transborda, mas um irmão adjacente possui espaço. Qual operação deve ser tentada primeiro?",
  "options": [
    {
      "text": "Redistribuir as chaves e atualizar o separador do pai.",
      "correct": true
    },
    {
      "text": "Criar uma nova raiz imediatamente.",
      "correct": false
    },
    {
      "text": "Excluir a chave inserida.",
      "correct": false
    },
    {
      "text": "Dividir obrigatoriamente em três nós.",
      "correct": false
    }
  ],
  "correctFeedback": "Correto! A redistribuição aproveita o espaço disponível antes de realizar uma divisão.",
  "incorrectFeedback": "Revise o conceito: A redistribuição aproveita o espaço disponível antes de realizar uma divisão."
}
```

### Questão 9 — Divisão 2 para 3

```quiz
{
  "question": "Quando dois nós irmãos da B* estão cheios e a redistribuição não resolve o transbordamento, qual é a divisão característica?",
  "options": [
    {
      "text": "Um nó em quatro.",
      "correct": false
    },
    {
      "text": "Três nós em dois.",
      "correct": false
    },
    {
      "text": "Dois nós em três, com reorganização das chaves separadoras.",
      "correct": true
    },
    {
      "text": "Dois nós em um.",
      "correct": false
    }
  ],
  "correctFeedback": "Correto! A divisão de dois nós em três melhora a ocupação e exige atualização do pai.",
  "incorrectFeedback": "Revise o conceito: A divisão de dois nós em três melhora a ocupação e exige atualização do pai."
}
```

## Parte 4 — Comparação

### Questão 10 — Comparação das estruturas

```quiz
{
  "question": "Qual associação está correta?",
  "options": [
    {
      "text": "B: dados apenas nas folhas; B+: divisão 2 para 3; B*: árvore binária.",
      "correct": false
    },
    {
      "text": "B: múltiplas chaves por nó; B+: folhas interligadas; B*: maior ocupação dos nós.",
      "correct": true
    },
    {
      "text": "B: sem balanceamento; B+: dados apenas na raiz; B*: um filho por nó.",
      "correct": false
    },
    {
      "text": "B, B+ e B* possuem exatamente as mesmas regras de inserção.",
      "correct": false
    }
  ],
  "correctFeedback": "Correto! As três são balanceadas, mas B+ favorece consultas por intervalos e B* melhora a ocupação dos nós.",
  "incorrectFeedback": "Revise o conceito: As três são balanceadas, mas B+ favorece consultas por intervalos e B* melhora a ocupação dos nós."
}
```
