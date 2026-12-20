"""Dossier de patrocinio de Ultra Trail Larre® en PDF (A4, ES y EN).

Fuente: docs/dossier/*.html (las páginas del artefacto «Dossier de patrocinio 2027», con las fechas
y el tiempo límite de 60 h al día) y docs/dossier/corredores.jpg. Salida:
public/descargas/ultra-trail-larre-dossier-patrocinio-{es,en}.pdf
Requisitos: pip install playwright; Chrome (CHROME_PATH) o el Chromium de Playwright.
Uso: python3 tools/make-dossier.py
"""
import re, asyncio, os
from playwright.async_api import async_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'docs', 'dossier')
F = os.path.join(ROOT, 'public', 'fonts') + '/'
fonts = ''.join(f"@font-face{{font-family:'{fam}';font-weight:{w};src:url('file://{F}{fn}')}}" for fam, w, fn in [
    ('Inter', 400, 'inter-latin-400-normal.woff2'), ('Inter', 600, 'inter-latin-600-normal.woff2'), ('Inter', 800, 'inter-latin-800-normal.woff2'),
    ('IBM Plex Mono', 400, 'ibm-plex-mono-latin-400-normal.woff2'), ('IBM Plex Mono', 500, 'ibm-plex-mono-latin-500-normal.woff2'),
    ('IBM Plex Mono', 600, 'ibm-plex-mono-latin-600-normal.woff2'), ('IBM Plex Mono', 700, 'ibm-plex-mono-latin-700-normal.woff2')])
def page(name):
    s = open(os.path.join(SRC, name + '.html')).read()
    helmet = re.search(r'<helmet>(.*?)</helmet>', s, re.S).group(1)
    helmet = re.sub(r'<link[^>]*>', '', helmet)
    body = re.search(r'</helmet>(.*?)<script type="text/x-dc"', s, re.S).group(1)
    return helmet, body
pages = {'es': ['Main', 'Audiencia', 'Patrocinio'], 'en': ['Main_EN', 'Audience_EN', 'Sponsorship_EN']}
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(**({'executable_path': os.environ['CHROME_PATH']} if os.environ.get('CHROME_PATH') else {}), args=['--no-sandbox'])
        for L, ps in pages.items():
            parts = [page(n) for n in ps]
            css = parts[0][0]
            html = f"""<!doctype html><html lang="{L}"><head><meta charset="utf-8"><title>Ultra Trail Larre® · {'Dossier de patrocinio' if L=='es' else 'Sponsorship deck'} 2027</title>
<style>{fonts}@page{{size:210mm 297mm;margin:0}}html,body{{margin:0;background:#0B0908}}.pg{{width:794px;height:1123px;overflow:hidden;break-after:page}}.pg:last-child{{break-after:auto}}</style>{css}</head><body>
{''.join(f'<div class="pg">{body}</div>' for _, body in parts)}</body></html>"""
            tmp = os.path.join(SRC, f'.dossier-{L}.html'); open(tmp, 'w').write(html)
            pg = await b.new_page(viewport={'width': 794, 'height': 1123})
            await pg.goto('file://' + tmp, wait_until='networkidle')
            await pg.evaluate('document.fonts.ready')
            await pg.pdf(path=os.path.join(ROOT, 'public', 'descargas', f'ultra-trail-larre-dossier-patrocinio-{L}.pdf'), width='210mm', height='297mm', print_background=True)
            os.remove(tmp)
        await b.close()
asyncio.run(main())
