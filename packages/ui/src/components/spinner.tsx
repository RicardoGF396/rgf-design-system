import { cn } from "../lib/cn"
import { LoaderIcon as Loader2Icon } from "../icons"

function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <Loader2Icon data-slot="spinner" role="status" aria-label="Cargando" className={cn("size-4 animate-spin", className)} {...props} />
  )
}

export { Spinner }
