export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://supremeproducegroup.com";

export const siteName = "Supreme Produce Group";

export const salesEmail = "sales@supremeproducegroup.com";

export const phoneDisplay = "(754) 214-6176";

export const phoneHref = "tel:+17542146176";

export const address = {
  street: "4089 SW 121st Terr",
  locality: "Davie",
  region: "FL",
  postalCode: "33330",
} as const;

export const addressLine = `${address.street}, ${address.locality}, ${address.region} ${address.postalCode}`;

export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addressLine)}`;

export const counties = ["Miami-Dade", "Broward", "Palm Beach"] as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/produce", label: "Produce" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const buyerTypes = [
  { value: "restaurant", label: "Restaurant or kitchen" },
  { value: "distributor", label: "Distributor" },
  { value: "grocer", label: "Grocer or retailer" },
  { value: "other", label: "Other wholesale buyer" },
] as const;

export type BuyerType = (typeof buyerTypes)[number]["value"];

export type CropCategory = {
  id: string;
  name: string;
  season: string;
  note: string;
  crops: readonly string[];
};

/**
 * Public rotation only. Do not add crops, pack sizes, SKUs, or prices here
 * unless the farm confirms them.
 */
export const categories: readonly CropCategory[] = [
  {
    id: "leafy",
    name: "Leafy and Caribbean greens",
    season: "Year-round",
    note: "Island greens grown in Florida: callaloo (Caribbean amaranth), lalo, and pak choi.",
    crops: ["Callaloo", "Lalo", "Pak choi"],
  },
  {
    id: "brassicas",
    name: "Brassicas",
    season: "November–April",
    note: "Cabbage and pak choi, packed for kitchens and grocers when the season is on.",
    crops: ["Cabbage", "Pak choi"],
  },
  {
    id: "roots",
    name: "Roots and tubers",
    season: "Year-round",
    note: "Cassava (yuca), carrot, and beetroot. Grade and pack are set with the buyer.",
    crops: ["Cassava (yuca)", "Carrot", "Beetroot"],
  },
  {
    id: "peppers",
    name: "Peppers and pods",
    season: "Warm season",
    note: "Scotch bonnet peppers and okra for Caribbean and soul-food kitchens.",
    crops: ["Scotch bonnet pepper", "Okra"],
  },
  {
    id: "squash",
    name: "Squash and corn",
    season: "November–May",
    note: "Calabaza (West Indian pumpkin) and sweet corn, in season.",
    crops: ["Calabaza", "Sweet corn"],
  },
  {
    id: "fruit",
    name: "Tropical fruit",
    season: "Year-round",
    note: "Florida-grown papaya, banana, and avocado. What is packed still follows the harvest.",
    crops: ["Papaya", "Banana", "Avocado"],
  },
];

export function rotationCropCount(): number {
  return new Set(categories.flatMap((category) => category.crops)).size;
}

export const inquiryNotConfiguredMessage = `This inquiry was validated and logged on the server. Email delivery is not configured yet. Please also email ${salesEmail} or call ${phoneDisplay} so it does not sit only in a log.`;
