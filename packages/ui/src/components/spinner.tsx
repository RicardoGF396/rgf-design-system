import { cn } from "../lib/cn"
import { LoaderIcon as Loader2Icon } from "../icons"
import { useLocale } from "../lib/locale"

function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  const msg = useLocale()
  return (
    <Loader2Icon data-slot="spinner" role="status" aria-label={msg.common.loading} className={cn("size-4 animate-spin", className)} {...props} />
  )
}

export { Spinner }
