const { test, expect } = require('@playwright/test');

test('Scenario 2 - invalid search on IMDb', async ({ page }) => {
  const keyword = 'zxcvbnm123';

  await test.step('Open IMDb main page', async () => {
    await page.goto('https://www.imdb.com/');
  });

  await test.step('Enter random symbols into search field', async () => {
    const searchInput = page.getByRole('textbox', { name: 'Search IMDb' });
    await expect(searchInput).toBeVisible();
    await searchInput.fill(keyword);
    await searchInput.press('Enter');
  });

  await test.step('Check no-results message is displayed', async () => {
    await expect(page).toHaveURL(new RegExp(`/find/.*q=${keyword}`));

    const mainContent = page.locator('main');
    await expect(mainContent).toContainText(`No results found for "${keyword}"`);
  });

  await test.step('Check movie cards are absent', async () => {
    const movieCards = page.locator('[data-testid="find-results-section-title"] a[href*="/title/tt"]');
    await expect(movieCards).toHaveCount(0);
  });
});