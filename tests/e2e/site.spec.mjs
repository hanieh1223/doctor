import { test, expect } from '@playwright/test';

const pages = [
  'index.html',
  'about.html',
  'contact.html',
  'doctor1.html',
  'doctor2.html',
  'doctor3.html',
  'doctor4.html',
  'faq.html',
  'gallery.html'
];

test.describe('page smoke checks', () => {
  for (const path of pages) {
    test(`${path} loads without runtime errors`, async ({ page }) => {
      const pageErrors = [];
      page.on('pageerror', error => pageErrors.push(error.message));

      const response = await page.goto('/' + path, { waitUntil: 'domcontentloaded' });
      expect(response && response.ok()).toBeTruthy();
      await expect(page.locator('main h1')).toHaveCount(1);
      await expect(page.locator('main h1')).toBeVisible();
      expect(pageErrors).toEqual([]);
    });
  }
});

test('all pages fit mobile and tablet widths without horizontal overflow', async ({ page }) => {
  for (const width of [390, 768]) {
    await page.setViewportSize({ width, height: 844 });

    for (const path of pages) {
      await page.goto('/' + path, { waitUntil: 'domcontentloaded' });

      const dimensions = await page.evaluate(() => {
        const offenders = Array.from(document.querySelectorAll('body *'))
          .map(element => {
            const rect = element.getBoundingClientRect();
            return {
              tag: element.tagName.toLowerCase(),
              id: element.id,
              className: typeof element.className === 'string' ? element.className : '',
              left: Math.round(rect.left),
              right: Math.round(rect.right),
              width: Math.round(rect.width),
              scrollWidth: element.scrollWidth,
              clientWidth: element.clientWidth
            };
          })
          .filter(element => element.width > 0 && (element.left < -1 || element.right > window.innerWidth + 1))
          .sort((a, b) => b.right - a.right)
          .slice(0, 12);

        return {
          viewport: document.documentElement.clientWidth,
          content: document.documentElement.scrollWidth,
          offenders
        };
      });

      expect(
        dimensions.content,
        `${path} overflows horizontally at ${width}px: ${dimensions.content}px content in ${dimensions.viewport}px viewport. Offenders: ${JSON.stringify(dimensions.offenders)}`
      ).toBeLessThanOrEqual(dimensions.viewport + 1);
    }
  }
});

test('mobile navigation opens, scrolls and closes with Escape', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 240 });
  await page.goto('/', { waitUntil: 'domcontentloaded' });

  const toggle = page.locator('#mobileToggle');
  const navigation = page.locator('#nav');

  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(navigation).toBeVisible();

  const dropdownTrigger = navigation.locator('.hd-drop-trigger');
  await dropdownTrigger.click();
  await expect(dropdownTrigger).toHaveAttribute('aria-expanded', 'true');

  const metrics = await navigation.evaluate(element => ({
    overflowY: getComputedStyle(element).overflowY,
    scrollHeight: element.scrollHeight,
    clientHeight: element.clientHeight
  }));

  expect(metrics.overflowY).toBe('auto');
  expect(metrics.scrollHeight).toBeGreaterThan(metrics.clientHeight);

  await page.keyboard.press('Escape');
  await expect(dropdownTrigger).toHaveAttribute('aria-expanded', 'false');
  await expect(dropdownTrigger).toBeFocused();
  await expect(navigation).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(toggle).toBeFocused();
  await expect(navigation).toBeHidden();
});

test('offscreen homepage and gallery images use deferred loading', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });

  const aboutImage = page.locator('img[src="./image/about.png"]');
  await expect(aboutImage).toHaveAttribute('loading', 'lazy');
  await expect(aboutImage).toHaveAttribute('decoding', 'async');

  await page.goto('/about.html', { waitUntil: 'domcontentloaded' });
  const timelineImages = page.locator('#tl .tl-card img');
  await expect(timelineImages).toHaveCount(3);
  const timelineSources = await timelineImages.evaluateAll(images =>
    images.map(image => image.getAttribute('src'))
  );
  for (const source of timelineSources) {
    expect(source).toContain('auto=format');
    expect(source).not.toContain('fm=jpg');
  }
  for (let index = 0; index < 3; index += 1) {
    await expect(timelineImages.nth(index)).toHaveAttribute('loading', 'lazy');
    await expect(timelineImages.nth(index)).toHaveAttribute('decoding', 'async');
  }

  await page.goto('/gallery.html', { waitUntil: 'domcontentloaded' });
  const galleryImages = page.locator('#gStage img');
  await expect(galleryImages).toHaveCount(10);
  await expect(galleryImages.nth(0)).not.toHaveAttribute('loading', 'lazy');
  await expect(galleryImages.nth(0)).toHaveAttribute('decoding', 'async');
  for (let index = 1; index < 10; index += 1) {
    await expect(galleryImages.nth(index)).toHaveAttribute('loading', 'lazy');
    await expect(galleryImages.nth(index)).toHaveAttribute('decoding', 'async');
  }
});

