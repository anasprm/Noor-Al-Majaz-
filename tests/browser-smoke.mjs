import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

const base = 'http://127.0.0.1:4173';
const routes = ['/', '/services.html', '/about.html', '/contact.html', '/ar/', '/ar/services.html', '/ar/about.html', '/ar/contact.html', '/404.html', '/ar/404.html', '/definitely-missing'];
const widths = [320, 360, 375, 390, 430, 600, 768, 1024, 1280, 1440, 1920];
await mkdir('qa/evidence', { recursive: true });
const browser = await chromium.launch({ headless: true, executablePath: '/snap/bin/chromium', args: ['--no-sandbox'] });
const failures = [];
const checked = [];

const revealPage = async (page) => {
  await page.evaluate(async () => {
    const height = Math.max(1, window.innerHeight * 0.75);
    for (let top = 0; top < document.documentElement.scrollHeight; top += height) {
      window.scrollTo({ top, behavior: 'instant' });
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  });
  await page.waitForTimeout(500);
};

for (const route of routes) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const consoleErrors = [];
  const failedRequests = [];
  page.on('console', (message) => { if (message.type() === 'error') consoleErrors.push(message.text()); });
  page.on('requestfailed', (request) => failedRequests.push(`${request.url()} :: ${request.failure()?.errorText}`));
  const response = await page.goto(base + route, { waitUntil: 'networkidle' });
  if (!response) {
    failures.push(`${route}: no HTTP response`);
  } else if (route === '/definitely-missing') {
    if (response.status() !== 404) failures.push(`${route}: HTTP ${response.status()}, expected 404`);
  } else if (response.status() >= 400) {
    failures.push(`${route}: HTTP ${response.status()}`);
  }
  const data = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    title: document.title,
    h1: document.querySelector('h1')?.innerText?.trim() || '',
    lang: document.documentElement.lang,
    dir: document.documentElement.dir,
    description: document.querySelector('meta[name="description"]')?.content || '',
    brokenImages: [...document.images].filter((image) => image.complete && image.naturalWidth === 0).map((image) => image.src),
    imagesWithoutAlt: [...document.images].filter((image) => !image.hasAttribute('alt')).map((image) => image.src),
    unnamedControls: [...document.querySelectorAll('a[href], button')].filter((control) =>
      !control.textContent.trim() && !control.getAttribute('aria-label') && !control.getAttribute('aria-labelledby'),
    ).map((control) => control.outerHTML.slice(0, 120)),
  }));
  const expectedLanguage = route.startsWith('/ar') ? 'ar' : 'en';
  if (data.lang !== expectedLanguage) failures.push(`${route}: lang ${data.lang}, expected ${expectedLanguage}`);
  if (data.dir !== (expectedLanguage === 'ar' ? 'rtl' : 'ltr')) {
    failures.push(`${route}: dir ${data.dir}, expected ${expectedLanguage === 'ar' ? 'rtl' : 'ltr'}`);
  }
  if (!data.description) failures.push(`${route}: meta description is empty`);
  if (data.brokenImages.length) failures.push(`${route}: broken images ${data.brokenImages.join(', ')}`);
  if (data.imagesWithoutAlt.length) failures.push(`${route}: images missing alt attributes ${data.imagesWithoutAlt.join(', ')}`);
  if (data.unnamedControls.length) failures.push(`${route}: unnamed interactive controls ${data.unnamedControls.join(' | ')}`);
  if ((await page.locator('[data-assistant]').count()) !== 1) {
    failures.push(`${route}: AI assistant widget is missing`);
  }
  const invalidAnchors = await page.locator('a[href^="#"]').evaluateAll((links) =>
    links
      .map((link) => link.getAttribute('href'))
      .filter((href) => href.length > 1 && !document.getElementById(decodeURIComponent(href.slice(1)))),
  );
  if (invalidAnchors.length) failures.push(`${route}: broken in-page anchors ${invalidAnchors.join(', ')}`);
  const publicContactData = await page.locator('body').innerText();
  if (/\+971\s*55\s*235\s*3893|majaztyp@gmail\.com|wa\.me\/|mailto:|google\.com\/maps/i.test(publicContactData)) {
    failures.push(`${route}: unconfirmed public contact or map details are present`);
  }
  if (/Approved photos coming soon|no queues|GDRFA\/Amer|Al Qasimiah, Al Qasimiah|رقم المرجع|بدون طوابير/i.test(publicContactData)) {
    failures.push(`${route}: an unverified claim or development placeholder is present`);
  }
  if (data.scrollWidth > data.clientWidth + 1) failures.push(`${route}: horizontal overflow ${data.scrollWidth}/${data.clientWidth}`);
  if (consoleErrors.length && route !== '/definitely-missing') failures.push(`${route}: console errors ${consoleErrors.join(' | ')}`);
  if (failedRequests.length) failures.push(`${route}: failed requests ${failedRequests.join(' | ')}`);
  checked.push({ route, status: response?.status(), ...data });
  await revealPage(page);
  const unrevealed = await page.locator('.reveal-on-scroll:not(.is-revealed)').count();
  if (unrevealed) failures.push(`${route}: ${unrevealed} scroll-reveal elements remain hidden`);
  const safeRoute = route.replaceAll('/', '-').replace('.html', '') || '-home';
  await page.screenshot({ path: `qa/evidence/mobile${safeRoute}-390.png`, fullPage: true });

  if (route === '/') await page.screenshot({ path: 'qa/evidence/en-home-mobile-390.png', fullPage: true });
  if (route === '/ar/') await page.screenshot({ path: 'qa/evidence/ar-home-mobile-390.png', fullPage: true });
  if (route === '/contact.html') await page.screenshot({ path: 'qa/evidence/en-contact-mobile-390.png', fullPage: true });
  if (route === '/services.html') await page.screenshot({ path: 'qa/evidence/en-services-mobile-390.png', fullPage: true });
  await page.close();
}

