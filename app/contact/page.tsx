import type { Metadata } from "next";
import { InquiryForm } from "@/components/inquiry-form";
import { PageHeader } from "@/components/page-header";
import { pageMetadata } from "@/lib/metadata";
import { addressLine, mapsHref, phoneDisplay, phoneHref, salesEmail } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "Contact",
  "Send a wholesale inquiry to Supreme Produce Group, or call and email the Davie farm directly.",
  "/contact",
);

export default function ContactPage() {
  return (
    <article className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
      <PageHeader
        eyebrow="Inquiry"
        title="Tell us the crops and the volume"
        lede="We reply with what is packing and whether we can deliver. This form does not send email until a delivery provider is connected. Call or write if you need a person now."
      />

      <ul className="mt-8 flex flex-col gap-2 border-y border-line py-4 sm:flex-row sm:gap-8">
        <li>
          <a className="inline-flex min-h-11 items-center font-semibold" href={phoneHref}>
            {phoneDisplay}
          </a>
        </li>
        <li>
          <a className="inline-flex min-h-11 items-center font-semibold break-all" href={`mailto:${salesEmail}`}>
            {salesEmail}
          </a>
        </li>
      </ul>

      <div className="mt-10 grid gap-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <h2 className="text-[1.75rem]">Wholesale inquiry</h2>
          <div className="mt-6">
            <InquiryForm />
          </div>
        </div>
        <aside className="md:col-span-5 md:pt-1">
          <h2 className="text-2xl">Packing address</h2>
          <p className="mt-3">
            <a href={mapsHref} rel="noopener noreferrer">
              {addressLine}
            </a>
          </p>
          <p className="measure mt-3 text-muted">
            Pickup by arrangement. Not a retail store. Delivery today is discussed for Miami-Dade,
            Broward, and Palm Beach.
          </p>
        </aside>
      </div>
    </article>
  );
}
