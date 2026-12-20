# Deployment Guide (Truehost cPanel)

When you are ready to deploy `bsyahya.com` to Truehost cPanel:

## 1. Build the cPanel Bundle
```bash
npm run build:cpanel
```
This creates `./build-cpanel/` containing the compiled React SPA, `.htaccess`, and `api/` (without overwriting live server secrets or data).

## 2. Configure Production Secrets on cPanel
1. Upload the contents of `build-cpanel/` into `public_html/` (via GitHub Actions FTPS, cPanel File Manager, or FTP).
2. In `public_html/api/config/`, copy `config.example.php` to `config.php`.
3. Generate a strong bcrypt password hash for your Admin CMS password and set `admin_password_hash`, `clinic_email`, and `from_email` (e.g., `contact@bsyahya.com`).
4. Ensure `public_html/api/storage/` is writable by PHP (`755`).

## 3. Recommended Automation (Later)
Add a `.github/workflows/deploy.yml` workflow using FTPS credentials stored in **GitHub Repository Secrets** (`FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`) so pushes to `main` build and deploy automatically—no cPanel Terminal needed.
