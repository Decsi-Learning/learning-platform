## Objetivos de aprendizagem

Ao final desta página, você vai conseguir:

- Explicar o que é um registro de tamanho fixo e como os campos são preenchidos.
- Calcular a posição de um registro a partir do RRN.
- Explicar a fragmentação interna e calcular quanto espaço ela desperdiça.
- Usar o fator de blocagem com registros de tamanho fixo.

## Parte teórica

### A ideia

Em um arquivo de **registros de tamanho fixo**, todos os registros ocupam **exatamente o mesmo número de bytes**. Se cada registro tem 40 bytes, o primeiro ocupa os bytes 0 a 39, o segundo ocupa os bytes 40 a 79, e assim por diante.

Pense numa caixa de ovos. Todos os buracos têm o mesmo tamanho. Se você quer o quinto ovo, não precisa contar os quatro primeiros com a mão: vai direto ao lugar certo.

Isso parece uma limitação, mas traz uma grande vantagem. **Dá para calcular onde cada registro está**, sem ler os anteriores.

### Campos de tamanho fixo

Para o registro ter tamanho fixo, cada campo também precisa ter. Por exemplo:

- `matrícula`: um inteiro de 4 bytes.
- `nome`: 20 bytes reservados.
- `curso`: 10 bytes reservados.
- `ano`: um inteiro de 2 bytes.

Se o nome for "Ana", usamos 3 bytes e **preenchemos** os outros 17 com um valor neutro, como espaços ou zeros. Se o nome tiver mais de 20 letras, ele precisa ser cortado.

Às vezes também precisamos de um **preenchimento** (em inglês, *padding*) no fim do registro. Ele completa o tamanho combinado, por exemplo para alinhar o registro a 4 ou 8 bytes.

Um registro fixo também pode representar dados que "deveriam" variar. Para um campo opcional, guardamos um valor especial **NULL** quando não há valor. Para um campo que se repete, reservamos espaço para o número máximo de repetições.

### RRN: o número relativo do registro

O **RRN** (*Relative Record Number*) é a posição do registro no arquivo, contada a partir de zero. O primeiro registro é o RRN 0, o segundo é o RRN 1, e assim por diante. Com ele, a posição em bytes sai de uma conta direta:

`deslocamento = tamanhoDoCabeçalho + RRN × tamanhoDoRegistro`

Exemplo: o cabeçalho tem 16 bytes e os registros têm 40 bytes. O RRN 3 começa no byte `16 + 3 × 40 = 136`. O RRN 100 começa no byte `16 + 100 × 40 = 4016`.

Em um arquivo sem cabeçalho, a conta fica mais simples: `byte offset = RRN × tamanho do registro`.

Isso é **acesso direto**: um único *seek* leva a cabeça do disco ao registro. O custo não depende de quantos registros o arquivo tem.

### O preço: fragmentação interna

O espaço reservado e não usado dentro do registro é desperdiçado. Isso se chama **fragmentação interna**. O espaço está dentro do registro, mas ninguém mais pode usá-lo.

Exemplo: o registro tem 100 bytes, e os dados ocupam em média 62 bytes. Sobram 38 bytes em cada registro, ou seja, 38% do arquivo é espaço perdido. Em um milhão de registros, são 38 milhões de bytes.

### Registros fixos e blocos

O disco entrega blocos inteiros. Com registros fixos e `B > R`, costuma-se usar a organização **não espalhada**: cada registro fica inteiro dentro de um bloco. O fator de blocagem é `bfr = ⌊B / R⌋`, e sobram `B − bfr × R` bytes em cada bloco.

Exemplo: os registros têm 68 bytes (é o `funcionario`, que vem a seguir) e os blocos têm 512 bytes. Então `bfr = ⌊512 / 68⌋ = 7`. Os 7 registros ocupam 476 bytes e sobram 36.

O registro de RRN `r` está no bloco `⌊r / bfr⌋`, contado a partir de 0. Dentro do bloco, ele começa no byte `(r mod bfr) × R`. O RRN 10, por exemplo, está no bloco 1, no byte 204 desse bloco. Isso dá o byte 716 do arquivo, sem cabeçalho.

## Estrutura

O `funcionario` em C, com o byte de preenchimento. O registro tem 68 bytes. Os deslocamentos foram conferidos com `offsetof` no gcc:

