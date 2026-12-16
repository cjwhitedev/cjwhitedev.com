import Image from "next/image";
import "./hero.css";

export type HeroProps = {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
  /** A dithered image, 315px square */
  image: { src: string; alt: string };
};

export const Hero = ({ eyebrow, title, children, image }: HeroProps) => {
  return (
    <div className="engine-hero">
      <div className="engine-hero__content">
        <p className="engine-eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {children}
      </div>
      <Image
        className="engine-hero__image"
        src={image.src}
        alt={image.alt}
        width={315}
        height={315}
        preload
      />
    </div>
  );
};
