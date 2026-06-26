# Deploy to Hostinger (Shared PHP/MySQL)

## 1) Hosting prerequisites
- A Hostinger plan that supports PHP + MySQL and SSH access is strongly recommended.
- Point your domain/subdomain to this hosting account.
- Set the website document root to the Laravel `public/` directory (Hostinger “public_html” should contain the contents of `public/`, not the whole repository root).

## 2) Create the MySQL database
- Create a new MySQL database + user in Hostinger hPanel.
- Note DB name, user, password, host.

## 3) Upload the project
Recommended approaches:
- Git deploy via SSH (best)
- Upload a zip and extract on server

Make sure `vendor/` and `node_modules/` are NOT uploaded if you will build on the server.

## 4) Configure environment
On server, create `.env` (or copy from `.env.example`) and set at least:
- `APP_NAME=YourBrand`
- `APP_ENV=production`
- `APP_DEBUG=false`
- `APP_URL=https://your-domain.com`
- `DB_CONNECTION=mysql`
- `DB_HOST=...`
- `DB_PORT=3306`
- `DB_DATABASE=...`
- `DB_USERNAME=...`
- `DB_PASSWORD=...`
- `FILESYSTEM_DISK=public`

Then run:
```bash
php artisan key:generate
php artisan config:cache
php artisan route:cache
```

## 5) Install PHP dependencies (server)
From the project root (where `composer.json` exists):
```bash
composer install --no-dev --optimize-autoloader
```

## 6) Build frontend assets (server)
```bash
npm install
npm run build
```

## 7) Database + storage
```bash
php artisan migrate --force
php artisan storage:link
```

## 8) Create the admin user
Create an admin user via Artisan:
```bash
php artisan admin:create you@example.com "your-strong-password" --name="Admin"
```

## 9) Common Hostinger notes
- Ensure `storage/` and `bootstrap/cache/` are writable.
- If you can’t set the document root to `public/`, use a subfolder setup or ask and I’ll provide a “public_html” structure guide.
