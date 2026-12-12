// Layout: document shell, header, footer, shared components.
import { createHash } from 'node:crypto';
import { site, wa } from './content.mjs';

export const PAGE_BOOTSTRAP = `(function () {
  var root = document.documentElement;
  root.classList.add('js');
  try {
    if (!document.referrer) return;
    if (new URL(document.referrer).origin !== location.origin) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    root.classList.add('is-entering');
  } catch (error) {}
})();`;

const pageBootstrapHash = createHash('sha256').update(PAGE_BOOTSTRAP).digest('base64');
export const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  `script-src 'self' 'sha256-${pageBootstrapHash}'`,
  "style-src 'self'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  'frame-src https://www.google.com',
  "form-action 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'self'",
  'upgrade-insecure-requests',
].join('; ');

export const PAGES = [
  'index',
  'services',
  'about',
  'contact',
];

export const NAV = [
  { key: 'services', id: 'services' },
  { key: 'how', anchor: 'how' },
  { key: 'about', id: 'about' },
  { key: 'visit', id: 'contact' },
];

export const fileFor = (id) => (id === 'index' ? 'index.html' : `${id}.html`);

/** Link to a page in a given language, relative to the current page's folder. */
export function href(id, lang, currentLang) {
  const home = id === 'index';
  if (lang === currentLang) return home ? './' : fileFor(id);
  if (lang === 'ar') return home ? 'ar' : `ar/${fileFor(id)}`;
  return home ? '../' : `../${fileFor(id)}`;
}

export const asset = (lang, path) => (lang === 'ar' ? `../assets/${path}` : `assets/${path}`);

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/* ------------------------------------------------------------------ icons */

