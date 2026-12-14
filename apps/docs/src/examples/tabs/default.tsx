import { Card, CardContent, Tabs, TabsContent, TabsList, TabsTrigger } from "rgf-ds"

export default function TabsDemo() {
  return (
    <Tabs defaultValue="resumen" className="w-full max-w-md">
      <TabsList>
        <TabsTrigger value="resumen">Resumen</TabsTrigger>
        <TabsTrigger value="pedidos">Pedidos</TabsTrigger>
        <TabsTrigger value="notas">Notas</TabsTrigger>
      </TabsList>
      <TabsContent value="resumen">
        <Card><CardContent className="text-sm text-muted-foreground">Cliente desde marzo 2024 · 18 pedidos.</CardContent></Card>
      </TabsContent>
      <TabsContent value="pedidos">
        <Card><CardContent className="text-sm text-muted-foreground">Último pedido: #1042 el 3 de diciembre.</CardContent></Card>
      </TabsContent>
      <TabsContent value="notas">
        <Card><CardContent className="text-sm text-muted-foreground">Prefiere entregas por la mañana.</CardContent></Card>
      </TabsContent>
    </Tabs>
  )
}
