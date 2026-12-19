/* Bloque 5 · capa de movimiento: scroll suave, animaciones al hacer scroll,
   cursor avión, botones magnéticos y giro de prendas.
   Si el sistema pide "reducir movimiento" se usa un término medio: sin scroll suave, parallax,
   marquesina ni cursor, pero con las animaciones ligadas al scroll (vuelo del avión, carrusel,
   ruta) y fundidos en lugar de desplazamientos. */
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const punteroFino = window.matchMedia('(pointer: fine)').matches;
const escritorio = window.matchMedia('(min-width: 900px)').matches;
document.documentElement.classList.add(reducir ? 'movimiento-medio' : 'con-movimiento');

// ---------- Scroll suave ----------
let lenis = null;
if (!reducir) {
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  // El panel del carrito bloquea el scroll del body: paramos Lenis mientras está abierto
  const panel = document.getElementById('carrito-panel');
  if (panel) new MutationObserver(() => panel.classList.contains('abierto') ? lenis.stop() : lenis.start())
    .observe(panel, { attributes: true, attributeFilter: ['class'] });
  // Enlaces internos (#...) con scroll suave
  document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const destino = document.querySelector(a.getAttribute('href'));
    if (destino) { e.preventDefault(); lenis.scrollTo(destino, { offset: -80 }); }
  }));
}

// ---------- Texto dividido en palabras ----------
function dividir(el) {
  const palabras = el.textContent.trim().split(/\s+/);
  el.setAttribute('aria-label', el.textContent.trim());
  el.innerHTML = palabras.map(p => `<span class="palabra" aria-hidden="true"><span>${p}</span></span>`).join(' ');
  return el.querySelectorAll('.palabra > span');
}

if (reducir) {
  // Con "reducir movimiento" activado en el sistema no hay desplazamientos ni scroll suave,
  // pero sí fundidos suaves para que la web no se vea "muerta"
  const fundido = { opacity: 0, duration: 0.8, ease: 'power1.out' };
  gsap.utils.toArray('[data-titular], [data-revelar]').forEach(el => {
    gsap.from(el, { ...fundido, scrollTrigger: { trigger: el, start: 'top 90%' } });
  });
  ScrollTrigger.batch('.rejilla > *, .contacto-tarjetas > *', {
    start: 'top 95%', once: true, onEnter: els => gsap.from(els, { ...fundido, stagger: 0.06 }),
  });
}

