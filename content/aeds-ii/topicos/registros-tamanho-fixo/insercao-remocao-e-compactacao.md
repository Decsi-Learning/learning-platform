## Objetivos de aprendizagem

Ao final desta página, você vai conseguir:

- Explicar por que a remoção é lógica e como o registro removido é marcado.
- Simular a pilha de registros livres em inserções e remoções.
- Explicar a compactação e o que ela faz com os RRNs.
- Justificar o uso de RRNs, e não de endereços de memória, como ponteiros.

## Parte teórica

### Inserindo registros

O jeito mais simples de inserir é **no fim do arquivo**. O novo registro recebe o próximo RRN livre, que é igual à quantidade de registros que o arquivo já tem.

### Removendo registros

Apagar de verdade um registro do meio do arquivo é caro. Seria preciso mover todos os registros seguintes para tapar o buraco. Isso ainda **mudaria o RRN** de todos eles, e qualquer referência a esses números quebraria.

Por isso usamos a **remoção lógica**. Marcamos o registro como removido, por exemplo colocando um `*` no primeiro byte, e deixamos o registro onde está.

Mas o buraco ficaria ocupando espaço para sempre. A solução é **reaproveitar** esses buracos nas próximas inserções.

### Lista de registros livres (pilha)

Para achar os buracos sem ler o arquivo todo, montamos uma **lista encadeada dentro do próprio arquivo**:

1. O cabeçalho guarda o RRN do **primeiro registro livre**, o "topo". Se não há nenhum, guarda `-1`.
2. Cada registro removido guarda, depois da marca `*`, o RRN do **próximo registro livre**.
3. Ao remover, o registro removido passa a apontar para o antigo topo, e ele mesmo vira o novo topo.
4. Ao inserir, pegamos o registro do topo. O novo topo passa a ser o "próximo livre" que ele guardava.

Pense numa pilha de pratos. O último prato colocado é o primeiro a ser retirado. Aqui também: o último registro removido é o primeiro a ser reutilizado. Por isso a lista funciona como uma **pilha (LIFO)**. Quando a pilha está vazia (`topo = -1`), inserimos no fim do arquivo.

Repare que os "ponteiros" dessa lista são **RRNs**, e não endereços de memória. O topo guardado no cabeçalho e o campo "próximo livre" são números de registro. Para inserir, precisamos de uma rotina que devolva o RRN do próximo registro disponível. Se a pilha estiver vazia, ela devolve o RRN de um registro novo no fim do arquivo.

### Compactação

A pilha de livres aproveita os buracos aos poucos, conforme chegam registros novos. A **compactação** recupera o espaço de todos os registros removidos **de uma só vez**. Ela localiza as regiões do arquivo sem dados e as elimina.

Costuma ser ativada depois de certo tempo, ou depois de certo número de remoções. Lembre que todo método de remoção precisa deixar uma **marca especial** (como o `*`) para reconhecermos um registro removido.

- O jeito mais simples, quando há espaço em disco, é um programa que **copia o arquivo pulando os registros removidos**. A cópia vai para um arquivo novo.
- Também dá para compactar dentro do próprio arquivo, mas é mais complicado e mais lento.
- **Cuidado:** como os registros andam para ocupar os buracos, os **RRNs mudam**. Índices e referências guardadas em outros lugares precisam ser atualizados.

### Vantagens e limites

| Vantagens | Limites |
|---|---|
| Acesso direto por RRN com 1 *seek* | Espaço desperdiçado (fragmentação interna) |
| Código simples | Campos longos demais são cortados |
| Reaproveitamento fácil dos buracos | Pesquisar por outro campo (como o nome) continua exigindo varredura ou um índice |
| Atualizar um registro não muda a posição dos outros | Todo registro paga o tamanho do "pior caso" |

## Estrutura

O registro tem 40 bytes e o cabeçalho tem 16 bytes. Abaixo, o registro como é guardado quando está **em uso** e quando está **removido**.

```estrutura
CABEÇALHO (16 bytes)
+-------------+--------------+-----------------+-------------+
| tamRegistro | quantidade   | topoLivres      | reservado   |
|   4 bytes   |   4 bytes    |   4 bytes       |  4 bytes    |
|    (40)     | (nº de regs) | (RRN ou -1)     |             |
+-------------+--------------+-----------------+-------------+

REGISTRO EM USO (40 bytes)
+-----------+------------------+------------+-----+---------+
| matrícula |       nome       |   curso    | ano | padding |
|  4 bytes  |     20 bytes     |  10 bytes  | 2 b | 4 bytes |
+-----------+------------------+------------+-----+---------+
 (4 + 20 + 10 + 2 + 4 = 40)

REGISTRO REMOVIDO (40 bytes)
+------+----------------+-------------------------------+
|  '*' | próximo livre  |        sem uso                |
| 1 b  |    4 bytes     |          35 bytes             |
+------+----------------+-------------------------------+

Posição do registro RRN no arquivo:
   deslocamento = 16 + RRN x 40
```

## Demonstração

Veja a pilha de registros livres em ação. O arquivo começa com 6 registros (A a F, RRN 0 a 5). A notação `* -> n` significa "removido, o próximo livre é o RRN n".

