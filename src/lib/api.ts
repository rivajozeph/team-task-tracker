"use client";

// All server talk lives here, so components stay about the UI.
import type { Task, TaskStatus } from "./types";

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...init,
  });
  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as { error?: string } | null;
    throw new Error(body?.error ?? `Request failed (${res.status})`);
  }
  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}

export function fetchTasks(simulateFailure = false): Promise<{ tasks: Task[] }> {
  const suffix = simulateFailure ? "?fail=1" : "";
  return request<{ tasks: Task[] }>(`/api/tasks${suffix}`);
}

export function createTask(title: string, assignee: string): Promise<Task> {
  return request<Task>("/api/tasks", {
    method: "POST",
    body: JSON.stringify({ title, assignee }),
  });
}

export function updateTask(
  id: string,
  patch: Partial<Pick<Task, "title" | "assignee" | "status">>
): Promise<Task> {
  return request<Task>(`/api/tasks/${id}`, {
    method: "PATCH",
    body: JSON.stringify(patch),
  });
}

export function deleteTask(id: string): Promise<void> {
  return request<void>(`/api/tasks/${id}`, { method: "DELETE" });
}

export type { Task, TaskStatus };
