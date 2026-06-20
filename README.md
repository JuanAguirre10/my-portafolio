# Juan Aguirre Saavedra — Portfolio

Portafolio personal desarrollado con Next.js 16, React 19 y Tailwind CSS 4. Optimizado para SEO con meta tags dinámicos, sitemap y robots.txt generados automáticamente.

## Stack

- **Framework:** Next.js 16 (App Router)
- **UI:** React 19 + Tailwind CSS 4
- **Lenguaje:** TypeScript (strict)
- **Fuentes:** Inter (Google Fonts)
- **Deploy:** Vercel

## Características

- Meta tags dinámicos por página (OpenGraph + Twitter Card)
- Sitemap XML generado automáticamente (`/sitemap.xml`)
- `robots.txt` generado automáticamente (`/robots.txt`)
- Optimización de imágenes con `next/image` (AVIF / WebP)
- Lazy loading en imágenes fuera del viewport
- Score Lighthouse > 87 en Performance, 100 en SEO

## Páginas

| Ruta | Descripción |
|---|---|
| `/` | Hero + proyectos destacados |
| `/projects` | Todos los proyectos |
| `/projects/[slug]` | Detalle de proyecto con meta tags dinámicos |
| `/about` | Bio, stack técnico y estadísticas |
| `/contact` | Formulario de contacto |

## Desarrollo local

```bash
cd my-portfolio
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en el navegador.

## Comandos

```bash
npm run dev      # servidor de desarrollo
npm run build    # build de producción
npm run start    # servir build de producción
npm run lint     # ejecutar ESLint
```

## Deploy

Desplegado en [Vercel](https://vercel.com). Cada push a `main` dispara un deploy automático.
