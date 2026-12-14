import {
  Button,
  Field,
  FieldLabel,
  Input,
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "rgf-ds"

export default function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>Dimensions</PopoverTrigger>
      <PopoverContent className="w-72">
        <PopoverHeader>
          <PopoverTitle>Dimensions</PopoverTitle>
          <PopoverDescription>Package measurements in cm.</PopoverDescription>
        </PopoverHeader>
        <div className="grid grid-cols-3 gap-2">
          {["Length", "Width", "Height"].map((label) => (
            <Field key={label}>
              <FieldLabel htmlFor={label}>{label}</FieldLabel>
              <Input id={label} type="number" defaultValue={20} />
            </Field>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  )
}
