#!/usr/bin/env python3
"""Recursos gráficos del correo de confirmación de inscripción de Ultra Trail Larre®.

Genera en public/correo/ (se sirven desde https://ultratraillarre.org/correo/):
  hero-{es,eu,en}.gif     cabecera animada: la ruta real se dibuja sola, los controles se encienden,
                          los contadores de km y desnivel suben y entra el titular gigante.
                          El PRIMER fotograma es la composición completa (Outlook de escritorio solo muestra ese).
  cinta-{es,eu,en}.png    cinta inclinada con las cifras de la carrera.
  perfil.png              perfil de desnivel con salida/meta y controles confirmados (sin texto traducible).
  stories-{es,eu,en}.png  imagen 1080x1920 para compartir en stories («Estoy dentro»).

Datos: tools/data/ruta.json y tools/data/hechos.json (única fuente de cifras).
Requisitos: pip install cairocffi pillow ; fuentes Inter (sistema) e IBM Plex Mono (public/fonts, en .ttf instalado).
Uso: python3 tools/make-mail-assets.py
"""
import json, math, os, io
import cairocffi as cairo
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'public', 'correo')
os.makedirs(OUT, exist_ok=True)
RUTA = json.load(open(os.path.join(ROOT, 'tools', 'data', 'ruta.json')))
H = json.load(open(os.path.join(ROOT, 'tools', 'data', 'hechos.json')))

# Paleta del tema oscuro de la web (public/assets/larre.css)
BG = (0x0B, 0x09, 0x08); PAPER = (0x17, 0x12, 0x0F); INK = (0xF3, 0xEB, 0xDA); INK2 = (0xC2, 0xB7, 0xA1)
LINE = (0x3B, 0x32, 0x29); GRAN = (0xE5, 0x56, 0x5F); GLOW = (0xFF, 0x8A, 0x8F); BTN = (0xA3, 0x20, 0x2F)
SANS, MONO = 'Inter', 'IBM Plex Mono'

KM = H['km']; DPLUS = H['desnivelPositivo']
def thousands(n, lang): return f'{n:,}'.replace(',', ',' if lang == 'en' else '.')

TXT = {
    'es': {'hero': ['ESTÁS', 'DENTRO.'], 'tag': '[ PLAZA CONFIRMADA ]', 'ed': 'I EDICIÓN · 2027', 'date': '29—31 OCT 2027',
           'coord': '42.8439° N · 2.6766° O', 'gain': 'DESNIVEL', 'dist': 'DISTANCIA',
           'tape': ['227 KM', f'+{thousands(DPLUS, "es")} M', 'AUTOSUFICIENCIA', 'SIN SEÑALIZACIÓN', '29—31.10.2027', 'VITORIA-GASTEIZ'],
           'story': ['ESTOY', 'DENTRO.'], 'storySub': 'I Edición · 29—31 de octubre de 2027'},
    'eu': {'hero': ['BARRUAN', 'ZAUDE.'], 'tag': '[ PLAZA BERRETSITA ]', 'ed': 'I. EDIZIOA · 2027', 'date': '2027 URR 29—31',
           'coord': '42.8439° N · 2.6766° M', 'gain': 'DESNIBELA', 'dist': 'DISTANTZIA',
           'tape': ['227 KM', f'+{thousands(DPLUS, "eu")} M', 'AUTONOMIAN', 'SEINALERIK GABE', '2027.10.29—31', 'VITORIA-GASTEIZ'],
           'story': ['BARRUAN', 'NAGO.'], 'storySub': 'I. Edizioa · 2027ko urriaren 29tik 31ra'},
    'en': {'hero': ["YOU'RE", 'IN.'], 'tag': '[ PLACE CONFIRMED ]', 'ed': '1ST EDITION · 2027', 'date': '29—31 OCT 2027',
           'coord': '42.8439° N · 2.6766° W', 'gain': 'ELEVATION', 'dist': 'DISTANCE',
           'tape': ['227 KM', f'+{thousands(DPLUS, "en")} M', 'SELF-SUPPORTED', 'UNMARKED', '29—31.10.2027', 'VITORIA-GASTEIZ'],
           'story': ["I'M", 'IN.'], 'storySub': '1st Edition · 29—31 October 2027'},
}
CONTROLS = [('penacerrada', 'PEÑACERRADA'), ('laguardia', 'LAGUARDIA'), ('campezo', 'CAMPEZO'), ('agurain', 'AGURAIN')]

def rgb(c, a=1.0): return (c[0] / 255, c[1] / 255, c[2] / 255, a)

