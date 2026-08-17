import { test, expect } from '@playwright/test';

test('EPAM: Services -> Explore Our Client Work -> Client Work page', async ({ page }) => {
  await page.goto('/');

  // EPAM site may show cookie/privacy banner depending on region.
  const acceptCookies = page.getByRole('button', { name: /accept|agree/i });
  if (await acceptCookies.isVisible().catch(() => false)) {
    await acceptCookies.click();
  }

  // Select "Services" from the header menu
  await page.getByRole('link', { name: /^services$/i }).click();

  // Click the "Explore Our Client Work" link
  await page.getByRole('link', { name: /explore our client work/i }).click();

  // Verify that the "Client Work" text is visible on the page
  await expect(page.getByText('Client Work', { exact: false })).toBeVisible();
});
