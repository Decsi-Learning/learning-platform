## Objetivos de aprendizagem

Ao final deste tópico, você deverá ser capaz de:

- **Revisar** e consolidar os conceitos de função de dispersão, tratamento de colisões, eficiência e aplicações de tabelas hash.
- **Identificar** eventuais lacunas nos conceitos estudados por meio das dicas com retorno direto ao tópico correspondente.
- **Resolver** corretamente questões conceituais e numéricas sobre toda a trilha de Tabelas Hash.

## Como este tópico se liga à trilha

Esta página reúne questões sobre todo o percurso de **Tabelas Hash**, retoma fundamentos de complexidade e estruturas de dados de AEDS I e prepara para o fechamento na página de slides e revisão.

1. [Função de dispersão](../../../../topico.html?trilha=aeds-ii&id=hash&pagina=funcao-dispersao)
2. [Tratamento de colisões](../../../../topico.html?trilha=aeds-ii&id=hash&pagina=tratamento-colisoes)
3. [Eficiência de tabelas hash](../../../../topico.html?trilha=aeds-ii&id=hash&pagina=eficiencia)
4. [Exemplos e aplicações](../../../../topico.html?trilha=aeds-ii&id=hash&pagina=exemplos-aplicacoes)
5. **Exercícios** *(você está aqui)*
6. [Slides e revisão](../../../../topico.html?trilha=aeds-ii&id=hash&pagina=slides-revisao)

| Conteúdo relacionado | Trilha | Como se conecta a esta página |
|:---|:---|:---|
| [Função de dispersão](../../../../topico.html?trilha=aeds-ii&id=hash&pagina=funcao-dispersao) | AEDS II · Hash | Questões 1 e 2: método da divisão e escolha de $m$ primo |
| [Tratamento de colisões](../../../../topico.html?trilha=aeds-ii&id=hash&pagina=tratamento-colisoes) | AEDS II · Hash | Questões 3 a 5: inevitabilidade de colisões, sondagem linear e hash duplo |
| [Eficiência de tabelas hash](../../../../topico.html?trilha=aeds-ii&id=hash&pagina=eficiencia) | AEDS II · Hash | Questões 6 a 8: fator de carga $\alpha$, sondagens esperadas e rehashing |
| [Exemplos e aplicações](../../../../topico.html?trilha=aeds-ii&id=hash&pagina=exemplos-aplicacoes) | AEDS II · Hash | Questões 9 e 10: distribuição de carga e diferença para hash criptográfico |
| [Análise Assintótica](../../../../topico.html?trilha=aeds-i&id=analise-de-complexidade&pagina=analise-assintotica) e [Implementação e Complexidade dos TADs](../../../../topico.html?trilha=aeds-i&id=tipos-abstratos-de-dados&pagina=implementacao-e-complexidade-tads) | AEDS I | Pré-requisitos úteis para interpretar os custos médios, piores casos e escolhas de estrutura |

---

## Como funciona

As 10 questões abaixo cobrem os quatro tópicos da trilha: função de dispersão, tratamento de colisões, eficiência e aplicações.

1. Marque uma alternativa em cada questão e clique em **Conferir resposta** para ver o feedback imediato e a dica de revisão.
2. Você pode tentar novamente quantas vezes quiser em cada questão.
3. Assim que selecionar uma alternativa em todas as 10 questões, o botão para avançar para **Slides e revisão** é liberado automaticamente (não é necessário acertar todas para prosseguir).

> **Dica:** se tiver dúvida em alguma questão, use a calculadora de apoio abaixo ou os links da tabela no topo da página para revisar a teoria.

---

## Resumo

- **Função de dispersão:** mapeia chaves para índices de $0$ a $m - 1$ de forma determinística, rápida e uniforme.
- **Tratamento de colisões:** escolhe entre encadeamento separado (listas) ou endereçamento aberto (sondagens e marcador de remoção).
- **Eficiência:** acompanha o fator de carga $\alpha$ e aplica rehashing para manter tempo médio $O(1)$.
- **Aplicações:** sustenta dicionários, caches, índices e sistemas distribuídos, com objetivos distintos do hash criptográfico.

