# Seguimiento del proyecto Bloque 5

Documento compartido entre **Claude Code** y **Codex (OpenAI)**. Ambos trabajan sobre esta misma carpeta.
Regla: **todo cambio se registra aquí** (fecha, agente, qué, archivos, estado) antes de terminar la sesión.

## Estado actual (2026-12-04)
- Web estática (HTML + CSS + JS, sin build) en `bloque5.com`, repo `bloque5oficial/bloque5`, rama `main`.
- Páginas: `index.html`, `productos.html`, `novedades.html`, `contacto.html` + legales `aviso-legal.html`, `privacidad.html`, `envios-devoluciones.html`.
- Carrito de "solicitud" (`carrito.js`): sin pago online; envía pedido por WhatsApp o correo.
- Imágenes optimizadas en `img/` (WebP). Las originales de la raíz ya no se usan.
- **Fase 0 terminada en local, pendiente de revisión y commit de Jorge.**
- Siguiente: Fase 1 (migración a Astro + rediseño). Ver `PLAN_MEJORAS.md`.

## Trabajo en curso
| Agente | Tarea | Archivos | Estado |
|---|---|---|---|
| Claude | Auditoría + plan de mejoras | `PLAN_MEJORAS.md` | Hecho (Jorge eligió: Fase 0 ya, Astro después) |
| Claude | Fase 0: móvil, WebP, footer + legales, SEO, carrito en todas las páginas | ver registro | Hecho, pendiente de revisión de Jorge |

## Pendientes para Jorge
- Rellenar los campos marcados en amarillo `[...]` en `aviso-legal.html`, `privacidad.html` y `envios-devoluciones.html` (titular, NIF, domicilio, condiciones de envío).
- Revisar en local y hacer commit + push.
- Opcional tras comprobar la web publicada: borrar las imágenes originales de la raíz (`*.png`, `*.JPG`, `*.jpg` de producto, `fotoinicio1.JPG`, `novedad1.JPG`, `novedad2.JPG`, `logotext.png`).

## Registro de cambios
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
