<#
.SYNOPSIS
    Inicializa a estrutura de fundação do projeto henrico-works.

.DESCRIPTION
    Script declarativo e idempotente.
    Cria diretórios e arquivos placeholder que ainda não existem.
    Não sobrescreve arquivos existentes.
    Não versionado para conter segredos ou credenciais.

.PARAMETER ProjectRoot
    Caminho relativo ou absoluto para a raiz do projeto henrico-works.
    Padrão: resolve automaticamente a partir da localização do script.

.EXAMPLE
    .\Initialize-HenricoWorksFoundation.ps1
    .\Initialize-HenricoWorksFoundation.ps1 -ProjectRoot "C:\path\to\henrico-works"
#>

param(
    [string]$ProjectRoot = ""
)

$ErrorActionPreference = "Stop"

# ─── Resolver raiz do projeto ────────────────────────────────────────────────

if ([string]::IsNullOrWhiteSpace($ProjectRoot)) {
    # Script está em henrico-works/scripts/ — subir um nível
    $ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
    $ProjectRoot = Split-Path -Parent $ScriptDir
}

$ProjectRoot = (Resolve-Path -LiteralPath $ProjectRoot).Path

Write-Host ""
Write-Host "=== Initialize-HenricoWorksFoundation ===" -ForegroundColor Cyan
Write-Host "Raiz do projeto: $ProjectRoot"
Write-Host ""

# ─── Funções auxiliares ───────────────────────────────────────────────────────

function Ensure-Directory {
    param([string]$RelPath)
    $Full = Join-Path $ProjectRoot $RelPath
    if (!(Test-Path -LiteralPath $Full)) {
        New-Item -ItemType Directory -Force -Path $Full | Out-Null
        Write-Host "  [CRIADO] $RelPath/" -ForegroundColor Green
    } else {
        Write-Host "  [OK]     $RelPath/" -ForegroundColor DarkGray
    }
}

function Ensure-File {
    param(
        [string]$RelPath,
        [string]$Content = ""
    )
    $Full = Join-Path $ProjectRoot $RelPath
    if (!(Test-Path -LiteralPath $Full)) {
        $Dir = Split-Path -Parent $Full
        if (!(Test-Path -LiteralPath $Dir)) {
            New-Item -ItemType Directory -Force -Path $Dir | Out-Null
        }
        $utf8NoBom = New-Object System.Text.UTF8Encoding($false)
        [System.IO.File]::WriteAllText($Full, $Content, $utf8NoBom)
        Write-Host "  [CRIADO] $RelPath" -ForegroundColor Green
    } else {
        Write-Host "  [OK]     $RelPath" -ForegroundColor DarkGray
    }
}

# ─── Estrutura de diretórios ──────────────────────────────────────────────────

Write-Host "── Diretórios ─────────────────────────────"

$Directories = @(
    "docs",
    "docs\decisions",
    "infra",
    "infra\hostinger",
    "content",
    "content\landing",
    "content\portfolio",
    "content\lab",
    "content\systems",
    "content\products",
    "content\notes",
    "public",
    "src",
    "scripts",
    "ops",
    "ops\evidence",
    "ops\releases",
    "ops\qa"
)

foreach ($dir in $Directories) {
    Ensure-Directory -RelPath $dir
}

# ─── Arquivos obrigatórios (placeholder se ausente) ───────────────────────────

Write-Host ""
Write-Host "── Arquivos obrigatórios ─────────────────"

# Arquivos que já devem ter sido criados com conteúdo real.
# O script apenas verifica e cria placeholders para os ausentes.

$RequiredFiles = @(
    @{ Path = "README.md";                          Placeholder = "# henrico-works`n`nProjeto: henrico.works`n" },
    @{ Path = "PROJECT_CONTROL.md";                 Placeholder = "# PROJECT_CONTROL — henrico-works`n`nEstado atual: foundation`n" },
    @{ Path = "CHANGELOG.md";                       Placeholder = "# CHANGELOG — henrico-works`n`n## [Unreleased]`n" },
    @{ Path = ".gitignore";                         Placeholder = "node_modules/`n.env`n.env.*`ndist/`nbuild/`n" },
    @{ Path = "docs\brand.md";                      Placeholder = "# Brand — henrico.works`n`nNome oficial: henrico.works`n" },
    @{ Path = "docs\information-architecture.md";   Placeholder = "# Information Architecture — henrico.works`n" },
    @{ Path = "docs\roadmap.md";                    Placeholder = "# Roadmap — henrico.works`n" },
    @{ Path = "docs\content-model.md";              Placeholder = "# Content Model — henrico.works`n" },
    @{ Path = "docs\decisions\0001-project-foundation.md"; Placeholder = "# ADR 0001 — Project Foundation`n" },
    @{ Path = "infra\hostinger\dns.md";             Placeholder = "# DNS — henrico.works`n`nDomínio principal: henrico.works`n" },
    @{ Path = "infra\hostinger\deploy.md";          Placeholder = "# Deploy — henrico.works`n`nHospedagem: Hostinger`n" },
    @{ Path = "infra\hostinger\email.md";           Placeholder = "# Email — henrico.works`n`nE-mail público: henrico@henrico.works`n" },
    @{ Path = "infra\hostinger\redirects.md";       Placeholder = "# Redirects — henrico.works`n" },
    @{ Path = "infra\hostinger\rollback.md";        Placeholder = "# Rollback — henrico.works`n" },
    @{ Path = "content\landing\v0.1.md";            Placeholder = "# Landing v0.1 — henrico.works`n`nStatus: temporário (Hostinger/Kodee)`n" }
)

foreach ($file in $RequiredFiles) {
    Ensure-File -RelPath $file.Path -Content $file.Placeholder
}

# ─── Git init (se necessário) ─────────────────────────────────────────────────

Write-Host ""
Write-Host "── Git ───────────────────────────────────"

Push-Location $ProjectRoot

try {
    git rev-parse --is-inside-work-tree *>$null
    if ($LASTEXITCODE -eq 0) {
        Write-Host "  [OK]     Repositório Git já inicializado." -ForegroundColor DarkGray
    } else {
        git init
        Write-Host "  [INIT]   Git inicializado." -ForegroundColor Green
    }
} catch {
    git init
    Write-Host "  [INIT]   Git inicializado." -ForegroundColor Green
} finally {
    Pop-Location
}

# ─── Conclusão ────────────────────────────────────────────────────────────────

Write-Host ""
Write-Host "=== Fundação inicializada com sucesso ===" -ForegroundColor Green
Write-Host ""
Write-Host "Próximos passos:"
Write-Host "  1. Execute Verify-HenricoWorksFoundation.ps1 para validar"
Write-Host "  2. Faça o commit inicial via protocolo hcommit"
Write-Host "  3. Crie o repositório GitHub henrico-works e configure o remoto"
Write-Host ""
