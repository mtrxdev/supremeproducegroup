import type { Metadata } from "next";
import Link from "next/link";
import { PhotoWell } from "@/components/photo-well";
import { Stamp } from "@/components/stamp";
import { cropPagePath } from "@/lib/crops";
import { pageMetadata } from "@/lib/metadata";
import { address } from "@/lib/site";

export const metadata: Metadata = {
  ...pageMetadata(
    "Wholesale produce in Davie, Florida",
    "Caribbean and specialty produce grown in Davie and sold wholesale to restaurants, distributors, and grocers. Inquiry only.",
    "/",
  ),
  title: {
    absolute: "Supreme Produce Group · Wholesale produce in Davie, Florida",
  },
};

const afterYouSend = [
  "We read crops, volume, and delivery window.",
  "We reply by phone or email with pack notes and what is packing. The form does not email until delivery is connected.",
  "Standing orders stay plain language. No portal lock-in.",
  "Counties: Broward, Miami-Dade, Palm Beach. Pickup by arrangement.",
] as const;

const packingBins = [
  { href: cropPagePath("callaloo"), name: "Callaloo", note: "Leaf · year-round" },
  { href: cropPagePath("scotch-bonnet-peppers"), name: "Bonnet", note: "Pepper · warm season" },
  { href: cropPagePath("cassava-yuca"), name: "Cassava", note: "Root · yuca" },
  { href: cropPagePath("calabaza"), name: "Calabaza", note: "West Indian pumpkin" },
] as const;

export default function HomePage() {
  return (
    <>
      <div className="wrap">
        <section className="grid gap-7 py-10 md:grid-cols-[1.2fr_0.8fr] md:items-stretch md:gap-8 md:py-12">
          <div>
            <Stamp settle>Wholesale only</Stamp>
            <h1>Grow. Pack. Deliver. Then answer the inquiry.</h1>
            <p className="lede">
              For chefs and buyers who need South Florida crops by name: callaloo, cassava, scotch
              bonnet. Pack is set per kitchen. No public prices. No cart.
            </p>
            <div className="btn-row">
              <Link className="btn" href="/contact">
                Start an inquiry
              </Link>
              <Link className="btn-sec" href="/produce">
                See the rotation
              </Link>
            </div>
          </div>
          <PhotoWell
            className="min-h-[220px] md:h-full md:min-h-full md:aspect-auto"
            label="Photo slot for packing line"
            caption="Photo: packing line. Replace with real"
          />
        </section>
      </div>

      <section className="band-chalk" aria-labelledby="what-we-do">
        <div className="wrap band">
          <h2 id="what-we-do">What we do</h2>
          <p className="steel mb-5 max-w-[36rem]">
            One farm desk. Crops leave Davie packed for the kitchens that asked for them.
          </p>
          <div className="do-list">
            <div className="do-row">
              <h3>Grow</h3>
              <p>
                Caribbean and specialty crops for wholesale buyers: callaloo, scotch bonnet, cassava
                (yuca), calabaza, and the rest of the rotation.
              </p>
            </div>
            <div className="do-row">
              <h3>Pack</h3>
              <p>
                Davie HQ packing. Pack and grade are set when we quote. Pickup by arrangement at{" "}
                {address.street}. Not a retail store.
              </p>
            </div>
            <div className="do-row">
              <h3>Deliver</h3>
              <p>Miami-Dade, Broward, and Palm Beach today. Statewide is planned, not current.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="band-dock" aria-labelledby="rotation-teaser">
        <div className="wrap">
          <div className="grid gap-5 md:grid-cols-[1fr_1.1fr] md:items-end md:gap-8">
            <div>
              <h2 id="rotation-teaser" className="text-chalk">
                What is packing
              </h2>
              <p className="steel mb-4 max-w-[28rem]">
                Priority crops from the rotation. Seasons are typical, not a weekly guarantee. Ask
                if you do not see it on the list.
              </p>
              <Link className="btn-sec btn-ghost" href="/produce">
                See the rotation
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-[0.55rem] md:grid-cols-4" aria-label="Sample crop bins">
              {packingBins.map((bin) => (
                <Link key={bin.href} href={bin.href} className="bin no-underline">
                  <h3>{bin.name}</h3>
                  <p>{bin.note}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="wrap">
        <section className="band">
          <aside className="clipboard max-w-[36rem]">
            <p className="clip-title">After you send</p>
            {afterYouSend.map((step, index) => (
              <div className="step" key={step}>
                <span className="num">{String(index + 1).padStart(2, "0")}</span>
                <span>{step}</span>
              </div>
            ))}
          </aside>
        </section>

        <section className="band-tight grid items-center gap-4 border-t border-bound pt-7 pb-10 md:grid-cols-[1fr_auto] md:gap-6">
          <div>
            <h2 className="mb-[0.35rem]">Ready to ask</h2>
            <p className="steel max-w-[32rem]">
              Name the crop, a rough volume, and the window. We quote from the harvest.
            </p>
          </div>
          <Link className="btn" href="/contact">
            Start an inquiry
          </Link>
        </section>
      </div>
    </>
  );
}
