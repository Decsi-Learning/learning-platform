# Guia da equipe: conteúdo em Markdown

Este guia reúne a estrutura recomendada para as aulas e um esqueleto copiável. Use Markdown para o texto e os catálogos JSON para títulos, ordem e navegação. Não escreva HTML, CSS ou JavaScript dentro das aulas.

Antes de gerar uma aula com IA, consulte o [guia de geração de aula narrada](guia-geracao-aula-narrada.md).

## Como adicionar uma aula

1. Escolha a trilha: `aeds-i` ou `aeds-ii`.
2. Crie um arquivo `.md` em `content/<trilha>/topicos/`, por exemplo `content/aeds-i/topicos/recursividade.md`.
3. Registre o tópico em `content/<trilha>/topicos.json`.
4. Publique o `.md` e o JSON juntos. O site usa o JSON para encontrar o arquivo.

Para um tópico com uma única página, adicione um objeto a `topics`:

```json
{
  "id": "recursividade",
  "title": "Recursividade",
  "summary": "Conceitos e formas de recursão usados em algoritmos.",
  "file": "recursividade.md"
}
```

Use IDs curtos, únicos dentro da trilha, sem espaços e sem acentos. O campo `file` é só o nome do `.md`; o arquivo fica na pasta `topicos/` da trilha.

### Dividir um tópico em páginas

Se o assunto precisar de subtópicos, use `pages`. A ordem do array determina a navegação interna. Cada página precisa do próprio `.md`:

```json
{
  "id": "listas",
  "title": "Listas",
  "summary": "Estruturas lineares encadeadas.",
  "pages": [
    {
      "id": "lista-simples",
      "title": "Lista simplesmente encadeada",
      "summary": "Cada nó guarda o dado e uma referência ao próximo.",
      "file": "lista-simples.md"
    },
    {
      "id": "lista-dupla",
      "title": "Lista duplamente encadeada",
      "summary": "Cada nó aponta para o anterior e para o próximo.",
      "file": "lista-dupla.md"
    }
  ]
}
```

Para reordenar, mova as entradas no array `topics` ou `pages`. Os botões anterior e próximo acompanham essa ordem.

## Elementos disponíveis no Markdown

### Títulos e texto

O título principal da página vem do campo `title` no catálogo. Dentro do arquivo, comece normalmente com `##` e use `###` para subdivisões.

```markdown
## Conceito
Escreva parágrafos curtos, com uma ideia principal em cada um.

### Como funciona
Explique o processo ou a regra com suas próprias palavras.
```

Também é possível usar **negrito**, *itálico*, `código em linha` e uma linha horizontal:

```markdown
**termo importante** · *termo em outro idioma* · `nome_de_variavel`

---
```

O renderizador reconhece títulos `#`, `##` e `###`; prefira `##` e `###` no corpo para manter uma hierarquia clara abaixo do título da página.

### Listas e citações

```markdown
1. Primeiro passo
2. Segundo passo

- Primeiro item
- Segundo item

> Use uma citação para destacar uma regra, observação ou definição curta.
```

### Exemplos de código

Use três crases antes e depois do exemplo. O texto depois das crases é opcional e serve para identificar o tipo de código:

````markdown
```c
int soma = a + b;
```
````

### Código explicado linha a linha

Para que o estudante veja a explicação de uma linha ao passar o mouse sobre ela (ou ao tocar nela, no celular), use um bloco `explicado`. A palavra depois de `explicado` indica a linguagem e é opcional. Em cada linha, escreva o código, depois ` @@ ` (espaço, duas arrobas, espaço) e a explicação:

````markdown
```explicado c
int soma = 0; @@ Cria a variável `soma` e começa com zero.
for (int i = 0; i < n; i++) { @@ Repete o bloco para cada posição do vetor.
    soma += v[i]; @@ Acrescenta o valor da posição atual à soma.
}
```
````

- Linhas sem ` @@ ` aparecem normalmente, sem explicação (por exemplo, linhas em branco ou chaves).
- A explicação aceita `código em linha`, **negrito** e *itálico*.
- As linhas são numeradas automaticamente; não escreva números no código.
- Escreva cada explicação em uma única linha do arquivo.

### Tabelas

