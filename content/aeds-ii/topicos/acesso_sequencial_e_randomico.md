# Acesso Sequencial e Acesso Randômico em Arquivos

---

## Objetivos de Aprendizagem

Ao concluir este módulo da trilha, você será capaz de:

1. Compreender como o **ponteiro de arquivo** controla a posição de leitura e escrita em bytes.
2. Explicar o funcionamento, as operações e os custos em **acessos a disco (E/S)** do **acesso sequencial** e do **acesso randômico (direto)**.
3. Relacionar o **tipo de registro** (tamanho fixo vs. tamanho variável) à viabilidade do acesso randômico por **RRN** (*Relative Record Number*).
4. Implementar operações de leitura sequencial, salto direto (`fseek`), atualização *in-place*.
5. Escolher conscientemente entre acesso sequencial e acesso randômico em diferentes cenários práticos, evitando armadilhas de desempenho em memória secundária.

---

## 1. Conexão com a Trilha: Onde Estamos?

Nos módulos anteriores desta trilha, construímos duas bases essenciais:

- Em **Organização em Memória Secundária**, vimos que o disco é muito mais lento que a memória RAM e que os dados são transferidos em **blocos (páginas)**, envolvendo custos físicos como tempo de busca (*seek*), latência e transferência.
- Em **Arquivos**, vimos como estruturar dados persistentes em **campos** e **registros** (de tamanho fixo ou variável), organizados em arquivos texto ou binários.

Agora surge a pergunta central deste módulo:

> **Uma vez que os registros estão gravados em um arquivo, como o programa navega até o registro desejado para ler, buscar, alterar ou remover dados com eficiência?**

A resposta passa por dois modelos fundamentais de navegação: **Acesso Sequencial** e **Acesso Randômico (Direto)**.

### O Ponteiro de Arquivo (Cursor)

Sempre que um programa abre um arquivo, o Sistema Operacional mantém um **ponteiro de arquivo** (também chamado de **cursor** ou *file offset*). Esse cursor é simplesmente um número inteiro que indica **em qual byte do arquivo** ocorrerá a próxima operação de leitura ou escrita.

![Ponteiro de Arquivo](img-Top1-3/ponteirodearquivo.png)

- Quando lemos ou escrevemos `k` bytes, o cursor avança automaticamente `k` posições para a frente.
- A grande diferença entre **acesso sequencial** e **acesso randômico** está em **como movemos esse cursor**:
  - No **acesso sequencial**, o cursor apenas avança em ordem, do início ao fim.
  - No **acesso randômico**, podemos reposicionar o cursor diretamente para qualquer *offset* em bytes, saltando registros intermediários.

---

## 2. Acesso Sequencial

No **acesso sequencial**, os registros são lidos ou gravados **em ordem, um após o outro**, a partir do início do arquivo até encontrar o dado desejado ou atingir o fim do arquivo (`EOF` — *End of File*).

> **Analogia:** Pense em uma fita cassete ou em ler um caderno sem índice. Para chegar à 50ª anotação, você precisa passar pelas 49 anteriores.

### Compatibilidade com Tipos de Registro

Uma grande vantagem do acesso sequencial é sua flexibilidade estrutural. Ele funciona naturalmente com:

- **Registros de tamanho fixo:** lê-se sempre a mesma quantidade de bytes por iteração.
- **Registros de tamanho variável:** seja com **delimitadores** (ex.: `;` e `\n` em arquivos CSV) ou com **indicador de tamanho** (um inteiro antes do registro informando quantos bytes ler em seguida). Como a leitura é feita em ordem, o programa sempre sabe onde termina um registro e onde começa o próximo.

![Indicador de Tamanho](img-Top1-3/indicadordetamanho.png)

### Operações Principais e Custo em E/S

Em AEDS 2, ao analisar algoritmos em **memória secundária**, a métrica dominante não é apenas o número de comparações na CPU, mas sim o **número de acessos a blocos de disco (operações de E/S)**.

Considere um arquivo com $n$ registros distribuídos em $B$ blocos no disco:

| Operação | Como funciona no acesso sequencial | Custo em E/S (blocos) |
| :--- | :--- | :--- |
| **Percurso completo** | Lê o arquivo do primeiro ao último registro (ex.: relatórios, folhas de pagamento). | `O(B)` — lê todos os $B$ blocos uma única vez |
| **Busca (arquivo desordenado)** | Lê registro a registro até achar a chave ou chegar ao `EOF`. | Melhor: `O(1)` \| Médio: $\approx \frac{B}{2}$ \| Pior: `O(B)` |
| **Busca (arquivo ordenado)** | Igual à anterior, mas permite **parada antecipada** assim que encontrar uma chave maior que a procurada. | Melhor: `O(1)` \| Médio: $\approx \frac{B}{2}$ \| Pior: `O(B)` |
| **Inserção no final (*append*)** | Posiciona no fim do arquivo e grava o novo registro. | `O(1)` |
| **Inserção ordenada** | Precisa abrir espaço no meio do arquivo — na prática, exige **reescrever** o arquivo (ou copiar para um arquivo temporário). | `O(B)` |
| **Atualização / Remoção física** | Especialmente com tamanho variável, alterar ou remover um registro no meio muda os deslocamentos seguintes, exigindo **reescrita** do arquivo. | `O(B)` |

### Pontos Fortes e Limitações

- **Pontos fortes:**
  - Simplicidade de implementação.
  - Aceita registros de tamanho variável sem desperdício de espaço (*padding*).
  - **Excelente desempenho em processamento em lote (*batch*):** como os blocos costumam estar próximos no disco, o Sistema Operacional aproveita **bufferização** e **leitura antecipada (*prefetching*)**, reduzindo drasticamente o custo médio por registro.
- **Limitações:**
  - Ineficiente para consultas pontuais frequentes (ex.: buscar 1 cliente específico entre 5 milhões de registros).
  - Manutenção de dados (atualizações e remoções frequentes no meio do arquivo) exige reescritas custosas.

```quiz
{
  "question": "Por que a remoção física de um registro no meio de um arquivo sequencial com registros de tamanho variável é uma operação custosa?",
  "options": [
    { "text": "Porque o sistema operacional proíbe apagar registros em arquivos sequenciais.", "correct": false },
    { "text": "Porque exige deslocar todos os registros posteriores, o que na prática implica reescrever grande parte ou todo o arquivo (O(B) acessos a disco).", "correct": true },
    { "text": "Porque arquivos sequenciais só aceitam registros de tamanho fixo.", "correct": false }
  ],
  "correctFeedback": "Correto! Como não é possível 'encolher' bytes no meio de um arquivo diretamente, remover fisicamente exige reescrever os dados subsequentes, custando O(B) em operações de E/S.",
  "incorrectFeedback": "Releia a tabela de operações do acesso sequencial e pense no que acontece com os bytes seguintes quando um registro do meio deixa de existir."
}
```

---

## 3. Acesso Randômico (Acesso Direto)

No **acesso randômico** (também chamado de **acesso direto** ou **acesso aleatório**), o programa pode mover o cursor diretamente para **qualquer byte do arquivo** sem precisar ler os registros anteriores.

> **Analogia:** Pense em abrir um livro diretamente na página 184 ou acessar um elemento `v[42]` de um vetor na memória RAM — você vai direto ao ponto, sem folhear as páginas anteriores.

### O Pré-requisito Fundamental: Registros de Tamanho Fixo e RRN

Para saltar diretamente até o *k*-ésimo registro de um arquivo sem ler os anteriores, precisamos conseguir **calcular exatamente em qual byte ele começa**.

Isso é trivial quando todos os registros têm o **mesmo tamanho fixo** ($T$ bytes). Nesse caso, identificamos cada registro pelo seu **RRN** (*Relative Record Number* — Número Relativo de Registro, começando em `0`):

$$\text{offset} = \text{tamanho\_cabecalho} + \text{RRN} \times \text{tamanho\_registro}$$

Se o arquivo não tiver cabeçalho ($\text{tamanho\_cabecalho} = 0$), a fórmula simplifica para:

$$\text{offset} = \text{RRN} \times \text{tamanho\_registro}$$

#### Exemplo visual

Suponha um arquivo binário com **cabeçalho de 16 bytes** e registros de alunos com **tamanho fixo de 52 bytes**:

![Ponteiro de Arquivo](img-Top1-3/registrofixoerrn.png)

Para ler o registro `RRN = 2`, o programa simplesmente posiciona o cursor no byte `120` e lê `52` bytes — **sem tocar nos registros `0` e `1`**!

> **E se os registros tiverem tamanho variável?**  
> Sem um tamanho fixo, não existe uma fórmula matemática que converta `RRN` em `offset`, pois o início do registro 2 depende do tamanho real dos registros 0 e 1. Nesses casos, o acesso direto só é possível com ajuda de uma estrutura auxiliar que guarde os *offsets* (os **índices**, tema do próximo módulo da trilha!).

### Primitivas de Controle do Cursor

As linguagens oferecem funções/métodos diretos para mover e consultar o cursor do arquivo usando três pontos de referência: **início**, **posição atual** e **fim do arquivo**.

| Ação | C (`stdio.h`) | Java (`RandomAccessFile`) | Python |
| :--- | :--- | :--- | :--- |
| Mover a partir do início | `fseek(fp, offset, SEEK_SET)` | `raf.seek(offset)` | `f.seek(offset, 0)` |
| Mover a partir da posição atual | `fseek(fp, delta, SEEK_CUR)` | `raf.seek(raf.getFilePointer() + delta)` | `f.seek(delta, 1)` |
| Mover a partir do fim | `fseek(fp, delta, SEEK_END)` | `raf.seek(raf.length() + delta)` | `f.seek(delta, 2)` |
| Consultar posição atual (bytes) | `ftell(fp)` | `raf.getFilePointer()` | `f.tell()` |
| Voltar ao início | `rewind(fp)` | `raf.seek(0)` | `f.seek(0)` |

> **Dica de AEDS 2:** Com `fseek(fp, 0, SEEK_END)` seguido de `ftell(fp)`, você descobre o **tamanho total do arquivo em bytes**. Dividindo `(tamanho_total - tamanho_cabecalho)` por `sizeof(Registro)`, você obtém imediatamente a quantidade total de registros (`n`) em `O(1)`!

### Operações Permitidas pelo Acesso Randômico

#### 1. Leitura direta por RRN — `O(1)`
Calcula-se o *offset*, chama-se `seek` e lê-se o registro. Exige **1 acesso a bloco** no disco (independentemente de o arquivo ter 100 ou 10 milhões de registros).

#### 2. Pesquisa Binária diretamente em Arquivo — `O(log n)`
Se o arquivo possuir **registros de tamanho fixo** e estiver **ordenado pela chave de busca**, o acesso randômico permite aplicar **Pesquisa Binária** diretamente sobre o disco:

1. Calcula `meio = (esq + dir) / 2`.
2. Posiciona o cursor em `meio * sizeof(Registro)` com `fseek`.
3. Lê apenas 1 registro e compara a chave.
4. Descarta metade do arquivo a cada iteração.

Para **1.000.000 de registros**, enquanto a busca sequencial pode precisar ler todo o arquivo, a pesquisa binária em arquivo encontra (ou descarta) a chave em **no máximo $\lceil \log_2(1.000.000) \rceil = 20$ leituras**!

#### 3. Atualização *in-place* (no próprio local)
Como o registro tem tamanho fixo, alterar um campo (por exemplo, atualizar a nota de um aluno ou o saldo de uma conta) **não altera o tamanho do registro**. Basta:

1. Posicionar o cursor no *offset* do registro;
2. Sobrescrever o registro modificado no mesmo lugar (`fwrite`).

Não é necessário criar arquivo temporário nem reescrever o restante do arquivo!


```quiz
{
  "question": "Um arquivo binário de acesso randômico possui um cabeçalho de 12 bytes seguido por registros de tamanho fixo de 80 bytes (RRN iniciando em 0). Em qual deslocamento (offset em bytes) começa o registro de RRN = 10?",
  "options": [
    { "text": "800 bytes", "correct": false },
    { "text": "812 bytes", "correct": true },
    { "text": "732 bytes", "correct": false },
    { "text": "892 bytes", "correct": false }
  ],
  "correctFeedback": "Correto! Pela fórmula offset = tamanho_cabecalho + RRN × tamanho_registro, temos 12 + 10 × 80 = 812 bytes.",
  "incorrectFeedback": "Lembre-se de somar o tamanho do cabeçalho ao produto RRN × tamanho_registro (com RRN começando em 0)."
}
```

---

## 4. Comparativo: Acesso Sequencial vs. Acesso Randômico

