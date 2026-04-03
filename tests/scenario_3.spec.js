const { test, expect } = require('@playwright/test');

test('Scenario 3 - open first movie from IMDb Top 250', async ({ page }) => {
  await test.step('Open IMDb Top 250 page', async () => {
    await page.goto('https://www.imdb.com/chart/top/');
  });

  await test.step('Click the first movie in the list', async () => {
    const firstMovie = page.locator('main a[href*="/title/tt"]').first();
    await expect(firstMovie).toBeVisible();
    await firstMovie.click();
  });

  await test.step('Check that movie page is opened', async () => {
    await expect(page).toHaveURL(/\/title\/tt\d+\//);
  });

  await test.step('Check that movie title is displayed', async () => {
    const movieTitle = page.locator('h1').first();
    await expect(movieTitle).toBeVisible();
  });

  await test.step('Check that rating is displayed', async () => {
    const rating = page.locator('[data-testid*="hero-rating-bar__aggregate-rating"]').first();
    await expect(rating).toBeVisible();
  });

  await test.step('Check that release year is displayed', async () => {
    const year = page.locator('a[href*="releaseinfo"]').first();
    await expect(year).toBeVisible();
    await expect(year).toContainText(/\b(19|20)\d{2}\b/);
  });
});