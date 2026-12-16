import type { Metadata } from "next";
import { Anchor } from "@/EngineDS/Atoms/Anchor/Anchor";
import { Button } from "@/EngineDS/Atoms/Button/Button";
import { Layout, LayoutItem } from "@/EngineDS/Atoms/Layout/Layout";
import { Card } from "@/EngineDS/Molecules/Card/Card";
import { Footer } from "@/EngineDS/Organisms/Footer/Footer";
import { Header } from "@/EngineDS/Organisms/Header/Header";
import { Hero } from "@/EngineDS/Organisms/Hero/Hero";

const NAME = "CJ White";
const TAGLINE =
  "Design systems, accessible components, and the docs that hold them together.";
const TITLE = "CJ White | Principal Frontend Developer";
const DESCRIPTION =
  "Principal-level frontend developer with 10+ years of experience building accessible, component-driven websites.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    url: "/",
    images: [{ url: "/media/placeholder.jpg", alt: NAME }],
  },
};

const RESUME = "/media/CWhite_Resume.pdf";

const links = (suffix: string) => [
  { id: `hire-${suffix}`, children: "Hire me", href: "#hire" },
  { id: `work-${suffix}`, children: "My work", href: "#work" },
  { id: `contact-${suffix}`, children: "Contact", href: "#contact" },
  { id: `resume-${suffix}`, children: "Resume", href: RESUME },
];

const Home = () => {
  return (
    <>
      <Header title={NAME} tagline={TAGLINE} links={links("header")} />
      <main>
        <Hero
          eyebrow="Frontend developer"
          title="Accessible, well-built websites, from single pages to full design systems."
          image={{
            small: "/media/portrait-small.png",
            large: "/media/portrait-large.png",
            alt: "CJ White, smiling, in a dark button-up shirt",
          }}
        >
          <p>
            {DESCRIPTION} Most recently spent six years working as part of a
            team on Bolt, the design system behind pega.com.
          </p>
          <Button label="Contact me" href="#contact" animate={false} />
        </Hero>

        <section id="hire">
          <Layout padding="large" paddingBottom="none">
            <LayoutItem>
              <p className="engine-eyebrow">Open to work</p>
              <h2>Work with me</h2>
            </LayoutItem>
          </Layout>
          <Layout
            layout="halves-from-small"
            gap="large"
            padding="large"
            paddingTop="none"
          >
            <LayoutItem>
              <h3>Principal or lead-level roles</h3>
              <p>
                I am looking for full-time employment as a frontend developer,
                remote or hybrid, in the Greater Boston area.
              </p>
              <Button label="Download my resume" href={RESUME} />
            </LayoutItem>
            <LayoutItem>
              <h3>Web development services</h3>
              <p>
                Are you a small business in need of a web presence? I am
                available for select freelance opportunities.
              </p>
              <Button label="Contact me" href="#contact" />
            </LayoutItem>
          </Layout>
        </section>

        <section id="work">
          <Layout padding="large" paddingBottom="none">
            <LayoutItem>
              <p className="engine-eyebrow">Portfolio</p>
              <h2>Selected work</h2>
            </LayoutItem>
          </Layout>
          <Layout
            layout="halves-from-small"
            gap="large"
            padding="large"
            paddingTop="none"
          >
            <Card
              eyebrow="Pegasystems, 2020 to 2026"
              title="Bolt Design System"
              href="https://boltds.pega.com"
              linkLabel="Visit the Bolt Storybook"
            >
              <p>
                The design system behind pega.com and several related Pega
                sites. I owned its documentation across roughly 64 components in
                Twig and React, wrote and reviewed components, and held
                contributions to its accessibility and code standards.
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
