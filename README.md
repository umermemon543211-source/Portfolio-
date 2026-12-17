# Muhammad Umer: portfolio

A one-page portfolio website with a scroll-driven particle story.

Live site: https://umermemon543211-source.github.io/Portfolio-/

Built with Next.js, React, TypeScript, Tailwind CSS, GSAP, Lenis and Three.js.

## Run it with Docker

```bash
docker build -t portfolio .
docker run -d --name portfolio -p 8080:80 portfolio
```

Open http://localhost:8080. To stop and remove it: `docker rm -f portfolio`.

## Run it for development

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. All the text is in `src/data/content.ts`.

## Deployment

Every push to `main` runs `.github/workflows/pages.yml`, which builds the site and publishes it to GitHub Pages.
