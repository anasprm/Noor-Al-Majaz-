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

## AI assistant

The bilingual AI assistant runs through the server-side `api/chat.js` function and Google Gemini. Set `GEMINI_API_KEY` in the Vercel project's environment variables for Preview and Production deployments. The function returns an unavailable response until the key is configured.

Never put the API key in browser code or commit a real key. `.env.example` lists the required variable name only. The assistant does not collect leads or open WhatsApp; those contact channels remain disabled pending owner confirmation.

## Preview / production safety

- Add a preview project/project ID before deployment.
- Mark the preview clearly as unapproved until owner review.
- Keep preview indexing disabled until final launch approval.
- Confirm a production domain before canonicals and social metadata are finalized.
- No remote or deployment credentials are configured in this repository.
