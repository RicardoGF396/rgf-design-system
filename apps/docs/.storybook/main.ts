import type { StorybookConfig } from "@storybook/react-vite"

// Storybook uses the site's vite.config.ts: same aliases (rgf-ds → source
// code) and the Tailwind plugin.
const config: StorybookConfig = {
  stories: ["../src/stories/**/*.mdx", "../src/stories/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
  staticDirs: ["../public"],
  framework: { name: "@storybook/react-vite", options: {} },
  core: { disableTelemetry: true },
}

export default config