const ICONS = {
  whatsapp:
    '<path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 1.8c2.17 0 4.2.84 5.73 2.38a8.06 8.06 0 0 1 2.38 5.73c0 4.47-3.64 8.11-8.12 8.11a8.2 8.2 0 0 1-4.15-1.13l-.3-.18-3.12.82.83-3.04-.19-.31a8.06 8.06 0 0 1-1.24-4.28c0-4.47 3.64-8.1 8.18-8.1Zm-3.3 3.63c-.16 0-.42.06-.64.3-.22.25-.84.83-.84 2.02 0 1.19.86 2.34.98 2.5.12.16 1.66 2.65 4.1 3.61 2.03.8 2.44.64 2.88.6.44-.04 1.42-.58 1.62-1.15.2-.56.2-1.05.14-1.15-.06-.1-.22-.16-.46-.28-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.79-.76.95-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.1-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.41h-.46Z"/>',
  phone:
    '<path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.5.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.5.1.4 0 .8-.2 1l-2.3 2.3Z"/>',
  pin: '<path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"/>',
  search: '<path d="M10.8 3a7.8 7.8 0 1 0 4.7 14l4.8 4.8 1.4-1.4-4.8-4.8a7.8 7.8 0 0 0-6.1-12.6Zm0 2a5.8 5.8 0 1 1 0 11.6 5.8 5.8 0 0 1 0-11.6Z"/>',
  train: '<path d="M12 2c-4.4 0-7 1.4-7 4v9c0 2.1 1.7 3.8 3.8 4L7 21h2.5l1.5-2h2l1.5 2H17l-1.8-2c2.1-.2 3.8-1.9 3.8-4V6c0-2.6-2.6-4-7-4Zm0 2c3.4 0 5 .9 5 2H7c0-1.1 1.6-2 5-2Zm-5 4h10v4H7V8Zm1 6a1.2 1.2 0 1 1 0 2.4A1.2 1.2 0 0 1 8 14Zm8 0a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z"/>',
  close: '<path d="m6.4 5 5.6 5.6L17.6 5 19 6.4l-5.6 5.6L19 17.6 17.6 19 12 13.4 6.4 19 5 17.6l5.6-5.6L5 6.4 6.4 5Z"/>',
  chat: '<path d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-8l-5.5 3.5V18H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm0 2v11h4.5v1.9L11.5 16H20V5H4Zm3 3h10v2H7V8Zm0 4h7v2H7v-2Z"/>',
  clock:
    '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 1.8a8.2 8.2 0 1 1 0 16.4 8.2 8.2 0 0 1 0-16.4ZM11 6v6.6l5 3 .9-1.5-4.1-2.5V6H11Z"/>',
  mail: '<path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm9 7.4L4.4 7v10.2h15.2V7L12 12.4Z"/>',
  check: '<path d="M9.6 16.8 5 12.2l1.4-1.4 3.2 3.2 7.9-7.9L19 7.5l-9.4 9.3Z"/>',
  arrow: '<path d="M13.2 5.6 11.8 7l4.1 4.1H4v2h11.9L11.8 17l1.4 1.4L20 11.6l-6.8-6Z"/>',
  star: '<path d="m12 2.6 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9 2.9-6Z"/>',
  passport:
    '<path d="M6 2h11a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm5.5 4.2a3.8 3.8 0 1 0 0 7.6 3.8 3.8 0 0 0 0-7.6Zm0 1.6a2.2 2.2 0 0 1 1.5.6 3.6 3.6 0 0 1-3 0 2.2 2.2 0 0 1 1.5-.6Zm-1.8 2.2a3.6 3.6 0 0 0 3.6 0 2.2 2.2 0 0 1-3.6 0Zm1.8 2.2a2.2 2.2 0 0 1-1.5-.6 3.6 3.6 0 0 1 3 0 2.2 2.2 0 0 1-1.5.6ZM8 16.6h8v1.6H8v-1.6Z"/>',
  id: '<path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm7 3.2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm-6 9.6c.6-1.9 2.6-3 6-3s5.4 1.1 6 3H5Zm13-8.4h3.2V7.8h-3.2v1.6Zm0 3.2h3.2V10h-3.2v1.6Zm0 3.2h3.2v-1.6h-3.2v1.6Z"/>',
  briefcase:
    '<path d="M9 3h6a2 2 0 0 1 2 2v2h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h3V5a2 2 0 0 1 2-2Zm0 2v2h6V5H9Z"/>',
  building:
    '<path d="M4 2h10v20H4V2Zm2 2v3h2V4H6Zm4 0v3h2V4h-2ZM6 9v3h2V9H6Zm4 0v3h2V9h-2ZM6 14v3h2v-3H6Zm4 0v3h2v-3h-2ZM6 19v1h2v-1H6Zm4 0v1h2v-1h-2Zm6-9h4v12h-4V10Zm2 2v2h-1v-2h1Zm0 4v2h-1v-2h1Z"/>',
  stamp:
    '<path d="M9 2h6a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1v2h4a3 3 0 0 1 3 3v3H3v-3a3 3 0 0 1 3-3h4v-2H9a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm-6 18h18v2H3v-2Z"/>',
  folder:
    '<path d="M3 4h6l2 2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"/>',
  copy: '<path d="M8 2h9a2 2 0 0 1 2 2v11h-2V4H8V2Zm-3 4h9a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Zm0 2v12h9V8H5Z"/>',
  instagram:
    '<path d="M8 2h8a6 6 0 0 1 6 6v8a6 6 0 0 1-6 6H8a6 6 0 0 1-6-6V8a6 6 0 0 1 6-6Zm0 1.8A4.2 4.2 0 0 0 3.8 8v8A4.2 4.2 0 0 0 8 20.2h8a4.2 4.2 0 0 0 4.2-4.2V8A4.2 4.2 0 0 0 16 3.8H8Zm4 3.2a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Zm5.4-3.3a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z"/>',
  medical:
    '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 1.8a8.2 8.2 0 1 1 0 16.4 8.2 8.2 0 0 1 0-16.4ZM11 6h2v5h5v2h-5v5h-2v-5H6v-2h5V6Z"/>',
  scale:
    '<path d="M12 2 7.5 5H3v2h2.1l-2.8 5a4 4 0 0 0 7.4 0L6.9 7h3.8v12H7v2h10v-2h-3.7V7h3.8l-2.8 5a4 4 0 0 0 7.4 0l-2.8-5H22V5h-4.5L12 2Zm-5.8 7.2 1.9 3.4H4.3l1.9-3.4Zm11.6 0 1.9 3.4h-3.8l1.9-3.4Z"/>',
  external:
    '<path d="M14 3h7v7h-2V6.4l-8.3 8.3-1.4-1.4L17.6 5H14V3ZM5 5h6v2H5v12h12v-6h2v8H3V5h2Z"/>',
  grid:
    '<path d="M3 3h5v5H3V3Zm7 0h5v5h-5V3Zm7 0h5v5h-5V3ZM3 10h5v5H3v-5Zm7 0h5v5h-5v-5Zm7 0h5v5h-5v-5ZM3 17h5v5H3v-5Zm7 0h5v5h-5v-5Zm7 0h5v5h-5v-5Z"/>',
};

