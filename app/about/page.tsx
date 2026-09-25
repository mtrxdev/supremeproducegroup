import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { pageMetadata } from "@/lib/metadata";
import { addressLine, mapsHref } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "About",
  "Supreme Produce Group is a family farm in Davie, Florida, selling Caribbean and specialty produce wholesale and direct.",
  "/about",
);

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
      <PageHeader
        eyebrow="The farm"
        title="Direct from a Davie family farm"
        lede="Supreme Produce Group grows Caribbean and specialty crops and sells them wholesale to restaurants, distributors, and grocers. You deal with the farm, not with an online store."
      />
      <div className="mt-12 grid gap-12 md:grid-cols-12">
        <div className="measure grid gap-5 md:col-span-7">
          <p>
            The public crop list is the rotation we talk about. It is not a promise of what is in
            the shed today, and it does not include prices, case weights, or SKUs.
          </p>
          <p>
            There is no cart, no account, and no checkout. An inquiry starts the conversation. We
            reply with what the harvest can cover and how a standing order would work.
          </p>
          <p>
            <Link className="button-primary" href="/contact">
              Start an inquiry
            </Link>
          </p>
        </div>
        <aside className="border-t border-line pt-6 md:col-span-5 md:border-l md:border-t-0 md:pl-8 md:pt-0">
          <h2 className="text-2xl">Packing address</h2>
          <p className="mt-3">
            <a href={mapsHref} rel="noopener noreferrer">
              {addressLine}
            </a>
          </p>
          <p className="mt-3 text-muted">
            Pickup is by arrangement after an inquiry. This address is not a retail store.
          </p>
        </aside>
      </div>
    </article>
  );
}
