import { BASE_URL_REGEX } from './envConfig.helper.js';

export async function createImportedManualTable(page) {
        // Create imported manual table
        //await page.goto(ADMIN_URL);
        await page.getByRole('link', { name: 'wpDataTables' }).first().waitFor({ state: 'visible' });

        await page.getByRole('link', { name: 'wpDataTables' }).first().click();
        await page.getByRole('link', { name: ' Create a Table' }).click();
        await page.getByText('Create a data table by importing data from a data source. Excel, CSV, Google').click();
        await page.getByRole('button', { name: 'Next ' }).click();
        await page.getByRole('button', { name: 'Browse...' }).click();
        await page.getByRole('searchbox', { name: 'Search media' }).click();
        await page.getByRole('searchbox', { name: 'Search media' }).fill('travel ');
        await page.getByRole('checkbox', { name: /Travel-Agency/ }).click();
        await page.getByRole('button', { name: 'Choose file' }).click();
        await page.getByRole('button', { name: 'Next ' }).click();
        await page.getByRole('button', { name: 'Create the table ' }).click();
        await page.getByText('Open in standard editor').click();
        await page.locator('#wdt-table-title-edit').click();
        await page.locator('#wdt-table-title-edit').press('ArrowRight');
        await page.locator('#wdt-table-title-edit').press('ArrowRight');
        await page.locator('#wdt-table-title-edit').press('ArrowRight');
        await page.locator('#wdt-table-title-edit').fill('Imported manual table');
        await page.locator('#wdt-tour-actions').getByRole('button', { name: ' Save Changes' }).click();

        // Get shortcode and create a page with it
        const shortcodeText = await page.locator('#wdt-table-shortcode-id').textContent();
        const shortcode = shortcodeText.match(/\[wpdatatable id=\d+\]/)[0]; // Extract shortcode with number

        await page.getByRole('link', { name: 'Pages', exact: true }).click();
        await page.locator('#wpbody-content').getByRole('link', { name: 'Add Page' }).click();
        await page.getByLabel('Add title').click();
        await page.getByLabel('Add title').fill('Imported manual table');

        await page.locator('#content_ifr').contentFrame().getByRole('paragraph').click();
        await page.locator('#content_ifr').contentFrame().locator('#tinymce').fill(shortcode);
        await page.getByRole('button', { name: 'Publish', exact: true }).click();

        await page.getByRole('link', { name: BASE_URL_REGEX }).waitFor({ state: 'visible', timeout: 10000 });
        const pageLink = await page.getByRole('link', { name: BASE_URL_REGEX }).getAttribute('href');
        await page.goto(pageLink); // Go to the full URL

    }