for (const width of widths) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  for (const route of routes.slice(0, 10)) {
    await page.goto(base + route, { waitUntil: 'domcontentloaded' });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (overflow > 1) failures.push(`${route} @ ${width}px: overflow ${overflow}px`);
  }
  await page.close();
}

const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
await page.goto(base + '/', { waitUntil: 'networkidle' });
const toggle = page.locator('.nav-toggle');
if (await toggle.count()) {
  await toggle.click();
  if (await toggle.getAttribute('aria-expanded') !== 'true') failures.push('Mobile menu did not open');
  await toggle.click();
  if (await toggle.getAttribute('aria-expanded') !== 'false') failures.push('Mobile menu did not close');
}
await page.locator('#service-search').fill('visa');
if (await page.locator('[data-service-card]:visible').count() !== 1) {
  failures.push('Service search did not filter to the visa-related topic');
}
await page.locator('#service-search').fill('no matching topic');
if (await page.locator('[data-service-card]:visible').count() !== 0 || !(await page.locator('[data-service-empty]').isVisible())) {
  failures.push('Service search did not show its no-results state');
}
await page.locator('#service-search').fill('');
if (await page.locator('[data-service-card]:visible').count() !== 3) {
  failures.push('Clearing service search did not restore all topics');
}
await page.locator('.service-card .link-arrow').first().click();
await page.waitForURL('**/services.html#visa');
if (!(await page.locator('#visa').isVisible())) failures.push('Read more link did not reach the matching service topic');

await page.goto(base + '/ar/', { waitUntil: 'networkidle' });
const arDir = await page.evaluate(() => document.documentElement.dir);
if (arDir !== 'rtl') failures.push('Arabic document dir is not rtl');
if ((await page.evaluate(() => document.documentElement.lang)) !== 'ar') failures.push('Arabic document lang is incorrect');
await page.screenshot({ path: 'qa/evidence/ar-home-mobile-390.png', fullPage: true });
await page.locator('.lang-switch').click();
await page.waitForURL(`${base}/`);
if ((await page.evaluate(() => document.documentElement.lang)) !== 'en') failures.push('Arabic-to-English language switch failed');

