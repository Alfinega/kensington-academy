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
- **Pictures:** put a WebP in `public_html/img/` and point an `<img>` at it, with its real `width` and `height` and a line of `alt`. A picture over 680 pixels wide also has a small copy ending in `-s.webp`, named in `srcset`, so phones load less. In Pictures and videos, `--r` is ten times the width divided by the height.
- **A video:** copy a `<div class="video">` block and change `data-video` to the code at the end of the YouTube address.
- **News:** copy an `<article>` in `public_html/news/index.html` to the top.
- **Header and footer** are written out on every page, between `HEADER` and `FOOTER` marks. Change them with find and replace across the folder.
- **Phone, WhatsApp and email** stand in the footer, on Join us, on Find us and in the invitation above the footer. Search the folder for `788` and `gmail`.
- **Colours and layout:** `public_html/css/site.css`. The kits are at the top: a page wears one through `k-yellow`, `k-blue`, `k-navy`, `k-orange` or `k-mint`, on the header and on its first block.
- **The first block** is a shirt: a title of two short lines (`print`) and a player cut out of one photo (`cut-*.webp`, with a see-through ground) standing in front of it.
- **Search engines:** each page has its own `title` and `description`. The home page and Find us also hold the academy's phone, place, hours and accounts in a block marked `application/ld+json`. Change it in both when one of them changes; the check below tells you if they differ from the page. Put the new date in `lastmod` in `public_html/sitemap.xml`.
- **After an edit:** `python3 tools/check.py` finds broken links, unclosed tags and pages whose header or footer differ. It needs Python 3 and nothing else.

## The public address

The site's address is https://kensingtonug.com. It stands in the head of every page (`canonical` and `og:` lines), in `public_html/sitemap.xml`, in `public_html/robots.txt` and at the top of `tools/check.py`. If the address ever changes, search the folder for `kensingtonug.com` and replace it. `public_html/img/share.jpg` is the picture that shows when the link is sent on WhatsApp or Facebook. Addresses that hold `.dev.`, and the Vercel copy, tell search engines to stay out.

## Where things are

| Folder | What it holds |
|---|---|
| `public_html/` | The website, and the only folder a visitor can reach |
| `tools/` | The checker, and the copy step behind cPanel's Deploy button |
| `brain/` | Project records, starting at `brain/README.md` |

The public site is https://kensingtonug.com, on the academy's own cPanel, set up the second way. The test copy is at https://kensington.dev.alfinega.com, on Alffy's own cPanel, set up the first way. Vercel also publishes `public_html/` from the branch `alffy`, set in `vercel.json`. Fonts: Sofia Sans and Sofia Sans Extra Condensed, SIL Open Font License, in `public_html/fonts/`. Pictures and videos belong to Kensington Football Academy.
