import { Button, toast } from "rgf-ds"

// Mount <Toaster /> once at the root of your app. It follows the light/dark theme.
export default function ToastDemo() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" onClick={() => toast.success("Changes saved")}>
        Success
      </Button>
      <Button variant="outline" onClick={() => toast.error("Could not save")}>
        Error
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast("Order archived", {
            description: "You can find it in Archived.",
            action: { label: "Undo", onClick: () => toast.info("Restored") },
          })
        }
      >
        With action
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.promise(new Promise((resolve) => setTimeout(resolve, 1500)), {
            loading: "Saving…",
            success: "Order saved",
            error: "Could not save",
          })
        }
      >
        With promise
      </Button>
    </div>
  )
}
