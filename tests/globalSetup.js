import { chromium } from '@playwright/test';
import path from 'path';
import fs from 'fs';

const ADMIN_URL = 'http://localhost:8080/wp-admin/';
const USERNAME = 'root';
const PASSWORD = 'pass';

const FIXTURES = [
  { file: path.join(process.cwd(), 'tests', 'fixtures', 'New-Travel-Agency.csv'), mime: 'text/plain' },
  { file: path.join(process.cwd(), 'tests', 'fixtures', 'FRUITS.xlsx'), mime: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' },
];

export default async function globalSetup() {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  // Log in
  await page.goto('http://localhost:8080/wp-login.php');
  await page.getByLabel('Username or Email Address').fill(USERNAME);
  await page.getByLabel('Password', { exact: true }).fill(PASSWORD);
  await page.getByRole('button', { name: 'Log In' }).click();
  await page.waitForURL('**/wp-admin/**');

  // Navigate to admin so wpApiSettings is loaded
  await page.goto(ADMIN_URL);
  await page.waitForLoadState('domcontentloaded');

  for (const { file, mime } of FIXTURES) {
    const fileName = path.basename(file);

    // Check if already uploaded and upload using page fetch (uses session cookies + nonce)
    const result = await page.evaluate(async ({ fileName, mime, fileBase64 }) => {
      const nonce = window.wpApiSettings?.nonce;
      const check = await fetch(
        `/index.php?rest_route=/wp/v2/media&search=${encodeURIComponent(fileName)}&per_page=1`,
        { headers: { 'X-WP-Nonce': nonce } }
      );
      if (check.ok) {
        const existing = await check.json();
        if (existing.length > 0) return 'skipped';
      }

      const binary = atob(fileBase64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);

      const upload = await fetch('/index.php?rest_route=/wp/v2/media', {
        method: 'POST',
        headers: {
          'Content-Disposition': `attachment; filename="${fileName}"`,
          'Content-Type': mime,
          'X-WP-Nonce': nonce,
        },
        body: new Blob([bytes], { type: mime }),
      });
      return upload.ok ? 'uploaded' : `failed:${upload.status}:${await upload.text()}`;
    }, {
      fileName,
      mime,
      fileBase64: fs.readFileSync(file).toString('base64'),
    });

    console.log(`[globalSetup] "${fileName}": ${result}`);
  }

  await browser.close();
}
