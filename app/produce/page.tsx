import type { Metadata } from "next";
import Link from "next/link";
import { CropRegister } from "@/components/crop-register";
import { PageHeader } from "@/components/page-header";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "Produce",
  "Caribbean and specialty crops grown by Supreme Produce Group in South Florida. No prices and no SKUs — availability follows the harvest.",
  "/produce",
);

export default function ProducePage() {
  return (
    <article className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
      <PageHeader
        eyebrow="Rotation"
        title="What we grow"
        lede="These are the crops in the current rotation. They are not a live inventory, a pack list, or a price sheet. Availability follows the harvest. Pack and grade are set with each buyer."
      />
      <CropRegister variant="full" />
      <p className="measure mt-10 text-muted">
        Short lots show up that never make this list. If you do not see it, ask what is packing.
      </p>
      <p className="mt-6">
        <Link className="button-primary" href="/contact">
          Ask what is packing
        </Link>
      </p>
    </article>
  );
}
