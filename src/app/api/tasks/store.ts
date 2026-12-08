// Mock database: an in-memory array. It resets when the server restarts.
// Swap this for a real database later without touching the UI.
import type { Task } from "@/lib/types";

const now = () => new Date().toISOString();

const seed: Task[] = [
  {
    id: "seed-1",
    title: "Design the onboarding screen",
    assignee: "Riva",
    status: "in_progress",
    createdAt: now(),
    updatedAt: now(),
  },
  {
    id: "seed-2",
    title: "Write the API contract for tasks",
    assignee: "Diva",
    status: "todo",
    createdAt: now(),
    updatedAt: now(),
  },
  {
    id: "seed-3",
    title: "Set up the staging deploy",
    assignee: "Riva",
    status: "done",
    createdAt: now(),
    updatedAt: now(),
  },
];

// globalThis keeps ONE store per server process. Next bundles each route
// handler separately, so plain module state would be duplicated in dev
// and the PATCH route would not see tasks the POST route created.
const globalStore = globalThis as unknown as { __taskStore?: Task[] };
if (!globalStore.__taskStore) {
  globalStore.__taskStore = [...seed];
}
let tasks: Task[] = globalStore.__taskStore;

function save() {
  globalStore.__taskStore = tasks;
}

export function listTasks(): Task[] {
  return [...tasks].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function addTask(title: string, assignee: string): Task {
  const task: Task = {
    id: crypto.randomUUID(),
    title: title.trim(),
    assignee: assignee.trim() || "Unassigned",
    status: "todo",
    createdAt: now(),
    updatedAt: now(),
  };
  tasks = [task, ...tasks];
  save();
  return task;
}

export function patchTask(
  id: string,
  patch: Partial<Pick<Task, "title" | "assignee" | "status">>
): Task | null {
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) return null;
  const current = tasks[index];
  const updated: Task = {
    ...current,
    ...(patch.title !== undefined ? { title: patch.title.trim() } : {}),
    ...(patch.assignee !== undefined ? { assignee: patch.assignee.trim() } : {}),
    ...(patch.status !== undefined ? { status: patch.status } : {}),
    updatedAt: now(),
  };
  tasks = tasks.map((t) => (t.id === id ? updated : t));
  save();
  return updated;
}

export function removeTask(id: string): boolean {
  const before = tasks.length;
  tasks = tasks.filter((t) => t.id !== id);
  save();
  return tasks.length < before;
}