const assistantPage = await browser.newPage({ viewport: { width: 390, height: 844 } });
const chatRequests = [];
await assistantPage.route('**/api/chat', async (route) => {
  const payload = route.request().postDataJSON();
  chatRequests.push(payload);
  if (payload.messages.at(-1).content === 'trigger temporary error') {
    await route.fulfill({
      status: 503,
      contentType: 'application/json',
      body: JSON.stringify({ error: 'assistant_unavailable' }),
    });
    return;
  }
  if (/(?:price|prices|fees|cost|charge|WhatsApp|human|visit|open|سعر|رسوم|تكلفة|واتساب|تواصل|موظف|مفتوح|زيارة)/i.test(payload.messages.at(-1).content)) {
    const containsSensitive = /passport|emirates\s*id|otp|جواز\s*السفر|الهوية\s*(?:الإماراتية|الوطنية)|رقم\s*الهوية/i.test(
      payload.messages.at(-1).content,
    );
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        reply: 'The exact fee or business confirmation is not available here.',
        action: containsSensitive
          ? null
          : {
              type: 'whatsapp_handoff',
              context: payload.messages.at(-1).content,
            },
      }),
    });
    return;
  }
  await route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify({ reply: 'General guidance reply.', action: null }),
  });
});
await assistantPage.goto(base + '/', { waitUntil: 'networkidle' });
await assistantPage.locator('[data-open-assistant]').click();
if (!(await assistantPage.locator('.assistant-panel').isVisible())) {
  failures.push('General-question button did not open the AI assistant');
}
const assistantLauncher = assistantPage.locator('.assistant-launcher');
if (await assistantLauncher.getAttribute('aria-expanded') !== 'true') {
  failures.push('General-question button did not update its expanded state');
}
await assistantPage.locator('.assistant-close').click();
if (await assistantLauncher.getAttribute('aria-expanded') !== 'false') {
  failures.push('AI assistant did not close');
}
await assistantLauncher.click();
await assistantPage.fill('#assistant-question', 'How can I check an application status?');
await assistantPage.click('.assistant-send');
await assistantPage.waitForFunction(
  () => document.querySelectorAll('.assistant-message-assistant').length === 1,
);
if (!(await assistantPage.locator('.assistant-message-assistant').last().textContent()).includes('General guidance reply.')) {
  failures.push('AI assistant did not render its reply');
}
await assistantPage.fill('#assistant-question', 'How much does visa preparation cost?');
await assistantPage.click('.assistant-send');
await assistantPage.waitForFunction(
  () => document.querySelectorAll('.assistant-message-assistant').length === 2,
);
if (!(await assistantPage.locator('.assistant-handoff').isVisible())) {
  failures.push('Eligible business question did not render a WhatsApp handoff area');
}
if (!(await assistantPage.locator('.assistant-handoff-primary.is-unavailable').isVisible())) {
  failures.push('Missing WhatsApp configuration did not render a disabled unavailable action');
}
await assistantPage.locator('.assistant-handoff-secondary').click();
if (await assistantPage.locator('.assistant-handoff').count()) {
  failures.push('Continue asking AI did not dismiss the handoff action');
}
await assistantPage.locator('[data-assistant]').evaluate((root) => {
  root.dataset.whatsapp = '+971 55 235 3893';
});
await assistantPage.fill('#assistant-question', 'Can I visit today?');
await assistantPage.click('.assistant-send');
await assistantPage.waitForFunction(
  () => document.querySelectorAll('.assistant-message-assistant').length === 3,
);
const whatsappAction = assistantPage.locator('.assistant-handoff-primary[href]');
if (await whatsappAction.count() !== 1) {
  failures.push('Verified WhatsApp number did not generate a handoff link');
} else {
  const handoffUrl = new URL(await whatsappAction.getAttribute('href'));
  if (handoffUrl.hostname !== 'wa.me' || handoffUrl.pathname !== '/971552353893') {
    failures.push('WhatsApp handoff URL does not use a normalized click-to-chat number');
  }
  if (!handoffUrl.searchParams.get('text')?.includes('Can I visit today?')) {
    failures.push('WhatsApp handoff URL did not include the current question');
  }
  if (handoffUrl.searchParams.get('text')?.includes('How can I check an application status?')) {
    failures.push('WhatsApp handoff URL included unrelated conversation history');
  }
}
if (assistantPage.url() !== `${base}/`) {
  failures.push('WhatsApp handoff navigated without user activation');
}
await assistantPage.locator('.assistant-handoff-secondary').click();
await assistantPage.fill('#assistant-question', 'My passport number is A1234567. Can I visit today?');
await assistantPage.click('.assistant-send');
await assistantPage.waitForFunction(
  () => document.querySelectorAll('.assistant-message-assistant').length === 4,
);
if (await assistantPage.locator('.assistant-handoff').count()) {
  failures.push('Sensitive current question was included in a handoff action');
}
await assistantPage.fill('#assistant-question', 'trigger temporary error');
await assistantPage.click('.assistant-send');
await assistantPage.waitForFunction(
  () => document.querySelectorAll('.assistant-message-assistant').length === 5,
);
if (!(await assistantPage.locator('.assistant-message-assistant').last().textContent()).includes('temporarily unavailable')) {
  failures.push('AI assistant did not display the unavailable message');
}
if (chatRequests[0]?.language !== 'en' || chatRequests[0]?.messages[0]?.role !== 'user') {
  failures.push('AI assistant sent an unexpected chat request');
}
await assistantPage.close();

