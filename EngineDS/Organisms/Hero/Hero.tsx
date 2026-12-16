import "./hero.css";

export type HeroProps = {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
  /** Dithered images, drawn at 315px and 630px square */
  image: { small: string; large: string; alt: string };
};

export const Hero = ({ eyebrow, title, children, image }: HeroProps) => {
  return (
    <div className="engine-hero">
      <div className="engine-hero__content">
        <p className="engine-eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {children}
      </div>
      <picture className="engine-hero__picture">
        {/* Matches the --md breakpoint */}
        <source
          media="(min-width: 1280px)"
          srcSet={image.large}
          width={630}
          height={630}
        />
        <img
          className="engine-hero__image"
          src={image.small}
          alt={image.alt}
          width={315}
          height={315}
        />
      </picture>
    </div>
  );
};
