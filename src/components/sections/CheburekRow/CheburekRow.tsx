"use client";

import { Cheburek } from "@/components/brand/Cheburek/Cheburek";
import { useShakeOnScroll } from "@/hooks/useShakeOnScroll";
import "./cheburek-row.css";

export interface CheburekRowProps {
  /** Rotation of each cheburek, left to right. Length sets how many are drawn. */
  rotations?: number[];
  className?: string;
}

const DEFAULT_ROTATIONS = [0, 75.334, -27.358, 178.76, 0, 0];

/** Evenly spaced row of chebureky that wobble on hover and on scroll. */
export function CheburekRow({ rotations = DEFAULT_ROTATIONS, className = "" }: CheburekRowProps) {
  const shaking = useShakeOnScroll(760, rotations.length);

  return (
    <div className={`cheburek-row ${className}`.trim()} aria-hidden="true">
      {rotations.map((rotate, index) => (
        <span
          key={index}
          className={`cheburek-row__item ${shaking ? "cheburek-row__item--shaking" : ""}`.trim()}
          style={{ "--shake-index": index } as React.CSSProperties}
        >
          <Cheburek rotate={rotate} />
        </span>
      ))}
    </div>
  );
}
