import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "@/EngineDS/Atoms/Button/Button";
import { Hero } from "@/EngineDS/Organisms/Hero/Hero";

const meta = {
  title: "Engine DS/Organisms/Hero",
  component: Hero,
  parameters: {
    layout: "fullscreen",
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

export const Default: Story = {
  args: {
    eyebrow: "Frontend developer",
    title: "Accessible, well-built websites.",
    children: (
      <>
        <p>A short introduction goes here.</p>
        <Button label="Contact me" href="/" animate={false} />
      </>
    ),
    image: {
      small: "/media/portrait-small.png",
      large: "/media/portrait-large.png",
      alt: "CJ White, smiling, in a dark button-up shirt",
    },
  },
};

export const DarkMode: Story = {
  ...Default,
  globals: { theme: "dark" },
};
