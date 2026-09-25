"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { nav } from "@/lib/site";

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
    <nav aria-label="Primary">
      <button
        type="button"
        className="inline-flex min-h-11 items-center px-3 text-sm font-semibold md:hidden"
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
        className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col border-b border-line bg-paper px-3 py-2 md:static md:flex md:flex-row md:items-center md:border-0 md:bg-transparent md:p-0`}
      >
        {nav.map((item) => {
          const current = pathname === item.href;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={current ? "page" : undefined}
                className="nav-link inline-flex min-h-11 items-center px-3 text-sm font-medium"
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