export const icon = (name, cls = 'ico') =>
  `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g fill="currentColor">${ICONS[name] || ''}</g></svg>`;

/* ------------------------------------------------------------------- logo */

export const logo = (lang, t) => `
<a class="brand" href="${href('index', lang, lang)}" aria-label="${esc(
  lang === 'ar' ? site.nameAr : site.name,
)}">
  <span class="brand-mark" aria-hidden="true">
    <img src="${asset(lang, 'logo-temp.svg')}" alt="" width="260" height="64" decoding="async">
  </span>
  <span class="brand-text">
    <span class="brand-name">${lang === 'ar' ? 'نور المجاز' : 'NOOR AL MAJAZ'}</span>
    <span class="brand-sub">${lang === 'ar' ? 'الطباعة وتحضير المستندات' : 'Typing & Document Preparation'}</span>
  </span>
</a>`;

/* ----------------------------------------------------------------- header */

export const header = (active, lang, t) => {
  const navLinks = NAV.map((item) => {
    const destination = item.anchor
      ? `${href('index', lang, lang)}#${item.anchor}`
      : href(item.id, lang, lang);
    const label = t.nav[item.labelKey || item.key];
    return `<li><a href="${destination}"${
      active === item.id ? ' aria-current="page"' : ''
    }>${label}</a></li>`;
  }).join('');

  return `
<a class="skip-link" href="#main">${t.ui.skip}</a>
<header class="site-header">
  <div class="wrap header-inner">
    ${logo(lang, t)}
    <nav class="nav" id="nav" aria-label="${lang === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}">
      <ul>${navLinks}</ul>
    </nav>
    <div class="header-actions">
      <a class="lang-switch" href="${href(active, lang === 'en' ? 'ar' : 'en', lang)}" hreflang="${
        lang === 'en' ? 'ar' : 'en'
      }" lang="${lang === 'en' ? 'ar' : 'en'}">${t.switchLabel}</a>
      <a class="btn btn-primary btn-sm header-cta" href="${href('contact', lang, lang)}" aria-label="${t.ui.talkToUs}">
        ${icon('chat', 'ico ico-sm')}<span>${t.ui.talkToUs}</span>
      </a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav"
        aria-label="${t.nav.menu}" data-open-label="${t.nav.menu}" data-close-label="${t.nav.close}">
        <span></span><span></span>
      </button>
    </div>
  </div>
</header>`;
};

/* ----------------------------------------------------------------- footer */

export const footer = (lang, t) => {
  const year = new Date().getFullYear();
  const serviceLinks = [
    ['services', t.ui.allServices],
  ]
    .map(([id, label]) => `<li><a href="${href(id, lang, lang)}">${label}</a></li>`)
    .join('');
  const companyLinks = [
    ['about', t.nav.about],
    ['contact', t.nav.contact],
    ['index', t.nav.home],
  ]
    .map(([id, label]) => `<li><a href="${href(id, lang, lang)}">${label}</a></li>`)
    .join('');

  return `
<footer class="site-footer">
  <div class="wrap footer-grid">
    <div class="footer-brand">
      ${logo(lang, t)}
      <p>${t.footer.blurb}</p>
      <p class="footer-legal">${t.footer.legal}</p>
      <div class="footer-social">
        ${site.instagram ? `<a href="${site.instagram}" target="_blank" rel="noopener noreferrer" aria-label="Instagram">${icon('instagram')}</a>` : ''}
        <span aria-label="${t.ui.phone}" title="${t.ui.phone}">${icon('phone')}</span>
      </div>
    </div>
    <div>
      <h2 class="footer-title">${t.footer.servicesTitle}</h2>
      <ul class="footer-links">${serviceLinks}</ul>
    </div>
    <div>
      <h2 class="footer-title">${t.footer.companyTitle}</h2>
      <ul class="footer-links">${companyLinks}</ul>
    </div>
    <div>
      <h2 class="footer-title">${t.footer.contactTitle}</h2>
      <ul class="footer-contact">
        <li>${icon('pin')}<span>${t.footer.locationShort}</span></li>
        <li>${icon('phone')}<span dir="ltr">${site.phoneMobile}</span></li>
        <li>${icon('mail')}<span>${site.email} · owner confirmation required</span></li>
        <li>${icon('clock')}<span>${t.contact.hours.map(([d, h]) => `${d}: ${h}`).join(' · ')}</span></li>
      </ul>
    </div>
  </div>
  <div class="wrap footer-bottom">
    <p class="footer-disclaimer">${t.footer.disclaimer}</p>
    <p class="footer-copy">© ${year} ${lang === 'ar' ? site.nameAr : site.name}. ${t.footer.rights}</p>
  </div>
</footer>`;
};

