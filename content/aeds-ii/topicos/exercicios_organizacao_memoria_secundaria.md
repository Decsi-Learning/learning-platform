## Lista de Exercícios — Organização em Memória Secundária

Resolva as **10 questões** abaixo com base no material teórico de **Organização dos Dados em Memória Secundária** (**AEDS 2**). O avanço para a próxima etapa é liberado somente após selecionar uma resposta em todas as questões.

### Questão 1 — Hierarquia de memória e métrica de E/S

```quiz
{
  "question": "Por que, ao projetar algoritmos para memória secundária em AEDS 2, contamos principalmente o número de acessos a blocos de disco (E/S) em vez de contar apenas instruções na CPU?",
  "options": [
    { "text": "Porque a CPU não consegue executar operações aritméticas quando há arquivos abertos no programa.", "correct": false },
    { "text": "Porque um acesso à memória secundária é ordens de grandeza mais lento que acessar a memória RAM, fazendo a E/S dominar o tempo total.", "correct": true },
    { "text": "Porque a memória RAM é não volátil e armazena todos os blocos de disco permanentemente.", "correct": false }
  ],
  "correctFeedback": "Correto! A RAM opera em dezenas de nanossegundos, enquanto SSDs levam microssegundos e HDDs levam milissegundos — por isso reduzir operações de E/S é a prioridade.",
  "incorrectFeedback": "Compare os tempos da tabela de hierarquia de memória na Seção 1 entre RAM, SSD e HDD."
}
```

### Questão 2 — Estrutura física de um HDD

```quiz
{
  "question": "Em um disco rígido magnético (HDD), qual é a vantagem de agrupar dados relacionados dentro de um mesmo cilindro?",
  "options": [
    { "text": "Elimina completamente a necessidade de girar os pratos magnéticos durante a leitura.", "correct": false },
    { "text": "Transforma o disco magnético em memória Flash NAND sem partes móveis.", "correct": false },
    { "text": "Permite alternar entre superfícies diferentes sem precisar mover mecanicamente o braço atuador (evitando novo seek).", "correct": true }
  ],
  "correctFeedback": "Correto! Como o cilindro reúne trilhas no mesmo raio em todas as superfícies, todas as cabeças já ficam posicionadas sobre ele sem novo movimento do braço.",
  "incorrectFeedback": "Revise a definição de trilhas, cabeças e cilindros na Seção 2.1."
}
```

### Questão 3 — Funcionamento interno de SSDs Flash NAND

```quiz
{
  "question": "Por que um SSD utiliza uma camada controladora chamada FTL (Flash Translation Layer) para gerenciar escritas em páginas Flash NAND?",
  "options": [
    { "text": "Porque a memória Flash exige apagar um bloco inteiro antes de reescrever uma página (erase-before-write), e a FTL remapeia novas escritas para páginas livres.", "correct": true },
    { "text": "Porque o SSD precisa esperar a rotação de pratos magnéticos atingir meia volta antes de gravar.", "correct": false },
    { "text": "Porque a Flash NAND grava exatamente 1 bit por acesso sem agrupar dados em páginas.", "correct": false }
  ],
  "correctFeedback": "Correto! Devido à restrição erase-before-write, a FTL direciona alterações para páginas livres e distribui o desgaste (wear leveling).",
  "incorrectFeedback": "Releia os conceitos de páginas, blocos de apagamento, erase-before-write e FTL na Seção 2.2."
}
```

### Questão 4 — Unidade mínima de transferência

```quiz
{
  "question": "Um programa em C solicita a leitura de apenas 1 único byte em um arquivo salvo em disco com blocos de 4 KB. O que o hardware e o sistema de arquivos transferem na prática?",
  "options": [
    { "text": "Exatamente 1 byte isolado, economizando 4.095 bytes no barramento.", "correct": false },
    { "text": "O bloco ou página inteira (por exemplo, 4.096 bytes) onde aquele byte está contido.", "correct": true },
    { "text": "Todos os arquivos do diretório atual para dentro dos registradores da CPU.", "correct": false }
  ],
  "correctFeedback": "Correto! Como a menor unidade de E/S é o bloco (ou página), ler 1 byte dispara a transferência de um bloco inteiro para a RAM.",
  "incorrectFeedback": "Veja a Seção 2.3 ('Comparativo Técnico: HDD vs. SSD') sobre a unidade mínima de E/S."
}
```

### Questão 5 — Latência rotacional média no HDD

```quiz
{
  "question": "Um HDD gira a 7.200 RPM, completando uma rotação inteira em 8,33 ms. Qual é a latência rotacional média considerada no modelo de custo de acesso a disco?",
  "options": [
    { "text": "8,33 ms, equivalente a uma volta completa do prato.", "correct": false },
    { "text": "0,03 ms, equivalente apenas à passagem de 4 KB sob a cabeça.", "correct": false },
    { "text": "Aproximadamente 4,17 ms, correspondente em média a meia volta do prato.", "correct": true }
  ],
  "correctFeedback": "Correto! Em média, o setor desejado está a meia rotação de distância da cabeça de leitura/escrita: (1/2) * 8,33 ms ≈ 4,17 ms.",
  "incorrectFeedback": "Revise a fórmula da latência rotacional média na Seção 3 ('Modelo de Custo de Acesso a Disco')."
}
```

