import { phoneDisplay, phoneHref, salesEmail } from "@/lib/site";

export function QuoteDesk() {
  return (
    <aside className="desk" aria-labelledby="desk-heading">
      <div className="packing-rule" aria-hidden="true" />
      <h2 id="desk-heading" className="mt-4 text-[1.75rem]">
        A person quotes for your volume
      </h2>
      <p className="mt-3 text-muted-foreground">
        Tell us the crops, a rough pack, and the delivery window you need. We say whether we can
        meet that window. This site does not list prices.
      </p>
      <p className="mt-3">
        Independent restaurants are welcome. You do not need a portal account to start.
      </p>
      <div className="mt-5 flex flex-col gap-1">
        <a className="inline-flex min-h-11 items-center font-semibold" href={phoneHref}>
          {phoneDisplay}
        </a>
        <a
          className="inline-flex min-h-11 items-center font-semibold break-all"
          href={`mailto:${salesEmail}`}
        >
          {salesEmail}
        </a>
      </div>
    </aside>
  );
}
