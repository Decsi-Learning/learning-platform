## Objetivos de aprendizagem

- Calcular o fator de bloco e o número de blocos.
- Comparar organização espalhada e não espalhada.
- Saber quando o tamanho fixo é uma boa escolha.

## Blocos

O disco lê **blocos** inteiros, não registros soltos. O custo de um acesso é, na prática, **quantos blocos precisam ser lidos**. Por isso importa quantos registros cabem em cada bloco.

> **fator de bloco = ⌊ bloco ÷ registro ⌋** (divisão inteira)
>
> **blocos = ⌈ registros ÷ fator de bloco ⌉** (arredonda para cima)

Exemplo: bloco de 200 bytes, registros de 70 bytes, 5 registros. Fator de bloco = ⌊200 ÷ 70⌋ = **2**. Sobram 200 − 2 × 70 = **60 bytes** por bloco. Blocos = ⌈5 ÷ 2⌉ = **3**.

## Encaixe os registros

```blocos
{
  "title": "Registros dentro dos blocos",
  "dica": "Mexa nos tamanhos e alterne entre as duas organizações. Procure um registro que não cabe, ou uma sobra que some.",
  "bloco": 200,
  "registro": 70,
  "registros": 5
}
```

### Como usar

- **Controles "bloco" e "registro"**: mudam o tamanho de cada um, em bytes.
- **Botões "Não espalhada" e "Espalhada"**: escolhem a organização. O botão destacado é a que está ativa.
- **Barras**: cada linha é um bloco e cada cor é um registro (R0, R1...). Em "sobra", os bytes ficam perdidos no fim do bloco. Um registro com a ponta cortada continua no bloco seguinte.
- **Números**: fator de bloco, bytes de sobra por bloco, blocos usados e registros divididos em 2 blocos.
- **Mensagem**: resume o que aconteceu. Se o registro for maior que o bloco, só a organização espalhada funciona.

| Organização | Vantagem | Desvantagem |
|:---|:---|:---|
| **Não espalhada** | Registro nunca exige 2 leituras | Desperdiça a sobra de cada bloco |
| **Espalhada** | Aproveita todo o espaço | Alguns registros ficam em 2 blocos |

## Fragmentação interna

Espaço **reservado e não usado** dentro do registro. Em `Ana Souza`, só 24 dos 70 bytes são dados: **46 bytes** (66%) são desperdício.

Quem decide é o projeto: meça o maior valor esperado e dimensione o campo para ele.

## Quando usar tamanho fixo?

| Vantagens | Limites |
|:---|:---|
| Acesso direto pelo RRN | Fragmentação interna se os dados variam |
| Código simples: `fread`, `fwrite`, `fseek` | Tamanho dos campos difícil de mudar |
| Atualização no lugar | Valores grandes são cortados |
| Buraco de remoção serve para qualquer registro novo | Arquivo maior que o necessário |

> Bom para dados de tamanho **parecido** (códigos, datas, números). Para tamanhos muito diferentes, veja os registros de tamanho variável.

## Código em C

Calcula fator de bloco, sobra e número de blocos para o exemplo acima: blocos de 200 bytes, registros de 70 bytes e 5 registros. Clique em **Executar** e acompanhe a linha amarela.

- **▶ Executar** roda os passos sozinho. **Próximo ›** e **‹ Anterior** andam um passo por vez.
- A **linha amarela** marca o ponto do código em que o programa está. A legenda abaixo do desenho explica a conta.
- Cada linha do desenho é um **bloco** do disco. **R0**, **R1**... são os registros e o bonequinho **apagado** no fim é a sobra do bloco, em bytes.

