import Link from "next/link";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import SiteHeader from "@/app/SiteHeader";
import { authOptions } from "@/lib/auth";

export default async function HomePage() {
  const session = await getServerSession(authOptions);

  if (session) {
    redirect("/admin");
  }

  return (
    <>
      <SiteHeader />
      <main className="landing">
        <div className="landing-inner">
          <section className="landing-panel" aria-labelledby="landing-title">
            <div className="landing-copy">
              <h1 id="landing-title">QR Code Manager</h1>
              <p>
                Create QR codes for flyers, posters and events, change where they lead at any time, and see how often
                they are scanned.
              </p>
            </div>
            <Link className="button slab" href="/auth?callbackUrl=/admin">
              <span>Sign in with your Sea-Watch account</span>
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M4 12h15M13 6l6 6-6 6" />
              </svg>
            </Link>
          </section>
        </div>
      </main>
    </>
  );
}
