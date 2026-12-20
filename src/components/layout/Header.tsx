"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { DragonflyEmblem } from "@/components/brand/DragonflyEmblem";
import { NAV_ITEMS } from "@/lib/content";
import { SITE_NAME } from "@/lib/constants";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string) {
  const path = href.split("#")[0] || "/";
  if (path === "/") return pathname === "/";
  if (href.includes("#")) return false;
  return pathname === path || pathname.startsWith(`${path}/`);
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-forest shadow-md shadow-forest/20">
      <div className="mx-auto flex max-w-[90rem] items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="flex min-h-12 shrink-0 items-center gap-2 rounded-md focus-visible:outline-none focus-visible:outline-white"
          onClick={() => setOpen(false)}
          aria-label={SITE_NAME}
        >
          <DragonflyEmblem className="h-11 w-11 sm:h-12 sm:w-12" priority />
          <span className="hidden font-display text-base leading-tight text-white xl:inline 2xl:text-lg">
            {SITE_NAME}
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "tap-target inline-flex items-center whitespace-nowrap rounded-full px-2 text-sm font-medium transition-colors xl:px-2.5 xl:text-[0.95rem]",
                  active
                    ? "bg-white/15 text-white"
                    : "text-white/90 hover:bg-white/10 hover:text-white",
                )}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          className="tap-target inline-flex items-center justify-center rounded-full border border-white/40 px-4 text-base font-semibold text-white lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <div
        id="mobile-nav"
        hidden={!open}
        className="border-t border-white/15 bg-forest-mid lg:hidden"
      >
        <nav aria-label="Mobile" className="mx-auto flex max-w-6xl flex-col px-4 py-2 sm:px-6">
          {NAV_ITEMS.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "tap-target flex items-center rounded-full px-3 text-lg font-medium",
                  active ? "bg-white/15 text-white" : "text-white/90",
                )}
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {item.mobileLabel}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
