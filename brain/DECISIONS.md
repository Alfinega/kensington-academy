# Decisions
- **D-001 (2026-12-28)** The name is "Kensington Academy", with "Football academy, Kampala" under it.
- **D-002** Orange, navy, sky and sun colours, from the kit. Main picture: training shirts pegged to a crossbar, growing from 3 to 17, under the academy's own line.
- **D-003** No photos of children and no copied crest. Drawings hold the places.
- **D-004** The trial form asks for the parent's name and phone and the child's age only.
- **D-005** The child safety page carries proposed wording. The academy publishes only what is true for it.
- **D-006** Static export, so hosting stays open.
- **D-007** No prices. The fees answer is a stand-in.
- **D-008** No database. Nothing on the site needs one.
- **D-009** While it is a preview, every page says so at the top, news is tagged as a draft, and `noindex` keeps search engines out. Crawling stays allowed so that they can read the `noindex`.
- **D-010** Client notes stay outside this public repository.
- **D-011 (2026-12-29), amends D-003** The academy's own crest and two pictures are used. Pictures here are wide or from behind, with one side view and one name on a shirt blurred. This repository is public and keeps its history, so pictures with faces stay out of it until the families agree.
- **D-012** Videos stay on the academy's own channel. Nothing loads from YouTube until a visitor taps play. No video that is about one child is shown.
- **D-013** Children's names, scorers included, stay off the site, even where the academy has posted them.
- **D-014** Facts from public sources name the source on the page. Where sources disagree, the point stays with the academy.
- **D-015 (2026-12-29), replaces the Next.js part of A-001 and D-006** The site is plain HTML, CSS and one small script. Why: the owner needs it to go from this repository to any cPanel account with no Node app, no build and nothing to install. Next.js wrote plain pages too, but only after a build, so the repository itself could not be served, and pages were 2 to 5 times larger than they needed to be.
- **D-016** The site stands in `public_html/`, the name cPanel uses, so `brain/`, `tools/` and `.git` are never inside a web folder. A subdomain points straight at it. The main domain, whose folder cPanel fixes, gets a copy through the Deploy button.
- **D-017** The header and footer are written out on every page. That is the price of having no build step. `tools/check.py` fails when a page's copy differs.
- **D-018** The Deploy button never overwrites another website. `tools/cpanel-deploy.sh` stops unless the folder is empty or already holds this site.

**D-019 (2026-12-30). The design idea: a sentence that grows.** The academy wrote "Let them play, let them smile, let them grow." The home page opens with those words over three of its own photos. Each photo and each phrase is bigger than the one before, like children lined up by height. Everything else stays quiet.
- Colour: the current match shirt. Yellow `#ffd21f`, shirt blue `#1c3f94`, ink `#12265e`, sock red `#d9232e`, tracksuit orange `#ff5a1f`, and the mint of the older kit `#74dcc8`. A page takes one kit colour.
- Name: set as on the shirt chest, KENSINGTON over a line over ACADEMY.
- Pictures: the academy's phone photos lead, square-cornered, at sizes they can carry. No drawings, no cards, no shadows, no gradients.
- Words: the academy's own, or a plain fact with its source.
Rejected: a full-width action photo with a headline on it (every club site has one, and the photos are too small for it); keeping the drawn shirts, hills and bus (they stood in for pictures we now have).

**D-020 (2026-12-30). Children's faces may appear; replaces D-003, D-011 and D-013.** Reason: P-004. Limits that stay: no full name, age or school beside a face, no picture of a child hurt, upset or undressed, and the gallery page tells families how to have a picture taken down.

**D-021 (2026-12-30). No stand-ins.** What the academy has not published is left out: training days, fees, staff names, trial rules, the safety policy. Pages For parents, Child safety and the four story pages are folded into Join, News and Matches, and their old addresses lead there.

**D-022 (2026-12-30). The holiday kits become a week.** Five blocks, shirt colour above and sock colour below, on the Training page. It is the academy's own rule, useful to a parent, and no other academy site has it. It carries its date, because the next holiday may differ. Pictures from Spain that show only another club's children were left out.

**D-023 (2026-12-30). The design idea: every page opens as a Kensington shirt. Replaces the opening of D-019.**
What was wrong with the second design: every page used the same recipe (a flat block with a boxed photo, white bands, an orange box); a parent on a phone passed two screens before seeing how to join; too many soft pictures at the same size.
- The title is printed the way the name is on the academy's own chest: two lines of heavy capitals with a rule between.
- Each page wears one kit: home, news and find us yellow, training blue, matches and pictures navy with orange print, the academy orange, join mint with red print.
- A real player, cut out of one of the academy's photos, stands in front of the print. Each cutout holds only children who were in that photo together. Nobody is moved into a picture with somebody else, and faces, bodies and clothes are not altered. The ground is a flat colour, never another place.
- The holiday kits (D-022) hang on a washing line as drawn shirts with their socks. The footer stands on a red sock with white hoops.
- One movement: the player steps up once when the page opens, and not at all for people who ask for less motion.
- Fewer pictures, 45 files instead of 58, larger, and none stretched. The four facts a parent looks for stand right under the first block. The form is on the first screen of Join us.
Rejected: a line-up of all the cutouts, smallest to tallest, because it would put children together who were never photographed together; slashes from the match shirt behind the name, because they made it hard to read.

**D-024 (2026-12-30). One branch serves the public site and the test copies.** The preview line and the `noindex` line are gone from the pages. The test copies are kept out of search engines by a header instead: `.htaccess` sends it on addresses that hold `.dev.`, and `vercel.json` sends it always. The address without www is the main one. Replaces the launch step in R-007.

**D-025 (2026-12-30). How the site is made findable.** Follows Google's guide on generative AI features, which says that this is ordinary search work and that no special files or markup are needed.
- Titles and descriptions name the academy, the place and the ages, each page its own.
- One `SportsActivityLocation` block, the same on the home page and on Find us, says who, where, when and how to reach the academy. Inner pages carry their path back to the home page. `tools/check.py` fails if the block says something the page does not.
- Parents' questions are answered in plain words on Join us, visible to everyone.
Left out on purpose: `llms.txt` (Google does not use it), `FAQPage` markup (Google stopped showing it in May 2026), ratings or reviews, a founding date, the FUFA certificate in the markup (it runs out in 2027 and would go stale unseen), and pages made only for search words.

**D-026 (2026-12-30). The founding date is in after all.** Amends D-025: the academy's own LinkedIn page states it and the owner approved it (P-009). It stands in words on The academy, and in that page's block as a short `Organization` entry with the same `@id`, so the full block on the home page and Find us stays the same. New pictures are shown no larger than their own size (`.inset`), because the copies are small.

**D-027 (2027-01-01). The Facebook finds.** The second 2022 title stands on Matches and trips and in The years so far. Johannesburg and the Uganda Cancer Institute stand in News and in The years so far, with their pictures. All four pictures are in Pictures, the last three under More days together. The two players stand in Who we are, without names or ages. Pictures are the academy's own, cropped only; the Johannesburg one was made a little lighter as a whole.

**D-027, amended 2027-01-01.** In Pictures all four stand together under More days together: on a row of its own under Training in Kisaasi, the portrait was cut through the faces.
