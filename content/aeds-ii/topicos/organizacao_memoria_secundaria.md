> **Material de Apoio — Algoritmos e Estruturas de Dados II (AEDS 2)**

Na introdução da trilha, vimos a mudança de paradigma entre **AEDS 1** e **AEDS 2**: saímos das estruturas que vivem apenas na memória RAM para projetar soluções persistentes em **memória secundária**. Antes de abrir arquivos em C ou construir índices em disco, precisamos entender **como o hardware armazena e transfere dados** e por que o custo de entrada e saída (**E/S**) dita todas as decisões da disciplina.

---

## Objetivos de Aprendizagem

Ao concluir este módulo da trilha, você será capaz de:

1. Explicar por que a **hierarquia de memória** torna o número de acessos a blocos de disco (**E/S**) a métrica dominante em **AEDS 2**.
2. Distinguir o funcionamento físico e as restrições de **discos rígidos magnéticos (HDD)** e **unidades de estado sólido (SSD)**.
3. Calcular o custo de uma operação em disco usando **tempo de busca (*seek*)**, **latência rotacional** e **tempo de transferência**.
4. Relacionar a hierarquia **Campo → Registro → Bloco → Arquivo**, calculando **Fator de Bloco** ($\text{Bfr}$) e **fragmentação interna**.
5. Explicar como a **bufferização em RAM** e a **localidade física** reduzem drasticamente o tempo de execução de programas em C.

---

## 1. Conexão com a Trilha: Por que a Memória Secundária Muda Tudo?

Em AEDS 1, listas, pilhas, filas e árvores residem integralmente na **memória principal (RAM)**. Como o processador acessa qualquer endereço de RAM em algumas dezenas de nanossegundos, o custo de um algoritmo é medido principalmente em comparações e movimentações na CPU.

Quando os dados precisam sobreviver ao término do programa — ou quando o volume ultrapassa a capacidade da RAM — recorremos à **memória secundária** (HDDs e SSDs). O impacto no desempenho é imediato por causa da enorme diferença de velocidade entre os níveis da hierarquia de memória:

| Nível | Tecnologia típica | Tempo de acesso aproximado | Volatilidade | Unidade de transferência |
| :--- | :--- | :--- | :--- | :--- |
| **Registradores** | Flip-flops na CPU | $< 1\text{ ns}$ | Volátil | Palavra ($4$–$8\text{ bytes}$) |
| **Cache (L1/L2/L3)** | SRAM | $1$ a $15\text{ ns}$ | Volátil | Linha de cache ($64\text{ bytes}$) |
| **Memória Principal** | DRAM (RAM) | $50$ a $100\text{ ns}$ | Volátil | Palavra / linha de cache |
| **Memória Secundária (SSD)** | Flash NAND | $20$ a $100\ \mu\text{s}$ | Não volátil | Página ($4$–$16\text{ KB}$) |
| **Memória Secundária (HDD)** | Disco magnético | $5$ a $12\text{ ms}$ | Não volátil | Setor / Bloco ($512\text{ B}$–$4\text{ KB}$) |

Observe a escala: **10 milissegundos** em um HDD equivalem a **10.000.000 de nanossegundos** — tempo suficiente para a CPU executar milhões de instruções na RAM. Até mesmo um SSD moderno é centenas de vezes mais lento que a memória principal.

> **Regra fundamental de AEDS 2:**  
> Em memória secundária, o gargalo não é o trabalho da CPU na RAM, mas a **quantidade de acessos físicos a blocos** (operações de **E/S** ou *I/O — Input/Output*). Um algoritmo que faz metade das comparações, mas o dobro de leituras em disco, será muito mais lento na prática.

---

## 2. Como os Dados Vivem no Hardware: HDD vs. SSD

Embora o programa enxergue arquivos como sequências simples de bytes, o dispositivo físico impõe regras rígidas sobre **como** e **em que tamanho mínimo** os dados são lidos ou gravados.

