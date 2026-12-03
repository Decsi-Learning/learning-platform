# Modelo Teste Slide — Padrão de Geração de Slides + Vídeos Explicativos (AEDS 2)

Este documento define o padrão operacional **Modelo Teste Slide** para transformar materiais teóricos de **AEDS 2 (Algoritmos e Estruturas de Dados II)** em aulas compostas por **slides estruturados no player da `learning-platform`** acompanhados por **vídeos/avatares 2D explicativos** (`Arquitetura A` por padrão, compatível com clipes `MP4`).

> **Regra de disciplina e público:** Sempre escrever **AEDS 2** (nunca `AED 2`). Público-alvo: **Ensino Superior (Graduação)**. Linguagem oficial de código: **C** (ANSI C / C99+, ponteiros, `struct`, alocação dinâmica e `FILE *` quando aplicável).

---

## 1. Princípio Central: Slide × Vídeo Explicativo

O slide e o vídeo têm papéis complementares — **o vídeo explica o conteúdo abordado no slide, nunca o lê palavra por palavra**.

| O que vai no **Vídeo / Avatar 2D** (esquerda) | O que vai no **Slide** (direita) |
| :--- | :--- |
| O **porquê** das escolhas estruturais, a intuição mental, a costura lógica entre etapas, alertas de prova/memória e comentários guiados. | Síntese visual escaneável: diagramas, definições curtas, fórmulas, tabelas enxutas e trechos de código **C** fiéis. |
| Leitura guiada dos trechos decisivos usando `beats[]` (`linhas`, `item`, `nota`, `pose`). | Referência visual estável para o estudante acompanhar e revisar. |

### Limites de densidade na tela (`learning-platform/js/renderer.js`)

| Campo / Layout | Limite rígido no Slide |
| :--- | :--- |
| `title` | Até **7 palavras** (afirmativo, foco na ideia-chave). |
| `body` | Linha curta de apoio, até **120 caracteres** (ou `""` se o visual já bastar). |
| `codigo` | Até **14 linhas** e **60 colunas** por slide. Preserve o código **C** fiel ao material; quebre funções maiores em 2 slides usando `/* ... */`. |
| `tabela` / `comparativo` | Até **5 linhas × 4 colunas**, células curtas e objetivas. |
| Listas (`abertura`, `conceito`, `aplicacao`) | Até **4 itens** por slide, frases curtas. |

---

## 2. Mídia, Escala e Ritmo dos Vídeos (`Arquitetura A` padrão + `MP4`)

Para atender aulas completas de graduação (~18 a 30 slides) com **custo baixo**, **fundo transparente adaptável ao tema claro/escuro** e **sincronia dinâmica**, o padrão do Modelo Teste Slide é a **Arquitetura A (`avatarLive: true`)**:

- **Saída por clipe (Arquitetura A):** `audio/sNN-cN.mp3` (`64 kbps` mono `48 kHz`) + `audio/sNN-cN.words.json` (timestamps palavra por palavra do **Parakeet**) + Avatar 2D SVG animado em tempo real no navegador com caixa inferior dinâmica (`card` + `beats[]`).
- **Compatibilidade com MP4:** Caso um episódio ou slide destaque opte por vídeo renderizado (`videoFolder: "videos"`), o mesmo JSON aceita clipes `videos/sNN-cN.mp4` (`9:16`, `720×1280`, HyperFrames).
- **Duração alvo por clipe:** **25 a 30 segundos** (~65 a 85 palavras faladas, ~360 a 440 caracteres a `14.5 chars/s`).
  - Faixa aceita: **12s a 40s** (sem o corte artificial de 10–15s do legado Flow).
- **Quando usar 2 clipes no mesmo slide:** apenas quando houver **atividade interativa com `"pausa": true`** (Clipe 1 apresenta o desafio e pausa aguardando o aluno; Clipe 2 comenta a resposta após a interação) ou troca completa de foco visual que ultrapasse 40s.
- **Política de voz para escala e automação:**
  - `--provider gemini` (`Charon` com `style` fixo da série): usa por padrão **lote + recorte automático (`--batch-size 5 --max-batch-seconds 180`)**, reduzindo ~20–25 slides para **~4–5 requisições** (até 2 aulas/dia no Free Tier de `10 req/dia`). Em caso de `HTTP 429` ou `--max-requests`, salva os clipes prontos e retoma no ciclo seguinte sem perder progresso.
  - `--provider edge` (`pt-BR-AntonioNeural`, gratuito e ilimitado): padrão recomendado para rascunhos, validação de ritmo ou grandes lotes sem restrição de cota.