Separe as colunas com `|` e coloque uma linha de traços após o cabeçalho. Os dois-pontos controlam o alinhamento.

```markdown
| Operação | Descrição | Custo |
|:--|:--|--:|
| Inserir | Adiciona um elemento | O(1) |
| Buscar | Procura um elemento | O(n) |
```

Em telas estreitas, tabelas largas podem ser roladas horizontalmente.

### Links e materiais em PDF ou vídeo

Use `[texto do link](URL)` para um link HTTPS. Links comuns abrem em outra aba. Links diretos terminados em `.pdf` aparecem em um visualizador incorporado; links diretos terminados em `.mp4`, `.webm` ou `.ogv` aparecem em um reprodutor de vídeo.

```markdown
[Abrir referência externa](https://exemplo.org/referencia)

[Material complementar em PDF](https://SEU_BUCKET.r2.dev/pasta/material.pdf)

[Aula em vídeo](https://SEU_BUCKET.r2.dev/pasta/aula.mp4)
```

Use links diretos para arquivos de vídeo. Links do YouTube e de outras páginas de vídeo ficam como links externos, não como vídeo incorporado. O endereço público do R2 deve incluir o caminho completo do objeto; espaços no nome aparecem como `%20`.

### Imagens

Use `![descrição](caminho)` e, opcionalmente, defina alinhamento e largura. O texto entre colchetes é o texto alternativo da imagem; descreva o que ela mostra.

```markdown
![Nós de uma lista encadeada](https://SEU_BUCKET.r2.dev/imagens/lista.png){align=right width=38%}

Este parágrafo começa ao lado da imagem. Continue o texto normalmente.
```

Alinhamentos disponíveis:

- `align=left`: imagem à esquerda, com o texto fluindo à direita.
- `align=right`: imagem à direita, com o texto fluindo à esquerda.
- `align=center`: imagem centralizada, no ponto onde foi inserida.
- `width=38%` ou `width=320px`: largura opcional. Sem largura, cada alinhamento usa seu tamanho padrão.

Para colocar uma imagem acima ou abaixo de um trecho, deixe-a em sua própria linha entre os parágrafos. Imagens laterais viram imagens centralizadas em telas pequenas para manter o texto legível.

Os arquivos de imagem podem estar no R2 ou junto ao Markdown. Para uma imagem local na mesma pasta do `.md`, use, por exemplo, `![Diagrama](diagrama.png)`; para uma subpasta, use `![Diagrama](imagens/diagrama.png)`. O caminho relativo é calculado a partir do arquivo Markdown.

### Testes de conhecimento

Crie cada questão com um bloco cercado por três crases seguido de `quiz`. O conteúdo do bloco precisa ser JSON válido e ter uma pergunta, pelo menos duas alternativas e exatamente uma alternativa marcada com `"correct": true`.

````markdown
```quiz
{
  "question": "Qual estrutura segue a regra FIFO?",
  "options": [
    { "text": "Pilha", "correct": false },
    { "text": "Fila", "correct": true }
  ],
  "correctFeedback": "Correto! FIFO significa que o primeiro a entrar é o primeiro a sair.",
  "incorrectFeedback": "Revise a diferença entre FIFO e LIFO e tente novamente."
}
```
````

Uma página pode conter várias questões. O sistema mostra o feedback após a resposta e permite tentar novamente. Para exigir que o estudante responda a cada questão de múltipla escolha e conclua cada exercício interativo (`desafio` ou `pratica`) antes de avançar ou finalizar, inclua `"requiresQuizAnswers": true` no objeto da página no catálogo:

```json
{
  "id": "exercicios-fila",
  "title": "Exercícios sobre filas",
  "summary": "Verifique se entendeu FIFO.",
  "file": "exercicios-fila.md",
  "requiresQuizAnswers": true
}
```

Essa opção exige uma resposta selecionada em cada pergunta de múltipla escolha, sem exigir que esteja correta, e a conclusão correta de cada exercício interativo. Use o bloqueio em páginas que contenham pelo menos uma questão ou exercício interativo.

### Blocos extras: slides, demonstração, vídeo e exercício

