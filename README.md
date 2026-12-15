# Gupta Refractories

Website of **Gupta Refractories** (Gandhi Groups), an authorized distributor of tiles, sanitaryware, paints, cement, boards and industrial refractories in Jhansi, Uttar Pradesh.

Live site: <https://www.guptarefractories.co.in>

## Features

- Product catalogue by category, with brand, color and finish filters and individual product pages
- Homepage rows for Trending and New products, driven by product badges set in the admin
- Quotation list and enquiry form, which opens a prefilled WhatsApp message
- Admin panel (`/admin`) to manage products, categories, testimonials, dealerships and gallery, including image upload
- 3D hero scene (three.js) on desktop
- SEO: sitemap, robots.txt, canonical URLs, Open Graph and Twitter tags, JSON-LD structured data

## Tech stack

- [TanStack Start](https://tanstack.com/start) (React 19, file-based routing, server functions)
- Vite, Nitro (Vercel preset), Tailwind CSS 4
- three.js for the hero scene
- MongoDB (Atlas) for products, content, quote requests and uploaded images
- Hosted on Vercel

## Getting started

Requires Node.js 20 or newer.

```sh
npm install
cp .env.example .env.local   # then fill in the values
npm run dev
```

The site runs without a database. In that case the admin saves edits only in your own browser (shown as "saved locally"), and visitors do not see them. Connect MongoDB to make edits public.

## Environment variables

Copy `.env.example` and set these. **Never commit real values.** `.env*` files are git-ignored.

| Variable | Purpose |
| --- | --- |
| `MONGODB_URI` | MongoDB connection string (server only) |
| `MONGODB_DB_NAME` | Database name, default `gupta_refractories` |
| `ADMIN_USERNAME` | Admin login username |
| `ADMIN_PASSWORD` | Admin login password. Use a long, random value |
| `ADMIN_SESSION_SECRET` | Long random string used to sign the admin session cookie |
| `VITE_SITE_URL` | Public site URL for canonical links and sitemap |

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build (Vercel output) |
| `npm run lint` | Run ESLint |
| `npm run format` | Format with Prettier |

## Deploying to Vercel

1. Import the repository in Vercel.
2. Add the environment variables above (mark the password, session secret and Mongo URI as **Secret**).
3. In MongoDB Atlas, allow network access from Vercel and use a database user limited to this database.
4. Deploy. `vercel.json` sets `npm install` and `npm run build`, and the build uses the Vercel Nitro preset.

## Project structure

```
src/
  routes/       pages: home, products, product detail, admin, sitemap, robots, image serving
  components/   site sections and UI components
  lib/          database access, server-only MongoDB code, SEO helpers, types
  data/         default products and testimonials used before the database has edits
public/         favicons and static files
```

## Security notes

- Admin actions require a signed, HttpOnly session cookie, checked on the server.
- Database credentials and admin credentials are read only from environment variables on the server.
- Use strong, unique passwords and rotate them if they are ever shared.

## License

All rights reserved. Content, branding and product data belong to Gupta Refractories.
