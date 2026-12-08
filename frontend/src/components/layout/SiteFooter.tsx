import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-wrap">
        <Link className="wordmark" href="/">Preflog</Link>
        <nav aria-label="Footer">
          <Link href="/docs/vercel">Vercel setup</Link>
          <Link href="/eula">Terms</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/support">Support</Link>
        </nav>
      </div>
    </footer>
  );
}
