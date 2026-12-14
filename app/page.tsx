import Link from "next/link";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { authOptions } from "@/lib/auth";

export default async function HomePage() {
  const session = await getServerSession(authOptions);

  if (session) {
    redirect("/admin");
  }

  return (
    <main>
      <div className="page" style={{ minHeight: "100vh", display: "grid", placeItems: "center" }}>
        <section className="card section" style={{ maxWidth: 560, textAlign: "center" }}>
          <div className="section-title" style={{ justifyContent: "center" }}>
            <h1>QR Code Manager</h1>
          </div>
          <p style={{ margin: "0 0 20px", color: "var(--ink-soft)" }}>
            Sign in to manage QR codes, update destinations, and review scan traffic.
          </p>
          <Link className="button" href="/auth?callbackUrl=/admin">
            Sign in
          </Link>
        </section>
      </div>
    </main>
  );
}
