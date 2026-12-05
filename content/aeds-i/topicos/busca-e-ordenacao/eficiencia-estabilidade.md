## Objetivos de aprendizagem

Ao final deste tópico, você deverá ser capaz de:

* Identificar os critérios técnicos utilizados para comparar algoritmos de ordenação: **complexidade de tempo**, **uso de memória auxiliar (*in-place*)** e **estabilidade**.

* Diferenciar o custo de **comparações entre chaves** do custo de **movimentações (trocas/deslocamentos) de registros**.

* Compreender o conceito de **estabilidade** na ordenação e analisar por que algoritmos que realizam trocas distantes podem perder essa propriedade.

* Aplicar técnicas práticas em C (como desempate por chave secundária ou índice original) para preservar a ordem relativa em registros compostos.

## 1. Conexão com a Trilha: Onde Estamos?

No módulo anterior, vimos em **Busca Sequencial e Busca Binária** que ordenar uma coleção reduz o custo de consulta de $O(n)$ para $O(\log n)$, justificando o investimento na ordenação sempre que os dados forem pesquisados repetidas vezes.

Antes de implementarmos nosso primeiro algoritmo de ordenação, porém, precisamos responder a uma pergunta fundamental de projeto:

> **Como medir se um algoritmo de ordenação é realmente adequado para um problema — considerando não apenas a velocidade teórica, mas também o custo de copiar registros, o consumo de memória extra e a preservação da ordem entre elementos empatados?**

É exatamente esse conjunto de critérios (**comparações**, **movimentações**, **execução *in-place*** e **estabilidade**) que vamos formalizar agora, criando a régua técnica que guiará toda a trilha de ordenação.

## 2. Introdução

Na busca binária, vimos que dados ordenados reduzem drasticamente o tempo de consulta. No entanto, em aplicações reais, **ordenar** não é apenas colocar números em ordem crescente: frequentemente ordenamos coleções de registros estruturados (`struct`), contendo múltiplos campos (como matrícula, nota, data de nascimento, prioridade ou nome).

Quando vários algoritmos resolvem o mesmo problema de ordenação, como escolher o mais adequado? Em AEDS I, a decisão envolve equilibrar **tempo de execução**, **consumo de memória** e **preservação da ordem relativa** dos dados.

## 3. Conceito principal

### 3.1 Métricas de Eficiência: Comparações, Movimentações e Memória

Ao avaliar um algoritmo de ordenação sobre uma entrada de $n$ elementos, observamos três grandezas principais:

* **Número de comparações ($C(n)$):** quantas vezes duas chaves são comparadas (por exemplo, `V[i] > V[j]`). Quando a comparação envolve chaves compostas ou cadeias de caracteres longas, o número de comparações pesa diretamente no tempo total.

* **Número de movimentações ($M(n)$):** quantas vezes elementos são copiados, deslocados ou trocados de posição no vetor. Se cada posição de $V$ armazena uma `struct` volumosa (com dezenas ou centenas de bytes), copiar registros repetidamente torna-se mais custoso do que comparar chaves.

* **Uso de memória auxiliar (*In-Place*):** dizemos que um algoritmo é ***in-place*** (no próprio local) quando reorganiza os elementos usando apenas espaço extra constante $O(1)$ além do vetor de entrada — ou $O(\log n)$ reservado à pilha de chamadas recursivas —, sem alocar um segundo vetor de tamanho proporcional a $n$.

> **Regra fundamental:** um algoritmo rápido em tempo assintótico pode não ser a única escolha se exigir um vetor auxiliar $O(n)$ em ambientes com memória restrita, ou se alterar a ordem de registros empatados quando isso importa para o domínio do problema.

### 3.2 Estabilidade na Ordenação

Um algoritmo de ordenação é **estável** quando **preserva a ordem relativa original** entre elementos que possuem chaves iguais.

Se dois elementos $A$ e $B$ satisfazem $\text{chave}(A) = \text{chave}(B)$ e $A$ ocorre antes de $B$ na sequência de entrada, um algoritmo estável garante que $A$ continuará antes de $B$ na sequência ordenada.

* **Quando a estabilidade importa:** em ordenações em múltiplas etapas ou sobre registros com múltiplos campos. Por exemplo: ordenar uma lista de inscrições por **curso** mantendo quem se inscreveu primeiro, ou ordenar registros já ordenados por **nome** agora por **nota**, preservando a ordem alfabética dentro de cada faixa de nota.