| Critério | Acesso Sequencial | Acesso Randômico (Direto) |
| :--- | :--- | :--- |
| **Tipo de registro** | Fixo ou variável | Tipicamente **tamanho fixo** (para cálculo direto de RRN) |
| **Uso de espaço em disco** | Compacto (com registros variáveis) | Pode haver desperdício interno (*padding* nos campos fixos) |
| **Leitura do registro `k`** | `O(k)` — precisa percorrer `0..k-1` | `O(1)` — salto direto pelo *offset* |
| **Busca por chave (desordenado)** | `O(B)` blocos | `O(B)` blocos (sem índice ou ordenação, ainda precisa varrer) |
| **Busca por chave (ordenado)** | `O(B)` (com parada antecipada) | **`O(log n)`** (via Pesquisa Binária em arquivo) |
| **Inserção no final** | `O(1)` | `O(1)` (ou em espaço livre via *avail list*) |
| **Atualização de registro** | `O(B)` (reescrita do arquivo) | **`O(1)`** (atualização *in-place*) |
| **Remoção de registro** | `O(B)` (remoção física) | **`O(1)`** (remoção lógica com lápide) |
| **Varredura total (100% dos dados)** | **Muito eficiente** (blocos contíguos + *prefetch*) | Mais lenta se feita em ordem aleatória |
| **Exemplos clássicos de uso** | Logs, backups, CSVs, processamento *batch*, streaming | Bancos de dados, sistemas de cadastro/consulta online (OLTP) |

### Mito Comum: "Acesso randômico é sempre mais rápido?"

**Não!** Essa é uma das lições mais importantes que conecta este módulo ao módulo anterior de **Organização em Memória Secundária**.

Imagine que um arquivo possui **1.000.000 de registros** armazenados em **10.000 blocos** (100 registros por bloco):

- **Cenário A — Consultar 1 único registro (pelo RRN ou por chave em arquivo ordenado):**
  - Acesso randômico vence com folga: **1 acesso** (por RRN) ou até **20 acessos** (pesquisa binária), contra até **10.000 blocos** na varredura sequencial.
- **Cenário B — Ler todos os registros (ou uma grande fração deles) para gerar um relatório:**
  - **Acesso sequencial é muito mais rápido!** Ele lê cada um dos 10.000 blocos uma única vez, em sequência contígua, aproveitando *buffers* e leitura antecipada do SO.
  - Fazer 1.000.000 de acessos randômicos em posições espalhadas desperdiçaria o restante dos 99 registros trazidos em cada bloco e multiplicaria o número de operações de *seek* e leitura de disco.

> **Regra de ouro em AEDS 2:**  
> Use **acesso sequencial** quando precisar processar **grande parte ou todos os registros** do arquivo.  
> Use **acesso randômico** quando precisar localizar, atualizar ou remover **registros específicos** rapidamente.

---

## 5. Exemplos Práticos em C

Os exemplos a seguir usam um arquivo binário com registros de tamanho fixo (`Aluno`, de $52$ bytes no diagrama) para demonstrar, lado a lado, o acesso sequencial e o acesso randômico. Clique em **Executar** ou avance com **Próximo ›** em cada animação para acompanhar a linha amarela e o movimento do cursor em bytes.

> **Observação sobre `sizeof`:** Em C, sempre use `sizeof(Aluno)` ao calcular *offsets* em vez de somar manualmente o tamanho dos campos, pois o compilador pode inserir bytes de alinhamento (*padding*) na `struct`.

### Estrutura do Registro

```c
#include <stdio.h>
#include <string.h>

typedef struct {
    int matricula;   // Chave de identificação
    char nome[40];   // Campo de tamanho fixo
    float nota;
    int ativo;       // 1 = ativo, 0 = removido logicamente (lápide)
} Aluno;
```

### Exemplo 1: Gravação e Leitura Sequencial

Percorremos todos os registros do início ao fim do arquivo, ignorando registros removidos logicamente.


```codigo
{
  "title": "Leitura sequencial com rewind e fread passo a passo",
  "code": [
    "void listarSequencial(FILE *arq) {",
    "    Aluno a;",
    "    rewind(arq);",
    "    int rrn = 0;",
    "    while (fread(&a, sizeof(Aluno), 1, arq) == 1) {",
    "        if (a.ativo) {",
    "            printf(\"[RRN %d] %s (%.1f)\\n\", rrn, a.nome, a.nota);",
    "        }",
    "        rrn++;",
    "    }",
    "}",
    "",
    "int main(void) {",
    "    FILE *arq = fopen(\"alunos.bin\", \"rb\");",
    "    listarSequencial(arq);",
    "    fclose(arq);",
    "    return 0;",
    "}"
  ],
  "steps": [
    {
      "line": 15,
      "caption": "O arquivo tem 4 registros de 52 bytes cada (bytes 0 a 207) e EOF no byte 208. O registro 1 (Bru) está marcado com lápide (ativo = 0).",
      "vars": {
        "sizeof(Aluno)": 52,
        "cursor": 208
      },
      "rows": [
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "Ana",
                "",
                5
              ],
              [
                "Bru",
                "g",
                6
              ],
              [
                "Car",
                "",
                7
              ],
              [
                "Die",
                "",
                8
              ],
              [
                "EOF",
                "g",
                0
              ]
            ],
            "l": "registros de 52 B (Bru: ativo = 0, lápide)"
          }
        ],
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "0",
                "",
                5
              ],
              [
                "52",
                "",
                6
              ],
              [
                "104",
                "",
                7
              ],
              [
                "156",
                "",
                8
              ],
              [
                "208",
                "c",
                0
              ]
            ],
            "l": "offset / cursor no arquivo (bytes)"
          }
        ],
        [
          {
            "i": [],
            "l": "alunos ativos exibidos"
          }
        ]
      ],
      "stack": "main"
    },
    {
      "line": 3,
      "caption": "rewind(arq) reposiciona o ponteiro de arquivo para o byte 0 antes de começar a varredura sequencial.",
      "vars": {
        "cursor": 0
      },
      "rows": [
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "Ana",
                "",
                5
              ],
              [
                "Bru",
                "g",
                6
              ],
              [
                "Car",
                "",
                7
              ],
              [
                "Die",
                "",
                8
              ],
              [
                "EOF",
                "g",
                0
              ]
            ],
            "l": "registros de 52 B (Bru: ativo = 0, lápide)"
          }
        ],
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "0",
                "c",
                5
              ],
              [
                "52",
                "",
                6
              ],
              [
                "104",
                "",
                7
              ],
              [
                "156",
                "",
                8
              ],
              [
                "208",
                "g",
                0
              ]
            ],
            "l": "offset / cursor no arquivo (bytes)"
          }
        ],
        [
          {
            "i": [],
            "l": "alunos ativos exibidos"
          }
        ]
      ],
      "stack": "listarSequencial ← main"
    },
    {
      "line": 5,
      "caption": "fread lê 52 bytes no byte 0 (Ana, ativo = 1) e avança automaticamente o cursor para o byte 52.",
      "vars": {
        "rrn": 0,
        "a.nome": "Ana",
        "a.ativo": 1,
        "cursor": 52
      },
      "rows": [
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "Ana",
                "p",
                5
              ],
              [
                "Bru",
                "g",
                6
              ],
              [
                "Car",
                "",
                7
              ],
              [
                "Die",
                "",
                8
              ],
              [
                "EOF",
                "g",
                0
              ]
            ],
            "l": "registros de 52 B (Bru: ativo = 0, lápide)"
          }
        ],
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "0",
                "",
                5
              ],
              [
                "52",
                "c",
                6
              ],
              [
                "104",
                "",
                7
              ],
              [
                "156",
                "",
                8
              ],
              [
                "208",
                "g",
                0
              ]
            ],
            "l": "offset / cursor no arquivo (bytes)"
          }
        ],
        [
          {
            "i": [],
            "l": "alunos ativos exibidos"
          }
        ]
      ],
      "stack": "listarSequencial ← main"
    },
    {
      "line": 7,
      "caption": "a.ativo é 1: o programa imprime [RRN 0] Ana e em seguida incrementa rrn para 1.",
      "vars": {
        "rrn": 0,
        "cursor": 52
      },
      "rows": [
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "Ana",
                "p",
                5
              ],
              [
                "Bru",
                "g",
                6
              ],
              [
                "Car",
                "",
                7
              ],
              [
                "Die",
                "",
                8
              ],
              [
                "EOF",
                "g",
                0
              ]
            ],
            "l": "registros de 52 B (Bru: ativo = 0, lápide)"
          }
        ],
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "0",
                "",
                5
              ],
              [
                "52",
                "c",
                6
              ],
              [
                "104",
                "",
                7
              ],
              [
                "156",
                "",
                8
              ],
              [
                "208",
                "g",
                0
              ]
            ],
            "l": "offset / cursor no arquivo (bytes)"
          }
        ],
        [
          {
            "i": [
              [
                "Ana",
                "p",
                5
              ]
            ],
            "l": "alunos ativos exibidos"
          }
        ]
      ],
      "stack": "listarSequencial ← main"
    },
    {
      "line": 5,
      "caption": "Próxima iteração: fread lê 52 bytes a partir do byte 52 (Bru, ativo = 0) e avança o cursor para o byte 104.",
      "vars": {
        "rrn": 1,
        "a.nome": "Bru",
        "a.ativo": 0,
        "cursor": 104
      },
      "rows": [
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "Ana",
                "",
                5
              ],
              [
                "Bru",
                "c",
                6
              ],
              [
                "Car",
                "",
                7
              ],
              [
                "Die",
                "",
                8
              ],
              [
                "EOF",
                "g",
                0
              ]
            ],
            "l": "registros de 52 B (Bru: ativo = 0, lápide)"
          }
        ],
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "0",
                "",
                5
              ],
              [
                "52",
                "",
                6
              ],
              [
                "104",
                "c",
                7
              ],
              [
                "156",
                "",
                8
              ],
              [
                "208",
                "g",
                0
              ]
            ],
            "l": "offset / cursor no arquivo (bytes)"
          }
        ],
        [
          {
            "i": [
              [
                "Ana",
                "p",
                5
              ]
            ],
            "l": "alunos ativos exibidos"
          }
        ]
      ],
      "stack": "listarSequencial ← main"
    },
    {
      "line": 6,
      "caption": "a.ativo vale 0 (lápide)! O bloco do if é ignorado: Bruno não é exibido, mas rrn++ avança para 2.",
      "vars": {
        "rrn": 2,
        "a.ativo": 0,
        "cursor": 104
      },
      "rows": [
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "Ana",
                "",
                5
              ],
              [
                "Bru",
                "c",
                6
              ],
              [
                "Car",
                "",
                7
              ],
              [
                "Die",
                "",
                8
              ],
              [
                "EOF",
                "g",
                0
              ]
            ],
            "l": "registros de 52 B (Bru: ativo = 0, lápide)"
          }
        ],
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "0",
                "",
                5
              ],
              [
                "52",
                "",
                6
              ],
              [
                "104",
                "c",
                7
              ],
              [
                "156",
                "",
                8
              ],
              [
                "208",
                "g",
                0
              ]
            ],
            "l": "offset / cursor no arquivo (bytes)"
          }
        ],
        [
          {
            "i": [
              [
                "Ana",
                "p",
                5
              ]
            ],
            "l": "alunos ativos exibidos"
          }
        ]
      ],
      "stack": "listarSequencial ← main"
    },
    {
      "line": 5,
      "caption": "fread lê 52 bytes no byte 104 (Car, ativo = 1) e avança o cursor para o byte 156.",
      "vars": {
        "rrn": 2,
        "a.nome": "Car",
        "a.ativo": 1,
        "cursor": 156
      },
      "rows": [
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "Ana",
                "",
                5
              ],
              [
                "Bru",
                "g",
                6
              ],
              [
                "Car",
                "p",
                7
              ],
              [
                "Die",
                "",
                8
              ],
              [
                "EOF",
                "g",
                0
              ]
            ],
            "l": "registros de 52 B (Bru: ativo = 0, lápide)"
          }
        ],
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "0",
                "",
                5
              ],
              [
                "52",
                "",
                6
              ],
              [
                "104",
                "",
                7
              ],
              [
                "156",
                "c",
                8
              ],
              [
                "208",
                "g",
                0
              ]
            ],
            "l": "offset / cursor no arquivo (bytes)"
          }
        ],
        [
          {
            "i": [
              [
                "Ana",
                "p",
                5
              ]
            ],
            "l": "alunos ativos exibidos"
          }
        ]
      ],
      "stack": "listarSequencial ← main"
    },
    {
      "line": 7,
      "caption": "a.ativo é 1: imprime [RRN 2] Car. Depois rrn vai para 3.",
      "vars": {
        "rrn": 2,
        "cursor": 156
      },
      "rows": [
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "Ana",
                "",
                5
              ],
              [
                "Bru",
                "g",
                6
              ],
              [
                "Car",
                "p",
                7
              ],
              [
                "Die",
                "",
                8
              ],
              [
                "EOF",
                "g",
                0
              ]
            ],
            "l": "registros de 52 B (Bru: ativo = 0, lápide)"
          }
        ],
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "0",
                "",
                5
              ],
              [
                "52",
                "",
                6
              ],
              [
                "104",
                "",
                7
              ],
              [
                "156",
                "c",
                8
              ],
              [
                "208",
                "g",
                0
              ]
            ],
            "l": "offset / cursor no arquivo (bytes)"
          }
        ],
        [
          {
            "i": [
              [
                "Ana",
                "",
                5
              ],
              [
                "Car",
                "p",
                7
              ]
            ],
            "l": "alunos ativos exibidos"
          }
        ]
      ],
      "stack": "listarSequencial ← main"
    },
    {
      "line": 5,
      "caption": "fread lê 52 bytes no byte 156 (Die, ativo = 1) e posiciona o cursor no byte 208 (EOF).",
      "vars": {
        "rrn": 3,
        "a.nome": "Die",
        "a.ativo": 1,
        "cursor": 208
      },
      "rows": [
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "Ana",
                "",
                5
              ],
              [
                "Bru",
                "g",
                6
              ],
              [
                "Car",
                "",
                7
              ],
              [
                "Die",
                "p",
                8
              ],
              [
                "EOF",
                "g",
                0
              ]
            ],
            "l": "registros de 52 B (Bru: ativo = 0, lápide)"
          }
        ],
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "0",
                "",
                5
              ],
              [
                "52",
                "",
                6
              ],
              [
                "104",
                "",
                7
              ],
              [
                "156",
                "",
                8
              ],
              [
                "208",
                "c",
                0
              ]
            ],
            "l": "offset / cursor no arquivo (bytes)"
          }
        ],
        [
          {
            "i": [
              [
                "Ana",
                "",
                5
              ],
              [
                "Car",
                "p",
                7
              ]
            ],
            "l": "alunos ativos exibidos"
          }
        ]
      ],
      "stack": "listarSequencial ← main"
    },
    {
      "line": 7,
      "caption": "a.ativo é 1: imprime [RRN 3] Die e rrn chega a 4.",
      "vars": {
        "rrn": 4,
        "cursor": 208
      },
      "rows": [
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "Ana",
                "",
                5
              ],
              [
                "Bru",
                "g",
                6
              ],
              [
                "Car",
                "",
                7
              ],
              [
                "Die",
                "p",
                8
              ],
              [
                "EOF",
                "g",
                0
              ]
            ],
            "l": "registros de 52 B (Bru: ativo = 0, lápide)"
          }
        ],
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "0",
                "",
                5
              ],
              [
                "52",
                "",
                6
              ],
              [
                "104",
                "",
                7
              ],
              [
                "156",
                "",
                8
              ],
              [
                "208",
                "c",
                0
              ]
            ],
            "l": "offset / cursor no arquivo (bytes)"
          }
        ],
        [
          {
            "i": [
              [
                "Ana",
                "",
                5
              ],
              [
                "Car",
                "",
                7
              ],
              [
                "Die",
                "p",
                8
              ]
            ],
            "l": "alunos ativos exibidos"
          }
        ]
      ],
      "stack": "listarSequencial ← main"
    },
    {
      "line": 5,
      "caption": "No byte 208 (EOF), fread retorna 0 (diferente de 1) e o laço while termina.",
      "vars": {
        "fread()": 0,
        "cursor": 208
      },
      "rows": [
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "Ana",
                "",
                5
              ],
              [
                "Bru",
                "g",
                6
              ],
              [
                "Car",
                "",
                7
              ],
              [
                "Die",
                "",
                8
              ],
              [
                "EOF",
                "c",
                0
              ]
            ],
            "l": "registros de 52 B (Bru: ativo = 0, lápide)"
          }
        ],
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "0",
                "",
                5
              ],
              [
                "52",
                "",
                6
              ],
              [
                "104",
                "",
                7
              ],
              [
                "156",
                "",
                8
              ],
              [
                "208",
                "c",
                0
              ]
            ],
            "l": "offset / cursor no arquivo (bytes)"
          }
        ],
        [
          {
            "i": [
              [
                "Ana",
                "",
                5
              ],
              [
                "Car",
                "",
                7
              ],
              [
                "Die",
                "p",
                8
              ]
            ],
            "l": "alunos ativos exibidos"
          }
        ]
      ],
      "stack": "listarSequencial ← main"
    },
    {
      "line": 16,
      "caption": "Varredura concluída: 3 alunos ativos listados em ordem sequencial, pulando o registro com lápide.",
      "vars": {
        "listados": 3
      },
      "rows": [
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "Ana",
                "",
                5
              ],
              [
                "Bru",
                "g",
                6
              ],
              [
                "Car",
                "",
                7
              ],
              [
                "Die",
                "",
                8
              ],
              [
                "EOF",
                "g",
                0
              ]
            ],
            "l": "registros de 52 B (Bru: ativo = 0, lápide)"
          }
        ],
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "0",
                "",
                5
              ],
              [
                "52",
                "",
                6
              ],
              [
                "104",
                "",
                7
              ],
              [
                "156",
                "",
                8
              ],
              [
                "208",
                "c",
                0
              ]
            ],
            "l": "offset / cursor no arquivo (bytes)"
          }
        ],
        [
          {
            "i": [
              [
                "Ana",
                "",
                5
              ],
              [
                "Car",
                "",
                7
              ],
              [
                "Die",
                "p",
                8
              ]
            ],
            "l": "alunos ativos exibidos"
          }
        ]
      ],
      "stack": "main"
    }
  ]
}
```

