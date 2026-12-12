# Reglas para agentes (Codex, Claude Code)

- Antes de empezar: leer `SEGUIMIENTO.md` (estado y tareas en curso) y `PLAN_MEJORAS.md`.
- No tocar archivos que otro agente tenga "En curso" en la tabla de `SEGUIMIENTO.md`.
- Al terminar: añadir entrada en "Registro de cambios" (fecha, agente, qué, archivos) y actualizar la tabla.
- Idioma del sitio y de los documentos: español.
- No subir datos sensibles (claves, tokens). Imágenes nuevas: WebP/AVIF optimizadas (< 300 KB).
- Commits pequeños y descriptivos; no reescribir historial de `main`.
- La web es un proyecto **Astro** (desde la Fase 1). No crear HTML sueltos en la raíz: las páginas van en `src/pages/`, los productos en `src/data/productos.ts`. Ver `README.md`.
- Antes de hacer commit: `npm run build` debe terminar sin errores.
- Sin pago online (decisión de Jorge): el carrito termina en WhatsApp/correo.
- No inventar datos legales (titular, NIF, domicilio, condiciones de envío): los campos `[...]` los rellena Jorge.
- Redes sociales (historias de jueves y sábado): las genera Codex en el repo privado `publicador` siguiendo su `docs/CODEX.md` (automatización "B5 · piezas de la semana", lunes 9:00). Reglas de contenido: `docs/REDES.md`. Solo publica lo que Jorge aprueba en Telegram.
