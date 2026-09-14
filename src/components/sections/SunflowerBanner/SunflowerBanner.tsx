import "./sunflower-banner.css";

export interface SunflowerSpin {
  direction: "cw" | "ccw";
  seconds: number;
}

export interface SunflowerBannerProps {
  src: string;
  spins: SunflowerSpin[];
  className?: string;
}

/** Pale-pink band of slowly rotating sunflowers. */
export function SunflowerBanner({ src, spins, className = "" }: SunflowerBannerProps) {
  return (
    <div className={`sunflower-banner ${className}`.trim()} aria-hidden="true">
      {spins.map((spin, index) => (
        <img
          key={index}
          className={`sunflower-banner__item sunflower-banner__item--${spin.direction}`}
          style={{ animationDuration: `${spin.seconds}s` }}
          src={src}
          alt=""
          width={180}
          height={180}
        />
      ))}
    </div>
  );
}