* **Quando a estabilidade não altera o resultado:** quando ordenamos chaves primitivas (como inteiros simples sem dados associados) ou quando cada elemento possui uma chave única (como um CPF ou matrícula sem empates).

## 4. Exemplo

Considere um vetor de registros de alunos já ordenado alfabeticamente por **nome**, que será ordenado em ordem decrescente pela **nota**:

```text
Entrada (ordenada por Nome):
  0: ("Ana",    nota = 8.5)
  1: ("Bruno",  nota = 9.0)
  2: ("Carlos", nota = 8.5)
  3: ("Diana",  nota = 7.0)

Ordenação ESTÁVEL por nota (decrescente):
  0: ("Bruno",  nota = 9.0)
  1: ("Ana",    nota = 8.5)   <-- "Ana" continua antes de "Carlos"
  2: ("Carlos", nota = 8.5)
  3: ("Diana",  nota = 7.0)

Ordenação INSTÁVEL por nota (decrescente):
  0: ("Bruno",  nota = 9.0)
  1: ("Carlos", nota = 8.5)   <-- "Carlos" passou na frente de "Ana"
  2: ("Ana",    nota = 8.5)
  3: ("Diana",  nota = 7.0)
```

### 4.1 Por que trocas distantes podem quebrar a estabilidade?

Algoritmos que movimentam elementos apenas entre posições adjacentes ou intercalam sequências respeitando a ordem da esquerda tendem a preservar empates. Já algoritmos que efetuam **trocas de longa distância** (movendo um elemento de uma ponta a outra do vetor em um único passo) podem saltar sobre um registro de chave igual e inverter a ordem relativa original.

### 4.2 Implementação em C: Garantindo Estabilidade em Critérios Compostos

Em C, mesmo ao utilizar um algoritmo intrinsecamente instável (como os métodos avançados que veremos adiante), podemos obter um resultado estável incorporando a **posição original** (ou um critério de desempate explícito) na função de comparação:

```c
#include <stdio.h>
#include <stdlib.h>

typedef struct {
    char nome[40];
    float nota;
    int ordem_original;
} RegistroAluno;

/*
 * Assinatura compatível com qsort (<stdlib.h>).
 * Retorna valor < 0 se 'a' deve vir antes de 'b',
 * > 0 se 'b' deve vir antes de 'a', e 0 se equivalentes.
 * Prioridade 1: maior nota primeiro.
 * Prioridade 2 (desempate): menor ordem_original primeiro (estabilidade).
 */
int comparar_por_nota_estavel(const void *p1, const void *p2) {
    const RegistroAluno *a = (const RegistroAluno *)p1;
    const RegistroAluno *b = (const RegistroAluno *)p2;

    if (a->nota > b->nota) return -1;
    if (a->nota < b->nota) return 1;
    if (a->ordem_original < b->ordem_original) return -1;
    if (a->ordem_original > b->ordem_original) return 1;
    return 0;
}

void exibir_alunos(const RegistroAluno V[], int n) {
    for (int i = 0; i < n; i++) {
        printf("%d. %-8s | Nota: %.1f | Origem: %d\n",
               i + 1, V[i].nome, V[i].nota, V[i].ordem_original);
    }
}

int main(void) {
    RegistroAluno turma[4] = {
        {"Ana",    8.5f, 0},
        {"Bruno",  9.0f, 1},
        {"Carlos", 8.5f, 2},
        {"Diana",  7.0f, 3}
    };
    int n = (int)(sizeof(turma) / sizeof(turma[0]));

    printf("Antes da ordenacao (por nome):\n");
    exibir_alunos(turma, n);

    // Mesmo que qsort nao garanta estabilidade por padrao, o desempate preserva Ana antes de Carlos
    qsort(turma, (size_t)n, sizeof(RegistroAluno), comparar_por_nota_estavel);

    printf("\nDepois da ordenacao estavel (por nota decrescente):\n");
    exibir_alunos(turma, n);
    return 0;
}
```

## 5. Comparação e complexidade

A tabela abaixo resume como os critérios de análise se aplicam às famílias de algoritmos de ordenação da disciplina (incluindo os métodos elementares vistos na base da trilha e os algoritmos avançados que estudaremos a seguir):

