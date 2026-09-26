import Link from "next/link";

export default function NotFound() {
  return (
    <article className="wrap py-12">
      <h1>That page is not on this site.</h1>
      <p className="lede">The wholesale pages are home, produce, about, and contact.</p>
      <p>
        <Link className="btn" href="/">
          Back to the farm
        </Link>
      </p>
    </article>
  );
}
