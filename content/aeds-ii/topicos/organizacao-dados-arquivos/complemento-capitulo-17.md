## Objetivos de aprendizagem

- Classificar os níveis da **hierarquia de armazenamento**.
- Explicar o **buffering duplo** e quando ele ajuda.
- Comparar os métodos de **alocação** de blocos.
- Reconhecer as **operações básicas** sobre arquivos.

## Hierarquia de armazenamento

Quanto mais perto da CPU, mais rápida e mais cara é a memória.

```desafio
{
  "tipo": "classificar",
  "title": "Em qual nível fica cada memória?",
  "opcoes": [
    "Primário",
    "Secundário",
    "Terciário"
  ],
  "itens": [
    {
      "texto": "Cache da CPU",
      "resposta": 0,
      "dica": "A CPU acessa direto, em nanossegundos."
    },
    {
      "texto": "Memória principal (DRAM)",
      "resposta": 0,
      "dica": "É a RAM, de acesso direto pela CPU."
    },
    {
      "texto": "Disco rígido",
      "resposta": 1,
      "dica": "Guarda os arquivos, é não volátil."
    },
    {
      "texto": "CD / DVD",
      "resposta": 2,
      "dica": "Mídia removível, consultada de vez em quando."
    },
    {
      "texto": "Fita magnética",
      "resposta": 2,
      "dica": "Mídia removível, de acesso sequencial, usada em backup."
    }
  ],
  "resolucao": [
    "**Primário**: cache e DRAM, rápidos e voláteis. **Secundário**: disco, grande e não volátil. **Terciário**: mídias removíveis (óptica e fita), as mais lentas.",
    "Dados em disco precisam ser copiados para a RAM antes de a CPU usá-los."
  ]
}
```

## Buffering duplo

Com **dois buffers**, o disco enche um enquanto a CPU processa o outro. Os dois trabalham ao mesmo tempo.

```buffering
{
  "title": "Um buffer ou dois?",
  "dica": "Mude o tempo do disco e o da CPU. Quando o buffering duplo mais ajuda?",
  "blocos": 5,
  "leitura": 2,
  "cpu": 1
}
```

Clique em **Executar** e confira os mesmos números no código em C.

