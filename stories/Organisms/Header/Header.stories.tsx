import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Header } from "@/EngineDS/Organisms/Header/Header";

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
  args: {
    title: "CJ White",
    tagline: "Design systems and frontend engineering.",
    links: [
      { id: "work-header", children: "My work", href: "/" },
      { id: "contact-header", children: "Contact", href: "/" },
      { id: "resume-header", children: "Resume", href: "/" },
    ],
  },
};
