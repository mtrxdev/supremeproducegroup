import { cn } from "@/lib/utils";

export function PhotoWell({
  label,
  caption,
  className,
}: {
  label: string;
  caption: string;
  className?: string;
}) {
  return (
    <div className={cn("photo-well", className)} role="img" aria-label={label}>
      <span className="caption">{caption}</span>
    </div>
  );
}
