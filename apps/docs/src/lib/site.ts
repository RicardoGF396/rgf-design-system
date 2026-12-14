// Site data. Change the package name or public URLs here.
export const site = {
  name: "RGF DS",
  packageName: "rgf-ds",
  version: "0.3.0",
  github: "https://github.com/RicardoGF396/rgf-design-system",
  npm: "https://www.npmjs.com/package/rgf-ds",
  // Storybook is published next to the site, at /storybook/
  storybook: import.meta.env.DEV ? "http://localhost:6006/" : "/storybook/",
}

export const installCommand = `npm install ${site.packageName}`
