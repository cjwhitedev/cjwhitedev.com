import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, userEvent, within } from "storybook/test";
import { Navbar } from "@/EngineDS/Molecules/Navbar/Navbar";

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
  args: {
    links: [
      { id: "home-navbar", children: "Home", href: "/" },
      { id: "about-navbar", children: "About", href: "/about" },
      { id: "contact-navbar", children: "Contact", href: "/contact" },
    ],
  },
};

export const SmallScreen: Story = {
  args: Default.args,
  globals: { viewport: { value: "mobile1" } },
  play: async ({ canvasElement }) => {
    const toggle = within(canvasElement).queryByRole("button", {
      name: "Menu",
    });
    // Hidden when the viewport is wide enough to show the links
    if (!toggle) return;
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(
      within(canvasElement).getByRole("link", { name: "Home" }),
    ).toBeVisible();
  },
};
