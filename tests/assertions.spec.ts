
import { test, expect } from '@playwright/test';

test('E-commerce product search - Web first assertions', async ({ page }) => {

    // STEP 1: Open the application
    await page.goto('/');

    // STEP 2: Verify search box is visible
    const searchBox = page.locator('#small-searchterms');

    await expect(searchBox).toBeVisible();

    // STEP 3: Enter product name
    await searchBox.fill('computer');

    // STEP 4: Verify entered value
    await expect(searchBox).toHaveValue('computer');

    // STEP 5: Click Search button
    await page.getByRole('button', { name: 'Search' }).click();

    // STEP 6: Verify navigation URL
    await expect(page).toHaveURL(/search\?q=computer/i);

    // STEP 7: Verify search heading
    await expect(page.locator('h1')).toHaveText('Search');

    // STEP 8: Verify product results are visible
    await expect(page.locator('.product-item').first()).toBeVisible();

});