```codigo
{
  "title": "Buffering duplo passo a passo",
  "code": [
    "#include <stdio.h>",
    "",
    "#define BLOCOS 5",
    "#define T_LEITURA 2                /* tempo para o disco entregar um bloco */",
    "#define T_CPU 1                    /* tempo para a CPU processar um bloco */",
    "",
    "int main(void) {",
    "    int buffer[2] = {-1, -1};      /* bloco que está em cada buffer (A = 0, B = 1) */",
    "    int tempo = 0;",
    "",
    "    buffer[0] = 0;                 /* o primeiro bloco precisa ser lido antes de tudo */",
    "    tempo += T_LEITURA;",
    "    for (int i = 0; i < BLOCOS; i++) {",
    "        int outro = 1 - i % 2;     /* o buffer que não está sendo processado */",
    "        int passo = T_CPU;",
    "        if (i + 1 < BLOCOS) {",
    "            buffer[outro] = i + 1; /* o disco enche o outro buffer... */",
    "            if (T_LEITURA > passo) {",
    "                passo = T_LEITURA; /* ...enquanto a CPU processa o bloco i */",
    "            }",
    "        }",
    "        tempo += passo;",
    "    }",
    "    printf(\"com buffering duplo: %d, sem: %d\\n\", tempo, BLOCOS * (T_LEITURA + T_CPU));",
    "    printf(\"no fim: buffer A tem o bloco %d, buffer B tem o bloco %d\\n\", buffer[0], buffer[1]);",
    "    return 0;",
    "}"
  ],
  "steps": [
    {
      "line": 11,
      "caption": "Vamos ler 5 blocos. Cada bloco leva 2 unidades de tempo para o disco entregar e 1 unidade para a CPU processar. No buffering duplo há dois buffers, A e B. Cada bichinho é um bloco.",
      "vars": {"tempo": 0},
      "rows": [[{"s": 0, "n": 5, "i": [["0", "", 2], ["1", "", 3], ["2", "", 4], ["3", "", 5], ["4", "", 6]], "l": "blocos no disco"}], [{"s": 0, "n": 2, "i": [["·", "g", 0]], "l": "buffer A"}, {"s": 3, "n": 2, "i": [["·", "g", 0]], "l": "buffer B"}], [{"s": 0, "n": 5, "i": [["0", "", 5]], "l": "tempo gasto"}]],
      "stack": "main"
    },
    {
      "line": 13,
      "caption": "O bloco 0 foi lido para o buffer A. Nesse começo ninguém tem o que processar, então o tempo gasto até aqui é 2.",
      "vars": {"tempo": 2},
      "rows": [[{"s": 0, "n": 5, "i": [["0", "", 2], ["1", "", 3], ["2", "", 4], ["3", "", 5], ["4", "", 6]], "l": "blocos no disco"}], [{"s": 0, "n": 2, "i": [["0", "", 2]], "l": "buffer A"}, {"s": 3, "n": 2, "i": [["·", "g", 0]], "l": "buffer B"}], [{"s": 0, "n": 5, "i": [["2", "", 5]], "l": "tempo gasto"}]],
      "stack": "main"
    },
    {
      "line": 16,
      "caption": "A CPU vai processar o bloco 0, que está no buffer A.",
      "vars": {"CPU processa": "bloco 0 (buffer A)", "i": 0, "tempo": 2},
      "rows": [[{"s": 0, "n": 5, "i": [["0", "c", 2], ["1", "", 3], ["2", "", 4], ["3", "", 5], ["4", "", 6]], "l": "blocos no disco"}], [{"s": 0, "n": 2, "i": [["0", "c", 2]], "l": "buffer A"}, {"s": 3, "n": 2, "i": [["·", "g", 0]], "l": "buffer B"}], [{"s": 0, "n": 5, "i": [["2", "", 5]], "l": "tempo gasto"}]],
      "stack": "main"
    },
    {
      "line": 17,
      "caption": "Ao mesmo tempo, o disco começa a encher o outro buffer (B) com o bloco 1. A CPU e o disco trabalham em paralelo.",
      "vars": {"CPU processa": "bloco 0 (buffer A)", "disco enche": "bloco 1 (buffer B)", "i": 0, "tempo": 2},
      "rows": [[{"s": 0, "n": 5, "i": [["0", "c", 2], ["1", "p", 3], ["2", "", 4], ["3", "", 5], ["4", "", 6]], "l": "blocos no disco"}], [{"s": 0, "n": 2, "i": [["0", "c", 2]], "l": "buffer A"}, {"s": 3, "n": 2, "i": [["1", "p", 3]], "l": "buffer B"}], [{"s": 0, "n": 5, "i": [["2", "", 5]], "l": "tempo gasto"}]],
      "stack": "main"
    },
    {
      "line": 22,
      "caption": "A CPU precisa de 1 unidade e o disco precisa de 2. Como trabalham juntos, o passo dura o maior dos dois: 2. O tempo vai de 2 para 4.",
      "vars": {"CPU processa": "bloco 0 (buffer A)", "disco enche": "bloco 1 (buffer B)", "i": 0, "passo": 2, "tempo": 2},
      "rows": [[{"s": 0, "n": 5, "i": [["0", "c", 2], ["1", "p", 3], ["2", "", 4], ["3", "", 5], ["4", "", 6]], "l": "blocos no disco"}], [{"s": 0, "n": 2, "i": [["0", "c", 2]], "l": "buffer A"}, {"s": 3, "n": 2, "i": [["1", "", 3]], "l": "buffer B"}], [{"s": 0, "n": 5, "i": [["2", "", 5]], "l": "tempo gasto"}]],
      "stack": "main"
    },
    {
      "line": 16,
      "caption": "A CPU vai processar o bloco 1, que está no buffer B.",
      "vars": {"CPU processa": "bloco 1 (buffer B)", "i": 1, "tempo": 4},
      "rows": [[{"s": 0, "n": 5, "i": [["0", "", 2], ["1", "c", 3], ["2", "", 4], ["3", "", 5], ["4", "", 6]], "l": "blocos no disco"}], [{"s": 0, "n": 2, "i": [["0", "", 2]], "l": "buffer A"}, {"s": 3, "n": 2, "i": [["1", "c", 3]], "l": "buffer B"}], [{"s": 0, "n": 5, "i": [["4", "", 5]], "l": "tempo gasto"}]],
      "stack": "main"
    },
    {
      "line": 17,
      "caption": "Ao mesmo tempo, o disco começa a encher o outro buffer (A) com o bloco 2. A CPU e o disco trabalham em paralelo.",
      "vars": {"CPU processa": "bloco 1 (buffer B)", "disco enche": "bloco 2 (buffer A)", "i": 1, "tempo": 4},
      "rows": [[{"s": 0, "n": 5, "i": [["0", "", 2], ["1", "c", 3], ["2", "p", 4], ["3", "", 5], ["4", "", 6]], "l": "blocos no disco"}], [{"s": 0, "n": 2, "i": [["2", "p", 4]], "l": "buffer A"}, {"s": 3, "n": 2, "i": [["1", "c", 3]], "l": "buffer B"}], [{"s": 0, "n": 5, "i": [["4", "", 5]], "l": "tempo gasto"}]],
      "stack": "main"
    },
    {
      "line": 22,
      "caption": "A CPU precisa de 1 unidade e o disco precisa de 2. Como trabalham juntos, o passo dura o maior dos dois: 2. O tempo vai de 4 para 6.",
      "vars": {"CPU processa": "bloco 1 (buffer B)", "disco enche": "bloco 2 (buffer A)", "i": 1, "passo": 2, "tempo": 4},
      "rows": [[{"s": 0, "n": 5, "i": [["0", "", 2], ["1", "c", 3], ["2", "p", 4], ["3", "", 5], ["4", "", 6]], "l": "blocos no disco"}], [{"s": 0, "n": 2, "i": [["2", "", 4]], "l": "buffer A"}, {"s": 3, "n": 2, "i": [["1", "c", 3]], "l": "buffer B"}], [{"s": 0, "n": 5, "i": [["4", "", 5]], "l": "tempo gasto"}]],
      "stack": "main"
    },
    {
      "line": 16,
      "caption": "A CPU vai processar o bloco 2, que está no buffer A.",
      "vars": {"CPU processa": "bloco 2 (buffer A)", "i": 2, "tempo": 6},
      "rows": [[{"s": 0, "n": 5, "i": [["0", "", 2], ["1", "", 3], ["2", "c", 4], ["3", "", 5], ["4", "", 6]], "l": "blocos no disco"}], [{"s": 0, "n": 2, "i": [["2", "c", 4]], "l": "buffer A"}, {"s": 3, "n": 2, "i": [["1", "", 3]], "l": "buffer B"}], [{"s": 0, "n": 5, "i": [["6", "", 5]], "l": "tempo gasto"}]],
      "stack": "main"
    },
    {
      "line": 17,
      "caption": "Ao mesmo tempo, o disco começa a encher o outro buffer (B) com o bloco 3. A CPU e o disco trabalham em paralelo.",
      "vars": {"CPU processa": "bloco 2 (buffer A)", "disco enche": "bloco 3 (buffer B)", "i": 2, "tempo": 6},
      "rows": [[{"s": 0, "n": 5, "i": [["0", "", 2], ["1", "", 3], ["2", "c", 4], ["3", "p", 5], ["4", "", 6]], "l": "blocos no disco"}], [{"s": 0, "n": 2, "i": [["2", "c", 4]], "l": "buffer A"}, {"s": 3, "n": 2, "i": [["3", "p", 5]], "l": "buffer B"}], [{"s": 0, "n": 5, "i": [["6", "", 5]], "l": "tempo gasto"}]],
      "stack": "main"
    },
    {
      "line": 22,
      "caption": "A CPU precisa de 1 unidade e o disco precisa de 2. Como trabalham juntos, o passo dura o maior dos dois: 2. O tempo vai de 6 para 8.",
      "vars": {"CPU processa": "bloco 2 (buffer A)", "disco enche": "bloco 3 (buffer B)", "i": 2, "passo": 2, "tempo": 6},
      "rows": [[{"s": 0, "n": 5, "i": [["0", "", 2], ["1", "", 3], ["2", "c", 4], ["3", "p", 5], ["4", "", 6]], "l": "blocos no disco"}], [{"s": 0, "n": 2, "i": [["2", "c", 4]], "l": "buffer A"}, {"s": 3, "n": 2, "i": [["3", "", 5]], "l": "buffer B"}], [{"s": 0, "n": 5, "i": [["6", "", 5]], "l": "tempo gasto"}]],
      "stack": "main"
    },
    {
      "line": 16,
      "caption": "A CPU vai processar o bloco 3, que está no buffer B.",
      "vars": {"CPU processa": "bloco 3 (buffer B)", "i": 3, "tempo": 8},
      "rows": [[{"s": 0, "n": 5, "i": [["0", "", 2], ["1", "", 3], ["2", "", 4], ["3", "c", 5], ["4", "", 6]], "l": "blocos no disco"}], [{"s": 0, "n": 2, "i": [["2", "", 4]], "l": "buffer A"}, {"s": 3, "n": 2, "i": [["3", "c", 5]], "l": "buffer B"}], [{"s": 0, "n": 5, "i": [["8", "", 5]], "l": "tempo gasto"}]],
      "stack": "main"
    },
    {
      "line": 17,
      "caption": "Ao mesmo tempo, o disco começa a encher o outro buffer (A) com o bloco 4. A CPU e o disco trabalham em paralelo.",
      "vars": {"CPU processa": "bloco 3 (buffer B)", "disco enche": "bloco 4 (buffer A)", "i": 3, "tempo": 8},
      "rows": [[{"s": 0, "n": 5, "i": [["0", "", 2], ["1", "", 3], ["2", "", 4], ["3", "c", 5], ["4", "p", 6]], "l": "blocos no disco"}], [{"s": 0, "n": 2, "i": [["4", "p", 6]], "l": "buffer A"}, {"s": 3, "n": 2, "i": [["3", "c", 5]], "l": "buffer B"}], [{"s": 0, "n": 5, "i": [["8", "", 5]], "l": "tempo gasto"}]],
      "stack": "main"
    },
    {
      "line": 22,
      "caption": "A CPU precisa de 1 unidade e o disco precisa de 2. Como trabalham juntos, o passo dura o maior dos dois: 2. O tempo vai de 8 para 10.",
      "vars": {"CPU processa": "bloco 3 (buffer B)", "disco enche": "bloco 4 (buffer A)", "i": 3, "passo": 2, "tempo": 8},
      "rows": [[{"s": 0, "n": 5, "i": [["0", "", 2], ["1", "", 3], ["2", "", 4], ["3", "c", 5], ["4", "p", 6]], "l": "blocos no disco"}], [{"s": 0, "n": 2, "i": [["4", "", 6]], "l": "buffer A"}, {"s": 3, "n": 2, "i": [["3", "c", 5]], "l": "buffer B"}], [{"s": 0, "n": 5, "i": [["8", "", 5]], "l": "tempo gasto"}]],
      "stack": "main"
    },
    {
      "line": 16,
      "caption": "A CPU vai processar o bloco 4, que está no buffer A.",
      "vars": {"CPU processa": "bloco 4 (buffer A)", "i": 4, "tempo": 10},
      "rows": [[{"s": 0, "n": 5, "i": [["0", "", 2], ["1", "", 3], ["2", "", 4], ["3", "", 5], ["4", "c", 6]], "l": "blocos no disco"}], [{"s": 0, "n": 2, "i": [["4", "c", 6]], "l": "buffer A"}, {"s": 3, "n": 2, "i": [["3", "", 5]], "l": "buffer B"}], [{"s": 0, "n": 5, "i": [["10", "", 5]], "l": "tempo gasto"}]],
      "stack": "main"
    },
    {
      "line": 22,
      "caption": "Último bloco: não há mais nada para ler, só a CPU trabalha. Gasta 1 unidade. O tempo vai de 10 para 11.",
      "vars": {"CPU processa": "bloco 4 (buffer A)", "i": 4, "passo": 1, "tempo": 10},
      "rows": [[{"s": 0, "n": 5, "i": [["0", "", 2], ["1", "", 3], ["2", "", 4], ["3", "", 5], ["4", "c", 6]], "l": "blocos no disco"}], [{"s": 0, "n": 2, "i": [["4", "c", 6]], "l": "buffer A"}, {"s": 3, "n": 2, "i": [["3", "", 5]], "l": "buffer B"}], [{"s": 0, "n": 5, "i": [["10", "", 5]], "l": "tempo gasto"}]],
      "stack": "main"
    },
    {
      "line": 24,
      "caption": "Pronto: com buffering duplo, o tempo total foi 11. Sem ele, a CPU esperaria cada leitura terminar, e o total seria 5 × (2 + 1) = 15.",
      "vars": {"tempo": 11},
      "rows": [[{"s": 0, "n": 5, "i": [["0", "", 2], ["1", "", 3], ["2", "", 4], ["3", "", 5], ["4", "", 6]], "l": "blocos no disco"}], [{"s": 0, "n": 2, "i": [["4", "", 6]], "l": "buffer A"}, {"s": 3, "n": 2, "i": [["3", "", 5]], "l": "buffer B"}], [{"s": 0, "n": 5, "i": [["11", "", 5]], "l": "tempo gasto"}]],
      "stack": "main"
    }
  ]
}
```

