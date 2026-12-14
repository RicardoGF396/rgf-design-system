import { Progress, ProgressLabel, ProgressValue } from "rgf-ds"

export default function ProgressDemo() {
  return (
    <Progress value={64} className="w-full max-w-sm">
      <ProgressLabel>Subiendo archivo</ProgressLabel>
      <ProgressValue />
    </Progress>
  )
}
