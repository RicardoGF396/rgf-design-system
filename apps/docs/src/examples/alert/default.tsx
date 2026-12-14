import { CircleAlert, Info } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "rgf-ds"

export default function AlertDemo() {
  return (
    <div className="grid w-full max-w-lg gap-4">
      <Alert>
        <Info />
        <AlertTitle>Nueva versión disponible</AlertTitle>
        <AlertDescription>Actualiza para obtener las últimas correcciones.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <CircleAlert />
        <AlertTitle>No se pudo cobrar</AlertTitle>
        <AlertDescription>La tarjeta fue rechazada. Intenta con otro método.</AlertDescription>
      </Alert>
    </div>
  )
}
