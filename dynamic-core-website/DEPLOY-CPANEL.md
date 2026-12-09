# Deploying on cPanel shared hosting (main domain)

Layout we will create (the app lives OUTSIDE `public_html`, so `.env` and code are never web-accessible):

```
/home/CPANELUSER/dynamic-core/     ← the whole `backend` folder (app, vendor, .env, storage …)
/home/CPANELUSER/public_html/      ← the contents of backend/public (index.php, assets, images, uploads …)
```

## 0. Requirements
PHP **8.2 or newer** (cPanel → *MultiPHP Manager* → your domain → PHP 8.2/8.3), MySQL, and these PHP extensions enabled
(*Select PHP Version → Extensions*): `pdo_mysql, mbstring, openssl, tokenizer, xml, ctype, json, fileinfo, gd, bcmath`.
Also raise `upload_max_filesize` and `post_max_size` to `64M` (*MultiPHP INI Editor*) so the hero video / photos upload.

## 1. Build on your own computer
```bash
cd backend
composer install --no-dev --optimize-autoloader
cd ..
npm install
npm run build:deploy
```
Check that `backend/public` now contains `app.html` and an `assets` folder. (Shared hosting usually has no Node, so always build locally.)

## 2. Create the database (cPanel → *MySQL® Databases*)
Create a database, create a user with a strong password, **add the user to the database with ALL PRIVILEGES**. Note the three names (cPanel prefixes them, e.g. `cpuser_dynamic`).

## 3. Upload
1. Zip the `backend` folder **without**: `.env`, `database/database.sqlite`, `storage/logs/*`, `tests`, and the `public` folder. Upload the zip to `/home/CPANELUSER/` (File Manager → Upload) and Extract; rename the extracted folder to `dynamic-core`.
2. Upload everything **inside** `backend/public` (including the hidden `.htaccess`) to `public_html/`. In File Manager enable *Settings → Show Hidden Files*.
3. Replace the whole of `public_html/index.php` with this (paths point to `dynamic-core`, and the **`usePublicPath`** line tells Laravel that `public_html` is the public folder, which is needed to find `app.html` and to store uploads in the right place):
   ```php
   <?php

   use Illuminate\Http\Request;

   define('LARAVEL_START', microtime(true));

   $app_dir = __DIR__.'/../dynamic-core';

   if (file_exists($maintenance = $app_dir.'/storage/framework/maintenance.php')) {
       require $maintenance;
   }

   require $app_dir.'/vendor/autoload.php';

   $app = require_once $app_dir.'/bootstrap/app.php';
   $app->usePublicPath(__DIR__);
   $app->handleRequest(Request::capture());
   ```
4. Folder permissions: `dynamic-core/storage` and `dynamic-core/bootstrap/cache` → **775** (recursive); `public_html/uploads` → **775**. Make sure `dynamic-core/storage/app/private`, `storage/framework/{cache,sessions,views}` and `storage/logs` exist.

## 4. Configure `dynamic-core/.env`
Copy `.env.example` to `.env` in File Manager and edit:
```
APP_NAME="Dynamic Core"
APP_ENV=production
APP_DEBUG=false
APP_URL=https://yourdomain.com
APP_KEY=            # generate on your PC: php artisan key:generate --show   (paste the base64:… value)

DB_CONNECTION=mysql
DB_HOST=localhost
DB_PORT=3306
DB_DATABASE=cpuser_dynamic
DB_USERNAME=cpuser_dynamic
DB_PASSWORD="your-password"

SESSION_DRIVER=file
CACHE_STORE=file
QUEUE_CONNECTION=sync
LOG_LEVEL=error

# E-mail notifications (create an address like info@yourdomain.com in cPanel → Email Accounts)
MAIL_MAILER=smtp
MAIL_HOST=mail.yourdomain.com
MAIL_PORT=465
MAIL_SCHEME=smtps
MAIL_USERNAME=info@yourdomain.com
MAIL_PASSWORD="mailbox-password"
MAIL_FROM_ADDRESS=info@yourdomain.com
MAIL_FROM_NAME="Dynamic Core"
```

