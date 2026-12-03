
const { test, expect } = require('@playwright/test');

test('локатори на практиці', async ({ page }) => {
    await page.goto('http://localhost:5173/');
    await expect(page.getByRole('article').first()).toBeVisible();
});
 
