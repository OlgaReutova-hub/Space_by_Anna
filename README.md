# Space by Anna

Архитектурное портфолио [Реутовой Анны](mailto:7704544@gmail.com) — выпускницы МАрхИ.

**Live:** [space-by-anna.github.io](https://space-by-anna.github.io) *(обновите ссылку после деплоя)*

---

## О проекте

Персональный сайт-портфолио с учебными архитектурными проектами 2023–2025 годов.

**Проекты:**
- **Клуб-коворкинг** — многофункциональное общественное пространство, Москва, 2024
- **Подмостки** — школа с творческой направленностью, Москва, 2025
- **Автостоянка** — социальное парковочное пространство, Москва, 2024

## Стек

Статический сайт без фреймворков и зависимостей:

- HTML5 / CSS3 / Vanilla JS
- Google Fonts — [Jost](https://fonts.google.com/specimen/Jost)
- Анимации на CSS transitions + Intersection Observer API

## Структура

```
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
└── assets/
    ├── photo_anna.png       # фото автора
    ├── projects/            # изображения проектов
    └── other/               # скетчи, живопись, макеты
```

## Запуск локально

Достаточно открыть `index.html` в браузере или запустить любой статический сервер:

```bash
# Python
python -m http.server 8000

# Node.js
npx serve .
```

## Деплой на GitHub Pages

1. Зайти в **Settings → Pages** репозитория
2. Source: **Deploy from a branch**
3. Branch: `main`, папка: `/ (root)`
4. Сохранить — сайт появится по адресу `https://<username>.github.io/<repo-name>`
