/* Bloque 5 · cursor con el emblema del logo (solo con ratón; en móvil no hay cursor).
   Sigue al puntero con un ligero retardo; si el sistema pide "reducir movimiento", va pegado. */
if (window.matchMedia('(pointer: fine)').matches) {
  const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cursor = document.createElement('div');
  cursor.className = 'cursor-logo';
  cursor.setAttribute('aria-hidden', 'true');
  cursor.innerHTML = '<img src="/img/cursor-bloque5.png" alt="" width="160" height="160">';
  document.body.append(cursor);
  document.documentElement.classList.add('cursor-propio');

  let x = -100, y = -100, cx = x, cy = y;
  addEventListener('pointermove', e => {
    x = e.clientX; y = e.clientY;
    if (!cursor.classList.contains('visible')) { cx = x; cy = y; cursor.classList.add('visible'); }
  });
  document.addEventListener('pointerleave', () => cursor.classList.remove('visible'));
  document.addEventListener('pointerover', e =>
    cursor.classList.toggle('grande', !!e.target.closest('a, button, select, input, summary, label')));
  const mover = () => {
    const k = reducir ? 1 : 0.25;
    cx += (x - cx) * k; cy += (y - cy) * k;
    cursor.style.transform = `translate(${cx}px, ${cy}px)`;
    requestAnimationFrame(mover);
  };
  requestAnimationFrame(mover);
}
