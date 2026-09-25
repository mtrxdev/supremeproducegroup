import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";
import { addressLine, mapsHref } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "About",
  "Supreme Produce Group is a family farm in Davie, Florida, selling Caribbean and specialty produce wholesale and direct.",
  "/about",
);

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-6xl px-4 py-12 md:px-8 md:py-20">
      <PageHeader
        title="You talk to the farm"
        lede="Supreme Produce Group grows Caribbean and specialty crops in Davie and sells them wholesale. Small kitchens and large buyers use the same path: call, email, or send an inquiry."
      />
      <div className="mt-12 grid gap-12 md:grid-cols-12">
        <div className="measure flex flex-col gap-5 md:col-span-7">
          <p>
            The public crop list is the rotation we talk about. It is not a promise of what is in
            the shed today, and it does not include prices, case weights, or SKUs.
          </p>
          <p>
            There is no cart, no account, and no checkout. An inquiry starts a quote for your
            volume and the delivery window you need. We learn the menu and say what the harvest can
            cover.
          </p>
          <p>
            <Button render={<Link href="/contact" />} nativeButton={false}>
              Start an inquiry
            </Button>
          </p>
        </div>
        <aside className="desk md:col-span-5">
          <h2 className="text-2xl">Packing address</h2>
          <p className="mt-3">
            <a href={mapsHref} rel="noopener noreferrer">
              {addressLine}
            </a>
          </p>
          <p className="mt-3 text-muted-foreground">
            Pickup is by arrangement after an inquiry. This address is not a retail store.
          </p>
        </aside>
      </div>
    </article>
  );
}
