import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { QueryProvider } from "@/components/providers/QueryProvider";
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
        <SiteHeader />
        <QueryProvider>{children}</QueryProvider>
        <SiteFooter />
      </body>
    </html>
  );
}



