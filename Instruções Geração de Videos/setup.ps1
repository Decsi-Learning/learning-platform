$ErrorActionPreference = 'Stop'

Write-Host "=== Setup de Aulas Narradas V3 ===" -ForegroundColor Cyan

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

if ($missing.Count -gt 0) {
    Write-Host "`nFerramentas pendentes:" -ForegroundColor Yellow
    $missing | ForEach-Object { Write-Host " - $_" -ForegroundColor Yellow }
    Write-Host "Instale os itens acima, reinicie o terminal e execute novamente este script." -ForegroundColor Yellow
    exit 1
}

# 2. Instalar HyperFrames CLI globalmente para usar o transcritor Parakeet
Write-Host "`nInstalando o utilitário de transcrição Parakeet (HyperFrames CLI)..." -ForegroundColor Cyan
& npm.cmd install -g hyperframes

# 3. Instalar dependências Python de TTS e BGM
Write-Host "`nInstalando dependências Python (edge-tts, kokoro-onnx, soundfile)..." -ForegroundColor Cyan
& python -m pip install --upgrade edge-tts kokoro-onnx soundfile

# 4. Instalar modelo local Parakeet (transcrição em português)
Write-Host "`nInstalando modelo local Parakeet (ASR)..." -ForegroundColor Cyan
& hyperframes.cmd models install parakeet

# 5. Rodar diagnóstico final
Write-Host "`nConferindo a instalação do transcritor..." -ForegroundColor Cyan
& hyperframes.cmd doctor

Write-Host "`nSetup finalizado! No PowerShell, prefira usar npm.cmd / npx.cmd / hyperframes.cmd caso scripts .ps1 estejam bloqueados." -ForegroundColor Green
