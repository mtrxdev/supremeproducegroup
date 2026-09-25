import type { Metadata } from "next";
import Link from "next/link";
import { CropRegister } from "@/components/crop-register";
import { QuoteDesk } from "@/components/quote-desk";
import { Button } from "@/components/ui/button";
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
    title: "Tell us the window",
    text: "Name the crops, a rough volume, and when you need them. A standing order or a one-time pack both start here.",
  },
  {
    title: "We quote the pack",
    text: "A person replies with what the harvest can cover, a sensible pack, and whether we can meet that window.",
  },
  {
    title: "Keep it if it works",
    text: "If the pack and the window fit, we repeat it and change it as the season changes.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-12 md:items-start md:gap-16 md:px-8 md:py-20">
        <div className="md:col-span-7">
          <h1 className="display">
            Caribbean and specialty produce, sold wholesale from the farm.
          </h1>
          <p className="lede mt-6 text-muted-foreground">
            We sell to restaurants and kitchens, including small independents, and to distributors
            and grocers in South Florida. Harvest sets what is available. A person quotes for your
            volume.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button render={<Link href="/contact" />} nativeButton={false}>
              Start an inquiry
            </Button>
            <Link className="button-quiet" href="/produce">
              See the crops
            </Link>
          </div>
        </div>
        <div className="md:col-span-5">
          <QuoteDesk />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 md:px-8" aria-labelledby="rotation-heading">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 id="rotation-heading" className="sr-only">
              Crops in the rotation
            </h2>
            <p className="text-muted-foreground">
              {rotationCropCount()} crops in the current rotation. The list is not live inventory.
              Ask what is packing this week.
            </p>
          </div>
          <div className="md:col-span-8">
            <CropRegister variant="compact" />
          </div>
        </div>
      </section>

      <section aria-labelledby="how-heading">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-12 md:px-8 md:py-20">
          <div className="md:col-span-4">
            <h2 id="how-heading" className="text-[clamp(1.75rem,3vw,2.5rem)]">
              From inquiry to a standing order
            </h2>
          </div>
          <ol className="md:col-span-8">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="grid grid-cols-[3rem_1fr] gap-4 border-t border-border py-6"
              >
                <span className="tabular text-sm text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-2xl">{step.title}</h3>
                  <p className="measure mt-2 text-muted-foreground">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-field text-on-field" aria-labelledby="area-heading">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 md:grid-cols-12 md:px-8 md:py-20">
          <div className="md:col-span-7">
            <h2 id="area-heading" className="text-[clamp(1.75rem,3vw,2.5rem)]">
              Independents are welcome
            </h2>
            <p className="measure mt-4">
              Order size and delivery windows are a conversation. Delivery is discussed for
              Miami-Dade, Broward, and Palm Beach. Tell us the window you need and we will say
              whether we can meet it. Pickup at the Davie address is by arrangement, not a retail
              shop.
            </p>
          </div>
          <ul className="md:col-span-5">
            {counties.map((county) => (
              <li key={county} className="border-t border-on-field/30 py-3 text-lg">
                {county}
              </li>
            ))}
          </ul>
          <div className="md:col-span-12">
            <Button render={<Link href="/contact" />} nativeButton={false} variant="inverse">
              Start an inquiry
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
