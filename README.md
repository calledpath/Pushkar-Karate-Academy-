# Pushkar Karate Academy — Phase 01 Cinematic First-Look Demo

Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **GSAP (ScrollTrigger)**, and **Framer Motion**.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Replacing Placeholders (1-Minute Handover)

1. **Academy Introduction Video**: Replace `public/video/academy-intro.mp4` with the final academy film (or update `ACADEMY_CONFIG.introVideo.src` in `src/config/academy.ts`).
2. **Owner Name, Phone, Address & Social Media**: Edit `ACADEMY_CONFIG.contact` in `src/config/academy.ts`. Both the post-video reveal and the footer read from that single config object.
3. **Sample Announcement**: Edit or remove `ACADEMY_CONFIG.sampleUpdate` in `src/config/academy.ts` when Phase 02 live updates are implemented.
