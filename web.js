// Yuzora Mail · web. Sin dependencias ni peticiones: entradas al hacer scroll, barra fija,
// la búsqueda de ejemplo y las pestañas. Sin este archivo la página se lee entera igual.
(() => {
  const root = document.documentElement;
  root.classList.add('js');

  // Entradas: cada pieza marcada sube en orden dentro de su sección.
  document.querySelectorAll('section, .board').forEach(sec => sec.querySelectorAll('[data-rise]').forEach((el, i) => el.style.setProperty('--i', i % 6)));
  const rise = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rise.unobserve(e.target); } }), { rootMargin: '0px 0px 5% 0px' });
  document.querySelectorAll('[data-rise]').forEach(el => rise.observe(el));

  // Barra fija: aparece al dejar la portada.
  const bar = document.getElementById('barra');
  const hero = document.getElementById('inicio');
  if (bar && hero) {
    new IntersectionObserver(([e]) => bar.classList.toggle('show', !e.isIntersecting), { threshold: 0.08 }).observe(hero);
  }

  // Búsqueda de ejemplo: filtra mensajes ficticios por remitente, asunto o extracto, como el buscador de Yuzora.
  const q = document.getElementById('q'), out = document.getElementById('resultados');
  if (q && out) {
    const en = document.documentElement.lang === 'en';
    const M = en ? [
      ['LR', 'Lucía Romero', 'Photos from Saturday in the hills', 'Hi! I have uploaded the photos from Saturday’s hike', '09:41', ''],
      ['NL', 'Neighbourhood Library', 'Your reservation is ready', 'Hello: the book you reserved, The Garden of Paths', '08:15', ''],
      ['MV', 'Marcos Vidal', 'Re: Dinner on Thursday', 'Great, Thursday at nine then. I will book for six', '07:02', ''],
      ['EP', 'Elena Prieto', 'Design proposal for the cover', 'Here are two directions for the cover', 'Mon', ''],
      ['OG', 'Ola Gym', 'New times for the evening classes', 'From Monday 3 November, the classes', 'Oct 20', ''],
      ['BT', 'Brisa Travel', 'Your reservation is confirmed · Lisbon, 14–17 Nov', 'Thank you for booking with us. Reference', 'Yesterday', ''],
      ['RA', 'Residents’ Association', 'Minutes of the October meeting', 'Dear neighbours: Attached are the minutes', 'Yesterday', ''],
      ['RW', 'Ruedas Workshop', 'Your bike is ready', 'Hello: we have finished the service: new chain', 'Sun', ''],
      ['AR', 'Autumn Reads', 'Five books for November', 'This month, five picks for long afternoons', 'Sat', ''],
      ['PN', 'Pablo Navarro', 'Notes from the Rust talk', 'As promised, here are my notes from the talk', 'Oct 18', ''],
      ['PE', 'Prize Express', 'Your free reservation is waiting', 'Click here to claim your prize before Friday', 'Oct 12', 'In Spam'],
      ['HM', 'Hotel Mirador', 'Invoice for your July reservation', 'Attached is the invoice for your stay from 3 to 6 July', 'Jul 3', 'In Trash'],
      ['LR', 'Lucía Romero', 'Summer photos', 'Here are the photos missing from the trip', 'Jun 30', 'In Trash'],
    ] : [
      ['LR', 'Lucía Romero', 'Fotos del sábado en la sierra', '¡Hola! Ya he subido las fotos de la ruta del sábado', '09:41', ''],
      ['BD', 'Biblioteca del Barrio', 'Tu reserva ya está disponible', 'Hola: El libro que reservaste, El jardín de los senderos', '08:15', ''],
      ['MV', 'Marcos Vidal', 'Re: Cena del jueves', 'Perfecto, entonces el jueves a las nueve. Reservo para seis', '07:02', ''],
      ['EP', 'Elena Prieto', 'Propuesta de diseño para la portada', 'Te paso dos direcciones para la portada', 'lun', ''],
      ['GO', 'Gimnasio Ola', 'Cambio de horario en las clases de tarde', 'A partir del lunes 3 de noviembre, las clases', '20 oct', ''],
      ['BV', 'Brisa Viajes', 'Confirmación de tu reserva · Lisboa, 14–17 nov', 'Gracias por reservar con nosotros. Localizador', 'Ayer', ''],
      ['CD', 'Comunidad de vecinos', 'Acta de la reunión de octubre', 'Estimados vecinos: Adjuntamos el acta de la reunión', 'Ayer', ''],
      ['TR', 'Taller Ruedas', 'Tu bicicleta está lista', 'Hola: Hemos terminado la revisión: cambio de cadena', 'dom', ''],
      ['LO', 'Lecturas de otoño', 'Cinco libros para noviembre', 'Este mes, cinco recomendaciones para tardes largas', 'sáb', ''],
      ['PN', 'Pablo Navarro', 'Apuntes de la charla sobre Rust', 'Como te prometí, aquí van mis apuntes de la charla', '18 oct', ''],
      ['PE', 'Premios Express', 'Tu reserva gratis te espera', 'Pulsa aquí para reclamar tu premio antes del viernes', '12 oct', 'En Spam'],
      ['HM', 'Hotel Mirador', 'Factura de tu reserva de julio', 'Adjuntamos la factura de tu estancia del 3 al 6 de julio', '3 jul', 'En la Papelera'],
      ['LR', 'Lucía Romero', 'Fotos del verano', 'Te mando las fotos que faltaban del viaje', '30 jun', 'En la Papelera'],
    ];
    const fold = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    // Se pinta con nodos y textContent (nunca innerHTML): lo que escribe el visitante no puede volverse HTML,
    // y --n va por CSSOM porque la CSP no admite atributos style.
    const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
    const render = () => {
      const raw = q.value.trim(), t = fold(raw);
      if (!t) { out.replaceChildren(el('li', 'empty', en ? 'Type something to search the sample messages.' : 'Escribe algo para buscar en los mensajes de ejemplo.')); return; }
      const hits = M.filter(m => fold(m[1] + ' ' + m[2] + ' ' + m[3]).includes(t)).slice(0, 5);
      out.replaceChildren(...(hits.length ? hits.map((m, n) => {
        const li = el('li', 'new'), main = el('span', 'r-main'), date = el('span', 'r-date');
        li.style.setProperty('--n', n);
        main.append(el('b', '', m[1]), el('span', '', m[2]));
        if (m[5]) date.append(el('span', 'place', m[5]));
        date.append(m[4]);
        li.append(el('span', 'av', m[0]), main, date);
        return li;
      }) : [el('li', 'empty', en ? `Nothing with “${raw}” in the sample messages.` : `Nada con «${raw}» en los mensajes de ejemplo.`)]));
    };
    q.addEventListener('input', render);
    document.querySelectorAll('.tries button').forEach(b => b.addEventListener('click', () => { q.value = b.dataset.q; render(); }));
  }

  // Pestañas de «Todo lo de cada día» (sin script se ven las cuatro listas seguidas).
  document.querySelectorAll('[data-tabs]').forEach(box => {
    const list = box.querySelector('[role="tablist"]'), tabs = [...box.querySelectorAll('[role="tab"]')];
    const pick = (tab, focus) => {
      tabs.forEach(t => { const on = t === tab; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; document.getElementById(t.getAttribute('aria-controls')).hidden = !on; });
      if (focus) tab.focus();
    };
    list.hidden = false; box.classList.add('on');
    box.querySelectorAll('[role="tabpanel"]').forEach(p => p.tabIndex = 0);
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => pick(t));
      t.addEventListener('keydown', e => {
        const k = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (k) { e.preventDefault(); pick(tabs[(i + k + tabs.length) % tabs.length], true); }
        else if (e.key === 'Home') { e.preventDefault(); pick(tabs[0], true); }
        else if (e.key === 'End') { e.preventDefault(); pick(tabs[tabs.length - 1], true); }
      });
    });
    pick(tabs[0]);
  });
})();

