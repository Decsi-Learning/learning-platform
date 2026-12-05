```video
{
  "title": "Introdução aos Algoritmos e Estruturas de Dados I",
  "url": ""
}
```


# Introdução aos Algoritmos e Estruturas de Dados I

A disciplina de Algoritmos e Estruturas de Dados I (AEDS I) apresenta os fundamentos necessários para desenvolver programas capazes de resolver problemas de maneira organizada, correta e eficiente.

Ao longo da disciplina, estudaremos técnicas para construir algoritmos, organizar informações na memória e avaliar diferentes soluções computacionais, utilizando a linguagem C.

## Objetivos de aprendizagem

- Compreender o conceito de algoritmo.
- Conhecer as principais formas de representar algoritmos.
- Entender a importância das estruturas de dados.
- Compreender a relação entre algoritmos e estruturas de dados.
- Reconhecer a importância da eficiência computacional.

## 1. O que é um algoritmo?

Um **algoritmo** é uma sequência finita e organizada de instruções que descreve como resolver um problema ou realizar uma tarefa.

Os algoritmos estão presentes em diversas atividades do cotidiano, como preparar uma receita, realizar uma operação matemática ou seguir instruções para chegar a determinado lugar.

### Exemplo: calcular a média de duas notas

1. Receber a primeira nota.
2. Receber a segunda nota.
3. Somar as duas notas.
4. Dividir o resultado por dois.
5. Apresentar a média calculada.

Um algoritmo deve apresentar instruções claras, executáveis e uma condição de término para as entradas previstas.

## 2. Entrada, processamento e saída

Muitos algoritmos podem ser compreendidos a partir de três etapas fundamentais:

| Etapa | Descrição | Exemplo |
| --- | --- | --- |
| Entrada | Recebimento dos dados | Notas 8 e 6 |
| Processamento | Manipulação dos dados | (8 + 6) / 2 |
| Saída | Resultado produzido | Média 7 |

Esse modelo facilita a compreensão de como um programa transforma dados em resultados.

## 3. Representação de algoritmos

Um algoritmo pode ser representado de diferentes maneiras:

- Linguagem natural.
- Pseudocódigo.
- Fluxogramas.
- Linguagens de programação.

### Pseudocódigo

O pseudocódigo permite representar a lógica de uma solução sem depender da sintaxe de uma linguagem de programação específica.

```text
INÍCIO
    LEIA nota1
    LEIA nota2
    media ← (nota1 + nota2) / 2
    ESCREVA media
FIM
```

### Implementação em C

A mesma solução pode ser implementada utilizando a linguagem C.

```c
#include <stdio.h>

int main(void) {
    float nota1, nota2, media;

    printf("Digite duas notas: ");

    if (scanf("%f %f", &nota1, &nota2) != 2) {
        return 1;
    }

    media = (nota1 + nota2) / 2;

    printf("Media: %.2f\n", media);

    return 0;
}
```

Nesse exemplo, a função `scanf` recebe os dados, a expressão aritmética realiza o processamento e a função `printf` apresenta o resultado.

## 4. Estruturas fundamentais de controle

Os algoritmos podem utilizar três estruturas fundamentais de controle.

### Sequência

As instruções são executadas uma após a outra.

```c
int a = 5;
int b = 3;
int soma = a + b;
```

### Seleção

Permite tomar decisões com base em determinadas condições.

```c
if (media >= 6) {
    printf("Aprovado");
} else {
    printf("Reprovado");
}
```

### Repetição

Permite executar um conjunto de instruções repetidamente.

```c
for (int i = 1; i <= 5; i++) {
    printf("%d\n", i);
}
```

Essas estruturas constituem a base para a construção de algoritmos mais complexos.

## 5. O que são estruturas de dados?

Uma **estrutura de dados** é uma forma de organizar e armazenar informações, facilitando operações como inserção, remoção, busca e acesso aos elementos.

Imagine que precisamos armazenar as notas de cinco estudantes. Em vez de declarar cinco variáveis diferentes, podemos utilizar um vetor.

```c
float notas[5] = {8, 7.5, 9, 6, 8.5};
```

Cada elemento pode ser acessado por meio de seu índice.

```c
printf("%.1f", notas[0]);
```

Como os índices de um vetor em C começam em zero, essa instrução apresenta a primeira nota, cujo valor é 8.

### Principais estruturas de dados

| Estrutura | Característica | Aplicação |
| --- | --- | --- |
| Vetor | Acesso por índice | Notas de estudantes |
| Lista | Organização sequencial | Cadastro de tarefas |
| Pilha | Último a entrar, primeiro a sair | Desfazer operações |
| Fila | Primeiro a entrar, primeiro a sair | Atendimento |
| Árvore | Organização hierárquica | Diretórios de arquivos |

Cada estrutura possui características próprias e pode ser mais adequada para determinados problemas.

## 6. Relação entre algoritmos e estruturas de dados

Enquanto as estruturas de dados organizam as informações, os algoritmos determinam como essas informações serão manipuladas.

Por exemplo, podemos utilizar um vetor para armazenar números e um algoritmo para encontrar o maior elemento desse vetor.

```c
int numeros[] = {4, 9, 2, 7, 5};
int maior = numeros[0];

for (int i = 1; i < 5; i++) {
    if (numeros[i] > maior) {
        maior = numeros[i];
    }
}

printf("Maior: %d", maior);
```

