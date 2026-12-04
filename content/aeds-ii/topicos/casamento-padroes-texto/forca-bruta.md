## Objetivos de aprendizagem

Ao final desta página, você vai conseguir:

- Dizer o que é o problema do casamento de padrões (texto, padrão e ocorrências).
- Executar o algoritmo de força bruta.
- Explicar por que o pior caso é O(n · m).
- Perceber que a força bruta "esquece" o que já viu.

## Parte teórica

### O problema

Temos um **texto** `T` com `n` letras e um **padrão** `P` com `m` letras. Normalmente `m` é bem menor que `n`. Queremos achar **todas as posições** do texto onde o padrão aparece.

Você faz isso quando usa o Ctrl+F. O `grep` também faz isso. Um antivírus procura assinaturas de vírus, e um biólogo procura um trecho de DNA.

Em todos os exemplos, as posições começam em 0. Dizemos que o padrão está **alinhado** na posição `s` quando `P[0]` fica em cima de `T[s]`. Esse `s` se chama **deslocamento** (em inglês, *shift*).

Todos os algoritmos têm o mesmo objetivo: **testar o menor número possível de alinhamentos e de comparações**. Os cinco algoritmos deste tópico diferem em dois pontos:

- **Pré-processamento:** o que o algoritmo prepara a partir do padrão antes de começar a busca.
- **Salto:** quanto o padrão consegue pular quando acontece um erro.

### 1. Força bruta

É a ideia mais simples. Para cada alinhamento `s`, de 0 até `n - m`, comparamos o padrão com o trecho do texto, letra por letra, da esquerda para a direita. Paramos quando aparece um erro ou quando todas as letras casam.

- Não precisa de pré-processamento.
- No **pior caso** faz `O(n · m)` comparações. Exemplo: `T = aaaaaaaaaa` e `P = aaab`. Em todo alinhamento, 3 letras casam antes do erro.
- Em textos comuns costuma ser rápida, porque o erro aparece logo nas primeiras letras.

O defeito principal: depois de um erro, ela **esquece tudo o que já viu** e recomeça do zero no alinhamento seguinte. Os outros algoritmos aproveitam essa informação.

## Código em C

Vamos usar o mesmo exemplo em todas as páginas deste tópico: o texto `ababacaba` e o padrão `abaca`. Assim você pode comparar os algoritmos.

Clique em **Executar** e preste atenção nas cores:

- Cada letra tem uma cor.
- A letra com contorno **amarelo** é a que está sendo comparada.
- As letras com contorno **verde** já casaram.

