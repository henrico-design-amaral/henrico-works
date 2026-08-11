<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('Pragma: no-cache');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: no-referrer');

const PUBLIC_SCHEMA = 'henricoops.public-squad.v0.1';
const MAX_BODY_BYTES = 131072;

$method = strtoupper($_SERVER['REQUEST_METHOD'] ?? 'GET');
$stateDir = __DIR__ . '/squadboard-data';
$statePath = $stateDir . '/state.json';
$fallbackPath = dirname(__DIR__) . '/squadboard/state.json';

function respond(int $status, array $payload): never {
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
    exit;
}

function text_or_null(mixed $value, int $max = 400): ?string {
    if (!is_string($value)) return null;
    $value = trim($value);
    if ($value === '') return null;
    return mb_substr($value, 0, $max);
}

function safe_status(mixed $value): string {
    $allowed = ['QUEUED','ACTIVE','LOOPING','VERIFYING','WAITING','HUMAN_GATE','BLOCKED','DONE','IDLE','OFFLINE'];
    $status = strtoupper((string)$value);
    return in_array($status, $allowed, true) ? $status : 'IDLE';
}

function safe_progress(mixed $value): int {
    if (!is_numeric($value)) return 0;
    return max(0, min(100, (int)round((float)$value)));
}

function reject_sensitive_strings(mixed $value): void {
    if (is_array($value)) {
        foreach ($value as $key => $child) {
            $keyText = strtolower((string)$key);
            if (preg_match('/password|passwd|secret|token|private.?key|service.?role|connection.?string|api.?key/', $keyText)) {
                respond(422, ['error' => 'sensitive_field_rejected']);
            }
            reject_sensitive_strings($child);
        }
        return;
    }

    if (!is_string($value)) return;

    $patterns = [
        '/[A-Za-z]:\\\\Users\\\\/i',
        '/postgres(?:ql)?:\/\//i',
        '/mysql:\/\//i',
        '/gh[pousr]_[A-Za-z0-9_]{20,}/',
        '/sk-[A-Za-z0-9_-]{20,}/',
        '/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/'
    ];

    foreach ($patterns as $pattern) {
        if (preg_match($pattern, $value)) {
            respond(422, ['error' => 'sensitive_content_rejected']);
        }
    }
}

