# Kensington Academy website

Plain HTML, CSS and a little JavaScript. There is nothing to install and nothing to build: the folder `public_html/` is the website.

## Put it on a cPanel account

You need the repository's address, `https://github.com/Alfinega/kensington-academy.git`. The site must sit at the top of a domain or subdomain, not in a subfolder of one.

**On a subdomain or an extra domain (simplest)**

1. In cPanel open **Git Version Control**, press **Create**, paste the address, set the repository path to `kensington-academy`, and press **Create**.
2. Open **Domains**, press **Create A New Domain**, type the domain, untick the shared document root, and set the document root to `kensington-academy/public_html`.

**On the account's main domain**

1. Create the repository as in step 1 above.
2. Press **Manage** beside it, then **Pull or Deploy**, then **Deploy HEAD Commit**. This copies the site into the main domain's folder. It stops if another website is already there.

**With no Git on the account:** press **Code**, then **Download ZIP** on GitHub, and upload what is inside `public_html/` with cPanel's **File Manager**. Turn on **Show Hidden Files** there, so that `.htaccess` goes too.

Then check that `https://` opens. Most accounts issue the certificate by themselves within a few hours. If yours does not, look for **SSL/TLS Status** or your host's own SSL tool in cPanel. Once it opens, turn on **Force HTTPS Redirect** for the domain in **Domains**.

**To bring in later changes:** Git Version Control, **Manage**, **Pull or Deploy**, **Update from Remote**. On a main domain, press **Deploy HEAD Commit** after it.

## Change something

- **Words:** edit the page itself. `public_html/training/index.html` is the page `/training/`.
- **Group names, ages, days and times** stand in four places: the home page, Training, For parents, and the ages in the form on Book a trial.
- **Header and footer** are written out on every page, between `HEADER` and `FOOTER` marks. Change them with find and replace across the folder.
- **WhatsApp:** put the academy's number in the first lines of `public_html/js/site.js`. The trial form then opens WhatsApp with the message ready. Until then it shows the message and sends nothing. The site stores nothing.
- **Colours and layout:** `public_html/css/site.css`.
- **After an edit:** `python3 tools/check.py` finds broken links, unclosed tags and pages whose header or footer differ. It needs Python 3 and nothing else.

## When the academy approves the site

1. Replace every stand-in. `python3 tools/check.py --launch` lists them.
2. On every page delete the preview line (`<p class="strip">`) and the `noindex` line, which keeps search engines out.

## Where things are

| Folder | What it holds |
|---|---|
| `public_html/` | The website, and the only folder a visitor can reach |
| `tools/` | The checker, and the copy step behind cPanel's Deploy button |
| `brain/` | Project records, starting at `brain/README.md` |

The test copy is at https://kensington.dev.alfinega.com, on Alffy's own cPanel, set up the first way. Vercel also publishes `public_html/` from the branch `alffy`, set in `vercel.json`. Fonts: Sofia Sans and Sofia Sans Extra Condensed, SIL Open Font License, in `public_html/fonts/`.
