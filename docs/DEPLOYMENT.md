# Deployment Guide (Truehost cPanel via Terminal)

Truehost shared hosting (`pld108`) runs PHP + LiteSpeed without Node.js/npm. To keep `main` clean while enabling 1-second deployments from cPanel Terminal:

- **`main` branch**: Clean source code (`src/`, `api/`, docs).
- **`deploy` branch**: Automatically built by GitHub Actions (`.github/workflows/publish-deploy-branch.yml`) on every push to `main`. Contains only the compiled `build-cpanel/` bundle (`index.html`, `assets/`, `.htaccess`, `api/`).

## One-Time Setup on cPanel Terminal

```bash
mkdir -p ~/repos ~/backup-olitt
git clone --branch deploy --single-branch https://github.com/baabz/bsyahya.git ~/repos/bsyahya-deploy
```

## Ongoing Updates (1 Command on cPanel Terminal)

After pushing changes to `main` (and waiting ~30s for GitHub Actions to update `deploy`):

```bash
~/deploy-bsyahya.sh
```

The script pulls `origin/deploy` and syncs safely into `~/public_html/` while preserving `.well-known/`, `cgi-bin/`, `php.ini`, `.user.ini`, `api/config/config.php`, and live JSON data in `api/storage/`.

## Production Admin CMS Secrets (On Server Only)

1. In `~/public_html/api/config/`, copy `config.example.php` to `config.php`.
2. Generate a strong password hash via cPanel Terminal:
   ```bash
   php -r "echo password_hash('YourStrongPassword', PASSWORD_DEFAULT) . PHP_EOL;"
   ```
3. Paste the hash into `~/public_html/api/config/config.php` along with `clinic_email` (`contact@bsyahya.com`).
