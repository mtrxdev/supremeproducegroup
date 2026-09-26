import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center border-2 border-ink bg-clip-padding text-base font-medium whitespace-nowrap transition-transform duration-150 ease-out outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stamp motion-safe:active:not-aria-[haspopup]:scale-[0.96] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-stamp font-display text-[0.84rem] font-bold tracking-[0.03em] text-stamp-ink uppercase",
        outline:
          "border-ink bg-chalk text-[0.9rem] font-semibold text-ink",
        secondary:
          "border-ink bg-chalk text-[0.9rem] font-semibold text-ink",
        ghost:
          "border-bound bg-transparent text-chalk",
        destructive:
          "border-ink bg-destructive text-white",
        link: "border-transparent bg-transparent text-stamp underline-offset-4 hover:underline",
        inverse:
          "border-bound bg-transparent font-semibold text-chalk",
      },
      size: {
        default:
          "min-h-12 gap-1.5 px-[1.15rem] py-[0.85rem]",
        xs: "h-6 gap-1 px-2 text-xs",
        sm: "min-h-10 gap-1 px-2.5 text-[0.8rem]",
        lg: "min-h-12 gap-1.5 px-4",
        icon: "size-12",
        "icon-xs": "size-6",
        "icon-sm": "size-7",
        "icon-lg": "size-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
