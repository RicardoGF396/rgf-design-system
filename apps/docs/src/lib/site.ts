// Datos del sitio. Cambia aquí el nombre del paquete o las URLs públicas.
export const site = {
  name: "RGF DS",
  packageName: "rgf-ds",
  version: "0.3.0",
  github: "https://github.com/RicardoGF396/rgf-design-system",
  npm: "https://www.npmjs.com/package/rgf-ds",
  // Storybook se publica junto al sitio, en /storybook/
  storybook: import.meta.env.DEV ? "http://localhost:6006/" : "/storybook/",
}

export const installCommand = `npm install ${site.packageName}`
