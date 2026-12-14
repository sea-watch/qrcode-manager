import { NextResponse } from "next/server";

import { findQRCodeByCodeOrSlug, recordVisit } from "@/lib/qr-storage";

const NO_STORE = { "Cache-Control": "private, no-store" };

export async function handleRedirect(where: { friendlySlug?: string; code?: string }, request: Request) {
  const qr = await findQRCodeByCodeOrSlug({
    slug: where.friendlySlug,
    code: where.code
  });

  if (!qr) {
    return NextResponse.json({ error: "Not found" }, { status: 404, headers: NO_STORE });
  }

  if (!qr.isActive) {
    return NextResponse.json({ error: "Inactive" }, { status: 410, headers: NO_STORE });
  }

  // Netlify sets x-nf-client-connection-ip itself; the first x-forwarded-for
  // entry is client-controlled, so only use it as a fallback (e.g. local dev).
  const forwardedFor = request.headers.get("x-forwarded-for");
  const ip =
    request.headers.get("x-nf-client-connection-ip") ??
    forwardedFor?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip");
  const userAgent = request.headers.get("user-agent");
  const referrer = request.headers.get("referer");

  await recordVisit({
    qrCodeId: qr.id,
    userAgent,
    referrer,
    ip
  });

  // Never cache redirects: a cached redirect skips visit tracking and keeps
  // working after a code is deactivated or retargeted.
  const response = NextResponse.redirect(qr.targetUrl, { status: 302 });
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}
