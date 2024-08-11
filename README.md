# Tiger Tailgating Pros 🏈

[![Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue)](https://react.dev/)
[![Firebase](https://img.shields.io/badge/Firebase-Firestore%20%2B%20Analytics-orange)](https://firebase.google.com/)
[![Google Cloud](https://img.shields.io/badge/Google%20Cloud-Cloud%20Run%20%2B%20Storage-4285F4)](https://cloud.google.com/)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

> **Legacy business, modernized stack.** Tiger Tailgating Pros was a Clemson-based
> tailgating business (service decommissioned April 2025). This repository now runs on
> **Next.js (App Router)** with **Firebase** and **Google Cloud** integrations, migrated
> from the original Create React App build.

A tailgating package booking platform for Tiger Tailgating Pros. Customers browse
packages for home and away fans, select games and add-ons, see a live price, and submit a
booking that is persisted to **Cloud Firestore**.

## ✨ Features

- **Package selection** – Cub / VIP / Intruder / Ultimate tiers with dynamic pricing.
- **Game-specific or season booking**, add-on services, and dual home/away packages.
- **Booking persistence** – form submissions POST to `/api/bookings` and are stored in Firestore via the Firebase Admin SDK.
- **Image uploads** – `/api/upload` stores images in **Google Cloud Storage**.
- **Analytics** – Google Analytics 4 (`next/script`) and optional Firebase Analytics.
- **Responsive Bootstrap UI**, dark/light theme, page transitions, and SEO metadata via the Next.js Metadata API.

## 🛠️ Technology Stack

| Layer | Technology |
| --- | --- |
| Framework | **Next.js 16** (App Router, `src/app`) + **React 19** |
| Styling | Bootstrap 5, `react-bootstrap`, per-component CSS |
| Routing | Next.js file-based routing + `next/link` |
| Data / Backend | **Firebase** – Cloud Firestore, Firebase Admin SDK, Firebase Analytics |
| Cloud | **Google Cloud** – Cloud Run (hosting), Cloud Storage (uploads) |
| Email→DB | Bookings POST to `/api/bookings` (Route Handlers) |
| Bootstrapping | `create-next-app`-style config, `jsconfig.json` path aliases (`@/*`) |

## 📁 Project Structure

```
src/
├── app/                       # Next.js App Router
│   ├── layout.js              # Root layout: metadata, GA, bootstrap + globals CSS
│   ├── template.js            # Re-mounts per navigation -> CSS page transition
│   ├── page.js                # "/"                 (Home)
│   ├── about/page.js          # "/about"
│   ├── gallery/page.js        # "/gallery"
│   ├── tailgate-packages/page.js   # "/tailgate-packages"
│   ├── away-packages/page.js  # "/away-packages"
│   ├── manifest.js            # Web app manifest
│   ├── globals.css            # Global styles (was index.css + App.css)
│   └── api/
│       ├── bookings/route.js  # POST -> Firestore (booking submissions)
│       └── upload/route.js    # POST -> Google Cloud Storage (image uploads)
├── views/                     # Page components (formerly src/pages)
│   ├── home/  about/  gallery/  tailgate-packages/
├── components/                # Shared UI (menu, dark-light-mode, social-icons, ...)
│   ├── site-chrome/           # Client shell: Menu + SocialIcons + ScrollToTop
│   ├── scroll-to-top/  firebase-analytics/
├── lib/
│   ├── firebase/client.js     # Firebase client SDK (Analytics), browser-only
│   ├── firebase/admin.js      # Firebase Admin SDK (Firestore), server-only
│   └── google-cloud/storage.js# Google Cloud Storage helper, server-only
├── config/                    # Content data (text/image/datapack JSON)
└── utils/                     # Shared helpers
public/robots.txt              # Static public assets
Dockerfile                     # Google Cloud Run image (Next standalone)
firebase.json                  # Firebase Hosting (rewrites to Cloud Run)
next.config.js  jsconfig.json  eslint.config.mjs
```

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Configure environment (see below)
cp .env.local.example .env.local

# 3. Run the dev server
npm run dev        # http://localhost:3000
```

### Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Next.js dev server (Turbopack). |
| `npm run build` | Production build (also emits `.next/standalone` for Cloud Run). |
| `npm run start` | Serve the production build. |
| `npm run lint` | ESLint (flat config, `eslint-config-next/core-web-vitals`). |

## ⚙️ Configuration (environment variables)

All configuration is via environment variables — **no secret JSON files are committed**.
Copy `.env.local.example` to `.env.local` and fill in what you need. Firebase and Google
Cloud are optional: with them unset the site still builds and runs, and the API routes
return a clear `503` instead of crashing.

### Firebase client (public, for Analytics)

```
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=
NEXT_PUBLIC_GA_ID=            # optional GA4 property id (G-XXXXXX)
```

### Firebase Admin (server-only, for Firestore writes)

From **Firebase console → Project settings → Service accounts → Generate new private key**:

```
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

> Keep the literal `\n` escapes; `src/lib/firebase/admin.js` restores real newlines.

### Google Cloud Storage (server-only, for uploads)

```
GOOGLE_CLOUD_PROJECT=
GOOGLE_CLOUD_STORAGE_BUCKET=
GOOGLE_APPLICATION_CREDENTIALS=   # local dev only; Cloud Run uses its service account
```

## 🔌 API Routes

| Route | Method | Purpose |
| --- | --- | --- |
| `/api/bookings` | `POST` | Validates required fields and writes the booking to the Firestore `bookings` collection. Returns `201` on success, `400` on validation error, `503` if Firebase Admin is unconfigured. |
| `/api/upload` | `POST` | Accepts `multipart/form-data` with a `file` field, uploads to the configured Cloud Storage bucket, returns `{ url }`. |

## ☁️ Deployment

### Google Cloud Run (Docker)

The `Dockerfile` builds the Next.js standalone server:

```bash
gcloud builds submit --tag gcr.io/PROJECT_ID/ttpros-beta
gcloud run deploy ttpros-beta --image gcr.io/PROJECT_ID/ttpros-beta \
  --region us-central1 --platform managed --allow-unauthenticated --port 8080 \
  --set-env-vars FIREBASE_PROJECT_ID=...,FIREBASE_CLIENT_EMAIL=...,FIREBASE_PRIVATE_KEY=...
```

### Firebase Hosting (front door to Cloud Run)

`firebase.json` rewrites all traffic to the Cloud Run service:

```bash
cp .firebaserc.example .firebaserc      # set your project id
firebase deploy --only hosting
```

## 🎨 Customization

- **Content** – all copy lives in `src/config/text.json`.
- **Images** – external URLs in `src/config/image.json` (CDN-hosted).
- **Packages & pricing** – `src/config/datapack.json` (games, add-ons, form fields).
- **Styling** – `src/app/globals.css` plus per-component CSS files beside components.

## 🔁 Migration Notes (CRA → Next.js)

| Before (Create React App) | After (Next.js App Router) |
| --- | --- |
| `react-router-dom` + `src/app/routes.js` | File-based routes in `src/app/**/page.js`; `next/link` |
| `react-helmet-async` `TabLabel` | Per-route `metadata` exports + `next/script` GA |
| `react-transition-group` page transitions | `src/app/template.js` + CSS `.route-fade` |
| `emailjs-com` client submit | `/api/bookings` → Firestore (Admin SDK) |
| `babel-plugin-module-resolver` (`@/`) | `jsconfig.json` `paths` (`@/* → ./src/*`) |
| `src/pages/*` | Renamed to `src/views/*` (avoids Next Pages-Router clash) |
| `ga.json` / `email.json` (gitignored secrets) | `.env.local` environment variables |

## 🐛 Troubleshooting

- **Build fails on prerender** – ensure no browser-only APIs run during render (browser
  globals are guarded in `DarkLightMode`; Firebase loads via dynamic import).
- **`POST /api/bookings` returns 503** – `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`,
  `FIREBASE_PRIVATE_KEY` are not set. Set them in `.env.local` / Cloud Run env.
- **`/api/upload` returns 503** – `GOOGLE_CLOUD_STORAGE_BUCKET` is not set.
- **Analytics not firing** – set `NEXT_PUBLIC_GA_ID` (GTM/GA4) and/or the Firebase
  `NEXT_PUBLIC_FIREBASE_*` values.

## 📄 License

MIT — see [LICENSE](LICENSE).

## 👤 Author

**Patrick Goodwin** — GitHub [@pattygcoding](https://github.com/pattygcoding)

---

> **Migrated** from the original Create React App implementation to Next.js with Firebase
> and Google Cloud integrations.