function sanitize_state(array $input): array {
    reject_sensitive_strings($input);

    if (($input['schema'] ?? null) !== PUBLIC_SCHEMA) {
        respond(422, ['error' => 'unsupported_schema']);
    }

    $missions = [];
    foreach (($input['missions'] ?? []) as $mission) {
        if (!is_array($mission)) continue;
        $missions[] = [
            'id' => text_or_null($mission['id'] ?? null, 120) ?? 'mission',
            'project' => text_or_null($mission['project'] ?? null, 120) ?? 'Project',
            'goal' => text_or_null($mission['goal'] ?? null, 500) ?? '',
            'phase' => text_or_null($mission['phase'] ?? null, 160) ?? '',
            'status' => safe_status($mission['status'] ?? null),
            'currentTask' => text_or_null($mission['currentTask'] ?? null, 500),
            'nextAction' => text_or_null($mission['nextAction'] ?? null, 500),
            'progress' => safe_progress($mission['progress'] ?? 0),
            'leadAgent' => text_or_null($mission['leadAgent'] ?? null, 120),
        ];
    }

    $agents = [];
    foreach (($input['agents'] ?? []) as $agent) {
        if (!is_array($agent)) continue;
        $agents[] = [
            'id' => text_or_null($agent['id'] ?? null, 120) ?? 'agent',
            'name' => text_or_null($agent['name'] ?? null, 120) ?? 'Agent',
            'role' => text_or_null($agent['role'] ?? null, 160) ?? '',
            'executor' => text_or_null($agent['executor'] ?? null, 160),
            'status' => safe_status($agent['status'] ?? null),
            'missionId' => text_or_null($agent['missionId'] ?? null, 120),
            'task' => text_or_null($agent['task'] ?? null, 500),
            'avatar' => text_or_null($agent['avatar'] ?? null, 8) ?? 'AI',
        ];
    }

    $flow = [];
    foreach (($input['flow'] ?? []) as $item) {
        if (!is_array($item)) continue;
        $flow[] = [
            'label' => text_or_null($item['label'] ?? null, 300) ?? '',
            'status' => safe_status($item['status'] ?? null),
        ];
    }

    $health = [];
    foreach (($input['health'] ?? []) as $item) {
        if (!is_array($item)) continue;
        $status = strtolower((string)($item['status'] ?? 'warn'));
        if (!in_array($status, ['ok','warn','bad'], true)) $status = 'warn';
        $health[] = [
            'label' => text_or_null($item['label'] ?? null, 180) ?? '',
            'status' => $status,
            'value' => text_or_null($item['value'] ?? null, 180) ?? '',
        ];
    }

    $attention = [];
    foreach (($input['humanAttention'] ?? []) as $item) {
        if (!is_array($item)) continue;
        $attention[] = [
            'project' => text_or_null($item['project'] ?? null, 120) ?? 'Mission',
            'message' => text_or_null($item['message'] ?? null, 500) ?? '',
        ];
    }

    $events = [];
    foreach (array_slice(($input['events'] ?? []), 0, 60) as $event) {
        if (!is_array($event)) continue;
        $type = strtoupper((string)($event['type'] ?? 'MISSION'));
        if (!in_array($type, ['MISSION','QA','GIT','CI','HUMAN','ERROR','SYSTEM'], true)) $type = 'MISSION';
        $events[] = [
            'at' => text_or_null($event['at'] ?? null, 80) ?? gmdate('c'),
            'type' => $type,
            'message' => text_or_null($event['message'] ?? null, 600) ?? '',
        ];
    }

    return [
        'schema' => PUBLIC_SCHEMA,
        'updatedAt' => gmdate('c'),
        'sync' => [
            'mode' => 'live telemetry endpoint',
            'status' => 'LIVE',
            'transport' => 'hostinger-php',
        ],
        'missions' => $missions,
        'agents' => $agents,
        'flow' => $flow,
        'health' => $health,
        'humanAttention' => $attention,
        'events' => $events,
    ];
}

function read_json_file(string $path): ?array {
    if (!is_file($path) || !is_readable($path)) return null;
    $raw = file_get_contents($path);
    if ($raw === false) return null;
    $decoded = json_decode($raw, true);
    return is_array($decoded) ? $decoded : null;
}

if ($method === 'GET') {
    $state = read_json_file($statePath) ?? read_json_file($fallbackPath);
    if (!$state) respond(503, ['error' => 'state_unavailable']);
    respond(200, $state);
}

if ($method !== 'POST') {
    header('Allow: GET, POST');
    respond(405, ['error' => 'method_not_allowed']);
}

$expected = getenv('HENRICO_SQUADBOARD_WRITE_TOKEN') ?: '';
if ($expected === '') {
    respond(503, ['error' => 'write_channel_not_configured']);
}

$auth = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
if (!preg_match('/^Bearer\s+(.+)$/i', $auth, $matches) || !hash_equals($expected, trim($matches[1]))) {
    respond(401, ['error' => 'unauthorized']);
}

$length = (int)($_SERVER['CONTENT_LENGTH'] ?? 0);
if ($length > MAX_BODY_BYTES) respond(413, ['error' => 'payload_too_large']);

$raw = file_get_contents('php://input');
if ($raw === false || strlen($raw) > MAX_BODY_BYTES) respond(413, ['error' => 'payload_too_large']);

$decoded = json_decode($raw, true);
if (!is_array($decoded)) respond(400, ['error' => 'invalid_json']);

$sanitized = sanitize_state($decoded);

if (!is_dir($stateDir) && !mkdir($stateDir, 0750, true) && !is_dir($stateDir)) {
    respond(500, ['error' => 'state_directory_unavailable']);
}

$tmp = $statePath . '.' . bin2hex(random_bytes(6)) . '.tmp';
$json = json_encode($sanitized, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT) . PHP_EOL;

if (file_put_contents($tmp, $json, LOCK_EX) === false) respond(500, ['error' => 'state_write_failed']);
if (!rename($tmp, $statePath)) {
    @unlink($tmp);
    respond(500, ['error' => 'state_commit_failed']);
}

respond(200, $sanitized);
