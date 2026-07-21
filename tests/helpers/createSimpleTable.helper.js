import { BASE_URL_REGEX } from './envConfig.helper.js';

export async function createSimpleTable(page) {
    await page.getByRole('link', { name: 'wpDataTables' }).first().click();

    // Check if there is an update    
    const updateModal = page.getByText(/Update version: /);
    if (await updateModal.isVisible()) {
        await page.locator('#wdt-update-modal span i').click();
    }

    await page.getByRole('link', { name: 'Create a Table', exact: true }).click();
    await page.getByRole('heading', { name: 'Create a simple table from' }).click();
    await page.getByRole('button', { name: 'Next ' }).click();
    await page.locator('#wdt-constructor-simple-table-name').dblclick();
    await page.locator('#wdt-constructor-simple-table-name').dblclick();
    await page.locator('#wdt-constructor-simple-table-name').dblclick();
    await page.locator('#wdt-constructor-simple-table-name').fill('Test lite');
    await page.getByRole('button', { name: 'Generate table' }).click();
    await page.locator('td').first().click();
    await page.locator('#wpdt-table-editor').getByRole('textbox').fill('aaa');
    await page.getByRole('cell', { name: 'B' }).locator('div').click();
    await page.getByRole('button', { name: '' }).click();
    await page.locator('.pcr-swatches > button:nth-child(2)').click();
    await page.getByLabel('save and close').click();
    await page.getByRole('button', { name: ' Save Changes' }).click();

    const shortcodeText = await page.locator('#wdt-table-shortcode-id').textContent();
    const shortcode = shortcodeText.match(/\[wpdatatable id=\d+\]/)[0]; // Uhvati shortcode sa brojem

    await page.getByRole('link', { name: 'Pages', exact: true }).click();
    await page.locator('#wpbody-content').getByRole('link', { name: 'Add Page' }).click();
    await page.getByLabel('Add title').click();
    await page.getByLabel('Add title').fill('Simple table');

    await page.locator('#content_ifr').contentFrame().getByRole('paragraph').click();
    await page.locator('#content_ifr').contentFrame().locator('#tinymce').fill(shortcode);
    await page.getByRole('button', { name: 'Publish', exact: true }).click();

    await page.getByRole('link', { name: BASE_URL_REGEX }).waitFor({ state: 'visible', timeout: 10000 });
    const pageLink = await page.getByRole('link', { name: BASE_URL_REGEX }).getAttribute('href');
    await page.goto(pageLink); // Idi na ceo URL

}