import Link from "next/link";

export function Header() {
  return (
    <header className="border-b bg-white/80 backdrop-blur sticky top-0 z-50">
      <div className="mx-auto max-w-5xl flex items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <span className="text-2xl">🦐</span>
          <span className="text-shrimp-600">虾BTI</span>
        </Link>
        <nav className="flex gap-6 text-sm">
          <Link href="/types" className="hover:text-shrimp-500">虾格百科</Link>
          <Link href="/gallery" className="hover:text-shrimp-500">测评画廊</Link>
          <a href="https://a2hmarket.ai" className="hover:text-shrimp-500" target="_blank" rel="noopener">a2hmarket</a>
        </nav>
      </div>
    </header>
  );
}
