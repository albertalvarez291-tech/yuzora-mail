// Yuzora Mail · web. Sin dependencias ni peticiones: entradas al hacer scroll, barra que toma el color de cada capítulo,
// el sol que se pone, la búsqueda de ejemplo y las pestañas. Sin este archivo la página se lee entera igual.
(() => {
  const root = document.documentElement;
  root.classList.add('js');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Entradas: cada pieza marcada sube en orden dentro de su sección.
  document.querySelectorAll('section, .board').forEach(sec => sec.querySelectorAll('[data-rise]').forEach((el, i) => el.style.setProperty('--i', i % 6)));
  const rise = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rise.unobserve(e.target); } }), { rootMargin: '0px 0px 5% 0px' });
  document.querySelectorAll('[data-rise]').forEach(el => rise.observe(el));

  // Barra fija: aparece al dejar la portada y toma el fondo y la tinta del capítulo que tiene debajo.
  const bar = document.getElementById('barra');
  const hero = document.getElementById('inicio');
  if (bar && hero) {
    new IntersectionObserver(([e]) => bar.classList.toggle('show', !e.isIntersecting), { threshold: 0.08 }).observe(hero);
    const paint = sec => {
      const cs = getComputedStyle(sec.matches('.ch-board') ? sec.querySelector('.t-head') : sec.matches('.ch-faq') ? sec.querySelector('.qa') : sec);
      bar.style.setProperty('--hb', cs.backgroundColor);
      bar.style.setProperty('--hi', cs.color);
    };
    const watch = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && paint(e.target)), { rootMargin: '-64px 0px -92% 0px' });
    document.querySelectorAll('main > section.ch').forEach(s => watch.observe(s));
  }

  // El sol de la portada baja detrás de las montañas al hacer scroll.
  const sun = document.querySelector('.hero .sun');
  if (sun && !calm) {
    let ticking = false;
    addEventListener('scroll', () => {
      if (ticking) return; ticking = true;
      requestAnimationFrame(() => { const y = Math.min(scrollY, innerHeight); sun.style.transform = `translateY(${y * 0.45}px)`; ticking = false; });
    }, { passive: true });
  }

  // Búsqueda de ejemplo: filtra mensajes ficticios por remitente, asunto o extracto, como el buscador de Yuzora.
  const q = document.getElementById('q'), out = document.getElementById('resultados');
  if (q && out) {
    const M = [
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
      ['HM', 'Hotel Mirador', 'Factura de tu reserva de agosto', 'Adjuntamos la factura de tu estancia del 2 al 5 de agosto', '2 ago', 'En la Papelera'],
      ['LR', 'Lucía Romero', 'Fotos del verano', 'Te mando las fotos que faltaban del viaje', '28 jul', 'En la Papelera'],
    ];
    const fold = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const render = () => {
      const t = fold(q.value.trim());
      if (!t) { out.innerHTML = '<li class="empty">Escribe algo para buscar en los mensajes de ejemplo.</li>'; return; }
      const hits = M.filter(m => fold(m[1] + ' ' + m[2] + ' ' + m[3]).includes(t)).slice(0, 5);
      out.innerHTML = hits.length ? hits.map((m, n) => `<li class="new" style="--n:${n}"><span class="av">${m[0]}</span><span class="r-main"><b>${esc(m[1])}</b><span>${esc(m[2])}</span></span><span class="r-date">${m[5] ? `<span class="place">${m[5]}</span>` : ''}${m[4]}</span></li>`).join('')
        : `<li class="empty">Nada con «${esc(q.value.trim())}» en los mensajes de ejemplo.</li>`;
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
