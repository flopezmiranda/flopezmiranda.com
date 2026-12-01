"""Genera la portada de cada escrito (src/content/blog/*.md).

Uso:
    python scripts/make_covers.py

Crea public/img/covers/<slug>.webp (1600x900, portada del artículo y tarjetas) y
public/og/blog/<slug>.png (1200x630, imagen al compartir). También genera portadas para las
50 publicaciones de "Lo más leído" en public/img/covers/posts/ y public/og/posts/. El dibujo depende del tema
(palabras clave del título) y los colores de la categoría.
"""

import json
import math
import re
import unicodedata
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
BLOG = ROOT / 'src' / 'content' / 'blog'
COVERS = ROOT / 'public' / 'img' / 'covers'
OG = ROOT / 'public' / 'og' / 'blog'
FONTS = Path('/usr/share/fonts/opentype/inter')
W, H = 1600, 900

PALETTES = {
    'Marketing': ('#0b1b3a', '#1d4fd8', '#2f6bff'),
    'Performance': ('#0b1b3a', '#1d4fd8', '#2f6bff'),
    'Branding y contenido': ('#0b1b3a', '#1d4fd8', '#2f6bff'),
    'Datos': ('#04253a', '#0a6aa8', '#00b3ff'),
    'IA': ('#170f45', '#4338ca', '#7c6bff'),
}
WHITE = (255, 255, 255)
import os
STYLE = os.environ.get('COVER_STYLE', 'malla')
YELLOW = '#ffd60a'


def font(name, size):
    return ImageFont.truetype(str(FONTS / name), size)


def frontmatter(md):
    fm = md.split('---', 2)[1]
    get = lambda k: (re.search(rf"^{k}:\s*'?(.*?)'?\s*$", fm, re.M) or [None, None])[1]
    return {k: get(k) for k in ('title', 'category', 'series', 'edition', 'pubDate')}


# --- Dibujos por tema (trazos blancos sobre el fondo) --------------------------------

def line(d, pts, w=14, fill=WHITE):
    d.line(pts, fill=fill, width=w, joint='curve')


def ring(d, cx, cy, r, w=14, fill=WHITE):
    d.ellipse((cx - r, cy - r, cx + r, cy + r), outline=fill, width=w)


def m_chat(d, x, y):
    d.rounded_rectangle((x, y, x + 380, y + 230), 60, outline=WHITE, width=14)
    d.polygon([(x + 70, y + 222), (x + 40, y + 310), (x + 150, y + 222)], fill=WHITE)
    for i in range(3):
        d.ellipse((x + 110 + i * 70, y + 100, x + 140 + i * 70, y + 130), fill=WHITE)
    d.rounded_rectangle((x + 200, y + 280, x + 470, y + 430), 50, fill=YELLOW)
    d.polygon([(x + 400, y + 425), (x + 450, y + 490), (x + 360, y + 425)], fill=YELLOW)


def m_bars(d, x, y):
    for i, h in enumerate((140, 220, 300, 400)):
        d.rounded_rectangle((x + i * 110, y + 430 - h, x + i * 110 + 72, y + 430), 14, fill=WHITE if i < 3 else YELLOW)
    line(d, [(x - 10, y + 250), (x + 140, y + 170), (x + 250, y + 210), (x + 420, y + 40)], 12)
    d.polygon([(x + 430, y + 30), (x + 370, y + 40), (x + 420, y + 90)], fill=WHITE)


def m_search(d, x, y):
    d.rounded_rectangle((x, y + 40, x + 460, y + 140), 50, outline=WHITE, width=12)
    ring(d, x + 400, y + 90, 26, 10)
    line(d, [(x + 418, y + 108), (x + 440, y + 130)], 10)
    m_bars(d, x + 40, y + 120)


def m_spark(d, x, y):
    def star(cx, cy, r, fill):
        pts = []
        for i in range(8):
            a = math.pi / 4 * i
            rr = r if i % 2 == 0 else r * 0.28
            pts.append((cx + rr * math.cos(a), cy + rr * math.sin(a)))
        d.polygon(pts, fill=fill)
    nodes = [(x + 40, y + 380), (x + 180, y + 300), (x + 320, y + 420), (x + 420, y + 260)]
    for a, b in zip(nodes, nodes[1:]):
        line(d, [a, b], 6)
    for n in nodes:
        d.ellipse((n[0] - 18, n[1] - 18, n[0] + 18, n[1] + 18), fill=WHITE)
    star(x + 230, y + 120, 130, WHITE)
    star(x + 420, y + 60, 60, YELLOW)


