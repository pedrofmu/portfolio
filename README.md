# pedrofm.dev

Next.js con TypeScript, Tailwind CSS y Motion. Node 22 y npm.

- Instala con `npm ci` y desarrolla con `npm run dev`.
- Verifica con `npm run lint` y `npm run build`. El resultado estático queda en `out/`. Para previsualizarlo con Python 3, usa `npm start`.
- Firebase Hosting usa el proyecto `pedro-fm`. El flujo de GitHub Actions publica en producción al subir a `main` y requiere el secreto `FIREBASE_SERVICE_ACCOUNT_PEDRO_FM`. Las redirecciones de Firebase están en `firebase.json`.

## Edición

Los textos en español, valenciano e inglés están en `src/i18n/`. Los artículos y recursos están en `src/content/`.

Las portadas de los proyectos están en `public/assets/casos/` y las demos en `public/assets/casos/video_demos/`. La portada y las dos demos provisionales de Primilla son copias de BioCultura. Para actualizarlas, sustituye `primilla.webp`, `video_demos/primilla-demo-es.mp4` y `video_demos/primilla-demo-en.mp4` en esa misma carpeta. El sitio en valenciano usa la demo en castellano.

El clip provisional de telares procede de «Weben in der Tuchfabrik Müller», Norbert Liedtke, LVR-Industriemuseum, Wikimedia Commons, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). El MP4 local conserva el vídeo H.264 sin audio y el primer fotograma se guarda como WebP comprimido. El navegador aplica el duotono y el grano fino en tiempo real. La adaptación conserva esa licencia. Para sustituirlo por un clip breve en H.264 ejecuta `sh scripts/telar.sh ruta/al/video.mp4` con FFmpeg y actualiza el crédito del pie.

OnlyFonts sirve Redaction y Big Shoulders Display. La paleta y las escalas se encuentran en `src/app/tokens.css`.
