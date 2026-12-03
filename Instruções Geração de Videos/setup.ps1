$ErrorActionPreference = 'Stop'

Write-Host "=== Setup de Geração de Vídeos AEDS 2 (Versão 3 / HyperFrames) ===" -ForegroundColor Cyan

$scriptDir = $PSScriptRoot
$repoRoot = Split-Path -Parent $scriptDir

# 1. Verificar ferramentas do sistema
$missing = @()
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    $missing += "Node.js 22+ (winget install OpenJS.NodeJS.LTS ou https://nodejs.org/)"
} else {
    Write-Host ("OK Node.js: " + (& node -v)) -ForegroundColor Green
}

if (-not (Get-Command ffmpeg -ErrorAction SilentlyContinue)) {
    $missing += "FFmpeg (winget install Gyan.FFmpeg)"
} else {
    Write-Host ("OK FFmpeg:  " + ((& ffmpeg -version) | Select-Object -First 1)) -ForegroundColor Green
}

if (-not (Get-Command ffprobe -ErrorAction SilentlyContinue)) {
    $missing += "FFprobe (incluído no pacote Gyan.FFmpeg — verifique o PATH)"
} else {
    Write-Host ("OK FFprobe: " + ((& ffprobe -version) | Select-Object -First 1)) -ForegroundColor Green
}

$py = Get-Command python -ErrorAction SilentlyContinue
if (-not $py) {
    $missing += "Python 3.12+ (winget install Python.Python.3.12 ou https://www.python.org/)"
} else {
    Write-Host ("OK Python:  " + (& python --version)) -ForegroundColor Green
}

$chromeFound = (Get-Command chrome -ErrorAction SilentlyContinue) -or
    (Test-Path "$env:ProgramFiles\Google\Chrome\Application\chrome.exe") -or
    (Test-Path "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe") -or
    (Test-Path "$env:LocalAppData\Google\Chrome\Application\chrome.exe")
if (-not $chromeFound) {
    Write-Host "AVISO Google Chrome não detectado nos caminhos padrão (necessário para renders MP4 no HyperFrames)." -ForegroundColor Yellow
} else {
    Write-Host "OK Google Chrome detectado." -ForegroundColor Green
}

if ($missing.Count -gt 0) {
    Write-Host "`nFerramentas pendentes:" -ForegroundColor Yellow
    $missing | ForEach-Object { Write-Host " - $_" -ForegroundColor Yellow }
    Write-Host "Instale os itens acima (também requer Google Chrome), reinicie o terminal e execute novamente este script." -ForegroundColor Yellow
    exit 1
}

# 2. Instalar HyperFrames CLI globalmente
Write-Host "`nInstalando HyperFrames CLI..." -ForegroundColor Cyan
& npm.cmd install -g hyperframes

# 3. Instalar dependências Python de TTS e BGM
Write-Host "`nInstalando dependências Python (edge-tts, google-genai, python-dotenv, kokoro-onnx, soundfile)..." -ForegroundColor Cyan
& python -m pip install --upgrade edge-tts google-genai python-dotenv kokoro-onnx soundfile

# 4. Instalar modelo local Parakeet (transcrição em português)
Write-Host "`nInstalando modelo local Parakeet (ASR)..." -ForegroundColor Cyan
& hyperframes.cmd models install parakeet

# 5. Criar .env na raiz do repositório a partir de .env.example se ainda não existir
$envDest = Join-Path $repoRoot ".env"
$envExample = Join-Path $scriptDir ".env.example"
if (-not (Test-Path $envDest) -and (Test-Path $envExample)) {
    Copy-Item $envExample $envDest
    Write-Host "`nArquivo .env criado na raiz do repositório ($envDest)." -ForegroundColor Yellow
    Write-Host "Preencha sua GEMINI_API_KEY antes de gerar narrações no Gemini. Nunca suba o .env no Git!" -ForegroundColor Yellow
}

# 6. Rodar diagnóstico final
Write-Host "`nExecutando hyperframes doctor..." -ForegroundColor Cyan
& hyperframes.cmd doctor

Write-Host "`nSetup finalizado! No PowerShell, prefira usar npm.cmd / npx.cmd / hyperframes.cmd caso scripts .ps1 estejam bloqueados." -ForegroundColor Green
