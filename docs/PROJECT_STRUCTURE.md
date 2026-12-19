# Структура проекта

```text
project-root/
├── docs/
│   ├── PROJECT_STRUCTURE.md
│   ├── CONTENT_FORMAT.md
│   └── DECISIONS.md
├── public/
├── src/
│   ├── app/
│   │   ├── App.tsx
│   │   └── router.tsx
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── SubjectCard.tsx
│   │   ├── TicketCard.tsx
│   │   ├── TheoryRenderer.tsx
│   │   ├── Quiz.tsx
│   │   └── ResourceList.tsx
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── SubjectPage.tsx
│   │   └── TicketPage.tsx
│   ├── content/
│   │   └── loadTicket.ts
│   ├── styles/
│   │   └── global.css
│   └── main.tsx
├── content/
│   ├── subjects.json
│   ├── analytic-geometry/
│   ├── informatics/
│   ├── mathematical-analysis/
│   └── physics/
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

Исходные папки `AnalyticGeometry/`, `Informatics/`, `MathematicalAnalysis/` и `Physics/` с учебными файлами остаются в корне отдельно от структуры сайта. Не перемещать и не перезаписывать их.

## Назначение каталогов

- `docs/` — документация и принятые решения.
- `public/` — статические ресурсы сайта.
- `src/app/` — запуск приложения и маршрутизация.
- `src/components/` — общие компоненты интерфейса.
- `src/pages/` — страницы главная, предмет и билет.
- `src/content/` — загрузка локального учебного содержания.
- `src/styles/` — общие и адаптивные стили.
- `content/` — учебные данные, отдельно от исходного кода.

## Структура предмета

```text
content/<subject-id>/
├── subject.json
└── tickets/
    └── ticket-001/
        ├── ticket.json
        ├── theory.md
        ├── questions.json
        └── resources.json
```

`subject.json` содержит название предмета и порядок билетов. `ticket.json` содержит идентификатор, название и позицию билета. `theory.md` — теория в Markdown с формулами LaTeX. `questions.json` — тестовые вопросы. `resources.json` — дополнительные материалы.

## Маршруты

- `/` — список предметов.
- `/subjects/:subjectId` — билеты предмета.
- `/subjects/:subjectId/tickets/:ticketId` — теория, тест и дополнительные материалы билета.

Идентификаторы должны быть стабильными и не зависеть от названий или позиции в списке.

## Расширение

Чтобы добавить билет, создать его папку с файлами по формату и включить ID в каталог предмета. Для изменения теории редактировать `theory.md`, для вопросов — `questions.json`, для ссылок — `resources.json`. Общие компоненты должны одинаково работать со всеми предметами.

## Технологический ориентир

Если в рабочем пространстве нет готового приложения, использовать React, TypeScript и Vite. Для Markdown предусмотреть рендеринг с поддержкой KaTeX. Окончательный набор зависимостей определить при реализации после проверки окружения.