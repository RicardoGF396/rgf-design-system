import { Card, CardContent, Tabs, TabsContent, TabsList, TabsTrigger } from "rgf-ds"

export default function TabsDemo() {
  return (
    <Tabs defaultValue="summary" className="w-full max-w-md">
      <TabsList>
        <TabsTrigger value="summary">Summary</TabsTrigger>
        <TabsTrigger value="orders">Orders</TabsTrigger>
        <TabsTrigger value="notes">Notes</TabsTrigger>
      </TabsList>
      <TabsContent value="summary">
        <Card><CardContent className="text-sm text-muted-foreground">Customer since March 2024 · 18 orders.</CardContent></Card>
      </TabsContent>
      <TabsContent value="orders">
        <Card><CardContent className="text-sm text-muted-foreground">Last order: #1042 on Dec 3.</CardContent></Card>
      </TabsContent>
      <TabsContent value="notes">
        <Card><CardContent className="text-sm text-muted-foreground">Prefers morning deliveries.</CardContent></Card>
      </TabsContent>
    </Tabs>
  )
}
