// Portada Yuzora: un pétalo que sigue al cursor con retraso y tarjetas que se inclinan hacia el ratón.
// Solo con ratón y si el sistema no pide menos animación; sin este archivo la página se ve y se usa igual.
(() => {
  const petal = document.getElementById('petal');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const cards = [...document.querySelectorAll('.pcard')];
  let mx = innerWidth / 2, my = 220, x = mx, y = my, ang = 0, raf = 0;
  const on = () => fine.matches && !calm.matches;
  const reset = c => { c.classList.remove('hot'); ['--rx', '--ry', '--px', '--py'].forEach(p => c.style.removeProperty(p)); };
  function loop() {
    const dx = mx - x, dy = my - y;
    x += dx * 0.12; y += dy * 0.12;
    ang += ((Math.max(-40, Math.min(40, dx * 0.35)) + dy * 0.1) - ang) * 0.12;
    petal.style.transform = `translate(${x + 14}px, ${y + 10}px) rotate(${ang + 18}deg)`;
    raf = requestAnimationFrame(loop);
  }
  function sync() {
    cancelAnimationFrame(raf);
    petal.classList.toggle('on', on());
    if (on()) raf = requestAnimationFrame(loop); else cards.forEach(reset);
  }
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });
  cards.forEach(c => {
    c.addEventListener('pointermove', e => {
      if (!on()) return;
      const r = c.getBoundingClientRect(), u = (e.clientX - r.left) / r.width - 0.5, v = (e.clientY - r.top) / r.height - 0.5;
      c.classList.add('hot');
      c.style.setProperty('--ry', (u * 5).toFixed(2) + 'deg'); c.style.setProperty('--rx', (-v * 4).toFixed(2) + 'deg');
      c.style.setProperty('--px', (-u * 10).toFixed(1) + 'px'); c.style.setProperty('--py', (-v * 8).toFixed(1) + 'px');
    });
    c.addEventListener('pointerleave', () => reset(c));
  });
  fine.addEventListener('change', sync); calm.addEventListener('change', sync);
  sync();
})();