### 2.1. Disco Rígido Magnético (HDD)

Um HDD é um dispositivo **eletromecânico**: os dados são gravados magneticamente sobre um ou mais pratos circulares que giram em alta velocidade constante (comumente $5.400$ ou $7.200\text{ RPM}$ — rotações por minuto).

```estrutura
          +-----------------------------------------------+
          |          Prato Magnético (em rotação)         |
          |      ...................................      |
          |    ..     Trilha externa (anéis)        ..    |
          |   .     ...............................   .   |
          |  .    ..   Trilha interna   +--------+ ..  .  |
          |  .   .    +-----+           | Setor  |  .  .  |
          |  .   .    |Eixo |  <-- Cabeça--------+  .  .  |
          |  .    ..  +-----+     /                 .. .  |
          |   .     ............./.................   .   |
          |    ..               / Braço atuador   ..    |
          |      ............../....................      |
          +-------------------/---------------------------+
                   [ Atuador move as cabeças ]
```

* **Pratos (*Platters*) e Superfícies:** discos rígidos empilham vários pratos; em geral, ambas as faces de cada prato possuem uma cabeça de leitura/escrita.
* **Trilhas (*Tracks*):** anéis concêntricos invisíveis sobre cada superfície.
* **Setores (*Sectors*):** fatias menores em que cada trilha é dividida (tradicionalmente $512\text{ bytes}$ ou $4.096\text{ bytes}$). O **setor** é a menor unidade física endereçável no disco.
* **Cilindros (*Cylinders*):** conjunto de trilhas que ficam exatamente no mesmo raio em todas as superfícies. Ler dados no mesmo cilindro evita movimentar o braço mecânico.
* **Blocos (ou Páginas):** o Sistema Operacional agrupa setores vizinhos em um **bloco lógico** (tipicamente **$4\text{ KB} = 4.096\text{ bytes}$**) para padronizar a transferência entre disco e RAM.

### 2.2. Unidade de Estado Sólido (SSD — Flash NAND)

Um SSD não possui pratos giratórios nem braço mecânico: ele armazena bits eletronicamente em **células de memória Flash NAND**. Apesar de eliminar a latência mecânica, o SSD mantém características cruciais para estruturas de dados:

* **Páginas (*Pages*):** a menor unidade de leitura e escrita é a página (tipicamente $4\text{ KB}$ a $16\text{ KB}$). Não se grava apenas $1\text{ byte}$ isolado diretamente na célula Flash.
* **Blocos de apagamento (*Erase Blocks*):** dezenas ou centenas de páginas formam um bloco maior (por exemplo, $256\text{ KB}$ a alguns Megabytes).
* ***Erase-before-write*:** em Flash NAND, não é possível sobrescrever uma página ocupada no mesmo lugar sem antes apagar o bloco inteiro ao qual ela pertence.
* **FTL (*Flash Translation Layer*):** uma controladora interna mapeia endereços lógicos de blocos para páginas físicas livres, distribuindo o desgaste (*wear leveling*) e mantendo desempenho previsível.

### 2.3. Comparativo Técnico: HDD vs. SSD

| Característica | HDD (Disco Magnético) | SSD (Flash NAND) |
| :--- | :--- | :--- |
| **Mecanismo** | Mecânico (pratos giratórios + braço) | Eletrônico (sem partes móveis) |
| **Unidade mínima de E/S** | Setor / Bloco ($512\text{ B}$–$4\text{ KB}$) | Página ($4\text{ KB}$–$16\text{ KB}$) |
| **Acesso aleatório vs. sequencial** | Sequencial ordens de grandeza mais rápido (evita *seek*) | Muito rápido em ambos, mas sequencial ainda rende mais largura de banda |
| **Sobrescrita no lugar** | Direta sobre o setor | Indireta via FTL (*erase-before-write*) |
| **Implicação para AEDS 2** | Agrupar registros em blocos e evitar *seeks* aleatórios | Transferir em páginas úteis e evitar pequenas escritas repetidas |