```codigo
{"title": "Acesso sequencial: leitura registro a registro", "code": "#include <stdio.h>\n\ntypedef struct {\n    int matricula;\n    char nome[40];\n    float nota;\n    int ativo;\n} Aluno; /* 52 bytes por registro */\n\nvoid listarSequencial(FILE *arq) {\n    Aluno a;\n    rewind(arq);\n    int rrn = 0;\n    while (fread(&a, sizeof(Aluno), 1, arq) == 1) {\n        if (a.ativo) {\n            printf(\"[RRN %d] %s: %.1f\\n\", rrn, a.nome, a.nota);\n        }\n        rrn++;\n    }\n}\n\nint main(void) {\n    FILE *arq = fopen(\"alunos.dat\", \"rb\");\n    listarSequencial(arq);\n    fclose(arq);\n    return 0;\n}", "steps": [{"line": 24, "caption": "Abrimos o arquivo binário alunos.dat com 3 registros de 52 bytes (156 bytes no total) e chamamos listarSequencial.", "vars": {}, "rows": [[{"s": 0, "n": 4, "i": [["R0", "", 5], ["R1", "g", 6], ["R2", "", 7], ["·", "g", 0]], "l": "arquivo (R0 = Ana, R1 = Bruno [removido], R2 = Carla)"}], [{"s": 0, "n": 4, "i": [["0", "", 5], ["52", "", 6], ["104", "", 7], ["156", "", 0]], "l": "offset em bytes (cada registro ocupa 52 bytes; 156 = EOF)"}]], "stack": "main"}, {"line": 12, "caption": "rewind(arq) posiciona o ponteiro de arquivo (cursor) no byte 0, início do arquivo.", "vars": {"cursor (byte)": 0}, "rows": [[{"s": 0, "n": 4, "i": [["R0", "c", 5], ["R1", "g", 6], ["R2", "", 7], ["·", "g", 0]], "l": "arquivo (R0 = Ana, R1 = Bruno [removido], R2 = Carla)"}], [{"s": 0, "n": 4, "i": [["0", "c", 5], ["52", "", 6], ["104", "", 7], ["156", "", 0]], "l": "offset em bytes (cada registro ocupa 52 bytes; 156 = EOF)"}]], "stack": "listarSequencial ← main"}, {"line": 14, "caption": "O primeiro fread lê 52 bytes (RRN 0: Ana) e avança o cursor automaticamente para o byte 52.", "vars": {"rrn": 0, "cursor (byte)": 52}, "rows": [[{"s": 0, "n": 4, "i": [["R0", "p", 5], ["R1", "g", 6], ["R2", "", 7], ["·", "g", 0]], "l": "arquivo (R0 = Ana, R1 = Bruno [removido], R2 = Carla)"}], [{"s": 0, "n": 4, "i": [["0", "", 5], ["52", "c", 6], ["104", "", 7], ["156", "", 0]], "l": "offset em bytes (cada registro ocupa 52 bytes; 156 = EOF)"}], [{"i": [["Ana", "p", 5], ["8.5", "p", 10], ["ativo=1", "p", 12]], "l": "registro carregado na struct a (nome, nota, ativo)"}]], "stack": "listarSequencial ← main"}, {"line": 16, "caption": "Como a.ativo == 1, o registro de Ana é exibido. Em seguida, rrn passa para 1.", "vars": {"rrn": 0, "ativo": 1}, "rows": [[{"s": 0, "n": 4, "i": [["R0", "p", 5], ["R1", "g", 6], ["R2", "", 7], ["·", "g", 0]], "l": "arquivo (R0 = Ana, R1 = Bruno [removido], R2 = Carla)"}], [{"s": 0, "n": 4, "i": [["0", "", 5], ["52", "c", 6], ["104", "", 7], ["156", "", 0]], "l": "offset em bytes (cada registro ocupa 52 bytes; 156 = EOF)"}], [{"i": [["Ana", "p", 5], ["8.5", "p", 10], ["ativo=1", "p", 12]], "l": "registro carregado na struct a (nome, nota, ativo)"}]], "stack": "listarSequencial ← main"}, {"line": 14, "caption": "Sem precisar de fseek, o segundo fread lê os próximos 52 bytes (RRN 1: Bruno) e move o cursor para o byte 104.", "vars": {"rrn": 1, "cursor (byte)": 104}, "rows": [[{"s": 0, "n": 4, "i": [["R0", "", 5], ["R1", "c", 6], ["R2", "", 7], ["·", "g", 0]], "l": "arquivo (R0 = Ana, R1 = Bruno [removido], R2 = Carla)"}], [{"s": 0, "n": 4, "i": [["0", "", 5], ["52", "", 6], ["104", "c", 7], ["156", "", 0]], "l": "offset em bytes (cada registro ocupa 52 bytes; 156 = EOF)"}], [{"i": [["Bruno", "g", 6], ["6.0", "g", 10], ["ativo=0", "g", 0]], "l": "registro carregado na struct a (nome, nota, ativo)"}]], "stack": "listarSequencial ← main"}, {"line": 15, "caption": "Bruno possui lápide (ativo == 0), então o if falha e o registro é ignorado na listagem.", "vars": {"rrn": 1, "ativo": 0}, "rows": [[{"s": 0, "n": 4, "i": [["R0", "", 5], ["R1", "g", 6], ["R2", "", 7], ["·", "g", 0]], "l": "arquivo (R0 = Ana, R1 = Bruno [removido], R2 = Carla)"}], [{"s": 0, "n": 4, "i": [["0", "", 5], ["52", "", 6], ["104", "c", 7], ["156", "", 0]], "l": "offset em bytes (cada registro ocupa 52 bytes; 156 = EOF)"}], [{"i": [["Bruno", "g", 6], ["6.0", "g", 10], ["ativo=0", "g", 0]], "l": "registro carregado na struct a (nome, nota, ativo)"}]], "stack": "listarSequencial ← main"}, {"line": 14, "caption": "O terceiro fread lê o RRN 2 (Carla) do byte 104 ao 156. O cursor agora aponta para o fim do arquivo (EOF).", "vars": {"rrn": 2, "cursor (byte)": 156}, "rows": [[{"s": 0, "n": 4, "i": [["R0", "", 5], ["R1", "g", 6], ["R2", "p", 7], ["·", "g", 0]], "l": "arquivo (R0 = Ana, R1 = Bruno [removido], R2 = Carla)"}], [{"s": 0, "n": 4, "i": [["0", "", 5], ["52", "", 6], ["104", "", 7], ["156", "c", 0]], "l": "offset em bytes (cada registro ocupa 52 bytes; 156 = EOF)"}], [{"i": [["Carla", "p", 7], ["9.2", "p", 10], ["ativo=1", "p", 12]], "l": "registro carregado na struct a (nome, nota, ativo)"}]], "stack": "listarSequencial ← main"}, {"line": 14, "caption": "Na quarta tentativa, fread retorna 0 (atingiu EOF no byte 156) e encerra o laço sequencial.", "vars": {"rrn": 3, "retorno fread": 0}, "rows": [[{"s": 0, "n": 4, "i": [["R0", "", 5], ["R1", "g", 6], ["R2", "", 7], ["·", "c", 0]], "l": "arquivo (R0 = Ana, R1 = Bruno [removido], R2 = Carla)"}], [{"s": 0, "n": 4, "i": [["0", "", 5], ["52", "", 6], ["104", "", 7], ["156", "c", 0]], "l": "offset em bytes (cada registro ocupa 52 bytes; 156 = EOF)"}]], "stack": "listarSequencial ← main"}]}
```


### Exemplo 2: Acesso Randômico por RRN, Atualização *In-Place* e Remoção Lógica

Note o modo de abertura `"r+b"` (leitura e escrita em modo binário sem apagar o arquivo existente).


