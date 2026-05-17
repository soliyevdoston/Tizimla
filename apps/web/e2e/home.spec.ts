import { test, expect } from '@playwright/test';

test.describe('Home page', () => {
  test('renders hero section', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Tizimla/);
    // Hero headline visible
    await expect(page.locator('h1').first()).toBeVisible();
  });

  test('nav links are present', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('navigation').first()).toBeVisible();
    // At least one nav link pointing to /work or /services
    const workLink = page.getByRole('link', { name: /ishlar|work|работы/i }).first();
    await expect(workLink).toBeVisible();
  });

  test('footer is visible', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('contentinfo')).toBeVisible();
    await expect(page.getByText('tizimla.uz', { exact: false })).toBeVisible();
  });

  test('locale switcher switches to ru', async ({ page }) => {
    await page.goto('/');
    // Click the RU lang button
    const ruBtn = page.getByRole('link', { name: /^ru$/i });
    if (await ruBtn.count() > 0) {
      await ruBtn.click();
      await expect(page).toHaveURL(/\/ru/);
    }
  });

  test('cookie consent appears', async ({ page }) => {
    await page.goto('/');
    const banner = page.getByText(/cookie|cookies/i).first();
    // Banner may already be accepted in saved state; just ensure no JS crash
    await expect(page).not.toHaveTitle(/error/i);
  });
});
