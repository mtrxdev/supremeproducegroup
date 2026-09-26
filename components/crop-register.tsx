import Link from "next/link";
import { cropHrefForRotationName } from "@/lib/crops";
import { categories } from "@/lib/site";

export function CropRegister() {
  return (
    <div className="register" role="list">
      {categories.map((category) => (
        <article
          key={category.id}
          id={category.id}
          className="cat scroll-mt-28"
          role="listitem"
          aria-labelledby={`${category.id}-title`}
        >
          <div className="mb-[0.35rem] flex flex-wrap items-baseline justify-between gap-x-4 gap-y-[0.35rem]">
            <h2 id={`${category.id}-title`} className="mb-0 text-[1.05rem]">
              {category.name}
            </h2>
            <p className="font-sans text-[0.78rem] font-semibold tracking-normal text-steel normal-case">
              Typical season: {category.season}
            </p>
          </div>
          <p className="mb-[0.7rem] max-w-[40rem] text-[0.9rem] text-dock">{category.note}</p>
          <ul className="flex flex-wrap items-center gap-x-[0.55rem] gap-y-[0.4rem]">
            {category.crops.map((crop) => {
              const href = cropHrefForRotationName(crop);
              return (
                <li key={crop}>
                  {href ? (
                    <Link href={href} className="crop-link inline-flex min-h-11 items-center">
                      {crop}
                    </Link>
                  ) : (
                    <span className="crop-plain inline-flex min-h-11 items-center">{crop}</span>
                  )}
                </li>
              );
            })}
          </ul>
        </article>
      ))}
    </div>
  );
}
