const BASE_URL = process.env.BASE_URL || 'http://localhost:8080';
const ADMIN_URL = `${BASE_URL}/wp-admin/`;
const BASE_URL_REGEX = new RegExp(BASE_URL.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));

export async function createQueryMySqlTable(page) {

    // Create a MySQL query table
    await page.goto(ADMIN_URL);
    await page.getByRole('link', { name: 'wpDataTables' }).first().click();
    await page.getByRole('link', { name: ' Create a Table' }).click();
    await page.getByText('Generate a query to the MySQL database. Create a SQL-query-based data table by').click();
    await page.getByRole('button', { name: 'Next ' }).click();
    await page.locator('#wdt-constructor-mysql-tables-block > div:nth-child(2)').click();
    await page.getByRole('cell', { name: 'wp_posts' }).click();
    await page.getByRole('button', { name: '' }).first().click();
    await page.getByRole('cell', { name: 'wp_posts.ID' }).click();
    await page.getByRole('cell', { name: 'wp_posts.post_author' }).click();
    await page.getByRole('cell', { name: 'wp_posts.post_title' }).click();
    await page.getByRole('button', { name: '' }).nth(1).click();
    await page.getByRole('button', { name: 'Next ' }).click();
    await page.getByRole('button', { name: 'Create the table ' }).click();
    await page.getByText('Open in standard editor').click();
    await page.locator('#wdt-table-title-edit').dblclick();
    await page.locator('#wdt-table-title-edit').fill('Test MySQL query table');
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

    await page.getByRole('link', { name: BASE_URL_REGEX }).waitFor({ state: 'visible', timeout: 10000 });
    const pageLink = await page.getByRole('link', { name: BASE_URL_REGEX }).getAttribute('href');
    await page.goto(pageLink); // Go to the full URL
}