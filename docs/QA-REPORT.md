# QA Report

## Baseline

- Starting state: clean Git branch `main`, root commit `d409476`, no remote.
- Baseline build: **FAIL** - `src/pages.mjs` imported layout exports removed during assistant cleanup.
- Baseline tests: **PASS** - zero tests discovered, not meaningful coverage.
- Baseline crawl: **PASS** - but it did not prove business accuracy or visual correctness.
- Baseline screenshots revealed inherited false information, including an incorrect office/address, hours and metro wording.

## Finalization pass

- Restored and verified the current implementation rather than assuming earlier reports.
- Removed unapproved candidate canonical and sitemap/domain metadata.
- Switched the preview to `noindex, nofollow` and blocked robots crawling until a domain is approved.
- Removed active WhatsApp/`wa.me` integration until the channel is owner-confirmed.
- Replaced WhatsApp form success behavior with an honest unavailable-channel result.
- Added English and Arabic route screenshots and expanded browser coverage.
- Added the bilingual AI chat widget and server-side Gemini API function without adding lead capture or unverified messaging links.

## Critical fixes

- Restored missing layout exports and the document shell.
- Added a central `src/business.mjs` module.
- Removed inherited address, opening-hours, licence, government-authority and Dubai/Deira claims from visible content.
- Limited the advertised service model to owner-confirmation-pending categories.
- Restored mobile header fit and floating controls.
- Fixed 320 px English horizontal overflow.

## Premium design implementation

- Primary design tokens: navy `#10243A`, emerald `#087F72`, deep emerald `#06665C`, champagne gold `#C9A86A`, warm ivory `#F7F6F2`, white `#FFFFFF`, charcoal `#202B36`, slate `#64748B`, soft border `#E2E8F0`.
- Header: navy with white navigation and emerald contact priority.
- Hero: navy contrast, emerald primary action, white/outlined secondary action, warm ivory/white card treatment.
- Cards/forms/footer: centralized navy, white, emerald, border, and shadow tokens.
- RTL: Arabic pages retain `dir="rtl"` and browser screenshots confirm mirrored header and content flow.
- Final screenshots:
  - `qa/evidence/en-home-desktop-final.png`
  - `qa/evidence/en-home-mobile-final.png`
  - `qa/evidence/ar-home-desktop-final.png`
  - `qa/evidence/ar-home-mobile-final.png`

## Route inventory

| Route | 390 px status | RTL |
|---|---:|---|
| `/` | 200 | LTR |
| `/services.html` | 200 | LTR |
| `/about.html` | 200 | LTR |
| `/contact.html` | 200 | LTR |
| `/ar/` | 200 | RTL |
| `/ar/services.html` | 200 | RTL |
| `/ar/about.html` | 200 | RTL |
| `/ar/contact.html` | 200 | RTL |
| `/404.html` | 200 | LTR |

## Finalization verification

- `npm run build`: PASSED
- `npm run crawl`: PASSED
- `npm run test:browser`: PASSED
- `npm audit --omit=dev`: PASSED, 0 vulnerabilities
- `npm test`: PASSED, AI API validation, unavailable-key, upstream-error and rate-limit cases
- AI browser checks: PASSED, launcher, mocked response/error states, and no WhatsApp handoff
- Horizontal overflow: PASS at 320, 360, 375, 390, 430, 600, 768, 1024, 1280, 1440 and 1920 px
- English routes: PASS
- Arabic routes: PASS and `dir="rtl"`
- Unknown URL: PASS as HTTP 404
- Contact form: PASS as an honest unavailable-channel preview; no submission or `wa.me/null` link is generated
- WhatsApp: DISABLED until owner confirmation
- Canonical/domain/sitemap: REMOVED until the production domain is approved
- Robots: Preview-only `Disallow: /`
- AI responses: require `GEMINI_API_KEY` in Vercel; no real provider key is committed or included in browser code
- AI lead/contact handoff: DISABLED until owner-approved contact channels are available

## Final screenshots

- [English home desktop](/home/anas/workstation-customization/noor-al-majaz-website/qa/evidence/desktop--1440.png)
- [English home mobile](/home/anas/workstation-customization/noor-al-majaz-website/qa/evidence/mobile--390.png)
- [Arabic home desktop](/home/anas/workstation-customization/noor-al-majaz-website/qa/evidence/desktop-ar--1440.png)
- [Arabic home mobile](/home/anas/workstation-customization/noor-al-majaz-website/qa/evidence/mobile-ar--390.png)
- [English contact mobile](/home/anas/workstation-customization/noor-al-majaz-website/qa/evidence/en-contact-mobile-390.png)
- [English services mobile](/home/anas/workstation-customization/noor-al-majaz-website/qa/evidence/en-services-mobile-390.png)

## Build

- Production build: PASSED
- Static output: 8 language pages plus 404 pages
- Local HTTP checks: PASSED for home, services, Arabic home
- Local crawl/link check: PASSED (10 generated HTML pages, 22 redirects)
- Browser smoke suite: PASSED
- Automated overflow: PASSED at 320, 360, 390, 430, 600, 768, 1024, 1280, 1440 and 1920 px
- Mobile menu open/close: PASSED
- Arabic `dir="rtl"`: PASSED
- Dependency audit: 0 vulnerabilities

## Responsive / browser testing
- Automated browser screenshots: COMPLETED for desktop and mobile route evidence
- Playwright availability: COMPLETED
- Responsive breakpoints: browser smoke coverage includes 320, 360, 375, 390, 430, 600, 768, 1024, 1280, 1440 and 1920 px

## Content audit

- Removed inherited Qaaf-specific build references and private API endpoints
- Removed fake gallery/posters and unverified rating claims
- Removed unverified licence/address/coordinate claims from structured metadata
- Phone, address, hours, and licence values remain clearly marked for owner confirmation

## Known limitations

- No official logo or approved storefront photograph supplied
- No verified exact map pin or opening-hours schedule
- No form backend configured
- AI chat is deployed as a serverless function; live replies require the Vercel `GEMINI_API_KEY` environment variable
- Vercel dashboard access is not available from this environment
- Domain availability is not checked or purchased
