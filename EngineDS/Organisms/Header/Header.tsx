import { Anchor } from "@/EngineDS/Atoms/Anchor/Anchor";
import { Layout } from "@/EngineDS/Atoms/Layout/Layout";
import { Logo } from "@/EngineDS/Atoms/Logo/Logo";
import { Navbar, type NavbarProps } from "@/EngineDS/Molecules/Navbar/Navbar";
import "./header.css";

export interface HeaderProps {
  title: string;
  tagline: string;
  links: NavbarProps["links"];
}

export const Header = ({ title, tagline, links }: HeaderProps) => {
  return (
    <header className="engine-header">
      <Layout gap="none">
        <div className="engine-header__masthead">
          <div>
            <Anchor href="/" className="engine-header__title" reversedUnderline>
              {title}
            </Anchor>
            <p className="engine-tagline">{tagline}</p>
          </div>
          <Logo aria-hidden="true" focusable="false" />
        </div>
        <Navbar links={links} />
      </Layout>
    </header>
  );
};
