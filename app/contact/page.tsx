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
    <article className="mx-auto max-w-6xl px-4 py-12 md:px-8 md:py-20">
      <PageHeader
        title="Talk to a person"
        lede="Call, email, or send the form. All three reach the same desk. Tell us the crops, the volume, and the delivery window. We quote for that. The form does not email you until delivery is connected, so call or write if you need an answer now."
      />

      <ul className="mt-8 flex flex-col gap-1 sm:flex-row sm:gap-8">
        <li>
          <a className="inline-flex min-h-11 items-center text-lg font-semibold" href={phoneHref}>
            {phoneDisplay}
          </a>
        </li>
        <li>
          <a
            className="inline-flex min-h-11 items-center text-lg font-semibold break-all"
            href={`mailto:${salesEmail}`}
          >
            {salesEmail}
          </a>
        </li>
      </ul>

      <div className="mt-10 grid gap-12 md:grid-cols-12">
        <div className="desk md:col-span-7">
          <h2 className="text-[1.75rem]">Wholesale inquiry</h2>
          <div className="mt-6">
            <InquiryForm />
          </div>
        </div>
        <aside className="md:col-span-5">
          <h2 className="text-2xl">Packing address</h2>
          <p className="mt-3">
            <a href={mapsHref} rel="noopener noreferrer">
              {addressLine}
            </a>
          </p>
          <p className="measure mt-3 text-muted-foreground">
            Pickup by arrangement. Not a retail store. Delivery is discussed for Miami-Dade,
            Broward, and Palm Beach. Tell us the window you need and we will say whether we can
            meet it.
          </p>
        </aside>
      </div>
    </article>
  );
}
