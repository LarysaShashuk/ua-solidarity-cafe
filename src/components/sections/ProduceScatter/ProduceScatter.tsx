"use client";

import { useShakeOnScroll } from "@/hooks/useShakeOnScroll";
import type { ProduceItem } from "@/content/site";
import "./produce-scatter.css";

export interface ProduceScatterProps {
  items: ProduceItem[];
  className?: string;
}

/**
 * Vegetables scattered around the home hero. Each item is positioned by its
 * `--produce-scatter__item--<kind>` modifier; they wobble on hover and on scroll.
 */
export function ProduceScatter({ items, className = "" }: ProduceScatterProps) {
  const shaking = useShakeOnScroll(900, items.length);

  return (
    <div className={`produce-scatter ${className}`.trim()} aria-hidden="true">
      {items.map((item, index) => (
        <span
          key={item.kind}
          className={`produce-scatter__item produce-scatter__item--${item.kind} ${
            shaking ? "produce-scatter__item--shaking" : ""
          }`.trim()}
          style={{ "--shake-index": index } as React.CSSProperties}
        >
          <img className="produce-scatter__image" src={item.src} alt="" width={item.width} height={item.height} />
        </span>
      ))}
    </div>
  );
}
