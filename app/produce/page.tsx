import type { Metadata } from "next";
import Link from "next/link";
import { CropRegister } from "@/components/crop-register";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "Produce",
  "Caribbean and specialty crops grown by Supreme Produce Group in South Florida. No prices and no SKUs — availability follows the harvest.",
  "/produce",
);

export default function ProducePage() {
  return (
    <article className="mx-auto max-w-6xl px-4 py-12 md:px-8 md:py-20">
      <PageHeader
        title="What is in the rotation"
        lede="These crops are what we grow. The list is not live inventory. Seasons are typical, not a guarantee of what is packed this week. Pack and grade are set when we quote."
      />
      <CropRegister variant="full" />
      <p className="measure mt-10 text-muted-foreground">
        Short lots show up that never make this list. If you do not see it, ask what is packing.
      </p>
      <p className="mt-6">
        <Button render={<Link href="/contact" />} nativeButton={false}>
          Ask what is packing
        </Button>
      </p>
    </article>
  );
}
