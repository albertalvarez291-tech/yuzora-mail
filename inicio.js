// Propuesta (maqueta): filtros y ampliación de capturas. Sin esto la galería se ve entera, como hoy.
(() => {
  const filtros = document.querySelector('.filtros'), items = [...document.querySelectorAll('.gallery .g')];
  if (filtros) {
    filtros.hidden = false;
    filtros.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      filtros.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
      items.forEach(li => li.classList.toggle('fuera', !!b.dataset.f && !li.querySelector('img').src.includes(b.dataset.f)));
    });
  }
  const d = document.createElement('dialog'), img = new Image(), x = document.createElement('button');
  d.className = 'visor'; const en = document.documentElement.lang === 'en';
  d.setAttribute('aria-label', en ? 'Enlarged screenshot' : 'Captura ampliada'); x.type = 'button'; x.textContent = en ? 'Close' : 'Cerrar';
  d.append(img, x); document.body.append(d);
  d.addEventListener('click', e => { if (e.target !== img) d.close(); });
  items.forEach(li => {
    const peque = li.querySelector('img');
    const abrir = () => { img.src = peque.src.replace(/(m-)?([a-z-]+?)(-960)?\.webp$/, '$2-1600.webp'); img.alt = peque.alt; d.showModal(); };
    peque.tabIndex = 0; peque.setAttribute('role', 'button');
    peque.addEventListener('click', abrir);
    peque.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abrir(); } });
  });
})();
