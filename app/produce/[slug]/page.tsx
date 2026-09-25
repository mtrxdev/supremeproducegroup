import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CropPageView } from "@/components/crop-page";
import { cropPagePath, cropPages, getCropPage } from "@/lib/crops";
import { pageMetadata } from "@/lib/metadata";

type CropRouteProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return cropPages.map((crop) => ({ slug: crop.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: CropRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const crop = getCropPage(slug);
  if (!crop) {
    return {};
  }
  return pageMetadata(crop.title, crop.description, cropPagePath(crop.slug));
}

export default async function CropDetailPage({ params }: CropRouteProps) {
  const { slug } = await params;
  const crop = getCropPage(slug);
  if (!crop) {
    notFound();
  }
  return <CropPageView crop={crop} />;
}