test('all lazy-loaded images decode asynchronously', async ({ page }) => {
  for (const path of pages) {
    await page.goto('/' + path, { waitUntil: 'domcontentloaded' });
    const images = page.locator('img[loading="lazy"]');

    for (let index = 0; index < await images.count(); index += 1) {
      await expect(images.nth(index)).toHaveAttribute('decoding', 'async');
    }
  }
});

test('sticky header updates when scrolling', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/', { waitUntil: 'domcontentloaded' });

  const header = page.locator('#siteBar');
  await page.evaluate(() => window.scrollTo(0, 300));
  await expect(header).toHaveClass(/stuck/);

  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(header).not.toHaveClass(/stuck/);
});

test('booking submenu supports keyboard dismissal', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/', { waitUntil: 'domcontentloaded' });

  const trigger = page.locator('.hd-drop-trigger');
  const submenu = page.locator('#bookingSubmenu');

  await trigger.click();
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await expect(submenu).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(trigger).toBeFocused();
  await expect(submenu).toBeHidden();
});

test('language changes update direction and accessible control names', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/', { waitUntil: 'domcontentloaded' });

  const languageBox = page.locator('.hd-lang');
  const mobileToggle = page.locator('#mobileToggle');

  await languageBox.locator('.lang-btn.active').click();
  const english = languageBox.locator('.lang-btn[data-lang="en"]');
  await english.click();

  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
  await expect(english).toHaveAttribute('aria-pressed', 'true');
  await expect(mobileToggle).toHaveAttribute('aria-label', 'Open navigation');
  await expect(languageBox).toHaveAttribute('aria-label', 'Change language');

  await languageBox.locator('.lang-btn.active').click();
  const arabic = languageBox.locator('.lang-btn[data-lang="ar"]');
  await arabic.click();

  await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(arabic).toHaveAttribute('aria-pressed', 'true');
  await expect(mobileToggle).toHaveAttribute('aria-label', 'فتح القائمة');
  await expect(languageBox).toHaveAttribute('aria-label', 'تغيير اللغة');
});

test('FAQ accordion responds to reduced-motion preference changes', async ({ page }) => {
  await page.goto('/faq.html', { waitUntil: 'domcontentloaded' });

  const item = page.locator('.fq-item').nth(1);
  const summary = item.locator('summary');
  await expect(item).not.toHaveAttribute('open', '');

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await summary.click();
  await expect(item).toHaveAttribute('open', '');

  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await summary.click();
  await expect(item).not.toHaveAttribute('open', '', { timeout: 2000 });
});

test('about timeline responds to reduced-motion preference changes', async ({ page }) => {
  await page.goto('/about.html', { waitUntil: 'domcontentloaded' });

  const line = page.locator('#tl .tl-line i');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(line).toHaveAttribute('style', /scaleY\(1\)/);

  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(line).not.toHaveAttribute('style', /scaleY\(1\)/);
});

test('FAQ accordion opens and closes', async ({ page }) => {
  await page.goto('/faq.html', { waitUntil: 'domcontentloaded' });

  const item = page.locator('.fq-item').first();
  const summary = item.locator('summary');

  await expect(item).toHaveAttribute('open', '');

  await summary.click();
  await expect(item).not.toHaveAttribute('open', '', { timeout: 2000 });

  await summary.click();
  await expect(item).toHaveAttribute('open', '');
});

test('FAQ stops an active animation when reduced motion is enabled', async ({ page }) => {
  await page.goto('/faq.html', { waitUntil: 'domcontentloaded' });

  const item = page.locator('.fq-item').nth(1);
  const summary = item.locator('summary');

  await summary.click();
  await expect(item).toHaveAttribute('open', '');
  await expect(item).toHaveClass(/is-animating/);

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(item).not.toHaveClass(/is-animating/);

  await summary.click();
  await expect(item).not.toHaveAttribute('open', '');
});

test('gallery controls change the active slide', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/gallery.html', { waitUntil: 'domcontentloaded' });

  const dots = page.locator('#gDots button');
  await expect(dots).toHaveCount(10);
  await expect(dots.nth(0)).toHaveAttribute('aria-current', 'true');

  await page.locator('#gNext').click();
  await expect(dots.nth(1)).toHaveAttribute('aria-current', 'true');
});