```codigo
{
  "title": "Acesso por RRN, atualização in-place e lápide passo a passo",
  "code": [
    "int lerPorRRN(FILE *arq, int rrn, Aluno *saida) {",
    "    long offset = (long)rrn * sizeof(Aluno);",
    "    if (fseek(arq, offset, SEEK_SET) != 0) return 0;",
    "    return fread(saida, sizeof(Aluno), 1, arq) == 1 && saida->ativo;",
    "}",
    "",
    "int atualizarNota(FILE *arq, int rrn, float novaNota) {",
    "    Aluno a; long offset = (long)rrn * sizeof(Aluno);",
    "    if (fseek(arq, offset, SEEK_SET) != 0 ||",
    "        fread(&a, sizeof(Aluno), 1, arq) != 1 || !a.ativo) return 0;",
    "    a.nota = novaNota;                  /* modifica apenas na RAM */",
    "    fseek(arq, offset, SEEK_SET);       /* volta cursor ao offset! */",
    "    return fwrite(&a, sizeof(Aluno), 1, arq) == 1;",
    "}",
    "",
    "int removerLogicamente(FILE *arq, int rrn) {",
    "    Aluno a; long offset = (long)rrn * sizeof(Aluno);",
    "    if (fseek(arq, offset, SEEK_SET) != 0 ||",
    "        fread(&a, sizeof(Aluno), 1, arq) != 1) return 0;",
    "    a.ativo = 0;                        /* marca lápide */",
    "    fseek(arq, offset, SEEK_SET);",
    "    return fwrite(&a, sizeof(Aluno), 1, arq) == 1;",
    "}",
    "",
    "int main(void) {",
    "    FILE *arq = fopen(\"alunos.bin\", \"r+b\");",
    "    Aluno x;",
    "    lerPorRRN(arq, 2, &x);",
    "    atualizarNota(arq, 2, 9.8f);",
    "    removerLogicamente(arq, 1);",
    "    fclose(arq);",
    "    return 0;",
    "}"
  ],
  "steps": [
    {
      "line": 28,
      "caption": "Abrimos o arquivo em modo \"r+b\" (leitura e escrita sem apagar dados). Vamos ler diretamente o RRN 2.",
      "vars": {
        "sizeof(Aluno)": 52,
        "cursor": 0
      },
      "rows": [
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "R0",
                "",
                5
              ],
              [
                "R1",
                "",
                6
              ],
              [
                "R2",
                "",
                7
              ],
              [
                "R3",
                "",
                8
              ],
              [
                "EOF",
                "g",
                0
              ]
            ],
            "l": "registros (RRN 0 a 3, 52 bytes cada)"
          }
        ],
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "7.5",
                "",
                5
              ],
              [
                "6.0",
                "",
                6
              ],
              [
                "8.0",
                "",
                7
              ],
              [
                "9.5",
                "",
                8
              ],
              [
                "·",
                "g",
                0
              ]
            ],
            "l": "nota / estado gravado no disco"
          }
        ],
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "0",
                "c",
                5
              ],
              [
                "52",
                "",
                6
              ],
              [
                "104",
                "",
                7
              ],
              [
                "156",
                "",
                8
              ],
              [
                "208",
                "g",
                0
              ]
            ],
            "l": "cursor no arquivo (bytes)"
          }
        ]
      ],
      "stack": "main"
    },
    {
      "line": 3,
      "caption": "offset = 2 * 52 = 104. fseek salta direto para o byte 104 em O(1), sem tocar nos registros 0 e 1.",
      "vars": {
        "rrn": 2,
        "offset": 104,
        "cursor": 104
      },
      "rows": [
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "R0",
                "",
                5
              ],
              [
                "R1",
                "",
                6
              ],
              [
                "R2",
                "c",
                7
              ],
              [
                "R3",
                "",
                8
              ],
              [
                "EOF",
                "g",
                0
              ]
            ],
            "l": "registros (RRN 0 a 3, 52 bytes cada)"
          }
        ],
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "7.5",
                "",
                5
              ],
              [
                "6.0",
                "",
                6
              ],
              [
                "8.0",
                "c",
                7
              ],
              [
                "9.5",
                "",
                8
              ],
              [
                "·",
                "g",
                0
              ]
            ],
            "l": "nota / estado gravado no disco"
          }
        ],
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "0",
                "",
                5
              ],
              [
                "52",
                "",
                6
              ],
              [
                "104",
                "c",
                7
              ],
              [
                "156",
                "",
                8
              ],
              [
                "208",
                "g",
                0
              ]
            ],
            "l": "cursor no arquivo (bytes)"
          }
        ]
      ],
      "stack": "lerPorRRN ← main"
    },
    {
      "line": 4,
      "caption": "fread lê 52 bytes do RRN 2 para *saida (nota 8.0, ativo = 1) e avança o cursor para o byte 156.",
      "vars": {
        "cursor": 156,
        "saida->nota": "8.0"
      },
      "rows": [
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "R0",
                "",
                5
              ],
              [
                "R1",
                "",
                6
              ],
              [
                "R2",
                "p",
                7
              ],
              [
                "R3",
                "",
                8
              ],
              [
                "EOF",
                "g",
                0
              ]
            ],
            "l": "registros (RRN 0 a 3, 52 bytes cada)"
          }
        ],
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "7.5",
                "",
                5
              ],
              [
                "6.0",
                "",
                6
              ],
              [
                "8.0",
                "p",
                7
              ],
              [
                "9.5",
                "",
                8
              ],
              [
                "·",
                "g",
                0
              ]
            ],
            "l": "nota / estado gravado no disco"
          }
        ],
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "0",
                "",
                5
              ],
              [
                "52",
                "",
                6
              ],
              [
                "104",
                "",
                7
              ],
              [
                "156",
                "c",
                8
              ],
              [
                "208",
                "g",
                0
              ]
            ],
            "l": "cursor no arquivo (bytes)"
          }
        ],
        [
          {
            "i": [
              [
                "8.0",
                "p",
                7
              ]
            ],
            "l": "struct Aluno em memória RAM"
          }
        ]
      ],
      "stack": "lerPorRRN ← main"
    },
    {
      "line": 29,
      "caption": "Agora chamamos atualizarNota(arq, 2, 9.8f) para alterar a nota do RRN 2 no próprio lugar (in-place).",
      "vars": {
        "rrn": 2,
        "novaNota": "9.8"
      },
      "rows": [
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "R0",
                "",
                5
              ],
              [
                "R1",
                "",
                6
              ],
              [
                "R2",
                "",
                7
              ],
              [
                "R3",
                "",
                8
              ],
              [
                "EOF",
                "g",
                0
              ]
            ],
            "l": "registros (RRN 0 a 3, 52 bytes cada)"
          }
        ],
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "7.5",
                "",
                5
              ],
              [
                "6.0",
                "",
                6
              ],
              [
                "8.0",
                "",
                7
              ],
              [
                "9.5",
                "",
                8
              ],
              [
                "·",
                "g",
                0
              ]
            ],
            "l": "nota / estado gravado no disco"
          }
        ],
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "0",
                "",
                5
              ],
              [
                "52",
                "",
                6
              ],
              [
                "104",
                "",
                7
              ],
              [
                "156",
                "c",
                8
              ],
              [
                "208",
                "g",
                0
              ]
            ],
            "l": "cursor no arquivo (bytes)"
          }
        ]
      ],
      "stack": "main"
    },
    {
      "line": 10,
      "caption": "fseek posiciona no byte 104 e fread lê o RRN 2 para a RAM. Atenção: após fread, o cursor foi para o byte 156 (RRN 3)!",
      "vars": {
        "offset": 104,
        "cursor": 156,
        "a.nota (RAM)": "8.0"
      },
      "rows": [
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "R0",
                "",
                5
              ],
              [
                "R1",
                "",
                6
              ],
              [
                "R2",
                "c",
                7
              ],
              [
                "R3",
                "",
                8
              ],
              [
                "EOF",
                "g",
                0
              ]
            ],
            "l": "registros (RRN 0 a 3, 52 bytes cada)"
          }
        ],
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "7.5",
                "",
                5
              ],
              [
                "6.0",
                "",
                6
              ],
              [
                "8.0",
                "c",
                7
              ],
              [
                "9.5",
                "",
                8
              ],
              [
                "·",
                "g",
                0
              ]
            ],
            "l": "nota / estado gravado no disco"
          }
        ],
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "0",
                "",
                5
              ],
              [
                "52",
                "",
                6
              ],
              [
                "104",
                "",
                7
              ],
              [
                "156",
                "c",
                8
              ],
              [
                "208",
                "g",
                0
              ]
            ],
            "l": "cursor no arquivo (bytes)"
          }
        ],
        [
          {
            "i": [
              [
                "8.0",
                "",
                7
              ]
            ],
            "l": "struct Aluno em memória RAM"
          }
        ]
      ],
      "stack": "atualizarNota ← main"
    },
    {
      "line": 11,
      "caption": "a.nota = 9.8 altera apenas a cópia na memória RAM. No disco, o RRN 2 ainda guarda 8.0 — e o cursor ainda está no byte 156!",
      "vars": {
        "offset": 104,
        "cursor": 156,
        "a.nota (RAM)": "9.8"
      },
      "rows": [
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "R0",
                "",
                5
              ],
              [
                "R1",
                "",
                6
              ],
              [
                "R2",
                "c",
                7
              ],
              [
                "R3",
                "",
                8
              ],
              [
                "EOF",
                "g",
                0
              ]
            ],
            "l": "registros (RRN 0 a 3, 52 bytes cada)"
          }
        ],
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "7.5",
                "",
                5
              ],
              [
                "6.0",
                "",
                6
              ],
              [
                "8.0",
                "c",
                7
              ],
              [
                "9.5",
                "",
                8
              ],
              [
                "·",
                "g",
                0
              ]
            ],
            "l": "nota / estado gravado no disco"
          }
        ],
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "0",
                "",
                5
              ],
              [
                "52",
                "",
                6
              ],
              [
                "104",
                "",
                7
              ],
              [
                "156",
                "c",
                8
              ],
              [
                "208",
                "g",
                0
              ]
            ],
            "l": "cursor no arquivo (bytes)"
          }
        ],
        [
          {
            "i": [
              [
                "9.8",
                "p",
                7
              ]
            ],
            "l": "struct Aluno em memória RAM"
          }
        ]
      ],
      "stack": "atualizarNota ← main"
    },
    {
      "line": 12,
      "caption": "Passo crítico! fseek(arq, 104, SEEK_SET) devolve o cursor para o byte 104. Sem ele, fwrite sobrescreveria o RRN 3!",
      "vars": {
        "offset": 104,
        "cursor": 104
      },
      "rows": [
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "R0",
                "",
                5
              ],
              [
                "R1",
                "",
                6
              ],
              [
                "R2",
                "c",
                7
              ],
              [
                "R3",
                "",
                8
              ],
              [
                "EOF",
                "g",
                0
              ]
            ],
            "l": "registros (RRN 0 a 3, 52 bytes cada)"
          }
        ],
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "7.5",
                "",
                5
              ],
              [
                "6.0",
                "",
                6
              ],
              [
                "8.0",
                "c",
                7
              ],
              [
                "9.5",
                "",
                8
              ],
              [
                "·",
                "g",
                0
              ]
            ],
            "l": "nota / estado gravado no disco"
          }
        ],
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "0",
                "",
                5
              ],
              [
                "52",
                "",
                6
              ],
              [
                "104",
                "c",
                7
              ],
              [
                "156",
                "",
                8
              ],
              [
                "208",
                "g",
                0
              ]
            ],
            "l": "cursor no arquivo (bytes)"
          }
        ],
        [
          {
            "i": [
              [
                "9.8",
                "p",
                7
              ]
            ],
            "l": "struct Aluno em memória RAM"
          }
        ]
      ],
      "stack": "atualizarNota ← main"
    },
    {
      "line": 13,
      "caption": "fwrite grava os 52 bytes atualizados por cima do RRN 2 (bytes 104–155). O cursor avança para 156; a nota agora é 9.8 no disco.",
      "vars": {
        "cursor": 156,
        "RRN 2 (disco)": "9.8"
      },
      "rows": [
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "R0",
                "",
                5
              ],
              [
                "R1",
                "",
                6
              ],
              [
                "R2",
                "p",
                7
              ],
              [
                "R3",
                "",
                8
              ],
              [
                "EOF",
                "g",
                0
              ]
            ],
            "l": "registros (RRN 0 a 3, 52 bytes cada)"
          }
        ],
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "7.5",
                "",
                5
              ],
              [
                "6.0",
                "",
                6
              ],
              [
                "9.8",
                "p",
                7
              ],
              [
                "9.5",
                "",
                8
              ],
              [
                "·",
                "g",
                0
              ]
            ],
            "l": "nota / estado gravado no disco"
          }
        ],
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "0",
                "",
                5
              ],
              [
                "52",
                "",
                6
              ],
              [
                "104",
                "",
                7
              ],
              [
                "156",
                "c",
                8
              ],
              [
                "208",
                "g",
                0
              ]
            ],
            "l": "cursor no arquivo (bytes)"
          }
        ]
      ],
      "stack": "atualizarNota ← main"
    },
    {
      "line": 30,
      "caption": "Agora chamamos removerLogicamente(arq, 1) para apagar o RRN 1 em O(1) sem deslocar RRN 2 nem RRN 3.",
      "vars": {
        "rrn": 1
      },
      "rows": [
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "R0",
                "",
                5
              ],
              [
                "R1",
                "",
                6
              ],
              [
                "R2",
                "",
                7
              ],
              [
                "R3",
                "",
                8
              ],
              [
                "EOF",
                "g",
                0
              ]
            ],
            "l": "registros (RRN 0 a 3, 52 bytes cada)"
          }
        ],
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "7.5",
                "",
                5
              ],
              [
                "6.0",
                "",
                6
              ],
              [
                "9.8",
                "",
                7
              ],
              [
                "9.5",
                "",
                8
              ],
              [
                "·",
                "g",
                0
              ]
            ],
            "l": "nota / estado gravado no disco"
          }
        ],
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "0",
                "",
                5
              ],
              [
                "52",
                "",
                6
              ],
              [
                "104",
                "",
                7
              ],
              [
                "156",
                "c",
                8
              ],
              [
                "208",
                "g",
                0
              ]
            ],
            "l": "cursor no arquivo (bytes)"
          }
        ]
      ],
      "stack": "main"
    },
    {
      "line": 20,
      "caption": "Lemos o RRN 1 no byte 52 (o cursor vai a 104) e marcamos a.ativo = 0 na RAM (lápide).",
      "vars": {
        "offset": 52,
        "cursor": 104,
        "a.ativo (RAM)": 0
      },
      "rows": [
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "R0",
                "",
                5
              ],
              [
                "R1",
                "c",
                6
              ],
              [
                "R2",
                "",
                7
              ],
              [
                "R3",
                "",
                8
              ],
              [
                "EOF",
                "g",
                0
              ]
            ],
            "l": "registros (RRN 0 a 3, 52 bytes cada)"
          }
        ],
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "7.5",
                "",
                5
              ],
              [
                "6.0",
                "c",
                6
              ],
              [
                "9.8",
                "",
                7
              ],
              [
                "9.5",
                "",
                8
              ],
              [
                "·",
                "g",
                0
              ]
            ],
            "l": "nota / estado gravado no disco"
          }
        ],
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "0",
                "",
                5
              ],
              [
                "52",
                "",
                6
              ],
              [
                "104",
                "c",
                7
              ],
              [
                "156",
                "",
                8
              ],
              [
                "208",
                "g",
                0
              ]
            ],
            "l": "cursor no arquivo (bytes)"
          }
        ],
        [
          {
            "i": [
              [
                "LÁP",
                "c",
                0
              ]
            ],
            "l": "struct Aluno em memória RAM"
          }
        ]
      ],
      "stack": "removerLogicamente ← main"
    },
    {
      "line": 21,
      "caption": "Novamente chamamos fseek para voltar do byte 104 para o byte 52 antes de gravar a lápide.",
      "vars": {
        "offset": 52,
        "cursor": 52
      },
      "rows": [
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "R0",
                "",
                5
              ],
              [
                "R1",
                "c",
                6
              ],
              [
                "R2",
                "",
                7
              ],
              [
                "R3",
                "",
                8
              ],
              [
                "EOF",
                "g",
                0
              ]
            ],
            "l": "registros (RRN 0 a 3, 52 bytes cada)"
          }
        ],
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "7.5",
                "",
                5
              ],
              [
                "6.0",
                "c",
                6
              ],
              [
                "9.8",
                "",
                7
              ],
              [
                "9.5",
                "",
                8
              ],
              [
                "·",
                "g",
                0
              ]
            ],
            "l": "nota / estado gravado no disco"
          }
        ],
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "0",
                "",
                5
              ],
              [
                "52",
                "c",
                6
              ],
              [
                "104",
                "",
                7
              ],
              [
                "156",
                "",
                8
              ],
              [
                "208",
                "g",
                0
              ]
            ],
            "l": "cursor no arquivo (bytes)"
          }
        ],
        [
          {
            "i": [
              [
                "LÁP",
                "c",
                0
              ]
            ],
            "l": "struct Aluno em memória RAM"
          }
        ]
      ],
      "stack": "removerLogicamente ← main"
    },
    {
      "line": 22,
      "caption": "fwrite grava a lápide no RRN 1. Os registros RRN 2 e RRN 3 permanecem nos bytes 104 e 156 intactos!",
      "vars": {
        "cursor": 104,
        "RRN 1": "lápide"
      },
      "rows": [
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "R0",
                "",
                5
              ],
              [
                "R1",
                "g",
                6
              ],
              [
                "R2",
                "",
                7
              ],
              [
                "R3",
                "",
                8
              ],
              [
                "EOF",
                "g",
                0
              ]
            ],
            "l": "registros (RRN 0 a 3, 52 bytes cada)"
          }
        ],
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "7.5",
                "",
                5
              ],
              [
                "LÁP",
                "g",
                6
              ],
              [
                "9.8",
                "",
                7
              ],
              [
                "9.5",
                "",
                8
              ],
              [
                "·",
                "g",
                0
              ]
            ],
            "l": "nota / estado gravado no disco"
          }
        ],
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "0",
                "",
                5
              ],
              [
                "52",
                "",
                6
              ],
              [
                "104",
                "c",
                7
              ],
              [
                "156",
                "",
                8
              ],
              [
                "208",
                "g",
                0
              ]
            ],
            "l": "cursor no arquivo (bytes)"
          }
        ]
      ],
      "stack": "removerLogicamente ← main"
    },
    {
      "line": 31,
      "caption": "fclose descarrega o buffer para o disco. Leitura direta, atualização in-place e remoção lógica concluídas em O(1) cada.",
      "vars": {
        "operações": "todas O(1)"
      },
      "rows": [
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "R0",
                "",
                5
              ],
              [
                "R1",
                "g",
                6
              ],
              [
                "R2",
                "",
                7
              ],
              [
                "R3",
                "",
                8
              ],
              [
                "EOF",
                "g",
                0
              ]
            ],
            "l": "registros (RRN 0 a 3, 52 bytes cada)"
          }
        ],
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "7.5",
                "",
                5
              ],
              [
                "LÁP",
                "g",
                6
              ],
              [
                "9.8",
                "",
                7
              ],
              [
                "9.5",
                "",
                8
              ],
              [
                "·",
                "g",
                0
              ]
            ],
            "l": "nota / estado gravado no disco"
          }
        ],
        [
          {
            "s": 0,
            "n": 5,
            "i": [
              [
                "0",
                "",
                5
              ],
              [
                "52",
                "",
                6
              ],
              [
                "104",
                "",
                7
              ],
              [
                "156",
                "",
                8
              ],
              [
                "208",
                "c",
                0
              ]
            ],
            "l": "cursor no arquivo (bytes)"
          }
        ]
      ],
      "stack": "main"
    }
  ]
}
```

