
import { test, expect } from '@playwright/test';

test('Verify multiple homepage elements using soft assertions', async ({ page }) => {

    // STEP 1: Open application
    await page.goto('/');

    // STEP 2: Soft assertion - Logo visibility
    await expect.soft(page.getByRole('img', { name: 'Tricentis Demo Web Shop' })).toBeVisible();

    // STEP 3: Soft assertion - Search box visibility
    await expect.soft(page.locator('#small-searchterms')).toBeVisible();

    // STEP 4: Soft assertion - Search button visibility
    await expect.soft(
        page.getByRole('button', { name: 'Search' })
    ).toBeVisible();

    // STEP 5: Soft assertion - Homepage URL
    await expect.soft(page).toHaveURL('/');

    // STEP 6: Continue executing another action
    await page.locator('#small-searchterms').fill('computer');

    // STEP 7: Verify input value
    await expect(page.locator('#small-searchterms'))
        .toHaveValue('computer');

    console.log('Homepage soft assertion test completed');

});
