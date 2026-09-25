import Link from "next/link";
import { categories } from "@/lib/site";

export function CropRegister({ variant }: { variant: "compact" | "full" }) {
  if (variant === "compact") {
    return (
      <div>
        <div className="packing-rule" aria-hidden="true" />
        <p className="eyebrow mt-4 text-field">In the rotation</p>
        <ol className="mt-4 divide-y divide-line border-b border-line">
          {categories.map((category, index) => (
            <li key={category.id}>
              <Link
                href={`/produce#${category.id}`}
                className="flex min-h-11 items-baseline justify-between gap-4 py-3 no-underline"
              >
                <span className="tabular text-sm text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 font-medium">{category.name}</span>
                <span className="hidden text-sm text-muted sm:inline">{category.season}</span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  return (
    <div className="mt-12">
      <div className="packing-rule" aria-hidden="true" />
      <ol className="mt-2">
        {categories.map((category, index) => (
          <li
            key={category.id}
            id={category.id}
            className="scroll-mt-28 grid gap-3 border-b border-line py-8 md:grid-cols-12 md:gap-8"
          >
            <div className="md:col-span-3">
              <p className="tabular text-sm text-muted">{String(index + 1).padStart(2, "0")}</p>
              <p className="eyebrow mt-2 text-field">{category.season}</p>
            </div>
            <div className="md:col-span-9">
              <h2 className="text-[1.75rem]">{category.name}</h2>
              <p className="measure mt-3 text-muted">{category.note}</p>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                {category.crops.map((crop) => (
                  <li key={crop} className="min-h-11 text-base font-medium leading-[2.75rem]">
                    {crop}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
