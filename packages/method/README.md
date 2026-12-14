# rgf-method

The RGF method: go from **problem** to **requirements** before building with
[rgf-ds](https://www.npmjs.com/package/rgf-ds). Each step produces a file that
the next step consumes, so people and agents follow the same path.

**Docs:** [rgf-design-system.vercel.app/method](https://rgf-design-system.vercel.app/method)

| Step | Output | |
| --- | --- | --- |
| 1. Understand the problem | `problem.md` | Who has it, evidence, cost, success metrics |
| 2. Find the solution | `solution.md` | Options compared, the chosen one mapped to rgf-ds patterns |
| 3. Define the requirements | `module.spec.json` | Entities, screens, actions, states, requirements with acceptance criteria |
| 4–7. Design, build, ship | _coming_ | Figma base, build from the spec, continuous delivery |

## Usage

```bash
npx rgf-method init customer-orders     # creates modules/customer-orders/
npx rgf-method validate                 # validates modules/*/module.spec.json
npx rgf-method schema > spec.schema.json
```

`validate` checks the shape of the spec and its consistency: references
between entities, screens, permissions and requirements; destructive actions
that need confirmation; screens without requirements; and, if `rgf-ds` is
installed in the project, that `screens[].components` exist. A spec with
status `approved` or later cannot have TODOs or open questions.

Add it to CI so a module cannot move forward with a broken spec:

```json
{ "scripts": { "spec:check": "rgf-method validate" } }
```

## In code

```ts
import { validateSpec, type ModuleSpec } from "rgf-method"

const result = validateSpec(json, { baseDir: "modules/orders" })
if (!result.ok) console.log(result.issues)
```

The JSON Schema is also available as `rgf-method/schema.json` and at
`https://rgf-design-system.vercel.app/schema/module-spec.json`, so editors
autocomplete `module.spec.json` through its `$schema` field.

A complete, approved example lives in [`examples/orders`](./examples/orders).

## License

MIT