## 5. Create the tables and the admin
cPanel → **Terminal** (or SSH):
```bash
cd ~/dynamic-core
php -v                       # must be 8.2+. If not, use e.g.  ea-php82  instead of  php  below
php artisan migrate --force
php artisan admin:create you@yourdomain.com
php artisan config:cache && php artisan route:cache
```
No Terminal on your plan? Run the migrations on your PC against a local MySQL, export the database from phpMyAdmin and **Import** it in the hosting phpMyAdmin; then create the admin user locally before exporting (or ask the host to enable Terminal).
After changing `.env` later, run `php artisan config:clear && php artisan config:cache`.

## 6. HTTPS
cPanel → *SSL/TLS Status* → run **AutoSSL** for the domain. Then force HTTPS by adding this at the top of `public_html/.htaccess`:
```apache
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```

## 7. Go-live checklist
- `https://yourdomain.com` loads the intro and home page; `/about`, `/quote` etc. also load when refreshed.
- `https://yourdomain.com/admin` → sign in → *Company & Contact*: phone, WhatsApp, email → Save.
- Send a test quote and contact form → it appears in *Messages* (and in the mailbox).
- Upload a photo in *Photo Gallery*; open `/robots.txt` and `/sitemap.xml` (they use your real domain).
- *Password & Backup* → download a content backup.

## 8. Updating the site later
Rebuild locally (`npm run build:deploy`), upload the changed files (`public/assets`, `public/app.html`, plus any changed backend files), then in Terminal `php artisan migrate --force` and `php artisan config:clear && php artisan config:cache`.

## Troubleshooting
| Problem | Fix |
|---|---|
| **White screen + console says "Failed to load module script … MIME type", `content.js` / `/src/main.jsx` in the errors, 404 for `manifest.webmanifest` and `/images/logo.webp`** | You uploaded the *project source* (root `index.html`, `src/`, `dist/`) instead of the contents of `backend/public`. Empty `public_html`, then upload only what is inside `backend/public` (it must contain `index.php`, `.htaccess`, `app.html`, `assets/`, `images/`, `video/`, `docs/`, `manifest.webmanifest`, `uploads/`) and make sure there is **no `index.html`** in `public_html`. Build with `npm run build:deploy` (plain `npm run build` writes to `dist/` and is not what the server needs). |
| **Site only at `yourdomain.com/public/`, white screen, or `https://yourdomain.com/.env` downloads** | The whole `backend` folder was put inside `public_html`. Move everything except `public` to `/home/USER/dynamic-core`, move the *contents* of `public` up into `public_html`, edit `index.php` paths (step 3), then change your DB password (the `.env` was exposed). |
| `php artisan db:show` logs *"performance_schema.session_status doesn't exist"* | Harmless: your MySQL/MariaDB has no performance_schema. Use `php artisan migrate:status` instead. |
| **404 Not Found on the home page (after moving the folders)** | `index.php` is missing the `$app->usePublicPath(__DIR__);` line (see step 3), so Laravel looks for `app.html` in `dynamic-core/public`. Also confirm `app.html` is in `public_html`. Then `php artisan config:clear`. |
| **500 error / blank page** | Read `dynamic-core/storage/logs/laravel.log`. Usually: missing `APP_KEY`, wrong DB details, or `storage` not writable (775). Wrong paths in `public_html/index.php`. |
| **"Class … not found / vendor/autoload.php"** | `vendor` folder was not uploaded, or PHP is older than 8.2. |
| **Home page works, `/about` gives 404** | `.htaccess` was not uploaded (hidden file) or the host has `mod_rewrite` off. |
| **Page shows but no styles / "app.html not found"** | `assets` folder or `app.html` missing in `public_html`. |
| **Uploads fail / 413** | Raise `upload_max_filesize`/`post_max_size`; make `public_html/uploads` writable. |
| **Tables exist but admin login fails** | Run `php artisan admin:create …` again against the same database. |
| **No emails** | Check `MAIL_*`, port 465 + `MAIL_SCHEME=smtps` (or 587 with `MAIL_SCHEME=null`); then `php artisan config:cache`. |
| **Domain is an add-on / subfolder** | Use that domain's document root (cPanel → *Domains*) instead of `public_html`, and adjust the `../dynamic-core/` paths. |

Never upload `.env` into `public_html`, never leave `APP_DEBUG=true` in production, and keep regular backups of the database and `public_html/uploads`.
