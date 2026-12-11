# Noor Al Majaz Typing Center

Bilingual (English / Arabic, RTL) static website for Noor Al Majaz Typing Center in Sharjah, UAE.

## Technology

- Node.js static site generator
- Zero runtime dependencies
- English and Arabic output
- Vercel or Apache/Hostinger hosting configuration
- WhatsApp enquiries

## Install and run

```bash
npm install
npm run build
npm run serve
npm run crawl
npm run test:browser
```

Local preview: `http://127.0.0.1:4173`

## Quality checks

```bash
npm run build
npm run audit
npm run crawl
```

The current implementation does not include a fake form backend or AI assistant. Enquiries use direct WhatsApp/phone/email links only.

## Editing

Business data is in `src/content.mjs`. Page structure is in `src/pages.mjs`, shared layout in `src/layout.mjs`, and design tokens/styles in `src/assets/styles.css`.

Use `.env.example` for optional future integrations; do not commit live credentials.

## Launch status

This is a concept build. It must not be presented as an officially approved or verified business site until the owner approves unconfirmed address, phone, WhatsApp, email, opening hours, services, branding, photos, licence status, and domain.
