# IELTS Companion

Static HTML/CSS/JS in `public/`, no build step, no dependencies. `npm test` runs the logic tests.

- Discuss before building. Keep answers concise, in English.
- Scout open-source projects before writing something new.
- Bulk content: Claude writes a Gemini prompt, the user runs it, Claude audits.
- Do not copy code from examinai (no license seen).

# Learned Rules
- Library entries (`public/library.js`, `public/writing.js`) are tagged with Writing `MISTAKES` keys; tests enforce it.
- Use local dates (`dateKey`), never `toISOString()`, for day keys.
- Keep pure logic in `public/logic.js` so it stays testable without a browser.
- Changing the saved data shape needs a `version` bump and a migration in `parseState`.
- Hosted on GitHub Pages under a subpath: keep asset paths relative and localStorage keys prefixed `ielts-companion`.
- Navigation is one tab per skill (Learn, Practise, Check, Log); add material as data (`TYPES` in `content.js`), not new top-level tabs.
