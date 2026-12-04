/* Bloque 5 - muestra el número de artículos de "Mi selección" en páginas sin catálogo.
   Solo lee el carrito guardado por carrito.js (no lo modifica). */
(() => {
  const counter = document.getElementById('carrito-contador');
  if (!counter) return;
  try {
    const saved = JSON.parse(localStorage.getItem('bloque5_carrito_v1') || '[]');
    const n = Array.isArray(saved) ? saved.reduce((sum, item) => sum + (Number.isInteger(item.qty) ? item.qty : 0), 0) : 0;
    counter.textContent = String(n);
  } catch (_) { /* navegación privada o datos corruptos: se queda en 0 */ }
})();
