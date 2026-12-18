import { Button } from "@/EngineDS/Atoms/Button/Button";
import type { HeroProps } from "@/EngineDS/Organisms/Hero/Hero";

// Shared with Storybook, so the demos always match the site

export const NAME = "CJ White";
export const TAGLINE =
  "Design systems, accessible components, and the docs that hold them together.";
export const DESCRIPTION =
  "Principal frontend developer with 10+ years of experience, including six on the design system behind pega.com. Remote or hybrid near Boston.";
export const RESUME = "/media/CWhite_Resume.pdf";

export const links = (suffix: string) => [
  { id: `work-${suffix}`, children: "My work", href: "#work" },
  { id: `hire-${suffix}`, children: "Hire me", href: "#hire" },
  { id: `contact-${suffix}`, children: "Contact", href: "#contact" },
  { id: `resume-${suffix}`, children: "Résumé", href: RESUME },
];

export const hero: HeroProps = {
  eyebrow: "Principal frontend developer",
  title: "I build the components other developers build with.",
  image: {
    src: "/media/portrait.png",
    alt: "CJ White, smiling, in a dark button-up shirt",
  },
  children: (
    <>
      <p>
        For the last six years, I was part of the small team behind Bolt,
        pega.com&apos;s design system. I built components, worked out their
        APIs, and looked after the docs. The back-end developers who used Bolt
        said the docs made their jobs easier.
      </p>
      <Button label="See my work" href="#work" />
    </>
  ),
};
