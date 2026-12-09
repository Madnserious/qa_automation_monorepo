import { test, expect } from "@playwright/test";

test.describe("Вхід у Tasteorama", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/auth/login");
  });
  test("успішний вхід переводить на головну сторінку", async ({ page }) => {
    const emailField = page.locator("#email");
    const passwordField = page.locator("#password");
    const submitButton = page.locator('button[type="submit"]');

    await emailField.fill(process.env.TEST_EMAIL);
    await passwordField.fill(process.env.TEST_PASSWORD);
    await submitButton.click();
    await expect(page).toHaveURL("/");
  });

  test("невірний пароль показує повідомлення про помилку", async ({ page }) => {
    const emailField = page.locator("#email");
    const passwordField = page.locator("#password");
    const submitButton = page.locator('button[type="submit"]');

    await emailField.fill(process.env.TEST_EMAIL);
    await passwordField.fill("wrong_password");
    await submitButton.click();
    // Повідомлення статичне, тому використовуємо toHaveText для перевірки точного тексту.
    await expect(page.getByRole("alert")).toHaveText("UnauthorizedError");
    await expect(page).toHaveURL("/auth/login");
  });
});

test.describe("Список рецептів", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("перша картка рецепта відображається", async ({ page }) => {
    // Використовуємо .first(), оскільки перевіряємо лише першу картку зі списку рецептів.
    const firstRecipeCard = page.getByRole("article").first();
    await expect(page.getByRole("article")).not.toHaveCount(0);
    await expect(firstRecipeCard).toBeVisible();
  });

  test("фільтрація рецептів та скидання фільтрів", async ({ page }) => {
    // Відкриваємо панель фільтрів
    await page.getByRole("button", { name: "Filters" }).click();

    // Знаходимо кнопку скидання фільтрів
    const resetButton = page.getByRole("button", { name: "Reset filters" });

    // До вибору категорії кнопка скидання неактивна
    await expect(resetButton).toBeDisabled();

    // Обираємо категорію Chicken
    // Використовуємо getByText з exact: true, щоб знаходити точний текст категорії та уникати часткових збігів.
    await page.getByText("Category", { exact: true }).click();
    await page.getByText("Chicken", { exact: true }).click();


    // Після вибору категорії кнопка скидання активна
    await expect(resetButton).toBeEnabled();

    // Скидаємо фільтри
    await resetButton.click();

    // Перевіряємо відновлення списку рецептів
    // Використовуємо getByRole для кнопок, оскільки він знаходить елементи за їхньою роллю та доступною назвою.
    await page.getByRole("button", { name: "Filters" }).click();
    await expect(resetButton).toBeDisabled();
  });
});
