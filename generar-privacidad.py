# Genera privacidad.html y privacy.html a partir de los textos oficiales (docs/legal del proyecto de la app),
# para que la web y el texto nunca se separen. No cambia ni una palabra: solo da formato (apartados, listas, enlaces).
# Uso: python generar-privacidad.py
import html, re, pathlib

HERE = pathlib.Path(__file__).resolve().parent
LEGAL = HERE.parent / 'Yuzora Mail' / 'docs' / 'legal'
SUITE = HERE.parent / 'Yuzora Suite' / 'docs' / 'legal'
READ = HERE.parent / 'Yuzora Read' / 'docs' / 'legal'
MAIL = dict(name='Yuzora Mail', legal=LEGAL, logo='img/marca.svg', logo_size='width="40" height="31"', og='img/og-yuzora-mail.jpg', store='https://apps.microsoft.com/detail/9P05PDFFF6HR')
STE = dict(name='Yuzora Suite', legal=SUITE, logo='img/suite.svg', logo_size='width="36" height="36"', og='img/og-yuzora-mail.jpg', store=None)  # público privado: sin botón de descarga hasta que haya ficha pública

LANGS = [
    dict(**MAIL, src='POLITICA-PRIVACIDAD-PUBLICAR.txt', out='privacidad.html', lang='es', locale='es_ES', home='mail.html',
         other='privacy.html', other_lang='en', other_name='English',
         title='Política de privacidad', h1='Política de privacidad de Yuzora Mail',
         desc='Política de privacidad de Yuzora Mail, el programa de correo para Windows y Gmail: qué hace con tu cuenta de Google, qué guarda en tu equipo y cómo borrarlo.',
         skip='Saltar al texto', brand='Yuzora Mail, página principal', sections='Secciones', main='Página principal',
         contact='Contacto', download='Descargar', onpage='En esta página', back='Volver a la página principal'),
    dict(**MAIL, src='PRIVACY-POLICY-EN.txt', out='privacy.html', lang='en', locale='en_US', home='en.html',
         other='privacidad.html', other_lang='es', other_name='Español',
         title='Privacy policy', h1='Yuzora Mail privacy policy',
         desc='Privacy policy of Yuzora Mail, the email app for Windows and Gmail: what it does with your Google account, what it keeps on your PC and how to erase it.',
         skip='Skip to the text', brand='Yuzora Mail, home page', sections='Sections', main='Home page',
         contact='Contact', download='Download', onpage='On this page', back='Back to the home page'),
]

# Yuzora Suite: la política y la página principal (mismo formato; Google las pide en el mismo dominio).
LANGS += [
    dict(**STE, src='POLITICA-PRIVACIDAD-SUITE-ES.txt', out='privacidad-suite.html', lang='es', locale='es_ES', home='suite.html',
         other='privacy-suite.html', other_lang='en', other_name='English',
         title='Política de privacidad', h1='Política de privacidad de Yuzora Suite',
         desc='Política de privacidad de Yuzora Suite, el programa para Windows con documentos, hojas de cálculo y agenda: qué guarda en tu equipo y qué hace con Google Calendar si lo conectas.',
         skip='Saltar al texto', brand='Yuzora Suite, página principal', sections='Secciones', main='Página principal',
         contact='Contacto', download='Descargar', onpage='En esta página', back='Volver a la página principal'),
    dict(**STE, src='PRIVACY-POLICY-SUITE-EN.txt', out='privacy-suite.html', lang='en', locale='en_US', home='suite-en.html',
         other='privacidad-suite.html', other_lang='es', other_name='Español',
         title='Privacy policy', h1='Yuzora Suite privacy policy',
         desc='Privacy policy of Yuzora Suite, the Windows program with documents, spreadsheets and agenda: what it keeps on your PC and what it does with Google Calendar if you connect it.',
         skip='Skip to the text', brand='Yuzora Suite, home page', sections='Sections', main='Home page',
         contact='Contact', download='Download', onpage='On this page', back='Back to the home page'),
    dict(**STE, src='PAGINA-SUITE-ES.txt', out='suite.html', lang='es', locale='es_ES', home='suite.html',
         other='suite-en.html', other_lang='en', other_name='English',
         title='Programa para Windows', h1='Yuzora Suite',
         desc='Yuzora Suite: documentos, hojas de cálculo y agenda en una sola ventana, en tu equipo. Sin cuenta, sin anuncios y sin telemetría. Sincronización opcional con Google Calendar.',
         skip='Saltar al texto', brand='Yuzora Suite, página principal', sections='Secciones', main='Página principal',
         contact='Contacto', download='Descargar', onpage='En esta página', back='Política de privacidad', back_href='privacidad-suite.html'),
    dict(**STE, src='PAGE-SUITE-EN.txt', out='suite-en.html', lang='en', locale='en_US', home='suite-en.html',
         other='suite.html', other_lang='es', other_name='Español',
         title='A Windows program', h1='Yuzora Suite',
         desc='Yuzora Suite: documents, spreadsheets and agenda in one window, on your own PC. No account, no ads and no telemetry. Optional Google Calendar sync.',
         skip='Skip to the text', brand='Yuzora Suite, home page', sections='Sections', main='Home page',
         contact='Contact', download='Download', onpage='On this page', back='Privacy policy', back_href='privacy-suite.html'),
]

