"""Curadoria + tratamento das fotografias da Clínica Baraldo.
Lê os originais (nunca os altera) e grava versões tratadas em WebP em src/assets/img.
Uso: python3 tools/process_images.py
"""
import os, json
from PIL import Image, ImageOps, ImageEnhance

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
NOVAS = os.path.join(ROOT, 'fotos_site', '03_fotos_novas')
CORPO = os.path.join(ROOT, 'fotos_site', '01_corpo_clinico')
OUT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'src', 'assets', 'img'))
os.makedirs(OUT, exist_ok=True)

def n(f): return os.path.join(NOVAS, f)
def c(f): return os.path.join(CORPO, f)

# Presets de tratamento: exposição, contraste, saturação, balanço RGB, gama (sombras), compressão de altas luzes
PRESETS = {
    'arch':      dict(exp=1.02, con=1.05, sat=0.90, wb=(1.00, 1.00, 0.975), gamma=0.98, hl=0.10),
    'interior':  dict(exp=1.04, con=1.03, sat=0.88, wb=(1.015, 1.00, 0.965), gamma=0.96, hl=0.12),
    'iphone':    dict(exp=1.00, con=1.02, sat=0.80, wb=(1.01, 1.00, 0.97), gamma=1.0, hl=0.16),
    'people':    dict(exp=1.04, con=1.03, sat=0.92, wb=(1.01, 1.00, 0.975), gamma=0.95, hl=0.10),
    'portrait_lift': dict(exp=1.10, con=1.00, sat=0.92, wb=(1.01, 1.00, 0.975), gamma=0.82, hl=0.12),
}

# nome, origem, proporção (w/h ou None), foco (x,y), larguras, preset
M = [
  ('fachada-hero',       n('BARALDO_CANON_0788_3840.jpg'), 16/10, (0.5, 0.55), [2560, 1920, 1280, 800], 'arch'),
  ('fachada-hero-m',     n('BARALDO_CANON_0793_3840.jpg'), 4/5,  (0.42, 0.5), [1080, 750], 'arch'),
  ('fachada-esquina',    n('BARALDO_CANON_0788_3840.jpg'), 3/2,  (0.5, 0.5), [1920, 1280, 800], 'arch'),
  ('fachada-lateral',    n('BARALDO_CANON_0791_3840.jpg'), 3/2,  (0.5, 0.5), [1920, 1280, 800], 'arch'),
  ('fachada-letreiro',   n('BARALDO_CANON_0793_3840.jpg'), 3/2,  (0.5, 0.5), [1920, 1280, 800], 'arch'),
  ('fachada-nomes',      n('BARALDO_IPHONE_8027_3840.jpg'), 4/5, (0.42, 0.5), [1200, 800], 'iphone'),
  ('entrada-b',          n('BARALDO_CANON_0777_3840.jpg'), 4/5,  (0.30, 0.5), [1200, 800], 'interior'),
  ('logo-parede',        n('BARALDO_CANON_0781_3840.jpg'), 4/5,  (0.46, 0.5), [1200, 800], 'interior'),
  ('recepcao',           n('BARALDO_CANON_0801_3840.jpg'), 3/2,  (0.5, 0.5), [1920, 1280, 800], 'interior'),
  ('espera-jardim',      n('BARALDO_CANON_0782_3840.jpg'), 4/5,  (0.55, 0.5), [1200, 800], 'interior'),
  ('espera-jardim-w',    n('BARALDO_CANON_0782_3840.jpg'), 3/2,  (0.5, 0.5), [1920, 1280, 800], 'interior'),
  ('luminarias',         n('BARALDO_CANON_0783_3840.jpg'), 4/5,  (0.45, 0.45), [1200, 800], 'interior'),
  ('jardim',             n('BARALDO_CANON_0794_3840.jpg'), 4/5,  (0.42, 0.5), [1200, 800], 'arch'),
  ('corredor',           n('BARALDO_IPHONE_8001_3840.jpg'), 4/5, (0.42, 0.5), [1200, 800], 'iphone'),
  ('sala-exame',         n('BARALDO_CANON_0851_3840.jpg'), 3/2,  (0.5, 0.5), [1920, 1280, 800], 'interior'),
  ('sala-exame-v',       n('BARALDO_CANON_0851_3840.jpg'), 4/5,  (0.52, 0.5), [1200, 800], 'interior'),
  ('consultorio-claro',  n('BARALDO_IPHONE_7992_3840.jpg'), 3/2, (0.5, 0.5), [1920, 1280, 800], 'iphone'),
  ('consultorio-claro-v',n('BARALDO_IPHONE_7993_3840.jpg'), 4/5, (0.45, 0.5), [1200, 800], 'iphone'),
  ('exame-nasal',        n('BARALDO_CANON_0872_3840.jpg'), 4/5,  (0.47, 0.5), [1200, 800], 'people'),
  ('exame-nasal-w',      n('BARALDO_CANON_0872_3840.jpg'), 3/2,  (0.5, 0.5), [1920, 1280, 800], 'people'),
  ('consulta',           n('BARALDO_CANON_0864_3840.jpg'), 3/2,  (0.5, 0.5), [1920, 1280, 800], 'people'),
  ('consulta-v',         n('BARALDO_CANON_0864_3840.jpg'), 4/5,  (0.62, 0.5), [1200, 800], 'people'),
  ('marcos-consultorio', n('BARALDO_CANON_0835_3840.jpg'), 3/2,  (0.5, 0.5), [1920, 1280, 800], 'people'),
  ('matheus-mesa',       n('BARALDO_CANON_0850_3840.jpg'), 3/2,  (0.5, 0.5), [1920, 1280, 800], 'people'),
  ('matheus-sofa',       n('BARALDO_CANON_0899_3840.jpg'), 3/2,  (0.5, 0.5), [1920, 1280, 800], 'people'),
  ('matheus-jardim',     n('BARALDO_IPHONE_8086_3840.webp'), 4/5, (0.5, 0.55), [1200, 800], 'iphone'),
  ('familia',            c('P2133957.jpg'), 4/3, (0.5, 0.42), [1920, 1280, 800], 'portrait_lift'),
  ('dr-marcos',          c('P2133912.JPG'), 4/5, (0.47, 0.5), [1200, 800], 'portrait_lift'),
  ('dr-marcos-2',        c('P2133868.JPG'), 4/5, (0.45, 0.5), [1200, 800], 'portrait_lift'),
  ('dr-matheus',         c('P2144199.JPG'), 4/5, (0.73, 0.5), [1200, 800], 'portrait_lift'),
  ('dr-matheus-2',       c('P2144241.JPG'), 4/5, (0.5, 0.5), [1200, 800], 'portrait_lift'),
  ('dra-fernanda',       c('P2144305.JPG'), 4/5, (0.5, 0.45), [1200, 800], 'portrait_lift'),
  ('dra-fernanda-2',     c('P2144334.JPG'), 4/5, (0.5, 0.5), [1200, 800], 'portrait_lift'),
]

