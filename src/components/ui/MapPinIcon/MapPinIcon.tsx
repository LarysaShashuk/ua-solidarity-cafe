import "./map-pin-icon.css";

/** 14px location pin used as the label icon in info cards. */
export function MapPinIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`map-pin-icon ${className}`.trim()}
      viewBox="0 0 14 14"
      aria-hidden="true"
      focusable="false"
      fill="none"
    >
      <path
        d="M7 13s4.5-3.9 4.5-7.5A4.5 4.5 0 0 0 2.5 5.5C2.5 9.1 7 13 7 13Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="7" cy="5.5" r="1.6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