> **Atenção ao detalhe clássico de prova e laboratório!**  
> Na função `atualizarNota`, após executar `fread`, o cursor **já avançou para o registro seguinte** (`rrn + 1`). Se você esquecer de chamar `fseek(arq, offset, SEEK_SET)` (ou `fseek(arq, -(long)sizeof(Aluno), SEEK_CUR)`) antes do `fwrite`, vai acabar sobrescrevendo o **próximo registro** por engano!

```codigo
{"title": "Acesso randômico: atualização in-place com fseek", "code": "#include <stdio.h>\n\ntypedef struct {\n    int matricula;\n    char nome[40];\n    float nota;\n    int ativo;\n} Aluno; /* 52 bytes */\n\nint atualizarNota(FILE *arq, int rrn, float novaNota) {\n    Aluno a;\n    long offset = (long)rrn * sizeof(Aluno);\n    fseek(arq, offset, SEEK_SET);\n    if (fread(&a, sizeof(Aluno), 1, arq) != 1 || !a.ativo) return 0;\n    a.nota = novaNota;\n    fseek(arq, offset, SEEK_SET); /* reposiciona antes de gravar! */\n    return fwrite(&a, sizeof(Aluno), 1, arq) == 1;\n}\n\nint main(void) {\n    FILE *arq = fopen(\"alunos.dat\", \"r+b\");\n    atualizarNota(arq, 1, 9.5f);\n    fclose(arq);\n    return 0;\n}", "steps": [{"line": 22, "caption": "Queremos alterar a nota do registro RRN 1 (Bruno) para 9.5 diretamente no disco, sem reescrever o arquivo.", "vars": {"rrn": 1, "novaNota": 9.5}, "rows": [[{"s": 0, "n": 4, "i": [["R0", "", 5], ["R1", "", 6], ["R2", "", 7], ["·", "g", 0]], "l": "arquivo (R0 = Ana, R1 = Bruno, R2 = Carla)"}], [{"s": 0, "n": 4, "i": [["0", "", 5], ["52", "", 6], ["104", "", 7], ["156", "", 0]], "l": "offset em bytes (RRN × 52)"}]], "stack": "main"}, {"line": 12, "caption": "Calculamos o deslocamento exato: offset = 1 × 52 = 52 bytes.", "vars": {"rrn": 1, "offset": 52}, "rows": [[{"s": 0, "n": 4, "i": [["R0", "", 5], ["R1", "c", 6], ["R2", "", 7], ["·", "g", 0]], "l": "arquivo (R0 = Ana, R1 = Bruno, R2 = Carla)"}], [{"s": 0, "n": 4, "i": [["0", "", 5], ["52", "c", 6], ["104", "", 7], ["156", "", 0]], "l": "offset em bytes (RRN × 52)"}]], "stack": "atualizarNota ← main"}, {"line": 13, "caption": "fseek salta diretamente para o byte 52, ignorando completamente o RRN 0.", "vars": {"offset": 52, "cursor (byte)": 52}, "rows": [[{"s": 0, "n": 4, "i": [["R0", "", 5], ["R1", "c", 6], ["R2", "", 7], ["·", "g", 0]], "l": "arquivo (R0 = Ana, R1 = Bruno, R2 = Carla)"}], [{"s": 0, "n": 4, "i": [["0", "", 5], ["52", "c", 6], ["104", "", 7], ["156", "", 0]], "l": "offset em bytes (RRN × 52)"}]], "stack": "atualizarNota ← main"}, {"line": 14, "caption": "fread lê os 52 bytes de Bruno para a memória. Atenção: o cursor avançou sozinho para o byte 104 (início de R2)!", "vars": {"offset": 52, "cursor (byte)": 104}, "rows": [[{"s": 0, "n": 4, "i": [["R0", "", 5], ["R1", "p", 6], ["R2", "", 7], ["·", "g", 0]], "l": "arquivo (R0 = Ana, R1 = Bruno, R2 = Carla)"}], [{"s": 0, "n": 4, "i": [["0", "", 5], ["52", "", 6], ["104", "c", 7], ["156", "", 0]], "l": "offset em bytes (RRN × 52)"}], [{"i": [["Bruno", "p", 6], ["6.0", "p", 10], ["ativo=1", "p", 12]], "l": "variável a na memória RAM"}]], "stack": "atualizarNota ← main"}, {"line": 15, "caption": "Atualizamos a.nota = 9.5 apenas na memória RAM. No disco, o byte 52 ainda guarda a nota antiga (6.0).", "vars": {"a.nota": 9.5, "cursor (byte)": 104}, "rows": [[{"s": 0, "n": 4, "i": [["R0", "", 5], ["R1", "p", 6], ["R2", "", 7], ["·", "g", 0]], "l": "arquivo (R0 = Ana, R1 = Bruno, R2 = Carla)"}], [{"s": 0, "n": 4, "i": [["0", "", 5], ["52", "", 6], ["104", "c", 7], ["156", "", 0]], "l": "offset em bytes (RRN × 52)"}], [{"i": [["Bruno", "p", 6], ["9.5", "c", 12], ["ativo=1", "p", 12]], "l": "variável a na memória RAM"}]], "stack": "atualizarNota ← main"}, {"line": 16, "caption": "Passo crucial: chamamos fseek novamente para voltar o cursor do byte 104 para o byte 52 (offset original).", "vars": {"offset": 52, "cursor (byte)": 52}, "rows": [[{"s": 0, "n": 4, "i": [["R0", "", 5], ["R1", "c", 6], ["R2", "", 7], ["·", "g", 0]], "l": "arquivo (R0 = Ana, R1 = Bruno, R2 = Carla)"}], [{"s": 0, "n": 4, "i": [["0", "", 5], ["52", "c", 6], ["104", "", 7], ["156", "", 0]], "l": "offset em bytes (RRN × 52)"}], [{"i": [["Bruno", "p", 6], ["9.5", "p", 12], ["ativo=1", "p", 12]], "l": "variável a na memória RAM"}]], "stack": "atualizarNota ← main"}, {"line": 17, "caption": "fwrite sobrescreve os 52 bytes a partir do byte 52 (atualização in-place). O cursor vai para 104 e R0 e R2 permanecem intactos.", "vars": {"offset": 52, "cursor (byte)": 104}, "rows": [[{"s": 0, "n": 4, "i": [["R0", "", 5], ["R1", "p", 6], ["R2", "", 7], ["·", "g", 0]], "l": "arquivo (R0 = Ana, R1 = Bruno, R2 = Carla)"}], [{"s": 0, "n": 4, "i": [["0", "", 5], ["52", "", 6], ["104", "c", 7], ["156", "", 0]], "l": "offset em bytes (RRN × 52)"}], [{"i": [["Bruno", "p", 6], ["9.5", "p", 12], ["ativo=1", "p", 12]], "l": "variável a na memória RAM"}]], "stack": "atualizarNota ← main"}]}
```