## Teste de conhecimento

```hash-apoio
{ "title": "Calculadora e fórmulas de apoio" }
```

### Questão 1 — Método da divisão

```quiz
{
  "question": "Usando o método da divisão com m = 13, qual é o índice da chave 47?",
  "options": [
    { "text": "3", "correct": false },
    { "text": "8", "correct": true },
    { "text": "13", "correct": false },
    { "text": "34", "correct": false }
  ],
  "correctFeedback": "Correto! h(47) = 47 mod 13 = 8, pois 47 = 3 · 13 + 8.",
  "incorrectFeedback": "Incorreto. Revise Função de dispersão · Métodos clássicos: calcule o resto da divisão inteira de 47 por 13."
}
```

### Questão 2 — Escolha de m primo

```quiz
{
  "question": "Por que se recomenda que m seja um número primo no método da divisão?",
  "options": [
    { "text": "Para que a tabela caiba na memória", "correct": false },
    { "text": "Para que a sondagem seja sempre linear", "correct": false },
    { "text": "Para que a função deixe de ser determinística", "correct": false },
    { "text": "Para reduzir padrões na distribuição, evitando que chaves com fatores em comum com m se agrupem", "correct": true }
  ],
  "correctFeedback": "Correto! Escolher m primo (longe de potências de 2) evita que padrões nas chaves concentrem restos nos mesmos índices.",
  "incorrectFeedback": "Incorreto. Revise Função de dispersão · Métodos clássicos e pense no que acontece com múltiplos de 10 quando m = 10."
}
```

### Questão 3 — Inevitabilidade das colisões

```quiz
{
  "question": "Por que colisões são inevitáveis em uma tabela hash?",
  "options": [
    { "text": "Porque o universo de chaves possíveis é muito maior que o número de posições m", "correct": true },
    { "text": "Porque a função de dispersão é aleatória", "correct": false },
    { "text": "Porque o vetor nunca é grande o bastante para uma chave", "correct": false },
    { "text": "Porque o encadeamento exige colisões para funcionar", "correct": false }
  ],
  "correctFeedback": "Correto! Pelo princípio da casa dos pombos, como o universo U de chaves é muito maior que m, sempre existirão chaves diferentes com o mesmo índice.",
  "incorrectFeedback": "Incorreto. Revise Tratamento de colisões · O que é uma colisão (princípio da casa dos pombos)."
}
```

### Questão 4 — Sondagem linear

```quiz
{
  "question": "Qual problema é típico da sondagem linear?",
  "options": [
    { "text": "A necessidade de uma segunda função hash", "correct": false },
    { "text": "A impossibilidade de inserir chaves repetidas", "correct": false },
    { "text": "O agrupamento primário: blocos contíguos de posições ocupadas que crescem e atraem novas chaves", "correct": true },
    { "text": "O uso obrigatório de listas encadeadas", "correct": false }
  ],
  "correctFeedback": "Correto! Ao testar sempre a posição seguinte (+1), a sondagem linear forma blocos contíguos cada vez maiores (agrupamento primário).",
  "incorrectFeedback": "Incorreto. Revise Tratamento de colisões · Endereçamento aberto (Sondagem linear)."
}
```

### Questão 5 — Hash duplo

```quiz
{
  "question": "No hash duplo, h(k, i) = (h₁(k) + i·h₂(k)) mod m. Qual condição h₂(k) precisa respeitar?",
  "options": [
    { "text": "Pode valer 0 quando a tabela está vazia", "correct": false },
    { "text": "Nunca deve ser 0 e deve ser coprimo com m", "correct": true },
    { "text": "Deve ser sempre igual a h₁(k)", "correct": false },
    { "text": "Deve ser par", "correct": false }
  ],
  "correctFeedback": "Correto! Se h₂(k) fosse 0, a sondagem ficaria presa no mesmo índice; ser coprimo com m garante que todas as m posições possam ser visitadas.",
  "incorrectFeedback": "Incorreto. Revise Tratamento de colisões · Endereçamento aberto (Hash duplo)."
}
```