```codigo
{"title":"Registros nos blocos passo a passo","code":"#include <stdio.h>\n\nint main(void) {\n    int bloco = 200;                        /* tamanho do bloco, em bytes */\n    int reg = 70;                           /* tamanho de cada registro */\n    int n = 5;                              /* número de registros */\n\n    int fb = bloco / reg;                   /* fator de bloco: divisão inteira */\n    int sobra = bloco - fb * reg;           /* sobra no fim de cada bloco */\n    int blocos = (n + fb - 1) / fb;         /* blocos necessários (arredonda para cima) */\n\n    printf(\"fator de bloco: %d registros por bloco\\n\", fb);\n    printf(\"sobra por bloco: %d bytes\\n\", sobra);\n    printf(\"blocos para %d registros: %d\\n\", n, blocos);\n    printf(\"espaço ocupado: %d bytes (dados: %d bytes)\\n\", blocos * bloco, n * reg);\n    return 0;\n}","steps":[{"line":4,"caption":"O disco lê e grava em **blocos**. Neste exemplo, um bloco tem **200 bytes**. Ele ainda está vazio.","vars":{"bloco":200},"rows":[[{"s":0,"n":8,"i":[["vazio","g",0]],"l":"um bloco de 200 bytes"}]],"stack":"main"},{"line":5,"caption":"Cada registro tem **70 bytes**. O bloco é maior que um registro, então a pergunta é: quantos registros cabem nele?","vars":{"bloco":200,"reg":70},"rows":[[{"s":0,"n":8,"i":[["vazio","g",0]],"l":"um bloco de 200 bytes"}],[{"s":0,"n":8,"i":[["R0","",6]],"l":"um registro: 70 bytes"}]],"stack":"main"},{"line":6,"caption":"Temos **5 registros** para guardar. Eles precisam ser distribuídos em blocos.","vars":{"bloco":200,"reg":70,"n":5},"rows":[[{"s":0,"n":8,"i":[["vazio","g",0]],"l":"um bloco de 200 bytes"}],[{"s":0,"n":8,"i":[["R0","",6],["R1","",7],["R2","",8],["R3","",9],["R4","",10]],"l":"5 registros para guardar"}]],"stack":"main"},{"line":8,"caption":"`bloco / reg` é divisão **inteira**: 200 ÷ 70 = 2,86, e o C descarta a parte decimal. Resultado: **2**. Um registro não é cortado ao meio, então só cabem 2 em cada bloco.","vars":{"fb":2},"rows":[[{"s":0,"n":8,"i":[["R0","p",6],["R1","p",7]],"l":"bloco 0: cabem 2 registros"}],[{"s":0,"n":8,"i":[["R2","",8],["R3","",9],["R4","",10]],"l":"esperando por um bloco"}]],"stack":"main"},{"line":9,"caption":"2 registros ocupam 2 × 70 = 140 bytes. O que fica no fim do bloco, 200 − 140 = **60** bytes, não serve para um registro inteiro: é a **sobra**.","vars":{"fb":2,"sobra":60},"rows":[[{"s":0,"n":8,"i":[["R0","",6],["R1","",7],["60","p",0]],"l":"bloco 0: 2 × 70, sobram 60"}],[{"s":0,"n":8,"i":[["R2","",8],["R3","",9],["R4","",10]],"l":"esperando por um bloco"}]],"stack":"main"},{"line":10,"caption":"Quantos blocos para 5 registros? `(n + fb - 1) / fb` = (5 + 2 − 1) ÷ 2 = 6 ÷ 2 = **3**. A soma de `fb - 1` faz a divisão inteira **arredondar para cima**: 5 ÷ 2 sozinho daria 2, e o último registro ficaria sem bloco.","vars":{"fb":2,"sobra":60,"blocos":3},"rows":[[{"s":0,"n":8,"i":[["R0","",6],["R1","",7],["60","g",0]],"l":"bloco 0: 2 × 70, sobram 60"}],[{"s":0,"n":8,"i":[["R2","",8],["R3","",9],["60","g",0]],"l":"bloco 1: 2 × 70, sobram 60"}],[{"s":0,"n":8,"i":[["R4","",10],["130","g",0]],"l":"bloco 2: só 1 × 70, livres 130"}]],"stack":"main"},{"line":12,"caption":"Espaço ocupado no disco: 3 blocos × 200 = **600** bytes. Os dados são só 5 × 70 = **350** bytes. A diferença, 250 bytes, é espaço reservado e sem uso.","vars":{"espaço ocupado":600,"dados":350},"rows":[[{"s":0,"n":8,"i":[["R0","",6],["R1","",7],["60","g",0]],"l":"bloco 0: 2 × 70, sobram 60","a":1}],[{"s":0,"n":8,"i":[["R2","",8],["R3","",9],["60","g",0]],"l":"bloco 1: 2 × 70, sobram 60","a":1}],[{"s":0,"n":8,"i":[["R4","",10],["130","g",0]],"l":"bloco 2: só 1 × 70, livres 130","a":1}]],"stack":"main"}]}
```

A saída do programa é:

```text
fator de bloco: 2 registros por bloco
sobra por bloco: 60 bytes
blocos para 5 registros: 3
espaço ocupado: 600 bytes (dados: 350 bytes)
```

> `(n + fb - 1) / fb` arredonda para cima com divisão inteira: 5 ÷ 2 dá 2, mas o certo são **3** blocos.

Com blocos reais de 4 096 bytes e registros de 70 bytes, a conta é a mesma: fator de bloco **58**, sobra de **36** bytes por bloco e **18** blocos para 1 000 registros. Só os números crescem.

## Teste rápido

```quiz
{
  "question": "Os blocos têm 1 024 bytes e os registros têm 100 bytes. Qual é o fator de bloco e quantos bytes sobram em cada bloco (organização não espalhada)?",
  "options": [
    { "text": "Fator 10, sobram 24 bytes", "correct": true },
    { "text": "Fator 11, sobram 0 bytes", "correct": false },
    { "text": "Fator 10, sobram 100 bytes", "correct": false }
  ],
  "correctFeedback": "✅ Correto! 1024 / 100 = 10 (divisão inteira) e 1024 - 10 x 100 = 24.",
  "incorrectFeedback": "❌ Ainda não. O fator de bloco é a divisão inteira 1024 / 100, e a sobra é o que resta: 1024 menos o espaço dos registros que cabem."
}
```

```quiz
{
  "question": "O que é fragmentação interna em um arquivo de registros de tamanho fixo?",
  "options": [
    { "text": "Registros espalhados por blocos que não são vizinhos no disco", "correct": false },
    { "text": "Espaço reservado dentro do registro e não usado pelos dados", "correct": true },
    { "text": "Registros removidos que não foram apagados do arquivo", "correct": false }
  ],
  "correctFeedback": "✅ Correto! É o espaço sobrando dentro de cada campo, como os 21 bytes vazios de um nome de 9 letras em um campo de 30.",
  "incorrectFeedback": "❌ Ainda não. Fragmentação interna é desperdício DENTRO do registro, entre o dado e o limite do campo reservado."
}
```
