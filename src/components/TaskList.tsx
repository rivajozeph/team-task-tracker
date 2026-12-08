"use client";

import type { Task } from "@/lib/types";
import { TaskItem } from "./TaskItem";

export type ListState = "loading" | "error" | "ready";

interface TaskListProps {
  state: ListState;
  tasks: Task[];
  hasAnyTasks: boolean;
  onToggle: (task: Task) => Promise<void>;
  onEdit: (task: Task, title: string) => Promise<void>;
  onDelete: (task: Task) => Promise<void>;
  onRetry: () => void;
}

// One component owns the three states every list needs:
// loading, error and empty. The list itself is the fourth.
export function TaskList({ state, tasks, hasAnyTasks, onToggle, onEdit, onDelete, onRetry }: TaskListProps) {
  if (state === "loading") {
    return (
      <div aria-label="Loading tasks" aria-busy="true">
        <div className="skeleton-row" />
        <div className="skeleton-row" />
        <div className="skeleton-row" />
        <p className="state-message">Loading tasks...</p>
      </div>
    );
  }

  if (state === "error") {
    return (
      <div className="state-message error" role="alert">
        <p>Could not load tasks. Check your connection and try again.</p>
        <button type="button" className="primary" onClick={onRetry}>
          Retry
        </button>
      </div>
    );
  }

  if (!hasAnyTasks) {
    return (
      <p className="state-message">No tasks yet. Add the team&apos;s first task above.</p>
    );
  }

  if (tasks.length === 0) {
    return (
      <p className="state-message">No tasks match this filter or search. Try widening it.</p>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </ul>
  );
}
