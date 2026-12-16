import { useEffect, useRef, useState } from "react";
import type { StoryObj } from "@storybook/nextjs-vite";
import { expect, within } from "storybook/test";
import { Swatches, tokensMatching } from "@/stories/Foundations/tokens";
import { MIN_BODY, MIN_TEXT, tokenContrast } from "./contrast";

const palette = tokensMatching(
  "(?:dark-violet|rich-violet|discrete-amethyst|electric-coral|bright-terracotta|discrete-mint|luminous-amber|pale-peach|soft-graphite)",
);

const roles = [
  "--bg",
  "--surface",
  "--fg",
  "--primary",
  "--secondary",
  "--accent",
].map((name) => ({ name }));

const modes = ["light", "dark"] as const;

// Every pairing used for text, with the lowest ratio it may have
const pairs = [
  ["--fg", "--bg", MIN_BODY],
  ["--fg", "--surface", MIN_BODY],
  ["--primary", "--bg", MIN_TEXT],
  ["--primary", "--surface", MIN_TEXT],
  ["--accent", "--surface", MIN_TEXT],
  ["--fg", "--secondary", MIN_TEXT],
] as const;

const measure = (el: HTMLElement) =>
  pairs.map(([text, background, min]) => ({
    text,
    background,
    min,
    ratio: tokenContrast(el, text, background),
  }));

const ModePanel = ({ mode }: { mode: (typeof modes)[number] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [ratios, setRatios] = useState<ReturnType<typeof measure>>([]);

  useEffect(() => {
    if (ref.current) setRatios(measure(ref.current));
  }, []);

  return (
    <div
      ref={ref}
      className={`fnd-panel engine--mode-${mode}`}
      data-testid={`panel-${mode}`}
    >
      <h3>{mode}</h3>
      <Swatches tokens={roles} />
      <ul>
        {ratios.map(({ text, background, ratio }) => (
          <li key={text + background}>
            <code>{text}</code> on <code>{background}</code>: {ratio.toFixed(2)}
            :1
          </li>
        ))}
      </ul>
    </div>
  );
};

const Colors = () => (
  <>
    <h2>Palette</h2>
    <Swatches tokens={palette} />
    <h2>Roles</h2>
    <div className="fnd-panels">
      {modes.map((mode) => (
        <ModePanel key={mode} mode={mode} />
      ))}
    </div>
  </>
);

const meta = {
  title: "Engine DS/Foundations/Colors",
  component: Colors,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  // Fails if any text drops below WCAG AA, or AAA for body text
  play: async ({ canvasElement }) => {
    const backgrounds = [];
    for (const mode of modes) {
      const panel = within(canvasElement).getByTestId(`panel-${mode}`);
      for (const { text, background, min, ratio } of measure(panel)) {
        await expect(
          ratio,
          `${mode}: ${text} on ${background}`,
        ).toBeGreaterThanOrEqual(min);
      }
      backgrounds.push(getComputedStyle(panel).backgroundColor);
    }
    await expect(backgrounds[0]).not.toBe(backgrounds[1]);
  },
};
