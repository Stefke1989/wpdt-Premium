import { BASE_URL_REGEX } from './envConfig.helper.js';

export async function createCsvTable(page) {

  await page.getByRole('link', { name: 'wpDataTables' }).first().click();

  await page.getByRole('link', { name: ' Create a Table' }).click();
  await page.getByText('Create a data table linked to an existing data source. Excel, CSV, Google').click();
  await page.getByRole('button', { name: 'Next ' }).click();
  await page.locator('#wdt-table-title-edit').click();
  await page.locator('#wdt-table-title-edit').fill('New wpDataTaCSVble');
  await page.locator('#wdt-table-title-edit').dblclick();
  await page.locator('#wdt-table-title-edit').fill('CSV test');
  await page.getByRole('combobox', { name: 'Select a data source type' }).click();
  await page.locator('#bs-select-1-2').click();
  await page.getByRole('button', { name: 'Browse...' }).click();
  const uploadFilesTab = page.getByRole('tab', { name: 'Upload files' });
  if (await uploadFilesTab.isVisible().catch(() => false)) {
    await page.getByRole('tab', { name: 'Media Library' }).click();
  }
  await page.getByLabel(/Travel-Agency/).click();
  await page.getByRole('button', { name: 'Use selected file' }).click();
  await page.getByRole('button', { name: ' Save Changes' }).click();

  await page.locator('#wdt-tour-actions').getByRole('button', { name: ' Save Changes' }).click();
  await page.getByRole('tab', { name: 'Table Tools' }).click();
  await page.getByRole('tab', { name: 'Sorting and filtering' }).click();
  await page.getByRole('tab', { name: 'Display' }).click();
  await page.getByLabel('Show table title on the page').uncheck();
  await page.locator('#wdt-tour-actions').getByRole('button', { name: ' Save Changes' }).click();

  const shortcodeText = await page.locator('#wdt-table-shortcode-id').textContent();
  const shortcode = shortcodeText.match(/\[wpdatatable id=\d+\]/)[0]; // Uhvati shortcode sa brojem

  await page.getByRole('link', { name: 'Pages', exact: true }).click();
  await page.locator('#wpbody-content').getByRole('link', { name: 'Add Page' }).click(); await page.getByLabel('Add title').click();
  await page.getByLabel('Add title').fill('test CSV');

  await page.locator('#content_ifr').contentFrame().getByRole('paragraph').click();
  await page.locator('#content_ifr').contentFrame().locator('#tinymce').fill(shortcode);
  await page.getByRole('button', { name: 'Publish', exact: true }).click();

  await page.getByRole('link', { name: BASE_URL_REGEX }).waitFor({ state: 'visible', timeout: 10000 });
  const pageLink = await page.getByRole('link', { name: BASE_URL_REGEX }).getAttribute('href');
  await page.goto(pageLink); // Idi na ceo URL


}