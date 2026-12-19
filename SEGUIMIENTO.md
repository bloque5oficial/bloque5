# Seguimiento del proyecto Bloque 5

Documento compartido entre **Claude Code** y **Codex (OpenAI)**. Ambos trabajan sobre esta misma carpeta.
Regla: **todo cambio se registra aquí** (fecha, agente, qué, archivos, estado) antes de terminar la sesión.

## Estado actual (2026-12-08)
- **Web publicada (`main`): Fase 2 interactiva** (avión 3D, animaciones de scroll), publicada el 2026-12-08 por decisión de Jorge. Proyecto Astro. Cloudflare Pages configurado por Jorge: build `npm run build`, output `dist`, `NODE_VERSION=22`.
- En la carpeta local hay que hacer `git pull` y `npm install` antes de trabajar. Estructura: ver `README.md`.
- La rama `fase2-interactiva` queda igual que `main`; los cambios nuevos van directamente a `main` (o a ramas de prueba con vista previa `https://<rama>.bloque5.pages.dev`).
- Sin pago online (decisión de Jorge): carrito por WhatsApp/correo.
- Plan: `PLAN_MEJORAS.md`.

## Trabajo en curso
| Agente | Tarea | Archivos | Estado |
|---|---|---|---|
| Claude | Fase 0 | HTML estático | Hecho y publicado (`ca4ab9a`) |
| Claude | Fase 1: migración a Astro + rediseño | todo el repo | Hecho y publicado en `main` (2026-12-05) |
| Claude | Fase 2: web interactiva (3D, animaciones de scroll) | todo el repo | Hecho y publicado en `main` (2026-12-08) |
| Claude | SEO: H1 ocultos con palabras clave | `index`, `contacto`, `productos`, `novedades`, `global.css` | Hecho y publicado en `main` (2026-12-08) |
| Claude | SEO de marca: datos estructurados, títulos, favicon, noindex 404 | `Base.astro`, `sitio.ts`, `index`, `productos`, `producto/[slug]`, `404`, `public/favicon.ico` | Hecho y publicado en `main` (2026-12-08) |
| Claude | Diseño del publicador común de redes (B5, EQ, AA; Instagram + X) | `docs/PUBLICADOR.md` + repo `publicador` | Construido (09-12); falta conectar cuentas |
| Claude | SEO on-page: texto propio en fichas, títulos/descriptions, alt, enlazado interno, sitemap con lastmod | `productos.ts`, `producto/[slug]`, `Base.astro`, `TarjetaProducto`, `index`, `productos`, `novedades`, `contacto`, `envios-devoluciones`, `404`, `sitemap.xml.js`, `global.css` | Hecho y publicado en `main` (2026-12-19); falta tejido y guía de tallas (Jorge) |

## Pendientes para Jorge
- Consultar con un gestor (alta censal/autónomo y datos de titular exigidos por la LSSI). Después, sustituir el texto provisional "datos disponibles a petición" de `aviso-legal.astro` y `privacidad.astro` por nombre, NIF y domicilio, y concretar zona, coste, plazo y gastos de devolución en `envios-devoluciones.astro`.
- SEO (checklist de un reel revisado el 2026-12-08): en Search Console enviar `https://bloque5.com/sitemap.xml` y pedir indexación de la portada; activar Cloudflare Web Analytics (sin cookies) en el panel de Cloudflare Pages. Google Perfil de Empresa: no aplica por ahora (tienda solo online).
- SEO fuera de la web (2026-12-08): ~~poner `https://bloque5.com` en la bio de Instagram~~ (hecho por Jorge el 08-12); enlazar la web también en publicaciones/historias; pedir enlaces a amigos, clubes, foros y blogs de aviación; crear perfiles con el mismo nombre "Bloque 5" y enlace a la web (Facebook, TikTok, Pinterest, LinkedIn); en Search Console revisar cada pocos días "Páginas" y "Rendimiento"; pedir indexación también de `/productos` y de las fichas.
- Instagram (revisado 2026-12-08): no hay publicación recurrente automática para Bloque 5. Calendario decidido (ver `docs/REDES.md`); herramienta decidida: repo `publicador` (aprobación por Telegram, pendiente de conectar cuentas); falta comprobar en Meta Business Suite si salieron las historias del 3 y 5 de diciembre.
- Fichas de producto (SEO, 2026-12-19): pasar a Claude/Codex **composición del tejido** de camisetas y sudaderas (campo `tejido` en `src/data/productos.ts`) y **guía de medidas por talla** S–XL (campo `guiaTallas`). La ficha ya está preparada y no muestra nada mientras falten. Confirmar también: (1) que los precios 19,90 €/29,90 € siguen vigentes (van en los datos estructurados de Google); (2) que hay stock habitual (se marca "En stock"); (3) la inspiración real de "Holding Hands" y "Ready For Departure" (el texto actual se apoya solo en la historia de la marca) y si el emblema de las sudaderas va bordado o estampado; (4) qué modelo de avión aparece en "Holding Hands".
- Search Console: el error 404 de `/cdn-cgi/l/email-protection` lo genera Cloudflare (Email Obfuscation ofusca los correos de la web), no es un fallo de la web. Se puede ignorar; opcional: desactivar Email Obfuscation en Cloudflare > Scrape Shield para que deje de salir.
- Después de publicar estos cambios: en Search Console reenviar `sitemap.xml` y pedir indexación de las 5 fichas.