Além do `quiz`, a página entende estes blocos. Todos usam três crases seguidas do nome e um JSON válido; se o JSON estiver errado, aparece uma mensagem de erro no lugar do bloco. O código está em `js/renderer.js` e o visual em `blocks.css`.

**Slides**, um carrossel com botões e setas do teclado:

````markdown
```slides
{ "slides": [ { "title": "Título do slide", "bullets": ["ponto 1", "ponto 2"] } ] }
```
````

**Demonstração passo a passo**, com uma legenda e um estado em texto monoespaçado por passo:

````markdown
```demo
{ "title": "Nome da demo", "steps": [ { "caption": "O que acontece", "state": "texto\nmultilinha" } ] }
```
````

**Carrossel de imagens**, um passo por imagem, com os mesmos botões do `demo`. O `src` é um caminho relativo ao `.md` (por exemplo `img/passo1.png`) ou uma URL `https`. O `alt` descreve a imagem para quem usa leitor de tela e é opcional.

````markdown
```carrossel
{ "title": "Nome do carrossel", "images": [ { "src": "img/passo1.png", "alt": "Passo 1: ..." }, { "src": "img/passo2.png", "alt": "Passo 2: ..." } ] }
```
````

**Vídeo.** Com `"url": null` aparece o espaço reservado "Vídeo explicativo em breve". Para publicar, troque `null` por uma URL de *embed*; só são aceitos `https://www.youtube.com/embed/ID`, `https://www.youtube-nocookie.com/embed/ID` e `https://player.vimeo.com/video/ID`. (Um link comum de YouTube no texto continua sendo só um link; este bloco é que incorpora o player.)

````markdown
```video
{ "title": "Vídeo explicativo", "url": null }
```
````

**Exercício com gabarito**: o enunciado aparece e o gabarito abre ao clicar em "Ver gabarito". Nos campos de texto não use crases nem HTML.

````markdown
```exercicio
{ "title": "Exercício 1", "statement": "Enunciado", "answer": "Resolução passo a passo" }
```
````

**Diagramas e pseudocódigo.** Use um bloco `estrutura` para diagramas de layout de dados (fundo claro) e um bloco `pseudocodigo` para algoritmos (fundo escuro). Ambos mantêm os espaços e usam fonte monoespaçada.

**Código em C com animação ao lado** (bloco `codigo`). Mostra o código com a linha atual em destaque e, ao lado, o que acontece naquele passo (bonequinhos coloridos em grupos `[ ]`, legenda em linguagem simples, valores das variáveis). Em telas estreitas a animação fica em cima do código. Tem os botões Anterior, Próximo e Executar (reprodução automática).

````markdown
```codigo
{ "title": "Nome", "code": "int a = 1;\nint b = a + 2;",
  "steps": [ { "line": 1, "caption": "O que acontece (aceita `código`)", "vars": { "a": 1 },
               "rows": [ [ { "s": 0, "n": 2, "i": [3, [1, "p"]], "l": "rótulo", "a": 1 } ] ] } ] }
```
````

- `code`: o programa em C, como vai aparecer (as linhas são numeradas a partir de 1).
- Cada passo tem `line` (linha destacada), `caption`, `vars` (opcional) e `rows` (opcional): uma lista de linhas, cada uma com grupos. Um grupo é `{ "i": [itens], "s": coluna, "n": largura, "l": rótulo, "a": 1 }`; `s` e `n` posicionam o grupo numa grade (sem eles, os grupos ficam lado a lado e centralizados); `a: 1` destaca o grupo ativo. Cada item é um número ou `[número, marca]`, com marca `"c"` (comparando) ou `"p"` (sendo copiado). A cor do bonequinho depende do número.
- **Não escreva os passos à mão.** Eles são gerados a partir de uma execução real do programa: veja `tools/animacoes/` (`mergesort.c` + `gerar-mergesort.js`). O código `.c` mostrado é o mesmo que foi executado; as linhas `T(...)` do rastreador não aparecem na aula. Rode `node tools/animacoes/gerar-mergesort.js` (precisa de `gcc`) e cole o conteúdo de `saida/mergesort.json` no bloco. O mesmo vale para o merge sort externo (`mergesort-externo.c` + `gerar-externo.js`, que trabalha com arquivos de verdade na pasta `tools/animacoes/tmp`). No `.c`, as linhas `T("nome", ...)` marcam um passo (apontam para a próxima linha visível), as linhas `H(...)` e o trecho entre `//---OCULTO---` e `//---FIM-OCULTO---` só existem para o rastreador e somem da aula. Se a animação tiver mais de 8 colunas, ela aparece em cima do código (em vez de ao lado) para os bonequinhos não ficarem pequenos.

