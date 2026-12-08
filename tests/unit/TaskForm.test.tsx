import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { TaskForm } from "@/components/TaskForm";

describe("TaskForm", () => {
  it("submits the trimmed title and assignee, then clears the fields", async () => {
    const onAdd = vi.fn().mockResolvedValue(undefined);
    render(<TaskForm onAdd={onAdd} />);
    const user = userEvent.setup();

    await user.type(screen.getByLabelText("Task title"), "  Ship the release  ");
    await user.type(screen.getByLabelText("Assignee"), "Diva");
    await user.click(screen.getByRole("button", { name: "Add task" }));

    expect(onAdd).toHaveBeenCalledWith("  Ship the release  ", "Diva");
    expect(screen.getByLabelText("Task title")).toHaveValue("");
  });

  it("refuses an empty title and shows an error instead of calling onAdd", async () => {
    const onAdd = vi.fn();
    render(<TaskForm onAdd={onAdd} />);
    const user = userEvent.setup();

    await user.click(screen.getByRole("button", { name: "Add task" }));

    expect(onAdd).not.toHaveBeenCalled();
    expect(screen.getByRole("alert")).toHaveTextContent("A task needs a title.");
  });
});