```demo
{
  "title": "Lista de registros livres (pilha)",
  "steps": [
    {
      "caption": "Estado inicial: 6 registros em uso e nenhum livre.",
      "state": "topoLivres = -1\n\nRRN 0: A\nRRN 1: B\nRRN 2: C\nRRN 3: D\nRRN 4: E\nRRN 5: F"
    },
    {
      "caption": "Remover o RRN 2. Ele aponta para o antigo topo (-1) e vira o novo topo.",
      "state": "topoLivres = 2\n\nRRN 0: A\nRRN 1: B\nRRN 2: * -> -1\nRRN 3: D\nRRN 4: E\nRRN 5: F"
    },
    {
      "caption": "Remover o RRN 4. Ele aponta para o antigo topo (2) e vira o novo topo.",
      "state": "topoLivres = 4\n\nRRN 0: A\nRRN 1: B\nRRN 2: * -> -1\nRRN 3: D\nRRN 4: * -> 2\nRRN 5: F\n\nlista de livres: 4 -> 2 -> fim"
    },
    {
      "caption": "Inserir G. Usa o topo (RRN 4). O novo topo é o 'próximo livre' que o RRN 4 guardava: 2.",
      "state": "topoLivres = 2\n\nRRN 0: A\nRRN 1: B\nRRN 2: * -> -1\nRRN 3: D\nRRN 4: G\nRRN 5: F"
    },
    {
      "caption": "Inserir H. Usa o topo (RRN 2). Agora a lista de livres está vazia.",
      "state": "topoLivres = -1\n\nRRN 0: A\nRRN 1: B\nRRN 2: H\nRRN 3: D\nRRN 4: G\nRRN 5: F"
    },
    {
      "caption": "Inserir I. Sem livres (topo = -1), grava no fim do arquivo: RRN 6.",
      "state": "topoLivres = -1\n\nRRN 0: A\nRRN 1: B\nRRN 2: H\nRRN 3: D\nRRN 4: G\nRRN 5: F\nRRN 6: I"
    }
  ]
}
```

## Código em C

Nos programas abaixo, o arquivo tem um cabeçalho com `topo` e `quantidade`, e cada registro tem um nome e um campo `proximoLivre`. Se o primeiro byte do nome é `*`, o registro foi removido.

Em cada animação, o bichinho com um número em cima é o registro daquele RRN. Um registro removido aparece como `*→n`, que quer dizer "removido, o próximo livre é o RRN n".

### Inserir e remover com a pilha de livres

O programa começa com 6 registros (A a F). Depois remove os RRNs 2 e 4, e insere G, H e I. Clique em **Executar** e observe a pilha de livres, logo abaixo do arquivo.