**Blocos interativos de registros de tamanho fixo.** Quatro blocos em que o estudante mexe e vê o resultado na hora (código em `js/renderer.js`, visual em `blocks.css`). Todos aceitam `title` e `dica` (uma frase curta acima do bloco).

````markdown
```registro
{ "campos": [ { "nome": "nome", "bytes": 30, "valor": "Ana Souza" } ] }
```
````

- `registro`: 1 a 5 campos (`nome`, `bytes` de 2 a 64, `valor` inicial). O estudante digita, muda o tamanho e vê bytes usados, desperdício e dado cortado. `"milhao": false` esconde a conta de 1 milhão de registros.
- `alinhamento`: 2 a 6 campos `{ "decl": "int codigo", "bytes": 4, "align": 4 }` (`align` é 1, 2, 4 ou 8). O estudante reordena os campos e vê o preenchimento e o `sizeof`.
- `rrn`: `{ "cab": 8, "tam": 70, "n": 8, "rrn": 3 }`. Mostra a conta do offset e compara acesso sequencial e direto.
- `blocos`: `{ "bloco": 200, "registro": 70, "registros": 5, "espalhada": false }`. O estudante muda os tamanhos e alterna entre organização espalhada e não espalhada.
- `delimitacao` (registros de tamanho **variável**): `{ "campos": [ { "nome": "nome", "valor": "Ana Souza" }, { "nome": "curso", "valor": "Sistemas" } ], "tamanhos": [30, 20], "forma": "sep" }`. De 2 a 4 campos; `tamanhos` (2 a 64 bytes por campo, usado só na forma de tamanho fixo) e `forma` inicial (`fixo`, `sep`, `pregistro`, `pcampo` ou `kv`) são opcionais. O estudante digita os valores, troca a forma de guardar o registro e vê os bytes, uma comparação entre as cinco formas e o que acontece quando um `;` ou `#` aparece dentro do dado. Os nomes dos campos não podem ter `=`, `;` nem `#`.
- `leituraprefixo` (registros de tamanho **variável**): `{ "registros": ["Ana Souza;Sistemas;Mariana", "Bruno Lima;Civil;Ouro Preto", "Carla;Minas;Itabirito"], "alvo": 2, "modo": "sem" }`. De 2 a 5 registros em texto; `alvo` (número do registro a ler) e `modo` (`sem` para percorrer pulando prefixos, `indice` para usar um índice de offsets) são opcionais. Mostra o arquivo byte a byte, com um prefixo de 2 bytes antes de cada registro, e a leitura passo a passo: a cabeça de leitura, os `fread` e `fseek` de cada passo e os contadores. O estudante pode editar os textos, trocar o registro e comparar com e sem índice.
- `arquivomisto` (registros de tamanho **variável**): `{ "linhas": ["A Ana;Sistemas", "D AEDS2;60", "X ???"], "modo": "com" }`. De 1 a 6 linhas no formato `código espaço campos;separados;por;ponto-e-vírgula`. `tipos` é opcional (2 a 4 tipos com `codigo` de 1 letra, `nome`, `campos` e `exemplo`); sem ele valem `A` = aluno (nome;curso) e `D` = disciplina (nome;carga horária). `modo` é `com` (usa o código do tipo) ou `sem` (o programa só conhece o primeiro tipo). O estudante edita as linhas, acrescenta ou remove linhas, e vê como cada uma é interpretada, inclusive tipo desconhecido, número de campos errado e a leitura errada sem o código.
- `fixovariavel` (registros de tamanho **variável**): `{ "campos": ["nome", "curso", "cidade"], "tamanhos": [30, 20, 20], "cab": 0, "registros": ["Ana Souza;Sistemas;Mariana", "Bruno Lima;Civil;Ouro Preto", "Carla;Minas;Itabirito"], "alvo": 2, "removido": 1, "novo": "Davi Alves;Medicina;Ouro Preto" }`. De 3 a 5 registros (campos separados por `;`) e 2 a 4 campos. `tamanhos` (2 a 64 por campo) vale só para a forma fixa; `cab` é o cabeçalho em bytes (0 a 64). Compara os mesmos registros guardados com tamanho fixo e variável: espaço ocupado, como achar o registro `alvo` (RRN, percorrer pulando prefixos ou índice) e se um registro novo cabe no buraco deixado pelo `removido`.
- `blob` (registros de tamanho **variável**): `{ "nome": "Ana Souza", "curso": "Sistemas", "bloco": 4096, "foto": 2, "qtd": 1 }`. Tudo é opcional. `fotos` (2 a 6 tamanhos em bytes, padrão de 10 KB a 5 MB) e `alunos` (2 a 4 quantidades) são as opções dos botões; `foto` e `qtd` escolhem qual vem selecionada; `bloco` (512 a 65536) é o tamanho do bloco de disco. Mostra o registro com um ponteiro para o BLOB, os blocos que o BLOB ocupa e compara o custo de listar os nomes com a foto separada ou dentro do registro.
- `blocosvariavel` (registros de tamanho **variável**): `{ "bloco": 100, "tamanhos": [30, 45, 28, 60, 38, 50], "espalhada": false }`. De 3 a 8 registros de 5 a 300 bytes e bloco de 50 a 400. O estudante edita os tamanhos e o bloco e alterna entre organização espalhada e não espalhada; o bloco mostra a sobra (diferente em cada bloco), os registros divididos entre dois blocos e a comparação das duas organizações.
- `mergeexterno` (ordenação em disco): `{ "T": 24, "n": 8 }`. Tudo é opcional; `dados` (8 a 30 inteiros de 0 a 999, sem repetição) é o arquivo de entrada, `T` é quantos desses registros usar (6 até o tamanho de `dados`) e `n` quantos cabem na memória (3 a 12). Simula o mesmo algoritmo do programa em C: a fase 1 gera `k = ⌈T / n⌉` arquivos temporários ordenados e a fase 2 intercala com `k + 1` buffers de tamanho `b = ⌊n / (k + 1)⌋`. O estudante muda `T` e `n`, embaralha os dados e anda passo a passo (ou clica em Executar), vendo cada leitura, a escolha do menor e cada gravação, com a contagem de registros lidos e gravados.
- `intercalacao` (ordenação em disco): `{ "a": [2, 5, 9, 14], "b": [3, 4, 10, 11] }`. Duas runs já ordenadas (1 a 8 inteiros de 0 a 999, em ordem crescente; os dois campos são opcionais). Mostra a intercalação com uma comparação por passo: o próximo elemento de cada run, qual saiu, a saída e o número de comparações. O estudante edita as runs (se digitar fora de ordem, elas são ordenadas), sorteia outras e anda passo a passo ou clica em Executar.
- `polifasica` (ordenação em disco): `{ "a": 21, "b": 13 }`. Número de runs nos arquivos 1 e 2 (inteiros de 1 a 55; os dois campos são opcionais). Simula a intercalação polifásica com 3 arquivos, uma fase por passo, mostrando o tamanho de cada run, qual arquivo é a saída, quando ele esvazia e quantas unidades foram escritas, e compara com a balanceada de 2 vias. Com uma distribuição que não é de Fibonacci, mostra que a polifásica trava e que seriam necessárias runs fictícias.
- `listalivres` (ordenação em disco, reaproveitamento de espaço): `{ "arquivo": [{ "nome": "A", "tamanho": 120 }, { "vaga": true, "tamanho": 100 }, ...], "pedido": 35, "estrategia": "first", "minimo": 8 }`. Todos os campos são opcionais (o padrão é o exemplo da aula: vagas de 100, 40, 70 e 30 bytes entre os registros A a E). `arquivo` tem de 2 a 14 itens em ordem no arquivo, cada um um registro (nome de até 3 letras ou números) ou uma vaga (`"vaga": true`), com tamanhos de 1 a 500 bytes (soma até 1500, ao menos um registro). `pedido` vai de 1 a 150, `estrategia` é `first`, `best` ou `worst` e `minimo` (tamanho mínimo de uma vaga) vai de 1 a 50. Mostra o mapa do arquivo, em que o estudante remove registros com um clique (o espaço entra na lista de vagas), grava novos com a estratégia escolhida, junta vagas vizinhas e compacta o arquivo. Mostra também a lista encadeada com `topoLivres`, como os ponteiros mudam e as fragmentações interna e externa.
- `selecao` (ordenação em disco, seleção por substituição): `{ "dados": [29, 14, 36, ...], "n": 3 }`. Os dois campos são opcionais. `dados` tem de 6 a 24 inteiros (0 a 999) e `n` vai de 2 a 6, menor que a quantidade de dados. Mostra, passo a passo, a entrada, a memória, a run atual e as runs prontas, com os registros "congelados" que esperam a próxima run. O estudante edita a sequência, muda o `n` e usa os botões Embaralhar, Já em ordem e Ordem inversa. No fim compara com a ordenação só de blocos de `n`.
- `balanceada` (ordenação em disco, intercalação balanceada): `{ "runs": 34, "p": 2 }`. Os dois campos são opcionais. `runs` vai de 2 a 40 (runs iniciais, de tamanho 1) e `p` de 2 a 4 (vias, com `2p` arquivos). Mostra uma passada por passo, com os arquivos de entrada e de saída trocando de papel, o tamanho de cada run, as unidades gravadas e o total de passadas `⌈log_p k⌉` para 2, 3 e 4 vias.
- `busca-chave`: `{ "registros": [ { "matricula": 1001, "nome": "ANA" } ], "campo": "nome", "busca": "ana" }` (3 a 8 registros). O estudante pesquisa por matrícula (chave primária, para no primeiro achado) ou por nome (chave secundária, lê tudo) e liga ou desliga a forma canônica.
- `tecnicas-campos`: `{ "campos": [ { "nome": "nome", "bytes": 14, "valor": "Ana Souza" } ], "tecnica": "delimitador" }` (2 a 4 campos; `nome` sem espaços, `|` ou `=`; `bytes` de 4 a 40; `tecnica` é `estrutura`, `comprimento`, `delimitador` ou `keyword`). O estudante digita os valores e compara os bytes de cada técnica. Digitar `|` mostra o problema do delimitador.
- `disco`: todos os campos são opcionais: `trilhas` (3 a 6), `setores` (6 a 12), `pratos` (2 a 4), `seekTrilha` (ms por trilha), `rotacao` (ms por volta), `seekMedio` e `transfBloco` (ms, usados na comparação sequencial x espalhado). O estudante clica nos setores e vê seek, latência e transferência; a vista lateral mostra o cilindro.
- `corrida`: `{ "blocos": 24, "alvo": 17, "msAcesso": 10 }` (`blocos` de 8 a 48). O estudante escolhe o bloco do registro e compara os acessos de busca sequencial, binária, por índice e por hash. Um botão troca o arquivo por 1 milhão de blocos.
- `buffering`: `{ "blocos": 5, "leitura": 2, "cpu": 1 }` (`blocos` de 3 a 8; `leitura` e `cpu` de 1 a 5). Mostra a linha do tempo de disco e CPU com 1 buffer e com 2 buffers; o estudante muda os tempos nos controles.
- `alocacao`: sem configuração (só `title` e `dica`). O estudante alterna entre alocação contígua, ligada, combinada e indexada, e tenta crescer o arquivo.

