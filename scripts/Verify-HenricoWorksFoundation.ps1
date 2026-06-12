<#
.SYNOPSIS
    Verifica a estrutura de fundacao do projeto henrico-works.

.DESCRIPTION
    Valida que:
    - Diretorios obrigatorios existem
    - Arquivos obrigatorios existem
    - Nenhum arquivo obrigatorio esta vazio
    - Nenhum padrao aparente de token/secret foi versionado
    - Dominio e e-mail estao documentados
    - PROJECT_CONTROL.md presente
    - docs/brand.md presente
    - infra/hostinger/deploy.md presente
    - Git esta inicializado

    Retorna exit code 0 em sucesso, 1 em falha.

.PARAMETER ProjectRoot
    Caminho relativo ou absoluto para a raiz do projeto henrico-works.
    Padrao: resolve automaticamente a partir da localizacao do script.

.EXAMPLE
    .\Verify-HenricoWorksFoundation.ps1
    .\Verify-HenricoWorksFoundation.ps1 -ProjectRoot "C:\path\to\henrico-works"
#>

param(
    [string]$ProjectRoot = ""
)

$ErrorActionPreference = "Continue"

# --- Resolver raiz do projeto ------------------------------------------------

if ([string]::IsNullOrWhiteSpace($ProjectRoot)) {
    $ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
    $ProjectRoot = Split-Path -Parent $ScriptDir
}

$resolved = Resolve-Path -LiteralPath $ProjectRoot -ErrorAction SilentlyContinue
if ($null -eq $resolved) {
    Write-Host "ERRO: Raiz do projeto nao encontrada: $ProjectRoot" -ForegroundColor Red
    exit 1
}
$ProjectRoot = $resolved.Path

Write-Host ""
Write-Host "=== Verify-HenricoWorksFoundation ===" -ForegroundColor Cyan
Write-Host "Raiz: $ProjectRoot"
Write-Host ""

$Errors   = [System.Collections.Generic.List[string]]::new()
$Warnings = [System.Collections.Generic.List[string]]::new()
$Passed   = 0

function Pass {
    param([string]$Message)
    Write-Host "  [OK]    $Message" -ForegroundColor Green
    $script:Passed++
}

function Fail {
    param([string]$Message)
    Write-Host "  [FALHA] $Message" -ForegroundColor Red
    $script:Errors.Add($Message)
}

function Warn {
    param([string]$Message)
    Write-Host "  [AVISO] $Message" -ForegroundColor Yellow
    $script:Warnings.Add($Message)
}

# --- 1. Diretorios obrigatorios ---------------------------------------------

Write-Host "-- 1. Diretorios ----------------------------------------"

$RequiredDirs = @(
    "docs",
    "docs\decisions",
    "infra\hostinger",
    "content\landing",
    "content\portfolio",
    "content\lab",
    "content\systems",
    "content\products",
    "content\notes",
    "public",
    "src",
    "scripts",
    "ops\evidence",
    "ops\releases",
    "ops\qa"
)

foreach ($dir in $RequiredDirs) {
    $Full = Join-Path $ProjectRoot $dir
    if (Test-Path -LiteralPath $Full -PathType Container) {
        Pass "Diretorio: $dir"
    } else {
        Fail "Diretorio ausente: $dir"
    }
}

# --- 2. Arquivos obrigatorios -----------------------------------------------

Write-Host ""
Write-Host "-- 2. Arquivos obrigatorios -----------------------------"

$RequiredFiles = @(
    "README.md",
    "PROJECT_CONTROL.md",
    "CHANGELOG.md",
    ".gitignore",
    "docs\brand.md",
    "docs\information-architecture.md",
    "docs\roadmap.md",
    "docs\content-model.md",
    "docs\decisions\0001-project-foundation.md",
    "infra\hostinger\dns.md",
    "infra\hostinger\deploy.md",
    "infra\hostinger\email.md",
    "infra\hostinger\redirects.md",
    "infra\hostinger\rollback.md",
    "content\landing\v0.1.md",
    "scripts\Initialize-HenricoWorksFoundation.ps1",
    "scripts\Verify-HenricoWorksFoundation.ps1"
)

foreach ($file in $RequiredFiles) {
    $Full = Join-Path $ProjectRoot $file
    if (Test-Path -LiteralPath $Full -PathType Leaf) {
        Pass "Arquivo: $file"
    } else {
        Fail "Arquivo ausente: $file"
    }
}

# --- 3. Arquivos nao vazios --------------------------------------------------

Write-Host ""
Write-Host "-- 3. Conteudo nao vazio --------------------------------"

$CriticalFiles = @(
    "README.md",
    "PROJECT_CONTROL.md",
    "docs\brand.md",
    "infra\hostinger\deploy.md"
)

foreach ($file in $CriticalFiles) {
    $Full = Join-Path $ProjectRoot $file
    if (Test-Path -LiteralPath $Full -PathType Leaf) {
        $Content = Get-Content -LiteralPath $Full -Raw -Encoding UTF8
        if ([string]::IsNullOrWhiteSpace($Content) -or $Content.Trim().Length -lt 20) {
            Fail "Arquivo critico parece vazio ou muito curto: $file"
        } else {
            $len = [int]$Content.Length
            Pass "Conteudo OK: $file ($len chars)"
        }
    }
}

# --- 4. Dominio e e-mail documentados ---------------------------------------

Write-Host ""
Write-Host "-- 4. Dominio e e-mail ----------------------------------"

