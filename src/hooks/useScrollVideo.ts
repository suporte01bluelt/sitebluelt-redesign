import { type RefObject, useEffect } from "react";

export function useScrollVideo(
  track: RefObject<HTMLDivElement>,
  video: RefObject<HTMLVideoElement>,
  enabled: boolean,
) {
  useEffect(() => {
    const trackElement = track.current;
    const mediaElement = video.current;
    if (!enabled || !trackElement || !mediaElement) return;

    const closingSection = trackElement.lastElementChild;
    let frame = 0;
    let lastTarget: number | undefined;
    const update = () => {
      frame = 0;
      const { top, height, bottom } = trackElement.getBoundingClientRect();
      const { duration, currentTime, seeking, readyState } = mediaElement;
      if (
        bottom <= 0 ||
        seeking ||
        readyState < 1 ||
        !Number.isFinite(duration) ||
        duration <= 0
      )
        return;

      const viewportHeight = mediaElement.clientHeight;
      const finalFrameHold = Math.min(
        viewportHeight,
        closingSection?.clientHeight ?? viewportHeight,
      );
      const scrollDistance = Math.max(1, height - finalFrameHold);
      const progress = Math.min(1, Math.max(0, -top / scrollDistance));
      const lastFrame = Math.max(0, duration - 0.01);
      const target = Math.min(duration * progress, lastFrame);
      const difference = Math.abs(currentTime - target);
      if (
        target !== lastTarget &&
        (difference >= 0.025 ||
          (difference > 0 && (target === 0 || target === lastFrame)))
      ) {
        mediaElement.currentTime = target;
        lastTarget = target;
      }
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const resize =
      typeof ResizeObserver === "function"
        ? new ResizeObserver(schedule)
        : null;
    resize?.observe(trackElement);
    resize?.observe(mediaElement);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    mediaElement.addEventListener("loadedmetadata", schedule);
    mediaElement.addEventListener("seeked", schedule);
    schedule();

    return () => {
      window.cancelAnimationFrame(frame);
      resize?.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      mediaElement.removeEventListener("loadedmetadata", schedule);
      mediaElement.removeEventListener("seeked", schedule);
    };
  }, [enabled, track, video]);
}
