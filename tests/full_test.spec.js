import { test } from '@playwright/test';
import { loginToPro } from './helpers/login.helper';
import { createSimpleTable } from './helpers/createSimpleTable.helper';
import { createCsvTable } from './helpers/createCsv.helper';
import { createExcelTable } from './helpers/createExcel.helper';
import { createGoogleSheetApi } from './helpers/createGsApi.helper';
import { createGoogleSheetWeb } from './helpers/createGsWeb.helper';
import { createImportedManualTable } from './helpers/createImportedManualTable.helper';
import { createJsonTable } from './helpers/createJson.helper';
import { createManualTable } from './helpers/createManualTable.helper';
import { createNestedJsonTable } from './helpers/createNestedJson.helper';
import { createQueryMySqlTable } from './helpers/createQueryMySql.helper';
import { createQueryWpDbTable } from './helpers/createQueryWpDb.helper';
import { createSQLQueryTable } from './helpers/createSqlQuery.helper';
import { createPost } from './helpers/createWpPost.helper';
import { createWooTable } from './helpers/createWooTable.helper';
import { createXmlTable } from './helpers/createXml.helper';

const BASE_URL = process.env.BASE_URL || 'http://localhost:8080';
const ADMIN_URL = `${BASE_URL}/wp-admin/`;
const USERNAME = process.env.WP_ADMIN_USER || 'root';
const PASSWORD = process.env.WP_ADMIN_PASS || 'pass';

async function ensureLoggedInAtAdmin(page) {
    await page.goto(ADMIN_URL);

    const loginButtonVisible = await page
        .getByRole('button', { name: 'Log In' })
        .isVisible({ timeout: 1000 })
        .catch(() => false);

    if (page.url().includes('/wp-login.php') || loginButtonVisible) {
        await loginToPro(page, USERNAME, PASSWORD);
        await page.goto(ADMIN_URL);
    }
}

test.beforeEach(async ({ page }) => {
    await ensureLoggedInAtAdmin(page);
});

test('Simple Table', async ({ page }) => {
    await createSimpleTable(page);
});

test('CSV Table', async ({ page }) => {
    await createCsvTable(page);
});

test('EXCEL Table', async ({ page }) => {
    await createExcelTable(page);
});

test('Google Sheet API', async ({ page }) => {
    await createGoogleSheetApi(page);
});

test('Google Sheet Web', async ({ page }) => {
    await createGoogleSheetWeb(page);
});

test('Imported Manual Table', async ({ page }) => {
    await createImportedManualTable(page);
});

test('JSON Table', async ({ page }) => {
    await createJsonTable(page);
});

test('Manual Table', async ({ page }) => {
    await createManualTable(page);
});

test('Nested JSON Table', async ({ page }) => {
    await createNestedJsonTable(page);
});

test('Query MySQL Table', async ({ page }) => {
    await createQueryMySqlTable(page);
});

test('Query WpDb Table', async ({ page }) => {
    await createQueryWpDbTable(page);
});

test('SQL Query Table', async ({ page }) => {
    await createSQLQueryTable(page);
});

test('WP Post Table', async ({ page }) => {
    await createPost(page);
});

// Not implemented yet, as it requires WooCommerce to be installed and configured
// test('Woo Table', async ({ page }) => {
//     await createWooTable(page);
// });

test('XML Table', async ({ page }) => {
    await createXmlTable(page);
});