### Questão 6 — Localidade física e acesso sequencial vs. aleatório

```quiz
{
  "question": "Por que ler 1.000 blocos gravados em sequência contígua no HDD é centenas de vezes mais rápido do que ler 1.000 blocos em posições aleatórias?",
  "options": [
    { "text": "Porque a leitura contígua paga o posicionamento mecânico inicial e transfere os blocos seguintes continuamente, evitando 999 novos seeks e latências rotacionais.", "correct": true },
    { "text": "Porque na leitura contígua os blocos têm tamanho de 1 byte cada, reduzindo o volume total de dados.", "correct": false },
    { "text": "Porque acessos aleatórios não utilizam tempo de transferência nem passam pelo controlador do disco.", "correct": false }
  ],
  "correctFeedback": "Correto! A localidade física evita pagar tempo de seek e latência rotacional (~10 ms) separadamente para cada um dos 1.000 blocos.",
  "incorrectFeedback": "Consulte o exemplo numérico comparativo na Seção 3."
}
```

### Questão 7 — Hierarquia lógica e física dos dados

```quiz
{
  "question": "Qual sequência apresenta corretamente os níveis de organização dos dados do menor (mais elementar) para o maior (mais abrangente)?",
  "options": [
    { "text": "Campo → Byte → Bloco → Registro → Arquivo", "correct": false },
    { "text": "Byte → Campo → Registro → Bloco → Arquivo", "correct": true },
    { "text": "Bloco → Registro → Campo → Byte → Arquivo", "correct": false }
  ],
  "correctFeedback": "Correto! Bytes formam campos, campos formam registros, registros são empacotados em blocos e os blocos compõem o arquivo.",
  "incorrectFeedback": "Confira o diagrama da Seção 4 ('Hierarquia Lógica e Física dos Dados')."
}
```

### Questão 8 — Organização espalhada (spanned) vs. não espalhada (unspanned)

```quiz
{
  "question": "Qual é a principal desvantagem da organização espalhada (spanned) em comparação com a organização não espalhada (unspanned)?",
  "options": [
    { "text": "Ela impede que qualquer registro tenha mais de 10 bytes.", "correct": false },
    { "text": "Ela aumenta o desperdício de espaço no final de cada bloco quando B não é múltiplo de R.", "correct": false },
    { "text": "Um registro dividido entre dois blocos consecutivos pode exigir duas leituras de bloco e controle extra para ser recuperado.", "correct": true }
  ],
  "correctFeedback": "Correto! Embora elimine a fragmentação interna entre blocos, dividir um registro na fronteira obriga a ler dois blocos físicos para montar um único registro.",
  "incorrectFeedback": "Releia o contraste entre organização não espalhada e espalhada na Seção 4.1."
}
```

### Questão 9 — Fator de Bloco, fragmentação interna e total de blocos

```quiz
{
  "question": "Um arquivo usa blocos de B = 4.096 bytes e registros fixos de R = 300 bytes em organização não espalhada. Qual é o Fator de Bloco (Bfr), a fragmentação interna por bloco cheio e o total de blocos para 1.000 registros?",
  "options": [
    { "text": "Bfr = 13 registros/bloco, fragmentação interna = 196 bytes e 77 blocos no total.", "correct": true },
    { "text": "Bfr = 14 registros/bloco, fragmentação interna = 104 bytes e 72 blocos no total.", "correct": false },
    { "text": "Bfr = 13 registros/bloco, fragmentação interna = 196 bytes e 76 blocos no total.", "correct": false }
  ],
  "correctFeedback": "Correto! Bfr = floor(4096 / 300) = 13 (13 * 300 = 3.900 bytes), sobrando 4096 - 3900 = 196 bytes. Para 1.000 registros, ceil(1000 / 13) = 77 blocos (76 cheios = 988 + 1 bloco com 12 registros).",
  "incorrectFeedback": "Lembre-se de usar floor(B / R) para Bfr, subtrair (Bfr * R) de B para a sobra e arredondar ceil(1000 / Bfr) para os blocos."
}
```

### Questão 10 — Bufferização, sizeof e fclose em C

```quiz
{
  "question": "Ao implementar persistência de uma struct em C com fwrite e bufferização em RAM, por que devemos usar sizeof(Aluno) nos cálculos e sempre chamar fclose(fp) ao terminar?",
  "options": [
    { "text": "Porque sizeof converte a struct em arquivo de texto CSV e fclose apaga os dados temporários do disco.", "correct": false },
    { "text": "Porque sizeof considera eventual alinhamento (padding) da struct e fclose força a descarga (flush) do buffer da RAM para o disco.", "correct": true },
    { "text": "Porque fwrite grava cada bit diretamente no prato magnético sem passar pela RAM.", "correct": false }
  ],
  "correctFeedback": "Correto! Somar os campos manualmente ignora bytes de padding inseridos pelo compilador, e sem fclose/fflush os dados ainda retidos no buffer em RAM podem se perder.",
  "incorrectFeedback": "Revise a Seção 5 ('Bufferização e Gerência de E/S na Prática (C)') e o comentário do código explicado."
}
```
