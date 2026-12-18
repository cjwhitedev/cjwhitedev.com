import type { ComponentProps } from "react";
import Link from "next/link";
import { joinClasses } from "@/EngineDS/_Foundations/classes";
import "./anchor.css";

export type AnchorProps = ComponentProps<typeof Link> & {
  reversedUnderline?: boolean;
};

// Files are not routes, and next/link does not move focus for links within a page
const isPlainLink = (href: AnchorProps["href"]): href is string =>
  typeof href === "string" && /^(\/?#|\/.*\.\w+$)/.test(href);

export const Anchor = ({
  href,
  className,
  reversedUnderline,
  ...props
}: AnchorProps) => {
  const classes = joinClasses(
    "engine-anchor",
    reversedUnderline && "engine-anchor--reversed-underline",
    className,
  );

  return isPlainLink(href) ? (
    <a href={href} className={classes} {...props} />
  ) : (
    <Link href={href} className={classes} {...props} />
  );
};
