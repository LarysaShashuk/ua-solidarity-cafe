import type { GallerySize, GalleryTint } from "@/content/site";
import "./gallery-tile.css";

export interface GalleryTileProps {
  src: string;
  alt: string;
  size: GallerySize;
  tint: GalleryTint;
  className?: string;
}

/** Framed photo tile. `size` sets the height, `tint` the frame colour. */
export function GalleryTile({ src, alt, size, tint, className = "" }: GalleryTileProps) {
  return (
    <figure className={`gallery-tile gallery-tile--${size} gallery-tile--${tint} ${className}`.trim()}>
      <img className="gallery-tile__image" src={src} alt={alt} loading="lazy" />
    </figure>
  );
}