$FilesToCheck = @("README.md", "PROJECT_CONTROL.md", "docs\brand.md")
$DomainFound  = $false
$EmailFound   = $false

foreach ($file in $FilesToCheck) {
    $Full = Join-Path $ProjectRoot $file
    if (Test-Path -LiteralPath $Full) {
        $Content = Get-Content -LiteralPath $Full -Raw -Encoding UTF8 -ErrorAction SilentlyContinue
        if ($Content -match "henrico\.works")          { $DomainFound = $true }
        if ($Content -match "henrico@henrico\.works")  { $EmailFound  = $true }
    }
}

if ($DomainFound) {
    Pass "Dominio 'henrico.works' documentado"
} else {
    Fail "Dominio 'henrico.works' nao encontrado nos arquivos criticos"
}

if ($EmailFound) {
    Pass "E-mail 'henrico@henrico.works' documentado"
} else {
    Warn "E-mail 'henrico@henrico.works' nao encontrado nos arquivos criticos (verificar infra/hostinger/email.md)"
}

# --- 5. Scan de padroes de secrets ------------------------------------------

Write-Host ""
Write-Host "-- 5. Scan de secrets -----------------------------------"

# Padroes que indicam possivel secret versionado
# Usando -match com strings simples para compatibilidade maxima com PS 5.x
$SecretPatterns = @(
    '(?i)password\s*[:=]\s*\S+',
    '(?i)passwd\s*[:=]\s*\S+',
    '(?i)api.key\s*[:=]\s*[A-Za-z0-9]{16,}',
    '(?i)private.key\s*[:=]',
    'AKIA[A-Z0-9]{16}',
    'ghp_[A-Za-z0-9]{36}',
    'sk-[A-Za-z0-9]{48}'
)

$TextExtensions = @(".md", ".txt", ".json", ".yaml", ".yml", ".ps1", ".js", ".ts", ".html", ".css")

$SecretFound = $false

$AllFiles = Get-ChildItem -LiteralPath $ProjectRoot -Recurse -File -ErrorAction SilentlyContinue |
    Where-Object {
        $Path = $_.FullName
        if ($Path -like "*\node_modules\*" -or $Path -like "*\.git\*" -or $Path -like "*\.astro\*" -or $Path -like "*\dist\*") {
            return $false
        }
        $ext = $_.Extension.ToLowerInvariant()
        $TextExtensions -contains $ext
    }

foreach ($File in $AllFiles) {
    $Content = Get-Content -LiteralPath $File.FullName -Raw -Encoding UTF8 -ErrorAction SilentlyContinue
    if ([string]::IsNullOrWhiteSpace($Content)) { continue }

    foreach ($Pattern in $SecretPatterns) {
        if ($Content -match $Pattern) {
            $RelPath = $File.FullName.Replace($ProjectRoot, "").TrimStart("\")
            Fail "Possivel secret encontrado em: $RelPath"
            $SecretFound = $true
            break
        }
    }
}

if (-not $SecretFound) {
    Pass "Nenhum padrao de secret detectado nos arquivos de texto"
}

# --- 6. Git inicializado -----------------------------------------------------

Write-Host ""
Write-Host "-- 6. Git -----------------------------------------------"

Push-Location $ProjectRoot

try {
    $gitCheck = git rev-parse --is-inside-work-tree 2>&1
    if ($LASTEXITCODE -eq 0) {
        Pass "Repositorio Git inicializado"

        $Branch = (git branch --show-current 2>&1)
        if ($null -ne $Branch -and $Branch.ToString().Trim().Length -gt 0) {
            Pass "Branch ativa: $($Branch.ToString().Trim())"
        } else {
            Warn "Branch nao determinada (nenhum commit ainda?)"
        }

        $Remote = (git remote 2>&1)
        if ($null -ne $Remote -and $Remote.ToString().Trim().Length -gt 0) {
            Pass "Remoto configurado: $($Remote.ToString().Trim())"
        } else {
            Warn "Nenhum remoto Git configurado -- registrar proximo passo: criar repositorio GitHub henrico-works"
        }
    } else {
        Fail "Repositorio Git nao inicializado"
    }
} catch {
    Fail "Erro ao verificar Git: $($_.Exception.Message)"
} finally {
    Pop-Location
}

# --- Resultado final ---------------------------------------------------------

Write-Host ""
Write-Host "========================================================"

if ($Errors.Count -eq 0) {
    Write-Host ""
    Write-Host "  VALIDACAO: PASSOU" -ForegroundColor Green
    Write-Host "  Checks passados: $Passed" -ForegroundColor Green
    if ($Warnings.Count -gt 0) {
        Write-Host "  Avisos: $($Warnings.Count)" -ForegroundColor Yellow
        foreach ($w in $Warnings) {
            Write-Host "    -> $w" -ForegroundColor Yellow
        }
    }
    Write-Host ""
    exit 0
} else {
    Write-Host ""
    Write-Host "  VALIDACAO: FALHOU" -ForegroundColor Red
    Write-Host "  Checks passados: $Passed" -ForegroundColor Green
    Write-Host "  Erros encontrados: $($Errors.Count)" -ForegroundColor Red
    foreach ($e in $Errors) {
        Write-Host "    x $e" -ForegroundColor Red
    }
    if ($Warnings.Count -gt 0) {
        Write-Host "  Avisos: $($Warnings.Count)" -ForegroundColor Yellow
        foreach ($w in $Warnings) {
            Write-Host "    -> $w" -ForegroundColor Yellow
        }
    }
    Write-Host ""
    exit 1
}
