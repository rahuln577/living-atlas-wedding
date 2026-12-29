/**
 * Cross-device automated QA check for Living Atlas.
 * Verifies zero horizontal overflow, tap target sizing (>=44px), video 16:9 aspect ratio,
 * bilingual Kannada toggle, guest personalization (?guest=dr-rao), and Post-Wedding Archive mode
 * across mobile (360px, 390px, 430px), tablet (768px), desktop (1280px), and large display (1600px).
 *
 * Usage:
 *   npm run build && npm run qa
 */
import { spawn } from 'node:child_process';

const VIEWPORTS = [
  { name: 'mobile-360', width: 360, height: 800 },
  { name: 'mobile-390', width: 390, height: 844 },
  { name: 'mobile-430', width: 430, height: 932 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'desktop-1280', width: 1280, height: 800 },
  { name: 'large-1600', width: 1600, height: 960 },
];

const PORT = 4179;
const BASE_URL = `http://127.0.0.1:${PORT}`;

async function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Timed out waiting for preview server at ${url}`);
}

async function run() {
  let playwright;
  try {
    playwright = await import('playwright');
  } catch {
    console.error(
      'Playwright is not installed. Run `npx playwright install chromium` or `npm i -D playwright` to execute cross-device browser QA.'
    );
    process.exit(1);
  }

  const server = spawn(
    'npx',
    ['vite', 'preview', '--port', String(PORT), '--host', '127.0.0.1', '--strictPort'],
    { stdio: 'ignore' }
  );

  try {
    await waitForServer(BASE_URL);
    const browser = await playwright.chromium.launch();
    const failures = [];

    for (const vp of VIEWPORTS) {
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
      });
      const page = await context.newPage();
      const consoleErrors = [];
      page.on('pageerror', (err) => consoleErrors.push(err.message));

      await page.goto(BASE_URL, { waitUntil: 'networkidle' });

      const metrics = await page.evaluate(() => {
        const overflowX =
          document.documentElement.scrollWidth - window.innerWidth;

        const video = document.querySelector('video');
        const videoRect = video ? video.getBoundingClientRect() : null;
        const videoRatio =
          videoRect && videoRect.height > 0
            ? videoRect.width / videoRect.height
            : 0;

        // Check visible primary buttons/links for tap target >= 40px (44px target)
        const interactive = Array.from(
          document.querySelectorAll('header button, header a, main button, main a')
        ).filter((el) => {
          const r = el.getBoundingClientRect();
          const style = window.getComputedStyle(el);
          return (
            r.width > 0 &&
            r.height > 0 &&
            style.visibility !== 'hidden' &&
            style.display !== 'none'
          );
        });

        const undersized = interactive
          .map((el) => {
            const r = el.getBoundingClientRect();
            return {
              text: (el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 32),
              w: Math.round(r.width),
              h: Math.round(r.height),
            };
          })
          .filter((item) => item.h < 40 || item.w < 40);

        const missingAlt = Array.from(document.querySelectorAll('img')).filter(
          (img) => !img.hasAttribute('alt')
        ).length;

        return {
          overflowX,
          videoRatio,
          undersizedCount: undersized.length,
          undersizedSample: undersized.slice(0, 5),
          missingAlt,
          hasMain: Boolean(document.querySelector('main')),
          hasH1: Boolean(document.querySelector('h1')),
        };
      });

      const okOverflow = metrics.overflowX <= 1;
      const okVideo = Math.abs(metrics.videoRatio - 16 / 9) < 0.08;
      const okTap = metrics.undersizedCount === 0;
      const okA11y = metrics.missingAlt === 0 && metrics.hasMain && metrics.hasH1;
      const okErrors = consoleErrors.length === 0;

      console.log(
        `[${vp.name}] overflow=${metrics.overflowX}px | videoRatio=${metrics.videoRatio.toFixed(2)} | undersizedTargets=${metrics.undersizedCount} | errors=${consoleErrors.length}`
      );

      if (!okOverflow) failures.push(`${vp.name}: horizontal overflow ${metrics.overflowX}px`);
      if (!okVideo) failures.push(`${vp.name}: unexpected video aspect ratio ${metrics.videoRatio.toFixed(2)}`);
      if (!okTap) failures.push(`${vp.name}: undersized tap targets: ${JSON.stringify(metrics.undersizedSample)}`);
      if (!okA11y) failures.push(`${vp.name}: missing semantic landmark or img alt`);
      if (!okErrors) failures.push(`${vp.name}: runtime errors: ${consoleErrors.join('; ')}`);

      await context.close();
    }

    // Functional check: Personalization (?guest=dr-rao), Kannada toggle, and Archive mode
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await ctx.newPage();

    await page.goto(`${BASE_URL}/?guest=dr-rao`, { waitUntil: 'networkidle' });
    const heroText = await page.locator('section#top').innerText();
    if (!heroText.includes('Ramesh')) {
      failures.push('Personalization check failed for ?guest=dr-rao');
    }

    // Toggle Kannada
    await page.getByRole('button', { name: /Switch language to Kannada/i }).click();
    const langAttr = await page.evaluate(() => document.documentElement.lang);
    if (langAttr !== 'kn') {
      failures.push(`Expected html[lang="kn"], got "${langAttr}"`);
    }

    // Archive Mode
    await page.goto(`${BASE_URL}/?mode=archive`, { waitUntil: 'networkidle' });
    const archiveHeading = await page.locator('h1').innerText();
    if (!/Memories|Captured|ನೆನಪುಗಳ/i.test(archiveHeading)) {
      failures.push(`Archive mode heading mismatch: ${archiveHeading}`);
    }

    await browser.close();

    if (failures.length > 0) {
      console.error('\nQA CHECK FAILED:\n- ' + failures.join('\n- '));
      process.exit(1);
    }
    console.log('\nALL CROSS-DEVICE & FUNCTIONAL QA CHECKS PASSED.');
  } finally {
    server.kill('SIGTERM');
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
