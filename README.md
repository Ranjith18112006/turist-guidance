# TourVista

The project is split into independently runnable parts:

- `frontend/` — React, Vite, and TypeScript user interface
- `backend/` — Node.js read-only API backed by SQLite
- `database/` — SQLite database, schema, CSV source files, and import scripts

The API uses Node's built-in SQLite support and does not require API keys or other secrets.

## Local development

Use Node.js 24 or newer.

```sh
npm install
npm run dev:backend
```

In another terminal:

```sh
npm run dev
```

The frontend runs on Vite's configured port (`8080`), and the backend listens on port `3001` by default. The frontend defaults to `http://localhost:3001`; to change it, copy `frontend/.env.example` to `frontend/.env.local` and set `VITE_API_BASE_URL`.

## Independent deployments

### Frontend

Build and publish the static files in `frontend/dist`:

```sh
npm install
npm run build
```

Set `VITE_API_BASE_URL` in the frontend hosting provider to the public backend URL, then rebuild/redeploy the frontend. This is a public URL, not an API key.

### Backend

Deploy from the repository root so the `database/` directory is included. Set the start command to:

```sh
npm run start --workspace backend
```

The service uses the hosting provider's `PORT` automatically, or `3001` locally. `DATABASE_PATH` is optional; the default points to `database/files/tourvista.db`. No API key, token, or credentials are required. The API is read-only and allows cross-origin requests for the public catalog.

For local backend overrides, copy `backend/.env.example` to `backend/.env`. Deployment providers should set optional environment variables in their service settings.

Available endpoints:

- `GET /api/health`
- `GET /api/districts`
- `GET /api/places`
- `GET /api/places/:id`

## Checks

```sh
npm run build
npm test
npm run lint
```

Regenerate the frontend catalog from the CSV source files with `npm run import:data`.
