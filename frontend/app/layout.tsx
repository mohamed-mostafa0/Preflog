import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import "@fontsource/inter/latin-400.css";
import "@fontsource/cormorant-garamond/latin-300.css";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Preflog", template: "%s | Preflog" },
  description: "Verify targets for API performance testing with Preflog.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-type="software">
      <body>
        <a className="skip-link" href="#content">Skip to content</a>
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
        {children}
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
      </body>
    </html>
  );
}



