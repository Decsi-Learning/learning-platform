# Produzir aulas narradas V3

Este é o fluxo de produção de aulas narradas do repositório `learning-platform`. O padrão é único: slides do player, avatar 2D em SVG animado ao vivo, áudio por clipe e timestamps de palavras. Não gere vídeos MP4, prompts ou roteiros para Google Flow.

Se esta for sua primeira aula, siga primeiro o [passo a passo do zero](../docs/guia-geracao-aula-narrada.md). Esta página reúne as referências e os detalhes de instalação e execução do gerador.

## Documentos e exemplo

- [Guia geral de aulas narradas](../docs/guia-geracao-aula-narrada.md): formato V3, fluxo de trabalho e checklist.
- [Modelo pedagógico de AEDS 2](modelo-teste-slide.md): seis módulos recomendados, layouts, pronúncia e exemplos JSON.
- [Exemplo V3 de Introdução a AEDS I](../content/aeds-i/topicos/introducao-aeds-i/aula-narrada.md): referência geral para estrutura, divisão dos clipes, avatar, cards e beats.
- [Exemplo V3 de AEDS 2](../content/trilha-teste/topicos/fila-lista-pilha/aula-narrada.md): referência para os seis módulos de AEDS 2.
- [Skill de AEDS 2](skills/aeds2-video/SKILL.md): regras da série para assistentes de código.

## Arquivos por tópico

```text
content/<trilha>/topicos/<slug>/
├── aula-narrada.md
├── audio/
│   ├── s01-c1.mp3
│   └── s01-c1.words.json
└── img/                 # diagramas usados pelos slides, quando houver
```

O catálogo preserva o Markdown de estudo em `file` e referencia a apresentação em `narratedLesson`:

```json
{
  "id": "meu-topico",
  "title": "Meu tópico",
  "summary": "Resumo do conteúdo.",
  "file": "meu-topico.md",
  "narratedLesson": "meu-topico/aula-narrada.md"
}
```

Quando o tópico agrupa várias páginas em `pages`, coloque `narratedLesson` no objeto da página que corresponde à aula. O player exibirá essa apresentação junto ao conteúdo daquela página.

## Requisitos de geração

O gerador requer Node.js 22 ou mais novo, Python 3.12 ou mais novo, FFmpeg e FFprobe. O HyperFrames CLI é usado como interface para instalar e executar o modelo Parakeet de reconhecimento de fala; não é usado para montar vídeos. Google Chrome não é necessário para o padrão V3.

### Windows

Na raiz do repositório, execute:

```powershell
.\Instruções Geração de Videos\setup.ps1
```

O script instala o HyperFrames CLI, as dependências Python necessárias ao áudio e o modelo Parakeet. Se o PowerShell bloquear scripts, use `npm.cmd`, `npx.cmd` e `hyperframes.cmd` nos comandos indicados pelo próprio terminal.

### macOS ou Linux

Instale Node.js 22+, Python 3.12+, FFmpeg e FFprobe pelo gerenciador de pacotes do sistema. Depois:

```sh
npm install -g hyperframes
python3 -m pip install --upgrade edge-tts kokoro-onnx soundfile
hyperframes models install parakeet
hyperframes doctor
```

No Windows, o script `setup.ps1` é a opção automatizada. Feche e reabra o terminal depois de instalar ferramentas do sistema para atualizar o `PATH`.

## Voz padrão

O padrão oficial de áudio é Edge TTS com a voz `pt-BR-AntonioNeural`, usada em todos os clipes da aula. Não é necessária chave de API nem configuração de `.env` para gerar áudio. A disponibilidade e as condições do serviço Edge podem mudar; confira os áudios gerados antes de publicar.

## Fluxo de trabalho

1. Leia o Markdown do tópico e o guia geral. Para AEDS 2, consulte também `modelo-teste-slide.md`.
2. Escreva `aula-narrada.md` como um único bloco `aula-narrada`, com JSON válido. Defina `config.arquitetura` como `avatarLive` e cada clipe narrado com `avatarLive: true`, `speech`, `card` e `beats[]`.
3. Revise conteúdo, fala, layouts e imagens antes de gerar áudio.
4. Faça uma simulação sem gerar arquivos:

   ```sh
   node "Instruções Geração de Videos/scripts/gerar-avatar-live.mjs" \
     --input "content/<trilha>/topicos/<slug>/aula-narrada.md" \
     --provider edge \
     --dry-run
   ```

5. Gere áudio e timestamps para os clipes pendentes:

   ```sh
   node "Instruções Geração de Videos/scripts/gerar-avatar-live.mjs" \
     --input "content/<trilha>/topicos/<slug>/aula-narrada.md" \
     --provider edge \
     --update-md
   ```

   Para regenerar um slide, acrescente `--slides 6 --force`; para clipes específicos, use `--clips s06-c1,s06-c2 --force`. O cache permite continuar lotes pendentes em uma execução posterior. `--update-md` atualiza os caminhos de áudio, timestamps e durações no arquivo da aula.

6. Ouça os áudios. Os timestamps gerados são um alinhamento automático inicial; confira os cortes e ajuste `beats[].t` para acompanhar a fala real.
7. Sirva o repositório por HTTP e confira a aula em modo claro e escuro. Teste navegação, áudio, avatar, poses, cards, destaques, imagens e atividades com pausa.
8. Verifique `git status` e confirme que arquivos temporários e chaves de outros serviços não serão adicionados.

Exemplo de servidor local e páginas:

```sh
python3 -m http.server 8000
```

Abra `http://localhost:8000/trilha.html?trilha=<trilha>` e a página do tópico correspondente. Não use `file://`, pois o navegador precisa carregar os arquivos Markdown, MP3 e JSON por HTTP.

## Revisão final

- [ ] Um único bloco `aula-narrada` com JSON válido e UTF-8 sem BOM.
- [ ] `config.arquitetura: "avatarLive"`; clipes com áudio usam `avatarLive: true`.
- [ ] Cada clipe usa fala clara, card e beats coerentes com a duração real.
- [ ] Os arquivos `.mp3`, `.words.json` e imagens referenciados existem.
- [ ] A aula permanece vinculada por `narratedLesson`; o Markdown de estudo continua em `file`.
- [ ] Áudio, interatividade, avatar e temas foram conferidos no player.
- [ ] Nenhum segredo ou arquivo temporário foi incluído.
