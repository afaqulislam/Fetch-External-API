# Fetch External API

A small Next.js App Router demo that fetches posts from a public API through a server-side route handler and renders them in a searchable, responsive grid with a purple monochrome interface.

## Features

- Server route at `GET /api/external` that fetches posts and caches them for 5 minutes
- Client-side search, manual refresh, retry on failure, shimmer loading skeletons, and an empty state
- Shared TypeScript types used by both the route handler and the UI
- Purple monochrome design with responsive layout, custom motion, and reduced-motion support
- ESLint and TypeScript checks included

## Tech stack

- Next.js 15 — App Router, route handlers, Turbopack dev server
- React 19 (RC)
- TypeScript in strict mode
- Tailwind CSS 3.4
- Geist local fonts

## Getting started

Requires Node.js 18.18 or newer and npm. No API keys or environment variables are needed.

```bash
npm install
npm run dev
```

Open http://localhost:3000, then use the button on the landing page to open the posts feed.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server on port 3000 |
| `npm run build` | Create an optimized production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint with Next.js and TypeScript rules |
| `npm run typecheck` | Run the TypeScript compiler without emitting files |

## Project structure

```text
app/
  api/external/route.ts     Server route that fetches and caches the posts
  fetch-posts/page.tsx      Client page: search, refresh, states, and post grid
  page.tsx                  Landing page with request-flow overview
  layout.tsx                Root layout, fonts, and metadata
  globals.css               Theme tokens, animations, and base styles
  favicon.ico               App icon
components/
  ambient-background.tsx    Shared purple glow and grain overlays
lib/
  types.ts                  Shared Post and API response types
```

## API

`GET /api/external` calls `https://jsonplaceholder.typicode.com/posts` and returns:

```json
{
  "success": true,
  "data": [
    {
      "userId": 1,
      "id": 1,
      "title": "sunt aut facere...",
      "body": "quia et suscipit..."
    }
  ]
}
```

Failures return `{ "success": false, "message": "..." }` with HTTP 500 or 502. The upstream response is revalidated every 300 seconds.

## Deployment

Works on Vercel or any Node.js host. Run `npm run build` and `npm start` to verify the production build locally. The server must be able to reach the external API at runtime.

Pushes to `main` trigger a new deployment on Vercel automatically.

Generated build output, dependencies, and local environment files are excluded from Git via `.gitignore`.