# ---------- ruta proyectada ----------
pts = RUTA['mapa']
lat0 = sum(p[0] for p in pts) / len(pts)
kx = math.cos(math.radians(lat0))
xy = [(p[1] * kx, -p[0]) for p in pts]
cum = [0.0]
for a, b in zip(xy, xy[1:]): cum.append(cum[-1] + math.hypot(b[0] - a[0], b[1] - a[1]))
TOT = cum[-1]
KM_MEAS = RUTA['medido']['km']
def frac_of_km(km): return min(1.0, km / KM_MEAS)

def fit(box):
    x0, y0, w, h = box
    xs = [p[0] for p in xy]; ys = [p[1] for p in xy]
    s = min(w / (max(xs) - min(xs)), h / (max(ys) - min(ys)))
    ox = x0 + (w - (max(xs) - min(xs)) * s) / 2 - min(xs) * s
    oy = y0 + (h - (max(ys) - min(ys)) * s) / 2 - min(ys) * s
    return [(ox + p[0] * s, oy + p[1] * s) for p in xy]

def point_at(P, f):
    d = f * TOT
    lo, hi = 0, len(cum) - 1
    while lo < hi - 1:
        m = (lo + hi) // 2
        if cum[m] <= d: lo = m
        else: hi = m
    seg = cum[hi] - cum[lo] or 1
    t = (d - cum[lo]) / seg
    return lo, (P[lo][0] + (P[hi][0] - P[lo][0]) * t, P[lo][1] + (P[hi][1] - P[lo][1]) * t)

def path(ctx, P, f):
    if f <= 0: return None
    i, end = point_at(P, f)
    ctx.move_to(*P[0])
    for p in P[1:i + 1]: ctx.line_to(*p)
    ctx.line_to(*end)
    return end

def font(ctx, fam, size, bold=False):
    ctx.select_font_face(fam, cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD if bold else cairo.FONT_WEIGHT_NORMAL)
    ctx.set_font_size(size)

def text(ctx, s, x, y, fam, size, col, bold=False, align='l', track=0.0):
    font(ctx, fam, size, bold)
    w = sum(ctx.text_extents(ch)[4] for ch in s) + track * size * max(0, len(s) - 1)
    if align == 'r': x -= w
    elif align == 'c': x -= w / 2
    ctx.set_source_rgba(*col)
    for ch in s:
        ctx.move_to(x, y); ctx.show_text(ch); x += ctx.text_extents(ch)[4] + track * size
    return w

def outline(ctx, s, x, y, fam, size, col, lw=2.0, track=0.0):
    font(ctx, fam, size, True)
    ctx.new_path()
    for ch in s:
        ctx.move_to(x, y); ctx.text_path(ch); x += ctx.text_extents(ch)[4] + track * size
    ctx.set_source_rgba(*col); ctx.set_line_width(lw); ctx.stroke()

def tw(ctx, s, fam, size, bold=False, track=0.0):
    font(ctx, fam, size, bold)
    return sum(ctx.text_extents(ch)[4] for ch in s) + track * size * max(0, len(s) - 1)

