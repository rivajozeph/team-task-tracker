// Pure functions, no React and no fetch. Easy to unit test.
import type { Task, TaskStatus } from "./types";

export function filterByStatus(tasks: Task[], status: TaskStatus | "all"): Task[] {
  if (status === "all") return tasks;
  return tasks.filter((t) => t.status === status);
}

export function searchByTitle(tasks: Task[], query: string): Task[] {
  const q = query.trim().toLowerCase();
  if (!q) return tasks;
  return tasks.filter((t) => t.title.toLowerCase().includes(q));
}

// The one place that decides what "complete" means for a task.
export function nextStatus(status: TaskStatus): TaskStatus {
  return status === "done" ? "todo" : "done";
}

export function isValidTitle(title: string): boolean {
  return title.trim().length > 0;
}
