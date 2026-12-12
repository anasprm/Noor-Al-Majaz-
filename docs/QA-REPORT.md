# QA Report

## Audit scope

- Project: `noor-al-majaz-website`
- Date: 2026-12-12
- Baseline branch: `main`
- Work completed locally without push or deployment
- Live site compared: `https://noor-al-majaz.vercel.app/`

## Live-site comparison

Browser automation inspected the live English about page. The live deployment still displayed:

- An exact-looking visitor area and Al Qasimiah wording that was not owner-confirmed
- Candidate phone and email values
- Candidate office/hours language
- Unsupported bilingual, receipt, government-channel and service-process claims
- A public WhatsApp/floating contact prompt
- Unconfirmed licence and service-availability statements

These live-only observations are not reflected as verified business facts. They were not deployed. The local implementation was corrected independently and does not publish those details.

## Problems corrected locally

- Centralized public business fields and owner-confirmation states.
- Removed published candidate phone, email, address, map, social and hours values.
- Removed duplicated and unverified location wording.
- Rewrote the “How it works” process as general, verification-oriented guidance.
- Replaced unsupported client-history and service-guarantee language.
- Removed public placeholders and unauthorised photo assets.
- Removed the public form and all document/sensitive-information intake.
- Restricted contact copy to honest owner-confirmation requirements.
- Removed maps, fake directions, empty hours and unverified telephone/email actions.
- Verified all generated routes and internal links.
- Hid the duplicate floating assistant launcher on the contact page.
- Kept the AI assistant as a general-information chat only.
- Added English/Arabic 404 coverage to the browser suite.
- Added a scroll-reveal completion assertion so full-page screenshots include visible content.
- Added an application-controlled WhatsApp handoff to the existing AI assistant.
- Added English and Arabic unavailable/handoff actions with sensitive-question filtering.

## WhatsApp handoff implementation

- The central business configuration retains `whatsapp: null` and `whatsappStatus: owner-confirmation-required`.
- The API applies predictable intent detection for contact, WhatsApp, fees, availability, visits, requirements and human-request questions.
- The API returns a validated `whatsapp_handoff` action only for eligible questions; the model cannot generate arbitrary links or JavaScript.
- Sensitive questions are excluded from handoff context and current passport, Emirates ID, OTP, payment and long-number patterns are screened.
- The frontend normalizes and validates a configured UAE WhatsApp number before rendering a live link.
- Missing or invalid numbers render a disabled/unavailable action instead of a silent or fake link.
- Live handoff links use `https://wa.me/971...?text=...`, open outside the site only after user activation, and contain only a short prefilled enquiry.
- The visitor can dismiss the handoff and continue asking the AI.

## Files changed

Primary implementation files:

- `src/business.mjs`
- `src/content.mjs`
- `src/pages.mjs`
- `src/layout.mjs`
- `src/assets/main.js`
- `src/assets/styles.css`
- `build.mjs`
- `vercel.json`
- `tests/browser-smoke.mjs`

Verification and documentation files:

- `docs/BUSINESS-DATA.md`
- `docs/OWNER-APPROVAL.md`
- `docs/ASSET-REGISTER.md`
- `docs/QA-REPORT.md`

Removed unapproved placeholder assets:

- `src/assets/logo-temp.svg`
- `src/assets/office-placeholder.svg`

## Route inventory

Generated routes:

| Route | 390 px | HTTP behavior | Language/direction |
|---|---:|---:|---|
| `/` | PASS | 200 | English / LTR |
| `/services.html` | PASS | 200 | English / LTR |
| `/about.html` | PASS | 200 | English / LTR |
| `/contact.html` | PASS | 200 | English / LTR |
| `/ar/` | PASS | 200 | Arabic / RTL |
| `/ar/services.html` | PASS | 200 | Arabic / RTL |
| `/ar/about.html` | PASS | 200 | Arabic / RTL |
| `/ar/contact.html` | PASS | 200 | Arabic / RTL |
| `/404.html` | PASS | 200 as generated 404 page | English / LTR |
| `/ar/404.html` | PASS | 200 as generated 404 page | Arabic / RTL |
| `/definitely-missing` | PASS | 404 | English / LTR |

