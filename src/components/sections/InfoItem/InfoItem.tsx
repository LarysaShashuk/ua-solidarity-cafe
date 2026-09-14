import type { ReactNode } from "react";
import { MapPinIcon } from "@/components/ui/MapPinIcon/MapPinIcon";
import "./info-item.css";

export interface InfoItemProps {
  label: string;
  title: string;
  text: string;
  /** Icon shown before the label; defaults to the map pin. */
  icon?: ReactNode;
  className?: string;
}

/** Labelled fact (Where / When / What) used inside the visit-info card. */
export function InfoItem({ label, title, text, icon = <MapPinIcon />, className = "" }: InfoItemProps) {
  return (
    <div className={`info-item ${className}`.trim()}>
      <div className="info-item__label">
        <span className="info-item__icon">{icon}</span>
        <span className="info-item__label-text">{label}</span>
      </div>
      <div className="info-item__body">
        <p className="info-item__title">{title}</p>
        <p className="info-item__text">{text}</p>
      </div>
    </div>
  );
}
