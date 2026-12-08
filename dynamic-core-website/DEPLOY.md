# Dynamic Core website – deployment & admin guide

Stack: React (Vite) front end + Laravel 11 API (SQLite by default). One app, one web root.

## Requirements
PHP **8.2+** (extensions: gd, pdo_sqlite or pdo_mysql, mbstring, openssl, fileinfo), Composer, Node 18+.

## First install
```bash
cd backend
composer install --no-dev --optimize-autoloader
cp .env.example .env   # Windows: copy .env.example .env
php artisan key:generate
touch database/database.sqlite
php artisan migrate --force
php artisan admin:create you@example.com --name="Admin"   # prompts for a password
cd .. && npm install && npm run build:deploy
```
Point the web server document root at `backend/public`. Make `backend/storage`, `backend/bootstrap/cache`,
`backend/public/uploads` and `backend/database` writable. Raise `upload_max_filesize` / `post_max_size` (e.g. 64M) for videos.

## Updating an existing install
Run `php artisan migrate --force` after pulling (adds quote-request fields) and `npm run build:deploy`.

## Admin panel
Open `https://your-domain/admin` and sign in. You can edit every text (English + Arabic), image, video, the logo and
Vision 2030 logo, company/contact details (phone, email, WhatsApp, social), services, equipment, FAQ, etc.;
manage the photo gallery (upload, captions EN/AR, reorder, hide, delete; "Import starter photos"); read contact-form
messages; change your password. "Reset all content" returns text to the built-in defaults.

Upload the official Vision 2030 logo as PNG/WEBP/JPG under *Logo & Branding* (SVG uploads are rejected for safety).

## Email notifications
Set `MAIL_*` in `backend/.env` and fill the company email in the admin panel – enquiries are emailed there. Otherwise messages are only stored in the inbox.

## Static-only hosting
Without the backend the site still works with built-in content (contact form falls back to mailto/WhatsApp);
see `static-hosting/` for `.htaccess` / `_redirects`.

## Development
`cd backend && php artisan serve` and in another shell `npm run dev` (Vite proxies `/api` and `/uploads`).
