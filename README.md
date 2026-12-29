# Team Called — Pushkar Karate Academy (Demo 2)

Client-facing Demo 2 website, player registration workflow, and administrative dashboard demonstration built with **Next.js 14 (App Router)**, **React 18**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **GSAP**.

> **Important:** Demo 2 is a client concept preview using local session state only. No production authentication, database, or permanent storage is active.

## Local Development & Verification

```bash
npm install
npm run lint
npm run build
npm run dev
```

## Vercel Preview Deployment (Without Overwriting Production)

```bash
# 1. Push to a dedicated preview branch (do NOT merge to production main)
git checkout -b demo-2-preview
git add .
git commit -m "feat: Pushkar Karate Academy Demo 2 preview"
git push -u origin demo-2-preview

# 2. Or deploy directly as a Vercel Preview URL (omit --prod!)
npx vercel
```