```estrutura
struct funcionario   (sizeof = 68)

 byte  0        30       39 40      44      48                  68
       +--------+--------+--+-------+-------+-------------------+
       | nome   | cpf    |pp|salario|cod_car| departamento      |
       | 30 b   | 9 b    |  | 4 b   | 4 b   | 20 b              |
       +--------+--------+--+-------+-------+-------------------+
                          ^
                          pp = 1 byte de preenchimento (alinha o int em múltiplo de 4)

 Soma dos campos = 67 bytes, mas o registro no arquivo tem 68.
```

## Código em C

### O registro em C

Em C, o registro costuma ser uma `struct`:

```c
struct funcionario {
    char nome[30];
    char cpf[9];
    int  salario;
    int  cod_cargo;
    char departamento[20];
};
```

Os campos somam 30 + 9 + 4 + 4 + 20 = 67 bytes. Mas, em um compilador comum (como o gcc em PCs de 64 bits), `sizeof(struct funcionario)` vale **68**.

O compilador coloca 1 byte de preenchimento depois do `cpf`, para que o `int` comece em um endereço múltiplo de 4. Quem grava a `struct` inteira com `fwrite` grava esse byte também. Por isso o registro no arquivo tem 68 bytes, e é esse número que entra na conta do RRN.

### Lendo um registro pelo RRN

A função `lerPorRRN` multiplica o RRN pelo tamanho do registro, usa o `fseek` para ir direto até lá e lê o registro com `fread`. Ela supõe um arquivo sem cabeçalho.

Clique em **Executar**. O programa cria um arquivo com 5 registros (RRN 0 a 4) e faz três pedidos: RRN 3, RRN 0 e RRN 7. O último pedido não existe. Veja o que acontece com ele.