/* --------------------------------------------------------------- floating */

export const floatCta = (lang, t) => `
<div class="float-cta">
  <a class="float-btn float-call" href="${href('contact', lang, lang)}" aria-label="${t.ui.phone}">
    ${icon('phone')}
  </a>
  <a class="float-btn float-wa" href="${href('contact', lang, lang)}" aria-label="${t.ui.talkToUs}" title="${t.ui.talkToUs}" data-tooltip="${t.ui.talkToUs}">
    ${icon('chat')}<span>${t.ui.talkToUs}</span>
  </a>
</div>`;

export const assistantWidget = (lang, t) => `
<div class="noor-assistant" data-assistant data-language="${lang}"
  data-assistant-copy="${esc(JSON.stringify(t.assistant))}">
  <button class="assistant-launcher" type="button" aria-controls="assistant-panel"
    aria-expanded="false" aria-label="${esc(t.assistant.launcher)}" title="${esc(t.assistant.launcher)}">
    <span class="assistant-launcher-icon assistant-launcher-chat">${icon('chat', 'ico ico-sm')}</span>
    <span class="assistant-launcher-icon assistant-launcher-close">${icon('close', 'ico ico-sm')}</span>
    <span class="assistant-launcher-label">${t.assistant.launcher}</span>
  </button>
  <section class="assistant-panel" id="assistant-panel" role="region"
    aria-labelledby="assistant-title" hidden>
    <header class="assistant-header">
      <div>
        <h2 id="assistant-title">${t.assistant.title}</h2>
        <p>${t.assistant.subtitle}</p>
      </div>
      <button class="assistant-close" type="button" aria-label="${esc(t.assistant.close)}">
        ${icon('close')}
      </button>
    </header>
    <p class="assistant-privacy">${t.assistant.privacy}</p>
    <div class="assistant-log" role="log" aria-live="polite" aria-relevant="additions"
      aria-label="${esc(t.assistant.conversation)}"></div>
    <div class="assistant-starters" aria-label="${esc(t.assistant.startersLabel)}">
      <p>${t.assistant.intro}</p>
      ${t.assistant.starters.map((prompt) =>
        `<button type="button" data-assistant-prompt="${esc(prompt)}">${esc(prompt)}</button>`,
      ).join('')}
    </div>
    <form class="assistant-compose" data-assistant-form novalidate>
      <label class="assistant-visually-hidden" for="assistant-question">${t.assistant.inputLabel}</label>
      <textarea id="assistant-question" name="question" rows="2" maxlength="2000" dir="auto"
        placeholder="${esc(t.assistant.placeholder)}" required></textarea>
      <button class="assistant-send" type="submit" aria-label="${esc(t.assistant.send)}">
        ${icon('arrow')}
      </button>
    </form>
    <p class="assistant-status" data-assistant-status role="status" aria-live="polite" hidden></p>
  </section>
</div>`;

export const sectionHead = (eyebrow, title, lede = '') => `
<div class="section-head">
  ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ''}
  <h2>${title}</h2>
  ${lede ? `<p class="section-lede">${lede}</p>` : ''}
</div>`;

export const breadcrumbs = (lang, t, id) => {
  if (id === 'index') return '';
  const label = id === 'services' ? t.nav.services : id === 'about' ? t.nav.about : t.nav.contact;
  return `<nav class="crumbs wrap" aria-label="Breadcrumb">
    <a href="${href('index', lang, lang)}">${t.nav.home}</a>
    <span aria-hidden="true">/</span>
    <span>${label}</span>
  </nav>`;
};

export const authoritiesBand = (t) => '';
export const governmentHub = (t) => '';
export const corporateBand = (t) => '';

