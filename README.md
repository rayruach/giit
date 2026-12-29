# Go Invent It (GIIT) Lab

The Next.js frontend lives in this directory. Each page has an App Router route:
`/about`, `/build`, `/tools`, and the other public pages; the homepage is `/`.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Validate

```bash
npm run lint
npm run build
```

Each page is implemented in its own `src/app/<route>/page.tsx` file. The
shared navigation, dialogs, footer, and support widget are React components.
Shared styling and assets are in `src/app/legacy.css` and `public/`. No backend
services are connected.