Em ambos os dispositivos, **ler $1\text{ byte}$ custa praticamente o mesmo que ler um bloco inteiro de $4\text{ KB}$**, porque o hardware sempre transfere pelo menos um bloco ou página por operação.

---

## 3. Modelo de Custo de Acesso a Disco (E/S)

Para estimar o tempo de leitura ou gravação de um bloco em um HDD, somamos três parcelas:

$$T_{\text{acesso}} = T_{\text{seek}} + T_{\text{rotacional}} + T_{\text{transferência}}$$

1. **Tempo de busca (*Seek Time* — $T_{\text{seek}}$):** tempo gasto pelo braço atuador para mover a cabeça de leitura até a trilha correta. É a etapa mais cara em acessos aleatórios (tipicamente $3\text{ ms}$ a $10\text{ ms}$).
2. **Latência rotacional ($T_{\text{rotacional}}$):** tempo de espera até o prato girar e colocar o setor desejado exatamente sob a cabeça. Em média, espera-se **meia volta** do disco:
   $$T_{\text{rotacional}} = \frac{1}{2} \times \frac{60\text{ s}}{\text{RPM}}$$
3. **Tempo de transferência ($T_{\text{transferência}}$):** tempo efetivo para os bytes passarem pela cabeça e chegarem ao controlador após o posicionamento:
   $$T_{\text{transferência}} = \frac{\text{Tamanho do bloco}}{\text{Taxa de transferência}}$$

#### Exemplo Prático: Acessos Aleatórios vs. Acesso Sequencial

Considere um HDD de **$7.200\text{ RPM}$**, com **$T_{\text{seek}}$ médio de $6,0\text{ ms}$**, taxa de transferência de **$150\text{ MB/s}$** e blocos de **$4\text{ KB}$**:

* **Latência rotacional média:** $\frac{1}{2} \times \frac{60.000\text{ ms}}{7.200} \approx 4,17\text{ ms}$.
* **Tempo de transferência de $4\text{ KB}$:** $\frac{4\text{ KB}}{150 \times 1.024\text{ KB/s}} \approx 0,03\text{ ms}$.
* **Custo de 1 acesso aleatório:** $6,0 + 4,17 + 0,03 = \mathbf{10,20\text{ ms}}$.

Agora compare ler **$1.000$ blocos** ($4.000\text{ KB} \approx 3,91\text{ MB}$) de duas maneiras:

* **Em $1.000$ posições aleatórias:** cada bloco paga um novo *seek* e uma nova latência rotacional → $1.000 \times 10,20\text{ ms} = \mathbf{10,2\text{ segundos}}$.
* **Em sequência contígua (mesma trilha/cilindro):** paga-se posicionamento inicial ($\approx 10,17\text{ ms}$) e os $1.000$ blocos fluem continuamente → $10,17 + \frac{4.000\text{ KB}}{150 \times 1.024\text{ KB/s}} \times 1000 \approx \mathbf{36,9\text{ ms}}$.

> **Localidade física:** manter dados relacionados em blocos contíguos ou próximos reduz centenas de vezes o tempo total de E/S. É por isso que **evitar movimentação aleatória** é uma obsessão nos algoritmos de AEDS 2.

---

## 4. Hierarquia Lógica e Física dos Dados

Para organizar informações persistentes acima dos blocos brutos do hardware, estruturamos os dados em cinco níveis crescentes:

```estrutura
[ Arquivo ]  -> Coleção persistente e nomeada de registros (visão lógica do programador)
    │
    ▼
[ Bloco ]    -> Unidade física de transferência disco <-> RAM (ex.: 4.096 bytes)
    │
    ▼
[ Registro ] -> Conjunto de campos de uma mesma entidade (ex.: um Aluno)
    │
    ▼
[ Campo ]    -> Menor unidade com significado lógico (ex.: matricula, nome, nota)
    │
    ▼
[ Byte ]     -> Unidade básica de endereço (8 bits)
```

