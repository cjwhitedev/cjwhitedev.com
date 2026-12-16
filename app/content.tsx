import { Button } from "@/EngineDS/Atoms/Button/Button";
import type { HeroProps } from "@/EngineDS/Organisms/Hero/Hero";

// Shared with Storybook, so the demos always match the site

export const NAME = "CJ White";
export const TAGLINE =
  "Design systems, accessible components, and the docs that hold them together.";
export const DESCRIPTION =
  "Principal-level frontend developer with 10+ years of experience building accessible, component-driven websites.";
export const RESUME = "/media/CWhite_Resume.pdf";

export const links = (suffix: string) => [
  { id: `hire-${suffix}`, children: "Hire me", href: "#hire" },
  { id: `work-${suffix}`, children: "My work", href: "#work" },
  { id: `contact-${suffix}`, children: "Contact", href: "#contact" },
  { id: `resume-${suffix}`, children: "Resume", href: RESUME },
];

export const hero: HeroProps = {
  eyebrow: "Principal frontend developer",
  title:
    "Accessible, well-built websites, from single pages to full design systems.",
  image: {
    src: "/media/portrait.png",
    alt: "CJ White, smiling, in a dark button-up shirt",
  },
  children: (
    <>
      <p>
        I’m a principal-level frontend developer with 10+ years of experience
        building accessible, component-driven websites. I spent the last six
        years on the team behind Bolt, the design system for pega.com.
      </p>
      <Button label="Contact me" href="#contact" />
    </>
  ),
};
