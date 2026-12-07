# Seguimiento del proyecto Bloque 5

Documento compartido entre **Claude Code** y **Codex (OpenAI)**. Ambos trabajan sobre esta misma carpeta.
Regla: **todo cambio se registra aquí** (fecha, agente, qué, archivos, estado) antes de terminar la sesión.

## Estado actual (2026-12-05)
- **Web publicada (`main`): Fase 1, proyecto Astro** (fusionada el 2026-12-05). Cloudflare Pages configurado por Jorge: build `npm run build`, output `dist`, `NODE_VERSION=22`.
- En la carpeta local hay que hacer `git pull` y `npm install` antes de trabajar. Estructura: ver `README.md`.
- Sin pago online (decisión de Jorge): carrito por WhatsApp/correo.
- Plan: `PLAN_MEJORAS.md`.

## Trabajo en curso
| Agente | Tarea | Archivos | Estado |
|---|---|---|---|
| Claude | Fase 0 | HTML estático | Hecho y publicado (`ca4ab9a`) |
| Claude | Fase 1: migración a Astro + rediseño | todo el repo (rama `fase1-astro`) | **En curso** – Codex: no tocar `main` ni la web hasta la fusión |

## Pendientes para Jorge
- Rellenar los campos `[...]` de `src/pages/aviso-legal.astro`, `privacidad.astro` y `envios-devoluciones.astro` (titular, NIF, domicilio, condiciones de envío).
- Opcional: guía de medidas por talla y descripción de tejidos para las fichas de producto.

## Registro de cambios
### 2026-12-07 · Claude Code · Portada en el orden del menú y cursor más pequeño (`fase2-interactiva` y `main`)
- Petición de Jorge: la portada debe seguir el orden del menú (Inicio → Tienda → Historia → contacto y proceso) y el cursor con el logo un 25 % más pequeño.
- Prototipo (`src/pages/index.astro`): hero → marquesina → colección (tienda) → historia → comunidad (contacto) → cómo comprar (proceso). Cursor `.cursor-avion` 33 px (44 px sobre enlaces).
- Web publicada (`main`): ya tenía tienda → historia; se cambia el final a comunidad → cómo comprar para seguir el mismo orden. Cursor `.cursor-logo` 33 px (44 px sobre enlaces).


### 2026-12-07 · Claude Code · Cursor con el emblema de Bloque 5 en la web publicada (`main`)
- Jorge vio el cursor del prototipo y pidió implementarlo ("me encanta, implementa esto"). Se publica en bloque5.com sin tocar nada más.
- Nuevo `src/scripts/cursor.js` (sin dependencias), cargado desde `Base.astro`; imagen `public/img/cursor-bloque5.png` (emblema del logo en amarillo con contorno navy). Estilos `.cursor-logo` al final de `global.css`.
- Solo con ratón (`pointer: fine`); en móvil no se crea. Retardo suave al seguir el ratón; pegado al puntero si el sistema pide "reducir movimiento". Crece sobre enlaces y botones.
- Ojo al fusionar `main` con `fase2-interactiva`: el prototipo ya tiene su propio cursor en `movimiento.js` (`.cursor-avion`); quedarse solo con uno.

### 2026-12-06 · Claude Code · Web publicada
- Petición de Jorge: la franja amarilla ya no lleva emojis delante de cada frase; ahora hay aviones azules (carácter ✈ en modo texto, como en la marquesina del prototipo) entre las frases. `src/pages/index.astro` (`.franja-sep`) y `src/styles/global.css`. En móvil las frases se apilan con el avión entre ellas.

### 2026-12-06 · Claude Code · Web publicada
- Petición de Jorge: la franja amarilla de la portada ("Diseños inspirados en la aviación / Pide por WhatsApp o correo / Pago por Bizum o transferencia") usa ahora la misma tipografía que los nombres de producto (Racing Sans One), a 1,15rem (1rem en móvil). Cambio en `.franja ul` de `src/styles/global.css`.

### 2026-12-06 · Claude Code
- Petición de Jorge: quitar el emoji ✈️ junto a "¿Vuelas?" en el hero de la portada (poco profesional). Cambio único en `src/pages/index.astro`; el resto de la web publicada se mantiene igual por decisión de Jorge.