export const serviceUpdates = (lang, t) => `
<section class="posters-band" id="gallery">
  <div class="wrap">
    <div class="service-gallery-head">
      <div>
        <p class="eyebrow">${lang === 'ar' ? 'معرض الأعمال' : 'Business photos'}</p>
        <h2>${lang === 'ar' ? 'صور المعرض بانتظار الموافقة' : 'Approved photos coming soon'}</h2>
        <p>${lang === 'ar' ? 'لم يتم نشر صور مبانٍ أو علامات تجارية غير موثقة.' : 'No unverified storefront or stock photographs are published.'}</p>
      </div>
      <a class="btn btn-ghost" href="${href('contact', lang, lang)}">${t.ui.talkToUs}${icon('arrow', 'ico ico-sm')}</a>
    </div>
  </div>
</section>`;

export const ctaBand = (t) => `
<section class="cta-band" id="quote">
  <div class="wrap cta-inner">
    <div>
      <h2>${t.home.ctaTitle}</h2>
      <p>${t.home.ctaBody}</p>
      <a class="btn btn-invert" href="${wa(t.quickQuote.messageGreeting)}" target="_blank" rel="noopener noreferrer">${t.quickQuote.submit}</a>
    </div>
  </div>
</section>`;

export const visitBlock = (t, lang) => `
<section class="visit" id="visit">
  <div class="wrap visit-grid">
    <div class="visit-text">
      <p class="eyebrow">${lang === 'ar' ? 'زيارة المركز' : 'Visit the centre'}</p>
      <h2>${t.home.visitTitle}</h2>
      <p>${t.home.visitBody}</p>
      <dl class="detail-list">
        <div><dt>${icon('pin')}${t.ui.address}</dt><dd>${lang === 'ar' ? 'الموقع الدقيق بانتظار تأكيد المالك' : 'Exact premises pending owner confirmation'}</dd></div>
        <div><dt>${icon('phone')}${t.ui.phone}</dt><dd><span dir="ltr">${site.phoneMobile}</span></dd></div>
        <div><dt>${icon('mail')}${t.ui.email}</dt><dd><a href="mailto:${site.email}" dir="ltr">${site.email}</a></dd></div>
      </dl>
    </div>
  </div>
</section>`;

export const faqBlock = (t, items, title = t.home.faqTitle) => `
<section class="faq" id="faq">
  <div class="wrap faq-grid">
    <div>${sectionHead(t.ui.questions, title)}</div>
    <div class="faq-list">
      ${items.map((item) => `<details><summary>${item.q}</summary><div class="faq-body"><p>${item.a}</p></div></details>`).join('')}
    </div>
  </div>
</section>`;

export function document({ lang, t, id, title, description, assetVersion, body, jsonLd = [], noindex = false }) {
  const prefix = lang === 'ar' ? '../' : '';
  const version = assetVersion ? `?v=${assetVersion}` : '';
  const verification = site.googleVerification ? `<meta name="google-site-verification" content="${esc(site.googleVerification)}">` : '';

  return `<!DOCTYPE html>
<html lang="${t.htmlLang}" dir="${t.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${verification}
${noindex ? '<meta name="robots" content="noindex, nofollow">' : '<meta name="robots" content="noindex, nofollow">'}
<meta name="theme-color" content="#10243A">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:locale" content="${t.locale}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<link rel="icon" type="image/svg+xml" href="${prefix}assets/logo-temp.svg">
${lang === 'ar'
  ? `<link rel="preload" href="${prefix}assets/fonts/plex-arabic-arabic-400.woff2" as="font" type="font/woff2" crossorigin>`
  : `<link rel="preload" href="${prefix}assets/fonts/jakarta-latin-400-800.woff2" as="font" type="font/woff2" crossorigin>`}
<link rel="stylesheet" href="${prefix}assets/fonts-${lang}.css${version}">
<script>${PAGE_BOOTSTRAP}</script>
<link rel="stylesheet" href="${prefix}assets/styles.css${version}">
${jsonLd.map((obj) => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`).join('\n')}
</head>
<body class="page-${id}">
${header(id, lang, t)}
<main id="main">${body}</main>
${footer(lang, t)}
${floatCta(lang, t)}
${assistantWidget(lang, t)}
<div class="page-veil" aria-hidden="true"></div>
<script src="${prefix}assets/main.js${version}" defer></script>
</body>
</html>`;
}

