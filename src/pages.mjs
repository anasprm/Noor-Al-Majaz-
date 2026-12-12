// Page bodies. Each function returns the inner HTML of <main>.
import {
  href,
  icon,
  sectionHead,
  ctaBand,
  faqBlock,
  breadcrumbs,
} from './layout.mjs';

const escAttr = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const heroActions = (t) => `
<div class="hero-actions">
  <div class="btn-row">
    <button class="btn btn-primary btn-lg" type="button" data-open-assistant aria-controls="assistant-panel" aria-expanded="false">
      ${icon('chat', 'ico ico-sm')}${t.home.ctaPrimary}
    </button>
    <a class="btn btn-ghost btn-lg" href="#services">${t.home.ctaSecondary}${icon('arrow', 'ico ico-sm')}</a>
  </div>
</div>`;

/* ------------------------------------------------------------------- home */

export const home = (lang, t) => `
${breadcrumbs(lang, t, 'index')}
<section class="hero">
  <div class="hero-pattern" aria-hidden="true"></div>
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="eyebrow">${t.home.eyebrow}</p>
      <h1>${t.home.h1}</h1>
      <p class="lede">${t.home.lede}</p>
      ${heroActions(t)}
    </div>

    <aside class="hero-visual hero-office-card" aria-labelledby="preview-guidance-title">
      <p class="hero-office-label">${icon('check', 'ico ico-sm')}${t.home.noticeLabel}</p>
      <h2 id="preview-guidance-title">${t.home.noticeTitle}</h2>
      <p class="hero-office-description">${t.home.noticeBody}</p>
      <ul class="check-list hero-guidance-list">
        ${t.home.noticeItems.map((item) => `<li>${icon('check', 'ico ico-sm')}<span>${item}</span></li>`).join('')}
      </ul>
    </aside>
  </div>
</section>

<section class="services" id="services">
  <div class="wrap">
    ${sectionHead(t.nav.services, t.home.servicesTitle, t.home.servicesLede)}
    <div class="service-toolbar">
      <label class="service-search">
        <span>${icon('search', 'ico ico-sm')}<span>${t.ui.serviceSearch}</span></span>
        <input id="service-search" type="search" autocomplete="off" placeholder="${escAttr(t.ui.serviceSearchHint)}" aria-controls="home-service-list" data-count-label="${escAttr(t.ui.servicesCount)}">
      </label>
      <p class="service-count" data-service-count aria-live="polite"></p>
    </div>
    <ul class="service-grid" id="home-service-list">
      ${t.services.items
        .map(
          (s, i) => `
      <li class="service-card" data-service-card${
        s.searchTerms?.length ? ` data-service-terms="${escAttr(s.searchTerms.join(' '))}"` : ''
      }>
        <span class="service-index-no">0${i + 1}</span>
        <span class="service-icon">${icon(s.icon)}</span>
        <span class="tag">${s.tag}</span>
        <h3>${s.title}</h3>
        <p>${s.body}</p>
        <a class="link-arrow" href="${href('services', lang, lang)}#${s.id}">${t.ui.readMore}<span class="visually-hidden"> — ${s.title}</span>${icon(
          'arrow',
          'ico ico-sm',
        )}</a>
      </li>`,
        )
        .join('')}
    </ul>
    <p class="service-pricing-disclaimer">${t.ui.pricingDisclaimer}</p>
    <p class="service-empty" data-service-empty role="status" hidden>${t.ui.noServicesFound} <a href="${href('contact', lang, lang)}">${t.ui.talkToUs}</a></p>
    <p class="center"><a class="btn btn-ghost" href="${href('services', lang, lang)}">${
      t.home.servicesCta
    }${icon('arrow', 'ico ico-sm')}</a></p>
  </div>
</section>

<section class="steps" id="how">
  <div class="wrap">
    ${sectionHead('', t.home.stepsTitle, t.home.stepsLede)}
    <ol class="step-grid">
      ${t.home.steps
        .map(
          (s, i) => `
      <li class="step">
        <span class="step-no">0${i + 1}</span>
        <h3>${s.title}</h3>
        <p>${s.body}</p>
      </li>`,
        )
        .join('')}
    </ol>
  </div>
</section>

<section class="why">
  <div class="wrap why-grid">
    <div class="why-head">
      ${sectionHead('', t.home.whyTitle, t.home.whyLede)}
      <div class="why-note">
        <a class="link-arrow" href="${href('contact', lang, lang)}">${t.nav.contact}${icon(
          'arrow',
          'ico ico-sm',
        )}</a>
      </div>
    </div>
    <ul class="why-list">
      ${t.home.why
        .map(
          (w) => `
      <li>
        <span class="why-icon">${icon('check')}</span>
        <div><h3>${w.title}</h3><p>${w.body}</p></div>
      </li>`,
        )
        .join('')}
    </ul>
  </div>
</section>

${faqBlock(t, t.home.faq)}
${ctaBand(t, lang)}
`;

