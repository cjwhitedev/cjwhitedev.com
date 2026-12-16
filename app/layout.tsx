import type { Metadata } from "next";
import "@/EngineDS/main.css";
import { fontClasses } from "@/EngineDS/_Foundations/fonts";

export const metadata: Metadata = {
  metadataBase: new URL("https://cjwhitedev.com"),
  title: "CJ White",
  description: "Web Developer",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontClasses} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
