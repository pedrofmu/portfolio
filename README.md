# pedrofm.dev

Next.js con TypeScript, Tailwind CSS y Motion. Node 22 y npm.

- Instala con `npm ci` y desarrolla con `npm run dev`.
- Verifica con `npm run lint` y `npm run build`. El resultado estático queda en `out/`. Para previsualizarlo con Python 3, usa `npm start`.
- Firebase Hosting usa el proyecto `pedro-fm`. El flujo de GitHub Actions publica en producción al subir a `main` y requiere el secreto `FIREBASE_SERVICE_ACCOUNT_PEDRO_FM`. Las redirecciones de Firebase están en `firebase.json`.

## Edición

Los textos en español, valenciano e inglés están en `src/i18n/`. Los artículos y recursos están en `src/content/`.

Las portadas de los proyectos están en `public/assets/casos/` y las demos en `public/assets/casos/video_demos/`. La portada y las dos demos provisionales de Primilla son copias de BioCultura. Para actualizarlas, sustituye `primilla.webp`, `video_demos/primilla-demo-es.mp4` y `video_demos/primilla-demo-en.mp4` en esa misma carpeta. El sitio en valenciano usa la demo en castellano.

El clip provisional de telares procede de «Weben in der Tuchfabrik Müller», Norbert Liedtke, LVR-Industriemuseum, Wikimedia Commons, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Con FFmpeg y libx264, `sh scripts/telar.sh` convierte el original de `scripts/assets/telar.mp4` en un MP4 H.264 sin audio con el duotono integrado y extrae el primer fotograma como WebP. El navegador anima el grano. La adaptación conserva esa licencia. Para cambiar el clip, sustituye el original, ejecuta el script y actualiza el crédito del pie.

OnlyFonts sirve Redaction y Big Shoulders Display. La paleta y las escalas se encuentran en `src/app/tokens.css`.
