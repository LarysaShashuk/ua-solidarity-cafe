import { GalleryTile } from "@/components/sections/GalleryTile/GalleryTile";
import { SectionHeading } from "@/components/sections/SectionHeading/SectionHeading";
import type { GalleryColumnContent } from "@/content/site";
import "./gallery.css";

export interface GalleryProps {
  eyebrow: string;
  title: string;
  columns: GalleryColumnContent[];
  className?: string;
}

/**
 * Infinitely scrolling photo strip. The columns are rendered twice so the
 * CSS translate of -50% loops seamlessly; the copy is hidden from assistive tech.
 */
export function Gallery({ eyebrow, title, columns, className = "" }: GalleryProps) {
  const renderColumns = (hidden: boolean) =>
    columns.map((column, index) => (
      <div key={`${hidden ? "copy" : "orig"}-${index}`} className="gallery__column" aria-hidden={hidden || undefined}>
        {column.map((tile) => (
          <GalleryTile key={tile.src} {...tile} />
        ))}
      </div>
    ));

  return (
    <section className={`gallery ${className}`.trim()} aria-labelledby="gallery-title">
      <SectionHeading eyebrow={eyebrow} title={title} id="gallery-title" className="gallery__heading" />
      <div className="gallery__viewport">
        <div className="gallery__track">
          {renderColumns(false)}
          {renderColumns(true)}
        </div>
      </div>
    </section>
  );
}
