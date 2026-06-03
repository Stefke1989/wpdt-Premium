const BASE_URL = process.env.BASE_URL || 'http://localhost:8080';
const ADMIN_URL = `${BASE_URL}/wp-admin/`;
const BASE_URL_REGEX = new RegExp(BASE_URL.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));

export async function createWooTable(page) {

        // Create WooCommerce table
        await page.goto(ADMIN_URL);
        await page.getByRole('link', { name: 'wpDataTables' }).first().click();
        await page.getByRole('link', { name: ' Create a Table' }).click();
        await page.getByText('Build a WooCommerce Table. Create a detailed WooCommerce product table with').click();
        await page.getByRole('button', { name: 'Next ' }).click();
        await page.getByRole('combobox', { name: 'All', exact: true }).click();
        await page.getByRole('option', { name: ' Published' }).click();
        await page.locator('#wdt-constructor-wp-woo-table-name').click();
        await page.locator('#wdt-constructor-wp-woo-table-name').fill('Test Woo table');
        await page.getByRole('button', { name: 'Next ' }).click();
        await page.getByRole('button', { name: 'Create the table' }).click();

        // Get shortcode and create a page with it
        const shortcodeText = await page.locator('#wdt-table-shortcode-id').textContent();
        const shortcode = shortcodeText.match(/\[wpdatatable id=\d+\]/)[0]; // Extract shortcode with number

        await page.getByRole('link', { name: 'Pages', exact: true }).click();
        await page.locator('#wpbody-content').getByRole('link', { name: 'Add Page' }).click();
        await page.getByLabel('Add title').click();
        await page.getByLabel('Add title').fill('Woo table');

        await page.locator('#content_ifr').contentFrame().getByRole('paragraph').click();
        await page.locator('#content_ifr').contentFrame().locator('#tinymce').fill(shortcode);
        await page.getByRole('button', { name: 'Publish', exact: true }).click();

        await page.getByRole('link', { name: BASE_URL_REGEX }).waitFor({ state: 'visible', timeout: 10000 });
        const pageLink = await page.getByRole('link', { name: BASE_URL_REGEX }).getAttribute('href');
        await page.goto(pageLink); // Go to the full URL
    }