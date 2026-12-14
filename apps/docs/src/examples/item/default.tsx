import { BadgeCheck, ChevronRight } from "lucide-react"
import {
  Button,
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "rgf-ds"

export default function ItemDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <Item variant="outline">
        <ItemContent>
          <ItemTitle>Plan Pro</ItemTitle>
          <ItemDescription>$1,499 per month · renews on Jan 1.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="outline" size="sm">Change</Button>
        </ItemActions>
      </Item>
      <Item variant="muted" size="sm" render={<a href="#" />}>
        <ItemMedia variant="icon">
          <BadgeCheck />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Your profile is verified</ItemTitle>
        </ItemContent>
        <ItemActions>
          <ChevronRight className="size-4" />
        </ItemActions>
      </Item>
    </div>
  )
}
