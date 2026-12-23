<?php
declare(strict_types=1);

require_once __DIR__ . '/../config/bootstrap.php';
require_method('POST');

$body = read_json_body();
$username = trim((string)($body['username'] ?? ''));
$password = (string)($body['password'] ?? '');

$expectedUser = (string)($config['admin_username'] ?? 'admin');
$expectedHash = (string)($config['admin_password_hash'] ?? '');

if ($username === '' || $password === '') {
    json_response(['error' => 'Username and password are required'], 400);
}

if (!hash_equals($expectedUser, $username) || !password_verify($password, $expectedHash)) {
    json_response(['error' => 'Invalid username or password'], 401);
}

session_regenerate_id(true);
$_SESSION['bsyahya_admin'] = true;

json_response(['authenticated' => true]);
