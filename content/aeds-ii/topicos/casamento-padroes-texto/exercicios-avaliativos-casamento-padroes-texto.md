## Exercícios avaliativos — Casamento de padrões em texto

Resolva os exercícios abaixo e abra o gabarito de cada um para conferir. Eles cobrem todas as páginas deste tópico.

## Exercícios com gabarito

```exercicio
{
  "title": "Exercício 1: função de falha do KMP",
  "statement": "Calcule a função de falha π do padrão P = aabaaab (índices de 0 a 6).",
  "answer": "π[0] = 0 (por definição).\nπ[1]: 'aa' -> o prefixo 'a' também é sufixo: 1.\nπ[2]: 'aab' -> nenhum prefixo próprio é sufixo: 0.\nπ[3]: 'aaba' -> 'a': 1.\nπ[4]: 'aabaa' -> 'aa': 2.\nπ[5]: 'aabaaa' -> 'aa': 2 (o prefixo 'aaa' não existe em P, pois P começa com 'aab').\nπ[6]: 'aabaaab' -> 'aab': 3.\n\nResultado: π = [0, 1, 0, 1, 2, 2, 3]."
}
```

```exercicio
{
  "title": "Exercício 2: tabela do Horspool",
  "statement": "Monte a tabela d do BMH para P = abracadabra (m = 11). Depois responda: se o último caractere da janela do texto for d, quanto o padrão avança? E se for x?",
  "answer": "d[c] = m - 1 - (última posição de c em P[0..9]), pois P[0..9] = abracadabr.\n\na: última posição 7 -> 11 - 1 - 7 = 3.\nb: última posição 8 -> 11 - 1 - 8 = 2.\nr: última posição 9 -> 11 - 1 - 9 = 1.\nc: última posição 4 -> 11 - 1 - 4 = 6.\nd: última posição 6 -> 11 - 1 - 6 = 4.\nQualquer outro caractere: 11.\n\nSe a janela termina em d, avança 4. Se termina em x (que não está no padrão), avança 11, o tamanho do padrão inteiro."
}
```

```exercicio
{
  "title": "Exercício 3: Shift-And na prática",
  "statement": "Aplique o Shift-And com P = aab e T = aaab (m = 3).\n\na) Monte as máscaras M[a] e M[b] (bit da esquerda = P[0]).\nb) Calcule R depois de ler cada caractere do texto.\nc) Em que posição começa a ocorrência?",
  "answer": "a) M[a] = 110 (a em P[0] e P[1]) e M[b] = 001 (b em P[2]).\n\nb) R começa em 000 e a regra é R = ((R >> 1) OU 100) E M[c].\nLê a (T[0]): (000 >> 1 OU 100) = 100; E 110 = 100.\nLê a (T[1]): (100 >> 1 OU 100) = 110; E 110 = 110.\nLê a (T[2]): (110 >> 1 OU 100) = 111; E 110 = 110.\nLê b (T[3]): (110 >> 1 OU 100) = 111; E 001 = 001.\n\nc) Depois de ler T[3] o último bit de R vale 1: ocorrência terminando em 3, que começa em 3 - 3 + 1 = 1."
}
```

```exercicio
{
  "title": "Exercício 4: o pior caso da força bruta",
  "statement": "Seja T = aaaaaaaaaa (10 letras a) e P = aaab.\n\na) Quantos alinhamentos a força bruta testa? Quantas comparações faz no total?\nb) Quantas comparações faz o BMH nesse mesmo caso? Por que é tão menor?\nc) Invente um padrão de 4 letras, usando o mesmo texto, em que o BMH também faça 28 comparações.",
  "answer": "a) Há n - m + 1 = 10 - 4 + 1 = 7 alinhamentos. Em cada um, os 3 primeiros caracteres casam e o quarto dá erro: 4 comparações. Total: 7 x 4 = 28 comparações.\n\nb) O BMH compara da direita para a esquerda. O último caractere do padrão é b, e o texto só tem a: o erro aparece na primeira comparação de cada janela. São 7 janelas x 1 comparação = 7 comparações (e o deslocamento d[a] = 1 faz o padrão avançar uma posição por vez).\n\nc) P = baaa. Agora o BMH compara o último caractere (a = a), depois mais dois (a = a, a = a) e só no quarto (b contra a) encontra o erro: 4 comparações por janela. Como d[a] = 1, ele avança uma posição por vez e faz 7 x 4 = 28 comparações. Isso mostra que o pior caso do BMH continua sendo O(n · m)."
}
```

```exercicio
{
  "title": "Exercício 5: KMP passo a passo",
  "statement": "Simule o KMP com P = abcabd e T = abcabcabd.\n\na) Calcule π.\nb) Indique em que situação (valor de i e de q) ocorre o primeiro erro e qual é o novo valor de q.\nc) Em que posição está a ocorrência?\nd) O índice i do texto chegou a recuar em algum momento?",
  "answer": "a) π = [0, 0, 0, 1, 2, 0]. ('ab' é prefixo e sufixo de 'abcab', então π[4] = 2.)\n\nb) Os 5 primeiros caracteres casam (q = 5). Em i = 5 o texto tem c e o padrão tem d (P[5]): erro. O novo valor é q = π[4] = 2.\n\nc) Com q = 2, compara T[5] = c com P[2] = c: casa (q = 3). i = 6: a com P[3] = a, casa (q = 4). i = 7: b com P[4] = b, casa (q = 5). i = 8: d com P[5] = d, casa (q = 6 = m). A ocorrência começa em i - m + 1 = 8 - 6 + 1 = 3.\n\nd) Não. O i só avançou (de 0 até 8); apenas q mudou. No total foram 10 comparações, contra 14 da força bruta."
}
```

```exercicio
{
  "title": "Exercício 6: escolhendo o algoritmo",
  "statement": "Para cada situação, indique um algoritmo adequado e por quê:\n\na) Procurar uma palavra de 20 letras em um livro inteiro, em texto comum.\nb) Procurar um padrão em dados que chegam por uma conexão de rede, sem poder guardar nem reler o que já chegou.\nc) Procurar 'qualquer dígito seguido de uma letra maiúscula' (classes de caracteres).",
  "answer": "a) Boyer-Moore ou BMH. Com o padrão comprido (m grande), eles conseguem pular muitos caracteres por alinhamento e costumam fazer bem menos de n comparações em texto comum.\n\nb) KMP (ou Shift-And). Ambos leem o texto uma vez, da esquerda para a direita, sem nunca recuar, o que é essencial quando os dados não podem ser relidos. O KMP ainda garante tempo O(n + m).\n\nc) Shift-And. Como ele trabalha com máscaras de bits, basta colocar na máscara da posição 0 todos os dígitos e na da posição 1 todas as maiúsculas, sem mudar o algoritmo."
}
```
