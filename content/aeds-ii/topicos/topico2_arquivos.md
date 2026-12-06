# Tópico 2: Arquivos

> **Material de Apoio — Algoritmos e Estruturas de Dados II (AEDS 2)**

No Tópico 1, entendemos por que precisamos da Memória Secundária e conhecemos a hierarquia básica dos dados (Campo, Registro e Bloco). Agora, vamos abrir a "caixa-preta" do **Arquivo** para entender como ele funciona por dentro, como o Sistema Operacional o gerencia e quais operações podemos realizar sobre ele.

---

## Objetivos de Aprendizagem

Ao concluir este módulo da trilha, você será capaz de:

1. Diferenciar a **visão lógica** (sequência de bytes) da **visão física** (blocos no disco) de um arquivo e explicar o papel do **Sistema de Arquivos** na tradução entre elas.
2. Comparar **arquivos de texto** e **arquivos binários**, justificando por que os binários são o padrão em AEDS 2.
3. Descrever as estratégias de **alocação de arquivos no disco** (contígua, encadeada e indexada), com suas vantagens e desvantagens.
4. Explicar a função do **cabeçalho (*file header*)** e dos metadados que ele armazena.
5. Reconhecer as **operações sobre arquivos** (controle, CRUD, navegação e manutenção) e entender por que o `close()`/`flush` e a compactação são essenciais.

---

## Conexão com a Trilha: Onde Estamos?

No módulo anterior desta trilha, **Organização em Memória Secundária**, vimos por que precisamos do disco, como ele é muito mais lento que a RAM e como os dados são transferidos em **blocos**, além da hierarquia básica **Campo → Registro → Bloco**.

Agora surge a pergunta central deste módulo:

> **O que é, de fato, um arquivo? Como o Sistema Operacional o gerencia por dentro e quais operações podemos realizar sobre ele?**

Este módulo é a **base conceitual** para o que vem a seguir: o vocabulário aqui (cursor, `seek`, cabeçalho, remoção lógica, compactação) será usado diretamente no próximo módulo, **Acesso Sequencial e Acesso Randômico**, em que veremos *como navegar* pelos registros de um arquivo com eficiência.

---

## 1. Conceituação: Visão Lógica vs. Visão Física

Quando você programa em C, Java ou Python e abre um arquivo, a forma como você interage com ele é bem diferente da forma como ele está realmente gravado lá dentro do HD ou SSD. Por isso, dividimos o conceito de arquivo em duas visões:

### 1.1. Visão Lógica (A visão do Programador)
Para o seu programa, um arquivo é uma **sequência contínua e linear de bytes** (ou uma coleção sequencial de registros), com um início bem definido (byte $0$) e um fim (*EOF — End of File*). Você não precisa saber em qual trilha ou setor magnético do disco o dado está; você apenas pede: *"leia os próximos $100\text{ bytes}$"*.

### 1.2. Visão Física (A visão do Hardware/Disco)
Fisicamente, o arquivo quase nunca é uma linha contínua. Ele é fatiado em **Blocos** (de $4\text{ KB}$, por exemplo) que podem estar espalhados por várias partes diferentes do disco rígido ou dos chips de memória flash do SSD.

### 1.3. O Papel do Sistema Operacional e do Sistema de Arquivos
Quem faz a "mágica" de traduzir a Visão Lógica para a Visão Física é o **Sistema Operacional (SO)**, através do **Sistema de Arquivos (*File System*)** — como NTFS, ext4, FAT32 ou APFS.

```
[ Seu Programa ] 
       │  "Quero ler o Registro #5 (bytes 500 a 599)" -> (Visão Lógica)
       ▼
[ Sistema de Arquivos (SO) ] 
       │  "Os bytes 500 a 599 estão no Bloco Físico #8421 do disco" -> (Tradução)
       ▼
[ Disco / SSD ] 
          Transfere o Bloco #8421 inteiro para a Memória RAM -> (Visão Física)
```

---

## 2. Arquivos de Texto vs. Arquivos Binários

Em um computador, absolutamente tudo é armazenado em binário ($0$s e $1$s). Porém, a **forma como interpretamos e codificamos** esses bits divide os arquivos em duas categorias principais:

### 2.1. Diferenças na Representação Interna
* **Arquivos de Texto (`.txt`, `.csv`, `.json`, `.c`):** Todos os dados são convertidos e salvos como códigos de caracteres legíveis por humanos (usando tabelas como ASCII ou UTF-8). 
* **Arquivos Binários (`.bin`, `.dat`, `.db`, `.jpg`):** Os dados seguem um formato binário, que pode incluir codificação, compressão ou serialização. Em C, `fwrite` permite gravar diretamente os bytes de uma variável, sem conversão para texto.

