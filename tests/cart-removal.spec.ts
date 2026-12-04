
import { test, expect } from '@playwright/test';

// Reusable delay function
const delay = (ms: number) =>
    new Promise<void>(resolve => setTimeout(resolve, ms));

// Test data
const users = [
    'standard_user',
    'problem_user'
];

for (const username of users) {

    test(`DG-002 - Validate product removal - ${username}`, async ({ page }) => {

        test.setTimeout(120000);

        await test.step('Step 1 - Access application', async () => {
            await page.goto('https://www.saucedemo.com/');
            await delay(2000);
        });

        await test.step('Step 2 - Login', async () => {
            await page.locator('#user-name').fill(username);
            await delay(3000);

            await page.locator('#password').fill('secret_sauce');
            await delay(2000);

            await page.locator('#login-button').click();
            await delay(3000);
        });

        await test.step('Step 3 - Add product to cart', async () => {
            await page.locator('#add-to-cart-sauce-labs-backpack').click();
            await delay(2000);
        });

        await test.step('Step 4 - Validate cart counter', async () => {
            await expect(page.locator('.shopping_cart_badge'))
                .toHaveText('1');
            await delay(3000);
        });

        await test.step('Step 5 - Remove product', async () => {
            await page.locator('#remove-sauce-labs-backpack').click();
            await delay(2000);
        });

        await test.step('Step 6 - Validate empty cart counter', async () => {
            await expect(page.locator('.shopping_cart_badge'))
                .toHaveCount(0);
            await delay(3000);
        });

        await test.step('Step 7 - Open shopping cart', async () => {
            await page.locator('.shopping_cart_link').click();
            await delay(2000);
        });

        await test.step('Step 8 - Validate empty cart', async () => {
            await expect(page.locator('.cart_item'))
                .toHaveCount(0);
            await delay(3000);
        });

    });

}