```codigo
{"title":"Força bruta passo a passo","code":"#include <stdio.h>\n#include <string.h>\n\n/* Procura o padrão p no texto t, testando todos os alinhamentos s */\nvoid forcaBruta(const char *t, const char *p) {\n    int n = strlen(t), m = strlen(p);\n    for (int s = 0; s <= n - m; s++) {\n        int j = 0;\n        while (j < m && t[s + j] == p[j]) {\n            j++;\n        }\n        if (j == m) {\n            printf(\"achei em %d\\n\", s);\n        }\n    }\n}\n\nint main(void) {\n    forcaBruta(\"ababacaba\", \"abaca\");\n    return 0;\n}","steps":[{"line":7,"caption":"O texto tem 9 letras e o padrão tem 5. Vamos testar cada alinhamento s, de 0 até n - m = 4. Em cada um, comparamos o padrão com o trecho do texto, letra por letra.","vars":{"comparações":0},"rows":[[{"s":0,"n":9,"i":["a","b","a","b","a","c","a","b","a"],"l":"texto t"}],[{"s":0,"n":5,"i":["a","b","a","c","a"],"l":"padrão p"}]],"stack":"forcaBruta ← main"},{"line":8,"caption":"Alinhamento s = 0: colocamos o começo do padrão em cima da posição 0 do texto. Agora vamos comparar as letras.","vars":{"s":0,"comparações":0},"rows":[[{"s":0,"n":9,"i":["a","b","a","b","a","c","a","b","a"],"l":"texto t"}],[{"s":0,"n":5,"i":["a","b","a","c","a"],"l":"padrão p","a":1}]],"stack":"forcaBruta ← main"},{"line":10,"caption":"Comparamos t[0] = 'a' com p[0] = 'a'. São iguais: casou! Vamos para a próxima letra.","vars":{"s":0,"j":0,"comparações":1},"rows":[[{"s":0,"n":9,"i":[["a","p",null],"b","a","b","a","c","a","b","a"],"l":"texto t"}],[{"s":0,"n":5,"i":[["a","p",null],"b","a","c","a"],"l":"padrão p","a":1}]],"stack":"forcaBruta ← main"},{"line":10,"caption":"Comparamos t[1] = 'b' com p[1] = 'b'. São iguais: casou! Vamos para a próxima letra.","vars":{"s":0,"j":1,"comparações":2},"rows":[[{"s":0,"n":9,"i":[["a","p",null],["b","p",null],"a","b","a","c","a","b","a"],"l":"texto t"}],[{"s":0,"n":5,"i":[["a","p",null],["b","p",null],"a","c","a"],"l":"padrão p","a":1}]],"stack":"forcaBruta ← main"},{"line":10,"caption":"Comparamos t[2] = 'a' com p[2] = 'a'. São iguais: casou! Vamos para a próxima letra.","vars":{"s":0,"j":2,"comparações":3},"rows":[[{"s":0,"n":9,"i":[["a","p",null],["b","p",null],["a","p",null],"b","a","c","a","b","a"],"l":"texto t"}],[{"s":0,"n":5,"i":[["a","p",null],["b","p",null],["a","p",null],"c","a"],"l":"padrão p","a":1}]],"stack":"forcaBruta ← main"},{"line":12,"caption":"Comparamos t[3] = 'b' com p[3] = 'c'. São diferentes: erro! Casaram 3 letras, mas o alinhamento não serve.","vars":{"s":0,"j":3,"comparações":4},"rows":[[{"s":0,"n":9,"i":[["a","p",null],["b","p",null],["a","p",null],["b","c",null],"a","c","a","b","a"],"l":"texto t"}],[{"s":0,"n":5,"i":[["a","p",null],["b","p",null],["a","p",null],["c","c",null],"a"],"l":"padrão p","a":1}]],"stack":"forcaBruta ← main"},{"line":8,"caption":"Alinhamento s = 1: colocamos o começo do padrão em cima da posição 1 do texto. Agora vamos comparar as letras.","vars":{"s":1,"comparações":4},"rows":[[{"s":0,"n":9,"i":["a","b","a","b","a","c","a","b","a"],"l":"texto t"}],[{"s":1,"n":5,"i":["a","b","a","c","a"],"l":"padrão p","a":1}]],"stack":"forcaBruta ← main"},{"line":12,"caption":"Comparamos t[1] = 'b' com p[0] = 'a'. São diferentes. Já na primeira letra deu erro, então este alinhamento não serve.","vars":{"s":1,"j":0,"comparações":5},"rows":[[{"s":0,"n":9,"i":["a",["b","c",null],"a","b","a","c","a","b","a"],"l":"texto t"}],[{"s":1,"n":5,"i":[["a","c",null],"b","a","c","a"],"l":"padrão p","a":1}]],"stack":"forcaBruta ← main"},{"line":8,"caption":"Alinhamento s = 2: colocamos o começo do padrão em cima da posição 2 do texto. Agora vamos comparar as letras.","vars":{"s":2,"comparações":5},"rows":[[{"s":0,"n":9,"i":["a","b","a","b","a","c","a","b","a"],"l":"texto t"}],[{"s":2,"n":5,"i":["a","b","a","c","a"],"l":"padrão p","a":1}]],"stack":"forcaBruta ← main"},{"line":10,"caption":"Comparamos t[2] = 'a' com p[0] = 'a'. São iguais: casou! Vamos para a próxima letra.","vars":{"s":2,"j":0,"comparações":6},"rows":[[{"s":0,"n":9,"i":["a","b",["a","p",null],"b","a","c","a","b","a"],"l":"texto t"}],[{"s":2,"n":5,"i":[["a","p",null],"b","a","c","a"],"l":"padrão p","a":1}]],"stack":"forcaBruta ← main"},{"line":10,"caption":"Comparamos t[3] = 'b' com p[1] = 'b'. São iguais: casou! Vamos para a próxima letra.","vars":{"s":2,"j":1,"comparações":7},"rows":[[{"s":0,"n":9,"i":["a","b",["a","p",null],["b","p",null],"a","c","a","b","a"],"l":"texto t"}],[{"s":2,"n":5,"i":[["a","p",null],["b","p",null],"a","c","a"],"l":"padrão p","a":1}]],"stack":"forcaBruta ← main"},{"line":10,"caption":"Comparamos t[4] = 'a' com p[2] = 'a'. São iguais: casou! Vamos para a próxima letra.","vars":{"s":2,"j":2,"comparações":8},"rows":[[{"s":0,"n":9,"i":["a","b",["a","p",null],["b","p",null],["a","p",null],"c","a","b","a"],"l":"texto t"}],[{"s":2,"n":5,"i":[["a","p",null],["b","p",null],["a","p",null],"c","a"],"l":"padrão p","a":1}]],"stack":"forcaBruta ← main"},{"line":10,"caption":"Comparamos t[5] = 'c' com p[3] = 'c'. São iguais: casou! Vamos para a próxima letra.","vars":{"s":2,"j":3,"comparações":9},"rows":[[{"s":0,"n":9,"i":["a","b",["a","p",null],["b","p",null],["a","p",null],["c","p",null],"a","b","a"],"l":"texto t"}],[{"s":2,"n":5,"i":[["a","p",null],["b","p",null],["a","p",null],["c","p",null],"a"],"l":"padrão p","a":1}]],"stack":"forcaBruta ← main"},{"line":10,"caption":"Comparamos t[6] = 'a' com p[4] = 'a'. São iguais: casou! Vamos para a próxima letra.","vars":{"s":2,"j":4,"comparações":10},"rows":[[{"s":0,"n":9,"i":["a","b",["a","p",null],["b","p",null],["a","p",null],["c","p",null],["a","p",null],"b","a"],"l":"texto t"}],[{"s":2,"n":5,"i":[["a","p",null],["b","p",null],["a","p",null],["c","p",null],["a","p",null]],"l":"padrão p","a":1}]],"stack":"forcaBruta ← main"},{"line":12,"caption":"As 5 letras casaram. O laço terminou com j = 5, o tamanho do padrão.","vars":{"s":2,"j":5,"comparações":10},"rows":[[{"s":0,"n":9,"i":["a","b",["a","p",null],["b","p",null],["a","p",null],["c","p",null],["a","p",null],"b","a"],"l":"texto t"}],[{"s":2,"n":5,"i":[["a","p",null],["b","p",null],["a","p",null],["c","p",null],["a","p",null]],"l":"padrão p","a":1}]],"stack":"forcaBruta ← main"},{"line":13,"caption":"Achamos! O padrão aparece no texto a partir da posição 2.","vars":{"s":2,"comparações":10},"rows":[[{"s":0,"n":9,"i":["a","b",["a","p",null],["b","p",null],["a","p",null],["c","p",null],["a","p",null],"b","a"],"l":"texto t"}],[{"s":2,"n":5,"i":[["a","p",null],["b","p",null],["a","p",null],["c","p",null],["a","p",null]],"l":"padrão p","a":1}]],"stack":"forcaBruta ← main"},{"line":8,"caption":"Alinhamento s = 3: colocamos o começo do padrão em cima da posição 3 do texto. Agora vamos comparar as letras.","vars":{"s":3,"comparações":10},"rows":[[{"s":0,"n":9,"i":["a","b","a","b","a","c","a","b","a"],"l":"texto t"}],[{"s":3,"n":5,"i":["a","b","a","c","a"],"l":"padrão p","a":1}]],"stack":"forcaBruta ← main"},{"line":12,"caption":"Comparamos t[3] = 'b' com p[0] = 'a'. São diferentes. Já na primeira letra deu erro, então este alinhamento não serve.","vars":{"s":3,"j":0,"comparações":11},"rows":[[{"s":0,"n":9,"i":["a","b","a",["b","c",null],"a","c","a","b","a"],"l":"texto t"}],[{"s":3,"n":5,"i":[["a","c",null],"b","a","c","a"],"l":"padrão p","a":1}]],"stack":"forcaBruta ← main"},{"line":8,"caption":"Alinhamento s = 4: colocamos o começo do padrão em cima da posição 4 do texto. Agora vamos comparar as letras.","vars":{"s":4,"comparações":11},"rows":[[{"s":0,"n":9,"i":["a","b","a","b","a","c","a","b","a"],"l":"texto t"}],[{"s":4,"n":5,"i":["a","b","a","c","a"],"l":"padrão p","a":1}]],"stack":"forcaBruta ← main"},{"line":10,"caption":"Comparamos t[4] = 'a' com p[0] = 'a'. São iguais: casou! Vamos para a próxima letra.","vars":{"s":4,"j":0,"comparações":12},"rows":[[{"s":0,"n":9,"i":["a","b","a","b",["a","p",null],"c","a","b","a"],"l":"texto t"}],[{"s":4,"n":5,"i":[["a","p",null],"b","a","c","a"],"l":"padrão p","a":1}]],"stack":"forcaBruta ← main"},{"line":12,"caption":"Comparamos t[5] = 'c' com p[1] = 'b'. São diferentes: erro! Casaram 1 letras, mas o alinhamento não serve.","vars":{"s":4,"j":1,"comparações":13},"rows":[[{"s":0,"n":9,"i":["a","b","a","b",["a","p",null],["c","c",null],"a","b","a"],"l":"texto t"}],[{"s":4,"n":5,"i":[["a","p",null],["b","c",null],"a","c","a"],"l":"padrão p","a":1}]],"stack":"forcaBruta ← main"},{"line":16,"caption":"Terminamos. Testamos 5 alinhamentos e fizemos 13 comparações. O padrão aparece uma vez, na posição 2.","vars":{"comparações":13},"rows":[[{"s":0,"n":9,"i":["a","b","a","b","a","c","a","b","a"],"l":"texto t"}],[{"s":4,"n":5,"i":["a","b","a","c","a"],"l":"padrão p","a":1}]],"stack":"forcaBruta ← main"}]}
```

Repare no alinhamento `s = 1`. No alinhamento anterior já tínhamos visto que `t[1]` é `b`. Mesmo assim, a força bruta compara `t[1]` com `p[0]` como se não soubesse de nada. Esse é o defeito que os outros algoritmos corrigem.

## Teste rápido

```quiz
{
  "question": "Qual é o pior caso da força bruta para um texto com n caracteres e um padrão com m caracteres?",
  "options": [
    { "text": "O(n)", "correct": false },
    { "text": "O(n + m)", "correct": false },
    { "text": "O(n · m)", "correct": true }
  ],
  "correctFeedback": "✅ Correto! Em textos como aaaa...a com padrão aaab, cada um dos cerca de n alinhamentos compara quase m caracteres.",
  "incorrectFeedback": "❌ Ainda não. Depois de cada erro ela recomeça do zero no alinhamento seguinte, então no pior caso são cerca de n alinhamentos com até m comparações cada: O(n · m)."
}
```

## Exercícios de fixação desta página

1. Quantos alinhamentos a força bruta testa para n = 100 e m = 10?
2. Dê um exemplo de texto e padrão que leve ao pior caso da força bruta.
3. Em que situação a força bruta costuma ser rápida na prática?
4. O que significa "deslocar" o padrão?
