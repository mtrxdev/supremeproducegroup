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
    <article className="wrap pb-10">
      <PageHeader
        title="What is in the rotation"
        lede="These crops are what we grow. The list is not live inventory. Seasons are typical, not a guarantee of what is packed this week. Pack and grade are set when we quote."
      />
      <CropRegister />
      <div className="mt-7 grid gap-4 border-t border-bound pt-[1.35rem] md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <p className="mb-1 font-semibold">Short lots show up that never make this list.</p>
          <p className="steel">If you do not see it, ask what is packing.</p>
        </div>
        <Link className="btn" href="/contact">
          Ask what is packing
        </Link>
      </div>
    </article>
  );
}
