/* Bloque 5 · carrito de solicitudes (WhatsApp / correo, sin cobros en la web).
   El catálogo llega en #carrito-config (generado desde src/data/productos.ts).
   Cualquier bloque con [data-producto-id] que contenga .talla-producto, .cantidad-producto
   y .btn-anadir funciona como botón de compra. */
const STORAGE_KEY = 'bloque5_carrito_v1';
const MAX_QUANTITY = 10;
const config = JSON.parse(document.getElementById('carrito-config').textContent);
const catalog = new Map(Object.entries(config.catalog));
const EMAIL = config.email;
const WHATSAPP_NUMBER = config.whatsapp;
const money = cents => (cents / 100).toLocaleString('es-ES', { style: 'currency', currency: 'EUR' });
const $ = id => document.getElementById(id);
const panel = $('carrito-panel'), overlay = $('carrito-fondo'), list = $('carrito-lista');
const counter = $('carrito-contador'), total = $('carrito-total'), sendLink = $('enviar-carrito');
const whatsappLink = $('enviar-whatsapp'), whatsappInstructions = $('instruccion-whatsapp');
const copyButton = $('copiar-carrito'), aviso = $('carrito-aviso');
const openButton = $('abrir-carrito'), closeButton = $('cerrar-carrito');
let cart = [];
let avisoTimeout;
let lastFocus = null;

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    if (Array.isArray(saved)) {
      cart = saved.filter(item => catalog.has(item.id) &&
        catalog.get(item.id).sizes.includes(item.size) &&
        Number.isInteger(item.qty) && item.qty >= 1 && item.qty <= MAX_QUANTITY)
        .map(item => ({ id: item.id, size: item.size, qty: item.qty }));
    }
  } catch (_) { cart = []; }
}
function saveCart() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); } catch (_) { /* navegación privada */ }
}
function notify(message) {
  clearTimeout(avisoTimeout);
  aviso.textContent = message;
  aviso.classList.add('visible');
  avisoTimeout = setTimeout(() => aviso.classList.remove('visible'), 2600);
}
function openCart() {
  lastFocus = document.activeElement;
  overlay.hidden = false;
  panel.classList.add('abierto');
  panel.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  closeButton.focus();
}
function closeCart() {
  panel.classList.remove('abierto');
  panel.setAttribute('aria-hidden', 'true');
  overlay.hidden = true;
  document.body.style.overflow = '';
  (lastFocus || openButton).focus();
}
function orderText() {
  let subtotal = 0;
  const lines = cart.map(item => {
    const prod = catalog.get(item.id);
    const lineTotal = prod.price * item.qty;
    subtotal += lineTotal;
    return `- ${prod.name} | Talla ${item.size} | ${item.qty} ud. x ${money(prod.price)} = ${money(lineTotal)}`;
  });
  return [
    'Hola, Bloque 5:', '',
    'Quisiera consultar disponibilidad y condiciones para estos artículos:', '',
    ...lines, '',
    `Subtotal orientativo: ${money(subtotal)}`,
    'Gastos de envío: pendientes de confirmar', '',
    '¿Podéis confirmarme el stock, precio final con envío y cómo acordar el pago por Bizum o transferencia?', '',
    'Gracias.'
  ].join('\n');
}
function changeQty(index, delta) {
  const item = cart[index];
  if (!item) return;
  const next = item.qty + delta;
  if (next <= 0) cart.splice(index, 1);
  else if (next <= MAX_QUANTITY) item.qty = next;
  else return notify(`Máximo ${MAX_QUANTITY} unidades por talla`);
  refresh();
}
function button(text, label, onClick, className) {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = text;
  b.setAttribute('aria-label', label);
  if (className) b.className = className;
  b.addEventListener('click', onClick);
  return b;
}
function refresh() {
  saveCart();
  list.replaceChildren();
  let subtotal = 0, n = 0;
  cart.forEach((item, index) => {
    const prod = catalog.get(item.id);
    const lineAmount = prod.price * item.qty;
    subtotal += lineAmount;
    n += item.qty;
    const row = document.createElement('div');
    row.className = 'carrito-linea';
    const img = document.createElement('img');
    img.src = prod.image; img.alt = ''; img.width = 72; img.height = 86;
    const info = document.createElement('div');
    info.className = 'carrito-info';
    const name = document.createElement('a');
    name.href = prod.url; name.className = 'carrito-nombre'; name.textContent = prod.name;
    const details = document.createElement('small');
    details.textContent = `Talla: ${item.size} · ${money(lineAmount)}`;
    const controls = document.createElement('div');
    controls.className = 'carrito-controles';
    const quantity = document.createElement('span');
    quantity.textContent = String(item.qty);
    controls.append(
      button('−', `Quitar unidad de ${prod.name}, talla ${item.size}`, () => changeQty(index, -1)),
      quantity,
      button('+', `Añadir unidad de ${prod.name}, talla ${item.size}`, () => changeQty(index, 1)),
      button('Eliminar', `Eliminar ${prod.name}, talla ${item.size}`, () => { cart.splice(index, 1); refresh(); }, 'eliminar'),
    );
    info.append(name, details, controls);
    row.append(img, info);
    list.append(row);
  });
  if (!cart.length) {
    const empty = document.createElement('p');
    empty.className = 'carrito-vacio';
    empty.innerHTML = 'Todavía no has añadido productos.<br><a href="/productos">Ver la tienda</a>';
    list.append(empty);
  }
  counter.textContent = String(n);
  total.textContent = money(subtotal);
  sendLink.href = cart.length ? `mailto:${EMAIL}?subject=${encodeURIComponent('Consulta de productos - Bloque 5')}&body=${encodeURIComponent(orderText())}` : '#';
  const whatsappRecipient = /^\d{8,15}$/.test(WHATSAPP_NUMBER) ? WHATSAPP_NUMBER : '';
  whatsappLink.href = cart.length ? `https://wa.me/${whatsappRecipient}?text=${encodeURIComponent(orderText())}` : '#';
  whatsappLink.textContent = whatsappRecipient ? 'Consultar por WhatsApp' : 'Compartir por WhatsApp';
  whatsappInstructions.hidden = Boolean(whatsappRecipient);
  for (const link of [whatsappLink, sendLink]) {
    link.classList.toggle('desactivado', !cart.length);
    link.setAttribute('aria-disabled', String(!cart.length));
  }
  copyButton.disabled = !cart.length;
}

