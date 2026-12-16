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
                The design system behind pega.com and several related Pega
                sites. I owned its documentation across roughly 64 components in
                Twig and React, wrote components, and reviewed contributions for
                accessibility and code standards.
              </p>
            </Card>
            <Card
              eyebrow="Personal project, 2026"
              title="EngineDS"
              href="https://storybook.cjwhitedev.com"
              linkLabel="Visit the EngineDS Storybook"
            >
              <p>
                The design system behind this site, built with Next.js, React
                and TypeScript, and documented and tested in Storybook.
              </p>
            </Card>
          </Layout>
        </section>

        <section id="hire">
          <Layout layout="halves-from-small" gap="large" padding="large">
            <LayoutItem fullWidth>
              <p className="engine-eyebrow">Open to work</p>
              <h2>Work with me</h2>
            </LayoutItem>
            <LayoutItem>
              <h3>Principal, lead, or senior-level roles</h3>
              <p>
                I am looking for full-time employment as a frontend developer,
                either remote or hybrid in the Greater Boston area.
              </p>
              <Button label="View my resume" href={RESUME} />
            </LayoutItem>
            <LayoutItem>
              <h3>Web development services</h3>
              <p>
                Need a website for your small business? I take on select
                freelance projects.
              </p>
              <Button label="Contact me" href="#contact" />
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
