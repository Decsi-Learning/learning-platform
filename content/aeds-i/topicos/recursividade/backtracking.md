## Backtracking (retrocesso)

### Objetivos de aprendizagem

Ao final desta página, você deverá ser capaz de:

- Identificar escolhas, restrições, casos base e retrocesso.
- Explicar poda e distinguir poda de retrocesso.
- Decidir quando desmarcar posições visitadas.
- Rastrear uma busca com alternativas que falham e outras que levam à solução.

### Conceito

**Backtracking** explora possibilidades para encontrar soluções. O algoritmo escolhe uma opção, verifica se ela é válida e avança. Se o caminho não funcionar, desfaz a escolha e tenta outra.

### Etapas

1. Escolher uma possibilidade.
2. Verificar se respeita as restrições.
3. Avançar recursivamente, se válida.
4. Restaurar o estado ao retornar, quando necessário para explorar outra alternativa.

### Exemplo: caminho em uma grade

Considere `0` como espaço livre e `1` como parede. A busca tenta movimentos permitidos; se encontrar uma parede, sair da grade ou revisitar uma posição do caminho atual, interrompe aquele caminho.

```c
int buscar(int linha, int coluna) {
    if (fora_da_grade(linha, coluna) || parede(linha, coluna)) return 0;
    if (eh_destino(linha, coluna)) return 1;
    if (visitado[linha][coluna]) return 0;

    visitado[linha][coluna] = 1;
    if (buscar(linha - 1, coluna) || buscar(linha + 1, coluna) ||
        buscar(linha, coluna - 1) || buscar(linha, coluna + 1)) return 1;

    visitado[linha][coluna] = 0; // desfaz a escolha
    return 0;
}
```

As funções auxiliares e a matriz `visitado` devem ser definidas no programa.


### Poda: eliminar alternativas inviáveis

Poda é interromper antecipadamente um ramo que não pode produzir uma solução válida. No código acima, sair da grade, encontrar uma parede ou revisitar uma posição do caminho atual são condições que impedem a expansão daquele ramo.

Poda e retrocesso não são sinônimos: a poda evita explorar descendentes inviáveis; o retrocesso retorna à escolha anterior e permite tentar outra opção. Uma poda correta nunca elimina uma solução que ainda seria válida.

### Quando desmarcar visitado?

| Objetivo | Estratégia |
|---|---|
| Encontrar se existe caminho em uma grade estática | Uma busca em profundidade com marcação permanente é suficiente. |
| Enumerar todos os caminhos simples | Desmarcar ao sair de cada posição, para permitir seu uso em outro caminho. |
| Resolver problemas com restrições dependentes do caminho | Restaurar o estado da tentativa; a posição isolada pode não identificar todo o estado. |

No código apresentado, `visitado` representa o caminho da tentativa atual. Quando todas as alternativas falham, a posição é desmarcada. Ao encontrar uma solução, o retorno antecipado mantém as marcações do caminho encontrado. Para enumerar todas as soluções, registre cada solução e continue explorando, restaurando o estado inclusive após um sucesso.

### Exemplo com alternativas e retrocesso real

Considere S como início, D como destino, # como parede e . como espaço livre. A ordem das tentativas é cima, baixo, esquerda e direita.

```text
S . . #
. # . #
# # . D
```

1. Em S, a tentativa para cima sai da grade e é podada.
2. A tentativa para baixo chega a (1,0), um beco sem saída: acima está S, abaixo e à direita há paredes, à esquerda está fora da grade.
3. O algoritmo desmarca (1,0) e retorna a S.
4. A tentativa para a direita percorre (0,1), (0,2), (1,2), (2,2) e chega a D.

O primeiro caminho falha e o segundo funciona. É esse retorno a uma escolha anterior que caracteriza o retrocesso.

### Aplicações e custo

Backtracking é usado em labirintos, Sudoku, problema das N rainhas e geração de combinações. O custo pode ser exponencial quando há muitas alternativas. Para uma grade com V células livres, a busca com marcação permanente visita cada célula no máximo uma vez e custa O(V) em uma grade de quatro vizinhos; a enumeração de caminhos simples pode exigir tempo exponencial. A pilha e a matriz de marcação ocupam espaço O(V) se V representar o total de células da grade (incluindo paredes para a matriz).

## Simulador interativo

Avance pelos passos para acompanhar a execução.

```simulador
backtracking
```

### Teste rápido

```quiz
{
  "question": "Qual ação é essencial no backtracking quando uma tentativa falha?",
  "options": [
    { "text": "Manter todas as escolhas marcadas.", "correct": false },
    { "text": "Desfazer a escolha e explorar outra possibilidade.", "correct": true },
    { "text": "Ignorar todas as restrições.", "correct": false },
    { "text": "Reiniciar sempre o programa.", "correct": false }
  ],
  "correctFeedback": "Isso: desfazer permite testar outro caminho.",
  "incorrectFeedback": "Pense em como restaurar o estado antes de tentar uma alternativa."
}
```


### Mais questões de fixação

```quiz
{
  "question": "Quando um caminho não funciona, qual é a ação característica do backtracking?",
  "options": [
    {
      "text": "Desfazer a escolha e tentar outra possibilidade",
      "correct": true
    },
    {
      "text": "Continuar no mesmo caminho sem verificar",
      "correct": false
    },
    {
      "text": "Apagar todas as soluções anteriores",
      "correct": false
    }
  ],
  "correctFeedback": "Correto. O algoritmo restaura o estado e explora outra opção.",
  "incorrectFeedback": "Backtracking combina exploração com retrocesso quando um ramo falha."
}
```

```quiz
{
  "question": "Por que uma posição pode ser desmarcada como visitada ao retornar?",
  "options": [
    {
      "text": "Para permitir que outra tentativa explore um caminho diferente",
      "correct": true
    },
    {
      "text": "Para impedir que o algoritmo chegue ao destino",
      "correct": false
    },
    {
      "text": "Porque a posição deixa de existir na grade",
      "correct": false
    }
  ],
  "correctFeedback": "Isso! O estado é restaurado para explorar outro ramo.",
  "incorrectFeedback": "Quando a marcação representa o caminho atual, restaure-a ao retroceder."
}
```

