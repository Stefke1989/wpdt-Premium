import { BASE_URL_REGEX } from './envConfig.helper.js';

export async function createQueryWpDbTable(page) {

        // Create a WPDB query table
        await page.getByRole('link', { name: 'wpDataTables' }).first().click();
        await page.getByRole('link', { name: ' Create a Table' }).click();
        await page.getByText('Generate a query to the WordPress database. Create a MySQL-query-based data').click();
        await page.getByRole('button', { name: 'Next ' }).click();
        await page.getByRole('cell', { name: 'post', exact: true }).click();
        await page.getByRole('button', { name: '' }).first().click();
        await page.getByRole('cell', { name: 'post.ID' }).click();
        await page.getByRole('cell', { name: 'post.post_date', exact: true }).click();
        await page.getByRole('button', { name: '' }).nth(1).click();
        await page.getByRole('button', { name: 'Next ' }).click();
        await page.getByRole('button', { name: 'Create the table ' }).click();
        await page.getByText('Open in standard editor').click();
        await page.locator('#wdt-table-title-edit').click();
        await page.locator('#wdt-table-title-edit').press('ArrowRight');
        await page.locator('#wdt-table-title-edit').press('ArrowRight');
        await page.locator('#wdt-table-title-edit').press('ArrowRight');
        await page.locator('#wdt-table-title-edit').fill('Test WPDB query table');
        await page.locator('#wdt-tour-actions').getByRole('button', { name: ' Save Changes' }).click();

        // Get shortcode and create a page with it
        const shortcodeText = await page.locator('#wdt-table-shortcode-id').textContent();
        const shortcode = shortcodeText.match(/\[wpdatatable id=\d+\]/)[0]; // Extract shortcode with number

        await page.getByRole('link', { name: 'Pages', exact: true }).click();
        await page.locator('#wpbody-content').getByRole('link', { name: 'Add Page' }).click();
        await page.getByLabel('Add title').click();
        await page.getByLabel('Add title').fill('WPDB query table');

        await page.locator('#content_ifr').contentFrame().getByRole('paragraph').click();
        await page.locator('#content_ifr').contentFrame().locator('#tinymce').fill(shortcode);
        await page.getByRole('button', { name: 'Publish', exact: true }).click();

        await page.pause();

        await page.getByRole('link', { name: BASE_URL_REGEX }).waitFor({ state: 'visible', timeout: 10000 });
        const pageLink = await page.getByRole('link', { name: BASE_URL_REGEX }).getAttribute('href');
        await page.goto(pageLink); // Go to the full URL
    }