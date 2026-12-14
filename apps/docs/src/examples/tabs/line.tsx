import { Tabs, TabsList, TabsTrigger } from "rgf-ds"

export default function TabsLine() {
  return (
    <Tabs defaultValue="todos">
      <TabsList variant="line">
        <TabsTrigger value="todos">Todos</TabsTrigger>
        <TabsTrigger value="activos">Activos</TabsTrigger>
        <TabsTrigger value="archivados">Archivados</TabsTrigger>
      </TabsList>
    </Tabs>
  )
}