/* --------------------------------------------------------------- services */

export const services = (lang, t) => `
${breadcrumbs(lang, t, 'services')}
<section class="page-head">
  <div class="wrap narrow">
    <p class="eyebrow">${t.services.eyebrow}</p>
    <h1>${t.services.h1}</h1>
    <p class="lede">${t.services.lede}</p>
    <div class="btn-row">
      <a class="btn btn-primary" href="${href('contact', lang, lang)}">${t.nav.contact}</a>
    </div>
  </div>
</section>

<div class="service-rail">
<nav class="service-index" aria-label="${lang === 'ar' ? 'فهرس الخدمات' : 'Service index'}">
  <div class="wrap service-index-inner">
    <ul>
      ${t.services.items
        .map((s) => `<li><a href="#${s.id}">${s.title}</a></li>`)
        .join('')}
    </ul>
  </div>
</nav>

<section class="service-list">
  <div class="wrap">
    ${t.services.items
      .map(
        (s, i) => `
    <article class="service-row${i % 2 ? ' is-flipped' : ''}" id="${s.id}">
      <div class="service-row-main">
        <span class="service-icon">${icon(s.icon)}</span>
        <p class="tag">${s.tag}</p>
        <h2>${s.title}</h2>
        <p>${s.body}</p>
        <div class="service-row-links">
          ${
            s.link
              ? `<a class="link-arrow" href="${href(s.link.href, lang, lang)}">${s.link.label}${icon(
                  'arrow',
                  'ico ico-sm',
                )}</a>`
              : ''
          }
        </div>
      </div>
      <div class="service-row-side">
        <h3 class="side-title">${lang === 'ar' ? 'نقاط للتحقق' : 'What to verify'}</h3>
        <ul class="check-list">${s.list.map((x) => `<li>${icon('check', 'ico ico-sm')}<span>${x}</span></li>`).join('')}</ul>
        ${
          s.bring
            ? `<div class="bring"><span class="bring-label">${
                lang === 'ar' ? 'أحضر معك' : 'Bring'
              }</span><p>${s.bring}</p></div>`
            : ''
        }
      </div>
    </article>`,
      )
      .join('')}
  </div>
</section>
</div>

${faqBlock(t, t.services.faq, t.services.faqTitle)}
${ctaBand(t, lang)}
`;

/* --------------------------------------------------------- service detail */

const detailPage = (lang, t, data, id) => `
${breadcrumbs(lang, t, id)}
<section class="page-head">
  <div class="wrap narrow">
    <p class="eyebrow">${data.eyebrow}</p>
    <h1>${data.h1}</h1>
    <p class="lede">${data.lede}</p>
    <div class="btn-row">
      <a class="btn btn-primary" href="${href('contact', lang, lang)}">${t.nav.contact}</a>
    </div>
  </div>
</section>

<section class="detail">
  <div class="wrap detail-grid">
    <div class="detail-main">
      ${data.blocks
        .map(
          (b) => `
      <article class="detail-block">
        <h2>${b.title}</h2>
        <p>${b.body}</p>
        <ul class="check-list">${b.list.map((x) => `<li>${icon('check', 'ico ico-sm')}<span>${x}</span></li>`).join('')}</ul>
      </article>`,
        )
        .join('')}
      ${data.note ? `<p class="callout">${data.note}</p>` : ''}
      ${
        data.bring
          ? `<article class="detail-block">
        <h2>${data.bringTitle}</h2>
        <ul class="bring-list">${data.bring
          .map((x, i) => `<li><span class="num">0${i + 1}</span><span>${x}</span></li>`)
          .join('')}</ul>
      </article>`
          : ''
      }
    </div>
    <aside class="detail-aside">
      <div class="aside-card">
        <h2>${t.contact.directTitle}</h2>
        <p>${t.contact.directBody}</p>
      </div>
    </aside>
  </div>
</section>

${faqBlock(t, data.faq)}
${ctaBand(t, lang)}
`;

export const visa = (lang, t) => detailPage(lang, t, t.visa, 'visa-emirates-id');
export const business = (lang, t) => detailPage(lang, t, t.business, 'business-setup');
export const attestation = (lang, t) => detailPage(lang, t, t.attestation, 'attestation');

