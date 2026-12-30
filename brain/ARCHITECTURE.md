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
## A-003 (2026-12-29, C-009), replaces A-001 and A-002
- `public_html/`: the whole website. One folder with an `index.html` for each page, `css/site.css`, `js/site.js`, `img/`, `fonts/`, `404.html`, `robots.txt`, `.htaccess`.
- `public_html/js/site.js`: closes the phone menu, writes the trial message, loads a video after a tap. The WhatsApp number is its first setting.
- `public_html/img/`: the crest and two pictures, and the original drawings as SVG files. `shirts.svg` holds the home and away shirt, and pages add the number.
- `public_html/.htaccess`: the 404 page, security headers, caching, hidden files kept hidden. For Apache and LiteSpeed.
- `.cpanel.yml` and `tools/cpanel-deploy.sh`: the copy step behind cPanel's Deploy button, for a main domain.
- `tools/check.py`: checks after an edit, and with `--launch` the list of stand-ins. Python 3 only.
- `vercel.json`: Vercel publishes `public_html/` as it is, with no framework and no build.
**A-004 (2026-12-29).** The test address, https://kensington.dev.alfinega.com, is served by Alffy's cPanel. Git Version Control cloned this repository into `kensington-academy`, and the subdomain's document root is `kensington-academy/public_html`, so a pull is the whole deployment. That hosting has no AutoSSL, so the certificate comes from Let's Encrypt through the acme.sh already on the account, whose scheduled job also renews it.

**A-005 (2026-12-30). Pages after the second design.** Eight pages and a 404: home, academy, training, tournaments (shown as Matches and trips), news, gallery (Pictures and videos), join, contact (Find us). `/parents/`, `/safety/` and the four `/news/<story>/` addresses redirect, in `.htaccess` for cPanel and in `vercel.json` for Vercel. The form on Join us writes a message on the visitor's device and offers WhatsApp, SMS or email; the site stores nothing. Pictures are WebP with a 560 pixel copy for phones. Still no build step.

**A-006 (2026-12-30). After the third design.** Same files and addresses as A-005. In `css/site.css` a kit is a class (`k-yellow`, `k-blue`, `k-navy`, `k-orange`, `k-mint`) that sets the ground, the print and the button colours; the header and the first block carry it. The invitation to join is the top part of the footer on every page except Join us. The shirts in the week are SVG written into the page.

**A-007 (2026-12-30). The public site.** https://kensingtonug.com is the main domain of the academy's own cPanel account at Namecheap. Git Version Control cloned this repository into `kensington-academy`, and Deploy HEAD Commit copies `public_html/` into the domain's folder. To bring in a change: push to `alffy`, then in that cPanel Update from Remote, then Deploy HEAD Commit. The hosting supplied the certificate, valid until 16 July 2027.
