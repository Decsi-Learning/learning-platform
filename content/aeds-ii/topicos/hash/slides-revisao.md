## Objetivos de aprendizagem

Ao final deste tópico, você deverá ser capaz de:

- **Revisar** de forma integrada toda a unidade de Tabelas Hash por meio da aula narrada interativa e dos slides de resumo.
- **Conectar** função de dispersão, tratamento de colisões, fator de carga $\alpha$, rehashing e implementações em C em uma visão única.
- **Reconhecer** rapidamente quando Tabelas Hash são a melhor escolha e quando árvores balanceadas ou Tries são mais adequadas.
- **Consolidar** os conceitos-chave antes de avançar para o próximo tópico de AEDS II.

## Como este tópico se liga à trilha

Esta página encerra a unidade de **Tabelas Hash** em AEDS II, reunindo a aula narrada completa, os slides simplificados de revisão e as referências bibliográficas de todo o percurso.

1. [Função de dispersão](../../../../topico.html?trilha=aeds-ii&id=hash&pagina=funcao-dispersao)
2. [Tratamento de colisões](../../../../topico.html?trilha=aeds-ii&id=hash&pagina=tratamento-colisoes)
3. [Eficiência de tabelas hash](../../../../topico.html?trilha=aeds-ii&id=hash&pagina=eficiencia)
4. [Exemplos e aplicações](../../../../topico.html?trilha=aeds-ii&id=hash&pagina=exemplos-aplicacoes)
5. [Exercícios](../../../../topico.html?trilha=aeds-ii&id=hash&pagina=exercicios)
6. **Slides e revisão** *(você está aqui)*

| Conteúdo relacionado | Trilha | Como se conecta a esta página |
|:---|:---|:---|
| [Função de dispersão](../../../../topico.html?trilha=aeds-ii&id=hash&pagina=funcao-dispersao) e [Tratamento de colisões](../../../../topico.html?trilha=aeds-ii&id=hash&pagina=tratamento-colisoes) | AEDS II · Hash | Base conceitual e arquitetural sintetizada nos módulos 1 a 4 da aula narrada |
| [Eficiência de tabelas hash](../../../../topico.html?trilha=aeds-ii&id=hash&pagina=eficiencia) e [Exemplos e aplicações](../../../../topico.html?trilha=aeds-ii&id=hash&pagina=exemplos-aplicacoes) | AEDS II · Hash | Análise de $\alpha$, rehashing, simulador e casos reais revisados nos módulos 5 e 6 |
| [Exercícios](../../../../topico.html?trilha=aeds-ii&id=hash&pagina=exercicios) | AEDS II · Hash | Retorne às 10 questões sempre que identificar algum ponto para reforçar na revisão |
| [Árvore Trie](../../../../topico.html?trilha=aeds-ii&id=arvores-avancadas&pagina=arvore-trie) e [Árvores Vermelho e Preto](../../../../topico.html?trilha=aeds-i&id=estruturas-dados-hierarquicas&pagina=arvores-vermelho-preto) | AEDS I e II | Alternativas complementares quando o problema exige ordem, prefixos ou busca por intervalo |

---

## Aula narrada — Tabelas Hash

Assista à aula narrada completa da unidade (22 slides interativos com narração, avatar ao vivo, código em C, simulador de fator de carga e cartões de revisão).

```video
{ "title": "Tabelas Hash — Aula narrada", "url": null }
```

## Slides de resumo

Use os botões ou as setas do teclado para revisar rapidamente toda a matéria da unidade em formato simplificado.