// Animaciones como en la app: el sobre vuela soltando pétalos, las filas entran escalonadas,
// la lente se desliza entre pestañas y «Redactar» respira. Con «reducir movimiento» no hace nada.
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !document.body.animate) return;
  document.documentElement.classList.add('fx');
  const EASE = 'cubic-bezier(0.16, 1, 0.3, 1)', IN_OUT = 'cubic-bezier(0.5, 0, 0.2, 1)', GLIDE = 'cubic-bezier(.34, 1.22, .5, 1)';
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const play = (el, kf, ms, o = {}) => el && el.animate(kf, { duration: ms, easing: o.easing ?? EASE, delay: o.delay ?? 0, fill: 'backwards' });
  const enter = (els, step = 32) => els.forEach((el, i) => play(el, [{ opacity: 0, transform: 'translateY(18px) scale(0.97)' }, { opacity: 1, transform: 'none' }], 340, { delay: 40 + i * step }));
  const pulse = el => play(el, [{ transform: 'scale(1)' }, { transform: 'scale(1.14)', offset: 0.45 }, { transform: 'scale(1)' }], 240);
  const center = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };

  const petal = (x, y, kf, ms, delay, gold) => {
    const p = document.createElement('span');
    p.className = gold ? 'fx-petal gold' : 'fx-petal'; p.setAttribute('aria-hidden', 'true');
    p.style.left = `${x - 6}px`; p.style.top = `${y - 8}px`;
    document.body.append(p);
    const a = p.animate(kf, { duration: ms, easing: EASE, delay, fill: 'both' });
    a.onfinish = a.oncancel = () => p.remove();
  };
  const burst = (x, y, n = 6, reach = 38, delay = 0, gold = false) => {
    for (let k = 0; k < n; k++) {
      const turn = (k / n) * 2 * Math.PI + k, d = reach * (0.65 + ((k * 7) % 5) / 9), dx = Math.cos(turn) * d, dy = Math.sin(turn) * d;
      petal(x, y, [{ transform: 'translate(0, 0) rotate(0deg) scale(0.4)', opacity: 0 }, { transform: `translate(${dx * 0.8}px, ${dy * 0.8}px) rotate(${turn * 60}deg) scale(1)`, opacity: 1, offset: 0.45 },
        { transform: `translate(${dx}px, ${dy + 18}px) rotate(${turn * 60 + 90}deg) scale(0.7)`, opacity: 0 }], 700, delay, gold);
    }
  };
  const flyTo = (from, to, ms = 800) => {
    if (!from || !to) return;
    const [x, y] = center(from), [bx, by] = center(to), dx = bx - x, dy = by - y, up = Math.min(0, dy) - 110;
    const ghost = new Image();
    ghost.src = 'img/marca.svg'; ghost.alt = ''; ghost.className = 'fly-ghost';
    ghost.style.left = `${x - 28}px`; ghost.style.top = `${y - 22}px`;
    document.body.append(ghost);
    const at = k => ({ x: 2 * (1 - k) * k * (dx / 2) + k * k * dx, y: 2 * (1 - k) * k * up + k * k * dy });
    const a = ghost.animate(Array.from({ length: 11 }, (_, i) => {
      const k = i / 10, p = at(k);
      return { transform: `translate(${p.x}px, ${p.y}px) scale(${k < 0.15 ? 0.5 + k * 5 : 1.25 - k * 0.85}) rotate(${-14 * Math.sin(k * Math.PI)}deg)`, opacity: k > 0.95 ? 0.2 : 1 };
    }), { duration: ms, easing: IN_OUT, fill: 'forwards' });
    for (const k of [0.2, 0.4, 0.6]) burst(x + at(k).x, y + at(k).y, 2, 22, ms * k);
    a.onfinish = () => { ghost.remove(); pulse(to); };
    a.oncancel = () => ghost.remove();
  };
  const once = (el, fn, threshold = 0.5) => {
    if (!el) return;
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { o.disconnect(); fn(); } }, { threshold });
    o.observe(el);
  };

  // Portada: la ventana crece en círculo desde el botón, como la hoja del redactor desde «Redactar».
  const shot = $('.hero-shot img'), cta = $('.hero-copy .btn');
  play(shot, [{ clipPath: 'circle(0% at 50% 0)' }, { clipPath: 'circle(95% at 50% 0)' }], 1100, { delay: 500, easing: IN_OUT });
  if (cta) setTimeout(() => burst(...center(cta), 9, 90), 500);
  $$('.btn').forEach(b => b.addEventListener('pointerdown', e => burst(e.clientX, e.clientY, 7, 34)));

  // La línea de cada sección se dibuja al llegar.
  $$('main .ch').forEach(s => once(s, () => s.classList.add('seen'), 0.08));

  // Búsqueda: los resultados entran como las filas de la lista.
  once($('#resultados'), () => enter($$('#resultados li')));

  // Cada función hace su gesto al verse, y lo repite al pasar el ratón.
  const gesto = (sel, fn) => { const t = $(sel); once(t, () => setTimeout(fn, 250)); t?.addEventListener('pointerenter', fn); };
  gesto('.t-undo', () => flyTo($('.t-undo figcaption b'), $('.t-undo .toast')));
  gesto('.t-schedule', () => flyTo($('.send-btn'), $('.when'), 900));
  gesto('.t-toast', () => play($('.notif'), [{ opacity: 0, transform: 'translateX(60px)' }, { opacity: 1, transform: 'none' }], 520));
  gesto('.t-snooze', () => play($('.chip'), [{ opacity: 0, transform: 'scale(0.6)' }, { opacity: 1, transform: 'none' }], 460, { easing: GLIDE }));
  gesto('.t-unsub', () => play($('.menu-item'), [{ opacity: 0, transform: 'translateY(14px) scale(0.98)' }, { opacity: 1, transform: 'none' }], 340));
  gesto('.t-start', () => play($('.toggle i'), [{ transform: 'translateX(-1em)' }, { transform: 'none' }], 460, { easing: GLIDE }));
  gesto('.t-bulk', () => {
    $$('.t-bulk .ck.on').forEach((c, i) => play(c, [{ transform: 'scale(0)' }, { transform: 'scale(1.35)', offset: 0.6 }, { transform: 'scale(1)' }], 380, { delay: i * 160 }));
    const star = $$('.bulkbar span')[1];
    if (star) setTimeout(() => { pulse(star); burst(...center(star), 7, 30, 0, true); }, 420);
  });

  // Pestañas: una lente que se desliza hasta la elegida, y sus filas entran escalonadas.
  const list = $('.tablist');
  if (list && !list.hidden) {
    const lens = document.createElement('span');
    lens.className = 'lens'; lens.setAttribute('aria-hidden', 'true');
    list.prepend(lens);
    const move = () => {
      const t = list.querySelector('[aria-selected="true"]');
      lens.style.width = `${t.offsetWidth}px`; lens.style.height = `${t.offsetHeight}px`;
      lens.style.transform = `translate(${t.offsetLeft}px, ${t.offsetTop}px)`;
    };
    move(); addEventListener('resize', move);
    new MutationObserver(ms => {
      if (!ms.some(m => m.target.getAttribute('aria-selected') === 'true')) return;
      move();
      enter($$(`#${list.querySelector('[aria-selected="true"]').getAttribute('aria-controls')} .bands li`));
    }).observe(list, { subtree: true, attributeFilter: ['aria-selected'] });
  }
})();
