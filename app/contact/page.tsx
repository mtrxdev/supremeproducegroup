import type { Metadata } from "next";
import { HonestyBanner } from "@/components/honesty-banner";
import { InquiryForm } from "@/components/inquiry-form";
import { PageHeader } from "@/components/page-header";
import { pageMetadata } from "@/lib/metadata";
import { address, phoneDisplay, phoneHref, salesEmail } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "Contact",
  "Send a wholesale inquiry to Supreme Produce Group, or call and email the Davie farm directly.",
  "/contact",
);

export default function ContactPage() {
  return (
    <article className="wrap pb-6">
      <PageHeader
        title="Start an inquiry"
        lede="Name the crop, a rough volume, and the delivery window. We quote from the harvest."
      />

      <HonestyBanner>
        This form does not email anyone until delivery is connected. Use phone or email below if you
        need a reply today.
      </HonestyBanner>

      <div className="grid gap-7 pb-6 md:grid-cols-[1.25fr_0.75fr] md:items-start md:gap-8">
        <InquiryForm />
        <aside className="clipboard" aria-label="Desk">
          <p className="clip-title">Desk</p>
          <p className="mb-3 text-[0.92rem] text-dock">
            Wholesale inquiries only. Pack and grade are set when we quote.
          </p>
          <p className="text-[0.85rem] text-steel">
            {address.street}
            <br />
            {address.locality}, {address.region} {address.postalCode}
            <br />
            <br />
            <a className="font-semibold text-ink no-underline hover:underline" href={phoneHref}>
              {phoneDisplay}
            </a>
            <br />
            <a
              className="font-semibold break-all text-ink no-underline hover:underline"
              href={`mailto:${salesEmail}`}
            >
              {salesEmail}
            </a>
          </p>
          <p className="mt-[0.85rem] text-[0.85rem] text-steel">
            Pickup by arrangement. Not a retail store.
          </p>
        </aside>
      </div>
    </article>
  );
}
