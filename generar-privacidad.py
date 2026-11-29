# Genera privacidad.html a partir del texto oficial (docs/legal/POLITICA-PRIVACIDAD-PUBLICAR.txt del proyecto de la app),
# para que la web y el texto nunca se separen. No cambia ni una palabra: solo da formato (apartados, listas, enlaces).
# Uso: python generar-privacidad.py
import html, re, pathlib

HERE = pathlib.Path(__file__).resolve().parent
CANDIDATES = [HERE.parent / app / 'docs' / 'legal' / 'POLITICA-PRIVACIDAD-PUBLICAR.txt' for app in ('Yuzora Mail',)]
SRC = next((p for p in CANDIDATES if p.exists()), None)
if SRC is None:
    raise SystemExit('No encuentro el texto oficial en: ' + ' ni '.join(str(p) for p in CANDIDATES))
OUT = HERE / 'privacidad.html'

def link(s):
    s = re.sub(r'([\w.+-]+@[\w-]+(?:\.[\w-]+)+)', r'<a href="mailto:\1">\1</a>', s)
    # el punto o la coma que cierran la frase no forman parte de la dirección
    return re.sub(r'(https?://[^\s),]+?)(?=[.,;:]?(?:\s|\)|$))', r'<a href="\1">\1</a>', s)

def title_case(s):
    s = s[:1] + s[1:].lower()
    for w in ('Yuzora', 'Google', 'Gmail'):
        s = re.sub(rf'\b{w.lower()}\b', w, s)
    return s

lines = SRC.read_text(encoding='utf-8').splitlines()
meta = lines[1].strip()
body, toc, in_list, in_summary = [], [], False, False

def close_list():
    global in_list
    if in_list:
        body.append('</ul>'); in_list = False

for raw in lines[2:]:
    s = raw.strip()
    if not s:
        close_list(); continue
    if re.fullmatch(r'(\d+\. )?[A-ZÁÉÍÓÚÜÑ0-9 ,.]+', s) and len(s) < 60:
        close_list()
        if in_summary:
            body.append('</div>'); in_summary = False
        m = re.match(r'(\d+)\. (.*)', s)
        num, text = (m.group(1), m.group(2)) if m else (None, s)
        label = (f'{num}. ' if num else '') + title_case(text)
        anchor = f'apartado-{num}' if num else 'resumen'
        toc.append(f'<li><a href="#{anchor}">{html.escape(label)}</a></li>')
        if not num:
            body.append('<div class="summary">'); in_summary = True
        body.append(f'<h2 id="{anchor}">{html.escape(label)}</h2>')
    elif s.startswith('- ') or re.match(r'^\(\d+\) ', s):
        if not in_list:
            body.append('<ul>'); in_list = True
        body.append(f'<li>{link(html.escape(s[2:] if s.startswith("- ") else s, quote=False))}</li>')
    else:
        close_list()
        lang = ' lang="en"' if s.startswith("Yuzora Mail's use") else ''
        body.append(f'<p{lang}>{link(html.escape(s, quote=False))}</p>')
close_list()
if in_summary:
    body.append('</div>')

WORD = ('<symbol id="yz-word" viewBox="-3 -3 278 46"><defs><clipPath id="W1c0"><rect x="-3.6" y="0" width="41.2" height="40"/></clipPath><clipPath id="W1c1"><rect x="-4.8" y="-1.2" width="40.6" height="42.4"/></clipPath><clipPath id="W1c2"><rect x="-3.6" y="0" width="37.2" height="40"/></clipPath><clipPath id="W1c3"><rect x="-4.8" y="-1.2" width="49.6" height="42.4"/></clipPath><clipPath id="W1c4"><rect x="-3.6" y="0" width="38.2" height="40"/></clipPath><clipPath id="W1c5"><rect x="-3.6" y="0" width="43.2" height="40"/></clipPath></defs>'
        '<g clip-path="url(#W1c0)"><path d="M-2 -4L17 21L36 -4M17 21V44" fill="none" stroke="currentColor" stroke-width="3.6"/></g><g transform="translate(46 0)" clip-path="url(#W1c1)"><path d="M2 -4V24.5A13.5 13.5 0 0 0 29 24.5V-4" fill="none" stroke="currentColor" stroke-width="3.6"/></g><g transform="translate(92 0)" clip-path="url(#W1c2)"><path d="M-4 2H30L0 38H34" fill="none" stroke="currentColor" stroke-width="3.6"/></g><g transform="translate(137 0)" clip-path="url(#W1c3)"><path d="M38.6 20A18.6 18.6 0 1 1 1.4 20A18.6 18.6 0 1 1 38.6 20" fill="none" stroke="currentColor" stroke-width="3.6"/></g><g transform="translate(192 0)" clip-path="url(#W1c4)"><path d="M2 44V2H17A10 10 0 0 1 17 22H2M15 22L31 44" fill="none" stroke="currentColor" stroke-width="3.6"/></g><g transform="translate(236 0)" clip-path="url(#W1c5)"><path d="M-1 44L18 2L37 44M7.5 29H28.5" fill="none" stroke="currentColor" stroke-width="3.6"/></g></symbol>')
