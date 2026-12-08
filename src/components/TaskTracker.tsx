"use client";

// Client Component: it owns the state and the effects because it talks to
// the network and reacts to the user. The page above it stays on the server.
import { useCallback, useEffect, useMemo, useState } from "react";
import type { Task, TaskStatus } from "@/lib/types";
import * as api from "@/lib/api";
import { filterByStatus, nextStatus, searchByTitle } from "@/lib/task-utils";
import { TaskForm } from "./TaskForm";
import { FilterBar } from "./FilterBar";
import { TaskList, type ListState } from "./TaskList";

export function TaskTracker() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [state, setState] = useState<ListState>("loading");
  const [status, setStatus] = useState<TaskStatus | "all">("all");
  const [query, setQuery] = useState("");
  const [announcement, setAnnouncement] = useState("");

  const load = useCallback(async () => {
    setState("loading");
    try {
      const data = await api.fetchTasks();
      setTasks(data.tasks);
      setState("ready");
    } catch {
      setState("error");
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  // Derived data is calculated, never stored as extra state.
  const visible = useMemo(
    () => searchByTitle(filterByStatus(tasks, status), query),
    [tasks, status, query]
  );

  async function handleAdd(title: string, assignee: string) {
    const created = await api.createTask(title, assignee);
    setTasks((prev) => [created, ...prev]);
    setAnnouncement(`Added "${created.title}".`);
  }

  async function handleToggle(task: Task) {
    const updated = await api.updateTask(task.id, { status: nextStatus(task.status) });
    setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    setAnnouncement(
      updated.status === "done"
        ? `Completed "${updated.title}".`
        : `Reopened "${updated.title}".`
    );
  }

  async function handleEdit(task: Task, title: string) {
    const updated = await api.updateTask(task.id, { title });
    setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    setAnnouncement(`Renamed task to "${updated.title}".`);
  }

  async function handleDelete(task: Task) {
    await api.deleteTask(task.id);
    setTasks((prev) => prev.filter((t) => t.id !== task.id));
    setAnnouncement(`Deleted "${task.title}".`);
  }

  return (
    <section aria-label="Task tracker">
      <TaskForm onAdd={handleAdd} />
      <FilterBar status={status} query={query} onStatusChange={setStatus} onQueryChange={setQuery} />
      <TaskList
        state={state}
        tasks={visible}
        hasAnyTasks={tasks.length > 0}
        onToggle={handleToggle}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onRetry={load}
      />
      {/* Screen readers hear what changed without hunting the page. */}
      <div aria-live="polite" className="sr-only">
        {announcement}
      </div>
    </section>
  );
}
