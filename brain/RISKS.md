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
