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
  eyebrow: "Frontend developer",
  title:
    "Accessible, well-built websites, from single pages to full design systems.",
  image: {
    small: "/media/portrait-small.png",
    large: "/media/portrait-large.png",
    alt: "CJ White, smiling, in a dark button-up shirt",
  },
  children: (
    <>
      <p>
        {DESCRIPTION} Most recently spent six years working as part of a team on
        Bolt, the design system behind pega.com.
      </p>
      <Button label="Contact me" href="#contact" animate={false} />
    </>
  ),
};
