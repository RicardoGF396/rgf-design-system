import { Calculator, Calendar, CreditCard, Settings, Smile, User } from "lucide-react"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "rgf-ds"

export default function CommandDemo() {
  return (
    <Command className="max-w-sm rounded-xl ring-1 ring-foreground/10">
      <CommandInput placeholder="Escribe un comando o busca…" />
      <CommandList>
        <CommandEmpty>Sin resultados.</CommandEmpty>
        <CommandGroup heading="Sugerencias">
          <CommandItem><Calendar /> Calendario</CommandItem>
          <CommandItem><Smile /> Buscar emoji</CommandItem>
          <CommandItem><Calculator /> Calculadora</CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Ajustes">
          <CommandItem><User /> Perfil <CommandShortcut>⌘P</CommandShortcut></CommandItem>
          <CommandItem><CreditCard /> Facturación <CommandShortcut>⌘B</CommandShortcut></CommandItem>
          <CommandItem><Settings /> Configuración <CommandShortcut>⌘S</CommandShortcut></CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  )
}
