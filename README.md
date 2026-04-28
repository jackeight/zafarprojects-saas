# ZAFARPROJECTS SaaS Frontend

Modern, dark-themed AI content generator SaaS UI built with React + Vite.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Backend integration (InsForge-ready)

The tool components call a shared API client in `src/lib/mockApi.js`.
To connect this app to your real InsForge backend:

1. Copy `.env.example` to `.env`
2. Set your InsForge API host and endpoint paths
3. Optionally set `VITE_API_TOKEN` if your backend expects Bearer auth

If `VITE_API_BASE_URL` is empty, the app uses local fallback responses so the UI remains usable during development.

### Example `.env`

```env
VITE_API_BASE_URL=https://your-insforge-api-host
VITE_API_TOKEN=
VITE_API_TIMEOUT_MS=20000
VITE_ENDPOINT_YOUTUBE=/api/generate/youtube
VITE_ENDPOINT_BLOG=/api/generate/blog
VITE_ENDPOINT_TITLES=/api/generate/titles
VITE_ENDPOINT_PROPOSAL=/api/generate/proposal
VITE_ENDPOINT_HOOKS=/api/generate/hooks
```
