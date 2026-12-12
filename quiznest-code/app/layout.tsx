import "./globals.css";
import Link from "next/link";
import Script from "next/script";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "QuizNest: Free Quizzes & Trivia", template: "%s | QuizNest" },
  description: "Play free quizzes and trivia, or publish your own and earn.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const adId = process.env.NEXT_PUBLIC_ADSENSE_ID; // e.g. ca-pub-1234567890
  return (
    <html lang="en">
      <body className="bg-stone-50 text-stone-900 antialiased">
        {adId && <Script async strategy="afterInteractive" crossOrigin="anonymous"
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adId}`} />}
        <header className="sticky top-0 z-10 border-b bg-stone-50/90 backdrop-blur">
          <nav className="mx-auto flex max-w-5xl items-center gap-4 p-3 text-sm">
            <Link href="/" className="mr-auto text-xl font-extrabold text-violet-600">QuizNest</Link>
            <Link href="/">Home</Link><Link href="/create">Create</Link><Link href="/dashboard">Dashboard</Link><Link href="/login">Login</Link>
          </nav>
        </header>
        <main className="mx-auto max-w-5xl p-4 pb-16">{children}</main>
        <footer className="mx-auto max-w-5xl p-4 pb-10 text-xs text-stone-500">
          <Link href="/about">About</Link> · <Link href="/contact">Contact</Link> · <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link>
        </footer>
      </body>
    </html>
  );
}
