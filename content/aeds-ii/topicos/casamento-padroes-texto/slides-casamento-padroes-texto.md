# Slides — Casamento de padrões em texto

Esta apresentação reúne os conteúdos estudados neste tópico.

## Slides

Use os botões ou as setas do teclado para passar os slides.

```slides
{
  "slides": [
    { "title": "O problema", "bullets": ["Achar todas as posições do padrão P (tamanho m) no texto T (tamanho n).", "Aparece em busca de texto, antivírus, DNA.", "Meta: poucas comparações e poucos alinhamentos."] },
    { "title": "Força bruta", "bullets": ["Testa todos os alinhamentos, da esquerda para a direita.", "Esquece o que viu depois de um erro.", "Pior caso O(n · m); sem pré-processamento."] },
    { "title": "Shift-And", "bullets": ["Vetor de bits R: bit i = 1 se P[0..i] casa com o fim do que foi lido.", "R = ((R >> 1) OU 10...0) E M[c].", "Último bit 1 = ocorrência.", "Ótimo para m pequeno; aceita classes de caracteres."] },
    { "title": "Boyer-Moore: a ideia", "bullets": ["Compara da direita para a esquerda.", "Em um erro, desloca o máximo possível.", "Dois critérios: caractere ruim e sufixo bom."] },
    { "title": "Boyer-Moore: regras", "bullets": ["Caractere ruim: alinha a última ocorrência do caractere do texto em P.", "Sufixo bom: alinha outra ocorrência do sufixo que casou.", "O deslocamento é o maior dos dois."] },
    { "title": "Horspool (BMH)", "bullets": ["Só uma tabela, d[c].", "Olha o caractere do texto alinhado com o fim do padrão.", "d[c] = m - 1 - última posição de c em P[0..m-2].", "Simples e rápido na prática."] },
    { "title": "KMP: a ideia", "bullets": ["O ponteiro do texto nunca volta.", "Após um erro, reaproveita o que já casou.", "Usa a função de falha π."] },
    { "title": "A função de falha π", "bullets": ["π[i] = maior prefixo próprio de P[0..i] que também é sufixo.", "Erro com q casados: q passa a ser π[q-1].", "Tempo total O(n + m)."] },
    { "title": "Comparando", "bullets": ["Força bruta: simples, O(n · m).", "KMP: O(n + m) garantido.", "BM e BMH: muitas vezes sublinear.", "Shift-And: bits, flexível."] },
    { "title": "Qual escolher?", "bullets": ["Padrão curto e texto pequeno: força bruta basta.", "Texto grande e padrão comprido: BMH ou Boyer-Moore.", "Dados em fluxo ou tempo garantido: KMP ou Shift-And.", "Classes de caracteres: Shift-And."] }
  ]
}
```

## Vídeo explicativo

```video
{ "title": "Casamento de padrões em texto", "url": null }
```

## Conteúdos abordados

- O problema e a força bruta
- Shift-And
- Boyer-Moore e Horspool
- Knuth-Morris-Pratt (KMP)
- Comparando os algoritmos

## Referências

- CORMEN, T. H.; LEISERSON, C. E.; RIVEST, R. L.; STEIN, C. *Introduction to Algorithms*, 3ª ed., MIT Press. Assunto: capítulo sobre casamento de cadeias (*string matching*): algoritmo ingênuo (força bruta) e Knuth-Morris-Pratt com a função prefixo.
- ZIVIANI, N. *Projeto de Algoritmos*, 2ª ed., Thomson Pioneira. Assunto: capítulo de processamento de cadeias de caracteres / casamento de cadeias: força bruta, Shift-And, Boyer-Moore, Boyer-Moore-Horspool e KMP.
- RIBEIRO-NETO, B.; BAEZA-YATES, R. *Modern Information Retrieval*, 2ª ed., ACM Press Books (bibliografia complementar). Assunto: busca sequencial de padrões em texto (Horspool, Shift-And, Boyer-Moore, KMP).
- LEVITIN, A. *Introduction to the Design and Analysis of Algorithms*, 3ª ed., Addison-Wesley (bibliografia complementar). Assunto: casamento de cadeias por força bruta, Horspool e Boyer-Moore.

> Os livros foram citados por assunto, e não por número de página, porque a paginação muda entre edições. Confira os capítulos na sua edição.