### Exemplo 3: Pesquisa Binária Diretamente em Arquivo (`O(log n)`)

Pressupõe que os registros estão **ordenados por `matricula`** e têm **tamanho fixo**.


```codigo
{
  "title": "Pesquisa binária diretamente em arquivo passo a passo",
  "code": [
    "int buscaBinariaArquivo(FILE *arq, int alvo) {",
    "    fseek(arq, 0, SEEK_END);",
    "    long totalBytes = ftell(arq);",
    "    int n = (int)(totalBytes / sizeof(Aluno));",
    "    int esq = 0, dir = n - 1;",
    "    Aluno a;",
    "    while (esq <= dir) {",
    "        int meio = esq + (dir - esq) / 2;",
    "        fseek(arq, (long)meio * sizeof(Aluno), SEEK_SET);",
    "        fread(&a, sizeof(Aluno), 1, arq);",
    "        if (a.matricula == alvo) return a.ativo ? meio : -1;",
    "        else if (a.matricula < alvo) esq = meio + 1;",
    "        else dir = meio - 1;",
    "    }",
    "    return -1;",
    "}",
    "",
    "int main(void) {",
    "    FILE *arq = fopen(\"alunos.bin\", \"rb\");",
    "    int pos = buscaBinariaArquivo(arq, 50);",
    "    fclose(arq);",
    "    return 0;",
    "}"
  ],
  "steps": [
    {
      "line": 20,
      "caption": "Queremos encontrar a matrícula 50 em um arquivo ordenado de 8 registros fixos (52 bytes cada) sem ler tudo sequencialmente.",
      "vars": {
        "alvo": 50,
        "sizeof(Aluno)": 52
      },
      "rows": [
        [
          {
            "s": 0,
            "n": 8,
            "i": [
              [
                "10",
                "",
                5
              ],
              [
                "20",
                "",
                6
              ],
              [
                "30",
                "",
                7
              ],
              [
                "40",
                "",
                8
              ],
              [
                "50",
                "",
                9
              ],
              [
                "60",
                "",
                10
              ],
              [
                "70",
                "",
                5
              ],
              [
                "80",
                "",
                6
              ]
            ],
            "l": "matrículas ordenadas no arquivo (52 B por registro)"
          }
        ],
        [
          {
            "s": 0,
            "n": 8,
            "i": [
              [
                "0",
                "",
                5
              ],
              [
                "52",
                "",
                6
              ],
              [
                "104",
                "",
                7
              ],
              [
                "156",
                "",
                8
              ],
              [
                "208",
                "",
                9
              ],
              [
                "260",
                "",
                10
              ],
              [
                "312",
                "",
                5
              ],
              [
                "364",
                "",
                6
              ]
            ],
            "l": "offset inicial de cada registro (bytes)"
          }
        ],
        [
          {
            "s": 0,
            "n": 8,
            "i": [
              [
                "0",
                "",
                5
              ],
              [
                "1",
                "",
                6
              ],
              [
                "2",
                "",
                7
              ],
              [
                "3",
                "",
                8
              ],
              [
                "4",
                "",
                9
              ],
              [
                "5",
                "",
                10
              ],
              [
                "6",
                "",
                5
              ],
              [
                "7",
                "",
                6
              ]
            ],
            "l": "RRN (índice do registro)"
          }
        ]
      ],
      "stack": "main"
    },
    {
      "line": 2,
      "caption": "fseek(arq, 0, SEEK_END) posiciona no fim do arquivo para descobrirmos o tamanho total em bytes.",
      "vars": {
        "cursor": 416
      },
      "rows": [
        [
          {
            "s": 0,
            "n": 8,
            "i": [
              [
                "10",
                "",
                5
              ],
              [
                "20",
                "",
                6
              ],
              [
                "30",
                "",
                7
              ],
              [
                "40",
                "",
                8
              ],
              [
                "50",
                "",
                9
              ],
              [
                "60",
                "",
                10
              ],
              [
                "70",
                "",
                5
              ],
              [
                "80",
                "",
                6
              ]
            ],
            "l": "matrículas ordenadas no arquivo (52 B por registro)"
          }
        ],
        [
          {
            "s": 0,
            "n": 8,
            "i": [
              [
                "0",
                "",
                5
              ],
              [
                "52",
                "",
                6
              ],
              [
                "104",
                "",
                7
              ],
              [
                "156",
                "",
                8
              ],
              [
                "208",
                "",
                9
              ],
              [
                "260",
                "",
                10
              ],
              [
                "312",
                "",
                5
              ],
              [
                "364",
                "",
                6
              ]
            ],
            "l": "offset inicial de cada registro (bytes)"
          }
        ],
        [
          {
            "s": 0,
            "n": 8,
            "i": [
              [
                "0",
                "",
                5
              ],
              [
                "1",
                "",
                6
              ],
              [
                "2",
                "",
                7
              ],
              [
                "3",
                "",
                8
              ],
              [
                "4",
                "",
                9
              ],
              [
                "5",
                "",
                10
              ],
              [
                "6",
                "",
                5
              ],
              [
                "7",
                "",
                6
              ]
            ],
            "l": "RRN (índice do registro)"
          }
        ]
      ],
      "stack": "buscaBinariaArquivo ← main"
    },
    {
      "line": 4,
      "caption": "ftell retorna 416 bytes; 416 / 52 = 8 registros. Descobrimos n em O(1), sem varrer o arquivo!",
      "vars": {
        "totalBytes": 416,
        "n": 8
      },
      "rows": [
        [
          {
            "s": 0,
            "n": 8,
            "i": [
              [
                "10",
                "",
                5
              ],
              [
                "20",
                "",
                6
              ],
              [
                "30",
                "",
                7
              ],
              [
                "40",
                "",
                8
              ],
              [
                "50",
                "",
                9
              ],
              [
                "60",
                "",
                10
              ],
              [
                "70",
                "",
                5
              ],
              [
                "80",
                "",
                6
              ]
            ],
            "l": "matrículas ordenadas no arquivo (52 B por registro)"
          }
        ],
        [
          {
            "s": 0,
            "n": 8,
            "i": [
              [
                "0",
                "",
                5
              ],
              [
                "52",
                "",
                6
              ],
              [
                "104",
                "",
                7
              ],
              [
                "156",
                "",
                8
              ],
              [
                "208",
                "",
                9
              ],
              [
                "260",
                "",
                10
              ],
              [
                "312",
                "",
                5
              ],
              [
                "364",
                "",
                6
              ]
            ],
            "l": "offset inicial de cada registro (bytes)"
          }
        ],
        [
          {
            "s": 0,
            "n": 8,
            "i": [
              [
                "0",
                "",
                5
              ],
              [
                "1",
                "",
                6
              ],
              [
                "2",
                "",
                7
              ],
              [
                "3",
                "",
                8
              ],
              [
                "4",
                "",
                9
              ],
              [
                "5",
                "",
                10
              ],
              [
                "6",
                "",
                5
              ],
              [
                "7",
                "",
                6
              ]
            ],
            "l": "RRN (índice do registro)"
          }
        ]
      ],
      "stack": "buscaBinariaArquivo ← main"
    },
    {
      "line": 5,
      "caption": "Definimos o intervalo inicial de busca: esq = 0 e dir = 7.",
      "vars": {
        "esq": 0,
        "dir": 7,
        "alvo": 50
      },
      "rows": [
        [
          {
            "s": 0,
            "n": 8,
            "i": [
              [
                "10",
                "",
                5
              ],
              [
                "20",
                "",
                6
              ],
              [
                "30",
                "",
                7
              ],
              [
                "40",
                "",
                8
              ],
              [
                "50",
                "",
                9
              ],
              [
                "60",
                "",
                10
              ],
              [
                "70",
                "",
                5
              ],
              [
                "80",
                "",
                6
              ]
            ],
            "l": "matrículas ordenadas no arquivo (52 B por registro)"
          }
        ],
        [
          {
            "s": 0,
            "n": 8,
            "i": [
              [
                "0",
                "",
                5
              ],
              [
                "52",
                "",
                6
              ],
              [
                "104",
                "",
                7
              ],
              [
                "156",
                "",
                8
              ],
              [
                "208",
                "",
                9
              ],
              [
                "260",
                "",
                10
              ],
              [
                "312",
                "",
                5
              ],
              [
                "364",
                "",
                6
              ]
            ],
            "l": "offset inicial de cada registro (bytes)"
          }
        ],
        [
          {
            "s": 0,
            "n": 8,
            "i": [
              [
                "0",
                "",
                5
              ],
              [
                "1",
                "",
                6
              ],
              [
                "2",
                "",
                7
              ],
              [
                "3",
                "",
                8
              ],
              [
                "4",
                "",
                9
              ],
              [
                "5",
                "",
                10
              ],
              [
                "6",
                "",
                5
              ],
              [
                "7",
                "",
                6
              ]
            ],
            "l": "RRN (índice do registro)"
          }
        ]
      ],
      "stack": "buscaBinariaArquivo ← main"
    },
    {
      "line": 8,
      "caption": "Iteração 1: meio = 0 + (7 - 0) / 2 = 3. Vamos saltar para o offset 3 * 52 = 156 bytes.",
      "vars": {
        "esq": 0,
        "dir": 7,
        "meio": 3,
        "offset": 156
      },
      "rows": [
        [
          {
            "s": 0,
            "n": 8,
            "i": [
              [
                "10",
                "",
                5
              ],
              [
                "20",
                "",
                6
              ],
              [
                "30",
                "",
                7
              ],
              [
                "40",
                "c",
                8
              ],
              [
                "50",
                "",
                9
              ],
              [
                "60",
                "",
                10
              ],
              [
                "70",
                "",
                5
              ],
              [
                "80",
                "",
                6
              ]
            ],
            "l": "matrículas ordenadas no arquivo (52 B por registro)"
          }
        ],
        [
          {
            "s": 0,
            "n": 8,
            "i": [
              [
                "0",
                "",
                5
              ],
              [
                "52",
                "",
                6
              ],
              [
                "104",
                "",
                7
              ],
              [
                "156",
                "c",
                8
              ],
              [
                "208",
                "",
                9
              ],
              [
                "260",
                "",
                10
              ],
              [
                "312",
                "",
                5
              ],
              [
                "364",
                "",
                6
              ]
            ],
            "l": "offset inicial de cada registro (bytes)"
          }
        ],
        [
          {
            "s": 0,
            "n": 8,
            "i": [
              [
                "0",
                "",
                5
              ],
              [
                "1",
                "",
                6
              ],
              [
                "2",
                "",
                7
              ],
              [
                "3",
                "c",
                8
              ],
              [
                "4",
                "",
                9
              ],
              [
                "5",
                "",
                10
              ],
              [
                "6",
                "",
                5
              ],
              [
                "7",
                "",
                6
              ]
            ],
            "l": "RRN (índice do registro)"
          }
        ]
      ],
      "stack": "buscaBinariaArquivo ← main"
    },
    {
      "line": 10,
      "caption": "fseek + fread lê apenas 1 registro no byte 156: matrícula 40.",
      "vars": {
        "meio": 3,
        "a.matricula": 40,
        "leituras": 1
      },
      "rows": [
        [
          {
            "s": 0,
            "n": 8,
            "i": [
              [
                "10",
                "",
                5
              ],
              [
                "20",
                "",
                6
              ],
              [
                "30",
                "",
                7
              ],
              [
                "40",
                "c",
                8
              ],
              [
                "50",
                "",
                9
              ],
              [
                "60",
                "",
                10
              ],
              [
                "70",
                "",
                5
              ],
              [
                "80",
                "",
                6
              ]
            ],
            "l": "matrículas ordenadas no arquivo (52 B por registro)"
          }
        ],
        [
          {
            "s": 0,
            "n": 8,
            "i": [
              [
                "0",
                "",
                5
              ],
              [
                "52",
                "",
                6
              ],
              [
                "104",
                "",
                7
              ],
              [
                "156",
                "c",
                8
              ],
              [
                "208",
                "",
                9
              ],
              [
                "260",
                "",
                10
              ],
              [
                "312",
                "",
                5
              ],
              [
                "364",
                "",
                6
              ]
            ],
            "l": "offset inicial de cada registro (bytes)"
          }
        ],
        [
          {
            "s": 0,
            "n": 8,
            "i": [
              [
                "0",
                "",
                5
              ],
              [
                "1",
                "",
                6
              ],
              [
                "2",
                "",
                7
              ],
              [
                "3",
                "c",
                8
              ],
              [
                "4",
                "",
                9
              ],
              [
                "5",
                "",
                10
              ],
              [
                "6",
                "",
                5
              ],
              [
                "7",
                "",
                6
              ]
            ],
            "l": "RRN (índice do registro)"
          }
        ]
      ],
      "stack": "buscaBinariaArquivo ← main"
    },
    {
      "line": 12,
      "caption": "40 < 50: a chave só pode estar à direita. Atualizamos esq = 4 e descartamos os registros 0 a 3!",
      "vars": {
        "esq": 4,
        "dir": 7,
        "leituras": 1
      },
      "rows": [
        [
          {
            "s": 0,
            "n": 8,
            "i": [
              [
                "10",
                "g",
                5
              ],
              [
                "20",
                "g",
                6
              ],
              [
                "30",
                "g",
                7
              ],
              [
                "40",
                "g",
                8
              ],
              [
                "50",
                "",
                9
              ],
              [
                "60",
                "",
                10
              ],
              [
                "70",
                "",
                5
              ],
              [
                "80",
                "",
                6
              ]
            ],
            "l": "matrículas ordenadas no arquivo (52 B por registro)"
          }
        ],
        [
          {
            "s": 0,
            "n": 8,
            "i": [
              [
                "0",
                "g",
                5
              ],
              [
                "52",
                "g",
                6
              ],
              [
                "104",
                "g",
                7
              ],
              [
                "156",
                "g",
                8
              ],
              [
                "208",
                "",
                9
              ],
              [
                "260",
                "",
                10
              ],
              [
                "312",
                "",
                5
              ],
              [
                "364",
                "",
                6
              ]
            ],
            "l": "offset inicial de cada registro (bytes)"
          }
        ],
        [
          {
            "s": 0,
            "n": 8,
            "i": [
              [
                "0",
                "g",
                5
              ],
              [
                "1",
                "g",
                6
              ],
              [
                "2",
                "g",
                7
              ],
              [
                "3",
                "g",
                8
              ],
              [
                "4",
                "",
                9
              ],
              [
                "5",
                "",
                10
              ],
              [
                "6",
                "",
                5
              ],
              [
                "7",
                "",
                6
              ]
            ],
            "l": "RRN (índice do registro)"
          }
        ]
      ],
      "stack": "buscaBinariaArquivo ← main"
    },
    {
      "line": 8,
      "caption": "Iteração 2: meio = 4 + (7 - 4) / 2 = 5. Saltamos direto para o offset 5 * 52 = 260 bytes.",
      "vars": {
        "esq": 4,
        "dir": 7,
        "meio": 5,
        "offset": 260
      },
      "rows": [
        [
          {
            "s": 0,
            "n": 8,
            "i": [
              [
                "10",
                "g",
                5
              ],
              [
                "20",
                "g",
                6
              ],
              [
                "30",
                "g",
                7
              ],
              [
                "40",
                "g",
                8
              ],
              [
                "50",
                "",
                9
              ],
              [
                "60",
                "c",
                10
              ],
              [
                "70",
                "",
                5
              ],
              [
                "80",
                "",
                6
              ]
            ],
            "l": "matrículas ordenadas no arquivo (52 B por registro)"
          }
        ],
        [
          {
            "s": 0,
            "n": 8,
            "i": [
              [
                "0",
                "g",
                5
              ],
              [
                "52",
                "g",
                6
              ],
              [
                "104",
                "g",
                7
              ],
              [
                "156",
                "g",
                8
              ],
              [
                "208",
                "",
                9
              ],
              [
                "260",
                "c",
                10
              ],
              [
                "312",
                "",
                5
              ],
              [
                "364",
                "",
                6
              ]
            ],
            "l": "offset inicial de cada registro (bytes)"
          }
        ],
        [
          {
            "s": 0,
            "n": 8,
            "i": [
              [
                "0",
                "g",
                5
              ],
              [
                "1",
                "g",
                6
              ],
              [
                "2",
                "g",
                7
              ],
              [
                "3",
                "g",
                8
              ],
              [
                "4",
                "",
                9
              ],
              [
                "5",
                "c",
                10
              ],
              [
                "6",
                "",
                5
              ],
              [
                "7",
                "",
                6
              ]
            ],
            "l": "RRN (índice do registro)"
          }
        ]
      ],
      "stack": "buscaBinariaArquivo ← main"
    },
    {
      "line": 10,
      "caption": "fseek + fread lê o registro no byte 260: matrícula 60.",
      "vars": {
        "meio": 5,
        "a.matricula": 60,
        "leituras": 2
      },
      "rows": [
        [
          {
            "s": 0,
            "n": 8,
            "i": [
              [
                "10",
                "g",
                5
              ],
              [
                "20",
                "g",
                6
              ],
              [
                "30",
                "g",
                7
              ],
              [
                "40",
                "g",
                8
              ],
              [
                "50",
                "",
                9
              ],
              [
                "60",
                "c",
                10
              ],
              [
                "70",
                "",
                5
              ],
              [
                "80",
                "",
                6
              ]
            ],
            "l": "matrículas ordenadas no arquivo (52 B por registro)"
          }
        ],
        [
          {
            "s": 0,
            "n": 8,
            "i": [
              [
                "0",
                "g",
                5
              ],
              [
                "52",
                "g",
                6
              ],
              [
                "104",
                "g",
                7
              ],
              [
                "156",
                "g",
                8
              ],
              [
                "208",
                "",
                9
              ],
              [
                "260",
                "c",
                10
              ],
              [
                "312",
                "",
                5
              ],
              [
                "364",
                "",
                6
              ]
            ],
            "l": "offset inicial de cada registro (bytes)"
          }
        ],
        [
          {
            "s": 0,
            "n": 8,
            "i": [
              [
                "0",
                "g",
                5
              ],
              [
                "1",
                "g",
                6
              ],
              [
                "2",
                "g",
                7
              ],
              [
                "3",
                "g",
                8
              ],
              [
                "4",
                "",
                9
              ],
              [
                "5",
                "c",
                10
              ],
              [
                "6",
                "",
                5
              ],
              [
                "7",
                "",
                6
              ]
            ],
            "l": "RRN (índice do registro)"
          }
        ]
      ],
      "stack": "buscaBinariaArquivo ← main"
    },
    {
      "line": 13,
      "caption": "60 > 50: descartamos a metade direita (5 a 7). Agora dir = 4; resta apenas o RRN 4.",
      "vars": {
        "esq": 4,
        "dir": 4,
        "leituras": 2
      },
      "rows": [
        [
          {
            "s": 0,
            "n": 8,
            "i": [
              [
                "10",
                "g",
                5
              ],
              [
                "20",
                "g",
                6
              ],
              [
                "30",
                "g",
                7
              ],
              [
                "40",
                "g",
                8
              ],
              [
                "50",
                "",
                9
              ],
              [
                "60",
                "g",
                10
              ],
              [
                "70",
                "g",
                5
              ],
              [
                "80",
                "g",
                6
              ]
            ],
            "l": "matrículas ordenadas no arquivo (52 B por registro)"
          }
        ],
        [
          {
            "s": 0,
            "n": 8,
            "i": [
              [
                "0",
                "g",
                5
              ],
              [
                "52",
                "g",
                6
              ],
              [
                "104",
                "g",
                7
              ],
              [
                "156",
                "g",
                8
              ],
              [
                "208",
                "",
                9
              ],
              [
                "260",
                "g",
                10
              ],
              [
                "312",
                "g",
                5
              ],
              [
                "364",
                "g",
                6
              ]
            ],
            "l": "offset inicial de cada registro (bytes)"
          }
        ],
        [
          {
            "s": 0,
            "n": 8,
            "i": [
              [
                "0",
                "g",
                5
              ],
              [
                "1",
                "g",
                6
              ],
              [
                "2",
                "g",
                7
              ],
              [
                "3",
                "g",
                8
              ],
              [
                "4",
                "",
                9
              ],
              [
                "5",
                "g",
                10
              ],
              [
                "6",
                "g",
                5
              ],
              [
                "7",
                "g",
                6
              ]
            ],
            "l": "RRN (índice do registro)"
          }
        ]
      ],
      "stack": "buscaBinariaArquivo ← main"
    },
    {
      "line": 8,
      "caption": "Iteração 3: meio = 4 + (4 - 4) / 2 = 4. Saltamos para o offset 4 * 52 = 208 bytes.",
      "vars": {
        "esq": 4,
        "dir": 4,
        "meio": 4,
        "offset": 208
      },
      "rows": [
        [
          {
            "s": 0,
            "n": 8,
            "i": [
              [
                "10",
                "g",
                5
              ],
              [
                "20",
                "g",
                6
              ],
              [
                "30",
                "g",
                7
              ],
              [
                "40",
                "g",
                8
              ],
              [
                "50",
                "c",
                9
              ],
              [
                "60",
                "g",
                10
              ],
              [
                "70",
                "g",
                5
              ],
              [
                "80",
                "g",
                6
              ]
            ],
            "l": "matrículas ordenadas no arquivo (52 B por registro)"
          }
        ],
        [
          {
            "s": 0,
            "n": 8,
            "i": [
              [
                "0",
                "g",
                5
              ],
              [
                "52",
                "g",
                6
              ],
              [
                "104",
                "g",
                7
              ],
              [
                "156",
                "g",
                8
              ],
              [
                "208",
                "c",
                9
              ],
              [
                "260",
                "g",
                10
              ],
              [
                "312",
                "g",
                5
              ],
              [
                "364",
                "g",
                6
              ]
            ],
            "l": "offset inicial de cada registro (bytes)"
          }
        ],
        [
          {
            "s": 0,
            "n": 8,
            "i": [
              [
                "0",
                "g",
                5
              ],
              [
                "1",
                "g",
                6
              ],
              [
                "2",
                "g",
                7
              ],
              [
                "3",
                "g",
                8
              ],
              [
                "4",
                "c",
                9
              ],
              [
                "5",
                "g",
                10
              ],
              [
                "6",
                "g",
                5
              ],
              [
                "7",
                "g",
                6
              ]
            ],
            "l": "RRN (índice do registro)"
          }
        ]
      ],
      "stack": "buscaBinariaArquivo ← main"
    },
    {
      "line": 11,
      "caption": "No byte 208 lemos matrícula 50 (ativo = 1)! A função retorna RRN = 4 com apenas 3 leituras em disco.",
      "vars": {
        "meio": 4,
        "a.matricula": 50,
        "retorno": 4,
        "leituras": 3
      },
      "rows": [
        [
          {
            "s": 0,
            "n": 8,
            "i": [
              [
                "10",
                "g",
                5
              ],
              [
                "20",
                "g",
                6
              ],
              [
                "30",
                "g",
                7
              ],
              [
                "40",
                "g",
                8
              ],
              [
                "50",
                "p",
                9
              ],
              [
                "60",
                "g",
                10
              ],
              [
                "70",
                "g",
                5
              ],
              [
                "80",
                "g",
                6
              ]
            ],
            "l": "matrículas ordenadas no arquivo (52 B por registro)"
          }
        ],
        [
          {
            "s": 0,
            "n": 8,
            "i": [
              [
                "0",
                "g",
                5
              ],
              [
                "52",
                "g",
                6
              ],
              [
                "104",
                "g",
                7
              ],
              [
                "156",
                "g",
                8
              ],
              [
                "208",
                "c",
                9
              ],
              [
                "260",
                "g",
                10
              ],
              [
                "312",
                "g",
                5
              ],
              [
                "364",
                "g",
                6
              ]
            ],
            "l": "offset inicial de cada registro (bytes)"
          }
        ],
        [
          {
            "s": 0,
            "n": 8,
            "i": [
              [
                "0",
                "g",
                5
              ],
              [
                "1",
                "g",
                6
              ],
              [
                "2",
                "g",
                7
              ],
              [
                "3",
                "g",
                8
              ],
              [
                "4",
                "p",
                9
              ],
              [
                "5",
                "g",
                10
              ],
              [
                "6",
                "g",
                5
              ],
              [
                "7",
                "g",
                6
              ]
            ],
            "l": "RRN (índice do registro)"
          }
        ]
      ],
      "stack": "buscaBinariaArquivo ← main"
    },
    {
      "line": 21,
      "caption": "pos recebe 4 e fechamos o arquivo. Em 1.000.000 de registros, a busca binária em arquivo faz no máximo 20 leituras!",
      "vars": {
        "pos": 4,
        "leituras": 3
      },
      "rows": [
        [
          {
            "s": 0,
            "n": 8,
            "i": [
              [
                "10",
                "g",
                5
              ],
              [
                "20",
                "g",
                6
              ],
              [
                "30",
                "g",
                7
              ],
              [
                "40",
                "g",
                8
              ],
              [
                "50",
                "p",
                9
              ],
              [
                "60",
                "g",
                10
              ],
              [
                "70",
                "g",
                5
              ],
              [
                "80",
                "g",
                6
              ]
            ],
            "l": "matrículas ordenadas no arquivo (52 B por registro)"
          }
        ],
        [
          {
            "s": 0,
            "n": 8,
            "i": [
              [
                "0",
                "g",
                5
              ],
              [
                "52",
                "g",
                6
              ],
              [
                "104",
                "g",
                7
              ],
              [
                "156",
                "g",
                8
              ],
              [
                "208",
                "c",
                9
              ],
              [
                "260",
                "g",
                10
              ],
              [
                "312",
                "g",
                5
              ],
              [
                "364",
                "g",
                6
              ]
            ],
            "l": "offset inicial de cada registro (bytes)"
          }
        ],
        [
          {
            "s": 0,
            "n": 8,
            "i": [
              [
                "0",
                "g",
                5
              ],
              [
                "1",
                "g",
                6
              ],
              [
                "2",
                "g",
                7
              ],
              [
                "3",
                "g",
                8
              ],
              [
                "4",
                "p",
                9
              ],
              [
                "5",
                "g",
                10
              ],
              [
                "6",
                "g",
                5
              ],
              [
                "7",
                "g",
                6
              ]
            ],
            "l": "RRN (índice do registro)"
          }
        ]
      ],
      "stack": "main"
    }
  ]
}
```

