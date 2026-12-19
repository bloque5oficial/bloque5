// Genera /sitemap.xml con todas las páginas públicas e indexables (URLs canónicas, sin .html).
// lastmod: fecha del último commit que tocó los archivos de cada página. Si el repo no tiene
// historial completo (clon superficial) o no hay git, se omite lastmod en lugar de poner una fecha falsa.
import { execFileSync } from 'node:child_process';
import { PRODUCTOS } from '../data/productos';

const git = (args) => {
  try { return execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); }
  catch { return ''; }
};
const historialCompleto = git(['rev-parse', '--is-shallow-repository']) === 'false';
const ultimaFecha = (archivos) => {
  if (!historialCompleto) return '';
  const fecha = git(['log', '-1', '--format=%cs', '--', ...archivos]);
  return /^\d{4}-\d{2}-\d{2}$/.test(fecha) ? fecha : '';
};

const P = 'src/pages/';
const PAGINAS = [
  { ruta: '/', archivos: [`${P}index.astro`, 'src/data/productos.ts'] },
  { ruta: '/productos', archivos: [`${P}productos.astro`, 'src/data/productos.ts'] },
  { ruta: '/novedades', archivos: [`${P}novedades.astro`, 'src/content/historias'] },
  { ruta: '/contacto', archivos: [`${P}contacto.astro`] },
  { ruta: '/envios-devoluciones', archivos: [`${P}envios-devoluciones.astro`] },
  { ruta: '/preguntas-frecuentes', archivos: [`${P}preguntas-frecuentes.astro`] },
  { ruta: '/aviso-legal', archivos: [`${P}aviso-legal.astro`] },
  { ruta: '/privacidad', archivos: [`${P}privacidad.astro`] },
  ...PRODUCTOS.map(p => ({ ruta: `/producto/${p.slug}`, archivos: [`${P}producto/[slug].astro`, 'src/data/productos.ts'] })),
];

export function GET({ site }) {
  const urls = PAGINAS.map(({ ruta, archivos }) => {
    const lastmod = ultimaFecha(archivos);
    return `  <url><loc>${new URL(ruta, site).href}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`;
  }).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } });
}
