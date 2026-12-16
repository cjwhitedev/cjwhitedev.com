import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Layout } from "@/EngineDS/Atoms/Layout/Layout";
import { Card } from "@/EngineDS/Molecules/Card/Card";

const meta = {
  title: "Engine DS/Molecules/Card",
  component: Card,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    animate: {
      control: "boolean",
      description: "Turns the reveal on scroll on or off.",
      table: { defaultValue: { summary: "true" } },
    },
    eyebrow: {
      description: "Small label above the title.",
    },
    title: {
      description: "Renders as a level three heading.",
    },
    children: {
      control: "text",
      description: "The content displayed below the header.",
    },
    href: {
      description: "The target address of the link.",
    },
    linkLabel: {
      description: "The link text. Name the destination.",
    },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    eyebrow: "Personal project, 2026",
    title: "Card title",
    children: <p>Card description goes here.</p>,
    href: "/",
    linkLabel: "Visit the project",
  },
};

export const UseCaseLayoutHalves: Story = {
  parameters: { layout: "fullscreen" },
  args: Default.args,
  render: (args) => (
    <Layout layout="halves-from-small" gap="large">
      <Card {...args} />
      <Card {...args} title="A longer card">
        <p>
          The links line up at the bottom of the row, even when one description
          is much longer than the one beside it.
        </p>
      </Card>
    </Layout>
  ),
};
