
const { test } = require('@playwright/test');

test('цикли з часом приготування', async () => {

    let cookingTime = 90;

    while (cookingTime >= 30) {
        console.log(cookingTime);
        cookingTime -= 10;
    }

    let cookingTime2 = 90;

    do {
        console.log(cookingTime2);
        cookingTime2 -= 10;
    } while (cookingTime2 >= 30);

    const recipeNames = ['Борщ', '', 'Сирники', 'Панкейки', '', 'Рамен', 'Пицца'];

    for (const name of recipeNames) {
    if (name === '') {
        continue;
    }

    if (name === 'Рамен') {
        console.log('Знайдено Рамен! Зупиняємо цикл.');
        break;
    }
//Цикл повністю обробив 3 рецепти: «Борщ», «Сирники» та «Панкейки». За допомогою continue було пропущено 2 порожні рядки. На 6-й ітерації цикл знайшов «Рамен» і зупинився завдяки break. Рецепт «Піца» не перевірявся.
    console.log(name);
}
}); //