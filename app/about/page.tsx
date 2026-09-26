import type { Metadata } from "next";
import Link from "next/link";
import { PhotoWell } from "@/components/photo-well";
import { PageHeader } from "@/components/page-header";
import { Stamp } from "@/components/stamp";
import { pageMetadata } from "@/lib/metadata";
import { address, addressLine, phoneDisplay, phoneHref } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "About",
  "Supreme Produce Group is a wholesale farm desk in Davie, Florida. We grow, pack, and deliver Caribbean and specialty produce by inquiry.",
  "/about",
);

export default function AboutPage() {
  return (
    <article className="wrap">
      <PageHeader
        title="Grow. Pack. Deliver."
        lede="Supreme Produce Group is a wholesale farm desk in Davie. We grow Caribbean and specialty crops, pack them at HQ, and deliver across three South Florida counties."
      />
      <div className="grid gap-7 pb-10 md:grid-cols-[1.15fr_0.85fr] md:items-start md:gap-8">
        <div>
          <section className="py-[1.2rem] first:pt-0">
            <h2 className="text-base">What we do</h2>
            <p className="max-w-[38rem] text-[0.97rem] text-dock">
              We grow, pack, and deliver our own produce for restaurants, kitchens, distributors,
              and grocers. Buyers inquire by crop name. There is no cart and no public price list.
            </p>
          </section>
          <section className="border-t border-bound py-[1.2rem]">
            <h2 className="text-base">Davie HQ</h2>
            <p className="max-w-[38rem] text-[0.97rem] text-dock">
              Packing is at {addressLine}. Pickup is by arrangement after an inquiry. This address
              is not a retail store and not open walk-in hours for the public.
            </p>
          </section>
          <section className="border-t border-bound py-[1.2rem]">
            <h2 className="text-base">Delivery today</h2>
            <p className="max-w-[38rem] text-[0.97rem] text-dock">
              Miami-Dade, Broward, and Palm Beach. We plan to serve more of Florida later. That is
              planned service, not current service.
            </p>
          </section>
          <section className="border-t border-bound py-[1.2rem]">
            <h2 className="text-base">How buyers work with us</h2>
            <p className="max-w-[38rem] text-[0.97rem] text-dock">
              Send an inquiry with crops, rough volume, and a delivery window. We reply by phone
              or email with pack notes and what is packing. The form does not email until delivery
              is connected. Standing orders stay in plain language.
            </p>
          </section>
          <div className="btn-row mt-6">
            <Link className="btn" href="/contact">
              Start an inquiry
            </Link>
            <Link className="btn-sec" href="/produce">
              See the rotation
            </Link>
          </div>
        </div>

        <aside>
          <div className="seek-panel">
            <Stamp>Seeking</Stamp>
            <h2 className="text-[1.05rem]">LaBelle expansion</h2>
            <p className="mb-[0.65rem] text-[0.92rem] text-dock">
              <strong>Future acreage.</strong> We are seeking an FSA loan to expand acreage near
              LaBelle. That land is not an operating farm for Supreme Produce Group today.
            </p>
            <p className="mb-0 text-[0.92rem] text-dock">
              Do not treat LaBelle as a current packing site, pickup point, or delivery hub. Davie
              is the HQ that packs and ships now.
            </p>
            <div className="mt-4 border-t border-dashed border-bound pt-4 text-[0.88rem] text-steel">
              Current desk:
              <br />
              {address.street}
              <br />
              {address.locality}, {address.region} {address.postalCode}
              <br />
              <a href={phoneHref} className="font-semibold text-ink">
                {phoneDisplay}
              </a>
            </div>
          </div>
          <PhotoWell
            className="mt-4"
            label="Photo slot for Davie packing"
            caption="Photo: Davie packing desk. Replace with real"
          />
        </aside>
      </div>
    </article>
  );
}
