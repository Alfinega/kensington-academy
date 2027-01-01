# Risks
- **R-001 (2026-12-28)** A visitor could take the preview for the academy's official site. The strip on every page, the tags and `noindex` reduce this. It ends when the academy approves the site.
- **R-002** Safety promises the academy does not keep would mislead parents. D-005.
- **R-003** Setting `site.preview` to false too early. The build stops while any stand-in is left.
- **R-004 (2026-12-29)** The academy has not yet approved the use of its crest, pictures and videos here. The preview strip and `noindex` stay until it does.
- **R-005 (2026-12-29)** The crest was rebuilt from a screen picture, and its lowest tip was redrawn. The original file must replace it.
- **R-006 (2026-12-29)** Words that stand in more than one place, such as group times, can drift apart when edited by hand. The README lists the places.
- **R-007 (2026-12-29)** The preview line and `noindex` must now be deleted on every page at launch. `tools/check.py` fails if a page keeps one without the other, and `--launch` fails while a stand-in is left. It cannot stop a push.
- **R-008 (2026-12-29)** cPanel does not fetch from GitHub by itself. After a push, somebody presses Update from Remote, or the cPanel copy stays on the older version.
- **R-003, amended 2026-12-29** No build stops an early launch any more. See R-007.

**R-009 (2026-12-30).** Families agreed things with the academy, not with us. The academy should confirm that every family pictured is happy to be on a website. Until then the site stays hidden from search engines.

**R-010 (2026-12-30).** The pictures are screen-size copies, 440 to 1200 pixels wide. They are sharp at the sizes used, but the originals would be better on large screens. Ask the academy for them.

**R-011 (2026-12-30).** WhatsApp is offered on the academy's published phone number, but nobody has confirmed that the number uses WhatsApp. SMS, email and a call stand beside it for that reason.

**R-012 (2026-12-30).** Two cutouts are small, the boy on Join us (460 pixels high) and the boy on Find us (495). They are shown near that size, and look slightly soft on sharp screens. Original photos from the academy would fix it (R-010).

**R-013 (2026-12-30).** The site goes public before the academy has confirmed that every family pictured agrees (R-009) and that the phone number uses WhatsApp (R-011). The owner decided this. The gallery page tells families how to have a picture taken down; a call, SMS and email stand beside WhatsApp.

**R-014 (2026-12-30).** The hours, the training days of April 2026 and the FUFA certificate now stand in more places. When one changes, change Join us, Training, Find us, the home page and both blocks for search engines. The certificate's own text says it expires on 31 January 2027.

**R-015 (2027-01-01).** The picture of two players on The academy and in Pictures is a close view of two children, and the academy has not yet confirmed that the families agree (R-009). The owner decided to show it. To take it down: remove the `two-girls` line from `academy/index.html` and `gallery/index.html` and delete both files in `img/`.
