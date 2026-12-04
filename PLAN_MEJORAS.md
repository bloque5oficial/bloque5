# Plan de mejoras · Bloque 5 (v1, 2026-12-04, Claude Code)

## Diagnóstico rápido
**Bien:** marca con historia potente (aviación, piloto + biotecnóloga), carrito accesible y bien hecho, favicons/manifest.

**Problemas:**
- 📱 Sin `<meta viewport>` en index/novedades/contacto → en móvil se ve diminuto (Instagram = tráfico móvil).
- 🐢 Imágenes muy pesadas: JPG de 1–1,8 MB, PNG de 200–900 KB (`novedad2.JPG` 1,8 MB). `fotoinicio1.JPG` y `novedad1.JPG` son el mismo archivo.
- ⚖️ Sin aviso legal, privacidad, cookies, envíos/devoluciones ni footer (obligatorio en España si vendes: LSSI/RGPD/consumidores).
- 🔎 SEO pobre: títulos genéricos, `novedades.html` tiene título "Contacto", sin meta description/Open Graph (salvo productos), sin sitemap/robots, sin datos estructurados de producto.
- 🎨 Diseño: fuente cursiva (Solitreo) en textos largos cuesta leer; home = solo un hero, sin producto, sin historia, sin prueba social.
- 🛒 El carrito termina en WhatsApp/correo. **Decisión de Jorge (2026-12-05): se mantiene así, sin pago online.**
- 🧱 Cabecera/menú copiados en cada HTML; carrito solo en Productos; script del carrusel inline; comentario HTML dentro del CSS.
- 📊 Sin analítica para medir visitas y conversiones.

## Arquitectura propuesta (pensando en el "hub")
- **Astro** (sitio estático rápido, componentes reutilizables, contenido en Markdown) + **Cloudflare Pages** (ya en uso).
- Catálogo y blog como *content collections* (añadir un producto = añadir un archivo).
- Módulos por carpeta para crecer: `/tienda`, `/historias`, `/comunidad`, `/eventos`, `/cuenta`…
- Pagos: sin pago online por decisión de Jorge; se mantiene la consulta por WhatsApp/correo.

## Fases priorizadas
### Fase 0 · Arreglos rápidos (1–2 días, sin cambiar stack) ✅ Hecho 2026-12-04 (pendiente de commit)
1. Viewport + diseño responsive en todas las páginas.
2. Optimizar imágenes a WebP + `loading="lazy"` (−80 % de peso).
3. Footer común con legales + páginas de Aviso legal, Privacidad, Envíos y devoluciones.
4. Títulos, descriptions y Open Graph por página; `sitemap.xml` y `robots.txt`.
5. Carrito visible en todas las páginas; corregir errores menores.

### Fase 1 · Rediseño de marca (1–2 semanas) ✅ Hecho 2026-12-05 en rama `fase1-astro` (pendiente de configurar Cloudflare y fusionar)
1. Migración a Astro con componentes (header, footer, tarjeta de producto).
2. Nueva home: hero con producto, "Nuestra historia", colecciones, Instagram/UGC, CTA claro.
3. Ficha de producto individual (galería, guía de tallas, envío, relacionados).
4. Identidad visual: mantener Racing Sans One en títulos, fuente legible en textos, paleta azul + acento amarillo.

### Fase 2 · Web interactiva (prototipo en rama `fase2-interactiva`, 2026-12-05) + mejorar la venta por consulta
1. Pulir el flujo de WhatsApp/correo (mensaje, confirmación, stock por talla visible).
2. Analítica (Cloudflare Web Analytics, sin cookies) para medir consultas + newsletter.

### Fase 3 · Bloque 5 como hub
- Historias/blog de aviación, drops limitados, comunidad, eventos, cuentas de usuario, integraciones futuras.

## Decisiones pendientes de Jorge
- ~~¿Fase 0 o Astro directamente?~~ Decidido: Fase 0 ya, Astro después.
- ~~¿Pago online?~~ Decidido: no, se mantiene WhatsApp/correo.
- ¿Datos del titular para las páginas legales (nombre/NIF, dirección)?