```codigo
{"title":"Lendo um registro pelo RRN passo a passo","code":"#include <stdio.h>\n#include <string.h>\n\nstruct funcionario {\n    char nome[30];\n    char cpf[9];\n    int  salario;\n    int  cod_cargo;\n    char departamento[20];\n};                                                 /* sizeof = 68 */\n\n/* lê o registro de número rrn (contado de 0) */\nint lerPorRRN(FILE *f, struct funcionario *r, long rrn) {\n    long posicao = rrn * (long)sizeof(struct funcionario);\n    if (fseek(f, posicao, SEEK_SET) != 0) {\n        return 0;\n    }\n    int ok = fread(r, sizeof(struct funcionario), 1, f) == 1;\n    return ok;\n}\n\nint main(void) {\n    FILE *f = fopen(\"func.dat\", \"w+b\");\n    const char *nomes[5] = {\"Ana\", \"Bruno\", \"Carla\", \"Davi\", \"Eva\"};\n    for (int i = 0; i < 5; i++) {\n        struct funcionario r = {0};\n        strcpy(r.nome, nomes[i]);\n        fwrite(&r, sizeof(r), 1, f);\n    }\n    struct funcionario lido;\n    long pedidos[3] = {3, 0, 7};\n    for (int i = 0; i < 3; i++) {\n        if (lerPorRRN(f, &lido, pedidos[i])) {\n            printf(\"RRN %ld: %s\\n\", pedidos[i], lido.nome);\n        } else {\n            printf(\"RRN %ld: nao existe\\n\", pedidos[i]);\n        }\n    }\n    fclose(f);\n    return 0;\n}","steps":[{"line":30,"caption":"O programa criou o arquivo func.dat com 5 registros: Ana, Bruno, Carla, Davi, Eva. Cada bichinho é um registro inteiro, de 68 bytes. Os RRNs vão de 0 a 4.","vars":{},"rows":[[{"s":0,"n":5,"i":[["A","",5],["B","",6],["C","",7],["D","",8],["E","",9]],"l":"arquivo func.dat (registros de 68 bytes)"}],[{"s":0,"n":5,"i":[["0","",5],["68","",6],["136","",7],["204","",8],["272","",9]],"l":"byte onde cada registro começa"}],[{"i":[],"l":"registro lido (variável lido)"}]],"stack":"main"},{"line":33,"caption":"Primeiro pedido: ler o registro de RRN 3.","vars":{"rrn":3},"rows":[[{"s":0,"n":5,"i":[["A","",5],["B","",6],["C","",7],["D","",8],["E","",9]],"l":"arquivo func.dat (registros de 68 bytes)"}],[{"s":0,"n":5,"i":[["0","",5],["68","",6],["136","",7],["204","",8],["272","",9]],"l":"byte onde cada registro começa"}],[{"i":[],"l":"registro lido (variável lido)"}]],"stack":"main"},{"line":14,"caption":"Para saber onde o registro começa, multiplicamos o RRN pelo tamanho do registro: 3 × 68.","vars":{"rrn":3},"rows":[[{"s":0,"n":5,"i":[["A","",5],["B","",6],["C","",7],["D","",8],["E","",9]],"l":"arquivo func.dat (registros de 68 bytes)"}],[{"s":0,"n":5,"i":[["0","",5],["68","",6],["136","",7],["204","",8],["272","",9]],"l":"byte onde cada registro começa"}],[{"i":[],"l":"registro lido (variável lido)"}]],"stack":"lerPorRRN ← main"},{"line":15,"caption":"posicao = 3 × 68 = 204. O fseek leva a leitura direto ao byte 204, sem passar pelos registros anteriores.","vars":{"rrn":3,"posicao":204},"rows":[[{"s":0,"n":5,"i":[["A","",5],["B","",6],["C","",7],["D","c",8],["E","",9]],"l":"arquivo func.dat (registros de 68 bytes)"}],[{"s":0,"n":5,"i":[["0","",5],["68","",6],["136","",7],["204","c",8],["272","",9]],"l":"byte onde cada registro começa"}],[{"i":[],"l":"registro lido (variável lido)"}]],"stack":"lerPorRRN ← main"},{"line":18,"caption":"O fread lê 68 bytes a partir daí. Esses bytes são o registro inteiro.","vars":{"rrn":3,"posicao":204},"rows":[[{"s":0,"n":5,"i":[["A","",5],["B","",6],["C","",7],["D","c",8],["E","",9]],"l":"arquivo func.dat (registros de 68 bytes)"}],[{"s":0,"n":5,"i":[["0","",5],["68","",6],["136","",7],["204","c",8],["272","",9]],"l":"byte onde cada registro começa"}],[{"i":[],"l":"registro lido (variável lido)"}]],"stack":"lerPorRRN ← main"},{"line":19,"caption":"Leu o registro de Davi. A função devolve 1 (deu certo).","vars":{"rrn":3,"posicao":204},"rows":[[{"s":0,"n":5,"i":[["A","",5],["B","",6],["C","",7],["D","",8],["E","",9]],"l":"arquivo func.dat (registros de 68 bytes)"}],[{"s":0,"n":5,"i":[["0","",5],["68","",6],["136","",7],["204","",8],["272","",9]],"l":"byte onde cada registro começa"}],[{"i":[["D","p",8]],"l":"registro lido (variável lido)"}]],"stack":"lerPorRRN ← main"},{"line":34,"caption":"Deu certo, então o programa imprime o nome: Davi.","vars":{"rrn":3},"rows":[[{"s":0,"n":5,"i":[["A","",5],["B","",6],["C","",7],["D","",8],["E","",9]],"l":"arquivo func.dat (registros de 68 bytes)"}],[{"s":0,"n":5,"i":[["0","",5],["68","",6],["136","",7],["204","",8],["272","",9]],"l":"byte onde cada registro começa"}],[{"i":[["D","p",8]],"l":"registro lido (variável lido)"}]],"stack":"main"},{"line":33,"caption":"Segundo pedido: ler o registro de RRN 0.","vars":{"rrn":0},"rows":[[{"s":0,"n":5,"i":[["A","",5],["B","",6],["C","",7],["D","",8],["E","",9]],"l":"arquivo func.dat (registros de 68 bytes)"}],[{"s":0,"n":5,"i":[["0","",5],["68","",6],["136","",7],["204","",8],["272","",9]],"l":"byte onde cada registro começa"}],[{"i":[],"l":"registro lido (variável lido)"}]],"stack":"main"},{"line":14,"caption":"Para saber onde o registro começa, multiplicamos o RRN pelo tamanho do registro: 0 × 68.","vars":{"rrn":0},"rows":[[{"s":0,"n":5,"i":[["A","",5],["B","",6],["C","",7],["D","",8],["E","",9]],"l":"arquivo func.dat (registros de 68 bytes)"}],[{"s":0,"n":5,"i":[["0","",5],["68","",6],["136","",7],["204","",8],["272","",9]],"l":"byte onde cada registro começa"}],[{"i":[],"l":"registro lido (variável lido)"}]],"stack":"lerPorRRN ← main"},{"line":15,"caption":"posicao = 0 × 68 = 0. O fseek leva a leitura direto ao byte 0, sem passar pelos registros anteriores.","vars":{"rrn":0,"posicao":0},"rows":[[{"s":0,"n":5,"i":[["A","c",5],["B","",6],["C","",7],["D","",8],["E","",9]],"l":"arquivo func.dat (registros de 68 bytes)"}],[{"s":0,"n":5,"i":[["0","c",5],["68","",6],["136","",7],["204","",8],["272","",9]],"l":"byte onde cada registro começa"}],[{"i":[],"l":"registro lido (variável lido)"}]],"stack":"lerPorRRN ← main"},{"line":18,"caption":"O fread lê 68 bytes a partir daí. Esses bytes são o registro inteiro.","vars":{"rrn":0,"posicao":0},"rows":[[{"s":0,"n":5,"i":[["A","c",5],["B","",6],["C","",7],["D","",8],["E","",9]],"l":"arquivo func.dat (registros de 68 bytes)"}],[{"s":0,"n":5,"i":[["0","c",5],["68","",6],["136","",7],["204","",8],["272","",9]],"l":"byte onde cada registro começa"}],[{"i":[],"l":"registro lido (variável lido)"}]],"stack":"lerPorRRN ← main"},{"line":19,"caption":"Leu o registro de Ana. A função devolve 1 (deu certo).","vars":{"rrn":0,"posicao":0},"rows":[[{"s":0,"n":5,"i":[["A","",5],["B","",6],["C","",7],["D","",8],["E","",9]],"l":"arquivo func.dat (registros de 68 bytes)"}],[{"s":0,"n":5,"i":[["0","",5],["68","",6],["136","",7],["204","",8],["272","",9]],"l":"byte onde cada registro começa"}],[{"i":[["A","p",5]],"l":"registro lido (variável lido)"}]],"stack":"lerPorRRN ← main"},{"line":34,"caption":"Deu certo, então o programa imprime o nome: Ana.","vars":{"rrn":0},"rows":[[{"s":0,"n":5,"i":[["A","",5],["B","",6],["C","",7],["D","",8],["E","",9]],"l":"arquivo func.dat (registros de 68 bytes)"}],[{"s":0,"n":5,"i":[["0","",5],["68","",6],["136","",7],["204","",8],["272","",9]],"l":"byte onde cada registro começa"}],[{"i":[["A","p",5]],"l":"registro lido (variável lido)"}]],"stack":"main"},{"line":33,"caption":"Terceiro pedido: ler o registro de RRN 7.","vars":{"rrn":7},"rows":[[{"s":0,"n":5,"i":[["A","",5],["B","",6],["C","",7],["D","",8],["E","",9]],"l":"arquivo func.dat (registros de 68 bytes)"}],[{"s":0,"n":5,"i":[["0","",5],["68","",6],["136","",7],["204","",8],["272","",9]],"l":"byte onde cada registro começa"}],[{"i":[],"l":"registro lido (variável lido)"}]],"stack":"main"},{"line":14,"caption":"Para saber onde o registro começa, multiplicamos o RRN pelo tamanho do registro: 7 × 68.","vars":{"rrn":7},"rows":[[{"s":0,"n":5,"i":[["A","",5],["B","",6],["C","",7],["D","",8],["E","",9]],"l":"arquivo func.dat (registros de 68 bytes)"}],[{"s":0,"n":5,"i":[["0","",5],["68","",6],["136","",7],["204","",8],["272","",9]],"l":"byte onde cada registro começa"}],[{"i":[],"l":"registro lido (variável lido)"}]],"stack":"lerPorRRN ← main"},{"line":15,"caption":"posicao = 7 × 68 = 476. Mas o arquivo só tem 5 × 68 = 340 bytes. O fseek aceita, só que não há nada nesse lugar.","vars":{"rrn":7,"posicao":476},"rows":[[{"s":0,"n":5,"i":[["A","",5],["B","",6],["C","",7],["D","",8],["E","",9]],"l":"arquivo func.dat (registros de 68 bytes)"}],[{"s":0,"n":5,"i":[["0","",5],["68","",6],["136","",7],["204","",8],["272","",9]],"l":"byte onde cada registro começa"}],[{"i":[],"l":"registro lido (variável lido)"}]],"stack":"lerPorRRN ← main"},{"line":18,"caption":"O fread tenta ler 68 bytes a partir do byte 476.","vars":{"rrn":7,"posicao":476},"rows":[[{"s":0,"n":5,"i":[["A","",5],["B","",6],["C","",7],["D","",8],["E","",9]],"l":"arquivo func.dat (registros de 68 bytes)"}],[{"s":0,"n":5,"i":[["0","",5],["68","",6],["136","",7],["204","",8],["272","",9]],"l":"byte onde cada registro começa"}],[{"i":[],"l":"registro lido (variável lido)"}]],"stack":"lerPorRRN ← main"},{"line":19,"caption":"O arquivo acabou antes de completar 68 bytes, então o fread não leu nada. A função devolve 0 (não deu certo).","vars":{"rrn":7,"posicao":476},"rows":[[{"s":0,"n":5,"i":[["A","",5],["B","",6],["C","",7],["D","",8],["E","",9]],"l":"arquivo func.dat (registros de 68 bytes)"}],[{"s":0,"n":5,"i":[["0","",5],["68","",6],["136","",7],["204","",8],["272","",9]],"l":"byte onde cada registro começa"}],[{"i":[],"l":"registro lido (variável lido)"}]],"stack":"lerPorRRN ← main"},{"line":36,"caption":"A função devolveu 0, então o programa avisa que o RRN 7 não existe.","vars":{"rrn":7},"rows":[[{"s":0,"n":5,"i":[["A","",5],["B","",6],["C","",7],["D","",8],["E","",9]],"l":"arquivo func.dat (registros de 68 bytes)"}],[{"s":0,"n":5,"i":[["0","",5],["68","",6],["136","",7],["204","",8],["272","",9]],"l":"byte onde cada registro começa"}],[{"i":[],"l":"registro lido (variável lido)"}]],"stack":"main"}]}
```

