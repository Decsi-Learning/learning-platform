# Do tópico escrito à aula narrada V3

Este passo a passo é para quem já tem o conteúdo textual de um tópico e nunca criou uma aula narrada. Você não precisa conhecer o formato dos slides nem escrever o JSON à mão: a IA prepara os arquivos seguindo este guia e os exemplos do projeto.

## O que será produzido

Uma aula V3 combina slides interativos do player com um avatar 2D em SVG que se movimenta enquanto a narração toca. Para cada fala, o projeto guarda um áudio e um arquivo com os tempos aproximados de cada palavra.

```text
content/<trilha>/topicos/<slug>/
├── aula-narrada.md       # slides, falas e configuração do avatar
├── audio/                # MP3s e tempos reconhecidos automaticamente
└── img/                  # diagramas da aula, se forem necessários
```

O Markdown original continua sendo o material de estudo. A apresentação é um complemento e será ligada ao mesmo tópico pelo catálogo.

## Passo 1 — Encontre o tópico que já está escrito

Na pasta `content/`, localize o Markdown do conteúdo que servirá de fonte. Anote:

- **trilha:** por exemplo, `aeds-i` ou `aeds-ii`;
- **arquivo-fonte:** por exemplo, `content/aeds-i/topicos/introducao-aeds-i.md`;
- **id do tópico no catálogo:** por exemplo, `introducao-aeds-i` em `content/aeds-i/topicos.json`.

Como exemplo, o arquivo-fonte `content/aeds-i/topicos/introducao-aeds-i.md` gera a apresentação `content/aeds-i/topicos/introducao-aeds-i/aula-narrada.md`: o Markdown de estudo fica onde já está, e a aula ganha sua própria pasta para áudio e imagens.

Não reescreva nem mova o conteúdo de estudo para criar a aula. Se o tópico ainda não estiver no catálogo, peça à IA para mostrar a entrada que pretende adicionar e preservar os demais tópicos.

## Passo 2 — Prepare o computador (somente na primeira vez)

Para gerar os áudios finais, o computador precisa de Node.js 22+, Python 3.12+, FFmpeg e FFprobe. O Parakeet, usado para reconhecer as palavras e seus tempos, é instalado pelo HyperFrames CLI. O Chrome não é necessário.

No Windows, instale primeiro as ferramentas que faltam (se `winget` estiver disponível):

```powershell
winget install --id OpenJS.NodeJS.LTS
winget install --id Python.Python.3.12
winget install --id Gyan.FFmpeg
```

Feche e reabra o terminal. Depois, na raiz do projeto, execute:

```powershell
& ".\Instruções Geração de Videos\setup.ps1"
```

Se o PowerShell bloquear a execução, permita scripts apenas nessa janela e execute novamente:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
& ".\Instruções Geração de Videos\setup.ps1"
```

No macOS, instale o Homebrew se ainda não o tiver e rode:

```sh
brew install node python@3.12 ffmpeg
```

No Linux, instale Python 3.12, FFmpeg e FFprobe pelo gerenciador da distribuição e Node.js 22+ pelo método recomendado para ela. Depois, no macOS ou Linux, instale as ferramentas de transcrição:

```sh
npm install -g hyperframes
python3 -m pip install --upgrade edge-tts kokoro-onnx soundfile
hyperframes models install parakeet
```

Confira se as ferramentas estão disponíveis:

```sh
node --version
python3 --version
ffmpeg -version
ffprobe -version
hyperframes doctor
```

O roteiro completo de instalação está em [Instruções Geração de Videos](../Instruções%20Geração%20de%20Videos/README.md). Se já fez a instalação neste computador, pule este passo.

## Passo 3 — Defina a voz da aula

O padrão oficial de áudio é Edge TTS com a voz `pt-BR-AntonioNeural`. Não é necessário criar chave de API nem configurar `.env` para gerar os áudios. Use a mesma voz em todos os clipes da aula e escute o resultado para conferir pronúncia, ritmo e cortes.

## Passo 4 — Peça à IA para criar o roteiro V3

Abra o repositório na ferramenta de IA que você usa. Dê à IA o caminho do tópico-fonte e peça que leia integralmente o guia e o exemplo V3. Se a ferramenta consegue editar os arquivos do repositório, peça que salve a aula no caminho indicado. Se ela só responde no chat, anexe o Markdown-fonte, este guia e a aula de referência; depois crie `aula-narrada.md` no caminho indicado e cole a resposta completa da IA.

Copie e adapte este pedido:

```text
Quero criar uma aula narrada V3 para o tópico cujo conteúdo está em:
<CAMINHO_DO_ARQUIVO_FONTE>

Antes de escrever, leia integralmente:
1. docs/guia-geracao-aula-narrada.md
2. content/aeds-i/topicos/introducao-aeds-i/aula-narrada.md
3. o Markdown-fonte indicado acima

Crie a aula em:
content/<TRILHA>/topicos/<SLUG>/aula-narrada.md

Siga o padrão V3 do projeto: slides do player, config.arquitetura="avatarLive", avatarLive=true em cada clipe, falas naturais, card e beats. Use apenas layouts e campos suportados pelo player. Crie diagramas em img/ somente quando ajudarem a explicar o conteúdo.

Preserve o Markdown-fonte e a estrutura existente do catálogo. Se o tópico já estiver cadastrado, mantenha file e acrescente narratedLesson apontando para <SLUG>/aula-narrada.md. Se não estiver, mostre a nova entrada de catálogo sem remover nenhuma existente.