#### Exemplo Prático: Salvando o número inteiro `123456789`
Imagine uma variável `int x = 123456789;` na linguagem C (supondo que um `int` ocupe $4\text{ bytes}$ na RAM):

* **No Arquivo de Texto:** O número é transformado em uma sequência de $9$ caracteres (`'1'`, `'2'`, `'3'`, `'4'`, `'5'`, `'6'`, `'7'`, `'8'`, `'9'`). Como cada caractere ASCII ocupa $1\text{ byte}$, esse número gastará **$9\text{ bytes}$** no disco.
* **No Arquivo Binário:** O programa copia diretamente os bytes da variável `x` da RAM para o disco. Ele ocupará exatamente **$4\text{ bytes}$**, independentemente de o número ser `1` ou `123456789`.

| Característica | Arquivo de Texto | Arquivo Binário |
| :--- | :--- | :--- |
| **Leitura Humana** | Fácil (abre no Bloco de Notas) | Ilegível em editores comuns (aparecem símbolos estranhos) |
| **Espaço Ocupado** | Pode variar conforme o número de dígitos | Pode ser menor; depende do formato |
| **Velocidade (I/O)** | Pode exigir conversão texto $\leftrightarrow$ número) | Pode evitar conversão textual |
| **Acesso Direto** | Difícil (tamanhos irregulares) | Fácil quando os registros têm tamanho fixo |

> Essas vantagens dependem do formato. A gravação direta de estruturas em C pode incluir padding e não é necessariamente portátil entre arquiteturas.

### 2.2. Por que arquivos binários são o padrão em AEDS 2?
Em AEDS 2, buscamos máxima performance e controle sobre o disco. Usamos arquivos binários porque:
1. **Economia de Espaço:** Menos bytes por registro significa que **mais registros cabem em um único Bloco de disco** (maior Fator de Bloco).
2. **Sem Conversão Textual:** Funções de texto (como `fprintf` e `fscanf`) gastam tempo de CPU convertendo números em strings e vice-versa. Funções binárias (`fwrite` e `fread`) copiam blocos de memória diretamente.
3. **Tamanho Previsível:** Ao gravar diretamente uma `struct` de $64\text{ bytes}$ com `fwrite`, ela ocupará $64\text{ bytes}$ no arquivo, permitindo pular instantaneamente para qualquer registro.

---

## 3. Alocação de Arquivos no Disco (Visão Geral)

Quando um arquivo cresce e precisa de vários blocos no disco, como o Sistema de Arquivos organiza esses blocos? Existem três estratégias clássicas (que inclusive inspiram as estruturas que criamos em AEDS 2):

### 3.1. Alocação Contígua
Os blocos do arquivo são salvos um ao lado do outro, em sequência física no disco.
* **Vantagem:** Acesso extremamente rápido (tanto sequencial quanto direto), pois a cabeça de leitura do disco quase não precisa se mover (baixo tempo de *seek*).
* **Desvantagem:** Gera **Fragmentação Externa** (sobras de espaço espalhadas pelo disco que são pequenas demais para novos arquivos) e dificulta o crescimento do arquivo se houver outro arquivo logo à frente.

![Alocação Contígua](img-Top1-3/img_alocacaocontigua.png)

### 3.2. Alocação Encadeada
Funciona como uma **Lista Encadeada**: os blocos podem ficar espalhados em qualquer lugar do disco. O final de cada bloco guarda um "ponteiro" (endereço) para o próximo bloco do arquivo.
* **Vantagem:** Elimina a fragmentação externa e o arquivo pode crescer livremente.
* **Desvantagem:** **Péssimo para acesso direto!** Para chegar ao $50^\circ$ bloco, o disco precisa ler os $49$ blocos anteriores seguindo os ponteiros, gerando alto tempo de *seek*.

![Alocação Encadeada](img-Top1-3/alocacaoencadeada.png)

### 3.3. Alocação Indexada
Cria-se um **Bloco de Índice** especial que funciona como um sumário (um vetor de ponteiros), guardando os endereços de todos os blocos de dados daquele arquivo.
* **Vantagem:** Permite acesso direto rápido sem sofrer com fragmentação externa. Sistemas de arquivos podem usar estruturas de indexação mais complexas.
* **Desvantagem:** exige espaço adicional para os índices.

![Alocação Indexada](img-Top1-3/alocacaoindexada.png)
---

## 4. Cabeçalho de Arquivo (*File Header*)

