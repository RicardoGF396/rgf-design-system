import {
  Boxes,
  ClipboardList,
  PenTool,
  Lightbulb,
  Rocket,
  Search,
  Workflow,
  type LucideIcon,
} from "lucide-react"

// The seven steps of the RGF method. Steps without `to` are planned.
export type MethodStep = {
  n: number
  title: string
  short: string
  output: string
  description: string
  icon: LucideIcon
  to?: string
}

export const methodSteps: MethodStep[] = [
  {
    n: 1,
    title: "Understand the problem",
    short: "Problem",
    output: "problem.md",
    description: "Who has the problem, how they cope today, what it costs and how we will measure that it is solved.",
    icon: Search,
    to: "/method/problem",
  },
  {
    n: 2,
    title: "Find the solution",
    short: "Solution",
    output: "solution.md",
    description: "Compare options, choose one and map every part of it to what rgf-ds already solves.",
    icon: Lightbulb,
    to: "/method/solution",
  },
  {
    n: 3,
    title: "Define the requirements",
    short: "Requirements",
    output: "module.spec.json",
    description: "Entities, screens, actions, states and testable requirements, in a file that tools can validate.",
    icon: ClipboardList,
    to: "/method/requirements",
  },
  {
    n: 4,
    title: "Design base in Figma",
    short: "Figma",
    output: "Figma library",
    description: "The same tokens and components as the code, generated from one source of truth.",
    icon: PenTool,
  },
  {
    n: 5,
    title: "Use the base in software",
    short: "Software",
    output: "rgf-ds",
    description: "The npm package, its MCP server and agent rules: the base, ready to import.",
    icon: Boxes,
  },
  {
    n: 6,
    title: "Turn requirements into design",
    short: "Design",
    output: "Screens",
    description: "Screens assembled from module.spec.json with rgf-ds patterns, in code and in Figma.",
    icon: Workflow,
  },
  {
    n: 7,
    title: "Ship continuously",
    short: "Delivery",
    output: "Module template",
    description: "Every module starts from a template with CI, preview deploys and versioning.",
    icon: Rocket,
  },
]

export const methodPages = methodSteps.filter((s): s is MethodStep & { to: string } => Boolean(s.to))

export const methodNav = [{ to: "/method", label: "Overview" }, ...methodPages.map((s) => ({ to: s.to, label: `${s.n}. ${s.short}` }))]

const repo = "https://github.com/RicardoGF396/rgf-design-system/tree/main/packages/method"
export const methodLinks = {
  package: repo,
  example: `${repo}/examples/orders`,
  schema: "/schema/module-spec.json",
}