const arabicAssistantPage = await browser.newPage({ viewport: { width: 390, height: 844 } });
await arabicAssistantPage.route('**/api/chat', async (route) => {
  const payload = route.request().postDataJSON();
  await route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify({
      reply: 'يرجى تأكيد التفاصيل مباشرة مع المركز.',
      action: {
        type: 'whatsapp_handoff',
        context: payload.messages.at(-1).content,
      },
    }),
  });
});
await arabicAssistantPage.goto(base + '/ar/', { waitUntil: 'networkidle' });
await arabicAssistantPage.locator('[data-assistant]').evaluate((root) => {
  root.dataset.whatsapp = '971552353893';
});
await arabicAssistantPage.locator('.assistant-launcher').click();
await arabicAssistantPage.fill('#assistant-question', 'كم تكلفة خدمة التأشيرة؟');
await arabicAssistantPage.locator('.assistant-send').click();
await arabicAssistantPage.waitForFunction(
  () => document.querySelector('.assistant-handoff-primary[href]'),
);
if (!(await arabicAssistantPage.locator('.assistant-handoff-primary[href]').textContent()).includes('تواصل عبر واتساب')) {
  failures.push('Arabic handoff action is not translated');
}
if (!decodeURIComponent(await arabicAssistantPage.locator('.assistant-handoff-primary[href]').getAttribute('href')).includes('كم تكلفة خدمة التأشيرة؟')) {
  failures.push('Arabic question was not correctly encoded in the WhatsApp link');
}
await arabicAssistantPage.close();

const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await desktop.goto(base + '/', { waitUntil: 'networkidle' });
await revealPage(desktop);
await desktop.screenshot({ path: 'qa/evidence/en-home-desktop-1440.png', fullPage: true });
await desktop.goto(base + '/ar/', { waitUntil: 'networkidle' });
await revealPage(desktop);
await desktop.screenshot({ path: 'qa/evidence/ar-home-desktop-1440.png', fullPage: true });
await desktop.goto(base + '/contact.html', { waitUntil: 'networkidle' });
await revealPage(desktop);
await desktop.screenshot({ path: 'qa/evidence/en-contact-desktop-1440.png', fullPage: true });
await desktop.locator('.contact-grid').scrollIntoViewIfNeeded();
await desktop.waitForTimeout(500);
await desktop.locator('.contact-grid').screenshot({ path: 'qa/evidence/contact-location-desktop-1440.png' });
await desktop.goto(base + '/', { waitUntil: 'networkidle' });
await desktop.locator('#how').scrollIntoViewIfNeeded();
await desktop.waitForTimeout(500);
await desktop.locator('#how').screenshot({ path: 'qa/evidence/en-how-it-works-desktop-1440.png' });

for (const route of routes) {
  await desktop.goto(base + route, { waitUntil: 'networkidle' });
  await revealPage(desktop);
  const safeRoute = route.replaceAll('/', '-').replace('.html', '') || '-home';
  await desktop.screenshot({ path: `qa/evidence/desktop${safeRoute}-1440.png`, fullPage: true });
}

await desktop.goto(base + '/contact.html', { waitUntil: 'networkidle' });
if (await desktop.locator('form:not([data-assistant-form])').count()) {
  failures.push('Contact or document form is still exposed without a submission workflow');
}
if (await desktop.locator('iframe, .hours, a[href^="tel:"], a[href^="mailto:"], a[href*="maps"]').count()) {
  failures.push('Contact page exposes unverified directions, hours or contact controls');
}
if (await desktop.locator('[data-open-assistant]').count() !== 1) {
  failures.push('Contact page is missing its general-information assistant action');
}
const contactAssistantAction = desktop.locator('.contact-info [data-open-assistant]');
if (await desktop.locator('.assistant-launcher').isVisible()) {
  failures.push('Contact page shows a duplicate floating assistant launcher');
}
await contactAssistantAction.click();
if (!(await desktop.locator('.assistant-panel').isVisible())) {
  failures.push('Contact page assistant action did not open the assistant');
}
await desktop.locator('.assistant-close').click();
if (!(await contactAssistantAction.evaluate((button) => button === document.activeElement))) {
  failures.push('Contact page assistant did not return focus to its open button');
}

await page.goto(base + '/', { waitUntil: 'networkidle' });
await page.locator('#how').scrollIntoViewIfNeeded();
await page.waitForTimeout(500);
await page.locator('#how').screenshot({ path: 'qa/evidence/en-how-it-works-mobile-390.png' });
await page.goto(base + '/contact.html', { waitUntil: 'networkidle' });
await page.locator('.contact-grid').scrollIntoViewIfNeeded();
await page.waitForTimeout(500);
await page.locator('.contact-grid').screenshot({ path: 'qa/evidence/contact-location-mobile-390.png' });

await browser.close();

console.log(JSON.stringify({ checked, failures }, null, 2));
if (failures.length) process.exit(1);
