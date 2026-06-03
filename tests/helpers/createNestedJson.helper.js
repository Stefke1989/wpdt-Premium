const BASE_URL = process.env.BASE_URL || 'http://localhost:8080';
const ADMIN_URL = `${BASE_URL}/wp-admin/`;
const BASE_URL_REGEX = new RegExp(BASE_URL.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));

export async function createNestedJsonTable(page) {
        
        await page.goto(ADMIN_URL);
        await page.getByRole('link', { name: 'wpDataTables' }).first().click();
        await page.getByRole('link', { name: ' Create a Table' }).click();
        await page.getByText('Create a data table linked to an existing data source. Excel, CSV, Google').click();
        await page.getByRole('button', { name: 'Next ' }).click();
        await page.locator('#wdt-table-title-edit').click();
        await page.locator('#wdt-table-title-edit').dblclick();
        await page.locator('#wdt-table-title-edit').fill('Test Nested JSON table');
        await page.getByRole('combobox', { name: 'Select a data source type' }).click();
        await page.locator('#bs-select-1-7').click();
        await page.getByRole('textbox', { name: 'Insert or paste JSON URL' }).click();
        await page.getByRole('textbox', { name: 'Insert or paste JSON URL' }).fill('http://swapi.dev/api/people/');
        await page.getByRole('button', { name: 'Get JSON roots' }).click();
        await page.getByRole('button', { name: ' Save Changes' }).click();


        // Get shortcode and create a page with it
        const shortcodeText = await page.locator('#wdt-table-shortcode-id').textContent();
        const shortcode = shortcodeText.match(/\[wpdatatable id=\d+\]/)[0]; // Extract shortcode with number

        await page.getByRole('link', { name: 'Pages', exact: true }).click();
        await page.locator('#wpbody-content').getByRole('link', { name: 'Add Page' }).click();
        await page.getByLabel('Add title').click();
        await page.getByLabel('Add title').fill('JSON table');

        await page.locator('#content_ifr').contentFrame().getByRole('paragraph').click();
        await page.locator('#content_ifr').contentFrame().locator('#tinymce').fill(shortcode);
        await page.getByRole('button', { name: 'Publish', exact: true }).click();

        await page.getByRole('link', { name: BASE_URL_REGEX }).waitFor({ state: 'visible', timeout: 10000 });
        const pageLink = await page.getByRole('link', { name: BASE_URL_REGEX }).getAttribute('href');
        await page.goto(pageLink); // Go to the full URL
    }