```codigo
{"title":"Pilha de registros livres passo a passo","code":"#include <stdio.h>\n#include <string.h>\n\nstruct cabecalho {\n    int topo;                      /* RRN do primeiro registro livre (-1 se não há) */\n    int quantidade;                /* quantos registros o arquivo tem */\n};\n\nstruct registro {\n    char nome[12];                 /* se nome[0] == '*', o registro foi removido */\n    int proximoLivre;              /* só vale nos removidos */\n};\n\n/* RRN -> posição no arquivo: pula o cabeçalho e depois rrn registros */\nlong posicao(int rrn) {\n    return sizeof(struct cabecalho) + (long)rrn * sizeof(struct registro);\n}\n\nint inserir(FILE *f, const char *nome) {\n    struct cabecalho cab;\n    struct registro r = { {0}, 0};\n    rewind(f);\n    fread(&cab, sizeof(cab), 1, f);\n    int rrn;\n    if (cab.topo != -1) {\n        struct registro livre;\n        rrn = cab.topo;                            /* reaproveita o topo da pilha */\n        fseek(f, posicao(rrn), SEEK_SET);\n        fread(&livre, sizeof(livre), 1, f);\n        cab.topo = livre.proximoLivre;\n    } else {\n        rrn = cab.quantidade;                      /* pilha vazia: grava no fim */\n        cab.quantidade++;\n    }\n    strcpy(r.nome, nome);\n    fseek(f, posicao(rrn), SEEK_SET);\n    fwrite(&r, sizeof(r), 1, f);\n    rewind(f);\n    fwrite(&cab, sizeof(cab), 1, f);\n    return rrn;\n}\n\nvoid remover(FILE *f, int rrn) {\n    struct cabecalho cab;\n    struct registro r = { {0}, 0};\n    rewind(f);\n    fread(&cab, sizeof(cab), 1, f);\n    strcpy(r.nome, \"*\");                           /* marca de removido */\n    r.proximoLivre = cab.topo;                     /* aponta para o antigo topo */\n    fseek(f, posicao(rrn), SEEK_SET);\n    fwrite(&r, sizeof(r), 1, f);\n    cab.topo = rrn;                                /* o removido vira o topo */\n    rewind(f);\n    fwrite(&cab, sizeof(cab), 1, f);\n}\n\nvoid mostrar(FILE *f) {\n    struct cabecalho cab;\n    struct registro r;\n    rewind(f);\n    fread(&cab, sizeof(cab), 1, f);\n    printf(\"topo = %d\\n\", cab.topo);\n    for (int rrn = 0; rrn < cab.quantidade; rrn++) {\n        fread(&r, sizeof(r), 1, f);\n        if (r.nome[0] == '*') {\n            printf(\"RRN %d: * -> %d\\n\", rrn, r.proximoLivre);\n        } else {\n            printf(\"RRN %d: %s\\n\", rrn, r.nome);\n        }\n    }\n}\n\nint main(void) {\n    FILE *f = fopen(\"livres.dat\", \"w+b\");\n    struct cabecalho cab = {-1, 0};\n    fwrite(&cab, sizeof(cab), 1, f);\n    for (char c = 'A'; c <= 'F'; c++) {\n        char nome[2] = {c, 0};\n        inserir(f, nome);\n    }\n    remover(f, 2);\n    remover(f, 4);\n    inserir(f, \"G\");\n    inserir(f, \"H\");\n    inserir(f, \"I\");\n    mostrar(f);\n    fclose(f);\n    return 0;\n}","steps":[{"line":81,"caption":"O arquivo tem 6 registros (A a F), nos RRNs 0 a 5, e nenhum está livre. O cabeçalho guarda topo = -1. Vamos remover dois registros e depois inserir outros.","vars":{"topo (no arquivo)":-1,"quantidade":6},"rows":[[{"s":0,"n":7,"i":[["A","",5],["B","",6],["C","",7],["D","",8],["E","",9],["F","",10],["·","g",0]],"l":"arquivo (RRN 0, 1, 2...)"}],[{"i":[],"l":"pilha de livres (vazia)"}]],"stack":"main"},{"line":48,"caption":"Remover o registro de RRN 2. O programa leu o cabeçalho e agora prepara a marca de removido, um asterisco (*).","vars":{"topo (no arquivo)":-1,"quantidade":6},"rows":[[{"s":0,"n":7,"i":[["A","",5],["B","",6],["C","c",7],["D","",8],["E","",9],["F","",10],["·","g",0]],"l":"arquivo (RRN 0, 1, 2...)"}],[{"i":[],"l":"pilha de livres (vazia)"}]],"stack":"remover ← main"},{"line":49,"caption":"O registro removido vai apontar para o antigo topo da pilha, que é -1.","vars":{"topo (no arquivo)":-1,"quantidade":6},"rows":[[{"s":0,"n":7,"i":[["A","",5],["B","",6],["C","c",7],["D","",8],["E","",9],["F","",10],["·","g",0]],"l":"arquivo (RRN 0, 1, 2...)"}],[{"i":[],"l":"pilha de livres (vazia)"}],[{"i":[["*","",0]],"l":"registro na memória"}]],"stack":"remover ← main"},{"line":50,"caption":"Gravamos o registro marcado no lugar do RRN 2: ele guarda \"* → -1\" (o próximo livre).","vars":{"topo (no arquivo)":-1,"quantidade":6},"rows":[[{"s":0,"n":7,"i":[["A","",5],["B","",6],["C","c",7],["D","",8],["E","",9],["F","",10],["·","g",0]],"l":"arquivo (RRN 0, 1, 2...)"}],[{"i":[],"l":"pilha de livres (vazia)"}],[{"i":[["*→-1","p",0]],"l":"registro na memória"}]],"stack":"remover ← main"},{"line":52,"caption":"No arquivo, o RRN 2 já aparece como removido. Falta atualizar o topo da pilha.","vars":{"topo (no arquivo)":-1,"quantidade":6},"rows":[[{"s":0,"n":7,"i":[["A","",5],["B","",6],["*→-1","c",0],["D","",8],["E","",9],["F","",10],["·","g",0]],"l":"arquivo (RRN 0, 1, 2...)"}],[{"i":[],"l":"pilha de livres (vazia)"}],[{"i":[["*→-1","",0]],"l":"registro na memória"}]],"stack":"remover ← main"},{"line":53,"caption":"O removido vira o topo da pilha: o novo topo é 2. Gravamos o cabeçalho com esse valor.","vars":{"topo (no arquivo)":-1,"quantidade":6,"novo topo":2},"rows":[[{"s":0,"n":7,"i":[["A","",5],["B","",6],["*→-1","c",0],["D","",8],["E","",9],["F","",10],["·","g",0]],"l":"arquivo (RRN 0, 1, 2...)"}],[{"i":[],"l":"pilha de livres (vazia)"}],[{"i":[["*→-1","",0]],"l":"registro na memória"}]],"stack":"remover ← main"},{"line":48,"caption":"Remover o registro de RRN 4. O programa leu o cabeçalho e agora prepara a marca de removido, um asterisco (*).","vars":{"topo (no arquivo)":2,"quantidade":6},"rows":[[{"s":0,"n":7,"i":[["A","",5],["B","",6],["*→-1","",0],["D","",8],["E","c",9],["F","",10],["·","g",0]],"l":"arquivo (RRN 0, 1, 2...)"}],[{"i":[["2","",2]],"l":"pilha de livres (topo primeiro)"}]],"stack":"remover ← main"},{"line":49,"caption":"O registro removido vai apontar para o antigo topo da pilha, que é 2.","vars":{"topo (no arquivo)":2,"quantidade":6},"rows":[[{"s":0,"n":7,"i":[["A","",5],["B","",6],["*→-1","",0],["D","",8],["E","c",9],["F","",10],["·","g",0]],"l":"arquivo (RRN 0, 1, 2...)"}],[{"i":[["2","",2]],"l":"pilha de livres (topo primeiro)"}],[{"i":[["*","",0]],"l":"registro na memória"}]],"stack":"remover ← main"},{"line":50,"caption":"Gravamos o registro marcado no lugar do RRN 4: ele guarda \"* → 2\" (o próximo livre).","vars":{"topo (no arquivo)":2,"quantidade":6},"rows":[[{"s":0,"n":7,"i":[["A","",5],["B","",6],["*→-1","",0],["D","",8],["E","c",9],["F","",10],["·","g",0]],"l":"arquivo (RRN 0, 1, 2...)"}],[{"i":[["2","",2]],"l":"pilha de livres (topo primeiro)"}],[{"i":[["*→2","p",0]],"l":"registro na memória"}]],"stack":"remover ← main"},{"line":52,"caption":"No arquivo, o RRN 4 já aparece como removido. Falta atualizar o topo da pilha.","vars":{"topo (no arquivo)":2,"quantidade":6},"rows":[[{"s":0,"n":7,"i":[["A","",5],["B","",6],["*→-1","",0],["D","",8],["*→2","c",0],["F","",10],["·","g",0]],"l":"arquivo (RRN 0, 1, 2...)"}],[{"i":[["2","",2]],"l":"pilha de livres (topo primeiro)"}],[{"i":[["*→2","",0]],"l":"registro na memória"}]],"stack":"remover ← main"},{"line":53,"caption":"O removido vira o topo da pilha: o novo topo é 4. Gravamos o cabeçalho com esse valor.","vars":{"topo (no arquivo)":2,"quantidade":6,"novo topo":4},"rows":[[{"s":0,"n":7,"i":[["A","",5],["B","",6],["*→-1","",0],["D","",8],["*→2","c",0],["F","",10],["·","g",0]],"l":"arquivo (RRN 0, 1, 2...)"}],[{"i":[["2","",2]],"l":"pilha de livres (topo primeiro)"}],[{"i":[["*→2","",0]],"l":"registro na memória"}]],"stack":"remover ← main"},{"line":24,"caption":"Inserir \"G\". O programa leu o cabeçalho: o topo é 4, então há um registro livre para reaproveitar.","vars":{"topo (no arquivo)":4,"quantidade":6},"rows":[[{"s":0,"n":7,"i":[["A","",5],["B","",6],["*→-1","",0],["D","",8],["*→2","",0],["F","",10],["·","g",0]],"l":"arquivo (RRN 0, 1, 2...)"}],[{"i":[["4","",4],["2","",2]],"l":"pilha de livres (topo primeiro)"}]],"stack":"inserir ← main"},{"line":27,"caption":"O topo é o RRN 4. O novo registro vai ocupar esse buraco. O novo topo será o \"próximo livre\" que o registro 4 guardava.","vars":{"topo (no arquivo)":4,"quantidade":6},"rows":[[{"s":0,"n":7,"i":[["A","",5],["B","",6],["*→-1","",0],["D","",8],["*→2","c",0],["F","",10],["·","g",0]],"l":"arquivo (RRN 0, 1, 2...)"}],[{"i":[["4","",4],["2","",2]],"l":"pilha de livres (topo primeiro)"}]],"stack":"inserir ← main"},{"line":36,"caption":"O registro \"G\" será gravado no RRN 4.","vars":{"topo (no arquivo)":4,"quantidade":6},"rows":[[{"s":0,"n":7,"i":[["A","",5],["B","",6],["*→-1","",0],["D","",8],["*→2","c",0],["F","",10],["·","g",0]],"l":"arquivo (RRN 0, 1, 2...)"}],[{"i":[["4","",4],["2","",2]],"l":"pilha de livres (topo primeiro)"}],[{"i":[["G","p",11]],"l":"registro na memória"}]],"stack":"inserir ← main"},{"line":38,"caption":"Registro gravado no RRN 4. Agora o cabeçalho passa a ter topo = 2 e quantidade = 6.","vars":{"topo (no arquivo)":4,"quantidade":6,"novo topo":2},"rows":[[{"s":0,"n":7,"i":[["A","",5],["B","",6],["*→-1","",0],["D","",8],["G","p",11],["F","",10],["·","g",0]],"l":"arquivo (RRN 0, 1, 2...)"}],[{"i":[["4","",4],["0","",0],["0","",0],["0","",0],["0","",0],["0","",0],["0","",0],["0","",0],["0","",0],["0","",0]],"l":"pilha de livres (topo primeiro)"}],[{"i":[["G","p",11]],"l":"registro na memória"}]],"stack":"inserir ← main"},{"line":24,"caption":"Inserir \"H\". O programa leu o cabeçalho: o topo é 2, então há um registro livre para reaproveitar.","vars":{"topo (no arquivo)":2,"quantidade":6},"rows":[[{"s":0,"n":7,"i":[["A","",5],["B","",6],["*→-1","",0],["D","",8],["G","",11],["F","",10],["·","g",0]],"l":"arquivo (RRN 0, 1, 2...)"}],[{"i":[["2","",2]],"l":"pilha de livres (topo primeiro)"}]],"stack":"inserir ← main"},{"line":27,"caption":"O topo é o RRN 2. O novo registro vai ocupar esse buraco. O novo topo será o \"próximo livre\" que o registro 2 guardava.","vars":{"topo (no arquivo)":2,"quantidade":6},"rows":[[{"s":0,"n":7,"i":[["A","",5],["B","",6],["*→-1","c",0],["D","",8],["G","",11],["F","",10],["·","g",0]],"l":"arquivo (RRN 0, 1, 2...)"}],[{"i":[["2","",2]],"l":"pilha de livres (topo primeiro)"}]],"stack":"inserir ← main"},{"line":36,"caption":"O registro \"H\" será gravado no RRN 2.","vars":{"topo (no arquivo)":2,"quantidade":6},"rows":[[{"s":0,"n":7,"i":[["A","",5],["B","",6],["*→-1","c",0],["D","",8],["G","",11],["F","",10],["·","g",0]],"l":"arquivo (RRN 0, 1, 2...)"}],[{"i":[["2","",2]],"l":"pilha de livres (topo primeiro)"}],[{"i":[["H","p",0]],"l":"registro na memória"}]],"stack":"inserir ← main"},{"line":38,"caption":"Registro gravado no RRN 2. Agora o cabeçalho passa a ter topo = -1 e quantidade = 6.","vars":{"topo (no arquivo)":2,"quantidade":6,"novo topo":-1},"rows":[[{"s":0,"n":7,"i":[["A","",5],["B","",6],["H","p",0],["D","",8],["G","",11],["F","",10],["·","g",0]],"l":"arquivo (RRN 0, 1, 2...)"}],[{"i":[["2","",2],["0","",0],["0","",0],["0","",0],["0","",0],["0","",0],["0","",0],["0","",0],["0","",0],["0","",0]],"l":"pilha de livres (topo primeiro)"}],[{"i":[["H","p",0]],"l":"registro na memória"}]],"stack":"inserir ← main"},{"line":24,"caption":"Inserir \"I\". O programa leu o cabeçalho: o topo é -1, então não há registro livre.","vars":{"topo (no arquivo)":-1,"quantidade":6},"rows":[[{"s":0,"n":7,"i":[["A","",5],["B","",6],["H","",0],["D","",8],["G","",11],["F","",10],["·","g",0]],"l":"arquivo (RRN 0, 1, 2...)"}],[{"i":[],"l":"pilha de livres (vazia)"}]],"stack":"inserir ← main"},{"line":32,"caption":"Não há registros livres (topo = -1). O novo registro vai para o fim do arquivo, no RRN 6.","vars":{"topo (no arquivo)":-1,"quantidade":6},"rows":[[{"s":0,"n":7,"i":[["A","",5],["B","",6],["H","",0],["D","",8],["G","",11],["F","",10],["·","c",0]],"l":"arquivo (RRN 0, 1, 2...)"}],[{"i":[],"l":"pilha de livres (vazia)"}]],"stack":"inserir ← main"},{"line":36,"caption":"O registro \"I\" será gravado no RRN 6.","vars":{"topo (no arquivo)":-1,"quantidade":6},"rows":[[{"s":0,"n":7,"i":[["A","",5],["B","",6],["H","",0],["D","",8],["G","",11],["F","",10],["·","c",0]],"l":"arquivo (RRN 0, 1, 2...)"}],[{"i":[],"l":"pilha de livres (vazia)"}],[{"i":[["I","p",1]],"l":"registro na memória"}]],"stack":"inserir ← main"},{"line":38,"caption":"Registro gravado no RRN 6. Agora o cabeçalho passa a ter topo = -1 e quantidade = 7.","vars":{"topo (no arquivo)":-1,"quantidade":6,"novo topo":-1},"rows":[[{"s":0,"n":7,"i":[["A","",5],["B","",6],["H","",0],["D","",8],["G","",11],["F","",10],["·","c",0]],"l":"arquivo (RRN 0, 1, 2...)"}],[{"i":[],"l":"pilha de livres (vazia)"}],[{"i":[["I","p",1]],"l":"registro na memória"}]],"stack":"inserir ← main"},{"line":86,"caption":"Pronto. A pilha de livres está vazia e o arquivo tem 7 registros: A, B, H, D, G, F, I. Os buracos dos RRNs 4 e 2 foram reaproveitados, nessa ordem (o último removido foi o primeiro a voltar).","vars":{"topo (no arquivo)":-1,"quantidade":7},"rows":[[{"s":0,"n":7,"i":[["A","",5],["B","",6],["H","",0],["D","",8],["G","",11],["F","",10],["I","",1]],"l":"arquivo (RRN 0, 1, 2...)"}],[{"i":[],"l":"pilha de livres (vazia)"}]],"stack":"main"}]}
```

