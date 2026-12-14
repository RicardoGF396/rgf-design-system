import type { StorybookConfig } from "@storybook/react-vite"

// Storybook usa el vite.config.ts del sitio: mismos alias (rgf-ds → código
// fuente) y el plugin de Tailwind.
const config: StorybookConfig = {
  stories: ["../src/stories/**/*.mdx", "../src/stories/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
  staticDirs: ["../public"],
  framework: { name: "@storybook/react-vite", options: {} },
  core: { disableTelemetry: true },
}

export default config
