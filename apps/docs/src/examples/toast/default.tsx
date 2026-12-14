import { Button, toast } from "rgf-ds"

// Monta <Toaster /> una vez en la raíz de tu app. Sigue el tema claro/oscuro.
export default function ToastDemo() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" onClick={() => toast.success("Cambios guardados")}>
        Éxito
      </Button>
      <Button variant="outline" onClick={() => toast.error("No se pudo guardar")}>
        Error
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast("Pedido archivado", {
            description: "Lo encuentras en Archivados.",
            action: { label: "Deshacer", onClick: () => toast.info("Restaurado") },
          })
        }
      >
        Con acción
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.promise(new Promise((resolve) => setTimeout(resolve, 1500)), {
            loading: "Guardando…",
            success: "Pedido guardado",
            error: "No se pudo guardar",
          })
        }
      >
        Con promesa
      </Button>
    </div>
  )
}
