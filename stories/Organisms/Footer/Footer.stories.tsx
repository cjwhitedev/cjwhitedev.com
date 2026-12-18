import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Footer } from "@/EngineDS/Organisms/Footer/Footer";
import { NAME, TAGLINE, links } from "@/app/shared-content";

const meta = {
  title: "Engine DS/Organisms/Footer",
  component: Footer,
  parameters: {
    layout: "fullscreen",
  },
  argTypes: {
    title: {
      control: "text",
      description: "The name displayed on the left.",
    },
    tagline: {
      control: "text",
      description: "A short line below the title.",
    },
    links: {
      control: "object",
      description:
        "The links displayed on the right, in two columns. Each needs a unique `id`.",
    },
  },
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { title: NAME, tagline: TAGLINE, links: links("footer") },
};
