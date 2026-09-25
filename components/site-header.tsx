import Link from "next/link";
import { SiteNav } from "@/components/site-nav";
import { siteName } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-paper pt-[env(safe-area-inset-top)]">
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-2 md:px-8">
        <Link href="/" className="min-h-11 inline-flex items-center no-underline">
          <span className="font-display text-lg leading-none tracking-[-0.02em]">
            {siteName}
          </span>
        </Link>
        <SiteNav />
      </div>
    </header>
  );
}