def crop_to(im, ratio, focal):
    if not ratio: return im
    w, h = im.size
    if w / h > ratio:
        nw = int(h * ratio); x = int(min(max(focal[0] * w - nw / 2, 0), w - nw)); return im.crop((x, 0, x + nw, h))
    nh = int(w / ratio); y = int(min(max(focal[1] * h - nh / 2, 0), h - nh)); return im.crop((0, y, w, y + nh))

def grade(im, p):
    im = im.convert('RGB')
    r, g, b = im.split()
    wr, wg, wb = p['wb']
    r = r.point(lambda v: min(255, v * wr)); g = g.point(lambda v: min(255, v * wg)); b = b.point(lambda v: min(255, v * wb))
    im = Image.merge('RGB', (r, g, b))
    gam, hl = p['gamma'], p['hl']
    def curve(v):
        x = (v / 255) ** gam
        if x > 0.75:  # compressão suave das altas luzes
            x = 0.75 + (x - 0.75) * (1 - hl)
        return int(max(0, min(255, round(x * 255))))
    lut = [curve(i) for i in range(256)]
    im = im.point(lut * 3)
    im = ImageEnhance.Brightness(im).enhance(p['exp'])
    im = ImageEnhance.Contrast(im).enhance(p['con'])
    im = ImageEnhance.Color(im).enhance(p['sat'])
    return im

manifest = {}
for name, src, ratio, focal, widths, preset in M:
    im = ImageOps.exif_transpose(Image.open(src))
    im = grade(crop_to(im, ratio, focal), PRESETS[preset])
    out = []
    for w in widths:
        if w > im.size[0]: w = im.size[0]
        h = round(w * im.size[1] / im.size[0])
        fn = f'{name}-{w}.webp'
        im.resize((w, h), Image.LANCZOS).save(os.path.join(OUT, fn), 'WEBP', quality=78, method=6)
        out.append({'w': w, 'h': h, 'file': fn})
    manifest[name] = {'source': os.path.relpath(src, ROOT), 'preset': preset, 'ratio': round(im.size[0] / im.size[1], 4), 'sizes': out}
    print('ok', name)

# Imagem Open Graph (1200x630, JPEG)
og = grade(crop_to(ImageOps.exif_transpose(Image.open(n('BARALDO_CANON_0788_3840.jpg'))), 1200/630, (0.5, 0.5)), PRESETS['arch'])
og.resize((1200, 630), Image.LANCZOS).save(os.path.join(OUT, 'og-clinica-baraldo-2026.jpg'), 'JPEG', quality=82, optimize=True, progressive=False)  # baseline: o WhatsApp falha com JPEG progressivo
json.dump(manifest, open(os.path.join(OUT, 'manifest.json'), 'w'), indent=1, ensure_ascii=False)
print('done')