---

## 3. Mapa Detalhado do Sumário Padrão (6 Módulos → Slides e Vídeos)

Todo tópico gerado no **Modelo Teste Slide** deve percorrer os **6 módulos oficiais** abaixo, nesta ordem (faixa alvo: **18 a 26 slides** por tópico completo, expansível até ~30 slides em tópicos densos). Se algum subitem não existir no tópico e não acrescentar valor técnico, pule-o em vez de preencher com texto genérico; se precisar complementar algo ausente na fonte teórica, mantenha rigor universitário.

---

### Módulo 1 — Contextualização e Introdução (`2 a 3 slides` · `fase: "gancho"` / `"previo"`)

| Subitens do Sumário Padrão | Slide sugerido (`layout` + recursos) | Papel do Vídeo Explicativo (`speech` + `beats`) |
| :--- | :--- | :--- |
| • Apresentação do tema<br>• Motivação e importância do conteúdo<br>• Problemas computacionais que o tema procura resolver<br>• Contextualização histórica, quando relevante | **Slide 1.1 (`gancho`)**<br>Cenário real motivador + pergunta-gancho (`palpite` interativo opcional) + breve nota histórica se relevante (`conexao` ou `body`). | **Abertura (`wave`)**: apresenta o problema real que exige o tema (volume de dados, memória secundária, tempo de resposta) e justifica por que estruturas triviais falham aqui. |
| • Relação com conteúdos anteriores da disciplina<br>• Objetivos de aprendizagem | **Slide 1.2 (`abertura`)**<br>Lista de até 4 objetivos claros e mensuráveis + extra `conexao` ligando a AEDS 1 / módulos anteriores de AEDS 2. | **Conexão (`point`)**: posiciona o tema na trilha de AEDS 2, relembra o pré-requisito essencial e antecipa o que o estudante saberá projetar e implementar em **C**. |

---

### Módulo 2 — Fundamentação Teórica e Conceitual (`3 a 5 slides` · `fase: "conceito"`)

| Subitens do Sumário Padrão | Slide sugerido (`layout` + recursos) | Papel do Vídeo Explicativo (`speech` + `beats`) |
| :--- | :--- | :--- |
| • Definições fundamentais<br>• Terminologia técnica | **Slide 2.1 (`definicao`)**<br>Termo central, definição formal rigorosa, exemplo curto, contraexemplo ("Não é") e `glossario` técnico. | Traduz a definição formal em linguagem clara sem perder precisão acadêmica; destaca a diferença entre o termo correto e confusões comuns. |
| • Princípios e propriedades<br>• Características e limitações | **Slide 2.2 (`conceito` ou `mito-realidade`)**<br>Até 4 propriedades estruturais/limitações (e opcionalmente um card `mito-realidade` para quebrar equívocos clássicos). | Explica **por que** cada propriedade decorre da definição e quais gargalos/limitações surgem na prática (custo de espaço, altura, I/O ou ponteiros). |
| • Classificações e variações<br>• Estruturas e componentes envolvidos | **Slide 2.3 (`tabela` ou `comparativo`)**<br>Tabela enxuta (≤ 5×4) classificando variantes da estrutura e seus componentes centrais. | Comenta apenas **1 ou 2 contrastes decisivos** entre as variantes (`beats[].linhas`), ajudando o aluno a saber quando cada variação se aplica. |
| • Representações conceituais e matemáticas | **Slide 2.4 (`conceito` ou `diagrama`)**<br>Notação matemática, recorrências, graus, alfabeto $\Sigma$, ordem $m$ ou relações formais em destaque. | Lê os símbolos matemáticos em português natural e mostra o significado geométrico/computacional de cada variável. |

---

### Módulo 3 — Arquitetura e Organização da Estrutura (`3 a 4 slides` · `fase: "conceito"`)

