<?php
declare(strict_types=1);

/**
 * Copy this file to `api/config/config.php` on your Truehost cPanel server.
 * NEVER commit `api/config/config.php` to GitHub.
 *
 * Generate a secure password hash with PHP:
 *   php -r "echo password_hash('YourStrongPassword', PASSWORD_DEFAULT);"
 */
return [
    'admin_username' => 'admin',
    'admin_password_hash' => '$2y$10$REPLACE_WITH_REAL_BCRYPT_HASH_BEFORE_PRODUCTION',
    'clinic_email' => 'contact@bsyahya.com',
    'from_email' => 'no-reply@bsyahya.com',
    'site_url' => 'https://bsyahya.com',
    'allowed_origins' => [
        'https://bsyahya.com',
        'https://www.bsyahya.com',
        'http://localhost:5173',
    ],
];
