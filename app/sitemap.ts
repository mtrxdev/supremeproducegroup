import type { MetadataRoute } from "next";
import { cropPagePaths } from "@/lib/crops";
import { siteUrl } from "@/lib/site";

const paths = ["/", "/produce", ...cropPagePaths, "/about", "/contact"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: path === "/" ? siteUrl : new URL(path, siteUrl).toString(),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