| Subitens do Sumário Padrão | Slide sugerido (`layout` + recursos) | Papel do Vídeo Explicativo (`speech` + `beats`) |
| :--- | :--- | :--- |
| • Organização interna dos dados<br>• Relacionamento entre os componentes<br>• Representações gráficas e diagramas | **Slide 3.1 (`diagrama`)**<br>Diagrama SVG/PNG limpo (`img/...`) mostrando nós, chaves, ponteiros, blocos ou buffers e suas conexões. | **Guia visual (`point`)**: conduz o olhar do estudante pelo diagrama — da raiz/cabeçalho até os nós internos e folhas — explicando o papel de cada seta. |
| • Representação lógica e física<br>• Estruturas auxiliares utilizadas | **Slide 3.2 (`comparativo` ou `conceito`)**<br>Contraste entre visão lógica (modelo abstrato) e organização física (RAM contígua vs. encadeada, registros/blocos em disco) + estruturas auxiliares (filas, pilhas, vetores de controle, buffers). | Mostra o que o diagrama esconde na memória real (endereços, saltos de ponteiro, localidade de cache ou blocos em disco) e por que a estrutura auxiliar existe. |
| • Invariantes e propriedades que devem ser preservadas | **Slide 3.3 (`conceito` + `erroComum`)**<br>Lista objetiva (≤ 4 regras) das invariantes obrigatórias após cada operação + aviso `erroComum`. | **Alerta técnico (`think`)**: explica o que precisa continuar verdadeiro após inserir ou remover e o efeito cascata caso uma invariante seja quebrada. |

---

### Módulo 4 — Funcionamento e Lógica dos Algoritmos (`3 a 5 slides` · `fase: "conceito"` / `"exemplo"`)

| Subitens do Sumário Padrão | Slide sugerido (`layout` + recursos) | Papel do Vídeo Explicativo (`speech` + `beats`) |
| :--- | :--- | :--- |
| • Ideia central de funcionamento<br>• Estratégia algorítmica adotada<br>• Condições de entrada, processamento e saída | **Slide 4.1 (`conceito`)**<br>Estratégia algorítmica (ex.: divisão e conquista, descida determinística, particionamento, *hashing*) + contrato Entrada → Processamento → Saída. | Explica o "pulo do gato" do algoritmo antes de qualquer sintaxe: qual invariante guia a decisão em cada passo e o que entra/sai. |
| • Descrição passo a passo | **Slide 4.2 (`processo`)**<br>Lista ordenada (`etapas`) com os passos lógicos da operação principal (criar 1 slide por operação crítica: busca, inserção, remoção). | Narra a relação de causa e efeito entre os passos sem ler os títulos mecanicamente; antecipa quando o laço/recursão termina. |
| • Pseudocódigo<br>• Fluxogramas ou diagramas de execução | **Slide 4.3 (`codigo` `pseudocodigo` e/ou `diagrama`)**<br>Pseudocódigo limpo (≤ 14 linhas) e/ou fluxograma de decisão/execução. | Usa `beats[].linhas` para destacar condição de parada, avanço de estado e desvios, traduzindo o pseudocódigo em raciocínio algorítmico. |
| • Tratamento de casos especiais | **Slide 4.4 (`conceito` ou `mito-realidade`)**<br>Casos de borda: estrutura vazia, chave inexistente, colisão/duplicata, nó folha vs. nó interno, fim de arquivo. | **Visão crítica (`think`)**: destaca os 2 ou 3 casos de borda que mais derrubam implementações em **C** e como detectá-los cedo. |

---

### Módulo 5 — Implementação e Desenvolvimento Técnico (`3 a 5 slides` · `fase: "exemplo"`)

| Subitens do Sumário Padrão | Slide sugerido (`layout` + recursos) | Papel do Vídeo Explicativo (`speech` + `beats`) |
| :--- | :--- | :--- |
| • Implementação em linguagem de programação (**C**)<br>• Parâmetros, variáveis e estruturas auxiliares | **Slide 5.1 (`codigo`, `linguagem: "c"`)**<br>`struct` oficial em **C**, campos, ponteiros, flags e estruturas auxiliares (≤ 14 linhas). | Conecta cada campo da `struct` ao desenho visto no Módulo 3 (`beats[].linhas`), explicando custo de memória e escolhas de tipos em **C**. |
| • Estrutura das funções e procedimentos<br>• Explicação dos principais trechos de código | **Slides 5.2+ (`codigo`, `linguagem: "c"`)**<br>Uma função/procedimento principal por slide (≤ 14 linhas; se maior, dividir com `/* ... */`), mantendo assinaturas e variáveis claras. | **Não lê linha por linha**: comenta o contrato da função, ponteiros (`*` vs `**`), variáveis de controle e os 2 trechos mais sensíveis com `beats[].linhas`. |
| • Tratamento de exceções e situações particulares<br>• Cuidados com implementação e integridade dos dados | **Slide 5.N (`codigo` ou `conceito` + `erroComum`)**<br>Verificações defensivas em **C**: retorno `NULL` em `malloc`/`fopen`, inicialização de ponteiros, liberação `free()`, fechamento e prevenção de corrupção de dados. | Atua como revisor de código sênior (`think`), mostrando onde ocorrem *segmentation fault*, lixo de memória ou perda de integridade se uma checagem falhar. |

