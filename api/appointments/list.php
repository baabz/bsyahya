<?php
declare(strict_types=1);

require_once __DIR__ . '/../config/bootstrap.php';
require_method('GET');
require_admin();

$appointments = read_storage_json('appointments.json', []);
json_response(is_array($appointments) ? $appointments : []);