def dots(ctx, W, Hh, step=24, a=.11):
    ctx.set_source_rgba(*rgb(INK, a))
    for y in range(step // 2, Hh, step):
        for x in range(step // 2, W, step):
            ctx.arc(x, y, 1.3, 0, 2 * math.pi); ctx.fill()

def surface_to_pil(sf):
    W, Hh = sf.get_width(), sf.get_height()
    im = Image.frombuffer('RGBA', (W, Hh), bytes(sf.get_data()), 'raw', 'BGRA', 0, 1)
    return im.convert('RGB')

def ease(t): return 1 - (1 - t) ** 3

# ---------- cabecera animada ----------
HW, HH = 1200, 1040
ROUTE_BOX = (360, 135, 790, 490)

def hero_frame(lang, prog, title_t, base_layer=None):
    T = TXT[lang]
    sf = cairo.ImageSurface(cairo.FORMAT_ARGB32, HW, HH)
    ctx = cairo.Context(sf)
    ctx.set_source_rgba(*rgb(BG)); ctx.paint()
    dots(ctx, HW, HH)
    P = fit(ROUTE_BOX)
    # barra superior
    text(ctx, 'ULTRA·TRAIL·LARRE®', 56, 78, MONO, 26, rgb(INK), True, track=.08)
    text(ctx, T['ed'], HW - 56, 78, MONO, 24, rgb(INK2), False, 'r', track=.06)
    ctx.set_source_rgba(*rgb(LINE)); ctx.rectangle(56, 104, HW - 112, 2); ctx.fill()
    text(ctx, T['tag'], 56, 168, MONO, 26, rgb(GRAN), True, track=.08)
    text(ctx, T['coord'], 56, 206, MONO, 22, rgb(INK2), track=.03)
    # ruta fantasma
    ctx.set_line_join(cairo.LINE_JOIN_ROUND); ctx.set_line_cap(cairo.LINE_CAP_ROUND)
    path(ctx, P, 1.0); ctx.set_source_rgba(*rgb(INK, .13)); ctx.set_line_width(3); ctx.stroke()
    # ruta dibujada con brillo
    head = None
    if prog > 0:
        for w, a in ((22, .06), (13, .12), (7, .35)):
            path(ctx, P, prog); ctx.set_source_rgba(*rgb(GLOW, a)); ctx.set_line_width(w); ctx.stroke()
        head = path(ctx, P, prog); ctx.set_source_rgba(*rgb(GRAN)); ctx.set_line_width(5); ctx.stroke()
    # controles
    for key, name in CONTROLS:
        f = frac_of_km(RUTA['pasos'][key]['km'])
        _, (x, y) = point_at(P, f)
        lit = prog >= f
        ctx.new_path(); ctx.arc(x, y, 9, 0, 2 * math.pi)
        ctx.set_source_rgba(*rgb(BG)); ctx.fill_preserve()
        ctx.set_source_rgba(*(rgb(INK) if lit else rgb(INK, .35))); ctx.set_line_width(3); ctx.stroke()
        if lit:
            ctx.new_path(); ctx.arc(x, y, 4, 0, 2 * math.pi); ctx.set_source_rgba(*rgb(GRAN)); ctx.fill()
        side = 'r' if x < ROUTE_BOX[0] + ROUTE_BOX[2] * .45 else 'l'
        lx = x - 20 if side == 'r' else x + 20
        text(ctx, name, lx, y + 7, MONO, 19, rgb(INK) if lit else rgb(INK2, .45), lit, side, track=.06)
    # salida / meta
    sx, sy = P[0]
    ctx.rectangle(sx - 11, sy - 11, 22, 22); ctx.set_source_rgba(*rgb(INK)); ctx.fill()
    ctx.rectangle(sx - 5, sy - 5, 10, 10); ctx.set_source_rgba(*rgb(BTN)); ctx.fill()
    text(ctx, 'LA FLORIDA', sx + 22, sy + 34, MONO, 19, rgb(INK), True, track=.06)
    # cabeza
    if head and prog < 1:
        hx, hy = head
        for r, a in ((26, .10), (16, .22)):
            ctx.arc(hx, hy, r, 0, 2 * math.pi); ctx.set_source_rgba(*rgb(GLOW, a)); ctx.fill()
        ctx.arc(hx, hy, 8, 0, 2 * math.pi); ctx.set_source_rgba(*rgb(INK)); ctx.fill()
    # contadores
    km = KM * prog
    gain = int(round(DPLUS * prog / 10.0) * 10)
    y0 = 300
    text(ctx, T['dist'], 56, y0, MONO, 18, rgb(INK2), track=.1)
    text(ctx, f'{km:05.1f}'.replace('.', ',' if lang != 'en' else '.'), 56, y0 + 58, MONO, 54, rgb(INK), True)
    text(ctx, 'KM', 56 + tw(ctx, '000,0', MONO, 54, True) + 10, y0 + 58, MONO, 22, rgb(INK2))
    text(ctx, T['gain'], 56, y0 + 120, MONO, 18, rgb(INK2), track=.1)
    text(ctx, '+' + thousands(gain, lang), 56, y0 + 178, MONO, 54, rgb(INK), True)
    text(ctx, 'M', 56 + tw(ctx, '+' + thousands(DPLUS, lang), MONO, 54, True) + 10, y0 + 178, MONO, 22, rgb(INK2))
    text(ctx, T['date'], 56, y0 + 240, MONO, 22, rgb(GRAN), True, track=.06)
    # titular gigante (sangra por la derecha, como la marquesina de la web)
    l1, l2 = T['hero']
    size = 196
    base_y = HH - 56
    if title_t <= 0:
        outline(ctx, l1, 44, base_y - size * .86, SANS, size, rgb(INK, .28), 2, -.035)
        outline(ctx, l2, 44, base_y, SANS, size, rgb(GRAN, .45), 2, -.035)
    else:
        e = ease(title_t)
        off = (1 - e) * 160
        a = min(1.0, title_t * 1.6)
        text(ctx, l1, 44 - off * .6, base_y - size * .86, SANS, size, rgb(INK, a), True, track=-.035)
        w2 = text(ctx, l2, 44 + off, base_y, SANS, size, rgb(GRAN, a), True, track=-.035)
    return surface_to_pil(sf)

def make_hero(lang):
    frames, durs = [], []
    frames.append(hero_frame(lang, 1.0, 1.0)); durs.append(3200)     # composición completa (Outlook)
    frames.append(hero_frame(lang, 0.0, 0.0)); durs.append(350)      # apagado
    N = 46
    for i in range(1, N + 1):
        t = i / N
        frames.append(hero_frame(lang, ease(t) if t < 1 else 1.0, 0.0)); durs.append(55)
    for i in range(1, 7):
        frames.append(hero_frame(lang, 1.0, i / 6)); durs.append(45)
    # el último fotograma es idéntico al primero: el bucle no salta
    pal_src = frames[0].quantize(colors=96, method=Image.Quantize.MEDIANCUT)
    q = [f.quantize(palette=pal_src, dither=Image.Dither.NONE) for f in frames]
    out = os.path.join(OUT, f'hero-{lang}.gif')
    q[0].save(out, save_all=True, append_images=q[1:], duration=durs, loop=0, optimize=True, disposal=1)
    return out

# ---------- cinta (estática, inclinada como una cinta de balizamiento) ----------
TW_, TH_ = 1200, 210
def make_tape(lang):
    items = TXT[lang]['tape']
    sf = cairo.ImageSurface(cairo.FORMAT_ARGB32, TW_, TH_); ctx = cairo.Context(sf)
    ctx.set_source_rgba(*rgb(BG)); ctx.paint()
    size, band = 52, 92
    ctx.translate(TW_ / 2, TH_ / 2); ctx.rotate(math.radians(-3.2))
    # sombra y cinta
    ctx.rectangle(-TW_, -band / 2 + 8, TW_ * 2, band); ctx.set_source_rgba(0, 0, 0, .45); ctx.fill()
    ctx.rectangle(-TW_, -band / 2, TW_ * 2, band); ctx.set_source_rgba(*rgb(BTN)); ctx.fill()
    for yy in (-band / 2 + 6, band / 2 - 9):
        ctx.rectangle(-TW_, yy, TW_ * 2, 3); ctx.set_source_rgba(*rgb(INK, .55)); ctx.fill()
    x = -TW_ / 2 - 10
    k = 0
    while x < TW_:
        it = items[k % len(items)]; k += 1
        x += text(ctx, it, x, size * .36, SANS, size, rgb(INK), True, track=-.02) + 30
        d = 13  # rombo negro como separador
        ctx.new_path(); ctx.move_to(x + d, -d); ctx.line_to(x + 2 * d, 0); ctx.line_to(x + d, d); ctx.line_to(x, 0); ctx.close_path()
        ctx.set_source_rgba(*rgb(BG)); ctx.fill()
        x += 2 * d + 30
    out = os.path.join(OUT, f'cinta-{lang}.png')
    surface_to_pil(sf).quantize(colors=48, method=Image.Quantize.MEDIANCUT).save(out, optimize=False)
    return out

# ---------- perfil de desnivel ----------
def make_profile():
    W, Hh = 1200, 420
    sf = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, Hh); ctx = cairo.Context(sf)
    ctx.set_source_rgba(*rgb(PAPER)); ctx.paint()
    prof = RUTA['perfilKm']
    n = len(prof); lo, hi = 400, 1450
    L, R, T, B = 70, 40, 40, 70
    X = lambda k: L + (W - L - R) * k / (n - 1)
    Y = lambda e: Hh - B - (Hh - T - B) * (e - lo) / (hi - lo)
    for e in (500, 800, 1100, 1400):
        ctx.set_source_rgba(*rgb(LINE)); ctx.rectangle(L, Y(e), W - L - R, 1.5); ctx.fill()
        text(ctx, str(e), L - 12, Y(e) + 7, MONO, 18, rgb(INK2), align='r')
    # relleno degradado
    ctx.move_to(X(0), Hh - B)
    for k, e in enumerate(prof): ctx.line_to(X(k), Y(e))
    ctx.line_to(X(n - 1), Hh - B); ctx.close_path()
    g = cairo.LinearGradient(0, T, 0, Hh - B)
    g.add_color_stop_rgba(0, *rgb(GRAN, .55)); g.add_color_stop_rgba(1, *rgb(GRAN, .03))
    ctx.set_source(g); ctx.fill()
    ctx.move_to(X(0), Y(prof[0]))
    for k, e in enumerate(prof): ctx.line_to(X(k), Y(e))
    ctx.set_source_rgba(*rgb(GRAN)); ctx.set_line_width(3.5); ctx.set_line_join(cairo.LINE_JOIN_ROUND); ctx.stroke()
    # eje km
    for k in range(0, int(KM_MEAS) + 1, 50):
        kk = k * (n - 1) / KM_MEAS
        text(ctx, f'{k}', X(kk), Hh - B + 30, MONO, 18, rgb(INK2), align='c')
    text(ctx, 'KM', W - R, Hh - B + 30, MONO, 18, rgb(INK2), align='r')
    # controles
    for key, name in CONTROLS:
        kmv = RUTA['pasos'][key]['km']; kk = kmv * (n - 1) / KM_MEAS
        e = prof[min(n - 1, round(kk))]
        row = {'penacerrada': 0, 'laguardia': 1, 'campezo': 0, 'agurain': 1}[key]
        ctx.set_source_rgba(*rgb(INK, .55)); ctx.set_dash([4, 5]); ctx.move_to(X(kk), Y(e) - 10); ctx.line_to(X(kk), T + 14 + row * 24); ctx.set_line_width(1.5); ctx.stroke(); ctx.set_dash([])
        ctx.arc(X(kk), Y(e), 7, 0, 2 * math.pi); ctx.set_source_rgba(*rgb(PAPER)); ctx.fill_preserve(); ctx.set_source_rgba(*rgb(INK)); ctx.set_line_width(3); ctx.stroke()
        text(ctx, name, X(kk), T + 4 + row * 24, MONO, 16, rgb(INK), True, 'c', track=.05)
        text(ctx, f'{kmv:.0f}', X(kk), Hh - B - 12, MONO, 15, rgb(INK2), align='c')
    for kk, lab in ((0, 'LA FLORIDA'), (n - 1, '')):
        ctx.rectangle(X(kk) - 7, Y(prof[int(kk)]) - 7, 14, 14); ctx.set_source_rgba(*rgb(INK)); ctx.fill()
    out = os.path.join(OUT, 'perfil.png')
    surface_to_pil(sf).quantize(colors=64, method=Image.Quantize.MEDIANCUT).save(out, optimize=False)
    return out

# ---------- stories ----------
def make_story(lang):
    T = TXT[lang]
    W, Hh = 1080, 1920
    sf = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, Hh); ctx = cairo.Context(sf)
    ctx.set_source_rgba(*rgb(BG)); ctx.paint(); dots(ctx, W, Hh, 30)
    text(ctx, 'ULTRA·TRAIL·LARRE®', 72, 150, MONO, 34, rgb(INK), True, track=.08)
    text(ctx, T['ed'], 72, 200, MONO, 28, rgb(INK2), track=.06)
    P = fit((110, 300, 860, 760))
    ctx.set_line_join(cairo.LINE_JOIN_ROUND); ctx.set_line_cap(cairo.LINE_CAP_ROUND)
    for w, a in ((34, .06), (20, .12), (10, .35)):
        path(ctx, P, 1.0); ctx.set_source_rgba(*rgb(GLOW, a)); ctx.set_line_width(w); ctx.stroke()
    path(ctx, P, 1.0); ctx.set_source_rgba(*rgb(GRAN)); ctx.set_line_width(7); ctx.stroke()
    sx, sy = P[0]; ctx.rectangle(sx - 15, sy - 15, 30, 30); ctx.set_source_rgba(*rgb(INK)); ctx.fill()
    l1, l2 = T['story']
    size = 218 if max(len(l1), len(l2)) <= 7 else 196
    text(ctx, l1, 60, 1390, SANS, size, rgb(INK), True, track=-.035)
    text(ctx, l2, 60, 1390 + size * .88, SANS, size, rgb(GRAN), True, track=-.035)
    text(ctx, f'227 KM  ·  +{thousands(DPLUS, lang)} M', 72, 1760, MONO, 34, rgb(INK), True, track=.04)
    text(ctx, T['storySub'], 72, 1812, MONO, 28, rgb(INK2))
    text(ctx, '@ultratraillarre', 72, 1862, MONO, 28, rgb(GRAN), True)
    out = os.path.join(OUT, f'stories-{lang}.png')
    surface_to_pil(sf).save(out, optimize=False)
    return out

if __name__ == '__main__':
    import sys
    only = sys.argv[1:] or ['hero', 'cinta', 'perfil', 'stories']
    for lang in ('es', 'eu', 'en'):
        if 'hero' in only: print(make_hero(lang))
        if 'cinta' in only: print(make_tape(lang))
        if 'stories' in only: print(make_story(lang))
    if 'perfil' in only: print(make_profile())
    for f in sorted(os.listdir(OUT)): print(f, os.path.getsize(os.path.join(OUT, f)) // 1024, 'KB')
