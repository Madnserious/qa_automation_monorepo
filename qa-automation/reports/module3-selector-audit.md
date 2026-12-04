# Аудит локаторів і DOM Tasteorama 

## Крок 2. Пріоритет атрибутів: форма входу

| Елемент | Доступні атрибути | Пріоритет за шкалою | Обраний локатор |
| --- | --- | --- | --- |
| Email | id="email", name="email", type="email", placeholder="email@gmail.com", class | 2 — унікальний id | `#email` |
| Password | id="password", name="password", type="password", placeholder="*********", class | 2 — унікальний id | `#password` |
| Login | type="submit", class, текст "Login" | 4 — тег + атрибут | `button[type="submit"]` |

**Обґрунтування вибору локаторів:**

- **Email:** Обрано `#email`, оскільки елемент має унікальний `id`, а `data-testid` відсутній. Перевірка `$$('#email').length` повернула `1`.
- **Password:** Обрано `#password`, оскільки елемент має унікальний `id`, а `data-testid` відсутній. Перевірка `$$('#password').length` повернула `1`.
- **Login:** Обрано `button[type="submit"]`, оскільки кнопка не має `data-testid`, `id`, `name` або `aria-label`. Перевірка `$$('button[type="submit"]').length` повернула `1`.

## Крок 3. DOM-дерево карток рецептів: три питання і комбінатор

### Аналіз DOM-структури картки рецепта

**1. Кнопка збереження рецепта**

- Кількість кнопок з однаковим `data-testid="Save recipe button"` на сторінці: 12.
- Найближчий контейнер картки рецепта — `<article>`.
- Кнопка не є безпосереднім дочірнім елементом `<article>`, а знаходиться глибше в DOM-дереві.
- Локатор для першої картки: `article:first-of-type button[data-testid="Save recipe button"]`.
- Результат перевірки локатора: 1 елемент.

**2. Перевірка CSS-комбінаторів**

| Елемент | Селектор із `>` | Результат | Селектор із пробілом | Результат |
| --- | --- | --- | --- | --- |
| Назва рецепта | `article > p[data-testid="Recipe title"]` | 0 | `article p[data-testid="Recipe title"]` | 12 |
| Кнопка збереження | `article > button[data-testid="Save recipe button"]` | 0 | `article button[data-testid="Save recipe button"]` | 12 |


## Крок 4. DevTools-діагностика: сценарій «неправильний пароль»


### Сценарій: неправильний пароль

**Тестові дані:**
- Email: `goit@gmail.com`
- Пароль: навмисно неправильний.

### 1. Toast-повідомлення

Після натискання кнопки Login з'являється повідомлення про помилку `UnauthorizedError` у правому верхньому куті сторінки.

- CSS-селектор: `[role="alert"].Toastify__toast--error`
- Перевірка: `$$('[role="alert"].Toastify__toast--error').length`
- Результат: `1` (коли відображається одне повідомлення).

### 2. Console

Після невдалої авторизації в Console з'явилася червона помилка:

`http://localhost:4040/api/auth/login 401 (Unauthorized)`

Це означає, що сервер відхилив запит авторизації.

### 3. Network

| Параметр | Значення |
| --- | --- |
| Request URL | `http://localhost:4040/api/auth/login` |
| Request Name | `login` |
| Status | `401 Unauthorized` |
| Type | `xhr` |
| Time | `67 ms` |

сервер повернув статус `401 Unauthorized` після спроби входу з неправильним паролем.

## Крок 5. CSS-селектори реєстрації: атрибути, комбінатори, псевдокласи

### 1. Атрибутні селектори полів пароля

На сторінці реєстрації перевірено кількість полів пароля:

| CSS-селектор | Результат |
| --- | --- |
| `input[type="password"]` | 2 |
| `#password` | 1 |
| `#repeatPassword` | 1 |

Селектор `input[type="password"]` знаходить два поля, тому для точного вибору використано унікальні `id`.

### 2. Комбінатори для чекбокса згоди

| CSS-селектор | Результат |
| --- | --- |
| `label[for="terms"] > input[type="checkbox"]` | 1 | 
| `input#terms + span` | 1 |

Комбінатор `>` знаходить чекбокс, який є безпосереднім дочірнім елементом `label`.

Комбінатор `+` знаходить елемент `span`, який розташований одразу після чекбокса.

### 3. Псевдоклас :checked

Перевірено селектор `input#terms:checked`:

| Стан чекбокса | Результат |
| --- | --- |
| Без галочки | 0 |
| З галочкою | 1 |

Псевдоклас `:checked` дозволяє перевірити, чи встановлено галочку.

### 4. Псевдоклас :disabled

На головній сторінці перевірено:

| CSS-селектор | Результат |
| --- | --- |
| `button:disabled` | 1 |
| `button[aria-label="previous page"]:disabled` | 1 |

Виявлено одну вимкнену кнопку — `previous page`. Уточнений селектор дозволяє знайти саме цю кнопку.


## Підсумкова таблиця CSS-селекторів

| Елемент | Сторінка | Обраний CSS-селектор | Чому саме він |
| --- | --- | --- | --- |
| Email | Вхід | `#email` | Унікальний id, знаходить 1 елемент |
| Password | Вхід | `#password` | Унікальний id, знаходить 1 елемент |
| Login | Вхід | `button[type="submit"]` | Атрибут type, знаходить 1 кнопку |
| Назва рецепта | Головна | `article p[data-testid="Recipe title"]` | Знаходить назви всередині карток |
| Save recipe | Головна | `article:first-of-type button[data-testid="Save recipe button"]` | Знаходить кнопку в першій картці |
| Password | Реєстрація | `#password` | Унікальний id, знаходить 1 елемент |
| Repeat Password | Реєстрація | `#repeatPassword` | Унікальний id, знаходить 1 елемент |
| Чекбокс згоди | Реєстрація | `label[for="terms"] > input[type="checkbox"]` | Безпосередній дочірній елемент label |
| Індикатор чекбокса | Реєстрація | `input#terms + span` | Сусідній елемент після input |
| Previous page | Головна | `button[aria-label="previous page"]:disabled` | Знаходить вимкнену кнопку |
| Toast-помилка | Вхід | `[role="alert"].Toastify__toast--error` | Знаходить повідомлення про помилку |
