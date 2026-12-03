# Guia Completo — Geração de Aulas e Vídeos Explicativos (Versão 3)

Este guia ensina, do zero, como configurar sua máquina, sua IDE, suas *skills* e executar o fluxo oficial da **Versão 3 (`Modelo Teste Slide + Avatar 2D Ao Vivo`)** para produzir novas aulas na disciplina **AEDS 2 (Algoritmos e Estruturas de Dados II)** dentro do repositório `learning-platform`.

> **Referência viva já pronta nesta branch (`feature/criando-modelo-slide`):**
> Abra e estude a aula modelo gerada na Versão 3:
> - Roteiro e JSON da aula: [`content/trilha-teste/topicos/fila-lista-pilha/aula-narrada.md`](../content/trilha-teste/topicos/fila-lista-pilha/aula-narrada.md) (`18 slides`, `19 clipes`, `6 módulos`)
> - Áudios e timestamps: `content/trilha-teste/topicos/fila-lista-pilha/audio/s01-c1.mp3` + `.words.json`
> - Diagramas SVG: `content/trilha-teste/topicos/fila-lista-pilha/img/`
> - Especificação completa da Versão 3: [`modelo-teste-slide.md`](modelo-teste-slide.md)

---

## Conteúdo desta Pasta (`Instruções Geração de Videos/`)

```text
Instruções Geração de Videos/
├── README.md                         # Este passo a passo completo para o grupo
├── modelo-teste-slide.md             # Especificação oficial dos 6 módulos, limites e JSON da Versão 3
├── setup.ps1                         # Script automático de instalação no Windows (PowerShell)
├── .env.example                      # Modelo da variável GEMINI_API_KEY (copiar para .env na raiz)
├── scripts/
│   └── gerar-avatar-live.mjs         # Gerador de áudio (Gemini Charon / Edge) + corte + Parakeet + --update-md
└── skills/
    └── aeds2-video/
        └── SKILL.md                  # Skill oficial da série AEDS 2 para Antigravity / Claude Code / Cursor
```

---

## 1. Visão Geral — O que mudou para a Versão 3?

Nas versões anteriores (V1/V2), cada clipe exigia renderizar um vídeo `.mp4` separado (`~2,5 a 5,5 MB` por slide), o que pesava o Git, demorava para renderizar e deixava o fundo fixo.

Na **Versão 3 (`Arquitetura A` / `avatarLive: true`)**, adotamos o padrão **Modelo Teste Slide**:

| Critério | V1 / V2 (Clipes `.mp4`) | Versão 3 (`Arquitetura A · avatarLive: true`) |
| :--- | :--- | :--- |
| **Arquivos gerados por clipe** | `videos/sNN-cN.mp4` (`~2,5–5,5 MB`) | `audio/sNN-cN.mp3` (`64 kbps` mono, `~120–220 KB`) + `audio/sNN-cN.words.json` |
| **Avatar 2D** | Renderizado dentro do MP4 | **SVG vetorial transparente** animado em tempo real pelo player (`js/renderer.js` + `blocks.css`) |
| **Tema claro / escuro** | Fundo fixo no vídeo | **Herda automaticamente** o tema claro/escuro do site |
| **Sincronia com o slide** | Fixa por clipe | **Dinâmica por segundo**: boca (lip-sync), poses (`wave`, `point`, `think`, `rest`), caixa inferior (`card` + `beats[]`) e destaque de linhas (`linhas`) |
| **Estrutura pedagógica** | Livre / 3–6 slides piloto | **6 Módulos Oficiais** (`18 a 26 slides`, até `30`), nível universitário, código em **C** |
| **Custo de geração (Gemini)** | 1 requisição por clipe ou render pesado | **Lote automático** (`5 clipes/req` · até `180s/lote`) → **~4–5 requisições** para uma aula inteira de 20+ slides |

