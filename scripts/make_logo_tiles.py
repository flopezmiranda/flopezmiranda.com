"""Arma los íconos de app de las portadas (scripts/assets/logos/<marca>.png, 512×512) a partir de los
logos oficiales que entregó Felipe (scripts/assets/logos/fuentes/). Uso: python scripts/make_logo_tiles.py"""
from pathlib import Path
from PIL import Image, ImageChops, ImageDraw

DIR = Path(__file__).resolve().parent / 'assets' / 'logos'
SRC = DIR / 'fuentes'
S = 512


def trim(im):
    """Recorta el margen transparente o blanco alrededor del logo."""
    im = im.convert('RGBA')
    bg = Image.new('RGBA', im.size, (255, 255, 255, 255))
    flat = Image.alpha_composite(bg, im).convert('RGB')
    diff = ImageChops.difference(flat, Image.new('RGB', im.size, (255, 255, 255))).convert('L').point(lambda v: 255 if v > 18 else 0)
    return im.crop(diff.getbbox())


def sin_fondo_blanco(im):
    """Vuelve transparente el fondo blanco de un logo (para que no tape las esquinas del ícono)."""
    im = im.convert('RGBA')
    px = im.load()
    for y in range(im.height):
        for x in range(im.width):
            r, g, b, a = px[x, y]
            if r > 245 and g > 245 and b > 245:
                px[x, y] = (r, g, b, 0)
    return im


def mask():
    m = Image.new('L', (S, S), 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, S - 1, S - 1), 116, fill=255)
    return m


def tile_blanco(logo, ancho=0.66, alto=0.66):
    """Logo centrado sobre un cuadrado blanco redondeado."""
    logo = sin_fondo_blanco(trim(logo))
    k = min(S * ancho / logo.width, S * alto / logo.height)
    logo = logo.resize((round(logo.width * k), round(logo.height * k)), Image.LANCZOS)
    t = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    t.paste((255, 255, 255, 255), (0, 0), mask())
    t.alpha_composite(logo, ((S - logo.width) // 2, (S - logo.height) // 2))
    return t


def tile_lleno(logo):
    """El logo ya es un ícono cuadrado (Pinterest): ocupa todo el ícono, con las esquinas redondeadas."""
    logo = trim(logo).resize((S, S), Image.LANCZOS)
    t = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    t.paste(logo, (0, 0), ImageChops.multiply(mask(), logo.getchannel('A')))
    return t


def main():
    tile_blanco(Image.open(SRC / 'googleads.png')).save(DIR / 'googleads.png')
    meta = Image.open(SRC / 'meta.webp')
    tile_blanco(meta.crop((0, 0, int(meta.width * 0.31), meta.height)), 0.72, 0.72).save(DIR / 'meta.png')
    tile_blanco(Image.open(SRC / 'google.png'), 0.86, 0.5).save(DIR / 'google.png')
    tile_lleno(Image.open(SRC / 'pinterest.webp')).save(DIR / 'pinterest.png')
    tt = Image.open(SRC / 'tiktok.webp')
    tile_blanco(tt.crop((int(tt.width * 0.19), int(tt.height * 0.08), int(tt.width * 0.79), int(tt.height * 0.73))), 0.6, 0.68).save(DIR / 'tiktok.png')
    # LinkedIn: ícono oficial (cuadrado azul con "in"), con las mismas esquinas que el resto
    li = Image.open(DIR / 'linkedin.png').convert('RGBA')
    if li.getpixel((4, 4))[3] > 0 or li.getpixel((40, 40))[2] > 150:
        pass
    tile_lleno(li).save(DIR / 'linkedin.png')
    print('listo')


if __name__ == '__main__':
    main()
