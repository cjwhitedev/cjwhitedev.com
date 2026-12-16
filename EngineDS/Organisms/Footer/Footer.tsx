import { Anchor, type AnchorProps } from "@/EngineDS/Atoms/Anchor/Anchor";
import { Layout, LayoutItem } from "@/EngineDS/Atoms/Layout/Layout";
import "./footer.css";

export type FooterProps = {
  title: string;
  tagline: string;
  links: AnchorProps[];
};

export const Footer = ({ title, tagline, links }: FooterProps) => {
  return (
    <footer>
      <Layout padding="none">
        <hr className="engine-footer__rule" />
      </Layout>
      <Layout layout="halves-from-small" gap="large" padding="large">
        <LayoutItem animate={false}>
          <p className="engine-footer__title">{title}</p>
          <p className="engine-tagline">{tagline}</p>
        </LayoutItem>
        <LayoutItem animate={false}>
          <ul className="engine-footer__list">
            {links.map((link) => (
              <li key={link.id}>
                <Anchor {...link} />
              </li>
            ))}
          </ul>
          <div className="engine-footer__palette" aria-hidden="true" />
        </LayoutItem>
      </Layout>
    </footer>
  );
};
