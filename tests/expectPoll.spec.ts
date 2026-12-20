
import { test, expect } from '@playwright/test';

test('Verify product results using expect.poll', async ({ page }) => {

    // STEP 1: Open application
    await page.goto('/');

    // STEP 2: Enter product name
    await page.locator('#small-searchterms').fill('computer');

    // STEP 3: Click Search
    await page.getByRole('button', { name: 'Search' }).click();

    // STEP 4: Verify navigation
    await expect(page).toHaveURL(/search\?q=computer/i);

    // STEP 5: Poll until product results are available
    await expect.poll(
        async () => {
            return await page.locator('.product-item').count();
        },
        {
            message: 'Waiting for product results to load',
            timeout: 15000,
            intervals: [500, 1000, 2000]
        }
    ).toBeGreaterThan(0);

    // STEP 6: Verify first product is visible
    await expect(page.locator('.product-item').first()).toBeVisible();

    console.log('Product results successfully loaded');

});