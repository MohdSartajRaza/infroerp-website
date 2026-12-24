# InfroERP website

Marketing website for InfroERP by Infrobyte.

- **client/**: React 18 + Vite + React Router
- **server/**: Node.js + Express API, also serves the built React app
- **MySQL**: stores demo requests, contact, partner and support enquiries, newsletter subscribers, blog posts and testimonials

## What is included

| Area | Details |
| --- | --- |
| Pages | Home, Products, 4 product pages, 6 industry pages, Pricing, About, Partner, Support, Contact, Blog, article page, Privacy, Terms, 404 |
| Forms | Demo booking (pop-up, home section, product pages), contact, partner application, support request, newsletter |
| Admin panel | `/admin`: leads with filters, search, status, notes, CSV export; blog editor; videos; testimonials; brand partners; subscribers; settings (logo, phone, email, address, WhatsApp) |
| Protection | Input validation, rate limiting, spam honeypot, hashed passwords, login tokens, security headers |

## Run on your computer

You need Node.js 18 or newer and MySQL.

```bash
mysql -u root -p -e "CREATE DATABASE infroerp CHARACTER SET utf8mb4"
cp server/.env.example server/.env     # then fill in the values
npm install
npm run build                          # builds the React app into client/dist
npm start
```

Open http://localhost:5000. The admin panel is at http://localhost:5000/admin.

While editing the front end, run `npm run dev:server` and `npm run dev:client` in two terminals and open http://localhost:5173.

## Before going live

Edit `client/src/data/site.js`:

1. `plans`: the prices are samples
2. Product features: keep only what your software really does

In the admin panel, replace the sample videos, testimonials and brand partners with your real ones, and check the contact details under Settings.

Also complete the Privacy and Terms text in `client/src/pages/Pages.jsx`.

## Deploy (GitHub + Hostinger Node.js hosting)

The built React app (`client/dist`) is committed to the repository, so the host needs no build step.

1. Push this folder to GitHub. `.env` is ignored and must never be committed.
2. Create a MySQL database and user in the hosting panel.
3. Add a Node.js website from the repository: framework **Other**, build command **None**, package manager **npm**, output directory empty, entry file `server/src/index.js`.
4. Add the environment variables from `server/.env.example` (`DB_HOST=127.0.0.1`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `NODE_ENV=production`). Do not set `PORT`.
5. Deploy. On first start the tables, your admin login and the sample content are created. After the first login, remove `ADMIN_PASSWORD`.

**After changing anything in `client/`**, run `npm run build` on your computer and commit the updated `client/dist` before pushing.

## API summary

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/api/leads` | Demo, contact, partner and support forms |
| POST | `/api/newsletter` | Newsletter sign-up |
| GET | `/api/posts`, `/api/posts/:slug` | Blog |
| GET | `/api/testimonials` | Home page testimonials |
| POST | `/api/admin/login` | Admin sign-in |
| GET/PATCH/DELETE | `/api/admin/leads...` | Lead management and `leads.csv` export |
| GET/POST/PUT/DELETE | `/api/admin/posts...` | Blog management |
| GET/POST/DELETE | `/api/admin/testimonials...` | Testimonials |
| GET | `/api/admin/subscribers`, `/api/admin/stats` | Lists and counts |
