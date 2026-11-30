#!/usr/bin/env python3
"""Regenerate the Figma-ready SVGs from src/.
Needs: pip install playwright && playwright install chromium
Usage: python3 tools/export_svg.py
Writes export/cards/*.svg (81 files, 70x120 mm = 198.43x340.16 pt each),
export/potion-tarot-figma.svg (one sheet, every card a named group) and
export/potion-tarot-cards-svg.zip."""
import json, re, pathlib, zipfile
from playwright.sync_api import sync_playwright
R = pathlib.Path(__file__).resolve().parent.parent
T, E = R/'tools', R/'export'
EDITS = json.loads((R/'src'/'deck.json').read_text()).get('edits', {})
cards = json.loads((R/'src'/'cards.json').read_text())
for k, v in EDITS.items(): cards[int(k)].update(v)
(T/'cards.js').write_text('const CARDS=' + json.dumps(cards, ensure_ascii=False) + ';\n')
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page()
    pg.goto((T/'export.html').as_uri()); pg.wait_for_function("document.title==='done'", timeout=120000)
    out = pg.evaluate('window.EXPORT'); b.close()
backs, fronts = out[78:], out[:78]
ordered = backs + fronts
NS = 'xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"'
safe = lambda n: re.sub(r'[^A-Za-z0-9]+', '_', n.replace(' · ', ' ')).strip('_')
cd = E/'cards'; cd.mkdir(parents=True, exist_ok=True)
for f in cd.glob('*.svg'): f.unlink()
for i, c in enumerate(ordered):
    (cd/f'{i:02d}_{safe(c["name"])}.svg').write_text(
        f'<svg {NS} viewBox="0 0 320 548.57" width="198.43" height="340.16">{c["inner"]}</svg>')
# sheet: rows of 14, one section per group
W, H, GX, GY, COLS = 320, 548.57, 60, 130, 14
secs = [('CARD BACKS', backs), ('MAJOR ARCANA', fronts[:22])] + \
       [(s.upper(), fronts[22+14*k:36+14*k]) for k, s in enumerate(['Wands','Cups','Swords','Pentacles'])]
y, body = 0, []
for title, items in secs:
    body.append(f'<text x="60" y="{y+100:.2f}" font-family="Cinzel" font-size="34" font-weight="600" fill="#4b2a7a" letter-spacing="4">{title}</text>')
    for j, c in enumerate(items):
        x = GX + (j % COLS)*(W+GX); yy = y + GY + (j//COLS)*(H+GX)
        body.append(f'<g id="{safe(c["name"])}" transform="translate({x} {yy:.2f})">{c["inner"]}</g>')
    y += GY + ((len(items)-1)//COLS)*(H+GX) + H
y += GX  # bottom margin
SW = GX + COLS*(W+GX); pt = 198.43/320
(E/'potion-tarot-figma.svg').write_text(
    f'<svg {NS} viewBox="0 0 {SW} {y:.2f}" width="{SW*pt:.2f}" height="{y*pt:.2f}"><rect width="{SW}" height="{y:.2f}" fill="#f4efe6"/>' + ''.join(body) + '</svg>')
with zipfile.ZipFile(E/'potion-tarot-cards-svg.zip', 'w', zipfile.ZIP_DEFLATED) as z:
    for f in sorted(cd.glob('*.svg')): z.write(f, f'potion-tarot-cards/{f.name}')
print('exported', len(ordered), 'cards')
