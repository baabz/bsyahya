<?php
declare(strict_types=1);

require_once __DIR__ . '/../config/bootstrap.php';
require_method('POST');
require_admin();

$body = read_json_body();
$id = trim((string)($body['id'] ?? ''));
$status = trim((string)($body['status'] ?? ''));
$allowed = ['pending', 'confirmed', 'completed', 'cancelled'];

if ($id === '' || !in_array($status, $allowed, true)) {
    json_response(['error' => 'Invalid appointment id or status'], 422);
}

$appointments = read_storage_json('appointments.json', []);
if (!is_array($appointments)) {
    $appointments = [];
}

foreach ($appointments as &$item) {
    if (($item['id'] ?? '') === $id) {
        $item['status'] = $status;
        break;
    }
}
unset($item);

write_storage_json('appointments.json', $appointments);
json_response($appointments);
