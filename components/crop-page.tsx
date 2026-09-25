import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import type { CropPage } from "@/lib/crops";
import { addressLine, mapsHref } from "@/lib/site";

export function CropPageView({ crop }: { crop: CropPage }) {
  return (
    <article className="mx-auto max-w-6xl px-4 py-12 md:px-8 md:py-20">
      <p>
        <Link href="/produce" className="button-quiet">
          All crops in the rotation
        </Link>
      </p>
      <PageHeader title={crop.heading} lede={crop.lede} />
      <div className="mt-12 grid gap-12 md:grid-cols-12">
        <div className="md:col-span-7">
          {crop.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-28 border-t border-border py-6"
              aria-labelledby={`${crop.slug}-${section.id}-title`}
            >
              <h2 id={`${crop.slug}-${section.id}-title`} className="text-2xl">
                {section.title}
              </h2>
              <p className="measure mt-3">{section.body}</p>
            </section>
          ))}
        </div>
        <aside className="desk md:col-span-5">
          <h2 className="text-2xl">Ask for a quote</h2>
          <p className="mt-3 text-muted-foreground">
            Name this crop, a rough volume, and the delivery window. We quote from the harvest.
          </p>
          <p className="mt-3">
            <a href={mapsHref} rel="noopener noreferrer">
              {addressLine}
            </a>
          </p>
          <p className="mt-3 text-muted-foreground">
            Pickup by arrangement. Not a retail store.
          </p>
          <p className="mt-5">
            <Button render={<Link href="/contact" />} nativeButton={false}>
              Start an inquiry
            </Button>
          </p>
        </aside>
      </div>
    </article>
  );
}