### Questão 6 — Fator de carga

```quiz
{
  "question": "Uma tabela tem m = 20 posições e armazena n = 15 elementos. Qual é o fator de carga α?",
  "options": [
    { "text": "1,33", "correct": false },
    { "text": "5", "correct": false },
    { "text": "0,25", "correct": false },
    { "text": "0,75", "correct": true }
  ],
  "correctFeedback": "Correto! O fator de carga é α = n / m = 15 / 20 = 0,75.",
  "incorrectFeedback": "Incorreto. Revise Eficiência de tabelas hash · Fator de carga: aplique α = n / m."
}
```

### Questão 7 — Sondagens esperadas no endereçamento aberto

```quiz
{
  "question": "Em endereçamento aberto com hashing uniforme e α = 0,75, quantas sondagens são esperadas, em média, em uma busca sem sucesso?",
  "options": [
    { "text": "4", "correct": true },
    { "text": "3", "correct": false },
    { "text": "1,33", "correct": false },
    { "text": "75", "correct": false }
  ],
  "correctFeedback": "Correto! O número esperado é 1 / (1 − α) = 1 / (1 − 0,75) = 1 / 0,25 = 4.",
  "incorrectFeedback": "Incorreto. Revise Eficiência de tabelas hash · Análise com endereçamento aberto: use 1 / (1 − α)."
}
```

### Questão 8 — Rehashing

```quiz
{
  "question": "Ao redimensionar a tabela, por que cada elemento precisa ser reinserido com a função hash?",
  "options": [
    { "text": "Para eliminar todas as colisões da tabela", "correct": false },
    { "text": "Porque o vetor antigo é apagado automaticamente", "correct": false },
    { "text": "Porque o índice h(k) mod m depende de m e muda quando m muda", "correct": true },
    { "text": "Para ordenar as chaves", "correct": false }
  ],
  "correctFeedback": "Correto! Como o índice calculado depende de m (por exemplo, k mod m), alterar o tamanho da tabela muda a posição onde cada chave será procurada.",
  "incorrectFeedback": "Incorreto. Revise Eficiência de tabelas hash · Rehashing."
}
```

### Questão 9 — Distribuição de carga e hashing consistente

```quiz
{
  "question": "Um sistema distribuído escolhe o servidor de cada dado por hash(chave) mod N. O que acontece quando N muda?",
  "options": [
    { "text": "Nenhuma chave muda de servidor", "correct": false },
    { "text": "Só as chaves do servidor novo mudam", "correct": false },
    { "text": "Os servidores antigos deixam de ser usados", "correct": false },
    { "text": "Quase todas as chaves passam a ter outro servidor, e por isso se usa o hashing consistente", "correct": true }
  ],
  "correctFeedback": "Correto! Mudar N em mod N remapeia quase todas as chaves; o hashing consistente reduz o remanejamento para apenas uma pequena fração.",
  "incorrectFeedback": "Incorreto. Revise Exemplos e aplicações · Casos de uso reais (Distribuição de carga)."
}
```

### Questão 10 — Hash criptográfico vs. hash de tabela

```quiz
{
  "question": "Uma equipe vai armazenar senhas de usuários. Qual abordagem é apropriada?",
  "options": [
    { "text": "Uma função de hash criptográfica lenta, como o bcrypt, projetada para segurança", "correct": true },
    { "text": "A função polinomial ×31, por ser rápida", "correct": false },
    { "text": "A soma dos códigos dos caracteres", "correct": false },
    { "text": "O resto da divisão k mod m", "correct": false }
  ],
  "correctFeedback": "Correto! Senhas exigem funções criptográficas lentas e irreversíveis (como bcrypt), enquanto funções de tabelas hash priorizam apenas velocidade e dispersão.",
  "incorrectFeedback": "Incorreto. Revise Exemplos e aplicações · Atenção: hash de tabela não é hash criptográfico."
}
```