### 4.1. Fator de Bloco (*Blocking Factor*) e Fragmentação Interna

Quantos registros inteiros cabem dentro de um único bloco de disco? Essa medida é o **Fator de Bloco ($\text{Bfr}$)**.

Na **organização não espalhada (*unspanned*)** — o padrão mais comum por simplicidade — cada registro deve caber por inteiro dentro de um único bloco, sem ser partido entre dois blocos consecutivos:

$$\text{Bfr} = \left\lfloor \frac{B}{R} \right\rfloor \qquad \text{Fragmentação interna por bloco} = B - (\text{Bfr} \times R)$$

onde $B$ é o tamanho útil do bloco em bytes e $R$ é o tamanho do registro em bytes (supondo $R \le B$).

* **E se $B$ não for múltiplo de $R$?** Os bytes finais que sobram no bloco não comportam mais um registro inteiro e ficam sem uso — é a **fragmentação interna** do bloco.
* **Organização espalhada (*spanned*):** permite que um registro comece no fim de um bloco e termine no início do próximo (ou quando $R > B$). Elimina a sobra no meio dos blocos, ao preço de exigir até **2 leituras de bloco** para recuperar 1 único registro e controlar ponteiros de continuação.

#### Exemplo Numérico Resolvido

Suponha blocos de **$B = 4.096\text{ bytes}$** e registros fixos de **$R = 120\text{ bytes}$** em organização não espalhada:

1. **Fator de Bloco:** $\text{Bfr} = \lfloor 4.096 / 120 \rfloor = \mathbf{34\text{ registros por bloco}}$.
2. **Espaço ocupado por $34$ registros:** $34 \times 120 = 4.080\text{ bytes}$.
3. **Fragmentação interna por bloco:** $4.096 - 4.080 = \mathbf{16\text{ bytes}}$ sem uso em cada bloco completo.
4. **Blocos para armazenar $10.000$ registros:** $\lceil 10.000 / 34 \rceil = \mathbf{295\text{ blocos}}$ ($294$ blocos cheios com $9.996$ registros + $1$ bloco final com $4$ registros).

Quanto menor e mais compacto for o registro $R$, maior será o $\text{Bfr}$: cada leitura de bloco traz **mais registros úteis de uma só vez** para a RAM.

---

## 5. Bufferização e Gerência de E/S na Prática (C)

Como nunca transferimos menos que um bloco, o Sistema Operacional e a biblioteca padrão de C (`stdio.h`) mantêm áreas intermediárias na RAM chamadas **buffers**:

* **Na leitura:** ao pedir o Registro `0`, o sistema traz o Bloco `0` inteiro para o *buffer* na RAM. As leituras dos próximos $\text{Bfr} - 1$ registros são atendidas diretamente da RAM, **sem nenhum acesso extra ao disco**.
* **Na escrita:** chamadas a `fwrite` acumulam bytes no *buffer* da RAM. O disco físico só recebe uma operação de gravação quando o *buffer* enche, quando chamamos `fflush(fp)` ou quando encerramos o fluxo com `fclose(fp)`.

O programa em C abaixo calcula o Fator de Bloco e a fragmentação interna para uma `struct` real e configura explicitamente um *buffer* de $4\text{ KB}$ ao gravar os registros em disco:

