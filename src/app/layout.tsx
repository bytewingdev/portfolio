import "./globals.css";
import Link from "next/link";
import ThemeToggle from "./components/ThemeToggle";
import ConstellationBackground from "./components/ConstellationBackground";

export const metadata = {
  title: "Portfolio",
  description: "Anonymous portfolio site",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className="min-h-screen bg-gray-50 text-gray-800">
        <header className="border-b bg-white">
          <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
            <Link href="/" className="text-xl font-bold">Bytewing</Link>
            <div className="flex gap-6 text-sm">
              <Link href="/" className="hover:opacity-70">Home</Link>
              <Link href="/works" className="hover:opacity-70">Works</Link>
              <Link href="/about" className="hover:opacity-70">About</Link>
              <Link href="/contact" className="hover:opacity-70">Contact</Link>
            </div>
          </nav>
        </header>
        <main className="mx-auto max-w-5xl p-6">
              <ThemeToggle/>
          {children}
          <ConstellationBackground/>
        </main>
        <footer className="mx-auto max-w-5xl px-6 py-12 text-sm text-gray-500">
          © {new Date().getFullYear()} Bytewing
        </footer>
      </body>
    </html>
  );
}
