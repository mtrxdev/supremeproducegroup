import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <article className="mx-auto max-w-6xl px-4 py-12 md:px-8 md:py-20">
      <h1 className="page-title">That page is not on this site.</h1>
      <p className="lede mt-5 text-muted-foreground">
        The wholesale pages are home, produce, about, and contact.
      </p>
      <p className="mt-8">
        <Button render={<Link href="/" />} nativeButton={false}>
          Back to the farm
        </Button>
      </p>
    </article>
  );
}
