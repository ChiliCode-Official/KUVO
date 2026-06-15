# KUVO — Script de push a GitHub Pages
# Ejecutar desde: C:\Users\lrodr\Downloads\KUVO\Spylt-awward-clone-main\
# Requiere Git instalado

$gitPath = "C:\Program Files\Git\bin\git.exe"
$repoUrl = "https://github.com/ChiliCode-Official/KUVO.git"
$projectDir = "C:\Users\lrodr\Downloads\KUVO\Spylt-awward-clone-main"

Set-Location $projectDir

Write-Host "=== KUVO — Push a GitHub Pages ===" -ForegroundColor Cyan

# Configurar Git si no está configurado
& $gitPath config --global user.email "kuvo@luxury.com" 2>$null
& $gitPath config --global user.name "KUVO" 2>$null

# Inicializar repo si no existe
if (-not (Test-Path ".git")) {
    Write-Host "Inicializando repositorio Git..." -ForegroundColor Yellow
    & $gitPath init
    & $gitPath remote add origin $repoUrl
} else {
    Write-Host "Repo Git ya existe" -ForegroundColor Green
    # Asegurar que el remote es correcto
    & $gitPath remote set-url origin $repoUrl 2>$null
}

# Asegurar que estamos en main
& $gitPath checkout -b main 2>$null

# Stage todo (node_modules está en .gitignore — no se sube)
Write-Host "Agregando archivos..." -ForegroundColor Yellow
& $gitPath add .

# Ver qué se va a commitear
Write-Host "`nArchivos a commitear:" -ForegroundColor Yellow
& $gitPath status --short

# Commit
Write-Host "`nHaciendo commit..." -ForegroundColor Yellow
& $gitPath commit -m "🚀 KUVO Luxury Landing Page — Awwwards UX Clone"

# Push
Write-Host "`nHaciendo push a GitHub..." -ForegroundColor Yellow
& $gitPath push -u origin main --force

Write-Host "`n✅ KUVO subido a GitHub!" -ForegroundColor Green
Write-Host "   URL: https://chilicode-official.github.io/KUVO/" -ForegroundColor White