**Exercícios interativos (bloco `desafio`).** O estudante responde na própria página, clica em **Verificar** e, se acertar, a `resolucao` aparece na hora; se errar, só vê uma dica e tenta de novo. Aceita `title`, `dica` e `enunciado` (texto curto, aceita `código` e **negrito**). `resolucao` é um texto ou uma lista de textos. O campo `tipo` escolhe o formato:

- `calculo`: de 1 a 5 campos `{ "rotulo", "resposta", "unidade", "dicas": [ { "valor": 350, "texto": "Faltou o cabeçalho." } ], "dica" }`. O estudante digita números (aceita `14 008` e `1.950.000`). `dicas` responde a erros comuns; `dica` é a mensagem para qualquer outro erro. Opcional: `figura` do tipo `rrn` (`cab`, `tam`, `n`, `rrn`), `blocos` (`bloco`, `registro`, `registros`, `espalhada`) ou `struct` (`campos` como no bloco `alinhamento`). A figura de `rrn` aparece desde o início; as de `blocos` e `struct` só depois do acerto.
- `struct`: `campos` como no `alinhamento` e `meta` (o `sizeof` que o estudante precisa alcançar reordenando). A meta tem de ser possível; senão o bloco mostra erro.
- `campos`: `campos` com `nome`, `valores` (1 a 4 exemplos) e `bytes` inicial; `folga` (padrão 2). O estudante ajusta os tamanhos até nada ser cortado e sobrar no máximo `folga` bytes no maior valor.
- `ordem`: `passos` (3 a 8), escritos **na ordem certa**; o site os embaralha de forma fixa. O estudante clica nos passos na ordem em que acontecem.
- `classificar`: `opcoes` (2 ou 3) e `itens` com `texto`, `resposta` (posição da opção certa) e `dica` opcional.

