# chinmaylaghate.com

Portfolio of Chinmay Laghate, Senior Product Designer. Built with [Astro](https://astro.build) and hosted on GitHub Pages.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:4321.

## Where things live

- `src/data/cases.ts`: every case study's summary, outcomes and client theme (colours, headline voice)
- `src/pages/work/*.astro`: the full case study pages
- `src/layouts/CaseStudy.astro`: the shared case study template and its building blocks
- `src/components/FogDemo.astro`, `VoiceDemo.astro`: interactive demos for Milexplor and Keepset
- `public/img`: images (WebP)

## Deploy

Pushing to `main` builds and deploys with `.github/workflows/deploy.yml`.
The custom domain is added later with a `public/CNAME` file containing `chinmaylaghate.com`.

## Password-protected case (World Bank)

- Plaintext body: `src/private/WorldBankBody.astro` and `public/img/worldbank/*` (except `hero.webp`). Both are gitignored.
- Password: `private/password.txt` (gitignored), or `LOCK_PASSWORD=... npm run lock`.
- After editing the body or changing the password, run `npm run lock`. It writes `src/data/locked/world-bank.json` (AES-GCM, PBKDF2 310k). Commit that file.
- `npm run dev` shows the body unlocked. `npm run build` (and GitHub Actions) ship only the encrypted payload and an unlock form.
