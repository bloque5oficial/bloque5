// Bloque 5 · configuración de Astro
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://bloque5.com',
  // 'file' genera productos.html, contacto.html... para mantener las URLs de la web anterior
  build: { format: 'file' },
  trailingSlash: 'never',
});
