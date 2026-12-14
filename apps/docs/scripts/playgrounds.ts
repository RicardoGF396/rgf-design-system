// Historias "Playground" con controles (args) para los componentes base.
// Se insertan al inicio de la historia generada del componente.
type Playground = { component: string; imports: string; meta: string; story: string }

const variants = (...v: string[]) => JSON.stringify(v)

export const playgrounds: Record<string, Playground> = {
  button: {
    component: "Button",
    imports: `import { Button } from "rgf-ds"`,
    meta: `  argTypes: {
    variant: { control: "select", options: ${variants("default", "secondary", "outline", "ghost", "destructive", "link")} },
    size: { control: "select", options: ${variants("xs", "sm", "default", "lg")} },
    disabled: { control: "boolean" },
  },
  args: { children: "Botón", variant: "default", size: "default", disabled: false },`,
    story: `export const Playground: Story = {}`,
  },
  badge: {
    component: "Badge",
    imports: `import { Badge } from "rgf-ds"`,
    meta: `  argTypes: {
    variant: { control: "select", options: ${variants("default", "secondary", "outline", "destructive", "ghost", "link")} },
  },
  args: { children: "Etiqueta", variant: "default" },`,
    story: `export const Playground: Story = {}`,
  },
  "status-pill": {
    component: "StatusPill",
    imports: `import { StatusPill } from "rgf-ds"`,
    meta: `  argTypes: {
    tone: { control: "select", options: ${variants("success", "info", "warning", "critical", "neutral")} },
    resolved: { control: "boolean" },
  },
  args: { children: "Pagado", tone: "success", resolved: true },`,
    story: `export const Playground: Story = {}`,
  },
  input: {
    component: "Input",
    imports: `import { Input } from "rgf-ds"`,
    meta: `  argTypes: {
    type: { control: "select", options: ${variants("text", "email", "password", "number", "search")} },
    disabled: { control: "boolean" },
    "aria-invalid": { control: "boolean" },
  },
  args: { placeholder: "Escribe algo…", type: "text", disabled: false, "aria-invalid": false },`,
    story: `export const Playground: Story = { render: (args) => <Input className="w-72" {...args} /> }`,
  },
  textarea: {
    component: "Textarea",
    imports: `import { Textarea } from "rgf-ds"`,
    meta: `  args: { placeholder: "Escribe algo…", disabled: false },`,
    story: `export const Playground: Story = { render: (args) => <Textarea className="w-80" {...args} /> }`,
  },
  checkbox: {
    component: "Checkbox",
    imports: `import { Checkbox } from "rgf-ds"`,
    meta: `  args: { defaultChecked: true, disabled: false },`,
    story: `export const Playground: Story = {}`,
  },
  switch: {
    component: "Switch",
    imports: `import { Switch } from "rgf-ds"`,
    meta: `  args: { defaultChecked: true, disabled: false },`,
    story: `export const Playground: Story = {}`,
  },
  toggle: {
    component: "Toggle",
    imports: `import { Bold } from "lucide-react"
import { Toggle } from "rgf-ds"`,
    meta: `  argTypes: {
    variant: { control: "select", options: ${variants("default", "outline")} },
    size: { control: "select", options: ${variants("sm", "default", "lg")} },
  },
  args: { variant: "default", size: "default", "aria-label": "Negritas", children: <Bold /> },`,
    story: `export const Playground: Story = {}`,
  },
  progress: {
    component: "Progress",
    imports: `import { Progress } from "rgf-ds"`,
    meta: `  argTypes: { value: { control: { type: "range", min: 0, max: 100 } } },
  args: { value: 60 },`,
    story: `export const Playground: Story = { render: (args) => <Progress className="w-72" {...args} /> }`,
  },
  spinner: {
    component: "Spinner",
    imports: `import { Spinner } from "rgf-ds"`,
    meta: `  args: { className: "size-6" },`,
    story: `export const Playground: Story = {}`,
  },
}
