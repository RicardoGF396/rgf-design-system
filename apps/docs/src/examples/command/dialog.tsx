import { useEffect, useState } from "react"
import { FileText, Home, Users } from "lucide-react"
import {
  Button,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  Kbd,
} from "rgf-ds"

// Paleta de comandos (⌘K). CommandDialog ya envuelve a sus hijos en <Command>.
export default function CommandDialogDemo() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [])

  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Buscar… <Kbd>⌘K</Kbd>
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen} title="Buscador">
        <CommandInput placeholder="Ir a…" />
        <CommandList>
          <CommandEmpty>Sin resultados.</CommandEmpty>
          <CommandGroup heading="Páginas">
            <CommandItem onSelect={() => setOpen(false)}><Home /> Inicio</CommandItem>
            <CommandItem onSelect={() => setOpen(false)}><Users /> Clientes</CommandItem>
            <CommandItem onSelect={() => setOpen(false)}><FileText /> Facturas</CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  )
}
