import { addressLine, categories, type CropCategory } from "./site";

/**
 * Buyer-facing crop pages. Facts must stay inside the published rotation
 * in `lib/site.ts`, About, Produce, Contact, or the live About expansion
 * plan. Do not add pack sizes, SKUs, prices, acreage, certifications, or
 * a LaBelle / Hendry farm.
 */
export const cropPageSlugs = [
  "callaloo",
  "scotch-bonnet-peppers",
  "cassava-yuca",
  "calabaza",
] as const;

export type CropPageSlug = (typeof cropPageSlugs)[number];

export type CropPageSection = {
  id: string;
  title: string;
  body: string;
};

export type CropPage = {
  slug: CropPageSlug;
  rotationName: string;
  categoryId: string;
  title: string;
  description: string;
  heading: string;
  lede: string;
  sections: readonly CropPageSection[];
};

const countyDelivery = "Miami-Dade, Broward, and Palm Beach";

const whereBody = `Supreme Produce Group grows Caribbean and specialty crops in Davie and sells them wholesale. Packing is at ${addressLine}. Pickup is by arrangement after an inquiry. This address is not a retail store.`;

const packBody =
  "Pack and grade are set when we quote. We do not publish pack sizes, SKUs, or prices.";

const deliveryBody = `Delivery is discussed for ${countyDelivery}. Tell us the window you need and we will say whether we can meet it. We are rooted in South Florida today and plan to grow to serve all of Florida.`;

const inquireBody =
  "Restaurants and kitchens, including small independents, and distributors and grocers. There is no cart, no account, and no checkout. An inquiry starts a quote for your volume.";

function rotationCategory(rotationName: string): CropCategory {
  const category = categories.find((entry) => entry.crops.includes(rotationName));
  if (!category) {
    throw new Error(`"${rotationName}" is not in the published rotation.`);
  }
  return category;
}

function typicalSeasonLabel(season: string): string {
  if (season === "Warm season") {
    return "the warm season";
  }
  if (season === "Year-round") {
    return "year-round";
  }
  return season;
}

function cropLede(identity: string, season: string): string {
  return `${identity} grown in Davie and sold wholesale. Typical season is ${typicalSeasonLabel(season)}, not a weekly guarantee. Pack and grade are set when we quote. Delivery is discussed for ${countyDelivery}. Restaurants, distributors, and grocers inquire — there is no cart.`;
}

function cropDescription(identity: string, season: string): string {
  return `${identity} grown in Davie, Florida, and sold wholesale by inquiry. Typical season is ${typicalSeasonLabel(season)}. Pack and grade are set when we quote.`;
}

function publishCrop(draft: {
  slug: CropPageSlug;
  rotationName: string;
  identity: string;
  heading: string;
  whatWeGrow: string;
}): CropPage {
  const category = rotationCategory(draft.rotationName);
  return {
    slug: draft.slug,
    rotationName: draft.rotationName,
    categoryId: category.id,
    title: draft.heading,
    description: cropDescription(draft.identity, category.season),
    heading: draft.heading,
    lede: cropLede(draft.identity, category.season),
    sections: [
      { id: "what", title: "What we grow", body: draft.whatWeGrow },
      { id: "where", title: "Where it is grown", body: whereBody },
      {
        id: "season",
        title: "Typical season",
        body: `${category.season}. Seasons are typical, not a guarantee of what is packed this week.`,
      },
      { id: "pack", title: "Pack and grade", body: packBody },
      { id: "delivery", title: "Delivery", body: deliveryBody },
      { id: "inquire", title: "Who can inquire", body: inquireBody },
    ],
  };
}

const cropPageBySlug: Record<CropPageSlug, CropPage> = {
  callaloo: publishCrop({
    slug: "callaloo",
    rotationName: "Callaloo",
    identity: "Callaloo (Caribbean amaranth)",
    heading: "Callaloo",
    whatWeGrow:
      "Callaloo (Caribbean amaranth) is one of the island greens we grow in Florida, listed with lalo and pak choi.",
  }),
  "scotch-bonnet-peppers": publishCrop({
    slug: "scotch-bonnet-peppers",
    rotationName: "Scotch bonnet pepper",
    identity: "Scotch bonnet pepper",
    heading: "Scotch bonnet pepper",
    whatWeGrow:
      "Scotch bonnet pepper is in the peppers and pods rotation, with okra, for Caribbean and soul-food kitchens.",
  }),
  "cassava-yuca": publishCrop({
    slug: "cassava-yuca",
    rotationName: "Cassava (yuca)",
    identity: "Cassava (yuca)",
    heading: "Cassava (yuca)",
    whatWeGrow:
      "Cassava (yuca) is in the roots and tubers rotation with carrot and beetroot. Grade and pack are set with the buyer.",
  }),
  calabaza: publishCrop({
    slug: "calabaza",
    rotationName: "Calabaza",
    identity: "Calabaza (West Indian pumpkin)",
    heading: "Calabaza",
    whatWeGrow:
      "Calabaza (West Indian pumpkin) is in the squash and corn rotation with sweet corn, in season.",
  }),
};

export const cropPages: readonly CropPage[] = cropPageSlugs.map((slug) => cropPageBySlug[slug]);

export function cropPagePath(slug: CropPageSlug): `/produce/${CropPageSlug}` {
  return `/produce/${slug}`;
}

export const cropPagePaths = cropPages.map((crop) => cropPagePath(crop.slug));

export function isCropPageSlug(value: string): value is CropPageSlug {
  return cropPageSlugs.some((slug) => slug === value);
}

export function getCropPage(slug: string): CropPage | undefined {
  if (!isCropPageSlug(slug)) {
    return undefined;
  }
  return cropPageBySlug[slug];
}

export function cropHrefForRotationName(name: string): string | undefined {
  const page = cropPages.find((crop) => crop.rotationName === name);
  return page ? cropPagePath(page.slug) : undefined;
}
