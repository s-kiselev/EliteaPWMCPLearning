import { test, expect } from '@playwright/test';

test('Navigate to EPAM and verify Client Work page', async ({ page }) => {
  // 1. Navigate to EPAM
  await page.goto('https://www.epam.com/');
  await page.waitForLoadState('networkidle');

  // 2. Select Services from header menu
  const services = page.locator('a:has-text("Services"), text=Services');
  await expect(services.first()).toBeVisible({ timeout: 10000 });
  await services.first().click();
  await page.waitForLoadState('networkidle');

  // 3. Click the Explore Our Client Work link
  const explore = page.locator('a:has-text("Explore Our Client Work"), text=Explore Our Client Work');
  await expect(explore.first()).toBeVisible({ timeout: 10000 });
  await explore.first().click();
  await page.waitForLoadState('networkidle');

  // 4. Verify that the "Client Work" text is visible on the page
  const clientWork = page.locator('text=Client Work');
  await expect(clientWork.first()).toBeVisible({ timeout: 10000 });
});