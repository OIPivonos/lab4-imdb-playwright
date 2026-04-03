const { test, expect } = require('@playwright/test');

test('Scenario 4 - invalid sign in with IMDb', async ({ page }) => {
  const invalidEmail = 'user_test_domain.com';
  const password = 'Pass123!';

  await test.step('Open IMDb main page', async () => {
    await page.goto('https://www.imdb.com/');
  });

  await test.step('Click Sign In in the top right corner', async () => {
    const topSignIn = page.getByRole('link', { name: /^sign in$/i }).first();
    await expect(topSignIn).toBeVisible();
    await topSignIn.click();
  });

  await test.step('Choose Sign in to an existing account', async () => {
    const existingAccountButton = page.getByText(/sign in to an existing account/i).first();
    await expect(existingAccountButton).toBeVisible();
    await existingAccountButton.click();
  });

  await test.step('Choose Sign in with IMDb', async () => {
    await page.waitForLoadState('domcontentloaded');

    const imdbSignInButton = page.getByText(/^sign in with imdb$/i).first();
    await expect(imdbSignInButton).toBeVisible();
    await imdbSignInButton.click();
  });

  await test.step('Enter invalid email and password', async () => {
    const emailInput = page.getByLabel(/enter mobile number or email/i);
    const passwordInput = page.getByLabel(/password/i).first();

    await expect(emailInput).toBeVisible();
    await expect(passwordInput).toBeVisible();

    await emailInput.fill(invalidEmail);
    await passwordInput.fill(password);
  });

  await test.step('Click Sign In button on the form', async () => {
    const submitButton = page.getByRole('button', { name: /^sign in$/i }).last();
    await expect(submitButton).toBeVisible();
    await submitButton.click();
  });

  await test.step('Check error message is displayed', async () => {
    await expect(page.locator('body')).toContainText(/there was a problem/i);
  });

  await test.step('Check user stays on authorization page', async () => {
    await expect(page).toHaveURL(/signin|ap\/signin/i);

    const emailInput = page.getByLabel(/enter mobile number or email/i);
    await expect(emailInput).toBeVisible();
  });
});