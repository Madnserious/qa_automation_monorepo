
import { test, expect } from '@playwright/test';

test.describe('Вхід у Tasteorama', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/auth/login');
    
  });
 test('успішний вхід переводить на головну сторінку', async ({ page }) => {
 const emailField = page.locator('#email');
 const passwordField = page.locator('#password');
 const submitButton = page.locator('button[type="submit"]');


await emailField.fill(process.env.TEST_EMAIL);
await passwordField.fill(process.env.TEST_PASSWORD);
await submitButton.click();
await expect(page).toHaveURL('/');  

});
  

test('невірний пароль показує повідомлення про помилку', async ({ page }) => {
  const emailField = page.locator('#email')
  const passwordField = page.locator('#password')
  const submitButton = page.locator('button[type="submit"]');

  await emailField.fill(process.env.TEST_EMAIL);
  await passwordField.fill('wrong_password');
  await submitButton.click();
  await expect(page.getByText('UnauthorizedError', { exact: true })).toBeVisible();
 
});

test('перша картка рецепта відображається', async ({ page }) => {
  await page.goto('/');

  const firstRecipeCard = page.getByRole('article').first();

  await expect(firstRecipeCard).toBeVisible();

});



test('фільтрація рецептів та скидання фільтрів', async ({ page }) => {
  await page.goto('/');

  // Відкриваємо панель фільтрів
  await page.getByRole('button', { name: 'Filters' }).click();

  // Знаходимо кнопку скидання фільтрів
  const resetButton = page.getByRole('button', { name: 'Reset Filters' });

  // До вибору категорії кнопка скидання неактивна
  await expect(resetButton).toBeDisabled();

  // Обираємо категорію Chicken
  await page.getByText('Category', { exact: true }).click();
  await page.getByText('Chicken', { exact: true }).click();

  // Перевіряємо результат фільтрації
  await expect(page.getByText('35 recipes', { exact: true })).toBeVisible();

  // Після вибору категорії кнопка скидання активна
  await expect(resetButton).toBeEnabled();

  // Скидаємо фільтри
  await resetButton.click(); 

  // Перевіряємо відновлення списку рецептів
  await expect(page.getByText('285 recipes', { exact: true })).toBeVisible();
});
});