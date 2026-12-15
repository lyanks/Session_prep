# Підготовка до сесії

Простий статичний сайт з матеріалами: Probability and Statistics, Algorithms, Economics.
Без збірки, без залежностей — просто HTML/CSS/JS.

## Як додати матеріал

1. Файл (PDF, конспект тощо) поклади в `files/<розділ>/`, напр. `files/algorithms/lecture1.pdf`.
2. Відкрий `data.js` і допиши рядок у `items` потрібного розділу:

```js
{ title: "Лекція 1", url: "files/algorithms/lecture1.pdf", note: "Сортування", tag: "важливо" },
```

Для посилань просто встав URL:

```js
{ title: "Плейлист лекцій", url: "https://youtube.com/..." },
```

Тип (PDF, відео, таблиця…) визначиться автоматично. Обмеження Cloudflare Pages — 25 МБ на файл;
більші файли краще залити на Google Drive і додати посиланням.

## Деплой на Cloudflare Pages

1. Залий репозиторій на GitHub.
2. Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git → вибери репо.
3. Framework preset: **None**, Build command: *(порожньо)*, Build output directory: `/`.
4. Deploy. Далі кожен `git push` оновлюватиме сайт автоматично.

Альтернатива без GitHub: Pages → **Upload assets** → перетягни папку проєкту.

## Локальний перегляд

Просто відкрий `index.html` у браузері.
