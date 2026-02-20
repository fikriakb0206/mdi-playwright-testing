const { test, expect } = require('@playwright/test');

test('Validate Youtube Title', async ({ page }) => {
    // Go to YouTube
    await page.goto('https://www.youtube.com/');

    // Search by keyword
    const searchBox = page.getByRole('combobox', { name: 'Search' });
    await searchBox.click();
    await searchBox.fill('cypress by testers talk');
    await expect(searchBox).toBeEnabled();
    await page.getByRole('button', { name: 'Search', exact: true }).click();

    // Wait for results to load
    await page.waitForTimeout(2000);

    // Click on playlist
    await page.getByRole('link', { name: 'Cypress by Testers Talk☑️' }).click();

    // Validate title
    await expect(page).toHaveTitle('Cypress Tutorial Full Course | Cypress Automation | Learn Cypress in 5 Hrs - YouTube');
});