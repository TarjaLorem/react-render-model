# React Render Model

A small Todo app built to visualize how React components re-render, and how selective state subscriptions (via [Zustand](https://github.com/pmndrs/zustand)) can prevent unnecessary re-renders.

Every component renders a live render counter next to it, so you can add/toggle/remove todos and watch exactly which components re-render as a result.

## Stack

- React 19 + TypeScript (strict mode)
- Vite
- Zustand for state management
- Tailwind CSS v4

## How it works

- **`src/hooks/useRenderCount.ts`** — a hook that increments a `useRef` counter on every render and returns it. Using a ref (not state) means counting a render never triggers another one.
- **`src/components/todo/RenderBadge.tsx`** — a small badge that displays a component's name and its current render count.
- **`src/store/useTodoStore.ts`** — a Zustand store holding todos as a normalized `{ ids, entities }` shape, with `addTodo`, `toggleTodo`, and `removeTodo` actions. Components subscribe to only the slice of state they need (e.g. `TodoList` reads just `ids`), so unrelated updates don't force them to re-render.

Each todo component (`TodoApp`, `TodoInput`, `TodoList`, `TodoItem`, `TodoFooter`) uses `useRenderCount` + `RenderBadge` to expose its own render count in the UI.

## Project structure

```
src/
  components/todo/
    TodoApp.tsx      # root layout, composes the app
    TodoInput.tsx     # add-todo form
    TodoList.tsx       # renders the list of TodoItem
    TodoItem.tsx        # single todo row (toggle/remove)
    TodoFooter.tsx      # todo count / summary
    RenderBadge.tsx      # render-count indicator
  hooks/
    useRenderCount.ts  # render-counting hook
  store/
    useTodoStore.ts    # Zustand store
```

## Path alias

`@/` resolves to `src/` (configured in both `vite.config.ts` and `tsconfig.app.json`), e.g.:

```ts
import { useTodoStore } from '@/store/useTodoStore';
```

## Getting started

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — type-check (`tsc -b`) and build for production
- `npm run preview` — preview the production build locally
- `npm run lint` — run Oxlint
