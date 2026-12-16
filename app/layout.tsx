import type { Metadata } from "next";
import "@/EngineDS/main.css";
import { fontClasses } from "@/EngineDS/_Foundations/fonts";
import { RevealFallback } from "@/EngineDS/_Foundations/motion/RevealFallback";
import { SmoothScroll } from "@/EngineDS/_Foundations/motion/SmoothScroll";

export const metadata: Metadata = {
  metadataBase: new URL("https://cjwhitedev.com"),
  title: "CJ White",
  description: "Web Developer",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontClasses}>
      <body>
        <SmoothScroll />
        <RevealFallback />
        {children}
      </body>
    </html>
  );
}
