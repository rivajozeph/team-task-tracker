import { NextResponse } from "next/server";
import { patchTask, removeTask } from "../store";

type Params = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Params) {
  const { id } = await params;
  const body = (await request.json().catch(() => null)) as {
    title?: string;
    assignee?: string;
    status?: "todo" | "in_progress" | "done";
  } | null;
  if (!body) {
    return NextResponse.json({ error: "Nothing to update." }, { status: 400 });
  }
  if (body.title !== undefined && body.title.trim().length === 0) {
    return NextResponse.json({ error: "A task needs a title." }, { status: 400 });
  }
  const updated = patchTask(id, body);
  if (!updated) {
    return NextResponse.json({ error: "Task not found." }, { status: 404 });
  }
  return NextResponse.json(updated);
}

export async function DELETE(_request: Request, { params }: Params) {
  const { id } = await params;
  if (!removeTask(id)) {
    return NextResponse.json({ error: "Task not found." }, { status: 404 });
  }
  return new NextResponse(null, { status: 204 });
}