> **Cluster**: grupo de blocos vizinhos que o sistema operacional trata como uma unidade. Ler vários blocos em sequência economiza seeks.

## Como os blocos ficam no disco?

Escolha um método e tente **crescer** o arquivo A.

```alocacao
{
  "title": "Métodos de alocação",
  "dica": "Compare como cada método lê o arquivo, vai direto a um bloco e cresce."
}
```

## Operações básicas

```desafio
{
  "tipo": "ordem",
  "title": "Buscar um registro",
  "enunciado": "Coloque as operações na ordem em que um programa as usa para ler um registro de aluno.",
  "passos": [
    "**Open**: abre o arquivo, reserva buffers e lê o cabeçalho.",
    "**Find**: localiza o registro e traz o bloco dele para o buffer.",
    "**Read**: copia o registro atual do buffer para uma variável.",
    "**Reset**: volta ao início do arquivo para fazer uma nova busca."
  ],
  "resolucao": [
    "Primeiro **abre**, depois **localiza**, então **lê**. O **Reset** só entra se for preciso recomeçar a busca."
  ]
}
```

Uma **condição de seleção** pode ser:

- **Simples**: compara um campo com um valor, usando `=`.
- **Complexa**: usa outros operadores (`>`, `<`, `≥`) ou combina condições com `AND` e `OR`.

