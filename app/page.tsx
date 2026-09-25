import type { Metadata } from "next";
import Link from "next/link";
import { CropRegister } from "@/components/crop-register";
import { pageMetadata } from "@/lib/metadata";
import { counties, rotationCropCount } from "@/lib/site";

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

const steps = [
  {
    title: "Tell us what you need",
    text: "Send the business, the crops, and the volume you have in mind.",
  },
  {
    title: "We say what is packing",
    text: "The reply covers the harvest, the pack, and whether delivery or pickup fits.",
  },
  {
    title: "Keep a standing order",
    text: "If it works, we repeat it and change it as the season changes.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-12 md:items-start md:gap-16 md:px-8 md:py-24">
        <div className="md:col-span-7">
          <p className="eyebrow text-field">Wholesale · Davie, Florida</p>
          <h1 className="display mt-4">
            Caribbean and specialty produce, sold wholesale from the farm.
          </h1>
          <p className="lede mt-6 text-muted">
            Supreme Produce Group grows in Davie and sells to restaurants, distributors, and
            grocers. Harvest sets what is available. We quote the pack after you inquire. Nothing
            on this site is a price or a SKU.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link className="button-primary" href="/contact">
              Start an inquiry
            </Link>
            <Link className="button-quiet" href="/produce">
              See the crops
            </Link>
          </div>
        </div>
        <div className="md:col-span-5">
          <CropRegister variant="compact" />
          <p className="mt-4 text-sm text-muted">
            {rotationCropCount()} crops in the current rotation. Ask what is packing this week.
          </p>
        </div>
      </section>

      <section className="border-t border-line" aria-labelledby="how-heading">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-12 md:px-8 md:py-24">
          <div className="md:col-span-4">
            <h2 id="how-heading" className="text-[clamp(1.75rem,3vw,2.5rem)]">
              From inquiry to a standing order
            </h2>
          </div>
          <ol className="md:col-span-8">
            {steps.map((step, index) => (
              <li key={step.title} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-line py-6">
                <span className="tabular text-sm text-muted">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-2xl">{step.title}</h3>
                  <p className="measure mt-2 text-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-field text-on-field" aria-labelledby="area-heading">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 md:grid-cols-12 md:px-8 md:py-20">
          <div className="md:col-span-7">
            <h2 id="area-heading" className="text-[clamp(1.75rem,3vw,2.5rem)]">
              South Florida, by arrangement
            </h2>
            <p className="measure mt-4 text-on-field">
              Delivery is set for Miami-Dade, Broward, and Palm Beach. If you are outside those
              counties, say so in the inquiry and we will tell you whether we can reach you.
              Pickup at the Davie address is arranged after an inquiry. It is not a retail shop.
            </p>
          </div>
          <ul className="md:col-span-5 md:pt-2">
            {counties.map((county) => (
              <li key={county} className="border-t border-on-field/30 py-3 text-lg">
                {county}
              </li>
            ))}
          </ul>
          <div className="md:col-span-12">
            <Link className="button-primary button-on-field" href="/contact">
              Start an inquiry
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
