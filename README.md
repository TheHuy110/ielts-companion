# IELTS Companion

Personal IELTS Academic study companion (target band 7-8). Static site, no build step.

- Today's tasks and streak, result logging, feedback, goals, Google Calendar reminder.
- Data lives in one browser's localStorage. Export a backup regularly.
- Run locally: `python -m http.server -d public`, then open http://localhost:8000
- Test: `npm test`
- Deploy: Cloudflare Workers Builds, deploy command `npx wrangler deploy`
