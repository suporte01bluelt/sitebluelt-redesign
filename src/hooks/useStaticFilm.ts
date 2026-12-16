import { useSyncExternalStore } from "react";

const preference =
  "(prefers-reduced-motion: reduce), (max-height: 35rem) and (orientation: landscape)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(preference);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export function useStaticFilm() {
  return useSyncExternalStore(
    subscribe,
    () =>
      window.matchMedia(preference).matches ||
      typeof window.ResizeObserver !== "function" ||
      typeof window.IntersectionObserver !== "function",
    () => false,
  );
}