O algoritmo percorre os elementos do vetor, atualizando o maior valor encontrado sempre que necessário.

Ao final da execução, o resultado será 9.

## 7. Eficiência dos algoritmos

Um mesmo problema pode ser resolvido por diferentes algoritmos. Entretanto, essas soluções podem apresentar custos diferentes de tempo e memória.

Considere a busca de um elemento em um vetor.

### Busca sequencial

Verifica os elementos individualmente até encontrar o valor desejado ou chegar ao final do vetor.

### Busca binária

Divide o espaço de busca aproximadamente pela metade a cada etapa. Para funcionar corretamente, exige que os elementos estejam ordenados.

| Algoritmo | Complexidade de tempo no pior caso |
| --- | --- |
| Busca sequencial | O(n) |
| Busca binária | O(log n) |

Essas notações serão estudadas com mais detalhes no tópico de análise de complexidade.

A escolha de um algoritmo adequado torna-se especialmente importante quando trabalhamos com grandes quantidades de dados.

## 8. O que estudaremos em AEDS I?

Ao longo da disciplina, estudaremos conceitos e técnicas fundamentais da computação.

### Recursividade

Técnica de resolução de problemas na qual uma função realiza chamadas a si mesma, diretamente ou indiretamente.

### Análise de complexidade

Estudo do crescimento do custo computacional dos algoritmos em relação ao tamanho da entrada.

### Tipos Abstratos de Dados (TADs)

Definição de dados e operações independentemente dos detalhes de implementação.

### Estruturas de dados lineares

Organização de elementos em estruturas como listas, pilhas e filas.

### Busca e ordenação

Algoritmos utilizados para localizar e organizar informações.

### Estruturas de dados hierárquicas

Organização de informações em estruturas como árvores.

## 9. Importância de AEDS I

O estudo de algoritmos e estruturas de dados é fundamental para diversas áreas da computação, como:

- Desenvolvimento de software.
- Bancos de dados.
- Inteligência artificial.
- Sistemas operacionais.
- Desenvolvimento de jogos.
- Processamento de grandes volumes de dados.

Compreender esses conceitos permite desenvolver soluções mais eficientes, organizadas e adequadas aos problemas encontrados na prática.

## Resumo

Neste tópico, aprendemos que:

- Algoritmos são sequências de instruções utilizadas para resolver problemas.
- Estruturas de dados organizam e armazenam informações.
- Algoritmos e estruturas de dados trabalham em conjunto.
- Diferentes soluções podem apresentar diferentes custos computacionais.
- A escolha adequada de algoritmos e estruturas de dados é fundamental para o desenvolvimento de programas eficientes.

A partir desses fundamentos, podemos avançar para o estudo da recursividade e dos demais conteúdos da disciplina.


## Exercícios de fixação

Teste seus conhecimentos sobre os conceitos introdutórios de algoritmos e estruturas de dados.

### Questão 1 — Conceito de algoritmo

```quiz
{
  "question": "Qual alternativa define corretamente um algoritmo?",
  "options": [
    { "text": "Uma linguagem de programação utilizada para desenvolver sistemas.", "correct": false },
    { "text": "Uma sequência finita e organizada de instruções para resolver um problema.", "correct": true },
    { "text": "Uma estrutura utilizada exclusivamente para armazenar dados.", "correct": false },
    { "text": "Um conjunto de instruções que deve ser executado infinitamente.", "correct": false }
  ],
  "correctFeedback": "Correto! Um algoritmo descreve uma sequência de instruções para solucionar um problema.",
  "incorrectFeedback": "Lembre-se de que um algoritmo representa os passos necessários para resolver um problema, independentemente da linguagem de programação."
}
```

### Questão 2 — Estruturas de dados

```quiz
{
  "question": "Qual estrutura de dados é mais adequada para representar uma fila de atendimento, em que a primeira pessoa a chegar deve ser a primeira atendida?",
  "options": [
    { "text": "Pilha.", "correct": false },
    { "text": "Árvore.", "correct": false },
    { "text": "Fila.", "correct": true },
    { "text": "Nenhuma estrutura de dados.", "correct": false }
  ],
  "correctFeedback": "Muito bem! A fila segue o princípio FIFO (First In, First Out), em que o primeiro elemento inserido é o primeiro a ser removido.",
  "incorrectFeedback": "Pense na estrutura que preserva a ordem de chegada dos elementos durante a remoção."
}
```

### Questão 3 — Eficiência dos algoritmos

```quiz
{
  "question": "Dois algoritmos diferentes podem resolver corretamente o mesmo problema. Por que é importante analisar a eficiência de cada um?",
  "options": [
    { "text": "Porque algoritmos diferentes podem apresentar custos distintos de tempo e memória.", "correct": true },
    { "text": "Porque apenas um algoritmo pode produzir uma resposta correta.", "correct": false },
    { "text": "Porque o algoritmo com mais linhas de código é sempre mais eficiente.", "correct": false },
    { "text": "Porque todos os algoritmos apresentam o mesmo desempenho.", "correct": false }
  ],
  "correctFeedback": "Excelente! Algoritmos que resolvem o mesmo problema podem apresentar diferentes custos computacionais.",
  "incorrectFeedback": "Considere que duas soluções corretas podem utilizar quantidades diferentes de tempo e memória para produzir o mesmo resultado."
}
```
