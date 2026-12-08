"use client";

import { useState } from "react";
import { isValidTitle } from "@/lib/task-utils";

interface TaskFormProps {
  onAdd: (title: string, assignee: string) => Promise<void>;
}

export function TaskForm({ onAdd }: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [assignee, setAssignee] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isValidTitle(title)) {
      setError("A task needs a title.");
      return;
    }
    setError("");
    setSaving(true);
    try {
      await onAdd(title, assignee);
      setTitle("");
      setAssignee("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save the task.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="task-form card" onSubmit={handleSubmit} aria-label="Add a task">
      <div className="field">
        <label htmlFor="new-title">Task title</label>
        <input
          id="new-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Review the pull request"
          autoComplete="off"
        />
      </div>
      <div className="field">
        <label htmlFor="new-assignee">Assignee</label>
        <input
          id="new-assignee"
          value={assignee}
          onChange={(e) => setAssignee(e.target.value)}
          placeholder="e.g. Riva"
          autoComplete="off"
        />
      </div>
      <button type="submit" className="primary" disabled={saving}>
        {saving ? "Adding..." : "Add task"}
      </button>
      {error ? (
        <p className="form-error" role="alert">
          {error}
        </p>
      ) : null}
    </form>
  );
}
