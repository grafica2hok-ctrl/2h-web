# 2H Impresiones Web

Landing comercial desarrollada con React + Vite para 2H Impresiones.

## Stack

- React 19
- Vite 8
- Tailwind CSS 4
- Framer Motion

## Scripts

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Variables de entorno

Crear un archivo `.env.local` con:

```bash
VITE_GAS_WEBAPP_URL=https://script.google.com/macros/s/TU_WEBAPP_ID/exec
```

## Estructura clave

- `src/components/sections`: secciones de la landing
- `src/components/layout`: header y footer
- `src/components/ui`: componentes reutilizables
- `src/lib/tracking.js`: eventos y tracking
- `public/`: assets estáticos, sitemap y robots

## SEO implementado

- Meta description
- Open Graph y Twitter Cards
- Canonical
- JSON-LD de Organization + Store
- `robots.txt`
- `sitemap.xml`
- `site.webmanifest`

## Notas

- La web hoy funciona como landing de captación hacia WhatsApp.
- Antes de desplegar, validar metadata y schema con Google Rich Results Test y Search Console.
- Si se publican nuevas secciones o URLs, actualizar el `sitemap.xml`.
