import { Fragment } from "react"
import { ScrollArea, Separator } from "rgf-ds"

const tags = Array.from({ length: 30 }, (_, i) => `v0.${30 - i}.0`)

export default function ScrollAreaDemo() {
  return (
    <ScrollArea className="h-64 w-48 rounded-lg ring-1 ring-foreground/10">
      <div className="p-4">
        <h4 className="mb-3 text-sm font-medium">Versiones</h4>
        {tags.map((tag) => (
          <Fragment key={tag}>
            <div className="text-sm">{tag}</div>
            <Separator className="my-2" />
          </Fragment>
        ))}
      </div>
    </ScrollArea>
  )
}
