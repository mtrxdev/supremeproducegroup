"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { nav } from "@/lib/site";

function isCurrent(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteNav() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const menuId = useId();

  useEffect(() => {
    if (!open) {
      return;
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenPath(null);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <nav aria-label="Primary" className="contents">
      <button
        type="button"
        className="font-display inline-flex min-h-11 items-center border-[1.5px] border-ink bg-chalk px-3 text-[0.78rem] font-bold tracking-[0.06em] uppercase md:hidden"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => {
          setOpenPath(open ? null : pathname);
        }}
      >
        {open ? "Close" : "Menu"}
      </button>
      <ul
        id={menuId}
        className={`${open ? "flex" : "hidden"} mt-2 w-full flex-col gap-[0.3rem] md:mt-0 md:flex md:w-auto md:flex-row md:flex-wrap md:justify-end`}
      >
        {nav.map((item) => {
          const current = isCurrent(pathname, item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={current ? "page" : undefined}
                className={`inline-flex min-h-9 items-center border px-[0.68rem] py-[0.42rem] text-[0.8rem] font-semibold no-underline ${
                  current
                    ? "border-ink bg-ink text-chalk"
                    : "border-bound bg-chalk text-ink hover:border-ink"
                } ${open ? "w-full justify-start" : ""}`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
