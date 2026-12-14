// The module spec: the output of steps 1–3 of the RGF method and the input
// for design (step 4) and build (step 5+). One file per module:
// modules/<module-id>/module.spec.json
import { z } from "zod"

const kebab = z.string().regex(/^[a-z][a-z0-9-]*$/, "Use kebab-case, e.g. order-list")
const pascal = z.string().regex(/^[A-Z][A-Za-z0-9]*$/, "Use PascalCase, e.g. Order")
const camel = z.string().regex(/^[a-z][A-Za-z0-9]*$/, "Use camelCase, e.g. createdAt")
const text = z.string().min(1)

export const moduleStatuses = ["draft", "approved", "in-design", "in-development", "shipped"] as const
export const screenPatterns = ["data-table", "detail", "form", "dashboard", "settings", "wizard", "custom"] as const
export const fieldTypes = [
  "string",
  "text",
  "number",
  "money",
  "boolean",
  "date",
  "datetime",
  "enum",
  "reference",
  "file",
] as const

export const Field = z
  .object({
    name: camel,
    type: z.enum(fieldTypes),
    label: text.optional().describe("How the field is shown to users."),
    required: z.boolean().optional(),
    values: z.array(text).min(1).optional().describe("Allowed values, only for type enum."),
    to: pascal.optional().describe("Target entity, only for type reference."),
    description: text.optional(),
  })
  .strict()

export const Entity = z
  .object({
    name: pascal,
    description: text,
    fields: z.array(Field).min(1),
  })
  .strict()

export const Action = z
  .object({
    id: kebab,
    label: text,
    kind: z.enum(["primary", "secondary", "destructive"]),
    permission: text.optional().describe("Id of a permission in `permissions`."),
    confirm: z.boolean().optional().describe("Ask before running it (required for destructive actions)."),
  })
  .strict()

export const Screen = z
  .object({
    id: kebab,
    title: text,
    route: z.string().regex(/^\/[a-z0-9\-/:]*$/, "Use a path like /orders/:id"),
    pattern: z.enum(screenPatterns).describe("Closest rgf-ds pattern. Use custom only when none fits."),
    purpose: text.describe("What the user comes here to do, in one sentence."),
    entity: pascal.optional().describe("Main entity shown or edited on this screen."),
    columns: z.array(camel).optional().describe("Fields of `entity` shown as columns or details."),
    filters: z.array(camel).optional().describe("Fields of `entity` the user can filter by."),
    actions: z.array(Action).optional(),
    states: z
      .object({
        empty: text.describe("What the user sees when there is no data yet."),
        loading: text.optional(),
        error: text.describe("What the user sees and can do when something fails."),
      })
      .strict(),
    components: z.array(pascal).optional().describe("rgf-ds exports this screen expects to use."),
  })
  .strict()

export const Requirement = z
  .object({
    id: z.string().regex(/^REQ-\d{3}$/, "Use REQ-001, REQ-002…"),
    kind: z.enum(["functional", "non-functional"]),
    priority: z.enum(["must", "should", "could", "wont"]).describe("MoSCoW priority."),
    statement: text.describe("One testable sentence: 'The user can…' / 'The system must…'."),
    acceptance: z.array(text).min(1).describe("Acceptance criteria, ideally Given / When / Then."),
    screens: z.array(kebab).optional(),
  })
  .strict()

export const Permission = z
  .object({
    id: z.string().regex(/^[a-z][a-z0-9-]*:[a-z][a-z0-9-]*$/, "Use resource:action, e.g. orders:create"),
    description: text,
  })
  .strict()

export const ModuleSpec = z
  .object({
    $schema: z.string().optional(),
    id: kebab,
    name: text,
    version: z.string().regex(/^\d+\.\d+\.\d+$/, "Use semver, e.g. 0.1.0"),
    status: z.enum(moduleStatuses),
    owner: text.optional(),
    problem: z
      .object({
        doc: text.describe("Path to problem.md, relative to this file."),
        summary: text,
        users: z.array(z.object({ name: text, need: text }).strict()).min(1),
        metrics: z
          .array(z.object({ name: text, baseline: text.optional(), target: text }).strict())
          .min(1)
          .describe("How we will know the problem is solved."),
      })
      .strict(),
    solution: z
      .object({
        doc: text.describe("Path to solution.md, relative to this file."),
        summary: text,
        outOfScope: z.array(text).optional(),
      })
      .strict(),
    entities: z.array(Entity),
    permissions: z.array(Permission).optional(),
    screens: z.array(Screen).min(1),
    requirements: z.array(Requirement).min(1),
    openQuestions: z.array(text).optional().describe("Must be empty before the spec is approved."),
  })
  .strict()

export type ModuleSpec = z.infer<typeof ModuleSpec>
export type Screen = z.infer<typeof Screen>
export type Entity = z.infer<typeof Entity>
export type Requirement = z.infer<typeof Requirement>

/** JSON Schema of the spec, for editor autocomplete and validation outside Node. */
export function moduleSpecJsonSchema() {
  return {
    ...z.toJSONSchema(ModuleSpec, { target: "draft-2020-12", io: "input" }),
    $id: "https://rgf-design-system.vercel.app/schema/module-spec.json",
    title: "RGF module spec",
  }
}
