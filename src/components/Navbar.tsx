"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/create", label: "Create" },
  { href: "/gallery", label: "Gallery" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-3 z-50 px-3">
      <nav
        className="glass-shell mx-auto flex min-h-12 w-full max-w-[90rem] items-center justify-between gap-3 px-3 sm:px-4"
        aria-label="Main navigation"
      >
        <Link href="/" className="group inline-flex shrink-0 items-center gap-3">
          <span className="glass-key flex size-8 items-center justify-center bg-[linear-gradient(135deg,rgba(255,255,255,0.22),rgba(125,211,252,0.1))] text-xs font-semibold text-white">
            AM
          </span>
          <span className="hidden text-sm font-semibold uppercase text-white sm:inline">
            AvatarMuse
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <div className="glass-panel relative flex items-center gap-0.5 p-0.5">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-md px-2.5 py-1.5 text-sm transition sm:px-4 ${
                  pathname === item.href
                    ? "glass-key bg-white/[0.09] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]"
                    : "text-zinc-300 hover:bg-white/[0.075] hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <Link
            href="/create"
            className="glass-key hidden size-10 items-center justify-center bg-violet-200/10 text-xl leading-none text-violet-100 sm:flex"
            aria-label="Start creating"
          >
            +
          </Link>
        </div>
      </nav>
    </header>
  );
}
