// One shared type for the whole app. Status is a union, not a plain string,
// so TypeScript rejects typos like "donee" at compile time.
export type TaskStatus = "todo" | "in_progress" | "done";

export interface Task {
  id: string;
  title: string;
  assignee: string;
  status: TaskStatus;
  createdAt: string;
  updatedAt: string;
}

export const STATUS_LABELS: Record<TaskStatus, string> = {
  todo: "To do",
  in_progress: "In progress",
  done: "Done",
};
