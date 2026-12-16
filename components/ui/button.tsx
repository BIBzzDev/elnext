import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const buttonVariants = cva(
  [
    "group/button relative isolate inline-flex shrink-0 items-center justify-center",
    "overflow-hidden whitespace-nowrap select-none",
    "rounded-xl border font-medium tracking-[-0.01em]",
    "transition-[background,color,border-color,box-shadow,transform,opacity]",
    "duration-200 ease-out",
    "outline-none cursor-pointer",
    "focus-visible:ring-[3px] focus-visible:ring-ring/30",
    "active:scale-[0.97]",
    "disabled:pointer-events-none disabled:opacity-45 disabled:cursor-not-allowed",
    "aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
    "[&_svg:not([class*='size-'])]:size-4",
  ].join(" "),
  {
    variants: {
      variant: {
        default: [
          "border-transparent",
          "bg-gradient-to-b from-primary to-primary/85",
          "text-primary-foreground",
          "shadow-[0_2px_8px_-2px_color-mix(in_oklch,var(--primary),transparent_55%)]",
          "hover:brightness-110",
          "hover:shadow-[0_5px_18px_-4px_color-mix(in_oklch,var(--primary),transparent_40%)]",
          "dark:from-primary dark:to-primary/80",
        ].join(" "),

        secondary: [
          "border-transparent",
          "bg-secondary text-secondary-foreground",
          "shadow-sm",
          "hover:bg-secondary/75",
          "dark:hover:bg-secondary/60",
        ].join(" "),

        outline: [
          "border-border/80",
          "bg-background/70 text-foreground",
          "shadow-sm backdrop-blur-md",
          "hover:border-primary/40",
          "hover:bg-accent hover:text-accent-foreground",
          "dark:bg-background/40 dark:hover:bg-accent/60",
        ].join(" "),

        ghost: [
          "border-transparent bg-transparent",
          "text-foreground/80",
          "hover:bg-accent hover:text-accent-foreground",
          "dark:hover:bg-accent/50",
        ].join(" "),

        destructive: [
          "border-destructive/15",
          "bg-destructive text-white",
          "shadow-[0_2px_10px_-3px_color-mix(in_oklch,var(--destructive),transparent_50%)]",
          "hover:bg-destructive/90",
          "focus-visible:ring-destructive/25",
        ].join(" "),

        soft: [
          "border-primary/10",
          "bg-primary/[0.08] text-primary",
          "hover:border-primary/20",
          "hover:bg-primary/[0.14]",
          "dark:bg-primary/15 dark:hover:bg-primary/20",
        ].join(" "),

        glass: [
          "border-white/20",
          "bg-white/10 text-foreground",
          "shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]",
          "backdrop-blur-xl",
          "hover:border-white/30",
          "hover:bg-white/20",
          "dark:border-white/10 dark:bg-white/[0.06]",
          "dark:hover:bg-white/[0.12]",
        ].join(" "),

        gradient: [
          "border-transparent",
          "bg-gradient-to-r from-primary via-primary/80 to-purple-500",
          "text-white",
          "shadow-[0_4px_18px_-5px_rgba(124,58,237,0.5)]",
          "hover:brightness-110",
          "hover:shadow-[0_6px_24px_-5px_rgba(124,58,237,0.6)]",
        ].join(" "),

        link: [
          "h-auto border-transparent bg-transparent",
          "text-primary underline-offset-4",
          "hover:underline",
          "active:scale-100",
        ].join(" "),
      },

      size: {
        default: "h-10 gap-2 px-4 text-sm",

        xs: [
          "h-7 gap-1.5 rounded-lg px-2.5 text-xs",
          "[&_svg:not([class*='size-'])]:size-3.5",
        ].join(" "),

        sm: "h-8 gap-1.5 rounded-lg px-3 text-xs",

        lg: "h-11 gap-2 rounded-xl px-6 text-sm",

        xl: "h-12 gap-2.5 rounded-xl px-7 text-base",

        icon: "size-10 rounded-xl p-0",

        "icon-xs": "size-7 rounded-lg p-0",

        "icon-sm": "size-8 rounded-lg p-0",

        "icon-lg": "size-11 rounded-xl p-0",

        "icon-xl": "size-12 rounded-xl p-0",
      },

      radius: {
        default: "rounded-xl",
        sm: "rounded-lg",
        md: "rounded-xl",
        lg: "rounded-2xl",
        full: "rounded-full",
      },
    },

    defaultVariants: {
      variant: "default",
      size: "default",
      radius: "default",
    },
  }
)

type ButtonProps =
  ButtonPrimitive.Props &
  VariantProps<typeof buttonVariants>

function Button({
  className,
  variant = "default",
  size = "default",
  radius = "default",
  ...props
}: ButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(
        buttonVariants({
          variant,
          size,
          radius,
          className,
        })
      )}
      {...props}
    />
  )
}

export { Button, buttonVariants }
export type { ButtonProps }