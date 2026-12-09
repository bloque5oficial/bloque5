# Publicador común de redes (diseño, pendiente de visto bueno)

Estado (2026-12-09): **construido** en el repo privado `bloque5oficial/publicador` (B5 Instagram + Facebook, EQ Instagram + X). Falta que Jorge conecte las cuentas (`docs/CONECTAR.md` de ese repo). El detalle técnico vive allí; este documento es el diseño original. Proyectos: Bloque 5 (B5), Equivale (EQ), Airshows Atlas (AA, futuro).

## Idea
- Un motor común que publica solo lo que Jorge aprueba, a la hora del calendario.
- Claude o Codex preparan las piezas; Jorge aprueba desde el móvil (Telegram); GitHub Actions publica.
- Coste previsto: 0 € (Instagram) + unos céntimos/euros al mes si se usa la API de X.

## Separación entre proyectos
- Cada proyecto con **su propia app de Meta**, sus tokens y su carpeta. Nada público los relaciona.
- Lo único común: la cuenta de desarrollador de Meta de Jorge (invisible para el público) y el código del motor.
- No hace falta página de Facebook: la "API de Instagram con inicio de sesión de Instagram" solo exige cuenta profesional (empresa o creador).

## Estructura propuesta (repo privado nuevo `publicador`)
```
motor/                 código común (publicar en Instagram y X, avisos a Telegram)
proyectos/
  b5/  calendario.yaml   piezas/   publicadas.md
  eq/  ...
  aa/  ...
.github/workflows/publicar.yml   cada hora
```
- Secretos de GitHub por proyecto (`B5_IG_TOKEN`, `EQ_IG_TOKEN`, `EQ_X_*`...). Nunca en archivos.
- Meta descarga la imagen/vídeo desde una URL pública: las piezas se suben a Cloudflare R2 (gratis hasta 10 GB), un espacio por proyecto.

## Flujo de una pieza
1. Claude/Codex crea la pieza y su entrada en `calendario.yaml` con `estado: pendiente`.
2. El bot de Telegram envía a Jorge la vista previa, texto, red y hora, con botones **Aprobar / Rechazar**.
3. El botón llega a un Cloudflare Worker gratis, que cambia la entrada a `aprobado` (o `rechazado`).
4. Cada hora, GitHub Actions publica lo `aprobado` cuya hora ya llegó, lo marca `publicado` y avisa por Telegram.
5. Lo no aprobado nunca se publica. El token de Instagram (60 días) se renueva solo.

## X (Twitter)
- Mismo motor: solo es otra red en el calendario.
- API de pago por uso (docs.x.com, dic-2026): 0,015 $ por post; **0,20 $ si lleva enlace**. Sin cuota mensual; se compran créditos.
- Ejemplo: 8 posts/mes con enlace ≈ 1,6 $/mes; sin enlace ≈ 0,12 $/mes.

## Cadencia ya decidida
- B5: historias jueves (aviación, *remember*) y sábado (producto de la web), 19:00. Ver `docs/REDES.md`.

## Pasos si Jorge lo aprueba
1. Crear repo privado `publicador` y el motor con B5 (Claude).
2. Jorge: crear la app de Meta de B5 (≈1 h, guiado) y el bot de Telegram (≈5 min con @BotFather).
3. Probar con una historia de B5. Después EQ (Instagram + X) y AA.
4. Registrar el sistema en AI-Core (`PROJECTS.yaml`) para que Codex lo use.

## Ampliación pedida por Jorge (2026-12-09), pendiente de visto bueno
- **Self Kingdom (Substack → vídeo → Substack + YouTube):** Substack tiene "Compartir como vídeo" (09-12, captura de Jorge): en un post publicado se elige un fragmento y genera un vídeo. Solo existe en la web de Substack, sin API. Flujo propuesto: el publicador detecta el post nuevo (RSS), propone el fragmento por Telegram; Jorge pulsa "Crear" en Substack (≈1 min) y manda el vídeo al bot; el publicador lo sube a YouTube (API gratuita; privado hasta la auditoría de Google). Alternativa más automática pero frágil: Codex lo hace con el navegador de Jorge.
- **Equivale (radar de tweets con Grok):** encaja como módulo "radar" que propone, no publica. API de xAI con búsqueda en X: 5 $ por cada 1.000 posts devueltos + tokens (desde 1,25 $/M entrada). Las propuestas pasan por la misma aprobación de Telegram.
- Estructura: `proyectos/sk/` nuevo; módulos `video/` y `radar/` en `motor/`.