---

### Módulo 6 — Demonstração Prática Progressiva (`4 a 6 slides` · `fase: "exemplo"` / `"pratica"`)

| Subitens do Sumário Padrão | Slide sugerido (`layout` + recursos) | Papel do Vídeo Explicativo (`speech` + `beats`) |
| :--- | :--- | :--- |
| • Exemplo introdutório<br>• Execução manual (estado inicial → final) | **Slide 6.1 (`exemplo-resolvido`)**<br>Caso simples e limpo mostrando problema, passos da execução manual e estado inicial → resultado final. | Guia a execução manual em ritmo calmo para consolidar a regra básica sem ruído de casos raros. |
| • Exemplo intermediário<br>• Visualização gráfica das operações | **Slide 6.2 (`exemplo-resolvido` ou `diagrama`)**<br>Caso com ramificação, reaproveitamento de caminho, colisão ou reequilíbrio, exibindo diagrama visual da transformação. | Aponta exatamente em qual passo a estrutura se bifurca ou reaproveita elementos já existentes. |
| • Exemplo completo e detalhado<br>• Rastreamento das alterações nas estruturas<br>• Estado inicial, estados intermediários e estado final | **Slide 6.3 (`exemplo-resolvido` e/ou `tabela` de rastreamento)**<br>Mesa de *trace* completa (estado inicial, cada estado intermediário relevante e estado final) com atualização de ponteiros/variáveis. | Sincroniza cada `beat` com a evolução do estado (`linhas` ou etapas), explicando por que cada valor muda naquele exato instante. |
| • Demonstração interativa, quando aplicável | **Slide 6.4 (`ordenar`, `quiz`, `associar` ou `simulador`)**<br>Atividade prática no slide para o aluno testar parâmetros, ordenar passos do rastreamento ou prever o próximo estado. | Usa **2 clipes**: Clipe 1 (`"pausa": true`) orienta o desafio e pausa; após o aluno responder, Clipe 2 comenta a solução passo a passo. |

---

## 4. Blocos Opcionais de Fechamento (quando presentes no tópico)

Se o Markdown teórico de origem também trouxer seções finais complementares (como ocorre na metodologia de 11 etapas em `docs/formato-didatico.md`), anexe-as após o Módulo 6 sem alterar a espinha dos 6 módulos:

1. **Análise de complexidade** (`tabela` ou `simulador`) — tempo/espaço/acessos a disco.
2. **Aplicações e cenários reais** (`aplicacao` ou `caso-real`) — SGBDs, indexação, compiladores, redes.
3. **Comparação com outras abordagens** (`comparativo`) — *trade-offs* objetivos.
4. **Síntese e verificação** (`checkpoint` + `recap` com `cartoes`) — consolidação final.

---

## 5. Regras de Fala (`speech`), Pronúncia AEDS 2 e `beats[]`

### Regras da narração (`speech`)
- Português do Brasil, tom de professor universitário claro, didático e objetivo (`"você"` / `"vamos"`).
- Frases curtas (até ~20 palavras), uma ideia por frase, terminando sempre em frase completa.
- **Não** colocar tags de emoção entre colchetes (ex.: `[rindo]`, `[pausa]`) — a emoção/atuação vai em `beats[].pose`.
- Escrever **por extenso na fala** aquilo que no slide fica em notação simbólica:

| No Slide | Na Fala (`speech`) |
| :--- | :--- |
| `AEDS 2` | `AEDS dois` |
| `O(m)` / `O(n log n)` | `ó de eme` / `ó de ene log de ene` |
| `m`, `n`, `k` isolados | `eme`, `ene`, `cá` |
| `NULL` | `nul` |
| `->` | `seta` |
| `Trie` | `trai` |
| `c - 'a'` | `cê menos á` |
| Números inteiros na fala | por extenso (`vinte e seis`, `zero`, `dois`) |

