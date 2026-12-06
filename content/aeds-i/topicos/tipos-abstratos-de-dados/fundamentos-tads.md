## Fundamentos dos Tipos Abstratos de Dados (TADs)

## Objetivos de aprendizagem

- Distinguir TAD de estrutura de dados.
- Identificar valores, operações e regras de comportamento.
- Reconhecer os benefícios da abstração.

## Conexão com a Trilha

A análise de complexidade permite comparar algoritmos; os TADs permitem definir o comportamento que esses algoritmos devem oferecer.

## 1. O que é um TAD?

Um **Tipo Abstrato de Dados (TAD)** é uma especificação de um conjunto de valores e das operações que podem ser realizadas sobre esses valores. Ele descreve o comportamento esperado de uma estrutura, sem obrigar que uma implementação específica seja utilizada.

A palavra *abstrato* é importante: primeiro definimos o que o tipo oferece; depois decidimos como construir isso no código.

Por exemplo, uma pilha permite inserir um elemento no topo, remover o elemento do topo e consultar qual elemento está no topo. A especificação da pilha não exige que ela seja construída com vetor ou lista encadeada.

## 2. Dados e operações

Ao estudar um TAD, procure identificar:

- **Conjunto de dados:** quais valores podem ser armazenados.
- **Operações:** quais ações são permitidas.
- **Regras de comportamento:** o que cada operação deve fazer e quais condições precisam ser respeitadas.

Considere o TAD de uma pilha de números inteiros. Podemos especificar operações como:

| Operação | Comportamento |
|---|---|
| `criar()` | Cria uma pilha vazia |
| `empilhar(x)` | Insere `x` no topo |
| `desempilhar()` | Remove e retorna o elemento do topo |
| `topo()` | Consulta o elemento do topo sem removê-lo |
| `estaVazia()` | Informa se não há elementos |

A especificação também deve definir o que acontece quando tentamos desempilhar ou consultar o topo de uma pilha vazia. Uma implementação pode lançar uma exceção, retornar um indicador de erro ou adotar outra convenção documentada.

## 3. Abstração: o que importa para quem utiliza?

Quem utiliza uma pilha precisa conhecer suas operações e suas regras. Não precisa saber se os elementos estão armazenados em um vetor, em nós ligados por ponteiros ou em outra representação.

Essa separação reduz o acoplamento: o código cliente depende do contrato do TAD, e não dos detalhes internos de uma implementação.

## 4. TAD não é sinônimo de estrutura de dados

Os conceitos são relacionados, mas não idênticos:

- **TAD:** especificação lógica do comportamento e das operações.
- **Estrutura de dados:** organização concreta dos dados na memória para implementar esse comportamento.

Uma pilha é um TAD. Um vetor usado para guardar seus elementos é uma escolha de implementação. Uma lista encadeada também pode implementar o mesmo TAD.

## 5. Por que estudar TADs?

TADs ajudam a:

1. separar a interface da implementação;
2. trocar a implementação sem alterar o código que utiliza o tipo, desde que o contrato seja preservado;
3. organizar programas em módulos;
4. testar operações de maneira isolada;
5. raciocinar sobre o comportamento antes de escrever código.

## 6. Exemplo de raciocínio

Imagine um sistema que precisa controlar atendimentos por ordem de chegada. Antes de escolher vetor ou lista encadeada, podemos especificar o comportamento desejado: inserir no final e retirar do início. Essa especificação corresponde ao TAD fila.

A escolha de como armazenar os elementos é uma etapa posterior. Primeiro identificamos o comportamento; depois selecionamos uma implementação adequada.

## 7. Resumo

Um TAD descreve **o que** um tipo de dado faz, por meio de seus valores, operações e regras. A estrutura de dados escolhida determina **como** esse comportamento será realizado na memória.


## Ponte para o Próximo Módulo

No próximo módulo, veremos como transformar um contrato em uma interface e uma implementação em C.

## Exercícios interativos

### Questão 1

```quiz
{
  "question": "Uma equipe define que uma pilha deve permitir inserir e remover elementos pelo topo, mas ainda não escolheu como armazená-los. O que foi definido até aqui?",
  "options": [
    {
      "text": "A especificação de um TAD",
      "correct": true
    },
    {
      "text": "Uma representação concreta com vetor",
      "correct": false
    },
    {
      "text": "A implementação de uma lista encadeada",
      "correct": false
    },
    {
      "text": "A análise de custo de um algoritmo",
      "correct": false
    }
  ],
  "correctFeedback": "Isso mesmo. O comportamento e as operações foram definidos sem fixar a representação interna: isso é a especificação de um TAD.",
  "incorrectFeedback": "Observe que a equipe ainda não escolheu a organização concreta na memória. Ela definiu o comportamento oferecido pelo tipo."
}
```

### Questão 2

```quiz
{
  "question": "Qual alternativa expressa melhor a ideia de abstração em um TAD?",
  "options": [
    {
      "text": "Definir o formato de memória antes das operações",
      "correct": false
    },
    {
      "text": "Expor todos os campos internos para facilitar o acesso",
      "correct": false
    },
    {
      "text": "Descrever o comportamento oferecido sem expor detalhes desnecessários da implementação",
      "correct": true
    },
    {
      "text": "Descrever somente os valores, sem as regras das operações",
      "correct": false
    }
  ],
  "correctFeedback": "Correto. A abstração destaca a interface e o comportamento relevante, deixando detalhes internos separados.",
  "incorrectFeedback": "Abstração não significa ausência de operações. Ela separa o que o usuário precisa saber dos detalhes de como o tipo funciona internamente."
}
```

### Questão 3

```quiz
{
  "question": "Duas pilhas possuem as mesmas operações e obedecem às mesmas regras, mas uma usa vetor e outra usa lista encadeada. Qual afirmação é correta?",
  "options": [
    {
      "text": "São TADs diferentes porque usam representações diferentes",
      "correct": false
    },
    {
      "text": "Só são equivalentes se tiverem o mesmo custo de memória",
      "correct": false
    },
    {
      "text": "Só são equivalentes se armazenarem os dados nas mesmas posições",
      "correct": false
    },
    {
      "text": "Podem ser duas implementações do mesmo TAD",
      "correct": true
    }
  ],
  "correctFeedback": "Exatamente. A representação interna pode mudar sem alterar o comportamento especificado pelo TAD.",
  "incorrectFeedback": "A implementação não define sozinha o TAD. Compare as operações e as regras observáveis pelas pessoas que utilizam a pilha."
}
```