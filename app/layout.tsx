import type { Metadata } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import Link from "next/link";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.qpedrick.dev"),
  title: {
    default: "Quinton Ulysses Pedrick",
    template: "%s · Quinton Ulysses Pedrick",
  },
  description: "Builder · Engineer · Photographer",
  openGraph: {
    title: "Quinton Ulysses Pedrick",
    url: "https://www.qpedrick.dev",
    siteName: "qpedrick.dev",
    type: "website",
  },
  alternates: { canonical: "/" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-neutral-50 text-neutral-900">
        <header className="sticky top-0 z-50 backdrop-blur bg-white/60 border-b">
          <nav className="mx-auto max-w-6xl px-4 h-14 flex items-center justify-between">
            <Link href="/" className="font-semibold">QP</Link>
            <div className="flex items-center gap-5 text-sm">
              <Link href="/work">Work</Link>
              <Link href="/photos">Photos</Link>
              <Link href="/journal">Journal</Link>
              <Link href="/about">About</Link>
              <Link href="/resume">Résumé</Link>
              <Link href="/contact" className="btn btn-primary">Contact</Link>
            </div>
          </nav>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-10">{children}</main>
        <footer className="mx-auto max-w-6xl px-4 py-10 text-sm text-neutral-600">
          © {new Date().getFullYear()} Quinton Ulysses Pedrick · Built with Next.js · <span className="text-gold-500">▲</span>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}