import Link from "next/link";
import { Building2 } from "lucide-react";
import { publicNav, portalLink } from "@/lib/navigation";

export function PublicHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600">
            <Building2 className="h-5 w-5 text-white" />
          </div>
          <span className="text-lg font-bold text-zinc-900">ImobiSys</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {publicNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-zinc-600 transition-colors hover:text-blue-600"
            >
              {item.title}
            </Link>
          ))}
        </nav>

        <Link
          href={portalLink.href}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
        >
          {portalLink.title}
        </Link>
      </div>
    </header>
  );
}
