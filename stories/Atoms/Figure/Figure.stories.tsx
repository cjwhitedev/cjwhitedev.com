import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Figure } from "@/EngineDS/Atoms/Figure/Figure";

const meta = {
  title: "Engine DS/Atoms/Figure",
  component: Figure,
  argTypes: {
    src: { description: "The address of the image." },
    alt: {
      description: "Describes the image or video for people who can't see it.",
    },
    width: { description: "The image's own width in pixels." },
    height: { description: "The image's own height in pixels." },
    video: {
      description:
        "Optional address of a silent video. The image shows until it is played.",
    },
    caption: {
      control: "text",
      description: "Optional text displayed below the image.",
    },
  },
} satisfies Meta<typeof Figure>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    src: "/media/placeholder.svg",
    alt: "Placeholder image",
    width: 1600,
    height: 900,
    caption: "Lorem ipsum dolor sit amet.",
  },
};

export const Video: Story = {
  args: {
    src: "/media/broadcast-mask.webp",
    video: "/media/broadcast-mask.mp4",
    alt: "A knight chess piece grows to reveal a page section.",
    width: 1190,
    height: 572,
    caption: "Lorem ipsum dolor sit amet.",
  },
};
