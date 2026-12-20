# Architecture Overview

## Design Principles
1. **cPanel Shared Hosting Native**: Zero Node.js daemon or SSH Terminal required on the server. Vite compiles the React frontend into static assets (`dist/`), while Apache serves the SPA (via `public/.htaccess`) and executes the lightweight PHP endpoints in `api/`.
2. **Feature-Sliced Frontend**: Public sections (`profile`, `services`, `appointments`) and the `admin` CMS live in isolated feature directories under `src/features/`, consuming shared TypeScript contracts in `src/types/content.ts`.
3. **Graceful Local Development**: `src/services/api.ts` targets `/api/...` in production and falls back cleanly to `localStorage` during Vite-only local previews.
4. **Upgrade Path**: `api/config/bootstrap.php` centralizes storage reads/writes (`read_storage_json` / `write_storage_json`). If the practice later needs MySQL (e.g., patient portal or multi-doctor calendar), only those storage helpers need to be swapped to PDO.

## Security Boundaries
- `api/storage/.htaccess` denies all direct web access to stored JSON files (including patient appointment inquiries).
- `api/.htaccess` disables directory listings and blocks direct access to config/bootstrap PHP files.
- `api/config/config.php` is gitignored and holds the bcrypt admin password hash and clinic email settings.
- Admin sessions use `HttpOnly`, `SameSite=Lax`, and HTTPS-scoped cookies with `session_regenerate_id(true)` on login.
