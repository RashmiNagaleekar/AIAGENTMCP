const { test, expect } = require('@playwright/test');

test('login, add iPhone X to cart and verify at checkout', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  // Login
  await page.fill("input[name='username']", 'rahulshettyacademy');
  await page.fill("input[name='password']", 'Learning@830$3mK2');
  await page.click('input#signInBtn');
  await page.waitForLoadState('networkidle');

  // Find the product card for iPhone X and add to cart
  const productCard = page.locator('.card:has-text("iphone X")').first();
  await expect(productCard).toBeVisible({ timeout: 10000 });
  await productCard.locator('text=Add').click();

  // Go to checkout/cart and confirm product present
  await page.click('text=Checkout');
  const item = page.locator('text=iphone X');
  await expect(item).toBeVisible({ timeout: 10000 });
});
