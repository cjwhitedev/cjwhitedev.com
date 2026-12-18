import type { Metadata } from "next";
import "@/EngineDS/main.css";
import { Anchor } from "@/EngineDS/Atoms/Anchor/Anchor";
import { Footer } from "@/EngineDS/Organisms/Footer/Footer";
import { Header } from "@/EngineDS/Organisms/Header/Header";
import { fontClasses } from "@/EngineDS/_Foundations/fonts";
import { NAME, TAGLINE, links } from "./shared-content";

export const metadata: Metadata = {
  metadataBase: new URL("https://cjwhitedev.com"),
  title: "CJ White",
  description: "Web Developer",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontClasses} data-scroll-behavior="smooth">
      <body>
        <Anchor href="#main" className="engine-skip-link">
          Skip to content
        </Anchor>
        <Header title={NAME} tagline={TAGLINE} links={links("header")} />
        <main id="main">{children}</main>
        <Footer title={NAME} tagline={TAGLINE} links={links("footer")} />
      </body>
    </html>
  );
}
