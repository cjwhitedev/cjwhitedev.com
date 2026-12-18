import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { CodeBlock } from "@/EngineDS/Atoms/CodeBlock/CodeBlock";
import { Figure } from "@/EngineDS/Atoms/Figure/Figure";
import { Article } from "@/EngineDS/Organisms/Article/Article";

const meta = {
  title: "Engine DS/Organisms/Article",
  component: Article,
  parameters: {
    layout: "fullscreen",
  },
  argTypes: {
    eyebrow: { description: "Small label above the title." },
    title: { description: "Renders as the page's level one heading." },
    children: {
      control: false,
      description:
        "The article itself: headings, text, figures and code blocks.",
    },
  },
} satisfies Meta<typeof Article>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    eyebrow: "Case study",
    title: "Lorem ipsum dolor sit amet",
    children: (
      <>
        <p>
          Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
          labore et dolore magna aliqua.
        </p>
        <Figure
          src="/media/placeholder.svg"
          alt="Placeholder image"
          width={1600}
          height={900}
          caption="An image as wide as the text."
        />
        <h2>Ut enim ad minim</h2>
        <p>
          Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
          commodo consequat.
        </p>
        <CodeBlock code={`console.log("Hello, world!");`} />
      </>
    ),
  },
};