| Algoritmo | Pior Caso | Caso Médio | Espaço Extra | Estável? | Observação de Uso |
|:--|:--|:--|:--|:--|:--|
| Métodos elementares (*Bubble / Selection / Insertion*) | $O(n^2)$ | $O(n^2)$ | $O(1)$ | Varia* | Adequados para vetores pequenos ou quase ordenados (*Insertion*) |
| **Shellsort** | Depende do *gap* | Depende do *gap* | $O(1)$ | Não | Melhora o *Insertion* com saltos; simples e *in-place* |
| **Quicksort** | $O(n^2)$ | $O(n \log n)$ | $O(\log n)$ | Não | Muito rápido na prática; exige cuidado com escolha do pivô |
| **Mergesort** | $O(n \log n)$ | $O(n \log n)$ | $O(n)$ | Sim | Tempo garantido $O(n \log n)$ e estável; custa memória auxiliar |
| **Heapsort** | $O(n \log n)$ | $O(n \log n)$ | $O(1)$ | Não | Garante $O(n \log n)$ *in-place* sem vetor auxiliar $O(n)$ |

*\*Na base elementar, Insertion Sort e Bubble Sort (com troca apenas quando estritamente maior) são estáveis, enquanto Selection Sort padrão é instável.*

## 6. Teste de conhecimento

```quiz
{
  "question": "O que significa dizer que um algoritmo de ordenação é ESTÁVEL?",
  "options": [
    { "text": "Ele mantém a mesma complexidade de tempo em todos os casos de entrada.", "correct": false },
    { "text": "Ele preserva a ordem relativa original entre elementos que possuem chaves iguais.", "correct": true },
    { "text": "Ele ordena os dados sem utilizar nenhuma memória auxiliar além do vetor original.", "correct": false }
  ],
  "correctFeedback": "Correto! A estabilidade garante que, na presença de chaves empatadas, a ordem anterior entre esses registros não seja alterada.",
  "incorrectFeedback": "Lembre-se de o que acontece quando dois elementos têm a mesma chave de ordenação: a estabilidade protege a ordem relativa entre eles."
}
```

```quiz
{
  "question": "Qual critério caracteriza um algoritmo como IN-PLACE?",
  "options": [
    { "text": "Exigir memória auxiliar proporcional ao tamanho n do vetor para intercalar metades.", "correct": false },
    { "text": "Realizar a ordenação diretamente na estrutura de entrada usando apenas espaço extra constante O(1) (ou O(log n) da pilha de recursão).", "correct": true },
    { "text": "Não realizar nenhuma movimentação de elementos durante a execução.", "correct": false }
  ],
  "correctFeedback": "Exato! Um algoritmo in-place evita alocar estruturas auxiliares de tamanho O(n), operando no próprio espaço do vetor.",
  "incorrectFeedback": "Avalie o consumo de memória extra em relação ao tamanho n do vetor de entrada."
}
```

```quiz
{
  "question": "Em um sistema que ordena uma lista de pedidos primeiro pela data de chegada e, em seguida, pelo status de prioridade, por que a estabilidade é relevante?",
  "options": [
    { "text": "Porque sem estabilidade, pedidos com o mesmo status de prioridade podem ter a ordem de chegada (antiguidade) embaralhada.", "correct": true },
    { "text": "Porque a estabilidade transforma qualquer algoritmo de complexidade O(n²) em O(log n).", "correct": false },
    { "text": "Porque a estabilidade impede que haja dois pedidos com o mesmo status de prioridade.", "correct": false }
  ],
  "correctFeedback": "Correto! Preservar a ordem relativa nos empates mantém o critério de desempate natural dado pela ordem anterior (data de chegada).",
  "incorrectFeedback": "Pense no que ocorre com dois pedidos que compartilham o mesmo status de prioridade quando o vetor já estava ordenado por data."
}
```
---

## 7. Ponte para o Próximo Módulo da Trilha

Neste módulo, definimos os critérios técnicos para avaliar algoritmos de ordenação: **comparações**, **movimentações**, **uso de memória auxiliar (*in-place*)** e **estabilidade**.

Agora que temos a régua de análise pronta, surge a pergunta prática inicial da trilha:

- **Como construir nosso primeiro algoritmo de ordenação *in-place* e estável partindo da ideia mais simples possível — comparar apenas pares de elementos vizinhos e trocá-los quando estiverem fora de ordem?**
- **Quantas comparações e trocas essa simplicidade custa no melhor, no médio e no pior caso?**

É exatamente por esse ponto de partida que iniciaremos o estudo dos métodos elementares:

> **Próximo Módulo 🔜:** **Bubble Sort** — ordenação por trocas adjacentes, critério de parada antecipada (`trocou`) e análise do primeiro algoritmo quadrático!