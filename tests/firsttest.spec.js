// include playwright module
const {test, expect} = require('@playwright/test');

// write a test
test('Validate Youtube Title', async({page}) =>{
    // go to url
    await page.goto ('https://www.youtube.com/')

    // search by keyword
    await page.getByRole('combobox', { name: 'Search' }).click();
    await page.getByRole('combobox', { name: 'Search' }).fill('cypress by testers talk');
    await expect (page.getByRole('combobox', { name: 'Search' })).toBeEnabled();
    await page.getByRole('button', { name: 'Search', exact: true }).click();

    await page.waitForTimeout (5000);

    // click on playlist
    await page.getByRole('link', { name: 'Cypress by Testers Talk☑️' }).click();

    // validate title
    await expect (page).toHaveTitle('Cypress Tutorial Full Course | Cypress Automation | Learn Cypress in 5 Hrs - YouTube');
})