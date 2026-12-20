<?php
declare(strict_types=1);

require_once __DIR__ . '/../config/bootstrap.php';
require_method('POST');
require_admin();

$payload = read_json_body();
if (!isset($payload['profile'], $payload['services'], $payload['contact'])) {
    json_response(['error' => 'Missing required content sections'], 400);
}

$payload['updatedAt'] = gmdate('c');
write_storage_json('content.json', $payload);

json_response($payload);
