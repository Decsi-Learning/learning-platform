---
name: aeds2-video
description: Padrão oficial da série de videoaulas universitárias da disciplina AEDS 2 (Algoritmos e Estruturas de Dados II) no HyperFrames — metodologia em 11 etapas (~8 min), código oficial em C, voz contínua Charon, estúdio dev vivo, boneco 2D atuando com duas mãos, câmera virtual, legendas dinâmicas e mixagem BGM/SFX. Leia antes de gerar ou editar qualquer episódio da trilha.
---

# Série AEDS 2 — Padrão de Produção de Vídeo (Ensino Superior)

Antes de escrever ou editar composições, leia também `/hyperframes` (contrato de renderização), `/hyperframes-cli`, `docs/formato-didatico.md` e `roteiros/README.md`.

## 1. Escopo, Público e Linguagem Oficial
- **Disciplina:** **AEDS 2 (Algoritmos e Estruturas de Dados II)** — **nunca** escrever "AED 2".
- **Público:** Estudantes de Graduação (Ensino Superior). Manter rigor técnico, clareza didática e representações visuais fiéis; nunca tornar superficial.
- **Linguagem oficial dos códigos:** **C** (ANSI C / C99+, `struct`, ponteiros, `FILE *`, `fread`, `fwrite`, `fseek`).
- **Duração inicial padrão:** **~8 minutos (`~480s`)**, expansível conforme o conteúdo.
- **Fonte teórica:** arquivo Markdown em `docs/fonte-teorica/<topico>.md` (cobrindo teoria, códigos em C, aplicações e exemplos práticos; complementos externos permitidos com tag `[Complemento externo]`).
- **Metodologia obrigatória em 11 etapas (`docs/formato-didatico.md`):**
  1. Contextualização e motivação
  2. Objetivos de aprendizagem
  3. Fundamentação conceitual
  4. Funcionamento e características
  5. Desenvolvimento técnico
  6. Exemplos práticos resolvidos
  7. Análise de desempenho
  8. Aplicações e cenários de utilização
  9. Comparações entre abordagens
  10. Exercícios de aprendizagem
  11. Síntese do conteúdo

## 2. Pipeline de 3 Agentes e Checkpoint Humano
- Plugin do projeto em `.agents/plugins/aeds2-producao/` (agentes também espelhados em `.claude/agents/`):
  1. **`roteirista-aeds2`**: lê `docs/fonte-teorica/<topico>.md` + `docs/formato-didatico.md`, escreve `roteiros/<slug>.md` com as 11 etapas e **para para aprovação humana**.
  2. **`produtor-aeds2`**: lê o roteiro aprovado, gera narração e monta cenas modulares HTML/SVG/GSAP + legendas + BGM/SFX.
  3. **`revisor-aeds2`**: audita com `hyperframes check --json`, snapshots visuais das 11 etapas, `ffprobe` e `hyperframes audio --json`.

## 3. Narração, Transcrição e Mixagem (Regras Obrigatórias)
- **Voz principal:** Gemini TTS (`gemini-3.8-flash-tts`), voz **`Charon`**, `lang: "pt"`.
- **Regra de consistência de timbre:** gerar todos os blocos do episódio com **um único `style` fixo**:
  `"Tom acolhedor, energético e didático de professor brasileiro, ritmo natural e claro."`
  **Nunca** alterar o `style` entre blocos da mesma aula.
- **Alternativa gratuita / sem cota:** Edge Neural TTS (`pt-BR-AntonioNeural` via `python -m edge_tts`).
- **Timestamps para sincronia e legendas:** Parakeet local (`hyperframes transcribe <wav> -e parakeet -l pt --json` ou via `audio.mjs`).
- **Mixagem padrão no `index.html`:**
  - Voz (`#voice-*`): `data-track-index="3"`, `data-volume="1"`
  - BGM (`#bgm-main`, usando `assets/bgm/track.wav`): `data-track-index="4"`, `data-volume="0.13"`, `data-fade-in="0.8"`, `data-fade-out="2.0"`
  - SFX (`#sfx-*`, usando `assets/sfx/*.mp3`): `data-track-index="5"`, `data-volume="0.28"` a `"0.32"`, disparados `~0.04s` após o evento visual e sem sobreposição na mesma trilha.

## 4. Direção de Arte, Estúdio, Personagem 2D e Câmera
- **Formato padrão:** `1920×1080` (`16:9`), `30 fps`, fontes `Inter` e `JetBrains Mono`, todo texto legível `>= 28px` (incluindo blocos curtos de código em **C**, 8–12 linhas por painel).
- **Paleta oficial:** fundo `#0D1324` → `#16203A`, painéis `rgba(11, 18, 36, 0.92)`, destaque/bordas `#FACC15` (amarelo), ciano `#38BDF8`, sucesso `#22C55E`.
- **Cenário vivo:** estante com livros e mini-servidor com LEDs piscando, janela noturna com nuvens em movimento, mesa de madeira no primeiro plano (`y = 835..1080`), notebook, caneca com vapor animado e projetor holográfico sob o painel.
- **Personagem 2D padrão (sentado atrás da mesa em `x ≈ 1440`):**
  - Inspirado no avatar masculino de barba aparada e camisa polo preta.
  - Atuação por poses dedicadas em SVG (`#arm-wave`, `#arm-point`, `#arm-think`, `#arm-rest`), respiração suave, piscadas a cada `3.0s`, movimento de olhar para o painel e **5 formatos de boca** (`m-smile`, `m-teeth`, `m-a`, `m-o`, `m-e`) guiados pelos timestamps do Parakeet.
  - **Regra SVG/GSAP:** nunca usar `transform="translate(...)"` estático em um grupo animado pelo GSAP; desenhar no `viewBox` raiz e animar com `svgOrigin` explícito no pivô da articulação. Nunca usar `tl.set(..., 0)` para estado oculto inicial (`gsap.set(...)` fora da timeline).
- **Câmera virtual (`#camera-rig`):** zoom/pan suaves acompanhando painéis/códigos em C e retorno para `scale: 1` na síntese.
- **Legendas dinâmicas (`aeds2-captions`):** centralizadas no topo (`y = 26..158px`), blocos de 2–4 palavras em `Inter 900` (`50px`) com contorno escuro e palavras-chave em `#FACC15`.

## 5. Regras para Vídeos Longos (~8 minutos ou mais)
1. Dividir o episódio em blocos/capítulos modulares (~40–60s por subcomposição em `compositions/`) com áudios por bloco (`assets/voice/<slug>-01.wav`, …) e no máximo `3` `.clip` por arquivo.
2. Usar `npm.cmd run render:draft` (`24 fps`, `draft`) para revisar ritmo/cortes antes do `npm.cmd run render:final` (`delivery`, `--browser-timeout 300`).

## 6. Templates e Assets da Biblioteca
- Templates de referência:
  - `templates/index.template.html`
  - `templates/aeds2-studio-scene.template.html`
  - `templates/aeds2-captions.template.html`
  - `templates/audio_request.template.json`
- Assets compartilhados da série:
  - Trilha BGM: `assets/bgm/track.wav`
  - Efeitos sonoros: `assets/sfx/` (`pop.mp3`, `whoosh-short.mp3`, `whoosh.mp3`, `click-soft.mp3`, `ping.mp3`, `sparkle.mp3`, `chime.mp3`)
