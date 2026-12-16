import {
  joinClasses,
  nonDefaultModifier,
} from "@/EngineDS/_Foundations/classes";
import "./layout.css";

type LayoutOption =
  | "full"
  | "halves"
  | "halves-from-small"
  | "thirds"
  | "thirds-from-small"
  | "fourths-from-medium"
  | "three-tiles";

export interface LayoutProps {
  children: React.ReactNode;
  layout?: LayoutOption | LayoutOption[];
  gap?: "none" | "medium" | "large";
  padding?: "none" | "small" | "medium" | "large";
  align?: "start" | "center" | "end";
  valign?: "start" | "center" | "end";
}

const DEFAULTS = {
  layout: "full",
  gap: "medium",
  padding: "medium",
  align: "start",
  valign: "start",
} as const;

export const Layout = ({
  children,
  layout = DEFAULTS.layout,
  gap = DEFAULTS.gap,
  padding = DEFAULTS.padding,
  align = DEFAULTS.align,
  valign = DEFAULTS.valign,
}: LayoutProps) => {
  const layouts = Array.isArray(layout) ? layout : [layout];

  const layoutClasses = joinClasses(
    "engine-layout",
    nonDefaultModifier("engine-layout--g-", gap, DEFAULTS.gap),
    nonDefaultModifier("engine-layout--p-", padding, DEFAULTS.padding),
    nonDefaultModifier("engine-layout--a-", align, DEFAULTS.align),
    nonDefaultModifier("engine-layout--v-", valign, DEFAULTS.valign),
    ...layouts.map((l) =>
      nonDefaultModifier("engine-layout--l-", l, DEFAULTS.layout),
    ),
  );

  return (
    <div className="engine-layout__container">
      <div className={layoutClasses}>{children}</div>
    </div>
  );
};

export interface LayoutItemProps {
  children: React.ReactNode;
  /** Spans every column, such as a heading above a row of cards */
  fullWidth?: boolean;
}

export const LayoutItem = ({ children, fullWidth }: LayoutItemProps) => {
  return (
    <div
      className={joinClasses(
        "engine-layout__item",
        fullWidth && "engine-layout__item--full-width",
      )}
    >
      {children}
    </div>
  );
};
