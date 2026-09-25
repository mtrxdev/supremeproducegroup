import Link from "next/link";
import { addressLine, mapsHref, phoneDisplay, phoneHref, salesEmail, siteName } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 md:flex-row md:items-end md:justify-between md:px-8">
        <div className="max-w-[42ch]">
          <p className="font-display text-xl leading-tight">{siteName}</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Wholesale only. No cart, no accounts, and no prices on this site.
          </p>
          <address className="mt-3 text-sm not-italic">
            <a href={mapsHref} rel="noopener noreferrer">
              {addressLine}
            </a>
          </address>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <a className="inline-flex min-h-11 items-center" href={phoneHref}>
            {phoneDisplay}
          </a>
          <a className="inline-flex min-h-11 items-center break-all" href={`mailto:${salesEmail}`}>
            {salesEmail}
          </a>
          <div className="flex gap-4">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
