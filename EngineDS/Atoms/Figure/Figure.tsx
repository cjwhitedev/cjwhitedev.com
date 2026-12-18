import Image from "next/image";
import "./figure.css";

export type FigureProps = {
  src: string;
  /** Describes the image, or the video if there is one */
  alt: string;
  /** The image's own size in pixels, which reserves its space while it loads */
  width: number;
  height: number;
  /** A silent video the same size as the image, which shows until it is played */
  video?: string;
  caption?: React.ReactNode;
};

export const Figure = ({
  src,
  alt,
  width,
  height,
  video,
  caption,
}: FigureProps) => {
  return (
    <figure className="engine-figure">
      {video ? (
        <video
          className="engine-figure__media"
          src={video}
          poster={src}
          aria-label={alt}
          width={width}
          height={height}
          preload="none"
          controls
          muted
          playsInline
        />
      ) : (
        <Image
          className="engine-figure__media"
          src={src}
          alt={alt}
          width={width}
          height={height}
        />
      )}
      {caption && (
        <figcaption className="engine-figure__caption">{caption}</figcaption>
      )}
    </figure>
  );
};
