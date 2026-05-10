import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Curlita — curated cosmetic lawsuit lookup",
  description:
    "Search a manually curated list of illustrative legal rows tied to beauty products. Not legal advice; false negatives are expected outside the database.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--color-curl-cream)] font-sans text-[var(--color-curl-body)]">
        <a
          href="#main"
          className="sr-only rounded-md bg-[var(--color-curl-ink)] text-sm font-medium text-[var(--color-curl-cream)] focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-curl-accent)]"
        >
          Skip to content
        </a>
        <header className="border-b border-[var(--color-curl-line)] bg-white/90 px-4 py-3 backdrop-blur">
          <nav
            className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 text-sm font-medium text-[var(--color-curl-ink)]"
            aria-label="Site"
          >
            <Link
              href="/"
              className="rounded-md px-2 py-1 hover:bg-[var(--color-curl-panel)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-curl-accent)]"
            >
              Lawsuit lookup
            </Link>
            <span className="hidden text-[var(--color-curl-muted)] sm:inline" aria-hidden>
              ·
            </span>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/hair"
                className="rounded-md px-2 py-1 hover:bg-[var(--color-curl-panel)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-curl-accent)]"
              >
                Hair education
              </Link>
              <Link
                href="/universe"
                className="rounded-md px-2 py-1 hover:bg-[var(--color-curl-panel)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-curl-accent)]"
              >
                Universe
              </Link>
            </div>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
