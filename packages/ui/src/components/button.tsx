import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { variants, type VariantProps } from "../lib/variants"
import { cn } from "../lib/cn"

const buttonVariants = variants(
  "group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        // Primario: brillo más marcado sobre fondo oscuro; en tema oscuro el
        // primario es claro, así que el relieve viene de la sombra inferior.
        default:
          "raised bg-primary text-primary-foreground [--gloss:oklch(1_0_0/0.16)] [--highlight:oklch(1_0_0/0.22)] [--drop:oklch(0_0_0/0.16)] hover:bg-primary/88 dark:[--gloss:oklch(1_0_0/0)] dark:[--highlight:oklch(1_0_0/0.7)] dark:[--shade:oklch(0_0_0/0.14)]",
        outline:
          "raised bg-card hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:bg-field dark:hover:bg-muted",
        secondary:
          "raised bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
        ghost:
          "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default:
          "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 data-[icon-end]:pr-2 data-[icon-start]:pl-2",
        xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 data-[icon-end]:pr-1.5 data-[icon-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 data-[icon-end]:pr-1.5 data-[icon-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 data-[icon-end]:pr-2 data-[icon-start]:pl-2",
        icon: "size-8",
        "icon-xs":
          "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
        "icon-lg": "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

// Regla de padding con ícono y texto: el lado del ícono lleva menos padding
// que el lado del texto, porque el ícono ya trae aire dentro de su caja y con
// el mismo padding el botón se ve cargado hacia ese lado.
// Se detecta solo: si el primer hijo es un ícono (un componente o un <svg>) y
// después hay texto, es ícono al inicio; al revés, ícono al final.
function isIcon(node: React.ReactNode) {
  return React.isValidElement(node) && (typeof node.type !== "string" || node.type === "svg")
}

function iconPosition(children: React.ReactNode) {
  const items = React.Children.toArray(children).filter(
    (child) => !(typeof child === "string" && child.trim() === "")
  )
  if (items.length < 2) return {}
  const start = isIcon(items[0]) && !isIcon(items[1])
  const end = isIcon(items[items.length - 1]) && !isIcon(items[items.length - 2])
  return {
    "data-icon-start": start ? "" : undefined,
    "data-icon-end": end ? "" : undefined,
  }
}

function Button({
  className,
  variant = "default",
  size = "default",
  children,
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      {...iconPosition(children)}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    >
      {children}
    </ButtonPrimitive>
  )
}

export { Button, buttonVariants }
