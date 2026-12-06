## TADs na Prática: Pilha, Fila, Lista e Conjunto

## Objetivos de aprendizagem

- Diferenciar pilha, fila, lista e conjunto.
- Rastrear operações e reconhecer suas regras.
- Relacionar o contrato às necessidades de uma aplicação.

## Conexão com a Trilha

Com a separação entre interface e implementação estabelecida, podemos comparar os contratos de quatro TADs comuns.

Este material aplica a ideia de TAD a tipos comuns em AEDS I. Em cada caso, observe primeiro o comportamento e as operações; depois pense em possíveis implementações.

## 1. TAD Pilha

A pilha segue a política **LIFO** (*Last In, First Out*): o último elemento inserido é o primeiro removido.

Operações comuns:

- `empilhar(x)`: insere `x` no topo;
- `desempilhar()`: remove e retorna o topo;
- `topo()`: consulta o topo sem remover;
- `estaVazia()`: verifica se não há elementos.

Exemplo: empilhar A, depois B, depois C. A próxima remoção retorna C.

Possíveis implementações: vetor ou lista encadeada.

## 2. TAD Fila

A fila segue a política **FIFO** (*First In, First Out*): o primeiro elemento inserido é o primeiro removido.

Operações comuns:

- `enfileirar(x)`: insere no final;
- `desenfileirar()`: remove e retorna o primeiro;
- `primeiro()`: consulta o elemento da frente;
- `estaVazia()`: verifica se está vazia.

Exemplo: enfileirar A, B e C. A próxima remoção retorna A.

Possíveis implementações: vetor circular ou lista encadeada.

## 3. TAD Lista

Uma lista representa uma sequência de elementos. Dependendo do contrato definido, pode permitir inserção e remoção em posições específicas, consulta por posição e busca de valores.

Operações possíveis:

- `inserir(posicao, x)`;
- `remover(posicao)`;
- `consultar(posicao)`;
- `tamanho()`;
- `estaVazia()`.

O contrato precisa esclarecer, por exemplo, se as posições começam em zero ou um e o que acontece quando uma posição inválida é informada.

Possíveis implementações: vetor ou lista encadeada (simples ou dupla).

## 4. TAD Conjunto

Um conjunto representa uma coleção sem elementos repetidos. Operações comuns:

- `inserir(x)`;
- `remover(x)`;
- `pertence(x)`;
- `uniao(A, B)`;
- `intersecao(A, B)`.

Se o conjunto já contém o elemento `x`, uma nova inserção não deve criar uma segunda ocorrência, conforme a semântica usual desse TAD.

Possíveis implementações: vetor, lista, árvore de busca ou tabela hash, dependendo dos requisitos.

## 5. Comparando os TADs

| TAD | Regra ou característica central | Operação característica |
|---|---|---|
| Pilha | LIFO | `empilhar` / `desempilhar` |
| Fila | FIFO | `enfileirar` / `desenfileirar` |
| Lista | Sequência com posições | inserir/remover em posição |
| Conjunto | Sem repetição | `pertence` |

## 6. Escolhendo uma implementação

A escolha depende de requisitos como:

- quantidade de elementos esperada;
- frequência de inserções, remoções e consultas;
- necessidade de acesso por posição;
- uso de memória;
- simplicidade de implementação.

Não existe uma implementação universalmente melhor. A escolha deve considerar as operações mais importantes para o problema.

## 7. Situações do cotidiano

- Histórico de chamadas de função pode ser compreendido como uma pilha de execução.
- Atendimento por ordem de chegada pode ser modelado como fila.
- Uma sequência de tarefas editável pode ser representada por uma lista.
- Um catálogo de etiquetas únicas pode ser modelado como conjunto.

Essas analogias ajudam a reconhecer o comportamento, mas a implementação real depende dos requisitos do sistema.


## Exemplo de execução das operações

Considere estruturas inicialmente vazias e as operações abaixo.

| TAD | Operações em ordem | Resultado observado |
|---|---|---|
| Pilha | empilhar(10), empilhar(20), desempilhar() | Retorna 20; resta 10 |
| Fila | enfileirar(10), enfileirar(20), desenfileirar() | Retorna 10; resta 20 |
| Lista | inserir(0, 10), inserir(1, 20), consultar(1) | Retorna 20; lista inalterada |
| Conjunto | inserir(10), inserir(20), inserir(10) | Dois elementos distintos |

Na lista do exemplo, os índices começam em zero. Para conjuntos, considere também A = {2, 4} e B = {4, 6}: a união contém 2, 4 e 6, enquanto a interseção contém apenas 4.

## Simulador interativo

Escolha uma estrutura e observe suas regras. Na lista, as posições começam em zero.

```simulador
tads-estruturas
```

## Ponte para o Próximo Módulo

No próximo módulo, compararemos os custos de diferentes implementações desses contratos.

## Exercícios interativos

### Questão 1

```quiz
{
  "question": "Uma pilha recebe os valores 4, 7 e 9, nessa ordem. Qual valor será removido primeiro?",
  "options": [
    {
      "text": "4",
      "correct": false
    },
    {
      "text": "7",
      "correct": false
    },
    {
      "text": "9",
      "correct": true
    },
    {
      "text": "Não é possível determinar sem conhecer a representação",
      "correct": false
    }
  ],
  "correctFeedback": "Correto. A pilha é LIFO: o último valor inserido, 9, está no topo e sai primeiro.",
  "incorrectFeedback": "Em uma pilha, a remoção acontece pelo topo. O último elemento inserido fica nessa posição."
}
```

### Questão 2

```quiz
{
  "question": "Uma fila recebe os elementos X, Y e Z, nessa ordem. Qual será o primeiro removido?",
  "options": [
    {
      "text": "Y",
      "correct": false
    },
    {
      "text": "X",
      "correct": true
    },
    {
      "text": "Z",
      "correct": false
    },
    {
      "text": "Depende de a fila usar vetor ou lista",
      "correct": false
    }
  ],
  "correctFeedback": "Isso mesmo. A fila segue FIFO: o primeiro que entrou é o primeiro que sai.",
  "incorrectFeedback": "FIFO significa primeiro a entrar, primeiro a sair."
}
```

### Questão 3

```quiz
{
  "question": "Um sistema precisa consultar frequentemente o elemento na posição 20 de uma sequência. Qual característica deve ser considerada ao escolher a implementação de lista?",
  "options": [
    {
      "text": "Apenas o custo de inserir no início",
      "correct": false
    },
    {
      "text": "Apenas a quantidade de ponteiros por nó",
      "correct": false
    },
    {
      "text": "A ordem de remoção, independentemente do acesso por posição",
      "correct": false
    },
    {
      "text": "O custo de acesso por posição na implementação escolhida",
      "correct": true
    }
  ],
  "correctFeedback": "Correto. O padrão de acesso influencia a escolha entre implementações, como vetor e lista encadeada.",
  "incorrectFeedback": "Acesso por posição pode ter custos diferentes conforme a representação interna."
}
```