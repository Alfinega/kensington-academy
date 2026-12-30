#!/usr/bin/env python3
"""Checks the pages after an edit. Needs Python 3 and nothing else.

python3 tools/check.py            links, headings, labels, contrast, and that the header and footer match everywhere
python3 tools/check.py --launch   also lists the stand-ins, and fails until none are left
"""
import re, sys
from html.parser import HTMLParser
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent / 'public_html'
HOME = 'https://kensingtonug.com'
VOID = set('area base br col hr img input link meta source'.split())
bad, stand_ins, links = [], [], 0


class Page(HTMLParser):
    def __init__(self, text):
        super().__init__()
        self.open, self.all, self.words = [], [], []
        self.feed(text)
        if self.open: bad.append(f'{name}: not closed: {[t["tag"] for t in self.open]}')

    def handle_starttag(self, tag, attrs):
        el = {'tag': tag, 'text': '', 'up': [e['tag'] for e in self.open], **dict(attrs)}
        self.all.append(el)
        if tag not in VOID: self.open.append(el)

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if tag not in VOID: self.open.pop()

    def handle_endtag(self, tag):
        if tag in VOID: return
        if not self.open or self.open[-1]['tag'] != tag: bad.append(f'{name}: </{tag}> closes the wrong thing, near line {self.getpos()[0]}')
        else: self.open.pop()

    def handle_data(self, data):
        for e in self.open: e['text'] += data

    def find(self, *tags): return [e for e in self.all if e['tag'] in tags]


def exists(address):
    path = SITE / address.split('#')[0].split('?')[0].lstrip('/')
    return (path / 'index.html').is_file() if address.split('#')[0].endswith('/') else path.is_file()


def shared(text, part):
    block = re.search(rf'<!-- {part}: .*?<!-- END {part} -->', text, re.S)
    if not block: return None
    text = block[0].replace(' aria-current="page"', '')
    text = re.sub(r'class="top k-\w+"', 'class="top"', text)  # the header wears the kit of its page
    text = re.sub(r'<div class="wrap come">.*?(?=<div class="ground">)', '', text, flags=re.S)  # Join us has no invitation to join
    return re.sub(r'\s+', ' ', text)


pages = sorted(SITE.rglob('*.html'))
first = (SITE / 'index.html').read_text()
for f in pages:
    name = str(f.relative_to(SITE))
    text = f.read_text()
    page = Page(text)
    say = lambda m: bad.append(f'{name}: {m}')
    if 'class="strip"' in text: say('the preview line is back, and this site is public')
    if bool(re.search(r'name="robots" content="noindex', text)) != (name == '404.html'): say('only the 404 page may keep search engines out')
    if name != '404.html' and f'rel="canonical" href="{HOME}/{name.replace("index.html", "")}"' not in text: say('the canonical address is missing or wrong')
    if len(page.find('h1')) != 1: say('needs exactly one h1')
    if not page.find('title')[0]['text'].strip(): say('no title')
    if not page.find('html')[0].get('lang'): say('no language')
    ids = [e['id'] for e in page.all if e.get('id')]
    for x in {i for i in ids if ids.count(i) > 1}: say(f'id used twice: {x}')
    for a in page.find('a'):
        links += 1
        to = a.get('href')
        if not to: say('link with no address')
        elif to.startswith('/') and not exists(to): say(f'broken link {to}')
        elif to.startswith('#') and to[1:] not in ids: say(f'broken link {to}')
        elif not re.match(r'/|#|https://|tel:|mailto:|sms:', to): say(f'link must start with /, https://, tel:, mailto: or sms:: {to}')
        if not a['text'].strip() and a.get('aria-hidden') != 'true': say(f'link with no words {to}')
    for e in page.find('input', 'select', 'textarea'):
        if 'label' not in e['up'] and not any(l.get('for') == e.get('id') for l in page.find('label')): say(f'field with no label {e.get("id")}')
    for e in page.find('img', 'script', 'link', 'use'):
        src = e.get('src') or e.get('href')
        if e.get('rel') == 'canonical': continue
        if src.startswith('http'): say(f'loads from outside: {src}')
        elif not exists(src): say(f'missing file {src}')
        for part in (e.get('srcset') or '').split(','):
            if part and not exists(part.split()[0]): say(f'missing file {part.split()[0]}')
        if e['tag'] == 'img' and 'alt' not in e: say(f'picture with no alt {src}')
    for part in ('HEADER', 'FOOTER'):
        if shared(text, part) != shared(first, part): say(f'the {part.lower()} differs from the home page')
    here = '/' + name.replace('index.html', '')
    marked = {e['href'] for e in page.find('a') if e.get('aria-current')}
    if marked - {here}: say(f'the menu marks the wrong page: {marked}')
    if f'href="{here}">' in (shared(text, 'HEADER') or '') and here != '/' and not marked: say('the menu does not mark this page')
    main = page.find('main')[0]['text']
    if re.search('[\u2013\u2014]', page.find('body')[0]['text']): say('contains a dash')
    if re.search(r'lorem|UGX|\bshs?\b', main, re.I): say('filler or a price')
    stand_ins += [f'{name}: {" ".join(e["text"].split())}' for e in page.all if e.get('class') == 'sample' and 'main' in e['up']]

css = (SITE / 'css/site.css').read_text()
for u in re.findall(r'url\((/[^)]+)\)', css):
    if not exists(u): bad.append(f'site.css: missing file {u}')
colour = {k: v if len(v) == 6 else ''.join(c * 2 for c in v) for k, v in re.findall(r'--(\w+): #(\w+)', css + '--white: #ffffff')}


def light(h):
    r, g, b = (c / 12.92 if c <= .03928 else ((c + .055) / 1.055) ** 2.4 for c in (int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)))
    return .2126 * r + .7152 * g + .0722 * b


for a, b in [('ink', 'yellow'), ('blue', 'yellow'), ('ink', 'orange'), ('ink', 'mint'), ('white', 'blue'), ('white', 'ink'), ('soft', 'white'), ('red', 'white'), ('orange', 'ink')]:
    x, y = sorted((light(colour[a]), light(colour[b])), reverse=True)
    if (x + .05) / (y + .05) < 4.5: bad.append(f'site.css: {a} on {b} is hard to read')

print(f'{len(pages)} pages, {links} links checked. {len(stand_ins)} stand-ins left.')
if '--launch' in sys.argv:
    print('\n'.join(stand_ins))
    if stand_ins: bad.append('stand-ins are still on the site')
if bad: sys.exit('\n'.join(bad))
print('All checks passed')
