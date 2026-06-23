"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Building2, LogOut } from "lucide-react";
import { dashboardNav } from "@/lib/navigation";
import { cn } from "@/lib/utils";

export function DashboardNavbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-[#1e2d4a] text-white">
        <div className="mx-auto flex h-[64px] max-w-[1600px] items-center gap-4 px-5 lg:gap-6 lg:px-8">
          <Link
            href="/dashboard"
            className="flex shrink-0 items-center justify-center"
            aria-label="ImobiSys"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-white/10">
              <Building2 className="h-[18px] w-[18px] text-white" />
            </div>
          </Link>

          <nav className="flex min-w-0 flex-1 items-center justify-center gap-0.5 lg:gap-1">
            {dashboardNav.map((item) => {
              const isActive =
                item.href === "/dashboard"
                  ? pathname === "/dashboard"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2 rounded-md px-2.5 py-2.5 text-[13px] font-medium transition-colors lg:px-3.5",
                    isActive
                      ? "bg-white/15 text-white"
                      : "text-white/75 hover:bg-white/10 hover:text-white"
                  )}
                >
                  <item.icon className="h-4 w-4 shrink-0 opacity-90" />
                  <span className="hidden whitespace-nowrap lg:inline">
                    {item.title}
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2.5 lg:gap-3">
            <button
              type="button"
              className="rounded-full p-0.5 ring-2 ring-[#4285f4] ring-offset-1 ring-offset-[#1e2d4a] transition-opacity hover:opacity-90"
              aria-label="Perfil de Davide"
              title="Davide Bergamaschi"
            >
              <Image
                src="/avatar-davide.png"
                alt="Davide Bergamaschi"
                width={36}
                height={36}
                className="h-9 w-9 rounded-full object-cover"
              />
            </button>

            <button
              type="button"
              className="relative flex h-9 w-9 items-center justify-center rounded-md bg-[#e8913a] text-white transition-colors hover:bg-[#f09a45]"
              aria-label="Notificações"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-sm bg-[#c0392b] px-1 text-[10px] font-bold">
                3
              </span>
            </button>

            <button
              type="button"
              className="flex h-9 w-9 items-center justify-center rounded-md text-white/80 transition-colors hover:bg-white/10 hover:text-white"
              aria-label="Sair"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