```desafio
{
  "tipo": "classificar",
  "title": "Simples ou complexa?",
  "opcoes": [
    "Simples",
    "Complexa"
  ],
  "itens": [
    {
      "texto": "CPF = '12345678966'",
      "resposta": 0
    },
    {
      "texto": "Salario > 30000 AND Departamento = 'Pesquisa'",
      "resposta": 1,
      "dica": "Tem dois testes ligados por AND."
    },
    {
      "texto": "Matricula = 1001",
      "resposta": 0
    },
    {
      "texto": "Idade >= 18",
      "resposta": 1,
      "dica": "Não é uma comparação de igualdade."
    }
  ],
  "resolucao": [
    "Condição simples compara **um** campo por igualdade. Qualquer outro operador, ou mais de um teste, é complexa."
  ]
}
```

## Teste rápido

```quiz
{
  "question": "Qual é a vantagem de usar dois buffers (buffering duplo) em vez de um?",
  "options": [
    { "text": "Cada bloco fica menor", "correct": false },
    { "text": "A CPU processa um bloco enquanto o disco lê o próximo", "correct": true },
    { "text": "O arquivo passa a ficar ordenado", "correct": false }
  ],
  "correctFeedback": "✅ Correto! A leitura do disco e o processamento da CPU se sobrepõem, e o tempo total diminui.",
  "incorrectFeedback": "❌ Ainda não. Com dois buffers, enquanto a CPU usa um, o disco já enche o outro."
}
```

```quiz
{
  "question": "Qual método de alocação permite ir direto ao k-ésimo bloco lendo só o índice e o próprio bloco?",
  "options": [
    { "text": "Alocação ligada", "correct": false },
    { "text": "Alocação indexada", "correct": true },
    { "text": "Nenhum: sempre é preciso ler os blocos anteriores", "correct": false }
  ],
  "correctFeedback": "✅ Correto! O índice guarda a posição de cada bloco, então basta ler o índice e ir direto ao bloco.",
  "incorrectFeedback": "❌ Ainda não. Na ligada é preciso seguir os ponteiros. Na indexada, o índice aponta direto para cada bloco."
}
```