### Compactar o arquivo

O programa abaixo copia um arquivo de 8 registros, em que os RRNs 1, 4 e 5 foram removidos. Os removidos são pulados. No final, o arquivo novo tem 5 registros e a pilha de livres está vazia.

```codigo
{"title":"Compactação passo a passo","code":"#include <stdio.h>\n#include <string.h>\n\nstruct cabecalho {\n    int topo;                      /* RRN do primeiro registro livre (-1 se não há) */\n    int quantidade;                /* quantos registros o arquivo tem */\n};\n\nstruct registro {\n    char nome[12];                 /* se nome[0] == '*', o registro foi removido */\n    int proximoLivre;              /* só vale nos removidos */\n};\n\n/* Copia o arquivo para outro, pulando os registros removidos */\nvoid compactar(const char *origem, const char *destino) {\n    FILE *in = fopen(origem, \"rb\");\n    FILE *out = fopen(destino, \"wb\");\n    struct cabecalho cab, novo = {-1, 0};\n    struct registro r;\n    fread(&cab, sizeof(cab), 1, in);\n    fwrite(&novo, sizeof(novo), 1, out);           /* cabeçalho provisório */\n    for (int rrn = 0; rrn < cab.quantidade; rrn++) {\n        fread(&r, sizeof(r), 1, in);\n        if (r.nome[0] == '*') {\n            continue;                              /* pula os removidos */\n        }\n        fwrite(&r, sizeof(r), 1, out);\n        novo.quantidade++;\n    }\n    rewind(out);\n    fwrite(&novo, sizeof(novo), 1, out);           /* cabeçalho certo */\n    fclose(in);\n    fclose(out);\n}\n\nint main(void) {\n    FILE *f = fopen(\"antigo.dat\", \"wb\");\n    struct cabecalho cab = {5, 8};\n    struct registro regs[8] = { {\"A\", 0}, {\"*\", -1}, {\"C\", 0}, {\"D\", 0}, {\"*\", 1}, {\"*\", 4}, {\"G\", 0}, {\"H\", 0}};\n    fwrite(&cab, sizeof(cab), 1, f);\n    fwrite(regs, sizeof(regs[0]), 8, f);\n    fclose(f);\n    compactar(\"antigo.dat\", \"novo.dat\");\n    f = fopen(\"novo.dat\", \"rb\");\n    fread(&cab, sizeof(cab), 1, f);\n    printf(\"topo = %d, quantidade = %d\\n\", cab.topo, cab.quantidade);\n    for (int i = 0; i < cab.quantidade; i++) {\n        fread(&regs[0], sizeof(regs[0]), 1, f);\n        printf(\"RRN %d: %s\\n\", i, regs[0].nome);\n    }\n    fclose(f);\n    return 0;\n}","steps":[{"line":22,"caption":"Vamos copiar o arquivo antigo (8 registros, 3 deles removidos) para um arquivo novo, pulando os removidos. O cabeçalho do arquivo novo é provisório: topo = -1 e quantidade = 0.","vars":{},"rows":[[{"s":0,"n":8,"i":[["A","",5],["*→-1","",0],["C","",7],["D","",8],["*→1","",0],["*→4","",0],["G","",11],["H","",0]],"l":"arquivo antigo (com removidos)"}],[{"s":0,"n":8,"i":[["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0]],"l":"arquivo novo (compactado)"}]],"stack":"compactar ← main"},{"line":24,"caption":"Lemos o registro de RRN 0: A. Não está removido.","vars":{"RRN antigo":0},"rows":[[{"s":0,"n":8,"i":[["A","c",5],["*→-1","",0],["C","",7],["D","",8],["*→1","",0],["*→4","",0],["G","",11],["H","",0]],"l":"arquivo antigo (com removidos)"}],[{"s":0,"n":8,"i":[["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0]],"l":"arquivo novo (compactado)"}]],"stack":"compactar ← main"},{"line":27,"caption":"Copiamos o A para o arquivo novo. O RRN antigo 0 vira o RRN novo 0.","vars":{"RRN antigo":0,"RRN novo":0},"rows":[[{"s":0,"n":8,"i":[["A","p",5],["*→-1","",0],["C","",7],["D","",8],["*→1","",0],["*→4","",0],["G","",11],["H","",0]],"l":"arquivo antigo (com removidos)"}],[{"s":0,"n":8,"i":[["·","c",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0]],"l":"arquivo novo (compactado)"}]],"stack":"compactar ← main"},{"line":24,"caption":"Lemos o registro de RRN 1. Ele começa com * : está removido.","vars":{"RRN antigo":1},"rows":[[{"s":0,"n":8,"i":[["A","",5],["*→-1","c",0],["C","",7],["D","",8],["*→1","",0],["*→4","",0],["G","",11],["H","",0]],"l":"arquivo antigo (com removidos)"}],[{"s":0,"n":8,"i":[["A","",5],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0]],"l":"arquivo novo (compactado)"}]],"stack":"compactar ← main"},{"line":25,"caption":"Registro removido: o continue pula a cópia. O arquivo novo continua com 1 registro.","vars":{"RRN antigo":1,"RRN novo":1},"rows":[[{"s":0,"n":8,"i":[["A","",5],["*→-1","c",0],["C","",7],["D","",8],["*→1","",0],["*→4","",0],["G","",11],["H","",0]],"l":"arquivo antigo (com removidos)"}],[{"s":0,"n":8,"i":[["A","",5],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0]],"l":"arquivo novo (compactado)"}]],"stack":"compactar ← main"},{"line":24,"caption":"Lemos o registro de RRN 2: C. Não está removido.","vars":{"RRN antigo":2},"rows":[[{"s":0,"n":8,"i":[["A","",5],["*→-1","",0],["C","c",7],["D","",8],["*→1","",0],["*→4","",0],["G","",11],["H","",0]],"l":"arquivo antigo (com removidos)"}],[{"s":0,"n":8,"i":[["A","",5],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0]],"l":"arquivo novo (compactado)"}]],"stack":"compactar ← main"},{"line":27,"caption":"Copiamos o C para o arquivo novo. O RRN antigo 2 vira o RRN novo 1.","vars":{"RRN antigo":2,"RRN novo":1},"rows":[[{"s":0,"n":8,"i":[["A","",5],["*→-1","",0],["C","p",7],["D","",8],["*→1","",0],["*→4","",0],["G","",11],["H","",0]],"l":"arquivo antigo (com removidos)"}],[{"s":0,"n":8,"i":[["A","",5],["·","c",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0]],"l":"arquivo novo (compactado)"}]],"stack":"compactar ← main"},{"line":24,"caption":"Lemos o registro de RRN 3: D. Não está removido.","vars":{"RRN antigo":3},"rows":[[{"s":0,"n":8,"i":[["A","",5],["*→-1","",0],["C","",7],["D","c",8],["*→1","",0],["*→4","",0],["G","",11],["H","",0]],"l":"arquivo antigo (com removidos)"}],[{"s":0,"n":8,"i":[["A","",5],["C","",7],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0]],"l":"arquivo novo (compactado)"}]],"stack":"compactar ← main"},{"line":27,"caption":"Copiamos o D para o arquivo novo. O RRN antigo 3 vira o RRN novo 2.","vars":{"RRN antigo":3,"RRN novo":2},"rows":[[{"s":0,"n":8,"i":[["A","",5],["*→-1","",0],["C","",7],["D","p",8],["*→1","",0],["*→4","",0],["G","",11],["H","",0]],"l":"arquivo antigo (com removidos)"}],[{"s":0,"n":8,"i":[["A","",5],["C","",7],["·","c",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0]],"l":"arquivo novo (compactado)"}]],"stack":"compactar ← main"},{"line":24,"caption":"Lemos o registro de RRN 4. Ele começa com * : está removido.","vars":{"RRN antigo":4},"rows":[[{"s":0,"n":8,"i":[["A","",5],["*→-1","",0],["C","",7],["D","",8],["*→1","c",0],["*→4","",0],["G","",11],["H","",0]],"l":"arquivo antigo (com removidos)"}],[{"s":0,"n":8,"i":[["A","",5],["C","",7],["D","",8],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0]],"l":"arquivo novo (compactado)"}]],"stack":"compactar ← main"},{"line":25,"caption":"Registro removido: o continue pula a cópia. O arquivo novo continua com 3 registros.","vars":{"RRN antigo":4,"RRN novo":3},"rows":[[{"s":0,"n":8,"i":[["A","",5],["*→-1","",0],["C","",7],["D","",8],["*→1","c",0],["*→4","",0],["G","",11],["H","",0]],"l":"arquivo antigo (com removidos)"}],[{"s":0,"n":8,"i":[["A","",5],["C","",7],["D","",8],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0]],"l":"arquivo novo (compactado)"}]],"stack":"compactar ← main"},{"line":24,"caption":"Lemos o registro de RRN 5. Ele começa com * : está removido.","vars":{"RRN antigo":5},"rows":[[{"s":0,"n":8,"i":[["A","",5],["*→-1","",0],["C","",7],["D","",8],["*→1","",0],["*→4","c",0],["G","",11],["H","",0]],"l":"arquivo antigo (com removidos)"}],[{"s":0,"n":8,"i":[["A","",5],["C","",7],["D","",8],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0]],"l":"arquivo novo (compactado)"}]],"stack":"compactar ← main"},{"line":25,"caption":"Registro removido: o continue pula a cópia. O arquivo novo continua com 3 registros.","vars":{"RRN antigo":5,"RRN novo":3},"rows":[[{"s":0,"n":8,"i":[["A","",5],["*→-1","",0],["C","",7],["D","",8],["*→1","",0],["*→4","c",0],["G","",11],["H","",0]],"l":"arquivo antigo (com removidos)"}],[{"s":0,"n":8,"i":[["A","",5],["C","",7],["D","",8],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0]],"l":"arquivo novo (compactado)"}]],"stack":"compactar ← main"},{"line":24,"caption":"Lemos o registro de RRN 6: G. Não está removido.","vars":{"RRN antigo":6},"rows":[[{"s":0,"n":8,"i":[["A","",5],["*→-1","",0],["C","",7],["D","",8],["*→1","",0],["*→4","",0],["G","c",11],["H","",0]],"l":"arquivo antigo (com removidos)"}],[{"s":0,"n":8,"i":[["A","",5],["C","",7],["D","",8],["·","g",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0]],"l":"arquivo novo (compactado)"}]],"stack":"compactar ← main"},{"line":27,"caption":"Copiamos o G para o arquivo novo. O RRN antigo 6 vira o RRN novo 3.","vars":{"RRN antigo":6,"RRN novo":3},"rows":[[{"s":0,"n":8,"i":[["A","",5],["*→-1","",0],["C","",7],["D","",8],["*→1","",0],["*→4","",0],["G","p",11],["H","",0]],"l":"arquivo antigo (com removidos)"}],[{"s":0,"n":8,"i":[["A","",5],["C","",7],["D","",8],["·","c",0],["·","g",0],["·","g",0],["·","g",0],["·","g",0]],"l":"arquivo novo (compactado)"}]],"stack":"compactar ← main"},{"line":24,"caption":"Lemos o registro de RRN 7: H. Não está removido.","vars":{"RRN antigo":7},"rows":[[{"s":0,"n":8,"i":[["A","",5],["*→-1","",0],["C","",7],["D","",8],["*→1","",0],["*→4","",0],["G","",11],["H","c",0]],"l":"arquivo antigo (com removidos)"}],[{"s":0,"n":8,"i":[["A","",5],["C","",7],["D","",8],["G","",11],["·","g",0],["·","g",0],["·","g",0],["·","g",0]],"l":"arquivo novo (compactado)"}]],"stack":"compactar ← main"},{"line":27,"caption":"Copiamos o H para o arquivo novo. O RRN antigo 7 vira o RRN novo 4.","vars":{"RRN antigo":7,"RRN novo":4},"rows":[[{"s":0,"n":8,"i":[["A","",5],["*→-1","",0],["C","",7],["D","",8],["*→1","",0],["*→4","",0],["G","",11],["H","p",0]],"l":"arquivo antigo (com removidos)"}],[{"s":0,"n":8,"i":[["A","",5],["C","",7],["D","",8],["G","",11],["·","c",0],["·","g",0],["·","g",0],["·","g",0]],"l":"arquivo novo (compactado)"}]],"stack":"compactar ← main"},{"line":30,"caption":"Acabou o arquivo antigo. O arquivo novo tem 5 registros. Agora voltamos ao começo e gravamos o cabeçalho certo: topo = -1 e quantidade = 5.","vars":{},"rows":[[{"s":0,"n":8,"i":[["A","",5],["*→-1","",0],["C","",7],["D","",8],["*→1","",0],["*→4","",0],["G","",11],["H","",0]],"l":"arquivo antigo (com removidos)"}],[{"s":0,"n":8,"i":[["A","p",5],["C","p",7],["D","p",8],["G","p",11],["H","p",0],["·","g",0],["·","g",0],["·","g",0]],"l":"arquivo novo (compactado)"}]],"stack":"compactar ← main"},{"line":44,"caption":"Resultado: os RRNs mudaram. A continua 0, C passou de 2 para 1, D de 3 para 2, G de 6 para 3 e H de 7 para 4. Quem guardava os RRNs antigos precisa ser atualizado.","vars":{},"rows":[[{"s":0,"n":8,"i":[["A","",5],["*→-1","",0],["C","",7],["D","",8],["*→1","",0],["*→4","",0],["G","",11],["H","",0]],"l":"arquivo antigo (com removidos)"}],[{"s":0,"n":8,"i":[["A","p",5],["C","p",7],["D","p",8],["G","p",11],["H","p",0],["·","g",0],["·","g",0],["·","g",0]],"l":"arquivo novo (compactado)"}]],"stack":"main"}]}
```