```desafio
{ "tipo": "calculo", "enunciado": "Cabeçalho de 8 bytes e registros de 70 bytes.",
  "campos": [ { "rotulo": "Byte do RRN 5", "resposta": 358, "unidade": "byte" } ],
  "resolucao": "8 + 5 × 70 = 358." }
```

**Testes automáticos.** Com o Node 18 ou mais novo, rode na raiz do projeto `node --test "tests/*.test.js"`. Eles conferem o renderizador dos blocos acima e a estrutura de cada tópico publicado de AEDS II (seções, quizzes, exercícios com gabarito e vídeo reservado).

## Modelo copiável de aula

Copie o trecho abaixo para um novo arquivo `.md` e substitua os textos entre colchetes. Remova seções que não forem necessárias.

````markdown
## Objetivos de aprendizagem

Ao final deste tópico, você deverá ser capaz de:

- [Objetivo 1]
- [Objetivo 2]

## Introdução

[Apresente o assunto e explique por que ele é importante.]

## Conceito principal

[Defina o conceito com clareza.]

### Como funciona

[Explique as etapas ou regras.]

> [Inclua aqui uma observação importante, se necessário.]

## Exemplo

[Explique um exemplo passo a passo.]

```text
[Pseudocódigo ou exemplo]
```

## Comparação ou resumo