STORE = 'https://apps.microsoft.com/detail/9P05PDFFF6HR'

page = f'''<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Política de privacidad · Yuzora Mail</title>
<meta name="description" content="Política de privacidad de Yuzora Mail, el programa de correo para Windows y Gmail: qué hace con tu cuenta de Google, qué guarda en tu equipo y cómo borrarlo.">
<meta name="color-scheme" content="light dark">
<meta property="og:type" content="article">
<meta property="og:locale" content="es_ES">
<meta property="og:site_name" content="Yuzora Mail">
<meta property="og:title" content="Política de privacidad · Yuzora Mail">
<meta property="og:image" content="https://albertalvarez291-tech.github.io/yuzora-mail/img/og-yuzora-mail.jpg">
<meta property="og:url" content="https://albertalvarez291-tech.github.io/yuzora-mail/privacidad.html">
<link rel="icon" href="img/favicon.svg" type="image/svg+xml">
<link rel="icon" href="img/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="img/apple-touch-icon.png">
<link rel="stylesheet" href="estilo.css">
</head>
<body class="doc">
<svg width="0" height="0" class="sprite" aria-hidden="true" focusable="false">{WORD}</svg>
<a class="skip" href="#texto">Saltar al texto</a>
<header class="doc-top">
  <a class="brand" href="index.html" aria-label="Yuzora Mail, página principal">
    <img src="img/marca.svg" alt="" width="40" height="31">
    <svg class="word" aria-hidden="true"><use href="#yz-word"/></svg>
  </a>
  <nav aria-label="Secciones">
    <a href="index.html" class="hide-s">Página principal</a>
    <a href="mailto:yuzoramail@gmail.com" class="hide-s">Contacto</a>
    <a class="btn btn-sm" href="{STORE}">Descargar</a>
  </nav>
</header>
<main>
  <div class="doc-head">
    <svg class="hills" viewBox="0 0 1440 360" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path class="h1" d="M0 230C160 150 300 170 430 120C560 70 660 150 780 140C930 125 1010 60 1160 90C1290 115 1370 150 1440 140L1440 360L0 360Z"/>
      <path class="h2" d="M0 280C140 230 260 250 400 205C540 160 640 230 790 215C950 200 1060 150 1200 185C1320 212 1400 230 1440 220L1440 360L0 360Z"/>
      <path class="h3" d="M0 320C200 290 330 300 520 270C700 242 820 300 1000 285C1180 270 1300 250 1440 268L1440 360L0 360Z"/>
    </svg>
    <h1>Política de privacidad de Yuzora Mail</h1>
    <p class="meta">{html.escape(meta)}</p>
  </div>
  <div class="doc-body">
    <nav class="toc" aria-labelledby="t-indice">
      <h2 id="t-indice">En esta página</h2>
      <ol>
        {(chr(10) + '        ').join(toc)}
      </ol>
    </nav>
    <article class="policy" id="texto" tabindex="-1">
{chr(10).join(body)}
    </article>
  </div>
</main>
<footer class="doc-foot">
  <p>Yuzora Mail · Albert Álvarez · <a href="mailto:yuzoramail@gmail.com">yuzoramail@gmail.com</a></p>
  <p><a href="index.html">Volver a la página principal</a></p>
</footer>
</body>
</html>
'''
OUT.write_text(page, encoding='utf-8')

# Comprobación: el texto visible de la política es el texto oficial, palabra por palabra.
plain = lambda t: re.sub(r'\s+', ' ', t).strip()
shown = html.unescape(re.sub(r'<[^>]+>', '', re.sub(r'<h2[^>]*>.*?</h2>', ' ', '\n'.join(body))))
official = ' '.join(l.strip().removeprefix('- ') for l in lines[2:] if l.strip() and not re.fullmatch(r'(\d+\. )?[A-ZÁÉÍÓÚÜÑ0-9 ,.]+', l.strip()))
assert plain(shown) == plain(official), 'El texto generado no coincide con el oficial'
assert plain(meta) in plain(html.unescape(page))
print('ok', SRC, '->', OUT, len(page), 'bytes,', len(toc), 'apartados')
