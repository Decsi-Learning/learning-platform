---
name: aeds2-video
description: Regras da série de aulas narradas de AEDS 2 no formato V3 da learning-platform, com slides, áudio e avatar 2D em SVG ao vivo. Leia ao criar ou regenerar uma aula narrada de AEDS 2.
---

# AEDS 2 — Aulas narradas V3

Use esta skill somente para produzir aulas narradas dentro do repositório `learning-platform`. O padrão é o V3: slides estruturados no player, narração em áudio e avatar 2D em SVG animado ao vivo. Não produza clipes MP4, prompts para Google Flow, composições HyperFrames nem roteiros de vídeo longo.

Antes de começar, leia:

1. `docs/guia-geracao-aula-narrada.md`;
2. `Instruções Geração de Videos/modelo-teste-slide.md`;
3. o Markdown-fonte do tópico;
4. como exemplo de implementação, `content/aeds-i/topicos/introducao-aeds-i/aula-narrada.md`.

## Conteúdo

- Disciplina: escreva **AEDS 2**; na fala, use **AEDS dois**.
- Público: graduação. Preserve precisão técnica e explique termos sem superficializar.
- Linguagem dos exemplos de código: **C** (ANSI C/C99+, `struct`, ponteiros, alocação dinâmica e `FILE *` quando pertinente ao tópico).
- Use o Markdown do tópico como fonte. Não invente conteúdo para completar uma sequência fixa.
- Para AEDS 2, organize o conteúdo pelos seis módulos descritos em `modelo-teste-slide.md`, na medida em que forem adequados ao tópico. Pule subitens irrelevantes; mantenha a progressão pedagógica.
- O slide sintetiza; `speech` explica relações, escolhas e consequências sem ler o conteúdo da tela palavra por palavra.

## Voz e performance

- Voz padrão de publicação: Edge TTS, voz `pt-BR-AntonioNeural`.
- Use essa mesma voz em todos os clipes da aula; ouça os arquivos para revisar pronúncia, ritmo e cortes.
- Escreva fala natural em português brasileiro. Pronuncie símbolos, siglas e números de forma legível; use a tabela de pronúncia do modelo.
- Use `avatarLive: true`, `card` e `beats[]` em cada clipe. Os beats acompanham as mudanças de ideia, com poses `wave`, `point`, `think` ou `rest`, timestamps crescentes e `item` válido para `card.itens`.
- Use `linhas` para destacar trechos em layouts `codigo`, `tabela` e `comparativo` quando ajudar a acompanhar a explicação.
- Evite alongar a fala para atingir uma duração fixa. A aula de Introdução a AEDS I é a referência prática de ritmo e divisão de clipes.

## Produção e revisão

1. Escreva ou atualize `aula-narrada.md` com um único bloco `aula-narrada` e JSON válido.
2. Revise o roteiro e os caminhos de imagens antes de gerar áudio.
3. Simule e gere áudio pelo script `Instruções Geração de Videos/scripts/gerar-avatar-live.mjs`, conforme o README do fluxo.
4. Ouça os arquivos gerados. Os timestamps do Parakeet são alinhamentos automáticos iniciais; revise os cortes e ajuste `beats[].t` quando necessário.
5. Vincule a aula ao tópico com `narratedLesson`, mantendo o material teórico em `file`.
6. Confira a aula no player local via HTTP, em modo claro e escuro, incluindo avatar, áudio, destaques e atividades pausadas.

Não gere nem sugira artefatos de Google Flow ou MP4 na resposta de entrega.
