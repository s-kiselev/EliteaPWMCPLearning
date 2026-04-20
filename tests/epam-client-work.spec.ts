import { test, expect } from '@playwright/test';

test('EPAM - Services -> Explore Our Client Work -> Client Work visible', async ({ page, browser }) => {
  // Navigate to EPAM
  await page.goto('https://www.epam.com/');

  // Try to click Services from header; use multiple strategies for resilience
  const servicesByRole = page.getByRole('link', { name: /Services/i }).first();
  if (await servicesByRole.count() > 0) {
    await servicesByRole.click();
  } else {
    const header = page.locator('header');
    const servicesInHeader = header.locator('text=Services').first();
    if (await servicesInHeader.count() > 0) {
      await servicesInHeader.click();
    } else {
      throw new Error('Services link not found');
    }
  }

  await page.waitForLoadState('networkidle');

  // Click "Explore Our Client Work"
  let explore = page.getByRole('link', { name: /Explore Our Client Work/i }).first();
  if (await explore.count() === 0) {
    explore = page.locator('text=Explore Our Client Work').first();
    if (await explore.count() === 0) {
      explore = page.getByRole('link', { name: /Client Work/i }).first();
      if (await explore.count() === 0) {
        throw new Error('Explore Our Client Work link not found');
      }
    }
  }

  await explore.click();
  await page.waitForLoadState('networkidle');

  // Verify that "Client Work" text is visible
  const clientWork = page.locator('text=Client Work');
  await expect(clientWork.first()).toBeVisible({ timeout: 10000 });

  // Close browser explicitly
  await browser.close();
});