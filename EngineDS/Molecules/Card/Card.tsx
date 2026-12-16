import { Anchor } from "@/EngineDS/Atoms/Anchor/Anchor";
import "./card.css";

export type CardProps = {
  eyebrow?: string;
  title: string;
  children: React.ReactNode;
  href: string;
  linkLabel: string;
};

export const Card = ({
  eyebrow,
  title,
  children,
  href,
  linkLabel,
}: CardProps) => {
  return (
    <div className="engine-card">
      <div className="engine-card__header">
        {eyebrow && (
          <p className="engine-eyebrow engine-eyebrow--small">{eyebrow}</p>
        )}
        <h3 className="engine-card__title">{title}</h3>
      </div>
      <div className="engine-card__content">
        {children}
        <Anchor href={href} className="engine-card__link">
          {linkLabel}
        </Anchor>
      </div>
    </div>
  );
};