> **Regra obrigatória de disciplina e código:**
> - Sempre escrever **AEDS 2** nos slides e textos (nunca `AED 2`). Na fala (`speech`), escrever **"AEDS dois"** para a pronúncia sair natural.
> - Público-alvo: **Ensino Superior (Graduação)** — manter rigor técnico, invariantes, ponteiros e análise assintótica.
> - Linguagem oficial de programação: **C** (ANSI C / C99+, `struct`, ponteiros, `malloc`/`free`, `FILE *`).

---

## 2. Pré-requisitos da Máquina

Antes de rodar o setup, instale as ferramentas abaixo e garanta que todas estejam no `PATH` do sistema:

| Ferramenta | Versão mínima | Para que serve |
| :--- | :--- | :--- |
| **Git** | Qualquer atual | Clonar o repositório e trabalhar na sua branch. |
| **Node.js** | **`v22+`** (LTS) | Executa `gerar-avatar-live.mjs` e o `hyperframes` CLI. |
| **Python** | **`3.12+`** (com `pip`) | Executa `edge-tts`, dependências de áudio e SDKs Python. |
| **FFmpeg + FFprobe** | Atual (build completo) | Converte WAV → MP3 (`64 kbps`), fatia lotes e mede duração exata (`ffprobe`). |
| **Google Chrome** | Atual | Necessário caso você também rode `hyperframes check` / renders `.mp4`. |

### Comandos rápidos de instalação dos pré-requisitos

#### Windows (PowerShell)
```powershell
winget install Git.Git
winget install OpenJS.NodeJS.LTS
winget install Python.Python.3.12
winget install Gyan.FFmpeg
```
*(Se ainda não tiver o Google Chrome, instale por `winget install Google.Chrome` ou pelo site oficial. **Feche e reabra o terminal** após instalar para atualizar o `PATH`.)*

#### macOS (Homebrew)
```bash
brew install git node@22 python@3.12 ffmpeg
```

#### Linux (Ubuntu / Debian)
```bash
sudo apt update && sudo apt install -y git ffmpeg python3 python3-pip curl
# Para Node.js 22+: use nvm ou NodeSource (nodesource.com)
```

### Conferindo se tudo está no `PATH`
```powershell
git --version
node -v          # deve mostrar v22.x ou superior
python --version # no macOS/Linux pode ser python3 --version
ffmpeg -version
ffprobe -version
```

---

## 3. Instalação das Dependências do Projeto

### Opção A — Automática no Windows (`setup.ps1`)
Na raiz do repositório `learning-platform`, execute no PowerShell:

```powershell
.\Instruções Geração de Videos\setup.ps1
```

Se o Windows bloquear a execução do script `.ps1`, rode apenas para esta sessão:
```powershell
Set-ExecutionPolicy -Scope Process Bypass
& ".\Instruções Geração de Videos\setup.ps1"
```

O `setup.ps1` faz automaticamente:
1. Valida `node`, `ffmpeg`, `ffprobe`, `python` e `Google Chrome`.
2. Instala o **HyperFrames CLI** globalmente (`npm.cmd install -g hyperframes`).
3. Instala as bibliotecas Python (`edge-tts`, `google-genai`, `python-dotenv`, `kokoro-onnx`, `soundfile`).
4. Baixa e instala o modelo local **Parakeet ASR** (`hyperframes.cmd models install parakeet`) usado para alinhar cada palavra em português (`audio/*.words.json`).
5. Cria o arquivo `.env` na raiz do repositório caso ainda não exista.
6. Executa `hyperframes.cmd doctor` para diagnosticar o ambiente.

### Opção B — Manual (Windows, macOS ou Linux)
```bash
# 1. Instalar HyperFrames CLI globalmente
npm install -g hyperframes

# 2. Instalar dependências Python
python -m pip install --upgrade edge-tts google-genai python-dotenv kokoro-onnx soundfile

# 3. Instalar modelo local Parakeet (transcrição em português)
hyperframes models install parakeet

# 4. Verificar diagnóstico do ambiente
hyperframes doctor
```
*(No Windows PowerShell, se `npm` ou `hyperframes` der erro de assinatura de script `.ps1`, substitua por `npm.cmd`, `npx.cmd` e `hyperframes.cmd`.)*

