import { withThemeByClassName } from "@storybook/addon-themes";
import type { Preview } from "@storybook/nextjs-vite";
import { create } from "storybook/theming";

import { fontClasses } from "@/EngineDS/_Foundations/fonts";
import { RevealFallback } from "@/EngineDS/_Foundations/motion/RevealFallback";
import "@/EngineDS/main.css";
import "./preview.css";

document.documentElement.classList.add(...fontClasses.split(" "));

const preview: Preview = {
  decorators: [
    (Story) => (
      <>
        <RevealFallback />
        <Story />
      </>
    ),
    withThemeByClassName({
      themes: { light: "engine--mode-light", dark: "engine--mode-dark" },
      defaultTheme: "light",
    }),
  ],

  parameters: {
    docs: {
      theme: create({ base: "light", fontBase: "var(--font-body)" }),
    },

    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: "error",
    },

    options: {
      storySort: {
        method: "alphabetical",
        includeNames: true,
        order: [
          "Engine DS",
          [
            "Welcome",
            "Foundations",
            ["*", ["Docs", "*"]],
            "Atoms",
            ["*", ["Docs", "*"]],
            "Molecules",
            ["*", ["Docs", "*"]],
            "Organisms",
            ["*", ["Docs", "*"]],
          ],
        ],
      },
    },
  },
};

export default preview;
