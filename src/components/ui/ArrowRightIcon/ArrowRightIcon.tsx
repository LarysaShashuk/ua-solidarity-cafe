import "./arrow-right-icon.css";

/** 10px arrow used inside primary buttons. Fill follows `currentColor`. */
export function ArrowRightIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`arrow-right-icon ${className}`.trim()}
      viewBox="0 0 16 16"
      aria-hidden="true"
      focusable="false"
      fill="none"
    >
      <path
        d="M3 8h9.5M8.5 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