## Registro de cambios
### 2026-12-19 · Claude Code · FAQ y rendimiento
- Nueva `src/pages/preguntas-frecuentes.astro` (11 preguntas con datos confirmados + JSON-LD FAQPage y Breadcrumb); enlazada desde el pie y envíos; añadida a `sitemap.xml.js`.
- Lighthouse (local, móvil emulado): fichas y FAQ 100/100/100/100; portada rendimiento 69 por el avión 3D (TBT 4,7 s con WebGL por software). `movimiento.js` ahora carga `avion3d.js` tras `load` + idle: TBT 2,3 s, 3D sigue funcionando. Accesibilidad portada 93: aria-label en `<p>` animados y opacidad 0,15 en la animación de texto (no tocado).
- Publicador (enlace a bloque5.com en cada pieza): lo lleva otro hilo en el repo `publicador`.
- Pendiente: Cloudflare Web Analytics (requiere activarlo Jorge en el panel de Pages).
### 2026-12-19 · Claude Code · Datos de producto facilitados por Jorge
- `src/data/productos.ts`: tejido = algodón (camisetas y sudaderas, sin % exacto); sudaderas con emblema **bordado**, camisetas **estampadas**; inspiración real de "Ready For Departure" (frase previa a entrar en pista para despegar; primer lanzamiento) y "Holding Hands" (aproximar juntos, formación cerrada); aviones de la camiseta: Eurofighter español y F/A-18 Super Hornet (US Navy). Precios y stock confirmados vigentes.
- Pendiente: guía de tallas de camisetas (Jorge la pasará; **no citar al fabricante** en la web).
### 2026-12-19 · Claude Code · Guía de tallas de sudaderas
- Jorge pasó la tabla del fabricante (B&C #Set In WU01W). Añadida `GUIA_SUDADERA` (S–XL: ancho de pecho y largo) a las 3 sudaderas en `src/data/productos.ts`; se muestra en la pestaña Tallas. Camisetas: guía aún pendiente. Tejido sigue pendiente.
### 2026-12-19 · Claude Code · SEO on-page para ganar impresiones (`main`)
- Fichas (`src/data/productos.ts`, `src/pages/producto/[slug].astro`): campos nuevos `tituloSeo`, `metaDescripcion`, `alts`, `textoFicha`, `inspiracion`, `detalles` y, preparados pero vacíos, `tejido` y `guiaTallas` (no se muestran si faltan). Nueva sección "Sobre la…" (H2) con descripción, inspiración (enlace a la historia), detalles visibles en las fotos y enlaces a la categoría y la tienda. Textos solo con datos del repo (catálogo, historia de la marca y lo que se ve en las fotos); sin inventar tejidos, medidas ni precios.
- Títulos y meta descriptions únicos con palabras clave en portada, tienda, historia, contacto, envíos y fichas (en las fichas precio y tallas salen del catálogo, no a mano).
- Alt descriptivos en español en todas las fotos de producto (tarjeta, ficha, miniaturas y vista trasera) y en la foto de la historia. `og:image` de las fichas con medidas reales (900×900) y `og:image:alt`/`twitter:image:alt` (props nuevas en `Base.astro`).
- **No se renombran las imágenes**: el repo `publicador` (`proyectos/b5/productos.yaml`) usa las URLs actuales (`/img/camiseta1-frontal.webp`…) para las historias; renombrar las rompería.
- Enlazado interno: migas visibles Inicio › Tienda › Categoría › Producto (`<nav>`); BreadcrumbList empieza en "Inicio"; tienda enlaza a historia y cómo comprar e introduce cada categoría; historia muestra la colección completa; portada, contacto, envíos y 404 con enlaces a tienda/historia/contacto.
- Datos estructurados: `Product` con `@id`, `url` y descripción larga (offers con el precio del catálogo; `material` solo si se rellena `tejido`); `ItemList` de productos en `/productos`. JSON-LD validado (parsea en todas las páginas).
- `sitemap.xml.js`: solo URLs canónicas `https://bloque5.com/...` sin `.html` (12, sin la 404) y `lastmod` con la fecha del último commit de los archivos de cada página (se omite si el clon no tiene historial completo). `robots.txt` revisado, correcto sin cambios.
- Estilos nuevos al final de la sección de ficha en `global.css` (`.ficha-texto`, `.guia-tallas`, `.enlaces-texto`). Diseño, carrito y 3D sin tocar.
- Pruebas: `npm run build` OK (13 páginas); capturas en Chrome headless de ficha e historia correctas.
- Archivos: `src/data/productos.ts`, `src/pages/producto/[slug].astro`, `src/layouts/Base.astro`, `src/components/TarjetaProducto.astro`, `src/pages/{index,productos,novedades,contacto,envios-devoluciones,404}.astro`, `src/pages/sitemap.xml.js`, `src/content/historias/nuestra-historia.md`, `src/styles/global.css`, `SEGUIMIENTO.md`.

### 2026-12-12 · Claude Code · Instrucciones de contenido para Codex
- En el repo `publicador`: `docs/CODEX.md` (Codex crea cada lunes las historias de jueves/sábado con plantillas, sin IA cara; Jorge aprueba en Telegram) e inventario semanal de Instagram con métricas (`proyectos/b5/instagram/`). Puntero añadido en `AGENTS.md`.
- Decisión de Jorge (12-12): además, 1 reel o carrusel semanal en el perfil (martes 19:00). `docs/REDES.md` actualizado.
### 2026-12-11 · Claude Code · Publicador: B5 conectado y primera historia
- Bloque 5 conectado al publicador (Instagram + página de Facebook, token de usuario del sistema que no caduca). Detalle en el `SEGUIMIENTO.md` del repo `publicador`.
- `docs/REDES.md`: las historias ya van por el publicador; registro de la del sábado 12-12 (camisetas).

### 2026-12-09 · Claude Code · Publicador construido
- Jorge aprobó construirlo. Nuevo repo privado `bloque5oficial/publicador` (motor en Python + GitHub Actions cada hora, aprobación con botones de Telegram). Publica B5 en Instagram y Facebook y EQ en Instagram y X. Siguiente: YouTube para Self Kingdom.
- Seguimiento propio del publicador en su `SEGUIMIENTO.md`. Pendiente de Jorge: conectar cuentas siguiendo su `docs/CONECTAR.md`.
- Las historias de B5 se prepararán como piezas en `publicador/proyectos/b5` (reglas de contenido: `docs/REDES.md` de este repo).

### 2026-12-09 · Claude Code · Publicador: ampliación Self Kingdom y radar de Equivale (solo diseño)
- `docs/PUBLICADOR.md`: añadidos Self Kingdom (vídeos desde posts de Substack para Substack y YouTube) y radar de tweets con Grok para Equivale. Sin montar nada.
- Jorge enseñó la función "Compartir como vídeo" de Substack: integrada como paso semimanual (sin API).

### 2026-12-08 · Claude Code · Diseño del publicador común de redes (solo diseño)
- Nuevo `docs/PUBLICADOR.md`: repo privado `publicador` con carpeta por proyecto (B5, EQ, AA), aprobación por Telegram, publicación cada hora con GitHub Actions por la API de Instagram (y X). Una app de Meta por proyecto para mantenerlos separados.
- Verificado: la API de Instagram con inicio de sesión de Instagram no exige página de Facebook y permite historias. API de X: 0,015 $/post, 0,20 $ con enlace (pago por uso).
- No se ha montado nada: pendiente del visto bueno de Jorge.

### 2026-12-08 · Claude Code · Contexto del proyecto y reglas de Instagram
- Nuevo `CONTEXTO.md` (ficha del proyecto para cualquier IA) y `docs/REDES.md` (calendario de historias: jueves aviación *remember*, sábado producto de la web; 19:00; MBS; registro de publicadas).
- Registro de la tienda en AI-Core (`..\ai-core`) como proyecto **B5** desde el PC de Jorge (commits locales d7fe77d y 167c614, sin push).
- Con el sí de Jorge: `aicore.cmd bootstrap` (B5 añadido a `~/.claude/CLAUDE.md`, `~/.codex/AGENTS.md` y `Proyectos\AGENTS.md`; deshacer: `aicore.cmd bootstrap -Restore 20261208-204950`) y git local de bloque5 fijado a la cuenta `bloque5oficial` para push.

### 2026-12-08 · Claude Code · Revisión de la publicación automática en Instagram (solo lectura)
- Revisado: tareas programadas de Claude, repo (todas las ramas), PC de Jorge (carpeta Proyectos, tareas de Windows, `%USERPROFILE%\.codex\automations` e historial de Codex). No se ha cambiado nada.
- Resultado: **no existe publicación recurrente de Bloque 5**. Codex (chat "Planificar estrategia de RRSS", 29-11 a 02-12) programó a mano en Meta Business Suite, con la sesión de Jorge en su navegador, 2 historias para Instagram y Facebook: jueves 03-12 19:00 "Elige tu color y tu talla" y sábado 05-12 18:30 "Remember · Ostrava 2026" (@ala11_ea, @natodays). Pautas que dejó: solo historias por ahora, alternar prendas (la siguiente serían camisetas), enlazar siempre bloque5.com.
- Automatizaciones activas de Codex: solo "Equivale · radar editorial" (vía Buffer) y "Airshows Atlas · revisión de fuentes". Ninguna de Bloque 5. Sin tokens de Meta/Graph API.
- Piezas en la carpeta local sin subir a Git: `muestra-story-bloque5.png`, `story-bloque5-elige-color-y-talla.png`, `story-bloque5-sudaderas-tienda.png/.jpg`, `story-bloque5-remember-ostrava.mp4`.
- Falta para que sea recurrente: automatización (Codex o Claude) que prepare y programe historias en MBS/Buffer/Metricool, calendario de contenido y registro de lo publicado.

### 2026-12-08 · Claude Code · SEO de marca para salir con "bloque 5" (`main`)
- Diagnóstico: `site:bloque5.com` en Google = **0 resultados** (la web aún no está indexada; Search Console se acaba de configurar). "bloque 5" es un término muy genérico (ladrillos, película "Block 5", bloquecinco.com…), así que hay que reforzar la marca.
- `Base.astro`: datos estructurados `Organization` (todas las páginas) + `WebSite` (portada) con name "Bloque 5", alternateName "Bloque5"/"Bloque 5 Oficial"/"bloque5.com", logo, `sameAs` Instagram, contacto. Meta `twitter:*` y `og:image` con medidas/alt. Icono 192 px. Prop `noindex` (usada en la 404, que ya no lleva canonical).
- `sitio.ts`: nuevo campo `nombresAlternativos`.
- Fichas de producto: `Product` con sku, categoría, tallas, disponibilidad, estado nuevo y vendedor; nuevo `BreadcrumbList` (migas). Título: "<producto> · Ropa de aviación · Bloque 5".
- Portada: título "Bloque 5 · Ropa de aviación: camisetas y sudaderas" y descripción con "Bloque5". Tienda: "Tienda Bloque 5 · Camisetas y sudaderas de aviación".
- `public/favicon.ico` (16/32/48 px) para que Google muestre el icono en resultados.
- Comprobado en vivo: robots, sitemap, URLs limpias (200), `.html` redirige, 404 real. `npm run build` OK (13 páginas), JSON-LD válido.
- Pendiente fuera de la web (Jorge): ver "Pendientes para Jorge".

### 2026-12-08 · Claude Code · SEO: títulos H1 ocultos con palabras clave (`main`)
- Revisado un reel de SEO básico (Analytics, Perfil de Empresa, Search Console, encabezados H1–H6, robots.txt, palabras clave). Estado: robots.txt y verificación de Search Console OK; faltaban H1 con palabras clave.
- Decisión de Jorge: **H1 oculto** (solo para Google y lectores de pantalla), sin cambiar el diseño.
- `index`, `contacto`, `productos`: el titular visible ("¿Vuelas?", "Hablemos", "Nuestros productos") pasa de `<h1>` a `<p class="titulo-h1">` con el mismo aspecto, y se añade un `<h1 class="sr-only">` con "camisetas y sudaderas de aviación…".
- `novedades`: no tenía H1; añadido `<h1 class="sr-only">` (historia de la marca de ropa de aviación).
- `global.css`: `.titulo-h1` comparte los estilos de `h1`.
- Pruebas: `npm run build` OK (13 páginas); Chrome headless 1280 px: titulares visibles idénticos, un solo H1 por página.
- Publicado en `main` con aprobación de Jorge (2026-12-08).

### 2026-12-08 · Claude Code · Páginas legales sin huecos [ ] (`main`)
- Jorge y María venden sin ser autónomos ni empresa. Se le explicó (orientativo, no asesoría) que la LSSI pide identificar al vendedor habitual y que conviene consultar a un gestor. Decisión de Jorge: sustituir los huecos por un texto provisional.
- `aviso-legal.astro` y `privacidad.astro`: titular "Bloque 5" y "datos del titular disponibles a petición" en bloque5oficial@gmail.com.
- `envios-devoluciones.astro`: zona, coste y plazo "te los confirmamos al responder a tu pedido"; gastos de devolución y cambios de talla "escríbenos antes de enviar nada".
- Ojo: el texto provisional no cumple del todo la LSSI si la venta se considera habitual.

### 2026-12-08 · Claude Code · Fase 2 publicada como web oficial (`main`)
- Jorge aprobó publicar el prototipo como la web oficial de bloque5.com.
- Se fusionó `main` en `fase2-interactiva` y después `main` avanzó hasta ella. Conflictos resueltos: portada, `Base.astro` y `global.css` del prototipo; se elimina `src/scripts/cursor.js` y los estilos `.cursor-logo` (el cursor con el emblema vive en `movimiento.js`, `.cursor-avion`, mismo aspecto y tamaño 33/44 px).
- Comprobado antes de publicar: build sin errores, sin errores de consola, carrito funciona, ancho correcto en móvil y animaciones visibles en escritorio y móvil.

### 2026-12-08 · Claude Code · Foto de las pegatinas en la sección Comunidad (rama `fase2-interactiva`)
- Jorge pidió reutilizar la foto de fondo de la portada publicada (`public/img/fotoinicio1.webp`, pegatinas con el emblema), a la que tienen mucho cariño. En el prototipo había quedado solo como respaldo del hero 3D.
- `src/pages/index.astro`: "Únete a la tripulación" lleva ahora esa foto de fondo con parallax suave (`data-parallax`) y un velo azul para que el texto se lea. Estilos `.banda-foto` al final de `global.css`.
- En la web publicada (`main`) no se toca: allí la foto ya es el fondo de la portada.

### 2026-12-07 · Claude Code · Portada en el orden del menú y cursor más pequeño (`fase2-interactiva` y `main`)
- Petición de Jorge: la portada debe seguir el orden del menú (Inicio → Tienda → Historia → contacto y proceso) y el cursor con el logo un 25 % más pequeño.
- Prototipo (`src/pages/index.astro`): hero → marquesina → colección (tienda) → historia → comunidad (contacto) → cómo comprar (proceso). Cursor `.cursor-avion` 33 px (44 px sobre enlaces).
- Web publicada (`main`): ya tenía tienda → historia; se cambia el final a comunidad → cómo comprar para seguir el mismo orden. Cursor `.cursor-logo` 33 px (44 px sobre enlaces).

### 2026-12-07 · Claude Code · Cursor con el emblema de Bloque 5 (rama `fase2-interactiva`)
- Petición de Jorge: que el cursor sea el logo de Bloque 5.
- Nuevo `public/img/cursor-bloque5.png` (160×160): emblema del logo (avión + arco) recortado de `logotext.webp`, en amarillo con contorno navy para que se vea sobre fondos claros y azules.
- `movimiento.js`: el cursor usa esa imagen, sigue al ratón con un ligero retardo y ya no gira (siempre derecho). Tamaño 44 px, 58 px sobre enlaces y botones. Solo con ratón: en móvil no hay cursor.

### 2026-12-07 · Claude Code · Prueba "término medio" para reducir movimiento (rama `fase2-termino-medio`)
- Jorge pidió ver cómo quedaría el término medio. Rama nueva a partir de `fase2-interactiva`; vista previa: https://fase2-termino-medio.bloque5.pages.dev
- Con "reducir movimiento": clase `movimiento-medio`; se mantienen el vuelo del avión ligado al scroll, el carrusel horizontal (escritorio) y la ruta dibujada; el texto del hero y el lema solo se funden (sin escalados). Siguen desactivados scroll suave, parallax, marquesina en movimiento y cursor avión.
- Sin esa opción, la web es idéntica a `fase2-interactiva`.
- **Decisión de Jorge (07-12): término medio.** Integrado en `fase2-interactiva`.

### 2026-12-07 · Claude Code · Animaciones en móvil con "reducir movimiento" (rama `fase2-interactiva`)
- Jorge no veía ninguna animación en su móvil. En un móvil simulado (Playwright) sí funcionan; la causa más probable es que su teléfono tenga activado "reducir movimiento"/"quitar animaciones" (o ahorro de batería), y el prototipo lo desactivaba todo en ese caso. Otra posibilidad: haber abierto bloque5.com (sin animaciones) en lugar de la vista previa.
- `src/scripts/movimiento.js`: con `prefers-reduced-motion: reduce` ahora hay fundidos suaves (titulares, bloques, tarjetas y texto del hero) en lugar de nada; siguen desactivados scroll suave, parallax y desplazamientos. El avión 3D se muestra quieto.
- Si el módulo 3D no carga (navegador sin WebGL o antiguo), se muestra la foto de respaldo (`.sin-3d`) en lugar de un hero vacío.
- Confirmado con la grabación de Jorge (iPhone 15): el 3D carga, pero el móvil tiene "Reducir movimiento" activado. Pendiente de Jorge: decidir si con esa opción se mantiene la versión suave, animaciones completas o un término medio.

### 2026-12-07 · Claude Code · Pulido del prototipo (rama `fase2-interactiva`)
- Jorge dio el Eurofighter v7 por bueno y pidió pulir el resto del prototipo.
- **Bug móvil corregido:** la página se desbordaba en horizontal (1260 px en vez de 390), el navegador la "alejaba" y el scroll se atascaba en la colección. Causa: las etiquetas `.sr-only` de las tarjetas (posición absoluta) escapaban del carrusel horizontal. Arreglo: `.tarjeta { position: relative }` y `html, body { overflow-x: clip }` (también evita los 5 px de la marquesina girada).
- Contador de la colección: contaba también la tarjeta "Ver toda la tienda" (salía "06 / 05"); ahora cuenta solo productos. Separado del título y oculto en móvil (allí no hay scroll horizontal fijado).
- Estelas del avión: se rellenan los huecos entre fotogramas y usan partículas suaves que se apagan (antes se veían como puntos sueltos).
- "Desliza para despegar" desaparece al empezar el scroll.
- Titulares que suben palabra a palabra y tarjetas que entran en cascada también en tienda, ficha, historia y contacto (`ScrollTrigger.batch` en `movimiento.js`).
- Comprobado con Playwright: sin errores de consola, nada queda oculto tras las animaciones, ancho correcto en móvil y "Añadir" del carrusel funciona.

### 2026-12-07 · Claude Code · Eurofighter v7: proporciones medidas de las vistas del modelo 3D (rama `fase2-interactiva`)
- Jorge pasó capturas (planta, perfil, frente, detrás y 3/4) de un modelo 3D del Eurofighter. El PDF 3D original usa un formato comprimido propietario de Adobe (RHAdobeMesh) que no se pudo extraer; solo se usaron las capturas como referencia visual. El PDF y sus capturas no se guardan en el repo.
- `src/scripts/avion3d.js`: nueva tabla `ESTACIONES` (morro centrado, ancho casi constante desde las tomas hasta la cola); tomas en el 31 % de la longitud; cabina más larga y alta.
- Ala en dos mitades con ligero anhedro, raíz del borde de ataque al 42 % y borde de salida al 85 % de la longitud; pods de punta más largos y dos carenados de actuadores bajo cada ala.
- Canards más adelantados (15–27 %), algo caídos hacia fuera. Deriva más retrasada, con la punta sobresaliendo por detrás de las toberas y timón marcado.
- Toberas más grandes y casi juntas (radio 0,135, separación ±0,15). Puntos de estela movidos a los nuevos pods.

### 2026-12-07 · Claude Code · Eurofighter v6: sin sonda y tomas más estilizadas (rama `fase2-interactiva`)
- Comentarios de Jorge: el radomo del Eurofighter no lleva sonda pitot; tomas de aire más estilizadas.
- `src/scripts/avion3d.js`: eliminada la sonda del morro. Toma ventral más baja y estrecha, con costados que se cierran hacia abajo, labio más fino, boca más inclinada y transición más larga hacia la panza.

### 2026-12-07 · Claude Code · Eurofighter v5: más detalle y acabado realista (rama `fase2-interactiva`)
- Petición de Jorge: "dale otra vuelta y mejora aún más el diseño".
- `src/scripts/avion3d.js`: toma de aire ventral nueva en forma de "sonrisa" (una pieza con dos bocas, labio inferior adelantado e integrada en la panza); sustituye a las bocas planas y al labio que parecía un patín.
- Cabina en lágrima con arco del parabrisas, más alta y con cristal reflectante. Sonda pitot en el morro.
- Toberas convergentes con anillo, interior incandescente y postcombustión en dos capas (núcleo claro + llama amarilla).
- Acabado: líneas de paneles sutiles (textura generada por código, UV en el fuselaje) y reflejos de un cielo generado (`entornoCielo`, PMREM) en tonos grises neutros.

### 2026-12-06 · Claude Code · Eurofighter: zona de tomas y motores más fina (rama `fase2-interactiva`)
- Comentario de Jorge: la parte de tomas de aire y motores se veía tosca y ancha. Revisadas fotos reales (Wikimedia Commons).
- `ESTACIONES` en `src/scripts/avion3d.js`: semiancho máximo de 0,44 a 0,31 (solo algo más ancho que la cabina) y panza menos profunda (−0,47 → −0,38). Tomas, divisor, labio y toberas reducidos en proporción; lomo dorsal más estrecho.

### 2026-12-06 · Claude Code · Eurofighter más realista (rama `fase2-interactiva`)
- Comentarios de Jorge: el fuselaje parecía un lápiz, los motores iban separados, debían ser dos tomas de aire integradas y la cola no debía acabar tan cuadrada.
- `src/scripts/avion3d.js`: fuselaje nuevo "esculpido" por secciones (tabla `ESTACIONES`: semiancho, alturas, cuadratura y caída del morro), estrecho en morro y cabina y ancho y plano en la zona de tomas y motores (proporciones del Typhoon real: 15,96 m × 10,95 m).
- Dos tomas de aire ventrales con divisor central y labio inferior, integradas en la panza bajo la cabina. Motores dentro del fuselaje: solo asoman dos toberas juntas.
- Deriva con punta redondeada e inclinada hacia atrás. Envergadura ajustada a la proporción real. Cabina hundida en el fuselaje. Canards a los lados de las tomas.

### 2026-12-07 · Claude Code · Cursor con el emblema de Bloque 5 en la web publicada (`main`)
- Jorge vio el cursor del prototipo y pidió implementarlo ("me encanta, implementa esto"). Se publica en bloque5.com sin tocar nada más.
- Nuevo `src/scripts/cursor.js` (sin dependencias), cargado desde `Base.astro`; imagen `public/img/cursor-bloque5.png` (emblema del logo en amarillo con contorno navy). Estilos `.cursor-logo` al final de `global.css`.
- Solo con ratón (`pointer: fine`); en móvil no se crea. Retardo suave al seguir el ratón; pegado al puntero si el sistema pide "reducir movimiento". Crece sobre enlaces y botones.
- Ojo al fusionar `main` con `fase2-interactiva`: el prototipo ya tiene su propio cursor en `movimiento.js` (`.cursor-avion`); quedarse solo con uno.

### 2026-12-06 · Claude Code · Web publicada
- Petición de Jorge: la franja amarilla ya no lleva emojis delante de cada frase; ahora hay aviones azules (carácter ✈ en modo texto, como en la marquesina del prototipo) entre las frases. `src/pages/index.astro` (`.franja-sep`) y `src/styles/global.css`. En móvil las frases se apilan con el avión entre ellas.

### 2026-12-06 · Claude Code · Web publicada
- Petición de Jorge: la franja amarilla de la portada ("Diseños inspirados en la aviación / Pide por WhatsApp o correo / Pago por Bizum o transferencia") usa ahora la misma tipografía que los nombres de producto (Racing Sans One), a 1,15rem (1rem en móvil). Cambio en `.franja ul` de `src/styles/global.css`.
### 2026-12-06 · Claude Code · Correcciones del prototipo (rama `fase2-interactiva`)
- Revisión de Jorge: el prototipo le gusta. En la web publicada se mantienen los emojis ✈️ de la franja amarilla y del pie (decisión de Jorge).
- "¿Vuelas?" del hero más pequeño (`clamp(3.2rem, 11vw, 9.5rem)`) y margen interior en `.palabra` para que la cursiva no se corte (los interrogantes salían cortados). `src/styles/global.css`.
- Avión 3D rehecho para parecerse más a un Eurofighter, sin dejar de ser genérico (`src/scripts/avion3d.js`): morro largo ojival, fuselaje ensanchado con góndolas de dos motores, lomo dorsal, cabina de burbuja delante de los canards, toma de aire ventral con labio inferior, ala delta recortada (~53°) con flaperones y pods en las puntas, canards trapezoidales, deriva única en flecha con timón, dos toberas con postcombustión más corta, gris tipo Typhoon.
- En móvil el avión empieza centrado encima del texto.
- `main` fusionada en la rama (incluye la retirada del emoji del titular).

### 2026-12-06 · Claude Code
- Petición de Jorge: quitar el emoji ✈️ junto a "¿Vuelas?" en el hero de la portada (poco profesional). Cambio único en `src/pages/index.astro`; el resto de la web publicada se mantiene igual por decisión de Jorge.

### 2026-12-05 · Claude Code · Publicación Fase 1
- Jorge configuró Cloudflare Pages. `fase1-astro` fusionada en `main` (fast-forward) y publicada.

### 2026-12-05 · Claude Code · Fase 2 prototipo interactivo (rama `fase2-interactiva`)
- Petición de Jorge: web "mucho más interactiva y dinámica" (inspiración: reel de webs storytelling).
- Nuevas dependencias: `three` (3D), `gsap` + ScrollTrigger (animaciones con scroll), `lenis` (scroll suave).
- `src/scripts/avion3d.js`: Eurofighter estilizado en 3D (geometría propia, sin modelos externos), estelas, estrellas; su vuelo sigue al scroll y al ratón. Carga diferida; si no hay WebGL se muestra la foto.
- `src/scripts/movimiento.js`: scroll suave, titulares que suben palabra a palabra, texto que se ilumina con el scroll, parallax, marquesina que reacciona a la velocidad, colección en scroll horizontal fijado (escritorio), ruta de vuelo SVG dibujada con el scroll, cursor avión y botones magnéticos (solo ratón), prendas que se giran arrastrando (frontal ↔ trasera).
- Home rehecha (`src/pages/index.astro`): hero 3D "¿Vuelas?" → "Embrace the risk", marquesina, historia, colección horizontal, "Plan de vuelo en tres pasos", comunidad.
- Transiciones entre páginas nativas (`@view-transition`): la foto del producto "vuela" de la tarjeta a su ficha (Chrome/Edge/Safari recientes).
- Accesibilidad/rendimiento: todo se desactiva con "reducir movimiento"; en móvil 3D más ligero y colección deslizable; render 3D pausado fuera de pantalla.
- Pruebas: build OK; Chrome headless (WebGL por software) en escritorio y móvil sin errores; carrito y navegación verificados. Vídeo de demostración enviado a Jorge en el hilo del proyecto.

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
