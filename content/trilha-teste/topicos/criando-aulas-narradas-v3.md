## Objetivo

Uma aula narrada transforma o conteúdo de um tópico em uma sequência de slides explicados por áudio. Na plataforma, o padrão usado é o **V3**: o player mostra os slides e anima um avatar 2D em SVG enquanto cada fala toca. Os áudios ficam separados por clipe, e arquivos de palavras ajudam a sincronizar os destaques da tela com a narração.

Ao terminar este tópico, você saberá preparar o computador, configurar a voz, criar o roteiro da aula com ajuda de uma IA, gerar os áudios e conferir o resultado no site.

## O que é uma aula V3

Uma aula V3 tem três partes que trabalham juntas:

1. **Slides:** resumem definições, exemplos, código, tabelas e diagramas.
2. **Narração:** explica o raciocínio e conecta as ideias. Ela complementa o slide em vez de apenas ler o texto que já está na tela.
3. **Avatar ao vivo:** um desenho vetorial em SVG acompanha o áudio com movimentos de boca, poses e cartões de apoio.

O arquivo principal chama-se `aula-narrada.md`. Os áudios e arquivos de palavras ficam em `audio/`; diagramas usados nos slides podem ficar em `img/`.

```text
content/<trilha>/topicos/<slug>/
├── aula-narrada.md
├── audio/
│   ├── s01-c1.mp3
│   └── s01-c1.words.json
└── img/
    └── diagrama.svg
```

O nome do arquivo de áudio indica o slide e o clipe: `s01-c1.mp3` é o primeiro clipe do primeiro slide; `s03-c2.mp3` é o segundo clipe do terceiro slide. O arquivo `.words.json` correspondente contém palavras reconhecidas e seus tempos aproximados.

## Preparar o computador

A preparação completa é necessária apenas uma vez em cada computador. O gerador precisa de Node.js 22 ou mais recente, Python 3.12 ou mais recente, FFmpeg e FFprobe. O HyperFrames CLI fornece o modelo local Parakeet, que reconhece as palavras dos áudios e calcula timestamps. Nesse fluxo, o HyperFrames é usado para transcrição, não para montar os vídeos.

### Windows

Se as ferramentas ainda não estiverem instaladas, abra o PowerShell e instale Node.js, Python e FFmpeg:

```powershell
winget install --id OpenJS.NodeJS.LTS
winget install --id Python.Python.3.12
winget install --id Gyan.FFmpeg
```

Feche e reabra o terminal. Na pasta principal do repositório, rode o setup:

```powershell
& ".\Instruções Geração de Videos\setup.ps1"
```

O script verifica Node.js, Python, FFmpeg e FFprobe; instala o HyperFrames CLI e os pacotes Python usados pelo gerador; baixa o modelo Parakeet; e executa um diagnóstico. O script não instala Node.js, Python ou FFmpeg: instale-os primeiro, como no exemplo acima.

