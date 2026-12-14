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
        <CardTitle>Ventas del mes</CardTitle>
        <CardDescription>Del 1 al 30 de noviembre</CardDescription>
        <CardAction>
          <Button variant="ghost" size="sm">Ver detalle</Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p className="font-heading text-3xl font-semibold tabular-nums">$248,310</p>
        <p className="text-sm text-muted-foreground">+12.4% contra octubre</p>
      </CardContent>
      <CardFooter className="border-t bg-muted/40 py-3">
        <span className="text-xs text-muted-foreground">Actualizado hace 5 min</span>
      </CardFooter>
    </Card>
  )
}