def m_bag(d, x, y):
    d.rounded_rectangle((x + 40, y + 140, x + 400, y + 470), 40, outline=WHITE, width=14)
    d.arc((x + 130, y + 40, x + 310, y + 240), 180, 360, fill=WHITE, width=14)
    d.ellipse((x + 190, y + 270, x + 250, y + 330), fill=YELLOW)


def m_phone(d, x, y):
    d.rounded_rectangle((x + 100, y, x + 360, y + 480), 40, outline=WHITE, width=14)
    for r in range(3):
        for c in range(2):
            d.rounded_rectangle((x + 140 + c * 95, y + 60 + r * 120, x + 220 + c * 95, y + 160 + r * 120), 14, fill=YELLOW if (r, c) == (0, 0) else WHITE)


def m_play(d, x, y):
    d.rounded_rectangle((x, y + 40, x + 460, y + 330), 50, outline=WHITE, width=14)
    d.polygon([(x + 190, y + 120), (x + 190, y + 250), (x + 300, y + 185)], fill=WHITE)
    d.rounded_rectangle((x + 20, y + 370, x + 170, y + 430), 30, fill=YELLOW)
    d.ellipse((x + 40, y + 388, x + 64, y + 412), fill='#e11d48')


def m_ball(d, x, y):
    cx, cy, r = x + 230, y + 240, 210
    ring(d, cx, cy, r, 14)
    pts = [(cx + 70 * math.cos(math.pi / 2 + i * 2 * math.pi / 5), cy - 70 * math.sin(math.pi / 2 + i * 2 * math.pi / 5)) for i in range(5)]
    d.polygon(pts, fill=WHITE)
    for px, py in pts:
        ang = math.atan2(py - cy, px - cx)
        line(d, [(px, py), (cx + (r - 6) * math.cos(ang), cy + (r - 6) * math.sin(ang))], 10)
    d.ellipse((x + 380, y - 10, x + 470, y + 80), fill=YELLOW)


def m_megaphone(d, x, y):
    d.polygon([(x + 60, y + 180), (x + 330, y + 40), (x + 330, y + 440), (x + 60, y + 300)], outline=WHITE, width=14)
    d.rectangle((x + 10, y + 180, x + 70, y + 300), outline=WHITE, width=14)
    for i, r in enumerate((60, 110)):
        d.arc((x + 330 - r, y + 240 - r * 1.4, x + 330 + r + 40, y + 240 + r * 1.4), -40, 40, fill=YELLOW if i else WHITE, width=12)


def m_house(d, x, y):
    d.polygon([(x + 40, y + 220), (x + 230, y + 50), (x + 420, y + 220)], outline=WHITE, width=14)
    d.rectangle((x + 90, y + 210, x + 370, y + 460), outline=WHITE, width=14)
    d.rectangle((x + 190, y + 320, x + 270, y + 460), fill=WHITE)
    d.rounded_rectangle((x + 300, y + 120, x + 480, y + 200), 20, fill=YELLOW)


def m_target(d, x, y):
    for r, c in ((220, WHITE), (150, WHITE), (80, YELLOW)):
        ring(d, x + 230, y + 250, r, 14, c)
    line(d, [(x + 230, y + 250), (x + 440, y + 40)], 14)
    d.polygon([(x + 450, y + 30), (x + 380, y + 40), (x + 440, y + 100)], fill=WHITE)


def m_funnel(d, x, y):
    d.polygon([(x + 20, y + 40), (x + 440, y + 40), (x + 280, y + 260), (x + 280, y + 440), (x + 180, y + 470), (x + 180, y + 260)], outline=WHITE, width=14)
    for i in range(3):
        d.ellipse((x + 120 + i * 90, y - 40 + (i % 2) * 30, x + 170 + i * 90, y + 10 + (i % 2) * 30), fill=YELLOW if i == 1 else WHITE)


