export async function ensureAdminPageLoaded(page) {
    await page.waitForLoadState('domcontentloaded');
}
