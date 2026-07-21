import { BASE_URL_REGEX } from './envConfig.helper.js';

export async function createSQLQueryTable(page) {

        await page.getByRole('link', { name: 'wpDataTables' }).first().click();
        await page.getByRole('link', { name: ' Create a Table' }).click();
        await page.getByRole('heading', { name: 'Create a data table linked to an existing data source.' }).click();
        await page.getByRole('button', { name: 'Next ' }).click();
        await page.getByRole('combobox', { name: 'Select a data source type' }).click();
        await page.locator('#bs-select-1-1').click();
        await page.getByText('/** * Here you can insert custom SQL query */').click();
        await page.locator('#wdt-mysql-query').getByRole('textbox').fill('select * from wp_posts');
        await page.locator('#wdt-table-title-edit').click();
        await page.locator('#wdt-table-title-edit').fill('Test SQL query table');
        await page.locator('#wdt-tour-actions').getByRole('button', { name: ' Save Changes' }).click();

        // Get shortcode and create a page with it
        const shortcodeText = await page.locator('#wdt-table-shortcode-id').textContent();
        const shortcode = shortcodeText.match(/\[wpdatatable id=\d+\]/)[0]; // Extract shortcode with number

        await page.getByRole('link', { name: 'Pages', exact: true }).click();
        await page.locator('#wpbody-content').getByRole('link', { name: 'Add Page' }).click();
        await page.getByLabel('Add title').click();
        await page.getByLabel('Add title').fill('SQL query table');

        await page.locator('#content_ifr').contentFrame().getByRole('paragraph').click();
        await page.locator('#content_ifr').contentFrame().locator('#tinymce').fill(shortcode);
        await page.getByRole('button', { name: 'Publish', exact: true }).click();

        await page.getByRole('link', { name: BASE_URL_REGEX }).waitFor({ state: 'visible', timeout: 10000 });
        const pageLink = await page.getByRole('link', { name: BASE_URL_REGEX }).getAttribute('href');
        await page.goto(pageLink); // Go to the full URL


    }