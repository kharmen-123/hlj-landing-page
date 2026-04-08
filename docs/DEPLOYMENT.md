# Deployment

## Overview

The HLJ Landing Page is deployed on **Vercel**, connected to a **GitHub repository**. Every push to `main` triggers an automatic production deployment.

---

## GitHub Repository Setup

1. Create a new **private** repository on GitHub (e.g. `hlj-landing-page`)
2. In the project root, initialise git and push:

```bash
git init
git add .
git commit -m "feat: initial scaffold"
git remote add origin https://github.com/<your-username>/hlj-landing-page.git
git branch -M main
git push -u origin main
```

3. Ensure `.env.local` is listed in `.gitignore` — **never commit secrets**
4. Commit `.env.example` with placeholder keys so collaborators know what's needed

---

## Vercel Project Setup

1. Go to [vercel.com](https://vercel.com) → **Add New Project**
2. Import the GitHub repository (`hlj-landing-page`)
3. Configure the following settings:

| Setting | Value |
|---|---|
| Framework preset | Next.js |
| Root directory | `.` *(project root — leave blank or set to `/`)* |
| Build command | `pnpm build` |
| Install command | `pnpm install` |
| Output directory | *(leave blank)* |
| Node.js version | 20.x |

4. Click **Deploy**

---

## Root Directory Rules

This project is **standalone** — the Vercel root directory is the project root itself (`hlj-landing-page/`).

- If you clone the repo and the folder is the repo root: set Root Directory to `.`
- If this project lives inside a parent folder on GitHub: set Root Directory to `hlj-landing-page`
- Do **not** create a `vercel.json` unless you need custom rewrites, headers, or redirects

---

## Environment Variable Management

### Local development

Create a `.env.local` file at the project root (this file is gitignored):

```
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_SITE_URL=http://localhost:3000
FORM_SUBMISSION_ENDPOINT=https://...
```

### Production (Vercel)

Add environment variables in the Vercel dashboard:
- **Project → Settings → Environment Variables**
- Add each key/value pair
- Set scope to `Production`, `Preview`, or `All`

Never hardcode secrets or API keys in source files.

### `.env.example` (commit this)

```
NEXT_PUBLIC_GA_ID=
NEXT_PUBLIC_SITE_URL=
FORM_SUBMISSION_ENDPOINT=
```

---

## How to Redeploy

### Automatic redeployment
Push any commit to the `main` branch — Vercel deploys automatically.

### Manual redeployment
In the Vercel dashboard → **Deployments** → click the three-dot menu on any deployment → **Redeploy**.

Or via Vercel CLI:
```bash
pnpm dlx vercel --prod
```

### Preview deployments
Any push to a non-`main` branch creates a **preview URL** automatically. Share these for review before merging to production.

---

## Custom Domain

1. In Vercel dashboard → **Project → Settings → Domains**
2. Add your domain (e.g. `www.homeloanjunction.co.za`)
3. Update your DNS records as instructed by Vercel (typically a CNAME or A record)
4. Vercel provisions SSL automatically via Let's Encrypt

---

## Rollback

If a deployment causes issues:
1. Vercel dashboard → **Deployments**
2. Find the last working deployment
3. Click three-dot menu → **Promote to Production**

This instantly restores the previous version with zero downtime.
