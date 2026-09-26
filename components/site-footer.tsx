import Link from "next/link";
import { addressLine, phoneDisplay, phoneHref, salesEmail, siteName } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-2 border-t-2 border-ink pt-[1.35rem] pb-[max(1.85rem,env(safe-area-inset-bottom))]">
      <div className="grid gap-5 md:grid-cols-[1.4fr_1fr] md:items-start">
        <div>
          <p className="font-display mb-[0.35rem] text-[0.88rem] font-bold tracking-[-0.01em] uppercase">
            {siteName}
          </p>
          <p className="max-w-[28rem] text-[0.82rem] text-steel">
            Wholesale only. No cart, no accounts, and no prices on this site.
          </p>
          <p className="mt-[0.55rem] text-[0.82rem] text-steel">{addressLine}</p>
        </div>
        <div>
          <p className="text-[0.82rem] text-steel">
            <a className="font-semibold text-ink no-underline hover:underline" href={phoneHref}>
              {phoneDisplay}
            </a>
          </p>
          <p className="text-[0.82rem] text-steel">
            <a
              className="font-semibold break-all text-ink no-underline hover:underline"
              href={`mailto:${salesEmail}`}
            >
              {salesEmail}
            </a>
          </p>
          <div className="mt-[0.55rem] flex gap-[0.85rem] text-[0.8rem]">
            <Link href="/privacy" className="text-steel underline underline-offset-[3px]">
              Privacy
            </Link>
            <Link href="/terms" className="text-steel underline underline-offset-[3px]">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
