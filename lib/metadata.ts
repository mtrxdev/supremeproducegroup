import type { Metadata } from "next";
import { siteName, siteUrl } from "./site";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const url = path === "/" ? siteUrl : new URL(path, siteUrl).toString();
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url,
      siteName,
      type: "website",
    },
  };
}
