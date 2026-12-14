# RGF DS

Design system de React: componentes accesibles, tokens y patrones para construir paneles. Hecho con React 19, Base UI y Tailwind CSS v4.

```bash
npm install rgf-ds
```

- **Paquete:** [`rgf-ds` en npm](https://www.npmjs.com/package/rgf-ds) · guía de uso en [`packages/ui/README.md`](packages/ui/README.md)
- **Documentación:** [rgf-design-system.vercel.app](https://rgf-design-system.vercel.app) · [Storybook](https://rgf-design-system.vercel.app/storybook/) · [Novedades](https://rgf-design-system.vercel.app/docs/novedades)

## Estructura

| Carpeta | Qué es |
|---|---|
| `packages/ui` | La librería que se publica en npm (`rgf-ds`). |
| `apps/docs` | El sitio de documentación y Storybook. Consume la librería como lo haría cualquier app. |

## Desarrollo

```bash
npm install
npm run dev         # sitio de documentación en http://localhost:5173
npm run storybook   # Storybook en http://localhost:6006
npm run build       # librería + sitio + Storybook
```

Cada ejemplo de `apps/docs/src/examples/<componente>/` se muestra en vivo en el sitio, como código y como historia de Storybook (las historias se generan con `npm run stories`).

## Publicar una versión

1. Sube `version` en `packages/ui/package.json` y en `apps/docs/src/lib/site.ts`, y anota los cambios en la página de Novedades.
2. `npm publish -w packages/ui`
3. `git tag vX.Y.Z && git push --tags`

## Licencia

MIT