Se o PowerShell bloquear a execução do setup, permita scripts somente na janela atual e tente de novo:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
& ".\Instruções Geração de Videos\setup.ps1"
```

### macOS ou Linux

Instale Node.js 22+, Python 3.12+, FFmpeg e FFprobe pelo método indicado para seu sistema. No macOS com Homebrew, por exemplo:

```sh
brew install node python@3.12 ffmpeg
```

Depois, instale o HyperFrames CLI, as bibliotecas Python e o Parakeet:

```sh
npm install -g hyperframes
python3 -m pip install --upgrade edge-tts kokoro-onnx soundfile
hyperframes models install parakeet
hyperframes doctor
```

Confira as versões e ferramentas:

```sh
node --version
python3 --version
ffmpeg -version
ffprobe -version
```

O Google Chrome não é necessário para produzir aulas V3.

## Voz padrão da aula

O padrão oficial de áudio é Edge TTS com a voz `pt-BR-AntonioNeural`, usada em todos os clipes. Não é necessário criar chave de API nem configurar `.env` para gerar os áudios. Depois da geração, ouça os arquivos e confira pronúncia, ritmo e cortes.

## Criar o roteiro com uma IA

O ponto de partida é o Markdown que já contém o conteúdo do tópico. O material escrito continua sendo a fonte de estudo; a aula narrada é um complemento. Por exemplo, o arquivo-fonte `content/aeds-i/topicos/introducao-aeds-i.md` tem sua apresentação em `content/aeds-i/topicos/introducao-aeds-i/aula-narrada.md`.

Abra o repositório na ferramenta de IA. Peça que ela leia o tópico inteiro, este material e o exemplo V3 `content/aeds-i/topicos/introducao-aeds-i/aula-narrada.md`. Para AEDS II, inclua também `Instruções Geração de Videos/modelo-teste-slide.md`, que descreve uma progressão recomendada para essa disciplina.

Um pedido claro informa à IA:

- qual arquivo é a fonte teórica;
- onde salvar `aula-narrada.md`;
- qual exemplo e guia V3 ler;
- que deve preservar o Markdown original e o restante do catálogo;
- que deve preparar e revisar o roteiro antes de gerar áudio.

Se a IA puder editar o repositório, peça que salve os arquivos diretamente. Se ela só responder no chat, peça o conteúdo completo do arquivo e depois salve-o no caminho indicado.

## Estrutura do roteiro

O arquivo `aula-narrada.md` contém apenas um bloco cercado por três crases com o nome `aula-narrada`; dentro dele há JSON válido. A configuração da aula usa `"arquitetura": "avatarLive"`. Cada clipe de fala tem `"avatarLive": true`, a fala em `speech`, um cartão em `card` e pontos de atuação em `beats`.

Um beat controla um momento da narração. Seu tempo `t` indica quando muda o texto de apoio, a pose do avatar ou o destaque na tela. As poses disponíveis são `wave`, `point`, `think` e `rest`. Quando há tags no cartão, o campo `item` indica qual tag destacar. Um clip de código ou tabela pode usar `linhas` para acompanhar a parte mencionada na fala.

As falas devem ser naturais, corretas e concisas. O slide mostra os elementos para consulta; a narração explica por que são importantes. Não force uma duração igual para todos os clipes: a apresentação V3 de Introdução a AEDS I tem 12 slides, com falas de aproximadamente 9 a 21 segundos.

Use somente layouts e campos que o player reconhece, como `abertura`, `gancho`, `conceito`, `definicao`, `diagrama`, `codigo`, `tabela`, `comparativo`, `processo`, `quiz`, `ordenar`, `associar` e `simulador`. Diagramas citados no JSON precisam existir em `img/`.

## Revisar antes de gerar áudio

Leia o roteiro antes de gerar áudio. Confira se os conceitos vieram do tópico, se a ordem ensina bem, se o código é fiel, se as falas explicam os slides e se todos os layouts e caminhos de imagem estão corretos. Confirme também que o arquivo tem um único bloco `aula-narrada` e JSON válido.

Corrija o roteiro primeiro. Só depois de aprovado, faça a simulação de geração e prossiga para os áudios.

## Simular e gerar os áudios

Abra um terminal na raiz do repositório. A simulação lista quantos clipes estão pendentes e como serão agrupados. Ela não cria áudios nem consome cota:

```sh
node "Instruções Geração de Videos/scripts/gerar-avatar-live.mjs" --input "content/<trilha>/topicos/<slug>/aula-narrada.md" --provider edge --dry-run
```

Se a lista estiver correta e o roteiro aprovado, gere os áudios:

```sh
node "Instruções Geração de Videos/scripts/gerar-avatar-live.mjs" --input "content/<trilha>/topicos/<slug>/aula-narrada.md" --provider edge --update-md
```

O gerador cria um `.mp3` e um `.words.json` para cada clipe, preenche os caminhos nos clipes e atualiza as durações. Clipes prontos são mantidos em cache, então o mesmo comando pode ser executado novamente para continuar após uma interrupção.

Para refazer um clipe cuja fala mudou, selecione o clipe e force sua geração. Por exemplo:

```sh
node "Instruções Geração de Videos/scripts/gerar-avatar-live.mjs" --input "content/<trilha>/topicos/<slug>/aula-narrada.md" --provider edge --clips s03-c1 --force --update-md
```

O Parakeet estima o início e o fim de cada palavra. Ouça os áudios, confira os cortes entre clipes e ajuste `beats[].t` quando a mudança visual não acompanhar a fala.

## Registrar a apresentação e conferir no player

O material textual permanece no campo `file` do tópico. Adicione `narratedLesson` apontando para `aula-narrada.md`. Exemplo:

```json
{
  "id": "meu-topico",
  "title": "Meu tópico",
  "summary": "Resumo do conteúdo do tópico.",
  "file": "meu-topico.md",
  "narratedLesson": "meu-topico/aula-narrada.md"
}
```

Se o tópico já está no catálogo, conserve seu objeto e acrescente apenas o vínculo da aula. Não substitua o arquivo de estudo.

Para conferir o resultado, na raiz do repositório inicie um servidor local:

```sh
python3 -m http.server 8000
```

Deixe o terminal aberto e acesse `http://localhost:8000/trilha.html?trilha=trilha-teste`. Abra o tópico e confira o modo claro e escuro, áudio, avatar, poses, cartões, destaques de código ou tabela, atividades e imagens. Encerre o servidor com Ctrl+C. Não abra as páginas por `file://`, pois o navegador precisa carregar os arquivos da aula por HTTP.

## Checklist

- [ ] O roteiro foi criado com base no tópico-fonte e revisado antes de gerar os áudios.
- [ ] `aula-narrada.md` contém um único bloco `aula-narrada` com JSON válido.
- [ ] A configuração usa `avatarLive` e cada clipe narrado tem `avatarLive: true`.
- [ ] MP3s, arquivos `.words.json` e diagramas referenciados existem.
- [ ] A fala e os beats foram ouvidos e ajustados quando necessário.
- [ ] `narratedLesson` aponta para a apresentação e `file` preserva o tópico escrito.
- [ ] A aula foi conferida no player por HTTP, nos temas claro e escuro.
- [ ] Arquivos temporários e chaves de outros serviços não estão incluídos nas alterações do Git.
