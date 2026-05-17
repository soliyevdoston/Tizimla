import { test, expect } from '@playwright/test';

test.describe('Journal', () => {
  test('renders journal page', async ({ page }) => {
    await page.goto('/journal');
    await expect(page.locator('h1').first()).toBeVisible();
  });

  test('shows posts or coming-soon state', async ({ page }) => {
    await page.goto('/journal');
    // Either a grid of post cards OR the coming-soon block
    const hasCards = await page.locator('a[href*="/journal/"]').count();
    const hasComingSoon = await page.getByText(/tez orada|coming soon|скоро/i).count();
    expect(hasCards + hasComingSoon).toBeGreaterThan(0);
  });

  test('navigates to a post if one exists', async ({ page }) => {
    await page.goto('/journal');
    const postLinks = page.locator('a[href*="/journal/"]');
    if (await postLinks.count() > 0) {
      const href = await postLinks.first().getAttribute('href');
      await postLinks.first().click();
      await expect(page.locator('article h1').first()).toBeVisible();
      await expect(page.getByText(/min o'qish|min read|мин чтения/i)).toBeVisible();
    }
  });

  test('back link returns to journal', async ({ page }) => {
    await page.goto('/journal');
    const postLinks = page.locator('a[href*="/journal/"]');
    if (await postLinks.count() > 0) {
      await postLinks.first().click();
      const backLink = page.getByRole('link', { name: /← jurnal|← journal/i });
      if (await backLink.count() > 0) {
        await backLink.click();
        await expect(page).toHaveURL(/\/journal$/);
      }
    }
  });
});
