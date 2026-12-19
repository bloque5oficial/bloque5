# Redes sociales · Instagram de Bloque 5

Reglas de publicación de [@bloque5_oficial](https://www.instagram.com/bloque5_oficial/). Fuente: indicaciones de Jorge (2026-12-08) y estrategia preparada con Codex (29-11 a 02-12).

## Calendario semanal (orden definitiva de Jorge, 2026-12-17)
Tres publicaciones por semana a las **19:00** (hora de Madrid): dos de aviación y una de producto de la web.

| Día | Tema | Contenido |
|---|---|---|
| **Martes** | Aviación | Historia que comparte una publicación de aviación del perfil (`aviacion_perfil`). |
| **Jueves** | Aviación | *Remember*: historia que recupera una publicación de aviación ya publicada, con un texto breve (`aviacion_remember`). |
| **Sábado** | Producto | Un producto de bloque5.com (`producto`), alternando prendas del catálogo real de la tienda. |

## Cómo se publica
- Todo lo hace el **publicador** (repo privado `bloque5oficial/publicador`, carpeta `proyectos/b5`). Ya no se usan **Buffer** ni Meta Business Suite.
- Cada lunes el planificador del publicador prepara las piezas de la semana como `pendiente` y las manda por Telegram. **Solo se publica lo que Jorge aprueba** con el botón de Telegram.
- El catálogo de productos está en `publicador/proyectos/b5/productos.yaml`. Hay que actualizarlo cuando cambien las prendas de la tienda (`src/data/productos.ts`).
- Llevar siempre a **bloque5.com**. La API no permite sticker de enlace, así que la dirección va escrita en la imagen.
- Formato de historia: 1080×1920, JPG.

## Registro de historias publicadas
| Fecha | Día | Tema | Pieza | Estado |
|---|---|---|---|---|
| 2026-12-03 | Jueves | Ventas | "Elige tu color y tu talla" (3 sudaderas) | Programada por Codex en MBS; sin confirmar |
| 2026-12-05 | Sábado | Aviación | "Remember · Ostrava 2026" (Eurofighter Ala 11, @ala11_ea, @natodays) | Programada por Codex en MBS; sin confirmar |

Las piezas originales están en la carpeta local (`story-bloque5-*.png/.mp4`) y no se suben a Git.
| 2026-12-12 | Sábado | Ventas | "Camisetas Bloque 5" (Ready For Departure + Holding Hands) | Preparada por Claude en el publicador; pendiente de aprobación |