```codigo
{"title": "Pesquisa binária em arquivo: O(log n) acessos a disco", "code": "#include <stdio.h>\n\ntypedef struct {\n    int matricula;\n    char nome[40];\n    float nota;\n    int ativo;\n} Aluno; /* 52 bytes, ordenado por matricula */\n\nint buscaBinariaArquivo(FILE *arq, int alvo) {\n    fseek(arq, 0, SEEK_END);\n    int n = (int)(ftell(arq) / sizeof(Aluno));\n    int esq = 0, dir = n - 1;\n    Aluno a;\n    while (esq <= dir) {\n        int meio = esq + (dir - esq) / 2;\n        fseek(arq, (long)meio * sizeof(Aluno), SEEK_SET);\n        fread(&a, sizeof(Aluno), 1, arq);\n        if (a.matricula == alvo) return a.ativo ? meio : -1;\n        else if (a.matricula < alvo) esq = meio + 1;\n        else dir = meio - 1;\n    }\n    return -1;\n}\n\nint main(void) {\n    FILE *arq = fopen(\"ordenado.dat\", \"rb\");\n    int rrn = buscaBinariaArquivo(arq, 405);\n    fclose(arq);\n    return 0;\n}", "steps": [{"line": 28, "caption": "Queremos localizar a matrícula 405 em um arquivo ordenado com 5 registros de tamanho fixo.", "vars": {"alvo": 405}, "rows": [[{"s": 0, "n": 5, "i": [["102", "", 5], ["210", "", 6], ["315", "", 7], ["405", "", 8], ["590", "", 5]], "l": "chaves (matricula) no arquivo ordenado (52 bytes cada)"}], [{"s": 0, "n": 5, "i": [["RRN 0", "", 5], ["RRN 1", "", 6], ["RRN 2", "", 7], ["RRN 3", "", 8], ["RRN 4", "", 5]], "l": "índice relativo (offset = RRN × 52)"}]], "stack": "main"}, {"line": 12, "caption": "fseek até SEEK_END + ftell retorna 260 bytes. Dividindo por 52 bytes, descobrimos n = 5 registros em O(1).", "vars": {"totalBytes": 260, "n": 5}, "rows": [[{"s": 0, "n": 5, "i": [["102", "", 5], ["210", "", 6], ["315", "", 7], ["405", "", 8], ["590", "", 5]], "l": "chaves (matricula) no arquivo ordenado (52 bytes cada)"}], [{"s": 0, "n": 5, "i": [["RRN 0", "", 5], ["RRN 1", "", 6], ["RRN 2", "", 7], ["RRN 3", "", 8], ["RRN 4", "", 5]], "l": "índice relativo (offset = RRN × 52)"}]], "stack": "buscaBinariaArquivo ← main"}, {"line": 16, "caption": "Iteração 1: esq = 0, dir = 4. Calculamos o registro central meio = 2.", "vars": {"esq": 0, "dir": 4, "meio": 2}, "rows": [[{"s": 0, "n": 5, "i": [["102", "", 5], ["210", "", 6], ["315", "c", 7], ["405", "", 8], ["590", "", 5]], "l": "chaves (matricula) no arquivo ordenado (52 bytes cada)"}], [{"s": 0, "n": 5, "i": [["RRN 0", "", 5], ["RRN 1", "", 6], ["RRN 2", "c", 7], ["RRN 3", "", 8], ["RRN 4", "", 5]], "l": "índice relativo (offset = RRN × 52)"}]], "stack": "buscaBinariaArquivo ← main"}, {"line": 18, "caption": "Saltamos direto ao byte 104 (2 × 52) e lemos o RRN 2: matrícula 315.", "vars": {"meio": 2, "offset": 104, "a.matricula": 315}, "rows": [[{"s": 0, "n": 5, "i": [["102", "", 5], ["210", "", 6], ["315", "c", 7], ["405", "", 8], ["590", "", 5]], "l": "chaves (matricula) no arquivo ordenado (52 bytes cada)"}], [{"s": 0, "n": 5, "i": [["RRN 0", "", 5], ["RRN 1", "", 6], ["RRN 2", "c", 7], ["RRN 3", "", 8], ["RRN 4", "", 5]], "l": "índice relativo (offset = RRN × 52)"}], [{"i": [["315", "c", 7], ["Carla", "p", 10]], "l": "registro lido do disco para comparação"}]], "stack": "buscaBinariaArquivo ← main"}, {"line": 20, "caption": "Como 315 < 405, descartamos toda a metade esquerda (RRNs 0, 1 e 2) ajustando esq = 3.", "vars": {"esq": 3, "dir": 4, "alvo": 405}, "rows": [[{"s": 0, "n": 5, "i": [["102", "g", 5], ["210", "g", 6], ["315", "g", 7], ["405", "", 8], ["590", "", 5]], "l": "chaves (matricula) no arquivo ordenado (52 bytes cada)"}], [{"s": 0, "n": 5, "i": [["RRN 0", "g", 5], ["RRN 1", "g", 6], ["RRN 2", "g", 7], ["RRN 3", "", 8], ["RRN 4", "", 5]], "l": "índice relativo (offset = RRN × 52)"}]], "stack": "buscaBinariaArquivo ← main"}, {"line": 16, "caption": "Iteração 2: no intervalo restante [3..4], calculamos meio = 3 + (4 - 3) / 2 = 3.", "vars": {"esq": 3, "dir": 4, "meio": 3}, "rows": [[{"s": 0, "n": 5, "i": [["102", "g", 5], ["210", "g", 6], ["315", "g", 7], ["405", "c", 8], ["590", "", 5]], "l": "chaves (matricula) no arquivo ordenado (52 bytes cada)"}], [{"s": 0, "n": 5, "i": [["RRN 0", "g", 5], ["RRN 1", "g", 6], ["RRN 2", "g", 7], ["RRN 3", "c", 8], ["RRN 4", "", 5]], "l": "índice relativo (offset = RRN × 52)"}]], "stack": "buscaBinariaArquivo ← main"}, {"line": 19, "caption": "Saltamos ao byte 156 (3 × 52), lemos a matrícula 405 == alvo e retornamos RRN = 3 com apenas 2 leituras de disco!", "vars": {"meio": 3, "offset": 156, "retorno": 3}, "rows": [[{"s": 0, "n": 5, "i": [["102", "g", 5], ["210", "g", 6], ["315", "g", 7], ["405", "p", 8], ["590", "", 5]], "l": "chaves (matricula) no arquivo ordenado (52 bytes cada)"}], [{"s": 0, "n": 5, "i": [["RRN 0", "g", 5], ["RRN 1", "g", 6], ["RRN 2", "g", 7], ["RRN 3", "p", 8], ["RRN 4", "", 5]], "l": "índice relativo (offset = RRN × 52)"}], [{"i": [["405", "p", 8], ["Davi", "p", 12]], "l": "registro lido do disco para comparação"}]], "stack": "buscaBinariaArquivo ← main"}]}
```

