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
# 1. Create an empty database
mysql -u root -p -e "CREATE DATABASE infroerp CHARACTER SET utf8mb4"

# 2. Configure the server
cp server/.env.example server/.env
#    then edit server/.env: DB_ values, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD

# 3. Install everything
npm run install:all

# 4. Start the API (creates tables, the admin account and starter blog posts)
npm run dev:server

# 5. In a second terminal, start the React app
npm run dev:client
```

Open http://localhost:5173. The admin panel is at http://localhost:5173/admin.

## Before going live

Edit `client/src/data/site.js`:

1. `plans`: the prices are samples
2. Product features: keep only what your software really does

In the admin panel, replace the sample videos, testimonials and brand partners with your real ones, and check the contact details under Settings.

Also complete the Privacy and Terms text in `client/src/pages/Pages.jsx`.

## Deploy (GitHub + Node.js hosting with MySQL)

1. Push this folder to a GitHub repository. `.env` is ignored and must never be committed.
2. On the hosting panel create a MySQL database and user.
3. Create a Node.js app from the GitHub repository with:
   - Build command: `npm run build`
   - Start command: `npm start`
   - Node version: 18 or newer
4. Add the environment variables from `server/.env.example` in the hosting panel (`DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `NODE_ENV=production`). The host usually sets `PORT` itself.
5. Start the app. On first start it creates the tables and your admin login. After you have logged in once, remove `ADMIN_PASSWORD` from the environment variables.

One Node.js process serves both the API (`/api/...`) and the website, so no separate front-end hosting is needed.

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