```explicado c
#include <stdio.h>
#include <string.h>

#define TAM_BLOCO 4096 @@ Define o tamanho do bloco físico em bytes (4 KB).

typedef struct { @@ Registro de tamanho fixo para persistência binária.
    int   matricula; @@ Campo chave de 4 bytes.
    char  nome[56]; @@ Campo de texto com tamanho fixo (56 bytes).
    float nota; @@ Campo numérico de ponto flutuante (4 bytes).
} Aluno; @@ Total esperado: 64 bytes (sempre confirmar com sizeof).

int main(void) {
    size_t regBytes = sizeof(Aluno); @@ Obtém o tamanho real da struct incluindo eventual padding.
    size_t bfr = TAM_BLOCO / regBytes; @@ Calcula o Fator de Bloco (divisão inteira = floor).
    size_t sobra = TAM_BLOCO % regBytes; @@ Fragmentação interna por bloco em bytes.
    size_t n = 1000; @@ Quantidade simulada de registros para cálculo.
    size_t blocos = (n + bfr - 1) / bfr; @@ Arredonda ceil(n / bfr) usando aritmética inteira.

    printf("Registro=%zu B | Bfr=%zu | Sobra=%zu B | Blocos=%zu\n",
           regBytes, bfr, sobra, blocos);

    FILE *fp = fopen("turma.bin", "wb"); @@ Abre arquivo binário para escrita.
    if (fp == NULL) return 1; @@ Verifica falha de abertura antes de usar o ponteiro.

    char buffer[TAM_BLOCO]; @@ Aloca na RAM um buffer do tamanho exato de 1 bloco.
    setvbuf(fp, buffer, _IOFBF, TAM_BLOCO); @@ Configura bufferização total (_IOFBF) de 4 KB.

    Aluno a = { 202601, "Ana Silva", 9.2f }; @@ Inicializa um registro em memória principal.
    fwrite(&a, sizeof(Aluno), 1, fp); @@ Copia o registro para o buffer na RAM (ainda sem E/S imediato).
    fclose(fp); @@ Força o flush do buffer para o disco e fecha o arquivo.
    return 0;
}
```

> **Atenção ao `sizeof`:** em C, o compilador pode inserir bytes extras de alinhamento (*padding*) dentro de uma `struct`. Sempre use `sizeof(Aluno)` ao calcular `Bfr` e deslocamentos em disco — nunca some manualmente o tamanho dos campos.

---

## 6. Resumo para Fixação

| Conceito | Ideia central | Impacto prático |
| :--- | :--- | :--- |
| **Gargalo de E/S** | Disco é ordens de grandeza mais lento que RAM | Minimizar leituras/escritas de blocos vale mais que economizar CPU |
| **Unidade física** | Disco transfere blocos/páginas inteiras ($4\text{ KB}$) | Ler $1\text{ byte}$ dispara a mesma E/S que ler o bloco todo |
| **Custo de acesso** | $T_{\text{seek}} + T_{\text{rotacional}} + T_{\text{transferência}}$ | Leituras sequenciais contíguas vencem acessos aleatórios espalhados |
| **Fator de Bloco ($\text{Bfr}$)** | $\lfloor B / R \rfloor$ registros por bloco | Registros menores cabem em maior número por bloco, reduzindo E/S |
| **Bufferização** | RAM agrupa leituras e escritas em blocos | Evita viagens repetidas ao disco; exige `fclose` para garantir persistência |

1. **Minimize acessos a blocos:** cada leitura ou gravação física em disco custa milhões de ciclos de CPU.
2. **Explore a localidade física:** percorrer blocos contíguos evita o custo dominante de *seek* e latência rotacional.
3. **Compacte registros e use buffers:** quanto maior o $\text{Bfr}$, mais registros vêm a cada bloco carregado na RAM.

---

## 7. Exercícios de Fixação

```quiz
{
  "question": "Por que um programa em memória secundária pode executar mais rápido mesmo fazendo mais instruções de CPU na RAM, desde que reduza o número de leituras de disco?",
  "options": [
    { "text": "Porque a CPU executa instruções apenas quando o disco está ocioso.", "correct": false },
    { "text": "Porque operações em memória RAM levam nanossegundos, enquanto acessos a blocos em disco levam micro ou milissegundos — ordens de grandeza mais lentos.", "correct": true },
    { "text": "Porque o disco rígido transfere 1 bit por vez para economizar energia.", "correct": false }
  ],
  "correctFeedback": "Correto! Como a latência do disco é ordens de grandeza maior que a da RAM, reduzir operações de E/S domina o desempenho total em AEDS 2.",
  "incorrectFeedback": "Compare a ordem de grandeza do tempo de acesso à memória RAM (nanossegundos) com a de um HDD ou SSD (milissegundos/microssegundos)."
}
```

