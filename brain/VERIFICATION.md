# Verification
- **V-001 (2026-12-28)** `npx tsc --noEmit` and `npm run build`: VERIFIED, no errors.
- **V-002** `npm run check`: VERIFIED. 15 pages, 461 links, none broken, labels present, no outside requests, text contrast 5.1:1 or better.
- **V-003** `npm run check-preview` in jsdom: VERIFIED. Views open, the form writes the right group, all 15 ages land in the right group.
- **V-004 (C-003)** `npm run build`, `npm run check`, `npm run check-preview`: VERIFIED. `npm run launch-check`: 44 tags left, as expected. Live address in a real browser: NOT VERIFIED yet.
- **V-005 (2026-12-28, C-004, C-005)** The live address opened in a real browser. VERIFIED at 500 wide: home, academy, training, tournaments, parents and the top of join; the menu opens and closes after a link; age 14 shows Under 15; the trial form writes the message and sends nothing. VERIFIED at 1440 wide: parents (top), news, one story, gallery, contact, safety; home was seen before C-004. `/brain/README.md` answers 404, `noindex` and the security headers are present. After each fix `npm run build` and `npm run check`: VERIFIED. A real phone, and other browsers: NOT VERIFIED.
