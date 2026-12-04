
const { test, expect } = require('@playwright/test');


test('перша картка списку видима', async ({ page }) => {
  await page.goto('http://localhost:5173/');

  const cards = page.locator('article');
  const firstCard = cards.first();

  await expect(firstCard).toBeVisible();
});


test('картка конкретного рецепта містить кнопку', async ({ page }) => {
  await page.goto('http://localhost:5173/');

  const cards = page.locator('article');
  const recipeName = 'Rappie pie';
  const recipeCard = cards.filter({ hasText: recipeName });

  await expect(recipeCard.locator('button').first()).toBeVisible();
});
 