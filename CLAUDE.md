# IELTS Companion

Static HTML/CSS/JS in `public/`, no build step, no dependencies. `npm test` runs the logic tests.

- Discuss before building. Keep answers concise, in English.
- Scout open-source projects before writing something new.
- Bulk content: Claude writes a Gemini prompt, the user runs it, Claude audits.
- Do not copy code from examinai (no license seen).

# Learned Rules
- Material files in `public/` are tagged with their skill's `MISTAKES` keys; tests enforce it.
- Use local dates (`dateKey`), never `toISOString()`, for day keys.
- Keep pure logic in `public/logic.js` so it stays testable without a browser.
- Changing the saved data shape needs a `version` bump and a migration in `parseState`.
- Hosted on GitHub Pages under a subpath: keep asset paths relative and localStorage keys prefixed `ielts-companion`.
- Navigation is one tab per skill (Learn, Practise, Check, Log); add material as data (`TYPES`/`PARTS` in `content.js`), not new top-level tabs.
- IELTS is computer-delivered (paper ended mid-2026): no pencil or answer-sheet advice; say so in Gemini prompts.
