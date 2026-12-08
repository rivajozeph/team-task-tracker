// An axe scan that runs in CI, so "no serious violations" is checked by a
// test, not by memory. This is the check AI-written code most often skips.
import { render } from "@testing-library/react";
import axe from "axe-core";
import { describe, expect, it, vi } from "vitest";
import { TaskList } from "@/components/TaskList";
import { TaskForm } from "@/components/TaskForm";
import { FilterBar } from "@/components/FilterBar";
import type { Task } from "@/lib/types";

const noop = vi.fn().mockResolvedValue(undefined);

const tasks: Task[] = [
  { id: "1", title: "Fix the login bug", assignee: "Riva", status: "todo", createdAt: "2026-01-01", updatedAt: "2026-01-01" },
];

describe("accessibility (axe)", () => {
  it("the populated list has no serious violations", async () => {
    const { container } = render(
      <main>
        <TaskForm onAdd={noop} />
        <FilterBar status="all" query="" onStatusChange={() => {}} onQueryChange={() => {}} />
        <TaskList
          state="ready"
          tasks={tasks}
          hasAnyTasks
          onToggle={noop}
          onEdit={noop}
          onDelete={noop}
          onRetry={() => {}}
        />
      </main>
    );
    const results = await axe.run(container);
    const serious = results.violations.filter(
      (v: { impact?: string | null }) => v.impact === "serious" || v.impact === "critical"
    );
    expect(serious).toEqual([]);
  });
});
