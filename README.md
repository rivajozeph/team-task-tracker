# Team Task Tracker

A small team task tracker front end built with **Next.js (App Router) + TypeScript (strict)**.
Frontend Developer capstone project.

## What it does

- Create, edit, complete/reopen and delete tasks, each with an assignee
- Filter by status (All / To do / In progress / Done) and search by title
- Loading, empty, no-match and error states for the list (error state has a retry)
- Keyboard-operable with visible focus, `aria-live` announcements, and an axe test
  that fails the build on any serious accessibility violation
- 15 unit/component tests + 1 Playwright end-to-end test of the full task flow

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

## Test it

```bash
npm test           # Vitest unit + component tests (includes the axe scan)
npm run test:e2e   # Playwright end-to-end (starts the dev server itself)
```

Tip: to see the error state, the mock API fails on demand with `/api/tasks?fail=1`.

## How it is put together

| Piece | File | Why it is there |
| --- | --- | --- |
| Page shell | `src/app/page.tsx` | Server Component: title and header are in the HTML straight away (good LCP) |
| State owner | `src/components/TaskTracker.tsx` | The one Client Component that owns tasks, filter, search and all handlers |
| Form | `src/components/TaskForm.tsx` | Add a task; validates the title before calling the API |
| Filters | `src/components/FilterBar.tsx` | Status filter + title search, both labelled inputs |
| List | `src/components/TaskList.tsx` | Owns the loading / error / empty / no-match / list states |
| Row | `src/components/TaskItem.tsx` | One task: complete, inline edit (Esc cancels), delete |
| Pure logic | `src/lib/task-utils.ts` | Filter, search, toggle and validation as plain functions, so they are trivial to test |
| API client | `src/lib/api.ts` | Every fetch in one place; throws readable errors |
| Mock API | `src/app/api/tasks/` | Route handlers with an in-memory store, a 400 ms delay so loading states are real, and `?fail=1` to demo the error state |

## Decisions worth explaining

- **Server vs client:** the page is a Server Component; only `TaskTracker` and the
  pieces under it are client, because they hold state and talk to the network.
- **Derived data is not state:** the visible list is `useMemo(searchByTitle(filterByStatus(tasks)))`,
  so filters can never go stale.
- **Status is a union type** (`"todo" | "in_progress" | "done"`), never a plain string,
  so a typo fails at compile time.
- **No `any`, no `div onClick`:** every action is a real `<button>` inside a real `<form>`.
- **Skeleton rows have fixed height** so the page does not jump when tasks arrive (no CLS).
- State updates never mutate: always `setTasks(prev => ...)`.

## Working with AI (course requirement)

AI (an LLM pair) drafted this code. What it got wrong and how it was caught:

- Its first list row used a clickable `<div>` for the complete action. That fails the
  keyboard test and the axe scan; it became a real `<button>`.
- Its first toggle mutated the array (`task.status = "done"` then `setTasks(tasks)`),
  which React never re-renders reliably; the tests caught a stale badge and the fix was
  an immutable `map`.
- Its first draft stored the filtered list in state, which silently desynced from the
  search box; deriving it with `useMemo` removed a whole class of bugs.

Every line in this repo can be explained: what it does, and why it is there.
