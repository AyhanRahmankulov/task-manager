# 📋 Task Manager

Kanban-style task board built with **React + TypeScript**.

**🔗 Live demo:** https://ayhanrahmankulov.github.io/task-manager/

## Features

- Three columns — *To do*, *In progress*, *Done* — with **drag and drop** (native HTML5 Drag and Drop API, no libraries)
- Add tasks with a title, description and priority (low / medium / high)
- Inline editing: double-click a title, `Enter` to save, `Esc` to cancel
- Search and filter by priority
- Progress bar and task counters
- Data is saved in `localStorage` via a custom `useLocalStorage` hook
- Responsive layout for mobile and desktop

## Tech stack

React 18 · TypeScript · Vite · CSS (custom properties, grid, flexbox) · GitHub Actions + GitHub Pages

## Project structure

```
src/
├── components/   # TaskForm, FiltersBar, Column, TaskCard
├── hooks/        # useLocalStorage, useTasks (all task logic in one place)
├── types.ts      # Task, Status, Priority types
├── App.tsx
└── index.css
```

## Run locally

```bash
npm install
npm run dev
```

---

🇷🇺 Канбан-доска задач на React и TypeScript: перетаскивание карточек между колонками, приоритеты, поиск и фильтры, сохранение в localStorage.
