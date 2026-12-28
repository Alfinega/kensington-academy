# Architecture
**A-001 (2026-12-28).** Next.js App Router, TypeScript, `output: 'export'`. No server, database, cookies or outside requests. Fonts are served from the site.

- `lib/content.ts`: every fact and most words, with the flags that draw the tags.
- `components/art.tsx`: original flat drawings. No gradients or ids, so they can repeat.
- `components/ui.tsx`: header, footer, headings, age finder. The age finder works without JavaScript through `:has()`; browsers without it show all five groups.
- `components/NavLinks.tsx`: marks the current page and closes the phone menu.
- `components/TrialForm.tsx`: builds a WhatsApp message on the parent's device. Stores and sends nothing.
- `scripts/`: site checks, a list of stand-ins, and a single-file preview.

**A-002 (2026-12-28).** Vercel builds branch `alffy` and serves only `out/`. `vercel.json` sets four security headers. This folder is never served.

## Added 2026-12-29 (C-006)
- `public/img/` holds the crest and two pictures. `components/Videos.tsx` shows a picture with a play button, and puts in a `youtube-nocookie.com` frame only after a tap.
