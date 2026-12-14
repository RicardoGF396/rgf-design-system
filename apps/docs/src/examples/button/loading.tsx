import { useState } from "react"
import { Button, Spinner } from "rgf-ds"

// Button loading: Spinner + disabled, without changing the label.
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
      Save changes
    </Button>
  )
}
