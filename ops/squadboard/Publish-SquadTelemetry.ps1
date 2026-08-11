[CmdletBinding()]
param(
    [string]$HenricoOpsRoot = (Join-Path $env:USERPROFILE "HenricoOps"),
    [string]$Endpoint = "https://henrico.works/api/squadboard.php",
    [string]$SourceState,
    [switch]$DryRun
)

$ErrorActionPreference = "Stop"
Set-StrictMode -Version Latest

if (-not $SourceState) {
    $SourceState = Join-Path $HenricoOpsRoot "capabilities\creative-systems\ops-squad-board\ops-squad-state.live.json"
}

if (-not (Test-Path -LiteralPath $SourceState)) {
    throw "HenricoOPS Squad state not found: $SourceState"
}

function Get-Text {
    param($Value, [int]$Max = 500)
    if ($null -eq $Value) { return $null }
    $Text = [string]$Value
    if ([string]::IsNullOrWhiteSpace($Text)) { return $null }
    if ($Text.Length -gt $Max) { return $Text.Substring(0, $Max) }
    return $Text
}

function Convert-Status {
    param($Status)
    $Allowed = @("QUEUED","ACTIVE","LOOPING","VERIFYING","WAITING","HUMAN_GATE","BLOCKED","DONE","IDLE","OFFLINE")
    $Value = ([string]$Status).ToUpperInvariant()
    if ($Allowed -contains $Value) { return $Value }
    return "IDLE"
}

$Raw = Get-Content -LiteralPath $SourceState -Raw -Encoding UTF8
$State = $Raw | ConvertFrom-Json

if ($State.schema -ne "henricoops.ops-squad.state.v0.2") {
    throw "Unsupported local Squad schema: $($State.schema)"
}

$AgentById = @{}
foreach ($Agent in @($State.agents)) {
    $AgentById[$Agent.id] = $Agent
}

$Missions = @()
$Flow = @()
foreach ($Mission in @($State.missions)) {
    $Tasks = @($Mission.tasks)
    $Done = @($Tasks | Where-Object { (Convert-Status $_.status) -eq "DONE" }).Count
    $Progress = if ($Tasks.Count -gt 0) { [math]::Round(($Done / $Tasks.Count) * 100) } else { 0 }

    $Missions += [ordered]@{
        id = Get-Text $Mission.id 120
        project = Get-Text $Mission.project 120
        goal = Get-Text $Mission.goal 500
        phase = Get-Text $Mission.phase 160
        status = Convert-Status $Mission.status
        currentTask = Get-Text $Mission.currentTask 500
        nextAction = Get-Text $Mission.nextAction 500
        progress = [int]$Progress
        leadAgent = Get-Text $Mission.leadAgent 120
    }

    foreach ($Task in $Tasks) {
        $Flow += [ordered]@{
            label = "$(Get-Text $Mission.project 80) / $(Get-Text $Task.label 180)"
            status = Convert-Status $Task.status
        }
    }
}

$Agents = @()
foreach ($Agent in @($State.agents)) {
    if ((Convert-Status $Agent.status) -eq "OFFLINE") { continue }
    $Agents += [ordered]@{
        id = Get-Text $Agent.id 120
        name = Get-Text $Agent.name 120
        role = Get-Text $Agent.role 160
        executor = Get-Text $Agent.executor 160
        status = Convert-Status $Agent.status
        missionId = Get-Text $Agent.missionId 120
        task = Get-Text $Agent.task 500
        avatar = Get-Text $Agent.avatarSymbol 8
    }
}

$Attention = @()
foreach ($Mission in @($State.missions)) {
    if ((Convert-Status $Mission.status) -eq "HUMAN_GATE" -or -not [string]::IsNullOrWhiteSpace([string]$Mission.humanAttention)) {
        $Attention += [ordered]@{
            project = Get-Text $Mission.project 120
            message = Get-Text $Mission.humanAttention 500
        }
    }
}

$Events = @()
foreach ($Event in @($State.events | Select-Object -First 60)) {
    $Events += [ordered]@{
        at = Get-Text $Event.at 80
        type = Get-Text $Event.type 20
        message = Get-Text $Event.message 600
    }
}

$Health = @(
    [ordered]@{ label = "HenricoOPS state"; status = "ok"; value = "connected" },
    [ordered]@{ label = "Squad telemetry"; status = "ok"; value = "publishing" }
)

$Public = [ordered]@{
    schema = "henricoops.public-squad.v0.1"
    updatedAt = [DateTimeOffset]::Now.ToString("o")
    sync = [ordered]@{ mode = "HenricoOPS live bridge"; status = "LIVE" }
    missions = $Missions
    agents = $Agents
    flow = $Flow
    health = $Health
    humanAttention = $Attention
    events = $Events
}

$Json = $Public | ConvertTo-Json -Depth 30

if ($DryRun) {
    $Json
    return
}

$Token = [Environment]::GetEnvironmentVariable("HENRICO_SQUADBOARD_WRITE_TOKEN")
if ([string]::IsNullOrWhiteSpace($Token)) {
    throw "HENRICO_SQUADBOARD_WRITE_TOKEN is not configured in the current environment."
}

$Headers = @{ Authorization = "Bearer $Token" }
$Response = Invoke-RestMethod -Method Post -Uri $Endpoint -Headers $Headers -ContentType "application/json; charset=utf-8" -Body ([Text.Encoding]::UTF8.GetBytes($Json))

Write-Host "[Certo] Squad telemetry published." -ForegroundColor Green
Write-Host "Endpoint : $Endpoint"
Write-Host "Updated  : $($Response.updatedAt)"
Write-Host "Missions : $(@($Response.missions).Count)"
Write-Host "Agents   : $(@($Response.agents).Count)"
