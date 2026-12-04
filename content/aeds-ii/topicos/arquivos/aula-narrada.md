```aula-narrada
{
  "tema": "Arquivos: Organização, Representação e Operações",
  "objetivos": {
    "O1": "Distinguir visão lógica e visão física mediadas pelo Sistema de Arquivos",
    "O2": "Analisar arquivos de texto vs. binários em espaço, CPU e acesso direto",
    "O3": "Comparar alocação contígua, encadeada e indexada e seus custos",
    "O4": "Projetar cabeçalhos (File Headers) e metadados em O(1)",
    "O5": "Classificar e aplicar operações de controle, CRUD, buffer e manutenção"
  },
  "slides": [
    {
      "id": "s01",
      "fase": "gancho",
      "objetivo": "O1",
      "title": "Do programa em execução ao armazenamento em disco",
      "layout": "gancho",
      "body": "Em AEDS I, as estruturas residem integralmente na memória principal (RAM). Ao persistir dados em memória secundária, surge uma camada intermediária entre o seu código e o hardware.",
      "visual": {
        "cenario": "Seu programa em C solicita ao sistema operacional a leitura dos próximos 100 bytes de um arquivo de alunos. Na sua lógica, o arquivo parece uma fita contínua.",
        "palpite": {
          "pergunta": "No disco rígido (HDD) ou SSD, esses 100 bytes estão necessariamente gravados em sequência física contínua?",
          "opcoes": [
            {
              "texto": "Sim, o arquivo é sempre gravado em uma única faixa contínua",
              "feedback": "Essa continuidade existe apenas na abstração lógica oferecida ao programador. Fisicamente, o espaço livre do disco costuma estar fragmentado."
            },
            {
              "texto": "Não, o arquivo é fatiado em blocos que podem estar espalhados",
              "correta": true,
              "feedback": "Correto. O sistema operacional divide o arquivo em blocos físicos de tamanho fixo (como 4 KB) e mantém o mapeamento entre a ordem lógica e os blocos reais."
            }
          ],
          "dica": "Diferencie a abstração que a linguagem de programação oferece da organização física do dispositivo."
        },
        "objetivos": [
          "Distinguir visão lógica e visão física mediadas pelo Sistema de Arquivos",
          "Analisar arquivos de texto vs. binários em espaço, CPU e acesso direto",
          "Comparar alocação contígua, encadeada e indexada e seus custos assintóticos",
          "Projetar cabeçalhos (File Headers) e operações de controle, CRUD e manutenção"
        ]
      },
      "speech": "Contextualização do problema: o código enxerga uma sequência contínua de bytes, mas o hardware organiza os dados em blocos físicos."
    },
    {
      "id": "s02",
      "fase": "conceito",
      "objetivo": "O1",
      "title": "Conceituação: Visão Lógica versus Visão Física",
      "layout": "definicao",
      "body": "A separação entre visão lógica e física é o princípio fundamental que desacopla algoritmos de persistência das particularidades eletromecânicas ou eletrônicas do hardware.",
      "visual": {
        "termo": "Visão Lógica vs. Visão Física",
        "definicao": "Na Visão Lógica (programador), o arquivo é uma sequência linear e contínua de bytes indexados de 0 até EOF (End of File). Na Visão Física (hardware), o arquivo é particionado em blocos de tamanho fixo (ex.: 4 KB), frequentemente não contíguos no disco ou SSD.",
        "exemplo": "O programa pede os bytes 500 a 599; o sistema traduz esse intervalo para o Bloco Físico #8421 e transfere o bloco inteiro para a RAM.",
        "contraexemplo": "Supor que o código em C endereça diretamente cilindros, trilhas, setores magnéticos ou páginas NAND flash."
      },
      "speech": "Definição formal de Visão Lógica e Visão Física.",
      "glossario": {
        "EOF (End of File)": "Condição/marcador lógico que sinaliza o término do fluxo de bytes do arquivo.",
        "Bloco (ou Página)": "Menor unidade física de transferência entre a memória secundária e a memória principal (comumente 4096 bytes)."
      },
      "erroComum": "Assumir que bytes logicamente adjacentes ocupam endereços físicos contíguos no dispositivo."
    },
    {
      "id": "s03",
      "fase": "conceito",
      "objetivo": "O1",
      "title": "O papel tradutor do Sistema de Arquivos",
      "layout": "processo",
      "body": "Quem converte endereços lógicos em endereços físicos é o Sistema Operacional, por meio do Sistema de Arquivos (como NTFS, ext4, FAT32 ou APFS). Toda operação de leitura passa por quatro etapas.",
      "visual": {
        "etapas": [
          {
            "titulo": "1. Requisição lógica",
            "detalhe": "O programa solicita o Registro #5 (bytes 500 a 599) via chamada de biblioteca."
          },
          {
            "titulo": "2. Tradução de endereço",
            "detalhe": "O Sistema de Arquivos consulta suas tabelas e mapeia o intervalo lógico para o Bloco Físico #8421."
          },
          {
            "titulo": "3. Transferência física (E/S)",
            "detalhe": "O controlador do disco/SSD lê o Bloco #8421 inteiro (ex.: 4 KB) e o copia para um buffer na RAM."
          },
          {
            "titulo": "4. Entrega ao processo",
            "detalhe": "A biblioteca extrai apenas os 100 bytes solicitados do buffer e os copia para a variável do programa."
          }
        ]
      },
      "speech": "Fluxo completo de tradução lógica para física entre programa, sistema operacional e hardware.",
      "aprofundamento": "Como a unidade mínima de E/S é o bloco, ler 1 byte ou 100 bytes dentro do mesmo bloco tem o mesmo custo de acesso ao disco."
    },
    {
      "id": "s04",
      "fase": "conceito",
      "objetivo": "O2",
      "title": "Codificação interna: Arquivos de Texto vs. Binários",
      "layout": "definicao",
      "body": "Fisicamente, todo arquivo armazena sequências de bits. A distinção entre arquivo de texto e arquivo binário reside exclusivamente na convenção de codificação adotada na camada de software.",
      "visual": {
        "termo": "Texto (.txt, .csv, .json) vs. Binário (.bin, .dat, .db)",
        "definicao": "Arquivos de texto codificam todos os dados como sequências de caracteres legíveis (ASCII ou UTF-8). Arquivos binários gravam a representação exata dos bytes da memória RAM, sem conversão textual.",
        "exemplo": "Uma struct Aluno de 64 bytes gravada via fwrite ocupa exatamente 64 bytes no arquivo binário.",
        "contraexemplo": "Achar que arquivos binários são 'comprimidos' por padrão; na verdade, apenas preservam a representação nativa dos tipos."
      },
      "speech": "Diferença estrutural entre codificação textual e representação binária direta."
    },
    {
      "id": "s05",
      "fase": "exemplo",
      "objetivo": "O2",
      "title": "Exemplo introdutório: armazenando o inteiro 123456789",
      "layout": "exemplo-resolvido",
      "body": "Considere uma variável int x = 123456789; em C (arquitetura padrão com int de 4 bytes em complemento de dois). Analise o consumo de espaço ao gravar x em disco.",
      "visual": {
        "problema": "Comparar o espaço ocupado por x = 123456789 em arquivo de texto (ASCII) e em arquivo binário.",
        "passos": [
          {
            "titulo": "No arquivo de texto",
            "detalhe": "O valor numérico é convertido em 9 caracteres ('1' a '9'). Cada caractere ASCII ocupa 1 byte.",
            "resultado": "9 bytes (e varia conforme a quantidade de dígitos; ex.: 1 ocupa 1 byte)."
          },
          {
            "titulo": "No arquivo binário",
            "detalhe": "Os 4 bytes da variável x na RAM (0x075BCD15) são copiados diretamente para o arquivo, sem conversão.",
            "resultado": "4 bytes fixos, quer o valor seja 1 ou 123456789."
          },
          {
            "titulo": "Escala para 1.000.000 de inteiros",
            "detalhe": "Multiplicando o custo unitário por 10^6 registros de 9 dígitos.",
            "resultado": "9.000.000 bytes (~8,58 MB) em texto contra 4.000.000 bytes (~3,81 MB) em binário."
          }
        ],
        "resultado": "Economia de 55,6% em espaço neste caso, além de tamanho constante por registro, viabilizando cálculo direto de posição."
      },
      "speech": "Exemplo numérico comparando o custo espacial de um inteiro de 4 bytes em formato texto e binário."
    },
    {
      "id": "s06",
      "fase": "conceito",
      "objetivo": "O2",
      "title": "Por que arquivos binários são o padrão em AEDS II?",
      "layout": "comparativo",
      "body": "Em estruturas de dados em memória secundária, a previsibilidade de tamanho e a eliminação de conversões de CPU são determinantes para o desempenho.",
      "visual": {
        "colunas": [
          "Critério Técnico",
          "Arquivo de Texto",
          "Arquivo Binário"
        ],
        "linhas": [
          [
            "Leitura humana",
            "Direta em editores comuns",
            "Ilegível (requer parser do formato)"
          ],
          [
            "Espaço e Fator de Bloco",
            "Maior e irregular; menos registros/bloco",
            "Menor e uniforme; maior fator de bloco"
          ],
          [
            "Custo de CPU (conversão)",
            "Alto: fprintf/fscanf convertem string <-> int",
            "Zero conversão: cópia direta RAM <-> disco"
          ],
          [
            "Acesso direto (offset)",
            "Difícil: exige varredura O(N) por delimitadores",
            "Direto em O(1): offset = indice * sizeof(T)"
          ]
        ]
      },
      "speech": "Comparativo técnico entre arquivos de texto e binários.",
      "erroComum": "Ignorar a portabilidade de endianness (little-endian vs. big-endian) e padding de structs ao trocar arquivos binários entre arquiteturas distintas."
    },
    {
      "id": "s07",
      "fase": "exemplo",
      "objetivo": "O2",
      "title": "Simulador: impacto no volume de dados e blocos",
      "layout": "simulador",
      "body": "Ajuste a quantidade de registros inteiros (de 9 dígitos) e observe a diferença no total de bytes e na quantidade de blocos de 4 KB (4096 bytes) necessários para armazená-los.",
      "visual": {
        "parametros": [
          {
            "id": "n",
            "rotulo": "Registros inteiros (n)",
            "min": 500,
            "max": 100000,
            "passo": 500,
            "valor": 10000,
            "escala": "log"
          }
        ],
        "saidas": [
          {
            "rotulo": "Tamanho em texto (9 bytes/reg)",
            "formula": "n * 9",
            "unidade": "bytes"
          },
          {
            "rotulo": "Tamanho em binário (4 bytes/reg)",
            "formula": "n * 4",
            "unidade": "bytes"
          },
          {
            "rotulo": "Blocos de 4 KB (texto)",
            "formula": "ceil((n * 9) / 4096)",
            "unidade": "blocos"
          },
          {
            "rotulo": "Blocos de 4 KB (binário)",
            "formula": "ceil((n * 4) / 4096)",
            "unidade": "blocos"
          }
        ],
        "pergunta": "Por que reduzir o número de blocos ocupados melhora diretamente o tempo de busca sequencial?"
      },
      "speech": "Simulação do consumo de bytes e blocos de 4 KB em arquivos texto e binário.",
      "aprofundamento": "Cada bloco economizado representa uma operação física de leitura (E/S) a menos em varreduras completas."
    },
    {
      "id": "s08",
      "fase": "exemplo",
      "objetivo": "O2",
      "title": "Desenvolvimento técnico: escrita e leitura binária em C",
      "layout": "codigo",
      "body": "Na biblioteca padrão stdio.h, abrimos arquivos binários com os modos \"wb\" ou \"rb\" e transferimos blocos de memória diretamente usando fwrite e fread.",
      "visual": {
        "linguagem": "c",
        "origem": "Desenvolvimento técnico — Tópico 2",
        "trecho": "typedef struct {\n    int matricula;\n    char nome[56];\n    float cr;\n} Aluno; /* 64 bytes */\n\nFILE *fp = fopen(\"alunos.bin\", \"wb\");\nif (!fp) return 1;\nAluno a = { 202601, \"Ana Silva\", 8.75f };\nsize_t gravados = fwrite(&a, sizeof(Aluno), 1, fp);\nfclose(fp);",
        "explicacao": "A struct Aluno totaliza 64 bytes (4 + 56 + 4). fwrite(&a, sizeof(Aluno), 1, fp) copia esses 64 bytes contíguos da RAM para o buffer do fluxo fp sem conversão textual. O retorno gravados indica quantos elementos completos (1, se bem-sucedido) foram aceitos pelo stream. fclose(fp) garante o descarregamento (flush) do buffer para o disco."
      },
      "speech": "Implementação em C de gravação binária de uma struct de 64 bytes com fwrite e fclose.",
      "glossario": {
        "sizeof(Aluno)": "Operador em tempo de compilação que retorna o tamanho exato da struct em bytes (incluindo eventual padding).",
        "Stream (FILE *)": "Estrutura de controle em RAM mantida pela stdio.h com descritor do SO, cursor e buffer."
      }
    },
    {
      "id": "s09",
      "fase": "conceito",
      "objetivo": "O3",
      "title": "Alocação Contígua de blocos no disco",
      "layout": "diagrama",
      "body": "Quando um arquivo cresce além de um bloco, o Sistema de Arquivos precisa decidir como distribuir seus blocos no espaço livre do dispositivo. A primeira estratégia é a Alocação Contígua.",
      "visual": {
        "figura": "../img-Top1-3/img_alocacaocontigua.png",
        "legenda": "Alocação Contígua: todos os blocos do arquivo ocupam posições físicas adjacentes no disco."
      },
      "speech": "Alocação Contígua: blocos adjacentes minimizam seek e permitem acesso direto em O(1), mas sofrem com fragmentação externa.",
      "aprofundamento": "Desempenho: para ler o k-ésimo bloco, calcula-se (bloco_inicial + k) em O(1), com mínimo movimento da cabeça de leitura (baixo seek). Limitação: gera fragmentação externa (lacunas livres pequenas demais para novos arquivos) e dificulta a expansão caso o bloco seguinte já esteja ocupado."
    },
    {
      "id": "s10",
      "fase": "conceito",
      "objetivo": "O3",
      "title": "Alocação Encadeada de blocos no disco",
      "layout": "diagrama",
      "body": "Para superar a fragmentação externa e permitir crescimento dinâmico sem realocações, a Alocação Encadeada organiza os blocos do arquivo como uma lista simplesmente encadeada.",
      "visual": {
        "figura": "../img-Top1-3/alocacaoencadeada.png",
        "legenda": "Alocação Encadeada: cada bloco armazena no final um ponteiro para o endereço físico do próximo bloco."
      },
      "speech": "Alocação Encadeada: elimina a fragmentação externa, mas torna o acesso direto linear no número de blocos.",
      "aprofundamento": "Desempenho: o acesso sequencial é natural, porém o acesso direto ao k-ésimo bloco exige ler os k-1 blocos anteriores para seguir os ponteiros — complexidade O(k) leituras de disco, com alto tempo de seek entre blocos dispersos."
    },
    {
      "id": "s11",
      "fase": "conceito",
      "objetivo": "O3",
      "title": "Alocação Indexada de blocos no disco",
      "layout": "diagrama",
      "body": "A Alocação Indexada combina a flexibilidade espacial da encadeada com o acesso direto rápido, reunindo todos os endereços de blocos em um Bloco de Índice dedicado.",
      "visual": {
        "figura": "../img-Top1-3/alocacaoindexada.png",
        "legenda": "Alocação Indexada: um bloco de índice atua como vetor de ponteiros para os blocos de dados espalhados."
      },
      "speech": "Alocação Indexada: elimina fragmentação externa e viabiliza acesso direto em O(1) via bloco de índice.",
      "aprofundamento": "Desempenho: para arquivos cujo índice cabe em 1 bloco, o acesso ao k-ésimo bloco exige no máximo 2 leituras de disco — O(1) — sem fragmentação externa. Para arquivos muito grandes, usam-se índices multiníveis (como em inodes do Unix e Árvores B)."
    },
    {
      "id": "s12",
      "fase": "pratica",
      "objetivo": "O3",
      "title": "Análise comparativa das estratégias de alocação",
      "layout": "associar",
      "body": "Relacione cada estratégia de alocação de blocos à sua propriedade determinante de desempenho e espaço.",
      "visual": {
        "pergunta": "Ligue cada estratégia de alocação ao seu comportamento técnico:",
        "pares": [
          [
            "Alocação Contígua",
            "Acesso direto O(1) e baixo seek, mas sofre fragmentação externa",
            "Na contígua, os blocos ficam lado a lado no disco, o que acelera o acesso direto mas deixa buracos entre arquivos."
          ],
          [
            "Alocação Encadeada",
            "Cresce livremente sem fragmentação externa, mas acesso ao bloco k é O(k)",
            "Na encadeada, cada bloco aponta para o próximo: não há fragmentação externa, mas chegar ao bloco k exige percorrer os anteriores."
          ],
          [
            "Alocação Indexada",
            "Sem fragmentação externa; acesso direto O(1) via vetor de ponteiros",
            "Na indexada, um bloco de índice guarda todos os endereços dos blocos de dados, permitindo salto direto sem contiguidade."
          ]
        ]
      },
      "speech": "Exercício de associação comparando as três estratégias de alocação de blocos."
    },
    {
      "id": "s13",
      "fase": "conceito",
      "objetivo": "O4",
      "title": "Cabeçalho de Arquivo (File Header)",
      "layout": "definicao",
      "body": "Um arquivo de dados bem projetado não inicia a gravação de registros no byte 0. Os primeiros bytes são reservados para o Cabeçalho (File Header), que armazena metadados estruturais.",
      "visual": {
        "termo": "Cabeçalho de Arquivo (File Header)",
        "definicao": "Bloco inicial de tamanho fixo (ex.: 16 bytes) contendo metadados que descrevem o formato, a quantidade de registros ativos, o topo da lista de espaços removidos e o estado de consistência do arquivo.",
        "exemplo": "[Assinatura: \"AEDS2\" (5B)] [Versão: 1 (4B)] [TotalRegistros: 500 (4B)] [TopoLixo: -1 (4B)]",
        "contraexemplo": "Gravar o Registro 0 no byte 0 e contar registros varrendo o arquivo inteiro em O(N) a cada abertura."
      },
      "speech": "Definição e campos essenciais do Cabeçalho de Arquivo.",
      "glossario": {
        "Magic Number": "Sequência fixa de bytes iniciais que identifica o formato real do arquivo (ex.: %PDF, PNG), independente da extensão.",
        "Status de Consistência": "Flag atualizada na abertura (sujo) e no fechamento (limpo) para detectar quedas durante escritas."
      }
    },
    {
      "id": "s14",
      "fase": "exemplo",
      "objetivo": "O4",
      "title": "Desenvolvimento técnico: manipulando o cabeçalho em C",
      "layout": "codigo",
      "body": "Definimos uma struct para o cabeçalho e a mantemos sincronizada no início do arquivo (byte 0). Os registros de dados começam imediatamente após sizeof(Cabecalho).",
      "visual": {
        "linguagem": "c",
        "origem": "Desenvolvimento técnico — Cabeçalho",
        "trecho": "typedef struct {\n    char assinatura[6]; /* \"AEDS2\" */\n    int versao;\n    int totalRegistros;\n    long topoLixo;      /* -1 se vazio */\n} Cabecalho;\n\nCabecalho cab = { \"AEDS2\", 1, 0, -1 };\nfseek(fp, 0, SEEK_SET);\nfwrite(&cab, sizeof(Cabecalho), 1, fp);",
        "explicacao": "fseek(fp, 0, SEEK_SET) posiciona o cursor no byte 0 do arquivo. Em seguida, fwrite grava a struct Cabecalho. Ao abrir o arquivo novamente no futuro, basta 1 leitura de sizeof(Cabecalho) bytes no byte 0 — custo O(1) — para validar a assinatura e conhecer totalRegistros sem percorrer os dados."
      },
      "speech": "Implementação em C de uma struct de cabeçalho e sua gravação no byte 0."
    },
    {
      "id": "s15",
      "fase": "conceito",
      "objetivo": "O5",
      "title": "Taxonomia das operações sobre arquivos",
      "layout": "aplicacao",
      "body": "Para construir estruturas de dados em disco, combinamos três famílias complementares de operações, atuando do nível do sistema operacional até a manutenção de longo prazo.",
      "visual": {
        "itens": [
          {
            "nome": "Controle e Gerenciamento",
            "detalhe": "create (inicializa cabeçalho), open (abre stream e aloca buffer), close/flush (descarrega buffer) e delete/unlink."
          },
          {
            "nome": "Manipulação de Conteúdo (CRUD)",
            "detalhe": "read (disco -> RAM), write/append (fim ou espaço livre), update (in-place se tamanho fixo) e remove (marcação lógica)."
          },
          {
            "nome": "Navegação e Manutenção",
            "detalhe": "seek (posiciona cursor para acesso randômico), reorganização/compactação (elimina buracos) e ordenação externa (MergeSort Externo)."
          }
        ]
      },
      "speech": "Classificação das operações em arquivos: controle, CRUD e navegação/manutenção."
    },
    {
      "id": "s16",
      "fase": "conceito",
      "objetivo": "O5",
      "title": "Funcionamento interno: Buffer na RAM e o papel do close()",
      "layout": "mito-realidade",
      "body": "Como acessos físicos ao disco são ordens de grandeza mais lentos que operações na RAM, o sistema operacional e a biblioteca C utilizam bufferização intermediária.",
      "visual": {
        "afirmacao": "Toda chamada a fwrite() grava os bytes imediatamente no disco físico, tornando o close() apenas uma formalidade opcional.",
        "mito": true,
        "explicacao": "Mito. As escritas são acumuladas em um buffer na RAM para agrupar transferências em blocos inteiros. Se o processo travar antes de close() ou fflush(), os dados retidos no buffer não chegam ao disco e são perdidos.",
        "dica": "Considere a diferença de velocidade entre RAM (nanossegundos) e disco (milissegundos)."
      },
      "speech": "Explicação do buffer de escrita na RAM e da criticidade do close() / flush().",
      "erroComum": "Esquecer de fechar o arquivo ou de verificar erros de escrita antes do encerramento do programa."
    },
    {
      "id": "s17",
      "fase": "exemplo",
      "objetivo": "O5",
      "title": "Exemplo avançado: endereço de registro, fator de bloco e compactação",
      "layout": "exemplo-resolvido",
      "body": "Considere um arquivo binário com Cabeçalho de 16 bytes, seguido por 10.000 registros de 64 bytes cada, armazenado em um sistema com blocos de 4.096 bytes (4 KB).",
      "visual": {
        "problema": "Calcular (a) o fator de bloco aproximado, (b) o deslocamento em bytes do registro de índice i = 500 e (c) o custo de uma compactação após 2.000 remoções lógicas.",
        "passos": [
          {
            "titulo": "Fator de bloco (registros por bloco)",
            "detalhe": "Dividimos o tamanho do bloco pelo tamanho do registro: floor(4096 / 64).",
            "resultado": "64 registros por bloco (64 * 64 = 4096 bytes, aproveitamento máximo neste tamanho)."
          },
          {
            "titulo": "Deslocamento do registro i = 500",
            "detalhe": "offset(i) = sizeof(Cabecalho) + i * sizeof(Registro) = 16 + 500 * 64.",
            "resultado": "Byte 32.016 (acesso direto em O(1) após posicionar com fseek)."
          },
          {
            "titulo": "Custo da compactação",
            "detalhe": "Dos 10.000 registros, 8.000 estão ativos. A compactação lê todos os 10.000 registros (157 blocos) e grava 8.000 registros (125 blocos) em um novo arquivo limpo.",
            "resultado": "Complexidade Θ(N) em registros e Θ(N / B) em acessos a blocos de disco."
          }
        ],
        "resultado": "O acesso direto custa O(1) leituras, enquanto a reorganização periódica custa Θ(N / B) acessos a disco para eliminar a fragmentação interna dos registros removidos."
      },
      "speech": "Exemplo numérico avançado integrando cabeçalho, fator de bloco, cálculo de offset e complexidade da compactação."
    },
    {
      "id": "s18",
      "fase": "pratica",
      "objetivo": "O5",
      "title": "Rastreamento: sequência segura de escrita e atualização",
      "layout": "ordenar",
      "body": "Ordene as operações para atualizar um registro e encerrar o arquivo mantendo consistência entre dados, cabeçalho e disco físico.",
      "visual": {
        "pergunta": "Coloque as etapas na ordem correta de execução:",
        "itens": [
          "Abrir o arquivo em modo binário (open) alocando o buffer",
          "Posicionar o cursor com seek e gravar o registro no buffer",
          "Atualizar os metadados do cabeçalho no byte 0",
          "Executar close() para forçar o flush do buffer para o disco"
        ]
      },
      "speech": "Exercício de ordenação do ciclo seguro de gravação em arquivo."
    },
    {
      "id": "s19",
      "fase": "pratica",
      "objetivo": "O3",
      "title": "Exercício de análise de desempenho: acesso ao 50º bloco",
      "layout": "quiz",
      "body": "Avalie o custo de entrada e saída (E/S) ao localizar um bloco distante em duas estratégias distintas de alocação.",
      "visual": {
        "pergunta": "Um arquivo possui 100 blocos de dados. Para ler diretamente o 50º bloco, qual é a diferença de custo entre Alocação Encadeada e Alocação Indexada (com índice de 1 bloco)?",
        "opcoes": [
          {
            "texto": "Ambas realizam exatamente 1 leitura de bloco, pois o SO calcula o endereço",
            "feedback": "Na alocação encadeada, o endereço do 50º bloco não é conhecido a priori: cada endereço está dentro do bloco anterior."
          },
          {
            "texto": "A Encadeada lê 50 blocos em sequência; a Indexada lê o bloco de índice e depois o 50º bloco (2 leituras)",
            "correta": true,
            "feedback": "Correto. Na encadeada, o acesso é O(k) leituras seguindo ponteiros; na indexada, consulta-se o índice e salta-se direto para o bloco desejado em O(1)."
          },
          {
            "texto": "A Encadeada lê 2 blocos e a Indexada precisa varrer todos os 100 blocos",
            "feedback": "Inverteu as propriedades: o bloco de índice funciona justamente como um sumário para evitar varredura."
          }
        ],
        "dica": "Trace quantos ponteiros precisam ser lidos do disco antes de descobrir o endereço do 50º bloco.",
        "tentativas": 2
      },
      "speech": "Questão de análise comparativa de custo de E/S entre alocação encadeada e indexada."
    },
    {
      "id": "s20",
      "fase": "pratica",
      "objetivo": "O5",
      "title": "Exercício de resolução de problema: manutenção após remoções",
      "layout": "quiz",
      "body": "Um sistema acadêmico realiza centenas de remoções lógicas diárias em um arquivo binário de alunos. Com o tempo, o arquivo cresce e as buscas sequenciais ficam mais lentas.",
      "visual": {
        "pergunta": "Qual operação de manutenção elimina os espaços inutilizados acumulados pelas remoções lógicas?",
        "opcoes": [
          {
            "texto": "Executar close() e reabrir o arquivo em modo \"rb\"",
            "feedback": "Abrir e fechar apenas libera e realoca o stream/buffer; a disposição física dos registros no arquivo permanece intacta."
          },
          {
            "texto": "Converter o arquivo binário para formato .csv",
            "feedback": "A conversão para texto aumentaria o tamanho dos registros numéricos e não resolve a gestão de espaços livres."
          },
          {
            "texto": "Reorganização (compactação), copiando apenas os registros ativos para um arquivo limpo",
            "correta": true,
            "feedback": "Correto. A compactação remove os buracos deixados pelas remoções lógicas, reduzindo o número de blocos do arquivo e acelerando futuras varreduras."
          }
        ],
        "dica": "Relembre a família de operações de manutenção responsável por limpar a fragmentação interna do arquivo.",
        "tentativas": 2
      },
      "speech": "Questão aplicada sobre reorganização e compactação de arquivos."
    },
    {
      "id": "s21",
      "fase": "sintese",
      "objetivo": "O1",
      "title": "Autoavaliação: domínio do Tópico 2",
      "layout": "checkpoint",
      "body": "Avalie seu nível de segurança em cada competência antes de avançar para o Tópico 3 (Acesso Sequencial e Randômico).",
      "visual": {
        "itens": [
          "Explico a tradução entre Visão Lógica (bytes contínuos) e Visão Física (blocos no disco)",
          "Calculo a diferença de espaço e fator de bloco entre arquivo de texto e binário",
          "Comparo Alocação Contígua, Encadeada e Indexada em fragmentação e custo O(1) vs. O(k)",
          "Projeto um Cabeçalho de Arquivo e explico por que o close()/flush() é crítico"
        ]
      },
      "speech": "Checkpoint de autoavaliação dos objetivos de aprendizagem."
    },
    {
      "id": "s22",
      "fase": "sintese",
      "objetivo": "O1",
      "title": "Síntese conceitual do Tópico 2",
      "layout": "recap",
      "body": "Toque nos cartões para revisar as três conclusões centrais sobre arquivos em memória secundária.",
      "visual": {
        "cartoes": [
          {
            "frente": "Visão Lógica vs. Visão Física",
            "verso": "O código manipula uma sequência linear de bytes; o Sistema de Arquivos traduz para blocos físicos espalhados no disco."
          },
          {
            "frente": "Por que arquivos binários em AEDS II?",
            "verso": "Eliminam conversões de CPU, reduzem espaço, aumentam o fator de bloco e permitem acesso direto por deslocamento."
          },
          {
            "frente": "Cabeçalho, Buffer e Manutenção",
            "verso": "O cabeçalho centraliza metadados em O(1); close() garante flush do buffer; compactação remove buracos de remoções."
          }
        ]
      },
      "speech": "Síntese em flashcards dos conceitos principais.",
      "conexao": {
        "texto": "Próximo tópico: Acesso Sequencial e Acesso Randômico — uso sistemático de fseek e RRN (Relative Record Number)."
      }
    },
    {
      "id": "s23",
      "fase": "sintese",
      "objetivo": "O1",
      "title": "Referências bibliográficas",
      "layout": "referencias",
      "body": "Fontes acadêmicas recomendadas para aprofundamento em estruturas de arquivos e sistemas operacionais.",
      "visual": {
        "itens": [
          {
            "autor": "FOLK, M. J.; ZOELLICK, B.; RICCARDI, G.",
            "titulo": "File Structures: An Object-Oriented Approach with C++",
            "detalhe": "3ª ed. Addison-Wesley, 1998. (Capítulos sobre organização de arquivos, cabeçalhos e operações básicas)"
          },
          {
            "autor": "SILBERSCHATZ, A.; GALVIN, P. B.; GAGNE, G.",
            "titulo": "Fundamentos de Sistemas Operacionais",
            "detalhe": "9ª ed. LTC, 2015. (Capítulo de Implementação de Sistemas de Arquivos: alocação contígua, encadeada e indexada)"
          },
          {
            "autor": "ZIVIANI, N.",
            "titulo": "Projeto de Algoritmos: com implementações em Pascal e C",
            "detalhe": "3ª ed. Cengage Learning, 2011. (Seções sobre manipulação de arquivos e memória secundária em C)"
          }
        ]
      },
      "speech": "Referências bibliográficas da disciplina."
    }
  ]
}
```
