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
      <CommandInput placeholder="Type a command or search…" />
      <CommandList>
        <CommandEmpty>No results.</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <CommandItem><Calendar /> Calendar</CommandItem>
          <CommandItem><Smile /> Search emoji</CommandItem>
          <CommandItem><Calculator /> Calculator</CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Settings">
          <CommandItem><User /> Profile <CommandShortcut>⌘P</CommandShortcut></CommandItem>
          <CommandItem><CreditCard /> Billing <CommandShortcut>⌘B</CommandShortcut></CommandItem>
          <CommandItem><Settings /> Settings <CommandShortcut>⌘S</CommandShortcut></CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  )
}