Primeiro escreva o roteiro e faça uma revisão editorial e estrutural. Não gere áudio nesta etapa. Ao terminar, informe quais arquivos criou e aponte qualquer decisão ou lacuna que eu precise revisar.
```

Substitua os campos entre `< >` pelos caminhos reais. Para AEDS II, inclua também `Instruções Geração de Videos/modelo-teste-slide.md` entre os arquivos que a IA deve ler; ele recomenda uma progressão em seis módulos para essa disciplina. Para outras trilhas, siga a estrutura que melhor ensina o tópico, como no exemplo de AEDS I.

## Passo 5 — Revise e aprove o roteiro antes do áudio

Abra `aula-narrada.md` e confira com a IA:

1. **Conteúdo:** os conceitos, exemplos e código correspondem ao tópico-fonte? A aula explica o que o aluno precisa aprender sem acrescentar fatos sem apoio?
2. **Sequência:** a explicação vai do contexto aos conceitos, exemplos e aplicação ou verificação, no ritmo adequado ao assunto?
3. **Slides:** títulos e textos são curtos? Código, tabelas e diagramas estão legíveis? As imagens citadas existem em `img/`?
4. **Falas:** soam naturais em português e complementam o slide? Siglas, símbolos e números estão escritos de um jeito que a voz pronuncia bem?
5. **V3:** o JSON está dentro de um único bloco `aula-narrada`, `config.arquitetura` é `avatarLive` e cada clipe narrado tem `avatarLive: true`, `card` e `beats[]`?

Peça à IA para corrigir o roteiro até ficar pronto. **Só depois de você aprovar o conteúdo, passe à geração de áudio.**

## Passo 6 — Faça uma simulação

Abra um terminal na raiz do repositório e troque o caminho de exemplo pelo caminho real da aula:

```sh
node "Instruções Geração de Videos/scripts/gerar-avatar-live.mjs" --input "content/<trilha>/topicos/<slug>/aula-narrada.md" --provider edge --dry-run
```

A simulação lista os clipes planejados. Ela não gera arquivos de áudio. Se houver erro, peça à IA para corrigir antes de continuar.

## Passo 7 — Gere os áudios e os tempos das palavras

Quando o roteiro estiver aprovado e a simulação estiver correta, execute:

```sh
node "Instruções Geração de Videos/scripts/gerar-avatar-live.mjs" --input "content/<trilha>/topicos/<slug>/aula-narrada.md" --provider edge --update-md
```

O gerador cria `audio/sNN-cN.mp3` e `audio/sNN-cN.words.json`, e atualiza no Markdown os caminhos e as durações reais. Se a execução parar por cota ou limite de requisições, execute o mesmo comando novamente depois; os clipes já concluídos são reaproveitados.

Para refazer apenas um clipe editado, selecione-o e force a geração, por exemplo:

```sh
node "Instruções Geração de Videos/scripts/gerar-avatar-live.mjs" --input "content/<trilha>/topicos/<slug>/aula-narrada.md" --provider edge --clips s03-c1 --force --update-md
```

## Passo 8 — Ouça e ajuste a sincronização

Ouça os MP3s gerados. O Parakeet estima os tempos das palavras; esses tempos são um ponto de partida, não uma garantia de sincronia perfeita. Confira se os cortes entre clipes acompanham as mudanças de ideia.

Se um card, pose ou destaque mudar fora de hora, peça à IA para ler o `.words.json` daquele clipe e ajustar os valores de `t` no `beats[]`. Depois, ouça novamente o trecho alterado.

## Passo 9 — Confira a aula no site

Na raiz do projeto, inicie um servidor local. Deixe esse terminal aberto durante a conferência; pressione Ctrl+C para pará-lo depois.

```sh
python3 -m http.server 8000
```

Abra `http://localhost:8000/trilha.html?trilha=<trilha>` e selecione o tópico, ou abra diretamente `http://localhost:8000/topico.html?trilha=<trilha>&id=<id-do-topico>`. No Windows, se `python3` não existir, use `python -m http.server 8000`.

Confira a aula em modo claro e escuro. Dê play e verifique a voz, boca e poses do avatar, cards, destaques de código/tabela, atividades com pausa e imagens. Não abra por `file://`; o navegador precisa carregar os arquivos da aula por HTTP.

## Passo 10 — Finalize o vínculo e revise os arquivos

Confirme que a entrada correspondente em `content/<trilha>/topicos.json` aponta para a apresentação em `narratedLesson` e continua apontando o material textual em `file`. Se o catálogo agrupa várias páginas em `pages`, vincule a aula no objeto da página correspondente; para uma aula do tópico inteiro, use o objeto do tópico. Depois confira `git status`: inclua a aula, os MP3s, os arquivos `.words.json`, diagramas e a alteração de catálogo. Não inclua arquivos temporários nem chaves de outros serviços eventualmente usados pelo projeto.

## Checklist final

- [ ] A aula veio do tópico-fonte e foi revisada antes de gerar áudio.
- [ ] O arquivo tem um único bloco `aula-narrada` com JSON válido.
- [ ] A arquitetura é `avatarLive`; os clipes narrados têm áudio, `card` e `beats[]`.
- [ ] MP3s, arquivos `.words.json` e diagramas citados existem.
- [ ] `narratedLesson` aponta para a aula e `file` preserva o texto de estudo.
- [ ] Os áudios foram ouvidos e a aula foi conferida no player por HTTP.
- [ ] Arquivos temporários e chaves de outros serviços não serão enviados ao Git.
