import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { salesEmail } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms",
  description: "Draft terms for inquiries to Supreme Produce Group.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
      <PageHeader
        eyebrow="Draft"
        title="Terms"
        lede="This is a stub for the first production cut, not a finished contract. Replace it with counsel’s language before relying on it."
      />
      <div className="measure mt-10 grid gap-5">
        <p>
          An inquiry is a request for a conversation. It is not an order, and nothing on this site
          is an offer to sell at a stated price. We do not publish prices or SKUs.
        </p>
        <p>
          Crop pages describe the rotation. They do not promise that a crop is packed today.
          Availability follows the harvest. Delivery and pickup are confirmed with the buyer.
        </p>
        <p>
          There is no online checkout and no retail shipping. Questions go to{" "}
          <a href={`mailto:${salesEmail}`}>{salesEmail}</a>.
        </p>
      </div>
    </article>
  );
}