---

## 4. Configuração da Chave Gemini (`.env`) e Escolha de Voz

### Passo 1: Criar sua chave no Google AI Studio
1. Acesse [https://aistudio.google.com/apikey](https://aistudio.google.com/apikey) com sua conta Google.
2. Clique em **Create API key** e copie a chave gerada.

### Passo 2: Configurar o `.env` na raiz do repositório
Se o `setup.ps1` ainda não criou o `.env` na raiz do `learning-platform`, copie o modelo:

```powershell
Copy-Item "Instruções Geração de Videos\.env.example" ".env"
```

Abra o arquivo `.env` na raiz e cole sua chave:
```env
GEMINI_API_KEY=AIzaSy...SUA_CHAVE_AQUI
```

> **Segurança:** o arquivo `.env` **já está listado no `.gitignore`** do repositório. **Nunca** remova essa regra nem suba sua chave no Git.

### Passo 3: Qual provedor de voz usar?

| Provedor (`--provider`) | Voz e Modelo | Custo / Cota | Quando usar |
| :--- | :--- | :--- | :--- |
| **`gemini`** *(padrão oficial)* | **`Charon`** (`gemini-3.8-flash-tts`), `lang: "pt"` | Usa cota da sua `GEMINI_API_KEY` (Free Tier: ~10 req/dia). Com `--batch-size 5`, **1 aula completa consome apenas ~4–5 requisições**. | **Versão final / publicação.** Mantém o timbre oficial da série AEDS 2 com `style` fixo. |
| **`edge`** *(gratuito/ilimitado)* | **`pt-BR-AntonioNeural`** (`python -m edge_tts`) | **100% gratuito e sem limite diário.** | **Rascunhos, validação de ritmo, testes rápidos** ou quando bater a cota diária do Gemini. |

> **Consistência de timbre no Gemini:** o script `gerar-avatar-live.mjs` trava automaticamente o `style` oficial da série (`"Tom acolhedor, energético e didático de professor brasileiro, ritmo natural e claro."`). Se atingir `HTTP 429` no meio de uma aula, **os lotes já concluídos ficam salvos** e a próxima execução retoma do ponto exato via cache.

---

## 5. Configuração da IDE e Skills que Devem Ser Utilizadas

Para a IA gerar o `aula-narrada.md` exatamente no padrão da **Versão 3** (sem inventar layouts inexistentes, respeitando limites de tela, pronúncia e `beats[]`), configure sua IDE com as *skills* e documentos corretos.

### 5.1. Onde instalar a Skill do Projeto (`aeds2-video`) e as Skills do HyperFrames

| IDE / Ferramenta | Como configurar |
| :--- | :--- |
| **Antigravity** *(recomendado)* | 1. Abra a pasta `learning-platform` como workspace.<br>2. Copie `Instruções Geração de Videos/skills/aeds2-video` para `.agents/skills/aeds2-video` (local no projeto, ou `~/.gemini/antigravity/skills/aeds2-video` globalmente — **não** commite `.agents/` na branch se não for combinado pelo time).<br>3. Para instalar/atualizar as *skills* oficiais do HyperFrames, rode `npx.cmd hyperframes skills update`.<br>4. No chat, mencione `@Instruções Geração de Videos/modelo-teste-slide.md` e `/aeds2-video`. |
| **Claude Code** | 1. Copie `Instruções Geração de Videos/skills/aeds2-video` para `.claude/skills/aeds2-video/` (ou `~/.claude/skills/aeds2-video/`).<br>2. Use `/aeds2-video` e peça para ler `Instruções Geração de Videos/modelo-teste-slide.md` antes de escrever o `aula-narrada.md`. |
| **Cursor** | 1. Copie `Instruções Geração de Videos/skills/aeds2-video/SKILL.md` para `.cursor/rules/aeds2-video.mdc` (ou referencie com `@modelo-teste-slide.md` e `@SKILL.md` no Composer/Chat). |
| **VS Code (Copilot / Chat)** | 1. Anexe os arquivos `Instruções Geração de Videos/modelo-teste-slide.md`, `Instruções Geração de Videos/skills/aeds2-video/SKILL.md` e o exemplo `content/trilha-teste/topicos/fila-lista-pilha/aula-narrada.md` diretamente no contexto do chat. |

### 5.2. Quais Skills utilizar e quando usar cada uma

| Skill / Documento | Obrigatória na V3? | Papel no fluxo |
| :--- | :---: | :--- |
| **`Instruções Geração de Videos/modelo-teste-slide.md`** | **Sim (principal)** | Define os **6 módulos**, regras de **Slide × Vídeo**, limites de caracteres/linhas, estrutura do JSON ` ```aula-narrada `, `card`, `beats[]`, `"pausa": true` e tabela de pronúncia. |
| **`/aeds2-video`** (`skills/aeds2-video/SKILL.md`) | **Sim** | Define o padrão da série **AEDS 2**: nível superior, código em **C**, voz `Charon` com `style` único, poses do boneco (`wave`, `point`, `think`, `rest`) e regras pedagógicas. |
| **`/hyperframes`** e **`/hyperframes-cli`** | Para vídeos MP4 / diagnóstico | Contrato de renderização HTML/GSAP (`window.__timelines`, `data-start`) e comandos `hyperframes doctor`, `transcribe`, `check`, `render`. Necessária para entender o Parakeet e caso gere algum clipe `.mp4` 9:16 ou aula 16:9 completa. |
| **`/media-use`** | Opcional (áudio/mídia extra) | Regras de áudio, BGM (`Lyria`), SFX e transcrição caso decida produzir também vídeos MP4 no HyperFrames. |

> **Nota sobre o Pipeline de 3 Agentes (`roteirista-aeds2`, `produtor-aeds2`, `revisor-aeds2`):**
> Para gerar **vídeos contínuos MP4 16:9 (~8 min, 11 etapas)** no projeto HyperFrames separado (`minha-serie`), usa-se esse pipeline de 3 agentes. Já aqui na `learning-platform` (**Versão 3 — Modelo Teste Slide**), o objetivo é gerar o arquivo `aula-narrada.md` + `audio/*.mp3` + `audio/*.words.json` + SVGs em `img/` seguindo `modelo-teste-slide.md` + `/aeds2-video`.

---

## 6. Passo a Passo para Gerar uma Nova Aula (Versão 3)

### Passo 1 — Conferir sua branch e preparar a pasta do tópico
Garanta que você está atualizado na branch combinada (ex.: `feature/criando-modelo-slide`) ou crie sua sub-branch a partir dela:

```bash
git status
git pull origin feature/criando-modelo-slide
```

Crie a pasta do novo tópico dentro da trilha desejada (ex.: `content/aeds-ii/topicos/<slug>/` ou `content/trilha-teste/topicos/<slug>/` para testes):

```text
content/<trilha>/topicos/<slug>/
├── aula-narrada.md
├── audio/            (será preenchido automaticamente pelo script)
└── img/              (coloque aqui diagramas .svg/.png usados nos slides "diagrama")
```

---

### Passo 2 — Gerar o `aula-narrada.md` com IA (Prompt Padrão V3)

Peça à IA na sua IDE (Antigravity, Claude Code, Cursor ou VS Code) anexando/citando:
1. O arquivo teórico fonte do tópico (ex.: `content/aeds-ii/topicos/<slug>.md`).
2. `Instruções Geração de Videos/modelo-teste-slide.md`.
3. `Instruções Geração de Videos/skills/aeds2-video/SKILL.md`.
4. O exemplo de referência `content/trilha-teste/topicos/fila-lista-pilha/aula-narrada.md`.

**Prompt pronto para copiar e colar:**

```text
Leia integralmente:
1. `Instruções Geração de Videos/modelo-teste-slide.md`
2. `Instruções Geração de Videos/skills/aeds2-video/SKILL.md`
3. O exemplo de referência da Versão 3 em `content/trilha-teste/topicos/fila-lista-pilha/aula-narrada.md`
4. O material teórico do tópico em `<CAMINHO_DO_MD_TEORICO>`

Com base nisso, gere o arquivo `content/<TRILHA>/topicos/<SLUG>/aula-narrada.md` (e eventuais diagramas SVG limpos em `content/<TRILHA>/topicos/<SLUG>/img/`) seguindo rigorosamente o padrão Versão 3 (Modelo Teste Slide + Arquitetura A):
- Disciplina: AEDS 2 (nunca escrever "AED 2"). Na fala (`speech`), escrever "AEDS dois", "nul", "ó de ene", números por extenso etc.
- Público: Ensino Superior (graduação), com rigor técnico e código oficial em linguagem C.
- Percorra os 6 Módulos Oficiais na ordem (alvo: 18 a 24 slides), respeitando todos os limites de `js/renderer.js` (`title` <= 7 palavras, `body` <= 120 chars, `codigo` <= 14 linhas x 60 colunas, `tabela`/`comparativo` <= 5x4).
- O vídeo (`speech`) EXPLICA o porquê e guia o aluno pelo slide; nunca lê o slide palavra por palavra.
- Cada clipe deve ter duração alvo de ~20 a 30s (`avatarLive: true`), `card` (título + 2 a 4 tags) e `beats[]` (3 a 5 beats com `t`, `pose` em `wave|point|think|rest`, `text`, `nota`, `item` e `linhas` quando o layout for `codigo`, `tabela` ou `comparativo`).
- Inclua pelo menos 1 atividade interativa no Módulo 6 (`quiz`, `ordenar`, `associar` ou `simulador`) usando 2 clipes com `"pausa": true` no Clipe 1 e explicação comentada no Clipe 2 + `motivoClipeExtra`.
- Entregue o arquivo `aula-narrada.md` contendo APENAS um único bloco ```aula-narrada com JSON válido em UTF-8 sem BOM.
```

---

### Passo 3 — Checkpoint de Revisão Humana (Antes de Gerar Áudio!)

**Nunca gere áudio no Gemini antes de revisar o `aula-narrada.md`.** Confira rapidamente:
- [ ] O arquivo começa com ```` ```aula-narrada ```` e termina com ```` ``` ````, sem texto fora do bloco e com JSON válido.
- [ ] Todos os códigos estão em **C**, fiéis à teoria, com no máximo **14 linhas e 60 colunas**.
- [ ] As falas (`speech`) estão naturais em português do Brasil, sem colchetes tipo `[pausa]`, e símbolos foram escritos por extenso (`"AEDS dois"`, `"nul"`, `"seta"`).
- [ ] Os caminhos em `"layout": "diagrama"` (`"figura": "img/arquivo.svg"`) correspondem a arquivos reais dentro de `content/<trilha>/topicos/<slug>/img/`.

---

### Passo 4 — Simular (`--dry-run`) e Gerar Áudios + Timestamps

Rode os comandos abaixo **a partir da raiz do repositório `learning-platform`**.

#### 4.1. Simulação sem gastar cota (`--dry-run`)
Sempre rode primeiro para conferir quantos clipes e quantos lotes serão gerados:
```powershell
node "Instruções Geração de Videos/scripts/gerar-avatar-live.mjs" `
  --input "content/<trilha>/topicos/<slug>/aula-narrada.md" `
  --provider gemini `
  --dry-run
```

#### 4.2. Opção 1 — Rascunho gratuito e ilimitado (`--provider edge`)
Ideal para validar ritmo, duração dos slides, lip-sync e `beats[]` sem gastar cota do Gemini:
```powershell
node "Instruções Geração de Videos/scripts/gerar-avatar-live.mjs" `
  --input "content/<trilha>/topicos/<slug>/aula-narrada.md" `
  --provider edge `
  --update-md
```

#### 4.3. Opção 2 — Versão oficial com voz `Charon` (`--provider gemini`)
Gera até **5 clipes por requisição** (máx. `180s` por lote), recorta via **Parakeet + FFmpeg**, cria os `.mp3` + `.words.json` e atualiza o `aula-narrada.md`:
```powershell
node "Instruções Geração de Videos/scripts/gerar-avatar-live.mjs" `
  --input "content/<trilha>/topicos/<slug>/aula-narrada.md" `
  --provider gemini `
  --batch-size 5 `
  --max-batch-seconds 180 `
  --max-requests 8 `
  --update-md
```

> **Retomada automática:** se bater o limite diário (`HTTP 429`) ou `--max-requests`, os clipes já gerados permanecem salvos em `audio/`. Na próxima execução do mesmo comando, o script pula os clipes em cache e gera apenas os faltantes.

#### 4.4. Regenerar apenas 1 slide ou clipe que você editou
Se você ajustou a fala do slide 6 (ou do clipe `s06-c1`), não precisa regenerar a aula inteira:
```powershell
node "Instruções Geração de Videos/scripts/gerar-avatar-live.mjs" `
  --input "content/<trilha>/topicos/<slug>/aula-narrada.md" `
  --provider gemini `
  --slides 6 `
  --force `
  --update-md
```
*(Também é possível filtrar por clipe específico com `--clips s06-c1,s06-c2`.)*

---

### Passo 5 — Ajuste fino dos `beats[]` com os timestamps reais do Parakeet

Depois que `gerar-avatar-live.mjs --update-md` terminar, cada clipe terá seu arquivo `audio/sNN-cN.words.json` com o segundo exato (`start` e `end`) de cada palavra falada.

Peça à IA (ou ajuste manualmente):
> *"Leia os arquivos `audio/*.words.json` de `content/<trilha>/topicos/<slug>/` e ajuste os timestamps `t` de `beats[]` em `aula-narrada.md` para alinhar exatamente com o início de cada frase/ideia correspondente."*

Isso garante que o destaque das linhas de código (`linhas`), a tag acesa (`item`) e a pose (`wave`, `point`, `think`, `rest`) mudem na hora exata da fala.

---

### Passo 6 — Registrar a Aula no Catálogo (`topicos.json`)

Abra o catálogo da trilha (`content/aeds-ii/topicos.json` ou `content/trilha-teste/topicos.json`) e cadastre a aula:

**Caso A — Novo tópico próprio na trilha (como na `trilha-teste`):**
```json
{
  "id": "meu-topico-v3",
  "title": "Título do Tópico (Modelo Teste Slide)",
  "summary": "Resumo objetivo do conteúdo e número de slides.",
  "file": "meu-topico-v3/aula-narrada.md"
}
```

**Caso B — Vincular a um tópico teórico já existente em `aeds-ii/topicos.json`:**
```json
{
  "id": "arvore-trie",
  "title": "Árvore Trie",
  "summary": "Árvore de prefixos: inserção, busca, remoção, complexidade e variações.",
  "file": "arvore-trie/arvore-trie.md",
  "narratedLesson": "arvore-trie/aula-narrada.md"
}
```

---

### Passo 7 — Testar no Navegador (Obrigatório via Servidor HTTP)

> **Atenção:** nunca abra `index.html` ou `topico.html` por `file://` — o navegador bloqueia o carregamento dos arquivos `.md`, `.json` e `.words.json` por CORS.

Suba um servidor HTTP local na raiz do `learning-platform`:
```powershell
python -m http.server 8000
```
*(Ou use `npx.cmd serve . -l 8000` / extensão **Live Server** do VS Code na porta `5500`.)*

Acesse no navegador:
- `http://localhost:8000/trilha.html?trilha=trilha-teste` (ou a trilha onde você cadastrou)
- `http://localhost:8000/topico.html?trilha=<trilha>&id=<id-do-topico>`

**O que conferir no player:**
1. Alternar entre **modo claro e modo escuro** (o avatar SVG transparente deve se adaptar bem aos dois).
2. Dar **Play** e verificar: sincronia da boca, troca de poses (`wave`, `point`, `think`, `rest`), troca do card inferior e destaque das linhas de código/tabela (`linhas`).
3. Testar o slide interativo com `"pausa": true` (o player deve pausar no fim do Clipe 1 aguardando a resposta do aluno e liberar o Clipe 2 ao responder).
4. Conferir se todos os diagramas `img/*.svg` carregam sem erro `404`.

---

### Passo 8 — Subir suas alterações para o Git

Antes de commitar, verifique se **não há `.env`** nem arquivos temporários no `git status`:

```bash
git status
```

Adicione apenas os arquivos da sua aula e do catálogo e faça o commit + push:
```bash
git add content/<trilha>/topicos/<slug>/ content/<trilha>/topicos.json
git commit -m "feat: adiciona aula narrada v3 de <nome-do-topico>"
git push origin <sua-branch>
```

---

## 7. Referência Rápida: 6 Módulos, Layouts Suportados e Pronúncia

### 7.1. Os 6 Módulos Oficiais (`modelo-teste-slide.md`)

1. **Módulo 1 — Contextualização e Introdução** (`2–3 slides` · `gancho`, `abertura`)
2. **Módulo 2 — Fundamentação Teórica e Conceitual** (`3–5 slides` · `definicao`, `conceito`, `mito-realidade`, `tabela`/`comparativo`)
3. **Módulo 3 — Arquitetura e Organização da Estrutura** (`3–4 slides` · `diagrama`, `comparativo`/`conceito`, `erroComum`)
4. **Módulo 4 — Funcionamento e Lógica dos Algoritmos** (`3–5 slides` · `conceito`, `processo`, `codigo` pseudocódigo / `diagrama`, casos de borda)
5. **Módulo 5 — Implementação e Desenvolvimento Técnico** (`3–5 slides` · `codigo` em **C**, `erroComum` defensivo)
6. **Módulo 6 — Demonstração Prática Progressiva** (`4–6 slides` · `exemplo-resolvido`, `diagrama`/`tabela` de trace, atividade interativa `ordenar`/`quiz`/`associar`/`simulador` com `"pausa": true`)
*(Opcional no fechamento se estiver no material-fonte: complexidade, aplicações reais, comparação entre abordagens, `checkpoint` e `recap`.)*

### 7.2. Todos os Layouts suportados pelo Player (`js/renderer.js`)

| `layout` | Campos principais em `visual` | Uso típico |
| :--- | :--- | :--- |
| `gancho` | `cenario`, `palpite` (opcional), `objetivos[]` | Abertura motivadora (Módulo 1) |
| `abertura` | `topicos[]` | Lista de objetivos (até 4 itens) |
| `previo` | `perguntas[]` (`opcoes`, `correta`) | Checagem de pré-requisitos |
| `definicao` | `termo`, `definicao`, `exemplo`, `contraexemplo` | Definição formal rigorosa |
| `conceito` | `pontos[]` (ou `topicos[]`) | Propriedades, invariantes e regras |
| `diagrama` | `figura` (`"img/nome.svg"`), `legenda` | Visualizações SVG/PNG |
| `comparativo` / `tabela` | `colunas[]`, `linhas[][]` (≤ 5×4) | Tabelas e matrizes (suporta `beats[].linhas`) |
| `processo` | `etapas[]` (`{ titulo, detalhe, resultado }`) | Passos lógicos de um algoritmo |
| `codigo` | `linguagem` (`"c"`), `trecho`, `explicacao` | Código em C ≤ 14×60 (suporta `beats[].linhas`) |
| `mito-realidade` | `afirmacao`, `mito` (`true`/`false`), `dica`, `explicacao` | Quebrar equívocos clássicos |
| `exemplo-resolvido` | `problema`, `passos[]`, `resultado` | Trace guiado passo a passo |
| `caso-real` | `sistema`, `situacao`, `pergunta`, `reflexao` | Estudo de caso em sistemas reais |
| `aplicacao` | `itens[]` (`{ nome, detalhe }`) | Cenários reais de utilização |
| `quiz` | `pergunta`, `opcoes[]`, `correta`, `dica`, `explicacao` | Múltipla escolha interativa |
| `ordenar` | `pergunta`, `itens[]` (na ordem correta) | Aluno ordena os chips |
| `associar` | `pergunta`, `pares[][]` (`[esq, dir, explicacao]`) | Ligar pares conceito ↔ definição |
| `simulador` | `parametros[]`, `saidas[]` (com `formula`), `pergunta` | Sliders interativos de complexidade |
| `checkpoint` | `itens[]` | Autoavaliação de confiança |
| `recap` | `cartoes[]` (`{ frente, verso }`) ou `pontos[]` | Flashcards / síntese final |
| `referencias` | `itens[]` (`{ autor, titulo, detalhe }`) | Referências bibliográficas |

**Campos extras opcionais em qualquer slide:** `erroComum`, `glossario`, `aprofundamento`, `conexao: { texto }`.

### 7.3. Guia Rápido de Pronúncia (`speech`)

| No Slide | Escreva na fala (`speech`) |
| :--- | :--- |
| `AEDS 2` | `AEDS dois` |
| `NULL` | `nul` |
| `O(1)` / `O(n)` / `O(n log n)` | `ó de um` / `ó de ene` / `ó de ene log de ene` |
| `LIFO` / `FIFO` | `laifo` / `faifo` |
| `->` | `seta` |
| `Trie` | `trai` |
| Números inteiros | Por extenso (`zero`, `dois`, `vinte e seis`) |

---

## 8. Checklist de Validação e Solução de Problemas

### Checklist Pré-Entrega
- [ ] Apenas 1 bloco ` ```aula-narrada ` com JSON válido (UTF-8 sem BOM).
- [ ] Cobre os **6 módulos oficiais** na ordem e respeita limites de linhas/colunas.
- [ ] Disciplina escrita como **AEDS 2** (nunca `AED 2`) e códigos oficiais em **C**.
- [ ] Todos os `audio/sNN-cN.mp3` e `audio/sNN-cN.words.json` existem e estão vinculados no `.md`.
- [ ] Testado localmente via HTTP (`localhost:8000`) nos modos claro e escuro.
- [ ] Arquivo `.env` **não** aparece no `git status`.

### Solução de Problemas Comuns (Troubleshooting)

1. **`npm` ou `hyperframes` bloqueado no PowerShell ("execução de scripts desabilitada")**
   - Use sempre `npm.cmd`, `npx.cmd` e `hyperframes.cmd` no PowerShell, ou rode pelo `cmd`.
2. **`node`, `ffmpeg` ou `ffprobe` não reconhecido após instalar**
   - Feche e reabra a IDE/terminal depois de instalar via `winget`. Se persistir, confira as Variáveis de Ambiente (`PATH`) do Windows.
3. **`GEMINI_API_KEY não configurada`**
   - Garanta que o arquivo se chama exatamente `.env` (sem `.txt` no final) na raiz de `learning-platform`, contendo `GEMINI_API_KEY=...`.
4. **`HTTP 429` (cota atingida no Gemini)**
   - O progresso dos lotes já concluídos está salvo em `audio/`. Você pode aguardar o reset da cota e rodar exatamente o mesmo comando depois (ele pula o cache) ou finalizar rascunhos com `--provider edge`.
5. **Parakeet falha com erro de modelo não encontrado**
   - Rode `hyperframes.cmd models install parakeet` e depois `hyperframes.cmd doctor`.
6. **Player em branco / erro ao abrir no navegador**
   - Você provavelmente abriu o HTML via `file://`. Sirva a pasta com `python -m http.server 8000` e abra `http://localhost:8000/...`.
7. **Erro `JSON.parse` ao rodar `gerar-avatar-live.mjs`**
   - Verifique se há vírgula sobrando no final de listas/objetos ou texto fora do bloco ` ```aula-narrada `, e salve o arquivo em **UTF-8 sem BOM**.
