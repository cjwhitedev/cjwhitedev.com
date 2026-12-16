import type { SVGProps } from "react";
import LogoSvg from "./logo.svg?react";
import { joinClasses } from "@/EngineDS/_Foundations/classes";
import "./logo.css";

export const Logo = ({ className, ...props }: SVGProps<SVGSVGElement>) => (
  <LogoSvg className={joinClasses("engine-logo", className)} {...props} />
);
