const { test, expect } = require('@playwright/test');

test('Scenario 1 - search movie on IMDb', async ({ page }) => {
  const keyword = 'Interception';

  await test.step('Open IMDb main page', async () => {
    await page.goto('https://www.imdb.com/');
  });

  await test.step('Enter film name into search field', async () => {
    const searchInput = page.getByRole('textbox', { name: 'Search IMDb' });
    await expect(searchInput).toBeVisible();
    await searchInput.click();
    await searchInput.fill('');
    await searchInput.pressSequentially(keyword, { delay: 100 });
  });

  await test.step('Check first result in dropdown list', async () => {
    const resultsList = page.locator('[role="listbox"]:visible').first();
    await expect(resultsList).toBeVisible();

    const firstResult = resultsList.locator('a, [role="option"]').first();
    await expect(firstResult).toBeVisible();
    await expect(firstResult).toContainText(/Interception/i);

    await firstResult.click();
  });

  await test.step('Check film title on movie page', async () => {
    const movieTitle = page.locator('h1').first();
    await expect(movieTitle).toBeVisible();
    await expect(movieTitle).toContainText(/Interception/i);
  });
});