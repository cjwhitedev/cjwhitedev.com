import type { ComponentProps, ElementType } from "react";
import Link from "next/link";
import { joinClasses } from "@/EngineDS/_Foundations/classes";
import "./anchor.css";

export type AnchorProps = ComponentProps<typeof Link> & {
  reversedUnderline?: boolean;
};

// Files such as PDFs are not routes, so they need a plain link
const isFile = (href: AnchorProps["href"]) =>
  typeof href === "string" && /^\/.*\.\w+$/.test(href);

export const Anchor = ({
  className,
  reversedUnderline,
  ...props
}: AnchorProps) => {
  const Tag = (isFile(props.href) ? "a" : Link) as ElementType;

  return (
    <Tag
      className={joinClasses(
        "engine-anchor",
        reversedUnderline && "engine-anchor--reversed-underline",
        className,
      )}
      {...props}
    />
  );
};
