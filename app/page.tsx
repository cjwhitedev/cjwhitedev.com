import type { Metadata } from "next";
import { Anchor } from "@/EngineDS/Atoms/Anchor/Anchor";
import { Button } from "@/EngineDS/Atoms/Button/Button";
import { Layout, LayoutItem } from "@/EngineDS/Atoms/Layout/Layout";
import { Card } from "@/EngineDS/Molecules/Card/Card";
import { Footer } from "@/EngineDS/Organisms/Footer/Footer";
import { Header } from "@/EngineDS/Organisms/Header/Header";
import { Hero } from "@/EngineDS/Organisms/Hero/Hero";
import { DESCRIPTION, NAME, RESUME, TAGLINE, hero, links } from "./content";

const TITLE = "CJ White | Principal Frontend Developer";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    url: "/",
  },
};

const Home = () => {
  return (
    <>
      <Anchor href="#main" className="engine-skip-link">
        Skip to content
      </Anchor>
      <Header title={NAME} tagline={TAGLINE} links={links("header")} />
      <main id="main">
        <Hero {...hero} />

        <section id="work">
          <Layout layout="halves-from-small" gap="large" padding="large">
            <LayoutItem fullWidth>
              <p className="engine-eyebrow">Portfolio</p>
              <h2>Selected work</h2>
            </LayoutItem>
            <Card
              eyebrow="Pegasystems, 2020 to 2026"
              title="Bolt Design System"
              href="https://boltds.pega.com"
              linkLabel="Visit the Bolt Storybook"
            >
              <p>
                One component library behind pega.com and its related sites,
                about 64 components in all. I helped move it from Twig and Web
                Components to React, led the front-end work on a full site
                rebrand, and kept pushing for accessibility.
              </p>
            </Card>
            <Card
              eyebrow="Personal project, 2026"
              title="EngineDS"
              href="https://storybook.cjwhitedev.com"
              linkLabel="Visit the EngineDS Storybook"
            >
              <p>
                The design system behind this site: 11 React and TypeScript
                components, with design tokens, documentation and accessibility
                checks in Storybook.
              </p>
            </Card>
          </Layout>
        </section>

        <section id="hire">
          <Layout padding="large">
            <LayoutItem>
              <p className="engine-eyebrow">Open to work</p>
              <h2>Work with me</h2>
              <p>
                I’m looking for a full-time principal, lead or senior frontend
                role, remote or hybrid near Boston or Providence. Design
                systems, component libraries and accessibility are where I do my
                best work.
              </p>
              <Button label="View my résumé" href={RESUME} />
            </LayoutItem>
          </Layout>
        </section>

        <section id="contact">
          <Layout padding="large">
            <LayoutItem>
              <p className="engine-eyebrow">Contact me</p>
              <h2>Let’s talk</h2>
              <p>
                For full-time or freelance work, please contact{" "}
                <Anchor href="mailto:hello@cjwhitedev.com">
                  hello@cjwhitedev.com
                </Anchor>
                .<br />
                You can also find me on{" "}
                <Anchor href="https://github.com/cjwhitedev">
                  GitHub
                </Anchor> or{" "}
                <Anchor href="https://www.linkedin.com/in/cjwhitedev/">
                  LinkedIn
                </Anchor>
                .
              </p>
            </LayoutItem>
          </Layout>
        </section>
      </main>
      <Footer title={NAME} tagline={TAGLINE} links={links("footer")} />
    </>
  );
};

export default Home;
