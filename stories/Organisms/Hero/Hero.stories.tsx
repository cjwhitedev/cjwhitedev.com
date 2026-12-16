import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Hero } from "@/EngineDS/Organisms/Hero/Hero";
import { hero } from "@/app/content";

const meta = {
  title: "Engine DS/Organisms/Hero",
  component: Hero,
  parameters: {
    layout: "fullscreen",
    // Framed, so each example keeps its own color scheme and breakpoints
    docs: { story: { inline: false, height: "480px" } },
  },
  argTypes: {
    eyebrow: { description: "Small label above the title." },
    title: { description: "Renders as the page's level one heading." },
    children: {
      control: false,
      description: "The content displayed below the title.",
    },
    image: {
      description:
        "Two sizes of a dithered image, 315px and 630px square, and its alt text.",
    },
  },
} satisfies Meta<typeof Hero>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: hero };

export const DarkMode: Story = {
  ...Default,
  globals: { theme: "dark" },
};
