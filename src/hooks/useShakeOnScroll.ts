"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Returns `true` for a short burst whenever the window scrolls, then resets.
 * Components use it to add a `--shaking` modifier; the stagger between items
 * is handled in CSS via `--shake-index`.
 *
 * @param durationMs base animation length
 * @param itemCount  number of staggered items (adds 70ms per item)
 */
export function useShakeOnScroll(durationMs: number, itemCount: number): boolean {
  const [shaking, setShaking] = useState(false);
  const busy = useRef(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;

    const onScroll = () => {
      if (busy.current) return;
      busy.current = true;
      setShaking(true);
      timer = setTimeout(() => {
        setShaking(false);
        busy.current = false;
      }, durationMs + itemCount * 70);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (timer) clearTimeout(timer);
    };
  }, [durationMs, itemCount]);

  return shaking;
}