document.querySelectorAll('[data-producto-id] .btn-anadir').forEach(btn => {
  const card = btn.closest('[data-producto-id]');
  const id = card.dataset.productoId;
  btn.addEventListener('click', () => {
    const select = card.querySelector('.talla-producto');
    const input = card.querySelector('.cantidad-producto');
    const size = select.value;
    const qty = Number(input ? input.value : 1);
    if (!size) { select.focus(); return notify('Selecciona una talla'); }
    if (!Number.isInteger(qty) || qty < 1 || qty > MAX_QUANTITY) {
      input.focus(); return notify(`Indica entre 1 y ${MAX_QUANTITY} unidades`);
    }
    const existing = cart.find(item => item.id === id && item.size === size);
    if (existing && existing.qty + qty > MAX_QUANTITY) return notify(`Máximo ${MAX_QUANTITY} unidades por talla`);
    if (existing) existing.qty += qty;
    else cart.push({ id, size, qty });
    refresh();
    notify('Añadido a tu selección');
    openCart();
  });
});
openButton.addEventListener('click', openCart);
closeButton.addEventListener('click', closeCart);
overlay.addEventListener('click', closeCart);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && panel.classList.contains('abierto')) closeCart(); });
sendLink.addEventListener('click', e => { if (!cart.length) e.preventDefault(); });
whatsappLink.addEventListener('click', e => { if (!cart.length) e.preventDefault(); });
copyButton.addEventListener('click', async () => {
  if (!cart.length) return;
  try { await navigator.clipboard.writeText(orderText()); notify('Resumen copiado'); }
  catch (_) { notify('No se pudo copiar; usa la opción de correo'); }
});
// Sincroniza si el carrito cambia en otra pestaña
window.addEventListener('storage', e => { if (e.key === STORAGE_KEY) { loadCart(); refresh(); } });
loadCart();
refresh();
if (location.hash === '#carrito') openCart();
