// The money path, end to end: a user adds a task, completes it, filters to
// done work, searches, and deletes it. No waitForTimeout: every step waits
// for something real on screen.
import { expect, test } from "@playwright/test";

test("add, complete, filter, search and delete a task", async ({ page }) => {
  const title = `E2E task ${Date.now()}`;

  await page.goto("/");

  // Create
  await page.getByLabel("Task title").fill(title);
  await page.getByLabel("Assignee").fill("Riva");
  await page.getByRole("button", { name: "Add task" }).click();
  const item = page.locator("li", { hasText: title });
  await expect(item).toBeVisible();

  // Complete
  await item.getByRole("button", { name: "Complete" }).click();
  await expect(item.getByText("Done")).toBeVisible();

  // Filter by status
  await page.getByLabel("Filter by status").selectOption("done");
  await expect(item).toBeVisible();

  // Search by title
  await page.getByLabel("Search by title").fill("no such task exists");
  await expect(page.getByText(/No tasks match/)).toBeVisible();
  await page.getByLabel("Search by title").clear();

  // Delete
  await item.getByRole("button", { name: `Delete ${title}` }).click();
  await expect(item).toHaveCount(0);
});