```slides
{
  "slides": [
    {
      "title": "1. O que é uma Tabela Hash?",
      "bullets": [
        "Associa chaves a valores em um vetor de tamanho m.",
        "Usa uma função de dispersão h(k) para calcular o índice diretamente.",
        "Permite inserção, busca e remoção em tempo médio O(1)."
      ]
    },
    {
      "title": "2. Propriedades de uma boa função h(k)",
      "bullets": [
        "Determinística: a mesma chave sempre gera o mesmo índice.",
        "Eficiente: calculada em O(1) ou proporcional ao tamanho da chave.",
        "Uniforme e dispersora: espalha bem chaves parecidas pelas m posições."
      ]
    },
    {
      "title": "3. Métodos clássicos de dispersão",
      "bullets": [
        "Divisão: h(k) = k mod m (prefira m primo longe de potências de 2).",
        "Multiplicação: ⌊m · (k·A mod 1)⌋ com A ≈ 0,618 (permite m potência de 2).",
        "Strings: hash polinomial (base 31) faz a posição de cada letra importar."
      ]
    },
    {
      "title": "4. Por que colisões são inevitáveis?",
      "bullets": [
        "Colisão: k₁ ≠ k₂ com h(k₁) = h(k₂).",
        "Casa dos pombos: o universo de chaves U é muito maior que m.",
        "Paradoxo do aniversário: 23 chaves em 365 posições já passam de 50%."
      ]
    },
    {
      "title": "5. Encadeamento separado",
      "bullets": [
        "Cada posição do vetor guarda uma lista encadeada de chaves.",
        "Remoção direta, degradação suave e aceita fator de carga α > 1.",
        "Desvantagem: memória extra para ponteiros e menor localidade de cache."
      ]
    },
    {
      "title": "6. Endereçamento aberto e sondagens",
      "bullets": [
        "Todos os elementos ficam dentro do próprio vetor (α ≤ 1, melhor cache).",
        "Linear (+i): simples, mas causa agrupamento primário.",
        "Quadrática (+c₁i + c₂i²): agrupamento secundário. Hash duplo (+i·h₂): h₂ ≠ 0 coprimo com m."
      ]
    },
    {
      "title": "7. Remoção no endereçamento aberto (tombstone)",
      "bullets": [
        "Nunca apenas esvazie a posição para LIVRE ao remover.",
        "Esvaziar quebraria a sequência de sondagem e esconderia chaves seguintes.",
        "Marque como REMOVIDO (tombstone): a busca atravessa e a inserção reutiliza."
      ]
    },
    {
      "title": "8. Fator de carga α e eficiência",
      "bullets": [
        "Fator de carga: α = n / m (elementos armazenados ÷ tamanho da tabela).",
        "Encadeamento: busca média em Θ(1 + α).",
        "Aberto sem sucesso: 1 / (1 − α) — explode perto de 1; mantenha α entre 0,5 e 0,7."
      ]
    },
    {
      "title": "9. Rehashing e pior caso",
      "bullets": [
        "Quando α passa do limite (ex.: 0,75), dobra-se m e reinserem-se todas as chaves.",
        "Cada rehashing custa O(n), mas ocorre raramente → O(1) amortizado.",
        "Pior caso O(n): mitigado por boa hash, m primo, rehashing e hash randomizado."
      ]
    },
    {
      "title": "10. Implementação defensiva em C",
      "bullets": [
        "Divisão com negativos: int r = k % m; return r < 0 ? r + m : r;.",
        "Encadeamento: calloc(m, sizeof(No *)) inicia todos os baldes em NULL.",
        "Sondagem: use enum { LIVRE, OCUPADO, REMOVIDO } e laço limitado por i < m."
      ]
    },
    {
      "title": "11. Aplicações reais vs. hash criptográfico",
      "bullets": [
        "Usos: dict/HashMap, caches (Redis), contagem, tabela de símbolos, hash join e carga distribuída.",
        "Hash de tabela prioriza velocidade e distribuição uniforme.",
        "Hash criptográfico (SHA-256, bcrypt) prioriza segurança e é propositalmente lento."
      ]
    },
    {
      "title": "12. Quando usar e quando evitar",
      "bullets": [
        "Use hash para: busca, inserção e remoção rápidas por igualdade exata de chave.",
        "Evite hash para: percurso ordenado, mínimo/máximo, sucessor ou busca por intervalo.",
        "Para consultas ordenadas ou por prefixo, prefira Árvores Balanceadas, B+ ou Trie."
      ]
    }
  ]
}
```

## Conteúdos abordados

- Função de dispersão (divisão, multiplicação e hash polinomial para strings)
- Tratamento de colisões (encadeamento separado, sondagens e marcador *tombstone*)
- Eficiência, fator de carga $\alpha$, rehashing e mitigação do pior caso
- Implementação em C, aplicações reais e contraste com hash criptográfico

## Referências

- CORMEN, T. H.; LEISERSON, C. E.; RIVEST, R. L.; STEIN, C. *Algoritmos: Teoria e Prática*. Elsevier / GEN LTC. Assuntos: tabelas de dispersão, funções hash (divisão e multiplicação), encadeamento, endereçamento aberto e análise sob hashing uniforme.
- SEDGEWICK, R.; WAYNE, K. *Algorithms*, 4ª ed., Addison-Wesley. Assuntos: hashing modular, hash polinomial para strings, encadeamento separado, sondagem linear e redimensionamento dinâmico.
- ZIVIANI, N. *Projeto de Algoritmos com Implementações em Pascal e C*. Cengage Learning. Assuntos: tabelas de dispersão em C, estruturas de nós e tratamento de colisões.

---

## Resumo

- **Função + Colisão + $\alpha$:** uma boa função de dispersão, a estratégia certa (encadeamento ou sondagem com *tombstone*) e o rehashing mantêm o tempo médio em $O(1)$.
- **Escolha consciente:** tabelas hash são ideais para acesso exato por chave; para ordem ou intervalos, prefira árvores balanceadas ou Tries.
- Use esta página junto com os [Exercícios](../../../../topico.html?trilha=aeds-ii&id=hash&pagina=exercicios) e os [laboratórios interativos](../../../../topico.html?trilha=aeds-ii&id=hash&pagina=exemplos-aplicacoes) para fechar sua revisão.
