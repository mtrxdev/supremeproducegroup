import Link from "next/link";
import { PhotoWell } from "@/components/photo-well";
import type { CropPage, CropPageSlug } from "@/lib/crops";
import { addressLine } from "@/lib/site";

const photoCaptions: Record<CropPageSlug, { label: string; caption: string }> = {
  callaloo: {
    label: "Photo slot for Callaloo",
    caption: "Photo: callaloo leaf close-up. Replace with real",
  },
  "scotch-bonnet-peppers": {
    label: "Photo slot for Scotch bonnet pepper",
    caption: "Photo: scotch bonnet on the plant. Replace with real",
  },
  "cassava-yuca": {
    label: "Photo slot for Cassava (yuca)",
    caption: "Photo: cassava (yuca) roots. Replace with real",
  },
  calabaza: {
    label: "Photo slot for Calabaza",
    caption: "Photo: calabaza (West Indian pumpkin). Replace with real",
  },
};

export function CropPageView({ crop }: { crop: CropPage }) {
  const photo = photoCaptions[crop.slug];

  return (
    <article className="wrap">
      <div className="grid gap-7 pb-10 md:grid-cols-[1.35fr_0.65fr] md:items-start md:gap-8">
        <div>
          <p className="crumb pt-6">
            <Link href="/produce">All crops in the rotation</Link>
          </p>
          <h1>{crop.heading}</h1>
          <p className="mb-5 max-w-[40rem] text-[1.02rem] text-dock">{crop.lede}</p>
          <PhotoWell
            className="photo-slot mb-[1.35rem] max-w-[28rem]"
            label={photo.label}
            caption={photo.caption}
          />
          {crop.sections.map((section, index) => (
            <section
              key={section.id}
              id={section.id}
              className={`scroll-mt-28 py-[1.15rem] ${index === 0 ? "border-0 pt-0" : "border-t border-bound"}`}
              aria-labelledby={`${crop.slug}-${section.id}-title`}
            >
              <h2 id={`${crop.slug}-${section.id}-title`} className="mb-[0.4rem] text-[0.95rem]">
                {section.title}
              </h2>
              <p className="max-w-[40rem] text-[0.95rem] text-dock">{section.body}</p>
            </section>
          ))}
        </div>

        <aside className="clipboard md:sticky md:top-4" aria-label="Inquiry clipboard">
          <p className="clip-title">Ask for a quote</p>
          <p className="mb-[0.85rem] text-[0.92rem] text-dock">
            Name this crop, a rough volume, and the delivery window. We quote from the harvest.
          </p>
          <p className="mb-4 border-b border-dashed border-bound pb-[0.85rem] text-[0.82rem] text-steel">
            {addressLine}
            <br />
            Pickup by arrangement. Not a retail store.
          </p>
          <Link className="btn w-full" href="/contact">
            Start an inquiry
          </Link>
        </aside>
      </div>
    </article>
  );
}
