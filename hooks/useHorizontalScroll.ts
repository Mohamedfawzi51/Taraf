"use client";

import { useEffect, useRef } from "react";

export function useHorizontalScroll<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const handleWheel = (evt: WheelEvent) => {
      if (evt.deltaY === 0) return;
      evt.preventDefault();
      container.scrollLeft += evt.deltaY;
    };

    container.addEventListener("wheel", handleWheel, { passive: false });
    return () => container.removeEventListener("wheel", handleWheel);
  }, []);

  return ref;
}
