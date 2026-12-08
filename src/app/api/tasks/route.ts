import { NextResponse } from "next/server";
import { addTask, listTasks } from "./store";

const MOCK_DELAY_MS = 400;
const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function GET(request: Request) {
  await delay(MOCK_DELAY_MS); // pretend network, so loading states are real
  // ?fail=1 lets anyone demo the error state on purpose.
  if (new URL(request.url).searchParams.get("fail") === "1") {
    return NextResponse.json({ error: "Could not load tasks. Try again." }, { status: 500 });
  }
  return NextResponse.json({ tasks: listTasks() });
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as {
    title?: string;
    assignee?: string;
  } | null;
  if (!body?.title || body.title.trim().length === 0) {
    return NextResponse.json({ error: "A task needs a title." }, { status: 400 });
  }
  const task = addTask(body.title, body.assignee ?? "");
  return NextResponse.json(task, { status: 201 });
}
