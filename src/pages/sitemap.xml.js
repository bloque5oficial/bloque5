// Genera /sitemap.xml con todas las páginas públicas.
import { PRODUCTOS } from '../data/productos';

const PAGINAS = ['/', '/productos', '/novedades', '/contacto', '/envios-devoluciones', '/aviso-legal', '/privacidad'];

export function GET({ site }) {
  const urls = [...PAGINAS, ...PRODUCTOS.map(p => `/producto/${p.slug}`)]
    .map(p => `  <url><loc>${new URL(p, site).href}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } });
}
