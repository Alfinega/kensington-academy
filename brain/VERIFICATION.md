# Verification
- **V-001 (2026-12-28)** `npx tsc --noEmit` and `npm run build`: VERIFIED, no errors.
- **V-002** `npm run check`: VERIFIED. 15 pages, 461 links, none broken, labels present, no outside requests, text contrast 5.1:1 or better.
- **V-003** `npm run check-preview` in jsdom: VERIFIED. Views open, the form writes the right group, all 15 ages land in the right group.
- **V-004 (C-003)** `npm run build`, `npm run check`, `npm run check-preview`: VERIFIED. `npm run launch-check`: 44 tags left, as expected. Live address in a real browser: NOT VERIFIED yet.