| Conceito | Descrição | Observação |
|:--|:--|:--|
| [Item A] | [Descrição] | [Observação] |

## Imagem opcional

![Descreva a imagem](https://SEU_BUCKET.r2.dev/caminho/imagem.png){align=right width=38%}

[Escreva o parágrafo que ficará ao lado da imagem.]

## Material complementar opcional

[PDF complementar](https://SEU_BUCKET.r2.dev/caminho/material.pdf)

[Vídeo complementar](https://SEU_BUCKET.r2.dev/caminho/aula.mp4)

## Teste de conhecimento

```quiz
{
  "question": "[Escreva uma pergunta objetiva.]",
  "options": [
    { "text": "[Alternativa A]", "correct": false },
    { "text": "[Alternativa B]", "correct": true },
    { "text": "[Alternativa C]", "correct": false }
  ],
  "correctFeedback": "[Explique por que a resposta está correta.]",
  "incorrectFeedback": "[Dê uma dica para revisar o assunto.]"
}
```
````

## Padrão visual e cuidados

- Prefira parágrafos curtos, títulos descritivos e exemplos próximos do conteúdo.
- Use texto alternativo que descreva a imagem; não dependa apenas da cor para transmitir uma informação.
- Evite tabelas muito largas e imagens laterais com largura acima de 45% quando houver muito texto.
- Não adicione `<div>`, `<img>`, `<form>`, `<script>`, `onclick` ou estilos CSS no Markdown. O renderizador escapa HTML por segurança; use os exemplos deste guia.
- O teste Markdown precisa estar em um bloco `quiz`; JavaScript dentro do `.md` não será executado.
- Para testar o carregamento de arquivos, abra o site servido por HTTP ou GitHub Pages. Abrir HTML diretamente por `file://` pode impedir o carregamento do Markdown.