## Responsive verification

Automated browser overflow checks passed at:

`320, 360, 375, 390, 430, 600, 768, 1024, 1280, 1440, 1920 px`

Browser smoke checks at 390 px passed for:

- Mobile navigation open/close
- Service search and no-results state
- Read-more/anchor navigation
- English-to-Arabic and Arabic-to-English switching
- Metadata, language and RTL direction
- Missing-image and missing-alt-image checks
- In-page anchor validity
- Unnamed-control checks
- Public unconfirmed-contact and placeholder-text checks
- AI assistant launcher, mocked success, mocked error and request payload
- Contact-page assistant focus return
- Contact-page duplicate floating launcher absence
- Scroll-reveal completion

## Exact build and test results

- `npm run build`: **PASS** — built 10 pages
- `npm test`: **PASS** — 5 tests, 0 failures
- `npm run crawl`: **PASS** — 10 pages and 8 valid redirects
- `npm run test:browser`: **PASS** — 0 failures
- WhatsApp unit suite: **PASS** — 10 tests, 0 failures

The browser suite tested 11 route paths at 390 px, all generated routes at the 11 listed widths, plus:

- 3-step “How it works” section
- Contact/location area
- English and Arabic homes
- English and Arabic 404 pages
- Representative services and about pages

No console errors, failed requests, broken images or horizontal overflow were reported by the passing browser suite.

## Visual evidence

All screenshots were generated locally and visually reviewed:

- [English home desktop](/home/anas/workstation-customization/noor-al-majaz-website/qa/evidence/en-home-desktop-1440.png)
- [English home mobile](/home/anas/workstation-customization/noor-al-majaz-website/qa/evidence/en-home-mobile-390.png)
- [English How it works desktop](/home/anas/workstation-customization/noor-al-majaz-website/qa/evidence/en-how-it-works-desktop-1440.png)
- [English How it works mobile](/home/anas/workstation-customization/noor-al-majaz-website/qa/evidence/en-how-it-works-mobile-390.png)
- [English contact/location desktop](/home/anas/workstation-customization/noor-al-majaz-website/qa/evidence/contact-location-desktop-1440.png)
- [English contact/location mobile](/home/anas/workstation-customization/noor-al-majaz-website/qa/evidence/contact-location-mobile-390.png)
- [English services desktop](/home/anas/workstation-customization/noor-al-majaz-website/qa/evidence/desktop-services-1440.png)
- [English about desktop](/home/anas/workstation-customization/noor-al-majaz-website/qa/evidence/desktop-about-1440.png)
- [English 404 desktop](/home/anas/workstation-customization/noor-al-majaz-website/qa/evidence/desktop-404-1440.png)
- [Arabic 404 desktop](/home/anas/workstation-customization/noor-al-majaz-website/qa/evidence/desktop-ar-404-1440.png)
- [Arabic home desktop](/home/anas/workstation-customization/noor-al-majaz-website/qa/evidence/desktop-ar--1440.png)
- [Arabic home mobile](/home/anas/workstation-customization/noor-al-majaz-website/qa/evidence/mobile-ar--390.png)

Visual review found no clipping or horizontal-overflow defect in the reviewed local screenshots. The local layout presents clear verification warnings and no visitor-address, map, hours or unauthorised photo content.

## Remaining technical defects

- The production AI key is not guaranteed to be configured in the hosting environment.
- No public form-backend submission workflow exists by design.
- No dependency audit result is recorded in this pass.
- Live deployment was not changed and may continue to show older uncorrected content.

## Business information requiring owner confirmation

- Exact phone number and whether it is authorised for public use
- Exact email address and whether it is authorised for public use
- WhatsApp/messaging channel and number
- Exact visitor address, shop/unit and verified map pin
- Opening hours and visiting instructions
- Confirmed service scope and current availability
- Official fees and turnaround policies
- Supported languages
- Trade licence status, issuing authority and activity
- Social profiles, if any

Candidate values may remain only in internal documentation and must not be published until approved.

## Readiness

The local website is ready for **internal preview**. It is not ready for client review or public launch while essential owner-confirmed business details remain unverified.
