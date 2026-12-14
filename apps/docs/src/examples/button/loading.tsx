import { useState } from "react"
import { Button, Spinner } from "rgf-ds"

// Carga en botón: Spinner + disabled, sin cambiar el texto.
export default function ButtonLoading() {
  const [loading, setLoading] = useState(false)
  return (
    <Button
      disabled={loading}
      onClick={() => {
        setLoading(true)
        setTimeout(() => setLoading(false), 1500)
      }}
    >
      {loading && <Spinner data-icon="inline-start" />}
      Guardar cambios
    </Button>
  )
}
