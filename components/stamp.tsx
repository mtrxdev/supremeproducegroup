import { cn } from "@/lib/utils";

export function Stamp({
  children,
  settle = false,
  className,
}: {
  children: string;
  settle?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("stamp", settle && "stamp-settle", className)}>{children}</div>
  );
}