### 2026-12-05 · Claude Code · Publicación Fase 1
- Jorge configuró Cloudflare Pages. `fase1-astro` fusionada en `main` (fast-forward) y publicada.

### 2026-12-05 · Claude Code · Fase 1 (rama `fase1-astro`)
- **Migración a Astro 7** (`package.json`, `astro.config.mjs` con `build.format: 'file'` para conservar las URLs `.html`). Estáticos movidos a `public/` (`icons/`, `img/`, `robots.txt`, `site.webmanifest`).
- **Componentes**: `Base.astro` (head con SEO/Open Graph, cabecera, pie, carrito), `Cabecera`, `Pie`, `TarjetaProducto`, `CarritoPanel`.
- **Catálogo centralizado** en `src/data/productos.ts`; datos de marca en `src/data/sitio.ts`.
- **Rediseño**: nueva home (hero "¿Vuelas?", franja de ventajas, colección destacada, historia, cómo comprar en 3 pasos, banda de Instagram); cabecera fija blanca con menú; tienda por categorías (camisetas/sudaderas); contacto con tarjetas (WhatsApp, Instagram, correo); página 404.
- **Fichas de producto** nuevas: `/producto/<slug>` con galería, talla, cantidad, info de compra, relacionados y datos estructurados `Product` (schema.org).
- **Carrito disponible en todas las páginas** (panel lateral), mismo almacenamiento `bloque5_carrito_v1` (los carritos guardados se conservan); se sincroniza entre pestañas.
- **Historia** en Markdown: `src/content/historias/nuestra-historia.md`.
- `sitemap.xml` generado automáticamente con todas las páginas y productos.
- Eliminados: HTML/CSS/JS antiguos de la raíz e imágenes originales pesadas (siguen en el historial de git).
- **Pruebas**: `npm run build` OK (13 páginas). Chrome headless móvil 390 px y escritorio 1366 px: sin errores ni recursos rotos; añadir desde ficha, contador y panel en otras páginas funcionan.

### 2026-12-05 · Claude Code
- Decisión de Jorge: **no habrá pago online**; el carrito sigue terminando en WhatsApp/correo. Actualizado `PLAN_MEJORAS.md` (Fase 2).
- Jorge aprueba la Fase 0: commit y push a `main`.

### 2026-12-04 · Claude Code · Fase 0
- **Móvil:** `meta viewport` en todas las páginas; nuevo `style.css` responsive (sin padding fijo, tipografías fluidas, menú fijo arriba).
- **Legibilidad:** texto con fuente del sistema; Racing Sans One solo en títulos. Se deja de cargar Solitreo.
- **Imágenes:** nuevas versiones WebP en `img/` (de ~8 MB a ~0,3 MB en total), con `width/height` y `loading="lazy"`. Logo en WebP.
- **Footer común** con contacto y enlaces legales en todas las páginas.
- **Páginas nuevas:** `aviso-legal.html`, `privacidad.html` (incluye cookies), `envios-devoluciones.html`. Plantillas con campos `[...]` por completar.
- **SEO:** títulos y `meta description` por página, `canonical`, Open Graph/Twitter con `img/og-bloque5.jpg`, `sitemap.xml`, `robots.txt`. Corregido título de Novedades (ponía "Contacto").
- **Carrito:** botón "Mi selección" con contador en todas las páginas (`contador-carrito.js`, solo lectura); enlaza a `productos.html#carrito`, que abre el panel (`carrito.js`). Imágenes del carrito a WebP.
- **Código:** carrusel movido a `carrusel.js`; limpiado `carrito.css` (estilos duplicados del menú y `body padding !important`); eliminado comentario HTML que rompía `style.css`; `site.webmanifest` con colores y `display`.
- **Accesibilidad:** enlace "Saltar al contenido", `<main>`, `aria-current` en el menú, foco visible.
- **Pruebas:** Chrome headless en móvil (390 px) y escritorio (1366 px): sin errores de consola ni recursos rotos; añadir al carrito, contador en otras páginas y apertura con `#carrito` funcionan.

### 2026-12-04 · Claude Code · Auditoría
- Auditoría de la web y del repo (sin cambios en el código de la web).
- Creados `SEGUIMIENTO.md`, `PLAN_MEJORAS.md` y `AGENTS.md` (reglas de coordinación Claude/Codex).