# Yuzora Read: solo la política (read.html y read-en.html se escriben a mano).
RD = dict(name='Yuzora Read', legal=READ, logo='img/read.svg', logo_size='width="36" height="36"', og='img/og-yuzora-mail.jpg', store=None)
LANGS += [
    dict(**RD, src='POLITICA-PRIVACIDAD-READ-ES.txt', out='privacidad-read.html', lang='es', locale='es_ES', home='read.html',
         other='privacy-read.html', other_lang='en', other_name='English',
         title='Política de privacidad', h1='Política de privacidad de Yuzora Read',
         desc='Política de privacidad de Yuzora Read, el programa para Windows para leer y anotar PDF y libros electrónicos: qué guarda en tu equipo y cómo borrarlo.',
         skip='Saltar al texto', brand='Yuzora Read, página principal', sections='Secciones', main='Página principal',
         contact='Contacto', download='Descargar', onpage='En esta página', back='Volver a la página principal'),
    dict(**RD, src='PRIVACY-POLICY-READ-EN.txt', out='privacy-read.html', lang='en', locale='en_US', home='read-en.html',
         other='privacidad-read.html', other_lang='es', other_name='Español',
         title='Privacy policy', h1='Yuzora Read privacy policy',
         desc='Privacy policy of Yuzora Read, the Windows program to read and annotate PDF files and e-books: what it keeps on your PC and how to erase it.',
         skip='Skip to the text', brand='Yuzora Read, home page', sections='Sections', main='Home page',
         contact='Contact', download='Download', onpage='On this page', back='Back to the home page'),
]

def link(s):
    s = re.sub(r'([\w.+-]+@[\w-]+(?:\.[\w-]+)+)', r'<a href="mailto:\1">\1</a>', s)
    # el punto o la coma que cierran la frase no forman parte de la dirección
    return re.sub(r'(https?://[^\s),]+?)(?=[.,;:]?(?:\s|\)|$))', r'<a href="\1">\1</a>', s)

def title_case(s):
    s = s[:1] + s[1:].lower()
    for w in ('Yuzora', 'Google', 'Gmail', 'Calendar', 'Suite', 'Read'):
        s = re.sub(rf'\b{w.lower()}\b', w, s)
    return s

WORD = ('<symbol id="yz-word" viewBox="-3 -3 278 46"><defs><clipPath id="W1c0"><rect x="-3.6" y="0" width="41.2" height="40"/></clipPath><clipPath id="W1c1"><rect x="-4.8" y="-1.2" width="40.6" height="42.4"/></clipPath><clipPath id="W1c2"><rect x="-3.6" y="0" width="37.2" height="40"/></clipPath><clipPath id="W1c3"><rect x="-4.8" y="-1.2" width="49.6" height="42.4"/></clipPath><clipPath id="W1c4"><rect x="-3.6" y="0" width="38.2" height="40"/></clipPath><clipPath id="W1c5"><rect x="-3.6" y="0" width="43.2" height="40"/></clipPath></defs>'
        '<g clip-path="url(#W1c0)"><path d="M-2 -4L17 21L36 -4M17 21V44" fill="none" stroke="currentColor" stroke-width="3.6"/></g><g transform="translate(46 0)" clip-path="url(#W1c1)"><path d="M2 -4V24.5A13.5 13.5 0 0 0 29 24.5V-4" fill="none" stroke="currentColor" stroke-width="3.6"/></g><g transform="translate(92 0)" clip-path="url(#W1c2)"><path d="M-4 2H30L0 38H34" fill="none" stroke="currentColor" stroke-width="3.6"/></g><g transform="translate(137 0)" clip-path="url(#W1c3)"><path d="M38.6 20A18.6 18.6 0 1 1 1.4 20A18.6 18.6 0 1 1 38.6 20" fill="none" stroke="currentColor" stroke-width="3.6"/></g><g transform="translate(192 0)" clip-path="url(#W1c4)"><path d="M2 44V2H17A10 10 0 0 1 17 22H2M15 22L31 44" fill="none" stroke="currentColor" stroke-width="3.6"/></g><g transform="translate(236 0)" clip-path="url(#W1c5)"><path d="M-1 44L18 2L37 44M7.5 29H28.5" fill="none" stroke="currentColor" stroke-width="3.6"/></g></symbol>')
