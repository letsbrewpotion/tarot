#!/usr/bin/env python3
"""Build the page from src/.   Usage: python3 build.py     (Python 3 only, nothing to install)

Writes:
  site/index.html     the page to open, host or share (card draw + built-in deck studio)
  dist/artifact.html  the same page shaped for publishing as a Claude artifact

The deck data (your text edits, your own cards, what's in the draw) lives INSIDE the page,
in <script id="deck-data">. The studio's Save button rewrites the page with new data, so
normally you never need to run this script. Run it only after changing the code in src/.
It reads the starting data from src/deck.json; to rebuild from a page you've edited in the
studio, first run:  python3 build.py --take-data site/index.html
"""
import json, pathlib, re, sys
R = pathlib.Path(__file__).resolve().parent
S = R / 'src'
MODULES = ['logo','lib','creatures','frame','samples','majors','minors','scenes2','back','deckdata','draw','studio']
DESC = 'One-card guidance from the universe. Draw a card from the Potion tarot deck.'
ICON = ("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E"
        "%3Crect width='64' height='64' rx='14' fill='%23341a58'/%3E"
        "%3Cpath d='M40 14a19 19 0 1 0 0 36a15 15 0 1 1 0-36z' fill='%23d9b65a'/%3E%3C/svg%3E")
HEAD_STANDALONE = ('<!doctype html><html lang="en"><head><meta charset="utf-8">'
    '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
    f'<meta name="description" content="{DESC}"><meta property="og:title" content="TAROT by potion">'
    f'<meta property="og:description" content="{DESC}"><meta name="theme-color" content="#1f1236">'
    f'<link rel="icon" href="{ICON}"></head><body>\n')
# The exact document skeleton claude.ai artifacts use, so the page can republish itself there.
HEAD_ARTIFACT = ('<!doctype html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1,viewport-fit=cover">'
    '<style>:root{color-scheme:light;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}'
    'html{scroll-padding-top:env(safe-area-inset-top,0px)}body{margin:0;padding:0;font:14px -apple-system,BlinkMacSystemFont,sans-serif;background:#fff;color:#000}'
    'img{max-width:100%}[hidden]:not([hidden=until-found i]){display:none!important}</style></head><body>\n')

def js_str(s):  # a JS string literal that can't close the <script> it sits in
    return json.dumps(s, ensure_ascii=False).replace('</', '<\\/')

def main():
    if '--take-data' in sys.argv:
        src = pathlib.Path(sys.argv[sys.argv.index('--take-data') + 1]).read_text()
        m = re.search(r'<script type="application/json" id="deck-data">(.*?)</script>', src, re.S)
        (S/'deck.json').write_text(json.dumps(json.loads(m.group(1)), ensure_ascii=False, indent=1))
        print('took deck data from', sys.argv[sys.argv.index('--take-data') + 1])
    shell = (S/'draw.html').read_text()
    brief = json.loads((S/'cards.json').read_text())
    deck = json.loads((S/'deck.json').read_text())
    js = ('const SHELL=' + js_str(shell) + ';\nconst HEAD_STANDALONE=' + js_str(HEAD_STANDALONE) +
          ';\nconst HEAD_ARTIFACT=' + js_str(HEAD_ARTIFACT) + ';\nconst BRIEF=' + json.dumps(brief, ensure_ascii=False) + ';\n')
    js += ''.join((S/f'{m}.js').read_text() + '\n' for m in MODULES)
    assert '</script' not in js.lower(), 'a module contains </script'
    data = json.dumps(deck, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c')
    def page(head):  # must match buildDoc() in src/studio.js
        return head + shell + '\n<script type="application/json" id="deck-data">' + data + '</script>\n<script>' + js + '</script>\n</body></html>\n'
    (R/'site').mkdir(exist_ok=True); (R/'dist').mkdir(exist_ok=True)
    (R/'site'/'index.html').write_text(page(HEAD_STANDALONE))
    (R/'dist'/'artifact.html').write_text(page(HEAD_ARTIFACT))
    print('built site/index.html', len(page(HEAD_STANDALONE))//1024, 'KB')

if __name__ == '__main__':
    main()
