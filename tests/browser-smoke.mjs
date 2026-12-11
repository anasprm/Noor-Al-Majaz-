import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

const base = 'http://127.0.0.1:4173';
const routes = ['/', '/services.html', '/about.html', '/contact.html', '/ar/', '/ar/services.html', '/ar/about.html', '/ar/contact.html', '/404.html'];
const widths = [320, 360, 390, 430, 600, 768, 1024, 1280, 1440, 1920];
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
  if (!response || response.status() >= 400) failures.push(`${route}: HTTP ${response?.status()}`);
  const data = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    title: document.title,
    h1: document.querySelector('h1')?.textContent?.trim() || '',
    dir: document.documentElement.dir,
  }));
  if (data.scrollWidth > data.clientWidth + 1) failures.push(`${route}: horizontal overflow ${data.scrollWidth}/${data.clientWidth}`);
  if (consoleErrors.length) failures.push(`${route}: console errors ${consoleErrors.join(' | ')}`);
  if (failedRequests.length) failures.push(`${route}: failed requests ${failedRequests.join(' | ')}`);
  checked.push({ route, status: response?.status(), ...data });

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

const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await desktop.goto(base + '/', { waitUntil: 'networkidle' });
await desktop.screenshot({ path: 'qa/evidence/en-home-desktop-1440.png', fullPage: true });
await desktop.goto(base + '/ar/', { waitUntil: 'networkidle' });
await desktop.screenshot({ path: 'qa/evidence/ar-home-desktop-1440.png', fullPage: true });
await desktop.goto(base + '/contact.html', { waitUntil: 'networkidle' });
await desktop.screenshot({ path: 'qa/evidence/en-contact-desktop-1440.png', fullPage: true });

await browser.close();

console.log(JSON.stringify({ checked, failures }, null, 2));
if (failures.length) process.exit(1);