/* ------------------------------------------------------------------ deira */

export const deira = (lang, t) => `
${breadcrumbs(lang, t, 'typing-centre-deira')}
<section class="page-head">
  <div class="wrap narrow">
    <p class="eyebrow">${t.deira.eyebrow}</p>
    <h1>${t.deira.h1}</h1>
    <p class="lede">${t.deira.lede}</p>
    <div class="btn-row">
      <a class="btn btn-primary" href="${href('contact', lang, lang)}">${t.nav.contact}</a>
    </div>
  </div>
</section>

<section class="points">
  <div class="wrap point-grid">
    ${t.deira.points
      .map(
        (p, i) => `
    <article class="point">
      <span class="point-no">0${i + 1}</span>
      <h2>${p.title}</h2>
      <p>${p.body}</p>
    </article>`,
      )
      .join('')}
  </div>
</section>

<section class="areas">
  <div class="wrap">
    ${sectionHead('', t.deira.areasTitle)}
    <ul class="chip-row">${t.deira.areas.map((a) => `<li>${a}</li>`).join('')}</ul>
  </div>
</section>

<section class="local">
  <div class="wrap local-grid">
    <div>
      <h2>${t.deira.localTitle}</h2>
      <p>${t.deira.localBody}</p>
    </div>
    <ul class="check-list big">${t.deira.localList
      .map((x) => `<li>${icon('check', 'ico ico-sm')}<span>${x}</span></li>`)
      .join('')}</ul>
  </div>
</section>

${faqBlock(t, t.deira.faq)}
${ctaBand(t, lang)}
`;

/* ------------------------------------------------------------------ about */

export const about = (lang, t) => `
${breadcrumbs(lang, t, 'about')}
<section class="page-head">
  <div class="wrap narrow">
    <p class="eyebrow">${t.about.eyebrow}</p>
    <h1>${t.about.h1}</h1>
    <p class="lede">${t.about.lede}</p>
  </div>
</section>

<section class="story">
  <div class="wrap story-grid story-grid-single">
    <div class="story-text">
      <h2>${t.about.storyTitle}</h2>
      ${t.about.story.map((p) => `<p>${p}</p>`).join('')}
    </div>
  </div>
</section>

<section class="values">
  <div class="wrap">
    ${sectionHead('', t.home.whyTitle)}
    <ul class="value-grid">
      ${t.about.values
        .map(
          (v) => `
      <li>
        <span class="service-icon">${icon('check')}</span>
        <h3>${v.title}</h3>
        <p>${v.body}</p>
      </li>`,
        )
        .join('')}
    </ul>
  </div>
</section>

${ctaBand(t, lang)}
`;

/* ---------------------------------------------------------------- contact */

export const contact = (lang, t) => `
${breadcrumbs(lang, t, 'contact')}
<section class="page-head">
  <div class="wrap narrow">
    <p class="eyebrow">${t.contact.eyebrow}</p>
    <h1>${t.contact.h1}</h1>
    <p class="lede">${t.contact.lede}</p>
  </div>
</section>

<section class="contact">
  <div class="wrap contact-grid">
    <div class="contact-info">
      <h2>${t.contact.directTitle}</h2>
      <p>${t.contact.directBody}</p>
      <div class="contact-location-note">
        <h3>${t.contact.locationTitle}</h3>
        <p>${t.contact.locationBody}</p>
      </div>
    </div>

    <div class="contact-info">
      <h2>${t.contact.assistantTitle}</h2>
      <p>${t.contact.assistantBody}</p>
      <div class="btn-row">
        <button class="btn btn-primary" type="button" data-open-assistant aria-controls="assistant-panel" aria-expanded="false">
          ${icon('chat', 'ico ico-sm')}${t.contact.assistantButton}
        </button>
        <a class="btn btn-ghost" href="${href('services', lang, lang)}">${t.contact.servicesLink}</a>
      </div>
    </div>
  </div>
</section>
`;

/* ------------------------------------------------------------------- 404 */

export const notFound = (lang, t) => `
<section class="page-head">
  <div class="wrap narrow">
    <p class="eyebrow">404</p>
    <h1>${t.notFound.h1}</h1>
    <p class="lede">${t.notFound.body}</p>
    <div class="btn-row">
      <a class="btn btn-primary" href="${href('index', lang, lang)}">${t.ui.backHome}</a>
      <a class="btn btn-ghost" href="${href('services', lang, lang)}">${t.ui.allServices}</a>
    </div>
  </div>
</section>
`;
