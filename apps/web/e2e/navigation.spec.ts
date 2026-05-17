import { test, expect } from '@playwright/test';

const PAGES = [
  { path: '/', title: /tizimla/i },
  { path: '/work', title: /ishlar|work|работы/i },
  { path: '/services', title: /xizmatlar|services|услуги/i },
  { path: '/studio', title: /studiya|studio|студия/i },
  { path: '/contact', title: /bog'lanish|contact|контакт/i },
  { path: '/journal', title: /jurnal|journal/i },
];

test.describe('Page navigation smoke tests', () => {
  for (const { path, title } of PAGES) {
    test(`${path} loads without error`, async ({ page }) => {
      const response = await page.goto(path);
      // Accept 200 or redirect (3xx resolves to 200 on final page)
      expect(response?.status()).toBeLessThan(400);
      await expect(page).not.toHaveTitle(/error|500/i);
      await expect(page.locator('h1').first()).toBeVisible({ timeout: 10_000 });
    });
  }

  test('404 page renders for unknown route', async ({ page }) => {
    const response = await page.goto('/this-route-does-not-exist-xyzabc');
    // Next.js renders 404 with status 404
    await expect(page.getByText(/404|topilmadi|not found/i).first()).toBeVisible({ timeout: 5000 });
  });

  test('OG image endpoint responds', async ({ page }) => {
    const response = await page.goto('/og?title=Test&eyebrow=Smoke');
    expect(response?.status()).toBe(200);
    expect(response?.headers()['content-type']).toContain('image/png');
  });
});
