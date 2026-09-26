import Link from "next/link";
import { LogoMark } from "@/components/logo-mark";
import { SiteNav } from "@/components/site-nav";
import { address } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="site-header flex flex-wrap items-center justify-between gap-4 border-b-2 border-ink py-[0.85rem]">
      <Link href="/" className="flex min-w-0 items-center gap-[0.7rem] no-underline">
        <LogoMark className="size-[46px] shrink-0 border-[1.5px] border-ink bg-chalk" />
        <span>
          <strong className="font-display block text-[0.92rem] leading-[1.12] font-bold tracking-[-0.015em] uppercase">
            Supreme Produce
            <br />
            Group
          </strong>
          <em className="mt-[0.1rem] block text-[0.7rem] font-medium text-steel not-italic">
            {address.street} · {address.locality}
          </em>
        </span>
      </Link>
      <SiteNav />
    </header>
  );
}
