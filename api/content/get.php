<?php
declare(strict_types=1);

require_once __DIR__ . '/../config/bootstrap.php';
require_method('GET');

$content = read_storage_json('content.json', null);
if ($content === null) {
    $content = read_storage_json('content.seed.json', []);
}

json_response($content);
