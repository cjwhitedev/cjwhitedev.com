import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Header } from "@/EngineDS/Organisms/Header/Header";
import { NAME, TAGLINE, links } from "@/app/shared-content";

const meta = {
  title: "Engine DS/Organisms/Header",
  component: Header,
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { title: NAME, tagline: TAGLINE, links: links("header") },
};
