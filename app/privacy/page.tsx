import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { salesEmail } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "Draft privacy note for Supreme Produce Group wholesale inquiries.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
      <PageHeader
        eyebrow="Draft"
        title="Privacy"
        lede="This is a stub for the first production cut, not a finished legal policy. Replace it with counsel’s language before relying on it."
      />
      <div className="measure mt-10 grid gap-5">
        <p>
          The site is a wholesale brochure. It has no accounts, no cart, and no payments. The only
          information you send is what you type into the inquiry form: name, business, email,
          phone, buyer type, crops, volume, delivery area, and message.
        </p>
        <p>
          Until email delivery is configured, the server checks that inquiry and writes it to the
          application log. It does not send email and it does not store the inquiry in a database.
          A hidden field is used to drop automated spam.
        </p>
        <p>
          We do not sell inquiry data. Hosting is intended for Vercel, and logs follow that host’s
          retention. Questions go to <a href={`mailto:${salesEmail}`}>{salesEmail}</a>.
        </p>
      </div>
    </article>
  );
}