Dependendo do formato, os primeiros bytes de um arquivo podem ser reservados para uma estrutura chamada **Cabeçalho (*File Header*)**. Nem todo arquivo possui cabeçalho.

O Cabeçalho guarda **metadados** (dados sobre os próprios dados) essenciais para gerenciar o arquivo sem precisar lê-lo inteiro:

```
+-----------------------------------------------------------------------+
| CABEÇALHO (Ex: primeiros 24 bytes)                                    |
| [Assinatura: "AEDS2"] [Versão: 1] [Total Registros: 500] [TopoLixo: -1] [Consistente: 1]|
+-----------------------------------------------------------------------+
| DADOS (Começam a partir do byte 24)                                   |
| [ Registro 0 ] [ Registro 1 ] [ Registro 2 ] ...                      |
+-----------------------------------------------------------------------+
```

**O que geralmente colocamos no Cabeçalho?**
* **Quantidade de registros ativos:** Para saber o tamanho lógico sem varrer o arquivo todo.
* **Ponteiro para registros removidos:** O endereço do primeiro espaço vazio disponível para reaproveitamento (veremos isso em detalhes nos próximos tópicos).
* **Assinatura (*Magic Number*) e Versão:** Bytes iniciais que identificam o formato do arquivo (é assim que o sistema sabe se um arquivo é realmente um `.pdf` ou `.png`, mesmo que alguém mude o nome dele).
* **Status de Consistência:** Uma *flag* que indica se o arquivo foi fechado corretamente na última vez ou se o programa travou no meio de uma escrita.

---

## 5. Operações Feitas em Arquivos

Para construir estruturas de dados em memória secundária, combinamos três famílias de operações sobre os arquivos:

### 5.1. Operações de Controle e Gerenciamento
Preparam a comunicação entre o seu programa (na RAM) e o Sistema Operacional (no Disco):
* **Criação (`create`):** Solicita ao SO um novo espaço no diretório e inicializa o arquivo (o programa deve gravar explicitamente o cabeçalho, se o formato exigir).
* **Abertura (`open`):** Abre um canal de comunicação (*stream*) com o arquivo e aloca um **Buffer** na memória RAM.
* **Fechamento (`close` / `flush`):** **Operação crítica!** Quando você escreve em um arquivo, os dados ficam temporariamente em um *buffer* na RAM para economizar viagens ao disco. Em C, `fclose` descarrega o buffer da biblioteca para o sistema operacional e fecha o fluxo; `fflush` descarrega o buffer sem fechar. Nenhum deles garante sozinho a persistência física: é necessário verificar erros e, quando exigido, usar mecanismos de sincronização do sistema operacional.
* **Exclusão (`delete` / `unlink`):** Remove a referência ao arquivo no sistema de arquivos, sem garantir apagamento físico imediato dos bytes.

### 5.2. Operações de Manipulação de Conteúdo (CRUD)
São as operações que lidam diretamente com os **Registros** dentro do arquivo:
* **Leitura (`read`):** Copia bytes do arquivo (disco) para variáveis ou `structs` na memória RAM.
* **Escrita / Inserção (`write` / `append`):** Grava um novo registro no arquivo (seja no final do arquivo ou reaproveitando o espaço de um registro antigo removido).
* **Atualização (`update`):** Modifica os campos de um registro já existente. Se o registro mantiver o mesmo tamanho em bytes, podemos sobrescrevê-lo no próprio lugar (*in-place*).
* **Remoção (`remove`):** Remove um registro específico do arquivo (geralmente feita de forma lógica, marcando o espaço como livre para evitar reescrever todo o arquivo).

### 5.3. Operações de Navegação e Manutenção
Garantem que o acesso aos dados continue rápido e organizado ao longo do tempo:
* **Posicionamento (`seek`):** Move o "cursor" de leitura/escrita diretamente para um byte específico do arquivo (a base do Acesso Randômico, tema do nosso **Tópico 3**!).
* **Reorganização / Compactação:** Como remoções e atualizações deixam "buracos" (fragmentação) no arquivo, de tempos em tempos é necessário criar uma cópia limpa do arquivo, contendo apenas os registros ativos.
* **Ordenação Externa (*Sort*):** Algoritmos especiais (como o *MergeSort Externo*) capazes de ordenar arquivos de $100\text{ GB}$ usando apenas poucos Megabytes de memória RAM.

---

Exercícios de Fixação - Arquivos

Chegou a hora de testar seus conhecimentos sobre Arquivos! Responda às questões abaixo para avaliar o seu entendimento.


