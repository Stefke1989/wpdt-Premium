import fs from 'fs';
import path from 'path';
import { BASE_URL_REGEX } from './envConfig.helper.js';

const GS_SERVICE_ACCOUNT_PATH = process.env.GS_SERVICE_ACCOUNT_PATH || 'tests/fixtures/gs-service-account.json';

export async function createGoogleSheetApi(page) {

    // Configure API key if not already set
    await page.getByRole('link', { name: 'wpDataTables' }).first().click();
    await page.locator('#toplevel_page_wpdatatables-dashboard').getByRole('link', { name: 'Settings' }).click();
    await page.getByRole('tab', { name: 'Google Spreadsheet API' }).click();

    if (!(await page.getByText('Your Google service account:').isVisible())) {
        const keyJson = fs.readFileSync(
            path.join(process.cwd(), GS_SERVICE_ACCOUNT_PATH), 'utf8'
        );
        await page.locator('#wdt-google-sheet-settings').click();
        await page.locator('#wdt-google-sheet-settings').fill(keyJson);
        await page.getByRole('button', { name: 'Validate & Save' }).click();
    }
    // Create google sheet table with publish to web option
    await page.getByRole('link', { name: 'Create a Table', exact: true }).click();
    await page.getByRole('heading', { name: 'Create a data table linked to an existing data source.' }).click();
    await page.getByRole('button', { name: 'Next ' }).click();
    await page.locator('#wdt-table-title-edit').dblclick();
    await page.locator('#wdt-table-title-edit').fill('GS - publish to web');
    await page.getByRole('combobox', { name: 'Select a data source type' }).click();
    await page.locator('#bs-select-1-4').click();
    await page.getByRole('textbox', { name: 'Paste URL or path, or click' }).click();
    await page.getByRole('textbox', { name: 'Paste URL or path, or click' }).fill('https://docs.google.com/spreadsheets/d/1k3G1k-0S1Uh0tx_Dzx5uYdSLFdN5escNhBESgbOV_Ik/edit?usp=sharing');
    await page.getByRole('button', { name: ' Save Changes' }).click();

    // Get shortcode and create a page with it
    const shortcodeText = await page.locator('#wdt-table-shortcode-id').textContent();
    const shortcode = shortcodeText.match(/\[wpdatatable id=\d+\]/)[0];

    await page.getByRole('link', { name: 'Pages', exact: true }).click();
    await page.locator('#wpbody-content').getByRole('link', { name: 'Add Page' }).click();
    await page.getByLabel('Add title').click();
    await page.getByLabel('Add title').fill('GS - publish to web');

    await page.locator('#content_ifr').contentFrame().getByRole('paragraph').click();
    await page.locator('#content_ifr').contentFrame().locator('#tinymce').fill(shortcode);
    await page.getByRole('button', { name: 'Publish', exact: true }).click();

    await page.getByRole('link', { name: BASE_URL_REGEX }).waitFor({ state: 'visible', timeout: 10000 });
    const pageLink = await page.getByRole('link', { name: BASE_URL_REGEX }).getAttribute('href');
    await page.goto(pageLink);

}
