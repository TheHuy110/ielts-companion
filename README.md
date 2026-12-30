# IELTS Companion

Personal IELTS Academic study companion (target band 7-8). Static site, no build step.

- Today's tasks and streak, result logging, feedback, Writing library (strategies, checklist, samples, topics, phrases, traps, tips), goals, Google Calendar reminder.
- Data lives in one browser's localStorage. Export a backup regularly.
- Run locally: `python -m http.server -d public`, then open http://localhost:8000
- Test: `npm test`
- Deploy: every push to `main` publishes `public/` to GitHub Pages (Settings → Pages → Source: GitHub Actions). `wrangler.jsonc` keeps Cloudflare as a later option.
