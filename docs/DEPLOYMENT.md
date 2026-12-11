# Deployment

## Project type

The site is a dependency-light static Node.js build that writes HTML and assets to `dist/`.

## Build and preview

```bash
npm install
npm run build
npm run serve
```

Local preview: `http://127.0.0.1:4173`

## Static hosting

Build command: `node build.mjs`

Output directory: `dist`

The project includes Vercel and Apache/Hostinger configuration. Do not copy the original Qaaf deployment project or production domain.

## Environment

No environment variables are required for the current static implementation. `.env.example` documents optional future integrations only.

Do not expose private API keys in browser code.

## Preview / production safety

- Add a preview project/project ID before deployment.
- Mark the preview clearly as unapproved until owner review.
- Keep preview indexing disabled until final launch approval.
- Confirm a production domain before canonicals and social metadata are finalized.
- No remote or deployment credentials are configured in this repository.