```quiz
{
  "question": "Qual componente do tempo de acesso a um HDD costuma dominar quando lemos blocos espalhados em posições aleatórias do disco?",
  "options": [
    { "text": "O tempo de busca (seek) do braço atuador e a latência rotacional até alinhar trilha e setor.", "correct": true },
    { "text": "O tempo de alocação de variáveis locais na pilha da função main.", "correct": false },
    { "text": "Apenas o tempo de transferência elétrica dos bytes após o setor já estar sob a cabeça.", "correct": false }
  ],
  "correctFeedback": "Exato! Em leituras aleatórias de blocos de 4 KB, o posicionamento mecânico (seek + meia rotação) representa quase todo o tempo da operação.",
  "incorrectFeedback": "Revise o exemplo numérico da Seção 3: compare os ~10,17 ms de posicionamento com os ~0,03 ms da transferência de 4 KB."
}
```

```quiz
{
  "question": "Um arquivo usa blocos de 4.096 bytes e registros fixos de 250 bytes em organização não espalhada (unspanned). Qual é o Fator de Bloco (Bfr) e quantos blocos são necessários para 500 registros?",
  "options": [
    { "text": "Bfr = 17 registros/bloco e 30 blocos.", "correct": false },
    { "text": "Bfr = 16 registros/bloco e 32 blocos.", "correct": true },
    { "text": "Bfr = 16 registros/bloco e 31 blocos.", "correct": false }
  ],
  "correctFeedback": "Correto! Bfr = floor(4096 / 250) = 16 registros por bloco (sobrando 96 bytes). Para 500 registros, ceil(500 / 16) = 32 blocos (31 blocos cheios = 496 registros + 1 bloco com 4 registros).",
  "incorrectFeedback": "Lembre-se de usar floor(4096 / 250) para o Fator de Bloco e ceil(500 / Bfr) para o total de blocos."
}
```

```quiz
{
  "question": "Em um programa C que lê sequencialmente um arquivo de registros com Bfr = 64, o que acontece após o sistema operacional carregar o primeiro bloco para o buffer na RAM?",
  "options": [
    { "text": "O programa ainda precisa ir ao disco 63 vezes para ler cada um dos outros registros do mesmo bloco.", "correct": false },
    { "text": "Os próximos 63 registros já estão no buffer em RAM e são lidos sem novos acessos físicos ao disco.", "correct": true },
    { "text": "O buffer descarta os 63 registros seguintes para economizar memória RAM.", "correct": false }
  ],
  "correctFeedback": "Correto! Como a unidade de transferência é o bloco, todos os Bfr registros daquele bloco ficam disponíveis no buffer em RAM.",
  "incorrectFeedback": "Pense no motivo de o hardware transferir blocos inteiros de 4 KB em vez de registros isolados."
}
```

---

## 8. Ponte para o Próximo Módulo da Trilha

Agora você já conhece o comportamento físico da memória secundária, o custo das operações de E/S e como os registros são empacotados em blocos através do **Fator de Bloco** e dos **buffers** em RAM.

A partir daqui, surge o próximo passo natural: **como o Sistema Operacional transforma um conjunto de blocos espalhados pelo disco em uma abstração contínua chamada Arquivo?**

É exatamente isso que vamos abrir no próximo módulo:
> **Próximo Módulo:** **Arquivos** (`topico2_arquivos.md`) — visão lógica vs. visão física, arquivos de texto vs. binários, estratégias de alocação de blocos, cabeçalhos (*File Headers*) e operações em disco.