STORE = 'https://apps.microsoft.com/detail/9P05PDFFF6HR'

def generate(L):
    lines = (L['legal'] / L['src']).read_text(encoding='utf-8').splitlines()
    meta = lines[1].strip()
    body, toc, in_list, in_summary = [], [], False, False

    def close_list():
        nonlocal in_list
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
            lang = ' lang="en"' if s.startswith(L['name'] + "'s use") else ''
            body.append(f'<p{lang}>{link(html.escape(s, quote=False))}</p>')
    close_list()
    if in_summary:
        body.append('</div>')

    page = f'''<!doctype html>
<html lang="{L['lang']}">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; base-uri 'none'; form-action 'none'">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{L['title']} · {L['name']}</title>
<meta name="description" content="{L['desc']}">
<meta name="color-scheme" content="light dark">
<meta property="og:type" content="article">
<meta property="og:locale" content="{L['locale']}">
<meta property="og:site_name" content="{L['name']}">
<meta property="og:title" content="{L['title']} · {L['name']}">
<meta property="og:image" content="https://albertalvarez291-tech.github.io/yuzora-mail/{L['og']}">
<meta property="og:url" content="https://albertalvarez291-tech.github.io/yuzora-mail/{L['out']}">
<link rel="alternate" hreflang="{L['other_lang']}" href="https://albertalvarez291-tech.github.io/yuzora-mail/{L['other']}">
<link rel="icon" href="img/favicon.svg" type="image/svg+xml">
<link rel="icon" href="img/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="img/apple-touch-icon.png">
<link rel="stylesheet" href="estilo.css">
</head>
<body class="doc">
<svg width="0" height="0" class="sprite" aria-hidden="true" focusable="false">{WORD}</svg>
<a class="skip" href="#texto">{L['skip']}</a>
<header class="doc-top">
  <a class="brand" href="{L['home']}" aria-label="{L['brand']}">
    <img src="{L['logo']}" alt="" {L['logo_size']}>
    <svg class="word" aria-hidden="true"><use href="#yz-word"/></svg>
  </a>
  <nav aria-label="{L['sections']}">
    <a href="{L['home']}" class="hide-s">{L['main']}</a>
    <a href="{L['other']}" hreflang="{L['other_lang']}" lang="{L['other_lang']}">{L['other_name']}</a>
    <a href="mailto:yuzoramail@gmail.com" class="hide-s">{L['contact']}</a>
    {f'<a class="btn btn-sm" href="{L["store"]}">{L["download"]}</a>' if L['store'] else ''}
  </nav>
</header>
<main>
  <div class="doc-head">
    <h1>{L['h1']}</h1>
    <p class="meta">{html.escape(meta)}</p>
  </div>
  <div class="doc-body">
    <nav class="toc" aria-labelledby="t-indice">
      <h2 id="t-indice">{L['onpage']}</h2>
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
  <p>{L['name']} · Albert Álvarez · <a href="mailto:yuzoramail@gmail.com">yuzoramail@gmail.com</a></p>
  <p><a href="{L.get('back_href', L['home'])}">{L['back']}</a></p>
</footer>
</body>
</html>
'''
    (HERE / L['out']).write_text(page, encoding='utf-8')

    # Comprobación: el texto visible de la política es el texto oficial, palabra por palabra.
    plain = lambda t: re.sub(r'\s+', ' ', t).strip()
    shown = html.unescape(re.sub(r'<[^>]+>', '', re.sub(r'<h2[^>]*>.*?</h2>', ' ', '\n'.join(body))))
    official = ' '.join(l.strip().removeprefix('- ') for l in lines[2:] if l.strip() and not re.fullmatch(r'(\d+\. )?[A-ZÁÉÍÓÚÜÑ0-9 ,.]+', l.strip()))
    assert plain(shown) == plain(official), 'El texto generado no coincide con el oficial'
    assert plain(meta) in plain(html.unescape(page))
    print('ok', L['src'], '->', L['out'], len(page), 'bytes,', len(toc), 'apartados')


for L in LANGS:
    generate(L)
