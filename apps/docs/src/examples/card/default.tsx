import {
  Button,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "rgf-ds"

export default function CardDemo() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Monthly sales</CardTitle>
        <CardDescription>Nov 1 to Nov 30</CardDescription>
        <CardAction>
          <Button variant="ghost" size="sm">View details</Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p className="font-heading text-3xl font-semibold tabular-nums">$248,310</p>
        <p className="text-sm text-muted-foreground">+12.4% vs. October</p>
      </CardContent>
      <CardFooter className="border-t bg-muted/40 py-3">
        <span className="text-xs text-muted-foreground">Updated 5 min ago</span>
      </CardFooter>
    </Card>
  )
}
