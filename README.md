# Bloque 5 · bloque5.com

¿Vuelas? Descubre la marca de ropa que acerca tu pasión al día a día.

Web hecha con [Astro](https://astro.build) y publicada en Cloudflare Pages.

## Trabajar en local
```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera la web en dist/
```

## Dónde está cada cosa
| Qué | Dónde |
|---|---|
| Productos (nombre, precio, tallas, fotos) | `src/data/productos.ts` |
| Email, WhatsApp, Instagram, menú | `src/data/sitio.ts` |
| Historias / novedades (Markdown) | `src/content/historias/*.md` |
| Páginas | `src/pages/` (`producto/[slug].astro` genera una ficha por producto) |
| Plantilla común (cabecera, pie, carrito) | `src/layouts/Base.astro`, `src/components/` |
| Carrito (WhatsApp/correo, sin pago online) | `src/components/CarritoPanel.astro`, `src/scripts/carrito.js` |
| Estilos | `src/styles/global.css` |
| Animaciones y scroll (GSAP, Lenis) | `src/scripts/movimiento.js` |
| Avión 3D del inicio (three.js) | `src/scripts/avion3d.js` |
| Imágenes, iconos, robots | `public/` (imágenes en WebP, < 300 KB) |

## Cloudflare Pages
- Build command: `npm run build`
- Build output directory: `dist`
- Variable de entorno: `NODE_VERSION = 22`