### Regras da caixa inferior dinâmica (`card` + `beats[]`)

- **`card`:** `{ "titulo": "Título curto (≤ 32 chars)", "itens": ["tag 1", "tag 2", "tag 3"] }` (2 a 4 tags curtas que acendem conforme `item`).
- **`beats[]`:** **3 a 5 beats** por clipe de ~25–30s, com timestamps `t` crescentes (em segundos a partir de `0`), alinhados às frases medidas pelo Parakeet:
  - `pose`: `"wave"` | `"point"` | `"think"` | `"rest"` (use `"point"` quando o professor olhar/apontar para o slide ao lado).
  - `text`: manchete curta na caixa inferior (**≤ 38 caracteres**).
  - `nota`: detalhe ou trecho de código curto (**≤ 42 caracteres**).
  - `item`: índice inteiro (`0..N-1`) da tag acesa em `card.itens`.
  - `linhas`: `[inicio, fim]` (base 1) quando o slide for `codigo`, `tabela` ou `comparativo`.

---

## 6. Esquema JSON de Referência (` ```aula-narrada `) + Pipeline Automatizável

Abaixo estão dois modelos reais no padrão **Modelo Teste Slide + Arquitetura A**: um slide técnico de código **C** e um slide de demonstração interativa com pausa.

````markdown
```aula-narrada
{
  "tema": "Nome do Tópico em AEDS 2",
  "config": {
    "personagem": "Professor AEDS 2",
    "arquitetura": "avatarLive",
    "maxSlides": 30,
    "charsPorSegundo": 14.5,
    "duracaoAlvoClipe": 28,
    "glossarioPronuncia": {
      "AEDS 2": "AEDS dois",
      "NULL": "nul"
    }
  },
  "slides": [
    {
      "id": "s01",
      "fase": "exemplo",
      "title": "Estrutura do nó em C",
      "layout": "codigo",
      "body": "Módulo 5 · Campos da struct e ponteiros auxiliares",
      "visual": {
        "linguagem": "c",
        "trecho": "typedef struct No {\n  int chave;\n  struct No *esq;\n  struct No *dir;\n} No;"
      },
      "clips": [
        {
          "speech": "Agora vamos traduzir o diagrama para a linguagem C. Repare que a struct guarda a chave inteira e dois ponteiros para os próximos nós. Sempre inicialize esses ponteiros com nul antes de ligar qualquer elemento na memória.",
          "durationSeconds": 25,
          "avatarLive": true,
          "audio": "audio/s01-c1.mp3",
          "words": "audio/s01-c1.words.json",
          "card": {
            "titulo": "Implementação · struct No",
            "itens": ["chave inteira", "ponteiros *esq/*dir", "inicializar NULL"]
          },
          "beats": [
            { "t": 0, "pose": "wave", "text": "Do diagrama para a struct", "nota": "Representação física em C", "item": 0, "linhas": [1, 5] },
            { "t": 6.2, "pose": "point", "text": "Chave + dois ponteiros", "nota": "struct No *esq e *dir", "item": 1, "linhas": [2, 4] },
            { "t": 15.0, "pose": "think", "text": "Regra de ouro em C", "nota": "Sempre iniciar em NULL", "item": 2, "linhas": [3, 4] }
          ]
        }
      ],
      "durationSeconds": 25
    },
    {
      "id": "s02",
      "fase": "pratica",
      "title": "Ordene o rastreamento da busca",
      "layout": "ordenar",
      "body": "Módulo 6 · Demonstração interativa",
      "visual": {
        "pergunta": "Coloque em ordem os passos da busca antes de continuar:",
        "itens": [
          "Verificar se o nó atual é NULL",
          "Comparar a chave buscada com o nó atual",
          "Avançar para o ponteiro correspondente"
        ]
      },
      "clips": [
        {
          "speech": "Antes de eu mostrar a resposta, tente montar a sequência correta da busca aí na tela. Eu vou pausar agora para você ordenar os três passos.",
          "durationSeconds": 14,
          "pausa": true,
          "avatarLive": true,
          "audio": "audio/s02-c1.mp3",
          "words": "audio/s02-c1.words.json",
          "card": {
            "titulo": "Desafio de Rastreamento",
            "itens": ["Checar NULL", "Comparar chave", "Descer na estrutura"]
          },
          "beats": [
            { "t": 0, "pose": "point", "text": "Sua vez no rastreamento!", "nota": "Clique nos chips na ordem", "item": 0 },
            { "t": 7.5, "pose": "think", "text": "Pausa para responder", "nota": "Aguardo sua escolha", "item": 1 }
          ]
        },
        {
          "speech": "Muito bem. Primeiro sempre garantimos que o ponteiro não é nul para evitar erro de memória, depois comparamos a chave e só então seguimos pelo próximo ramo.",
          "durationSeconds": 15,
          "avatarLive": true,
          "audio": "audio/s02-c2.mp3",
          "words": "audio/s02-c2.words.json",
          "card": {
            "titulo": "Correção Comentada",
            "itens": ["1. Proteção NULL", "2. Comparação", "3. Avanço seguro"]
          },
          "beats": [
            { "t": 0, "pose": "wave", "text": "Ordem segura validada!", "nota": "1º testar ponteiro NULL", "item": 0 },
            { "t": 7.0, "pose": "point", "text": "Só depois comparar e descer", "nota": "Evita acesso inválido", "item": 2 }
          ]
        }
      ],
      "motivoClipeExtra": "Atividade interativa: Clipe 1 pausa no desafio e Clipe 2 comenta a resposta.",
      "durationSeconds": 29
    }
  ]
}
```
````

