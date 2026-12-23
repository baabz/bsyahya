<?php
declare(strict_types=1);

require_once __DIR__ . '/../config/bootstrap.php';
require_method('GET');

$authenticated = !empty($_SESSION['bsyahya_admin']) && $_SESSION['bsyahya_admin'] === true;
json_response(['authenticated' => $authenticated]);
