import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

const base = 'http://127.0.0.1:4173';
const routes = ['/', '/services.html', '/about.html', '/contact.html', '/ar/', '/ar/services.html', '/ar/about.html', '/ar/contact.html', '/404.html', '/definitely-missing'];
const widths = [320, 360, 375, 390, 430, 600, 768, 1024, 1280, 1440, 1920];
await mkdir('qa/evidence', { recursive: true });
const browser = await chromium.launch({ headless: true, executablePath: '/snap/bin/chromium', args: ['--no-sandbox'] });
const failures = [];
const checked = [];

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
    h1: document.querySelector('h1')?.textContent?.trim() || '',
    dir: document.documentElement.dir,
  }));
  if ((await page.locator('[data-assistant]').count()) !== 1) {
    failures.push(`${route}: AI assistant widget is missing`);
  }
  if (data.scrollWidth > data.clientWidth + 1) failures.push(`${route}: horizontal overflow ${data.scrollWidth}/${data.clientWidth}`);
  if (consoleErrors.length && route !== '/definitely-missing') failures.push(`${route}: console errors ${consoleErrors.join(' | ')}`);
  if (failedRequests.length) failures.push(`${route}: failed requests ${failedRequests.join(' | ')}`);
  checked.push({ route, status: response?.status(), ...data });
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
  for (const route of ['/', '/services.html', '/contact.html', '/ar/', '/ar/services.html', '/ar/contact.html']) {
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
await page.goto(base + '/ar/', { waitUntil: 'networkidle' });
const arDir = await page.evaluate(() => document.documentElement.dir);
if (arDir !== 'rtl') failures.push('Arabic document dir is not rtl');
await page.screenshot({ path: 'qa/evidence/ar-home-mobile-390.png', fullPage: true });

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
  await route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify({ reply: 'General guidance reply.' }),
  });
});
await assistantPage.goto(base + '/', { waitUntil: 'networkidle' });
const assistantLauncher = assistantPage.locator('.assistant-launcher');
await assistantLauncher.click();
if (await assistantLauncher.getAttribute('aria-expanded') !== 'true') {
  failures.push('AI assistant did not open');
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
await assistantPage.fill('#assistant-question', 'trigger temporary error');
await assistantPage.click('.assistant-send');
await assistantPage.waitForFunction(
  () => document.querySelectorAll('.assistant-message-assistant').length === 2,
);
if (!(await assistantPage.locator('.assistant-message-assistant').last().textContent()).includes('temporarily unavailable')) {
  failures.push('AI assistant did not display the unavailable message');
}
if (chatRequests[0]?.language !== 'en' || chatRequests[0]?.messages[0]?.role !== 'user') {
  failures.push('AI assistant sent an unexpected chat request');
}
if (await assistantPage.locator('[data-assistant] a[href*="wa.me"]').count()) {
  failures.push('AI assistant contains an unconfirmed WhatsApp handoff');
}
await assistantPage.close();

const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await desktop.goto(base + '/', { waitUntil: 'networkidle' });
await desktop.screenshot({ path: 'qa/evidence/en-home-desktop-1440.png', fullPage: true });
await desktop.goto(base + '/ar/', { waitUntil: 'networkidle' });
await desktop.screenshot({ path: 'qa/evidence/ar-home-desktop-1440.png', fullPage: true });
await desktop.goto(base + '/contact.html', { waitUntil: 'networkidle' });
await desktop.screenshot({ path: 'qa/evidence/en-contact-desktop-1440.png', fullPage: true });

for (const route of routes) {
  await desktop.goto(base + route, { waitUntil: 'networkidle' });
  const safeRoute = route.replaceAll('/', '-').replace('.html', '') || '-home';
  await desktop.screenshot({ path: `qa/evidence/desktop${safeRoute}-1440.png`, fullPage: true });
}

await desktop.goto(base + '/contact.html', { waitUntil: 'networkidle' });
await desktop.fill('input[name="name"]', 'Test Visitor');
await desktop.fill('input[name="phone"]', '+971501234567');
await desktop.selectOption('select[name="service"]', { index: 1 });
await desktop.click('#quote-form button[type="submit"]');
const contactResult = await desktop.locator('[data-contact-result]').isVisible();
if (!contactResult) failures.push('Contact form did not provide an honest unavailable-channel result');
const waLinks = await desktop.evaluate(() => [...document.querySelectorAll('a[href*="wa.me"]')].length);
if (waLinks) failures.push(`Contact page contains ${waLinks} unverified WhatsApp links`);

await browser.close();

console.log(JSON.stringify({ checked, failures }, null, 2));
if (failures.length) process.exit(1);
