import Link from "next/link";
import type { ReactNode } from "react";

export default function SiteHeader({ children }: { children?: ReactNode }) {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link href="/" className="logo-box" aria-label="QR Code Manager home">
          <img src="/sea-watch-logo.svg" alt="Sea-Watch" width={84} height={76} />
        </Link>
        <span className="site-name">QR Code Manager</span>
        {children ? <div className="site-header-aside">{children}</div> : null}
      </div>
    </header>
  );
}
