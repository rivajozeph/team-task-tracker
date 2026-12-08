import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { TaskList } from "@/components/TaskList";
import type { Task } from "@/lib/types";

const noop = vi.fn().mockResolvedValue(undefined);
const baseProps = {
  onToggle: noop,
  onEdit: noop,
  onDelete: noop,
  onRetry: vi.fn(),
};

function makeTask(id: string, title: string): Task {
  return { id, title, assignee: "Riva", status: "todo", createdAt: "2026-01-01", updatedAt: "2026-01-01" };
}

describe("TaskList states", () => {
  it("shows the loading state", () => {
    render(<TaskList {...baseProps} state="loading" tasks={[]} hasAnyTasks={false} />);
    expect(screen.getByLabelText("Loading tasks")).toBeInTheDocument();
  });

  it("shows the error state with a retry button", () => {
    render(<TaskList {...baseProps} state="error" tasks={[]} hasAnyTasks={false} />);
    expect(screen.getByRole("alert")).toHaveTextContent("Could not load tasks");
    expect(screen.getByRole("button", { name: "Retry" })).toBeInTheDocument();
  });

  it("shows the empty state when the team has no tasks", () => {
    render(<TaskList {...baseProps} state="ready" tasks={[]} hasAnyTasks={false} />);
    expect(screen.getByText(/No tasks yet/)).toBeInTheDocument();
  });

  it("shows a no-match message when filters hide everything", () => {
    render(<TaskList {...baseProps} state="ready" tasks={[]} hasAnyTasks={true} />);
    expect(screen.getByText(/No tasks match/)).toBeInTheDocument();
  });

  it("renders one list item per task", () => {
    render(
      <TaskList {...baseProps} state="ready" tasks={[makeTask("1", "One"), makeTask("2", "Two")]} hasAnyTasks />
    );
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
  });
});
