"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import clsx from "clsx";
import TLLogo from "./icons/TLLogo";
import ThemeToggle from "./theme-toggle";

const links = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Writing" },
  { href: "/experiments", label: "Lab" },
];

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar({
  initialTheme,
}: {
  initialTheme: "dark" | "light";
}) {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;

  return (
    <header className="fixed inset-x-0 top-0 z-40 h-[var(--h-navbar)]">
      <div className="w-section flex h-full items-center justify-between">
        <Link
          href="/"
          aria-label="Home"
          className="home-mark bg-bg p-2 -ml-2 text-ink"
          onClick={() => setOpenPath(null)}
        >
          <TLLogo className="size-7" />
        </Link>

        <nav className="hidden items-center gap-7 bg-bg px-4 py-2 -mr-4 md:flex" aria-label="Primary">
          {links.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(
                  "relative text-sm transition-colors",
                  active ? "text-ink underline decoration-2 underline-offset-[0.4em]" : "link-draw text-ink"
                )}
                aria-current={active ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
          <ThemeToggle initialTheme={initialTheme} />
        </nav>

        <div className="-mr-2 flex items-center gap-2 bg-bg p-2 md:hidden">
          <ThemeToggle initialTheme={initialTheme} />
          <button
            type="button"
            className="grid size-9 place-items-center text-ink"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpenPath(open ? null : pathname)}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="h-[calc(100svh-var(--h-navbar))] bg-bg md:hidden">
          <nav className="w-section flex flex-col gap-2 py-8" aria-label="Mobile">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpenPath(null)}
                className={clsx(
                  "py-1 font-display text-6xl",
                  isActive(pathname, link.href) ? "text-ink" : "link-draw text-muted"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
