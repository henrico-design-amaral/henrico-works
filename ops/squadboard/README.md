# Squad Board Live Telemetry

## Objetivo

Publicar uma projeção operacional sanitizada do HenricoOPS em `https://henrico.works/squadboard/` sem expor o estado interno bruto.

## Arquitetura

```text
HenricoOPS local state
  -> Publish-SquadTelemetry.ps1
  -> HTTPS POST autenticado
  -> /api/squadboard.php
  -> sanitização/allowlist server-side
  -> state.json persistido no hosting
  -> /squadboard/ consulta a cada 10s
```

## Segurança

O endpoint aceita escrita somente quando `HENRICO_SQUADBOARD_WRITE_TOKEN` estiver configurado no ambiente do servidor Hostinger.

O token nunca deve entrar em Git, Markdown, logs, screenshots ou prompts.

O endpoint remove qualquer campo fora da allowlist pública e rejeita payload com chaves ou padrões associados a segredo, credencial, connection string, private key ou caminhos locais Windows.

O storage persistido fica em `public/api/squadboard-data/state.json`. O diretório contém `.htaccess` com `Require all denied`; o arquivo é lido apenas pelo endpoint PHP.

## Ativação

1. Configurar no ambiente Hostinger:

   `HENRICO_SQUADBOARD_WRITE_TOKEN`

2. Configurar a mesma variável apenas no ambiente local seguro que executa o publisher.

3. Publicar:

```powershell
& ".\ops\squadboard\Publish-SquadTelemetry.ps1"
```

4. Validar:

```text
GET https://henrico.works/api/squadboard.php
GET https://henrico.works/squadboard/
```

## Fallback

Se o endpoint dinâmico não estiver disponível, o browser cai automaticamente para `public/squadboard/state.json` e apresenta `PARTIAL / static fallback`.

Assim a página continua utilizável sem fingir que a telemetria está live.

## Fonte de verdade

O Squad Board não é a fonte de verdade do projeto. Ele é uma projeção humana de Git, CI, QA, Missions e estado HenricoOPS.
