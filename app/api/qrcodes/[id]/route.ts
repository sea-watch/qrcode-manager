import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

import { authOptions } from "@/lib/auth";
import { requireCsrf } from "@/lib/csrf";
import { deleteQRCode, getVisitCount, updateQRCode } from "@/lib/qr-storage";
import { isUuid } from "@/lib/validation";

export async function PUT(request: Request, context: { params: Promise<{ id: string }> }) {
  const csrfError = await requireCsrf(request);
  if (csrfError) return csrfError;

  const { id } = await context.params;
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isUuid(id)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const name = body.name ? String(body.name).trim() : undefined;
  const targetUrl = body.targetUrl ? String(body.targetUrl).trim() : undefined;
  const friendlySlug =
    body.friendlySlug === "" ? null : body.friendlySlug ? String(body.friendlySlug).trim() : undefined;
  const isActive = typeof body.isActive === "boolean" ? body.isActive : undefined;

  const updated = await updateQRCode({
    userId: session.user.id,
    id,
    name,
    targetUrl,
    friendlySlug,
    isActive
  });

  if (!updated) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  if ("error" in updated) {
    return NextResponse.json({ error: updated.error }, { status: updated.status });
  }

  const visits = await getVisitCount(updated.id);
  return NextResponse.json({ ...updated, _count: { visits } });
}

export async function DELETE(request: Request, context: { params: Promise<{ id: string }> }) {
  const csrfError = await requireCsrf(request);
  if (csrfError) return csrfError;

  const { id } = await context.params;
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isUuid(id)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const deleted = await deleteQRCode(session.user.id, id);
  if (!deleted) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
