"use client";

import { useState } from "react";
import { STATUS_LABELS, type Task } from "@/lib/types";
import { isValidTitle } from "@/lib/task-utils";

interface TaskItemProps {
  task: Task;
  onToggle: (task: Task) => Promise<void>;
  onEdit: (task: Task, title: string) => Promise<void>;
  onDelete: (task: Task) => Promise<void>;
}

export function TaskItem({ task, onToggle, onEdit, onDelete }: TaskItemProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(task.title);
  const [busy, setBusy] = useState(false);

  async function run(action: () => Promise<void>) {
    setBusy(true);
    try {
      await action();
    } finally {
      setBusy(false);
    }
  }

  async function saveEdit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isValidTitle(draft)) return;
    await run(async () => {
      await onEdit(task, draft);
      setEditing(false);
    });
  }

  if (editing) {
    return (
      <li className="task-item">
        <form onSubmit={saveEdit} style={{ display: "flex", gap: "0.5rem", flex: 1 }}>
          <label className="sr-only" htmlFor={`edit-${task.id}`}>
            Edit task title
          </label>
          <input
            id={`edit-${task.id}`}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setDraft(task.title);
                setEditing(false);
              }
            }}
            autoFocus
            style={{ flex: 1 }}
          />
          <button type="submit" disabled={busy}>
            Save
          </button>
          <button
            type="button"
            onClick={() => {
              setDraft(task.title);
              setEditing(false);
            }}
          >
            Cancel
          </button>
        </form>
      </li>
    );
  }

  return (
    <li className="task-item">
      <span className={`title${task.status === "done" ? " done" : ""}`}>{task.title}</span>
      <span className="badge">{task.assignee}</span>
      <span className="badge">{STATUS_LABELS[task.status]}</span>
      <button type="button" disabled={busy} onClick={() => run(() => onToggle(task))}>
        {task.status === "done" ? "Reopen" : "Complete"}
      </button>
      <button type="button" disabled={busy} onClick={() => setEditing(true)}>
        Edit
      </button>
      <button
        type="button"
        className="danger"
        disabled={busy}
        aria-label={`Delete ${task.title}`}
        onClick={() => run(() => onDelete(task))}
      >
        Delete
      </button>
    </li>
  );
}