## Teste rápido

```quiz
{
  "question": "Por que a lista de registros livres de um arquivo de tamanho fixo se comporta como uma pilha?",
  "options": [
    { "text": "Porque o último registro removido é o primeiro a ser reaproveitado", "correct": true },
    { "text": "Porque o primeiro registro removido é o primeiro a ser reaproveitado", "correct": false },
    { "text": "Porque os registros livres ficam sempre ordenados pelo RRN", "correct": false }
  ],
  "correctFeedback": "✅ Correto! O cabeçalho aponta para o último removido (topo), e é ele que a próxima inserção usa. Isso é LIFO.",
  "incorrectFeedback": "❌ Ainda não. Quem aparece no cabeçalho é sempre o último registro removido, e a inserção usa o topo."
}
```

```quiz
{
  "question": "O que acontece com os RRNs dos registros depois de uma compactação?",
  "options": [
    { "text": "Continuam os mesmos", "correct": false },
    { "text": "Mudam: os registros que estavam depois de um removido recuam", "correct": true },
    { "text": "Todos passam a valer -1", "correct": false }
  ],
  "correctFeedback": "✅ Correto! Os registros ocupam os buracos, então os RRNs diminuem, e índices ou referências guardadas precisam ser atualizados.",
  "incorrectFeedback": "❌ Ainda não. Ao copiar pulando os removidos, cada registro ganha um RRN novo, menor ou igual ao antigo."
}
```

## Exercícios de fixação desta página

1. Por que não apagamos de verdade um registro do meio do arquivo?
2. O topo é -1 e os registros de RRN 0 a 4 estão em uso. Remova os RRNs 2 e 0, nessa ordem. Depois insira dois registros novos. Em que RRNs eles ficam?
3. O que muda nos RRNs depois da compactação?
4. Quando vale a pena compactar em vez de apenas reaproveitar os registros livres?