if (!reducir) {
  // Titulares que suben palabra a palabra al entrar en pantalla
  document.querySelectorAll('[data-titular]').forEach(el => {
    gsap.from(dividir(el), { yPercent: 110, duration: 0.9, ease: 'power4.out', stagger: 0.06,
      scrollTrigger: { trigger: el, start: 'top 85%' } });
  });
  // Párrafos que se "iluminan" palabra a palabra con el scroll
  document.querySelectorAll('[data-iluminar]').forEach(el => {
    gsap.fromTo(dividir(el), { opacity: 0.15 }, { opacity: 1, stagger: 0.1, ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true } });
  });
  // Bloques que aparecen
  gsap.utils.toArray('[data-revelar]').forEach(el => {
    gsap.from(el, { y: 60, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
  });
  // Tarjetas de producto y de contacto que entran en cascada (tienda, ficha y contacto)
  ScrollTrigger.batch('.rejilla > *, .contacto-tarjetas > *', {
    start: 'top 92%', once: true,
    onEnter: els => gsap.from(els, { y: 50, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08 }),
  });
  // Parallax en imágenes
  gsap.utils.toArray('[data-parallax]').forEach(el => {
    gsap.fromTo(el, { yPercent: -10 }, { yPercent: 10, ease: 'none', scrollTrigger: { trigger: el.parentElement, scrub: true } });
  });
}

// ---------- Marquesina que reacciona a la velocidad del scroll ----------
document.querySelectorAll('.marquesina-pista').forEach(pista => {
  if (reducir) return;
  const anim = gsap.to(pista, { xPercent: -50, duration: 22, ease: 'none', repeat: -1 });
  ScrollTrigger.create({
    onUpdate: s => {
      const v = s.getVelocity() / 300;
      gsap.to(anim, { timeScale: (s.direction) * Math.max(1, Math.abs(v)), duration: 0.3, overwrite: true });
    },
  });
});

// ---------- Hero con avión 3D ----------
const lienzo = document.getElementById('cielo-3d');
if (lienzo) {
  const hero = document.querySelector('.hero-3d');
  const titulo = hero.querySelector('.hero-3d-titulo');
  // El avión se carga cuando la página ya está pintada y el navegador está libre (mejora la velocidad percibida y el SEO técnico)
  const cargarAvion = () => import('./avion3d.js').then(({ iniciarAvion }) => {
    const avion = iniciarAvion(lienzo, { ligero: !escritorio });
    hero.classList.add('listo');
    ScrollTrigger.create({ trigger: hero, start: 'top top', end: 'bottom bottom', scrub: true,
      onUpdate: s => avion.setProgreso(s.progress) });
  }).catch(() => hero.classList.add('sin-3d'));   // navegador sin WebGL o demasiado antiguo: foto de respaldo
  const tras = () => ('requestIdleCallback' in window ? requestIdleCallback(cargarAvion, { timeout: 1500 }) : setTimeout(cargarAvion, 300));
  if (document.readyState === 'complete') tras(); else window.addEventListener('load', tras, { once: true });
  if (reducir) {
    // Término medio: el texto se desvanece y el lema aparece, sin escalados ni desplazamientos
    const tl = gsap.timeline({ scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom bottom', scrub: true } });
    tl.to('.hero-3d-texto', { opacity: 0, duration: 0.25, ease: 'none' }, 0)
      .to('.hero-3d-scroll', { opacity: 0, duration: 0.12, ease: 'none' }, 0)
      .fromTo('.hero-3d-lema', { opacity: 0 }, { opacity: 1, duration: 0.2, ease: 'none' }, 0.35)
      .to('.hero-3d-lema', { opacity: 0, duration: 0.15, ease: 'none' }, 0.85);
  } else {
    gsap.from(dividir(titulo), { yPercent: 120, rotate: 6, duration: 1.2, ease: 'power4.out', stagger: 0.08, delay: 0.2 });
    const tl = gsap.timeline({ scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom bottom', scrub: true } });
    tl.to(titulo, { scale: 0.7, yPercent: -40, opacity: 0, ease: 'none' }, 0)
      .to('.hero-3d-sub', { opacity: 0, y: -40, ease: 'none' }, 0)
      .to('.hero-3d-scroll', { opacity: 0, duration: 0.12, ease: 'none' }, 0)
      .fromTo('.hero-3d-lema', { opacity: 0, scale: 1.4 }, { opacity: 1, scale: 1, ease: 'none' }, 0.35)
      .to('.hero-3d-lema', { opacity: 0, ease: 'none' }, 0.85);
  }
}

// ---------- Colección en scroll horizontal (escritorio) ----------
const horizontal = document.querySelector('.horizontal');
if (horizontal && escritorio) {
  const pista = horizontal.querySelector('.horizontal-pista');
  const contador = horizontal.querySelector('.horizontal-contador span');
  const tarjetas = pista.querySelectorAll('.tarjeta').length;
  const distancia = () => pista.scrollWidth - window.innerWidth + 80;
  gsap.to(pista, {
    x: () => -distancia(), ease: 'none',
    scrollTrigger: {
      trigger: horizontal, start: 'top top', end: () => `+=${distancia()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true,
      onUpdate: s => { if (contador) contador.textContent = String(Math.min(tarjetas, 1 + Math.floor(s.progress * tarjetas))).padStart(2, '0'); },
    },
  });
  horizontal.classList.add('activo');
}

// ---------- Ruta de vuelo dibujada con el scroll ----------
document.querySelectorAll('.ruta').forEach(ruta => {
  const camino = ruta.querySelector('path');
  const avioneta = ruta.querySelector('.ruta-avion');
  if (!camino) return;
  const largo = camino.getTotalLength();
  camino.style.strokeDasharray = largo;
  camino.style.strokeDashoffset = largo;
  ScrollTrigger.create({ trigger: ruta.parentElement, start: 'top 70%', end: 'bottom 60%', scrub: true,
    onUpdate: s => {
      camino.style.strokeDashoffset = largo * (1 - s.progress);
      if (avioneta) {
        const p = camino.getPointAtLength(largo * s.progress);
        const p2 = camino.getPointAtLength(Math.min(largo, largo * s.progress + 1));
        const ang = Math.atan2(p2.y - p.y, p2.x - p.x) * 180 / Math.PI;
        avioneta.setAttribute('transform', `translate(${p.x} ${p.y}) rotate(${ang + 90})`);
      }
    } });
});

// ---------- Cursor con el emblema de Bloque 5 (solo ratón) ----------
if (punteroFino && !reducir) {
  const cursor = document.createElement('div');
  cursor.className = 'cursor-avion';
  cursor.setAttribute('aria-hidden', 'true');
  cursor.innerHTML = '<img src="/img/cursor-bloque5.png" alt="" width="160" height="160">';   // emblema del logo de Bloque 5
  document.body.append(cursor);
  let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
  addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; cursor.classList.add('visible'); });
  document.addEventListener('pointerleave', () => cursor.classList.remove('visible'));
  document.addEventListener('pointerover', e => cursor.classList.toggle('grande', !!e.target.closest('a, button, select, input, .girable')));
  gsap.ticker.add(() => {
    cx += (x - cx) * 0.25; cy += (y - cy) * 0.25;   // sigue al ratón con un ligero retardo, siempre derecho
    cursor.style.transform = `translate(${cx}px, ${cy}px)`;
  });
  document.documentElement.classList.add('cursor-propio');

  // Botones magnéticos
  document.querySelectorAll('.btn, .btn-anadir, .nav-carrito').forEach(b => {
    b.addEventListener('pointermove', e => {
      const r = b.getBoundingClientRect();
      gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.3 });
    });
    b.addEventListener('pointerleave', () => gsap.to(b, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' }));
  });
}

// ---------- Prendas que se giran arrastrando (frontal ↔ trasera) ----------
document.querySelectorAll('.girable').forEach(caja => {
  const interior = caja.querySelector('.girable-interior');
  let inicio = null, base = 0, angulo = 0;
  const aplicar = a => { angulo = a; interior.style.transform = `rotateY(${a}deg)`; };
  caja.addEventListener('pointerdown', e => { if (e.target.closest('.girable-boton')) return; inicio = e.clientX; base = angulo; caja.setPointerCapture(e.pointerId); caja.classList.add('arrastrando'); });
  caja.addEventListener('pointermove', e => { if (inicio !== null) aplicar(base + (e.clientX - inicio) * 0.6); });
  const soltar = () => {
    if (inicio === null) return;
    inicio = null; caja.classList.remove('arrastrando');
    const destino = Math.round(angulo / 180) * 180;
    gsap.to({ a: angulo }, { a: destino, duration: 0.6, ease: 'power3.out', onUpdate() { aplicar(this.targets()[0].a); } });
  };
  caja.addEventListener('pointerup', soltar);
  caja.addEventListener('pointercancel', soltar);
  caja.querySelector('.girable-boton')?.addEventListener('click', () => {
    gsap.to({ a: angulo }, { a: angulo + 180, duration: 0.8, ease: 'power3.inOut', onUpdate() { aplicar(this.targets()[0].a); } });
  });
});

window.addEventListener('load', () => ScrollTrigger.refresh());
