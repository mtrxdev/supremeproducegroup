import Link from "next/link";

export default function NotFound() {
  return (
    <article className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
      <p className="eyebrow text-field">Missing page</p>
      <h1 className="page-title mt-3">That page is not on this site.</h1>
      <p className="lede mt-5 text-muted">
        The wholesale pages are home, produce, about, and contact.
      </p>
      <p className="mt-8">
        <Link className="button-primary" href="/">
          Back to the farm
        </Link>
      </p>
    </article>
  );
}
