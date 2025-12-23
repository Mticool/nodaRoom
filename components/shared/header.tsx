import Link from "next/link";

export function Header() {
  return (
    <header className="border-b border-border">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold">
          NodaRoom
        </Link>
        <nav className="flex gap-6">
          <Link href="/" className="text-sm hover:text-primary transition-colors">
            Home
          </Link>
          <Link href="/generate" className="text-sm hover:text-primary transition-colors">
            Generate
          </Link>
          <Link href="/gallery" className="text-sm hover:text-primary transition-colors">
            Gallery
          </Link>
        </nav>
      </div>
    </header>
  );
}
