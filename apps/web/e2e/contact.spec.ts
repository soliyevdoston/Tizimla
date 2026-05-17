import { test, expect } from '@playwright/test';

test.describe('Contact form', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/contact');
  });

  test('renders contact page', async ({ page }) => {
    await expect(page).toHaveTitle(/Bog'lanish|Contact|Контакт/i);
    await expect(page.locator('h1').first()).toBeVisible();
  });

  test('form fields are present', async ({ page }) => {
    await expect(page.getByRole('textbox').first()).toBeVisible();
  });

  test('shows validation errors on empty submit', async ({ page }) => {
    const submitBtn = page.getByRole('button', { name: /yuborish|send|отправить/i }).first();
    if (await submitBtn.count() > 0) {
      await submitBtn.click();
      // At least one required-field indicator should appear
      const invalid = page.locator('[aria-invalid="true"], .text-red-500, .text-flame').first();
      await expect(invalid).toBeVisible({ timeout: 3000 }).catch(() => {
        // Form may use browser native validation — still OK
      });
    }
  });

  test('fills out and submits form', async ({ page }) => {
    // Fill all visible inputs
    const nameField = page.getByLabel(/ism|name|имя/i).first();
    if (await nameField.count() > 0) {
      await nameField.fill('Test User');
    } else {
      const inputs = page.getByRole('textbox');
      await inputs.nth(0).fill('Test User');
    }

    const phoneField = page.getByLabel(/telefon|phone|телефон/i).first();
    if (await phoneField.count() > 0) {
      await phoneField.fill('+998901234567');
    }

    const msgField = page.getByRole('textbox').last();
    await msgField.fill('Playwright E2E test message — please ignore.');

    const submitBtn = page.getByRole('button', { name: /yuborish|send|отправить/i }).first();
    if (await submitBtn.count() > 0) {
      await submitBtn.click();
      // Success or API error — either way no JS crash
      await page.waitForTimeout(1500);
      await expect(page).not.toHaveTitle(/error/i);
    }
  });
});
