import { CircleAlert, Info } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "rgf-ds"

export default function AlertDemo() {
  return (
    <div className="grid w-full max-w-lg gap-4">
      <Alert>
        <Info />
        <AlertTitle>New version available</AlertTitle>
        <AlertDescription>Update to get the latest fixes.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <CircleAlert />
        <AlertTitle>Payment failed</AlertTitle>
        <AlertDescription>The card was declined. Try another method.</AlertDescription>
      </Alert>
    </div>
  )
}