## Teste rápido

```quiz
{
  "question": "Um arquivo tem cabeçalho de 32 bytes e registros de 64 bytes. Em que byte começa o registro de RRN 5?",
  "options": [
    { "text": "320", "correct": false },
    { "text": "352", "correct": true },
    { "text": "384", "correct": false }
  ],
  "correctFeedback": "✅ Correto! 32 + 5 x 64 = 32 + 320 = 352.",
  "incorrectFeedback": "❌ Ainda não. Use deslocamento = cabeçalho + RRN x tamanho do registro. Não esqueça de somar o cabeçalho."
}
```

```quiz
{
  "question": "O campo nome tem 20 bytes reservados e o nome \"Ana\" ocupa 3. O que são os 17 bytes restantes?",
  "options": [
    { "text": "Fragmentação externa", "correct": false },
    { "text": "Fragmentação interna", "correct": true },
    { "text": "Um registro removido", "correct": false }
  ],
  "correctFeedback": "✅ Correto! É espaço reservado dentro do registro que não é usado: fragmentação interna.",
  "incorrectFeedback": "❌ Ainda não. O espaço desperdiçado está DENTRO do registro. Esse é o caso da fragmentação interna."
}
```

```quiz
{
  "question": "Os campos de uma struct somam 67 bytes, mas sizeof da struct dá 68. Por quê?",
  "options": [
    { "text": "O compilador acrescenta preenchimento para alinhar os campos", "correct": true },
    { "text": "Todo arquivo precisa de 1 byte de marca de fim", "correct": false },
    { "text": "Houve erro de cálculo: os dois valores deveriam ser iguais", "correct": false }
  ],
  "correctFeedback": "✅ Correto! O preenchimento (padding) alinha os campos, como o int, em endereços múltiplos de 4. O tamanho do registro no arquivo é o sizeof.",
  "incorrectFeedback": "❌ Ainda não. É o alinhamento: o compilador deixa 1 byte sem uso antes do int para ele começar em um endereço múltiplo de 4."
}
```

## Exercícios de fixação desta página

1. Por que o `sizeof` de uma struct pode ser maior que a soma dos tamanhos dos campos?
2. Em um arquivo com cabeçalho de 20 bytes e registros de 50 bytes, em que byte começa o registro de RRN 8?
3. Cite uma vantagem e um desperdício do registro de tamanho fixo.
4. Como representar um campo opcional em um registro de tamanho fixo?