Questão 1: Operações de Manutenção em Arquivos
```quiz
{
  "question": "Após muitas remoções lógicas de registros, um arquivo binário passa a acumular vários espaços vazios inutilizados. Qual operação de manutenção resolve esse problema?",
  "options": [
    {
      "text": "Reordenar os registros ativos sem eliminar os espaços marcados como livres.",
      "correct": false
    },
    {
      "text": "Reorganização ou Compactação (recriando o arquivo copiando apenas os registros ativos e eliminando os espaços vazios).",
      "correct": true
    },
    {
      "text": "Conversão automática do arquivo binário para arquivo de texto (.txt).",
      "correct": false
    }
  ],
  "correctFeedback": "✅ Correto! A reorganização/compactação limpa os 'buracos' deixados pelas remoções lógicas, reduzindo o tamanho do arquivo em disco e melhorando o desempenho das leituras.",
  "incorrectFeedback": "❌ Lembre-se das operações de manutenção vistas no tópico: apenas abrir e fechar não altera a estrutura interna. Como eliminamos os espaços vazios acumulados no arquivo?"
}
```

Questão 2: Alocação de Arquivos no Disco
```quiz
{
  "question": "Qual método de alocação de blocos no disco elimina a fragmentação externa e permite acesso direto rápido usando um bloco especial que reúne os ponteiros do arquivo?",
  "options": [
    {
      "text": "Alocação Contígua.",
      "correct": false
    },
    {
      "text": "Alocação Encadeada.",
      "correct": false
    },
    {
      "text": "Alocação Indexada.",
      "correct": true
    }
  ],
  "correctFeedback": "✅ Correto! A Alocação Indexada permite que os blocos fiquem espalhados pelo disco (sem fragmentação externa), mas mantém um bloco de índice que funciona como um sumário para acesso direto rápido.",
  "incorrectFeedback": "❌ Cuidado! A Alocação Contígua sofre com fragmentação externa ao crescer, e a Encadeada exige percorrer bloco por bloco sequencialmente. Qual delas usa uma tabela de ponteiros?"
}
```

Questão 3: Cabeçalho e Fechamento de Arquivo
```quiz
{
  "question": "O que acontece se um programa escrever novos registros em um arquivo e travar antes de executar a operação 'close()' (fechamento)?",
  "options": [
    {
      "text": "Os dados recentes que ainda estavam retidos no buffer da memória RAM podem ser perdidos e não chegar ao disco.",
      "correct": true
    },
    {
      "text": "Somente os registros antigos podem ser perdidos; os recentes sempre ficam persistidos.",
      "correct": false
    },
    {
      "text": "Nada se perde, pois toda operação de escrita ('write') grava cada byte instantaneamente no disco sem passar pela RAM.",
      "correct": false
    }
  ],
  "correctFeedback": "✅ Correto! Para economizar operações lentas de I/O, o sistema acumula escritas em um buffer na RAM. O fechamento descarrega o buffer da biblioteca, mas não garante sozinho a persistência física.",
  "incorrectFeedback": "❌ Atenção ao funcionamento do buffer! Gravar byte por byte direto no disco seria muito lento. Onde os dados ficam esperando antes de o arquivo ser fechado?"
}
```


## 💡 Resumo para Fixação

1. **Visão Lógica $\neq$ Visão Física:** Você programa pensando em uma fita contínua de bytes, mas o Sistema Operacional guarda tudo em blocos espalhados pelo disco.
2. **Arquivos Binários são o padrão em AEDS 2:** A gravação binária direta evita conversão textual e pode economizar espaço. Registros de tamanho fixo facilitam o acesso direto.
3. **Nunca esqueça o Cabeçalho e o `close()`:** O cabeçalho organiza a inteligência do seu arquivo, e o fechamento descarrega o buffer da biblioteca, mas a persistência física depende também do sistema operacional.



---

## Ponte para o Próximo Módulo da Trilha

Neste módulo, entendemos **o que é um arquivo**, como ele é visto pelo programa e pelo disco, como é alocado, o que o cabeçalho guarda e quais operações podemos executar. Mas ficou uma pergunta em aberto:

**Uma vez que os registros estão gravados, como o programa navega até o registro desejado para ler, buscar, alterar ou remover dados com eficiência?**

Foi apresentada a operação de **posicionamento (`seek`)**, que move o cursor para qualquer byte do arquivo, e ela é a chave para a resposta.

> **Próximo Módulo 🔜:** **Acesso Sequencial e Acesso Randômico** — como o ponteiro de arquivo percorre os dados, o cálculo de *offset* por RRN, a pesquisa binária em arquivo e quando escolher cada modelo de acesso!
