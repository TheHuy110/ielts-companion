# IELTS Companion

Personal IELTS Academic study companion (target band 7-8). Static site, no build step.

- Tabs: Today, one per skill, Progress, Settings. Writing has a page per question type (learn, practise, check, log); the other skills have a practice link and log form until they get material.
- Data lives in one browser's localStorage. Export a backup regularly.
- Run locally: `python -m http.server -d public`, then open http://localhost:8000
- Test: `npm test`
- Deploy: every push to `main` publishes `public/` to GitHub Pages (Settings → Pages → Source: GitHub Actions). `wrangler.jsonc` keeps Cloudflare as a later option.
