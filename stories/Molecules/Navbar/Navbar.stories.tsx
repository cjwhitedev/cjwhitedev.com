import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, userEvent, within } from "storybook/test";
import { Navbar } from "@/EngineDS/Molecules/Navbar/Navbar";
import { links } from "@/app/shared-content";

const meta = {
  title: "Engine DS/Molecules/Navbar",
  component: Navbar,
  argTypes: {
    links: {
      description:
        "An array of objects each with args passed to the Anchor component",
    },
  },
} satisfies Meta<typeof Navbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { links: links("navbar") },
};

export const SmallScreen: Story = {
  args: {
    // Following a link would navigate away from the story
    links: links("navbar").map((link) => ({
      ...link,
      onClick: (event) => event.preventDefault(),
    })),
  },
  globals: { viewport: { value: "mobile1" } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const toggle = canvas.getByRole("button", { name: "Menu" });
    const link = canvas.getByText("Hire me");

    await expect(link).not.toBeVisible();
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(link).toBeVisible();
    await userEvent.click(link);
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(link).not.toBeVisible();
  },
};
