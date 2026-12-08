import { describe, expect, it } from "vitest";
import { filterByStatus, isValidTitle, nextStatus, searchByTitle } from "@/lib/task-utils";
import type { Task } from "@/lib/types";

function makeTask(id: string, title: string, status: Task["status"]): Task {
  return { id, title, assignee: "Riva", status, createdAt: "2026-01-01", updatedAt: "2026-01-01" };
}

const tasks = [
  makeTask("1", "Fix the login bug", "todo"),
  makeTask("2", "Review the design", "in_progress"),
  makeTask("3", "Fix the typo", "done"),
];

describe("filterByStatus", () => {
  it("returns every task for 'all'", () => {
    expect(filterByStatus(tasks, "all")).toHaveLength(3);
  });

  it("keeps only tasks with the chosen status", () => {
    expect(filterByStatus(tasks, "todo").map((t) => t.id)).toEqual(["1"]);
  });
});

describe("searchByTitle", () => {
  it("matches case-insensitively", () => {
    expect(searchByTitle(tasks, "FIX")).toHaveLength(2);
  });

  it("returns everything for a blank search", () => {
    expect(searchByTitle(tasks, "   ")).toHaveLength(3);
  });
});

describe("nextStatus", () => {
  it("marks an open task done and a done task open again", () => {
    expect(nextStatus("todo")).toBe("done");
    expect(nextStatus("done")).toBe("todo");
  });
});

describe("isValidTitle", () => {
  it("rejects empty and whitespace-only titles", () => {
    expect(isValidTitle("")).toBe(false);
    expect(isValidTitle("   ")).toBe(false);
    expect(isValidTitle("Write tests")).toBe(true);
  });
});