---

## 6. Quiz de Fixação

Teste seu entendimento sobre os conceitos deste módulo:

```quiz
{
  "question": "Qual é o principal motivo de a Pesquisa Binária em arquivo exigir acesso randômico em vez de acesso sequencial?",
  "options": [
    { "text": "Porque a Pesquisa Binária precisa saltar diretamente para o registro central (meio) em O(1) sem ler os registros anteriores.", "correct": true },
    { "text": "Porque arquivos sequenciais não podem ser mantidos ordenados.", "correct": false },
    { "text": "Porque o acesso randômico elimina a necessidade de os dados estarem ordenados.", "correct": false }
  ],
  "correctFeedback": "Correto! Para atingir O(log n) acessos a disco, o algoritmo precisa posicionar o cursor diretamente no registro 'meio' em cada iteração, o que só é possível com acesso randômico.",
  "incorrectFeedback": "Pense no passo fundamental da Pesquisa Binária: como ela descarta metade do arquivo a cada iteração? O que aconteceria se precisasse ler todos os registros até o meio?"
}
```

```quiz
{
  "question": "Ao implementar uma atualização in-place em C (lendo o registro com fread e gravando a versão alterada com fwrite), o que acontece se você NÃO reposicionar o cursor com fseek entre o fread e o fwrite?",
  "options": [
    { "text": "O registro atual é atualizado corretamente, pois o cursor só avança em operações de escrita.", "correct": false },
    { "text": "O programa sobrescreve o registro seguinte ao desejado, pois o fread já avançou o cursor em sizeof(Registro) bytes.", "correct": true },
    { "text": "O arquivo é automaticamente truncado na posição atual.", "correct": false }
  ],
  "correctFeedback": "Correto! Toda leitura com fread avança o cursor; por isso é indispensável voltar ao offset original (com SEEK_SET ou SEEK_CUR negativo) antes de chamar fwrite.",
  "incorrectFeedback": "Revise como o ponteiro de arquivo se comporta após cada operação de leitura na Seção 1 e no Exemplo 2."
}
```

```quiz
{
  "question": "Em um sistema que precisa gerar mensalmente um relatório lendo 100% dos 2 milhões de registros de um arquivo em disco, qual padrão de acesso tende a ser mais eficiente?",
  "options": [
    { "text": "Acesso randômico em ordem aleatória, pois cada leitura custa O(1).", "correct": false },
    { "text": "Acesso sequencial do início ao fim, aproveitando a leitura contígua de blocos, bufferização e prefetching do sistema operacional.", "correct": true },
    { "text": "Ambos têm exatamente o mesmo tempo de execução, pois leem o mesmo volume de dados.", "correct": false }
  ],
  "correctFeedback": "Correto! Quando todos os registros precisam ser visitados, a varredura sequencial minimiza seeks e aproveita todos os registros carregados em cada bloco de disco.",
  "incorrectFeedback": "Releia o tópico 'Mito Comum: Acesso randômico é sempre mais rápido?' e considere o custo de seek e a transferência por blocos em memória secundária."
}
```

```quiz
{
  "question": "Qual é a principal função da 'lápide' (remoção lógica) combinada com uma lista de espaços livres (avail list) em arquivos de acesso randômico?",
  "options": [
    { "text": "Permitir que registros de tamanho variável sejam acessados por RRN.", "correct": false },
    { "text": "Remover registros em O(1) sem reescrever o arquivo nem invalidar os RRNs existentes, permitindo reaproveitar os espaços liberados em futuras inserções.", "correct": true },
    { "text": "Ordenar automaticamente o arquivo toda vez que um registro é apagado.", "correct": false }
  ],
  "correctFeedback": "Correto! A remoção lógica evita reescritas custosas e mantém os RRNs estáveis, enquanto a avail list reaproveita os 'buracos' deixados no arquivo.",
  "incorrectFeedback": "Revise o item 4 da Seção 3 sobre remoção lógica e reaproveitamento de espaço."
}
```

---


## 7. Ponte para o Próximo Módulo da Trilha

Neste módulo, vimos **como o programa navega pelos bytes de um arquivo** (de forma sequencial ou randômica) e percebemos uma lição central: o desempenho das operações de busca, inserção, atualização e remoção depende diretamente de **como os dados estão estruturados e distribuídos dentro do arquivo**.
Com isso, surgem perguntas fundamentais que vão guiar a próxima etapa:
**Como organizar campos e registros dentro de um arquivo** (tamanho fixo vs. variável, delimitadores, indicadores de tamanho, cabeçalhos e metadados) para equilibrar economia de espaço e facilidade de acesso?
**Como dispor e gerenciar os registros ao longo do tempo** (arquivos desordenados/*heap*, ordenados, controle de fragmentação, espaços livres e compactação) para atender bem aos padrões de acesso da aplicação?
É exatamente isso que vamos explorar no próximo passo da trilha:
> **Próximo Módulo 🔜:** **Organização de Dados em Arquivos** — técnicas para estruturar registros, gerenciar espaço em disco e escolher o layout ideal para cada tipo de operação!