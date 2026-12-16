import { useSyncExternalStore } from "react";

const preference = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(preference);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export function useStaticVideo() {
  return useSyncExternalStore(
    subscribe,
    () =>
      window.matchMedia(preference).matches ||
      typeof window.IntersectionObserver !== "function",
    () => false,
  );
}