### Pipeline automatizável (para execução manual ou via `/schedule`)

1. **Entrada teórica:** ler o arquivo Markdown do tópico (`content/<trilha>/topicos/<topico>.md`).
2. **Geração do roteiro de slides:** produzir `content/<trilha>/topicos/<topico>/aula-narrada.md` cobrindo os **6 módulos** deste guia, com `avatarLive: true`, `card` e `beats` iniciais.
3. **Síntese de áudio + alinhamento Parakeet:**
   ```powershell
   # Versão oficial Gemini Charon em lote + recorte automático (com parada limpa em 429 / --max-requests):
   node "Instruções Geração de Videos/scripts/gerar-avatar-live.mjs" --input "content/<trilha>/topicos/<topico>/aula-narrada.md" --provider gemini --batch-size 5 --max-batch-seconds 180 --max-requests 8 --update-md

   # Rascunho / lote grande gratuito (Edge Neural):
   node "Instruções Geração de Videos/scripts/gerar-avatar-live.mjs" --input "content/<trilha>/topicos/<topico>/aula-narrada.md" --provider edge --update-md
   ```
4. **Ajuste fino e validação:** confirmar que o bloco ` ```aula-narrada ` é JSON válido em UTF-8 sem BOM, revisar timestamps dos `beats[]` com base nos `.words.json` e validar a duração dos MP3s via `ffprobe`.

---

## 7. Checklist de Validação (Pré-Entrega / Automação)

- [ ] Contém **apenas um bloco** ` ```aula-narrada ` com JSON válido (UTF-8 sem BOM, sem vírgulas sobrando).
- [ ] Cobre os **6 módulos do Sumário Padrão** na ordem oficial (`1` Contextualização → `2` Fundamentação → `3` Arquitetura → `4` Funcionamento → `5` Implementação em C → `6` Demonstração Prática Progressiva).
- [ ] Todas as ocorrências da disciplina usam **AEDS 2** (zero `"AED 2"` no visual; `"AEDS dois"` na fala `speech`).
- [ ] Todos os códigos no slide são em **C** (ou pseudocódigo explícito no Módulo 4.3), fiéis à fonte, dentro de **14 linhas × 60 colunas**.
- [ ] A narração **explica** o slide em vez de lê-lo, com duração típica de **25–30s** por clipe (12–40s máx.) e símbolos escritos por extenso.
- [ ] Cada clipe `avatarLive: true` possui `audio`, `words`, `card` e `beats[]` (com `linhas` nos slides de `codigo`/`tabela`).
- [ ] Slides com atividade interativa pausada têm `"pausa": true` no Clipe 1 e explicação no Clipe 2 + `motivoClipeExtra`.
- [ ] Áudios `.mp3` e transcrições `.words.json` existem e passam na verificação sem erros.
