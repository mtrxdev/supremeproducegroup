import Link from "next/link";
import { cropHrefForRotationName } from "@/lib/crops";
import { categories } from "@/lib/site";

export function CropRegister({ variant }: { variant: "compact" | "full" }) {
  if (variant === "compact") {
    return (
      <div>
        <h2 className="text-[1.75rem]">In the rotation</h2>
        <ul className="mt-4 flex flex-col">
          {categories.map((category) => (
            <li key={category.id} className="border-t border-border">
              <Link
                href={`/produce#${category.id}`}
                className="flex min-h-11 items-baseline justify-between gap-4 py-3 no-underline"
              >
                <span className="font-medium">{category.name}</span>
                <span className="shrink-0 text-sm text-muted-foreground">{category.season}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div className="mt-12 flex flex-col">
      {categories.map((category) => (
        <section
          key={category.id}
          id={category.id}
          className="scroll-mt-28 border-t border-border py-8"
          aria-labelledby={`${category.id}-title`}
        >
          <h2 id={`${category.id}-title`} className="text-[1.75rem]">
            {category.name}
          </h2>
          <p className="mt-2 text-muted-foreground">Typical season: {category.season}</p>
          <p className="measure mt-3 text-muted-foreground">{category.note}</p>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1">
            {category.crops.map((crop) => {
              const href = cropHrefForRotationName(crop);
              return (
                <li key={crop} className="min-h-11 text-base font-medium leading-[2.75rem]">
                  {href ? (
                    <Link href={href} className="inline-flex min-h-11 items-center">
                      {crop}
                    </Link>
                  ) : (
                    crop
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
