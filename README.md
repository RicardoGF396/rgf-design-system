# RGF DS

A React design system: accessible components, tokens and patterns for building panels, plus a method to go from a real problem to a shipped module. Built with React 19, Base UI and Tailwind CSS v4.

```bash
npm install rgf-ds
```

- **Package:** [`rgf-ds` on npm](https://www.npmjs.com/package/rgf-ds) · usage guide in [`packages/ui/README.md`](packages/ui/README.md)
- **Docs:** [rgf-design-system.vercel.app](https://rgf-design-system.vercel.app) · [Method](https://rgf-design-system.vercel.app/method) · [Storybook](https://rgf-design-system.vercel.app/storybook/) · [Changelog](https://rgf-design-system.vercel.app/docs/changelog)

## Structure

| Folder | What it is |
|---|---|
| `packages/ui` | The library published to npm (`rgf-ds`). |
| `packages/method` | The RGF method (`rgf-method`): templates, module spec and CLI. |
| `apps/docs` | The docs site and Storybook. It consumes the library like any app would. |

## Development

```bash
npm install
npm run dev         # docs site at http://localhost:5173
npm run storybook   # Storybook at http://localhost:6006
npm run build       # library + site + Storybook
```

Each example in `apps/docs/src/examples/<component>/` is shown live on the site, as code, and as a Storybook story (stories are generated with `npm run stories`).

## Releasing a version

1. Bump `version` in `packages/ui/package.json` and `apps/docs/src/lib/site.ts`, and add the changes to the Changelog page.
2. `npm publish -w packages/ui`
3. `git tag vX.Y.Z && git push --tags`

## License

MIT
