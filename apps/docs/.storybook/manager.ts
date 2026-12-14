import { addons } from "storybook/manager-api"
import { create } from "storybook/theming"

addons.setConfig({
  theme: create({
    base: "light",
    brandTitle: "RGF DS",
    brandUrl: "/",
    brandImage: "/favicon.svg",
    fontBase: '"Inter", ui-sans-serif, system-ui, sans-serif',
    colorPrimary: "#171717",
    colorSecondary: "#171717",
    appBorderRadius: 10,
  }),
})
