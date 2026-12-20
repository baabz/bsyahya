# bsyahya.com — Medical Practice Website & Admin CMS

Official web application for **Dr. B. S. Yahya, MD** (`https://bsyahya.com`), architected for fast static delivery on Truehost cPanel shared hosting with a lightweight PHP 8+ backend for the Admin CMS and appointment requests.

## Tech Stack
- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, React Router, Lucide Icons
- **Backend (cPanel-native):** PHP 8+ JSON API (`api/`) for Admin authentication, CMS content persistence, and appointment request mailing
- **CI:** GitHub Actions (`.github/workflows/ci.yml`)

## Project Structure

```text
BSYAHYA/
├── .github/workflows/       # GitHub Actions CI (typecheck & build)
├── api/                     # PHP 8+ backend deployed to public_html/api/
│   ├── auth/                # Admin login, session check, logout
│   ├── config/              # bootstrap.php & config.example.php (secrets excluded from Git)
│   ├── content/             # Public GET & admin-protected CMS POST endpoints
│   ├── appointments/        # Appointment intake + PHP mailer & admin status updates
│   └── storage/             # .htaccess-protected JSON storage + content.seed.json
├── docs/                    # Architecture & future cPanel deployment docs
├── public/                  # Static files (.htaccess SPA routing, robots.txt, images/)
├── scripts/                 # cPanel production bundling script
└── src/
    ├── app/                 # Router & page composition
    ├── components/layout/   # Navbar & Footer
    ├── context/             # Global CMS ContentProvider
    ├── data/                # Default structured content
    ├── features/
    │   ├── profile/         # Hero, Bio, Qualifications & Experience
    │   ├── services/        # Medical Specialties & Services
    │   ├── appointments/    # Booking Request Form & WhatsApp integration
    │   └── admin/           # Protected Admin Dashboard / CMS (/admin)
    ├── services/            # Typed API client with local dev fallback
    ├── styles/              # Tailwind v4 design tokens
    └── types/               # Shared TypeScript interfaces
```

## Local Development

```bash
npm install
npm run dev
```

- **Public site (`/`):** Shows the branded **Coming Soon / Under Construction** banner while `VITE_COMING_SOON_MODE` is not `"false"`.
- **Full site staging preview:** `http://localhost:5173/preview`
- **Admin CMS preview:** `http://localhost:5173/admin`  
  *(When running without a local PHP server, preview login is `admin` / `dev-preview` and changes persist in browser `localStorage`.)*

## Useful Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite development server |
| `npm run typecheck` | Run strict TypeScript check |
| `npm run build` | Typecheck and build production frontend to `dist/` |
| `npm run build:cpanel` | Build frontend + package `api/` into `build-cpanel/` for `public_html/` |

## Security Notes
- Never commit `.env` or `api/config/config.php` (both are ignored in `.gitignore`).
- Generate a bcrypt password hash for production admin login before deploying to Truehost cPanel.
- See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for deployment instructions when ready.