def m_tree(d, x, y):
    root, mid, leaves = (x + 230, y + 40), [(x + 100, y + 230), (x + 360, y + 230)], [(x + 30, y + 420), (x + 170, y + 420), (x + 290, y + 420), (x + 430, y + 420)]
    for m in mid:
        line(d, [root, m], 10)
    for i, l in enumerate(leaves):
        line(d, [mid[i // 2], l], 10)
    for p in [root] + mid:
        d.ellipse((p[0] - 34, p[1] - 34, p[0] + 34, p[1] + 34), fill=WHITE)
    for i, p in enumerate(leaves):
        d.ellipse((p[0] - 30, p[1] - 30, p[0] + 30, p[1] + 30), fill=YELLOW if i == 2 else WHITE)


def m_alert(d, x, y):
    d.polygon([(x + 230, y + 20), (x + 450, y + 420), (x + 10, y + 420)], outline=WHITE, width=14)
    d.rounded_rectangle((x + 214, y + 150, x + 246, y + 310), 12, fill=YELLOW)
    d.ellipse((x + 210, y + 340, x + 250, y + 380), fill=YELLOW)


def m_rocket(d, x, y):
    d.polygon([(x + 230, y), (x + 320, y + 160), (x + 320, y + 360), (x + 140, y + 360), (x + 140, y + 160)], outline=WHITE, width=14)
    ring(d, x + 230, y + 200, 40, 12, YELLOW)
    d.polygon([(x + 140, y + 270), (x + 60, y + 380), (x + 140, y + 360)], fill=WHITE)
    d.polygon([(x + 320, y + 270), (x + 400, y + 380), (x + 320, y + 360)], fill=WHITE)
    d.polygon([(x + 180, y + 380), (x + 230, y + 480), (x + 280, y + 380)], fill=YELLOW)


# Solo para publicaciones de LinkedIn (se revisan antes que MOTIFS)
POST_MOTIFS = [
    (r'mundial|f[uú]tbol|bielsa|selecci[oó]n|16avos|cuartos de final', m_ball),
    (r'google', m_search),
    (r'spotify|youtube|reel', m_play),
    (r'funnel|embudo', m_funnel),
    (r'\berror\b|cuidado', m_alert),
]

MOTIFS = [
    (r'andromeda', m_phone),
    (r'aprendizaje|se[nñ]ales', m_funnel),
    (r'whatsapp', m_chat),
    (r'google ads', m_search),
    (r'herramientas|ia aplicada|\bia\b|gemini|nano ?banana|chatgpt|prompt', m_spark),
    (r'shopify|ecommerce|e-commerce', m_bag),
    (r'facebook|collection', m_phone),
    (r'pollo|influenc', m_play),
    (r'argentin|f[uú]tbol|messi|psg', m_ball),
    (r'gobierno|video', m_megaphone),
    (r'inmobiliario|cybermonday', m_house),
    (r'crisis|cuarentena', m_alert),
    (r'decisiones', m_tree),
    (r'usuario|n[uú]mero', m_funnel),
    (r'vender de todo', m_rocket),
    (r'branding|performance', m_target),
]


# Plataformas que se reconocen en el texto de cada nota -> logo en la portada (scripts/assets/logos/)
LOGOS = [
    ('googleads', r'google ads|\bpmax\b|performance max|ai max|adwords'),
    ('meta', r'\bmeta\b|andromeda|advantage\+'),
    ('facebook', r'facebook'),
    ('instagram', r'instagram|\breels?\b'),
    ('tiktok', r'tiktok'),
    ('linkedin', r'linkedin'),
    ('pinterest', r'pinterest'),
    ('youtube', r'youtube'),
    ('whatsapp', r'whatsapp'),
    ('shopify', r'shopify'),
    ('googleanalytics', r'google analytics|\bga4\b'),
    ('google', r'\bgoogle\b(?! ads| analytics)'),
    ('openai', r'chatgpt|openai|\bgpt'),
    ('perplexity', r'perplexity'),
    ('amazon', r'amazon'),
    ('spotify', r'spotify'),
    ('mercadopago', r'mercado ?pago|mercado ?libre'),
]
LOGO_DIR = ROOT / 'scripts' / 'assets' / 'logos'


def detect_logos(text, limit=3):
    """Logos de las plataformas mencionadas, en el orden en que aparecen (máximo 3)."""
    t = text.lower()
    found = []
    for name, pat in LOGOS:
        m = re.search(pat, t)
        if m:
            found.append((m.start(), name))
    names = [n for _, n in sorted(found)]
    if 'googleads' in names or 'googleanalytics' in names:
        names = [n for n in names if n != 'google']  # no repetir Google
    if 'meta' in names:
        names = [n for n in names if n != 'facebook']
    return names[:limit]


def draw_logos(im, names):
    """Íconos de app grandes con sombra, agrupados en la zona derecha de la portada."""
    n = len(names)
    if n == 1:
        slots = [(1080, 190, 380)]
    elif n == 2:
        slots = [(1000, 140, 300), (1250, 390, 300)]
    else:
        slots = [(1000, 120, 250), (1290, 120, 250), (1145, 405, 250)]
    shadow = Image.new('L', (W, H), 0)
    sd = ImageDraw.Draw(shadow)
    for x, y, size in slots:
        sd.rounded_rectangle((x + 8, y + 26, x + size + 8, y + size + 26), int(size * 0.23), fill=140)
    im.paste((0, 0, 0), (0, 0), shadow.filter(ImageFilter.GaussianBlur(28)))
    for name, (x, y, size) in zip(names, slots):
        tile = Image.open(LOGO_DIR / f'{name}.png').convert('RGBA').resize((size, size), Image.LANCZOS)
        im.paste(tile, (x, y), tile)


def wrap(draw, text, fnt, width):
    words, lines, cur = text.split(), [], ''
    for w in words:
        test = f'{cur} {w}'.strip()
        if draw.textlength(test, font=fnt) <= width:
            cur = test
        else:
            lines.append(cur)
            cur = w
    return lines + [cur]


def no_emoji(text):
    """Inter no tiene emojis: se quitan para el texto de la imagen."""
    keep = [c for c in text if unicodedata.category(c)[0] in 'LNPZ' or c in '$%+&@']
    return re.sub(r'\s+', ' ', ''.join(keep)).strip(' -–—·')


def hexrgb(h):
    h = h.lstrip('#')
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def semilla(texto):
    return sum(ord(c) * (i + 1) for i, c in enumerate(texto)) % 9973


def blob(im, color, box, blur, alpha=255):
    m = Image.new('L', (W, H), 0)
    ImageDraw.Draw(m).ellipse(box, fill=alpha)
    return Image.composite(Image.new('RGB', (W, H), color), im, m.filter(ImageFilter.GaussianBlur(blur)))


def grano(im, fuerza=10):
    import random
    rnd = random.Random(7)
    ruido = Image.frombytes('L', (W // 2, H // 2), bytes(rnd.randrange(256) for _ in range(W * H // 4))).resize((W, H))
    capa = Image.merge('RGB', (ruido, ruido, ruido))
    return Image.blend(im, capa, fuerza / 255)


def fondo(category, title, estilo=None):
    """Fondo de la portada. Estilos: 'malla' (manchas de color), 'datos' (gráficos de fondo), 'foco' (panel de color)."""
    estilo = estilo or STYLE
    dark, mid, accent = (hexrgb(c) for c in PALETTES.get(category, PALETTES['Marketing']))
    k = semilla(title)
    if estilo == 'malla':
        im = Image.new('RGB', (W, H), dark)
        im = blob(im, mid, (-300, 300, 900, 1300), 220)
        im = blob(im, accent, (900 + k % 200, -350, 1900, 650), 200)
        im = blob(im, hexrgb('#00b3ff') if category != 'IA' else hexrgb('#c072e7'), (500 + k % 300, 500, 1300, 1250), 240, 200)
        im = blob(im, hexrgb(YELLOW), (1250, 650 - k % 120, 1750, 1100), 200, 120)
        im = grano(im, 12)
        d = ImageDraw.Draw(im, 'RGBA')
        for r in (520, 680, 840):
            d.ellipse((1270 - r, 380 - r, 1270 + r, 380 + r), outline=(255, 255, 255, 22), width=2)
        return im
    if estilo == 'datos':
        im = Image.new('RGB', (W, H), dark)
        im = blob(im, mid, (-200, 200, 1100, 1300), 260)
        im = blob(im, accent, (800, -300, 1900, 700), 180)
        d = ImageDraw.Draw(im, 'RGBA')
        for gx in range(40, W, 40):
            for gy in range(40, H, 40):
                d.ellipse((gx - 1.6, gy - 1.6, gx + 1.6, gy + 1.6), fill=(255, 255, 255, 34))
        import random
        rnd = random.Random(k)
        bw, base = 54, H - 40
        for i, x in enumerate(range(820, W - 40, bw + 18)):
            h = 140 + int(420 * (i / 10) ** 1.3) + rnd.randrange(-60, 60)
            d.rounded_rectangle((x, base - h, x + bw, base), 10, fill=(255, 255, 255, 16))
        pts, y = [], 700
        for x in range(960, W + 1, 64):
            y = max(110, y - rnd.randrange(-20, 75))
            pts.append((x, y))
        d.line(pts, fill=(*hexrgb(YELLOW), 120), width=6, joint='curve')
        for x, y in pts[::3]:
            d.ellipse((x - 9, y - 9, x + 9, y + 9), fill=(*hexrgb(YELLOW), 170))
        return grano(im, 8)
    # foco: panel de color a la derecha con forma diagonal
    im = Image.new('RGB', (W, H), dark)
    im = blob(im, mid, (-400, 300, 900, 1400), 260, 200)
    panel = Image.new('L', (W, H), 0)
    ImageDraw.Draw(panel).polygon([(1060, 0), (W, 0), (W, H), (940, H)], fill=255)
    color = Image.new('RGB', (W, H), accent)
    color = blob(color, hexrgb('#00b3ff') if category != 'IA' else hexrgb('#c072e7'), (1100, 400, 1900, 1200), 200)
    color = blob(color, mid, (700, -300, 1300, 300), 160)
    im = Image.composite(color, im, panel)
    d = ImageDraw.Draw(im, 'RGBA')
    d.line([(1060, 0), (940, H)], fill=(*hexrgb(YELLOW), 255), width=10)
    for i in range(14):
        x, y = 1080 + (k * (i + 3) * 37) % 490, 40 + (k * (i + 5) * 53) % 820
        r = 6 + (i % 3) * 5
        d.ellipse((x - r, y - r, x + r, y + r), fill=(255, 255, 255, 60 + (i % 3) * 30))
    return grano(im, 8)


def cover(category, title, kicker, motif_text, label=None, subtitle=None, motifs=None, logos_text=None):
    im = fondo(category, title)

    # Con plataformas reconocibles, sus logos; si no, la ilustración del tema
    logos = detect_logos(logos_text if logos_text is not None else motif_text)
    if logos:
        draw_logos(im, logos)
    else:
        motif = next((fn for pat, fn in (motifs or []) + MOTIFS if re.search(pat, motif_text.lower())), m_target)
        layer = Image.new('RGBA', (W, H), (0, 0, 0, 0))
        motif(ImageDraw.Draw(layer), 1040, 200)
        im.paste(layer, (0, 0), layer)
    d = ImageDraw.Draw(im, 'RGBA')

    x = 90
    d.text((x, 90), kicker, font=font('Inter-Bold.otf', 30), fill=(255, 255, 255, 220))
    if label:
        f = font('Inter-Black.otf', 28)
        tw = d.textlength(label, font=f)
        d.rounded_rectangle((x, 140, x + tw + 44, 192), 26, fill=YELLOW)
        d.text((x + 22, 147), label, font=f, fill='#0b1b3a')

    clean = no_emoji(title.replace('“', '"').replace('”', '"'))
    sub_lines, sf = [], None
    if subtitle:
        sf = font('Inter-Medium.otf', 34)
        sub_lines = wrap(d, no_emoji(subtitle), sf, 820)[:2]
    max_lines = 5 - len(sub_lines)
    for size in (88, 80, 72, 64, 58, 52):
        f = font('InterDisplay-Black.otf', size)
        lines = wrap(d, clean, f, 820)
        if len(lines) <= max_lines:
            break
    lh, sh = int(size * 1.08), 44
    y = H - 140 - len(lines) * lh - (len(sub_lines) * sh + 18 if sub_lines else 0)
    for ln in lines:
        d.text((x, y), ln, font=f, fill=WHITE)
        y += lh
    if sub_lines:
        y += 18
        for ln in sub_lines:
            d.text((x, y), ln, font=sf, fill=(255, 255, 255, 215))
            y += sh

    logo = Image.open(ROOT / 'public' / 'img' / 'logo-fl.png').convert('RGBA').resize((56, 56), Image.LANCZOS)
    im.paste(logo, (x, H - 104), logo)
    d = ImageDraw.Draw(im, 'RGBA')
    d.text((x + 70, H - 76), 'Felipe López Miranda · flopezmiranda.com', font=font('Inter-Medium.otf', 26), fill=(255, 255, 255, 210), anchor='lm')
    return im


def save(im, cover_path, og_path, og_format='PNG'):
    im.save(cover_path, 'WEBP', quality=84)
    og = im.resize((1200, 675)).crop((0, 22, 1200, 652))
    og.save(og_path, og_format, **({'optimize': True} if og_format == 'PNG' else {'quality': 82}))


def article_covers():
    COVERS.mkdir(parents=True, exist_ok=True)
    OG.mkdir(parents=True, exist_ok=True)
    for md in sorted(BLOG.glob('*.md')):
        raw = md.read_text(encoding='utf-8')
        m = frontmatter(raw)
        label = f"EFECTO NEWSLETTER{' · #' + m['edition'] if m['edition'] else ''}" if m['series'] else None
        if re.search(r'^exclusive:\s*true', raw, re.M):
            label = 'GUÍA EXCLUSIVA'
        # Título, descripción y etiquetas (sin enlaces, para no confundir el enlace a LinkedIn con el tema)
        head = '\n'.join(l for l in raw.split('\n---', 1)[0].splitlines() if 'http' not in l)
        head = re.sub(r"['\"]LinkedIn['\"]", '', head)  # la etiqueta LinkedIn indica el origen, no el tema
        im = cover(m['category'], m['title'], f"{m['category'].upper()} · {m['pubDate'][:4]}", m['title'] + ' ' + md.stem, label, logos_text=head)
        save(im, COVERS / f'{md.stem}.webp', OG / f'{md.stem}.png')
        print(md.stem)


def post_covers(limit=50):
    """Portadas para las publicaciones de "Lo más leído" (src/data/linkedin.json)."""
    data = ROOT / 'src' / 'data'
    top = json.loads((data / 'linkedin.json').read_text())['topPosts'][:limit]
    shares = {p['id']: p for p in json.loads((data / 'linkedin-posts.json').read_text())}
    out_c, out_og = COVERS / 'posts', ROOT / 'public' / 'og' / 'posts'
    out_c.mkdir(parents=True, exist_ok=True)
    out_og.mkdir(parents=True, exist_ok=True)
    done = []
    for rank, t in enumerate(top, 1):
        pid = re.search(r'(\d{15,})', t['url']).group(1)
        p = shares.get(pid)
        if not p:
            continue
        lines = [l for l in p['text'].split('\n') if len(no_emoji(l)) > 12]
        subtitle = next((l for l in lines[1:4] if no_emoji(l) and no_emoji(l) not in no_emoji(p['headline'])), None)
        imp = f"{t['impressions']:,}".replace(',', '.') if t.get('impressions') else ''
        kicker = f"LINKEDIN · {p['date'][:4]}" + (f" · {imp} IMPRESIONES" if imp else '')
        im = cover(p['category'], p['headline'], kicker, p['headline'] + ' ' + p['text'][:400], subtitle=subtitle, motifs=POST_MOTIFS)
        save(im, out_c / f'{pid}.webp', out_og / f'{pid}.jpg', 'JPEG')
        done.append(pid)
    (data / 'post-covers.json').write_text(json.dumps(done) + '\n')
    print(f'{len(done)} portadas de publicaciones')


def main():
    article_covers()
    post_covers()


if __name__ == '__main__':
    main()
