import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="site-header">
      <nav className="nav-wrap" aria-label="Main navigation">
        <Link className="wordmark" href="/" aria-label="Preflog home">
          Preflog
        </Link>
        <div className="nav-links">
          <Link href="/docs/vercel">Docs</Link>
          <Link href="/sign-in">Sign in</Link>
        </div>
      </nav>
    </header>
  );
}
