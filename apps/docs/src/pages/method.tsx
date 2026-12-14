import type { ReactNode } from "react"
import { Link } from "react-router-dom"
import { ArrowLeft, ArrowRight, CircleCheck } from "lucide-react"
import { Badge, Tabs, TabsContent, TabsList, TabsTrigger, cn } from "rgf-ds"

// Templates and the worked example come straight from packages/method, so the
// docs always show exactly what `rgf-method init` creates.
import problemTemplate from "../../../../packages/method/templates/problem.md?raw"
import solutionTemplate from "../../../../packages/method/templates/solution.md?raw"
import specTemplate from "../../../../packages/method/templates/module.spec.json?raw"
import problemExample from "../../../../packages/method/examples/orders/problem.md?raw"
import solutionExample from "../../../../packages/method/examples/orders/solution.md?raw"
import specExample from "../../../../packages/method/examples/orders/module.spec.json?raw"

import { CodeBlock } from "../components/code-block"
import { DocPage } from "../components/doc-page"
import { PageHeader } from "../components/page-header"
import { methodLinks, methodPages, methodSteps } from "../lib/method"

// ── Building blocks ──────────────────────────────────────────────────────────

function DocTable({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="not-prose my-5 overflow-x-auto rounded-xl border">
      <table className="w-full text-left text-sm">
        <thead className="bg-site-subtle text-xs text-muted-foreground">
          <tr>
            {head.map((h) => (
              <th key={h} className="px-4 py-2.5 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y">
          {rows.map((row, i) => (
            <tr key={i} className="align-top">
              {row.map((cell, j) => (
                <td key={j} className={cn("px-4 py-2.5 leading-6", j === 0 ? "font-medium text-foreground" : "text-muted-foreground")}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const Code = ({ children }: { children: ReactNode }) => (
  <code className="rounded-[0.3rem] border bg-site-subtle px-1.5 py-px font-mono text-[0.82em] text-foreground">{children}</code>
)

function Checklist({ items }: { items: string[] }) {
  return (
    <ul className="not-prose my-5 space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 text-sm leading-6 text-muted-foreground">
          <CircleCheck className="mt-1 size-4 shrink-0 text-success" />
          {item}
        </li>
      ))}
    </ul>
  )
}

function TemplateTabs({ file, language, template, example }: { file: string; language: string; template: string; example: string }) {
  return (
    <Tabs defaultValue="template" className="not-prose my-5">
      <TabsList>
        <TabsTrigger value="template">Template</TabsTrigger>
        <TabsTrigger value="example">Example: orders</TabsTrigger>
      </TabsList>
      <TabsContent value="template">
        <CodeBlock code={template} language={language} title={file} />
      </TabsContent>
      <TabsContent value="example">
        <CodeBlock code={example} language={language} title={`examples/orders/${file}`} />
      </TabsContent>
    </Tabs>
  )
}

function StepPager({ current }: { current: number }) {
  const index = methodPages.findIndex((s) => s.n === current)
  const prev = index > 0 ? { to: methodPages[index - 1].to, label: methodPages[index - 1].title } : { to: "/method", label: "Overview" }
  const next = methodPages[index + 1]
  return (
    <nav className="not-prose mt-16 grid gap-3 border-t pt-8 sm:grid-cols-2">
      <Link to={prev.to} className="group rounded-xl border p-4 transition-colors hover:bg-site-subtle">
        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <ArrowLeft className="size-3.5" /> Previous
        </span>
        <span className="mt-1 block text-sm font-medium">{prev.label}</span>
      </Link>
      {next ? (
        <Link to={next.to} className="group rounded-xl border p-4 text-right transition-colors hover:bg-site-subtle sm:col-start-2">
          <span className="flex items-center justify-end gap-1.5 text-xs text-muted-foreground">
            Next <ArrowRight className="size-3.5" />
          </span>
          <span className="mt-1 block text-sm font-medium">{next.title}</span>
        </Link>
      ) : (
        <div className="rounded-xl border border-dashed p-4 text-right sm:col-start-2">
          <span className="text-xs text-muted-foreground">Next</span>
          <span className="mt-1 block text-sm text-muted-foreground">Steps 4–7 are coming next.</span>
        </div>
      )}
    </nav>
  )
}

function StepHeader({ n }: { n: number }) {
  const step = methodSteps.find((s) => s.n === n)!
  return (
    <PageHeader eyebrow={`Method · Step ${n} of ${methodSteps.length}`} title={step.title} description={step.description}>
      <Badge variant="outline" className="font-mono font-normal">
        Output: {step.output}
      </Badge>
    </PageHeader>
  )
}

// ── Overview ─────────────────────────────────────────────────────────────────

export function MethodOverviewPage() {
  return (
    <DocPage>
      <PageHeader
        eyebrow="Method"
        title="The RGF method"
        description="rgf-ds is more than a set of components. It is a path from a real problem to a shipped module, where every step leaves a file that the next step can use, for people and for agents."
      />

      <h2>The seven steps</h2>
      <p>
        Steps 1–3 happen before anyone opens Figma or an editor. They end in a <Code>module.spec.json</Code> that design, code and agents can
        read. Steps 4–7 turn that spec into screens and ship them.
      </p>
      <ol className="not-prose my-6 grid gap-3 sm:grid-cols-2">
        {methodSteps.map((step) => {
          const body = (
            <>
              <div className="flex items-center gap-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border bg-site-subtle">
                  <step.icon className="size-4" />
                </span>
                <span className="font-mono text-xs text-muted-foreground">Step {step.n}</span>
                {step.to ? (
                  <ArrowRight className="ml-auto size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                ) : (
                  <Badge variant="outline" className="ml-auto font-normal text-muted-foreground">
                    Coming
                  </Badge>
                )}
              </div>
              <p className="mt-3 font-medium">{step.title}</p>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">{step.description}</p>
              <p className="mt-3 font-mono text-xs text-muted-foreground">→ {step.output}</p>
            </>
          )
          return (
            <li key={step.n}>
              {step.to ? (
                <Link to={step.to} className="group block h-full rounded-xl border p-4 transition-colors hover:bg-site-subtle">
                  {body}
                </Link>
              ) : (
                <div className="h-full rounded-xl border border-dashed p-4 opacity-80">{body}</div>
              )}
            </li>
          )
        })}
      </ol>

      <h2>Principles</h2>
      <DocTable
        head={["Principle", "What it means in practice"]}
        rows={[
          ["Problem before pixels", "No screen is drawn until problem.md names who has the problem and how success is measured."],
          ["Reuse before building", "Every part of a solution maps to an rgf-ds pattern first. New components are a written gap, not a default."],
          ["Every state is designed", "Each screen declares its empty, loading and error states. They are part of the spec, not an afterthought."],
          ["Requirements are testable", "Each requirement has acceptance criteria. If it cannot be checked, it is not a requirement yet."],
          ["Files, not meetings", "Decisions live next to the code: reviewed in pull requests, versioned, and readable by agents."],
        ]}
      />

      <h2>Quick start</h2>
      <p>Create a module folder with the three templates, fill them in order, and validate the spec:</p>
      <CodeBlock language="bash" code={`npx rgf-method init customer-orders\nnpx rgf-method validate`} />
      <CodeBlock
        language="bash"
        title="Result"
        code={`modules/
└── customer-orders/
    ├── problem.md         # Step 1
    ├── solution.md        # Step 2
    └── module.spec.json   # Step 3`}
      />
      <p>
        <Code>validate</Code> checks the shape of the spec and that everything in it is consistent. Run it in CI so a module cannot move forward
        with a broken spec. A complete, approved example is on{" "}
        <a href={methodLinks.example} target="_blank" rel="noreferrer">
          GitHub
        </a>
        .
      </p>

      <h2>Module status</h2>
      <p>
        The spec carries the module's status. Each status has a gate that <Code>validate</Code> enforces, so the state of a module is never a guess.
      </p>
      <DocTable
        head={["Status", "Means", "Gate"]}
        rows={[
          [<Code key="s">draft</Code>, "Steps 1–3 in progress.", "Shape must be valid. TODOs are warnings."],
          [<Code key="s">approved</Code>, "The owner signed off the spec.", "No TODOs and no open questions."],
          [<Code key="s">in-design</Code>, "Screens are being designed (step 6).", "Same as approved."],
          [<Code key="s">in-development</Code>, "Screens are being built.", "Same as approved."],
          [<Code key="s">shipped</Code>, "Live for users.", "Same as approved."],
        ]}
      />

      <StepPager current={0} />
    </DocPage>
  )
}

// ── Step 1 ───────────────────────────────────────────────────────────────────

export function MethodProblemPage() {
  return (
    <DocPage>
      <StepHeader n={1} />

      <h2>Goal</h2>
      <p>
        Describe the problem precisely enough that two people would build the same thing to solve it, without naming the thing. If you catch
        yourself writing about screens or buttons, that belongs in step 2.
      </p>

      <h2>How to do it</h2>
      <h3>Talk to the people who have the problem</h3>
      <p>Ask about what they did last time, not about what they would like. Useful questions:</p>
      <ul>
        <li>Walk me through the last time you had to do this. What happened first?</li>
        <li>What did you use? A spreadsheet, a chat, paper, memory?</li>
        <li>What went wrong, and what did it cost you (time, money, a customer)?</li>
        <li>How often does it happen? Who else is involved?</li>
        <li>If this were solved, what would be different tomorrow morning?</li>
      </ul>
      <h3>Write down evidence, not opinions</h3>
      <p>
        Quotes, numbers from logs, tickets and screenshots of the workaround. "Users want a dashboard" is an opinion. "The owner counts rows by
        hand every night" is evidence.
      </p>
      <h3>Agree on how success is measured</h3>
      <p>
        Pick one to three metrics you can measure today and again after launch. They go to <Code>problem.metrics</Code> in the spec, so the
        module is judged by them later.
      </p>

      <h2>Template</h2>
      <TemplateTabs file="problem.md" language="markdown" template={problemTemplate} example={problemExample} />

      <h2>Done when</h2>
      <Checklist
        items={[
          "Every user in the table was talked to, or observed, at least once.",
          "The problem fits in one sentence that does not name a feature.",
          "There is at least one metric with a current value.",
          "The person who owns the problem agrees with the page.",
        ]}
      />

      <StepPager current={1} />
    </DocPage>
  )
}

// ── Step 2 ───────────────────────────────────────────────────────────────────

export function MethodSolutionPage() {
  return (
    <DocPage>
      <StepHeader n={2} />

      <h2>Goal</h2>
      <p>
        Choose how to solve the problem, on purpose. The first idea is rarely the best one, and often the cheapest solution is software that
        already exists, or no software at all.
      </p>

      <h2>How to do it</h2>
      <h3>Compare at least two options</h3>
      <p>
        "Do nothing" and "use an existing tool" are valid options and make the choice honest. Write the pros, cons and the decision for each one.
      </p>
      <h3>Map the solution to rgf-ds</h3>
      <p>
        Before inventing a screen, find the pattern that already solves it. Most business modules are a combination of these. Anything that does
        not fit is written down as a gap, so it becomes a conscious decision.
      </p>
      <DocTable
        head={["Pattern", "Use it for", "Built with"]}
        rows={[
          [<Code key="p">data-table</Code>, "Lists: find, filter, sort and act on many records.", "DataTableShell, StatusPill, PeriodFilter"],
          [<Code key="p">detail</Code>, "One record: check it and move it to its next state.", "Card, Item, StatusPill, Button"],
          [<Code key="p">form</Code>, "Create or edit a record.", "Field, Input, Select, DatePicker, Sheet"],
          [<Code key="p">dashboard</Code>, "Numbers that need attention at a glance.", "Card, Sparkline, Chart (rgf-ds/chart)"],
          [<Code key="p">settings</Code>, "Configuration that changes rarely.", "Field, Switch, Tabs"],
          [<Code key="p">wizard</Code>, "A long task split into steps.", "Field, Progress, Button"],
          [<Code key="p">custom</Code>, "Only when none of the above fits. Explain why.", "Anything"],
        ]}
      />
      <h3>Say what is out of scope</h3>
      <p>Naming what you are not doing protects the timeline and is the easiest place to align with the owner of the problem.</p>

      <h2>Template</h2>
      <TemplateTabs file="solution.md" language="markdown" template={solutionTemplate} example={solutionExample} />

      <h2>Done when</h2>
      <Checklist
        items={[
          "At least two options were compared, with a reason for the choice.",
          "Every part of the solution maps to an rgf-ds pattern, or the gap is written down.",
          "Out of scope is agreed with the owner of the problem.",
        ]}
      />

      <StepPager current={2} />
    </DocPage>
  )
}

// ── Step 3 ───────────────────────────────────────────────────────────────────

export function MethodRequirementsPage() {
  return (
    <DocPage>
      <StepHeader n={3} />

      <h2>Goal</h2>
      <p>
        Turn the solution into a spec that is precise enough to design and build from, and structured enough for tools and agents to check.
        This is the hand-off point of the method: everything after this step reads <Code>module.spec.json</Code>.
      </p>

      <h2>What goes in the spec</h2>
      <DocTable
        head={["Key", "What it holds"]}
        rows={[
          [<Code key="k">problem</Code>, "Summary, users and success metrics from problem.md, plus the path to the file."],
          [<Code key="k">solution</Code>, "Summary and out-of-scope items from solution.md."],
          [<Code key="k">entities</Code>, "The records the module works with and their fields (string, money, enum, reference…)."],
          [<Code key="k">permissions</Code>, "Who can do what, as resource:action (orders:cancel)."],
          [<Code key="k">screens</Code>, "Route, pattern, purpose, entity, columns, filters, actions and the empty / loading / error states."],
          [<Code key="k">requirements</Code>, "REQ-001…: kind, MoSCoW priority, one testable statement, acceptance criteria and the screens it touches."],
          [<Code key="k">openQuestions</Code>, "Anything still undecided. Must be empty before the spec is approved."],
          [<Code key="k">status</Code>, "draft → approved → in-design → in-development → shipped."],
        ]}
      />

      <h2>Writing good requirements</h2>
      <ul>
        <li>
          <strong className="text-foreground">One sentence, one behavior.</strong> "The user can create and edit orders" is two requirements.
        </li>
        <li>
          <strong className="text-foreground">Acceptance criteria as Given / When / Then.</strong> They become the test cases.
        </li>
        <li>
          <strong className="text-foreground">Prioritize with MoSCoW.</strong> <Code>must</Code> is the minimum that ships; <Code>wont</Code> records
          what was discussed and left out.
        </li>
        <li>
          <strong className="text-foreground">Non-functional requirements count.</strong> Speed on a slow connection, accessibility and offline use
          are requirements too.
        </li>
      </ul>

      <h2>Template</h2>
      <TemplateTabs file="module.spec.json" language="json" template={specTemplate} example={specExample} />

      <h2>Validation</h2>
      <CodeBlock language="bash" code="npx rgf-method validate" />
      <p>Besides the shape of every field, the validator checks that the spec is consistent:</p>
      <ul>
        <li>Screens point to entities that exist, and their columns and filters are fields of that entity.</li>
        <li>Requirements point to screens that exist, and every screen is covered by at least one requirement.</li>
        <li>Actions use permissions that are declared, and destructive actions ask for confirmation.</li>
        <li>Enum fields list their values and reference fields point to an entity.</li>
        <li>
          <Code>screens[].components</Code> are real rgf-ds exports (when rgf-ds is installed in the project).
        </li>
        <li>An approved spec has no TODOs and no open questions.</li>
      </ul>
      <p>
        The <Code>$schema</Code> field points to{" "}
        <a href={methodLinks.schema} target="_blank" rel="noreferrer">
          the JSON Schema
        </a>
        , so editors such as VS Code autocomplete and check the file as you type.
      </p>

      <h2>Done when</h2>
      <Checklist
        items={[
          "rgf-method validate passes with no errors.",
          "Every must requirement has acceptance criteria someone could test.",
          "Every screen declares its empty and error states.",
          "The owner of the problem approved it, and status is approved.",
        ]}
      />

      <StepPager current={3} />
    </DocPage>
  )
}
