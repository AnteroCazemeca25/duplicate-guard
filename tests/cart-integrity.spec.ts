


import { test, expect } from '@playwright/test';

// Reusable delay function
const delay = (ms: number) =>
    new Promise<void>(resolve => setTimeout(resolve, ms));

test('DG-001 - Validate cart integrity', async ({ page }) => {

    test.setTimeout(120000);

    // Step 1: Access the application
    await page.goto('https://www.saucedemo.com/');
    await delay(2000);

    // Step 2: Login
    await page.locator('#user-name').fill('standard_user');
    await delay(3000);

    await page.locator('#password').fill('secret_sauce');
    await delay(2000);

    await page.locator('#login-button').click();
    await delay(3000);

    // Step 3: Add product to cart
    await page.locator('#add-to-cart-sauce-labs-backpack').click();
    await delay(2000);

    // Step 4: Validate cart counter
    await expect(page.locator('.shopping_cart_badge'))
        .toHaveText('1');
    await delay(3000);

    // Step 5: Refresh the page
    await page.reload();
    await delay(2000);

    // Step 6: Validate cart counter after refresh
    await expect(page.locator('.shopping_cart_badge'))
        .toHaveText('1');
    await delay(3000);

    // Step 7: Open shopping cart
    await page.locator('.shopping_cart_link').click();
    await delay(2000);

    // Step 8: Validate that only one product exists
    await expect(page.locator('.cart_item'))
        .toHaveCount(1);
    await delay(3000);

    // Step 9: Validate product name
    await expect(page.locator('.inventory_item_name'))
        .toHaveText('Sauce Labs Backpack');
    await delay(2000);

    // Step 10: Validate product quantity
    await expect(page.locator('.cart_quantity'))
        .toHaveText('1');
    await delay(3000);

});
