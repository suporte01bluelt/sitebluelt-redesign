import { type RefObject, useEffect, useState } from "react";

interface ScrollVideoOptions {
  enabled: boolean;
  track: RefObject<HTMLDivElement>;
  stage: RefObject<HTMLDivElement>;
  video: RefObject<HTMLVideoElement>;
  chapters: readonly { start: number }[];
}

export function useScrollVideo({
  enabled,
  track,
  stage,
  video,
  chapters,
}: ScrollVideoOptions) {
  const [chapter, setChapter] = useState(0);

  useEffect(() => {
    const trackElement = track.current;
    const stageElement = stage.current;
    const mediaElement = video.current;
    if (!enabled || !trackElement || !stageElement || !mediaElement) return;

    let frame = 0;
    let activeChapter = -1;
    let stickyTop = 0;
    let distance = 1;
    let measured = false;

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    function update() {
      frame = 0;
      if (!trackElement || !stageElement || !mediaElement) return;

      const bounds = trackElement.getBoundingClientRect();
      if (!measured) {
        stickyTop = Number.parseFloat(getComputedStyle(stageElement).top) || 0;
        distance = Math.max(1, bounds.height - stageElement.offsetHeight);
        measured = true;
      }
      const progress = Math.min(
        1,
        Math.max(0, (stickyTop - bounds.top) / distance),
      );
      const nextChapter = Math.max(
        0,
        chapters.findIndex(
          ({ start }, index) =>
            progress >= start &&
            progress < (chapters[index + 1]?.start ?? Number.POSITIVE_INFINITY),
        ),
      );

      stageElement.style.setProperty("--film-progress", progress.toFixed(4));
      if (nextChapter !== activeChapter) {
        activeChapter = nextChapter;
        setChapter(nextChapter);
      }

      const { duration, currentTime, seeking, readyState } = mediaElement;
      if (
        seeking ||
        readyState < 1 ||
        !Number.isFinite(duration) ||
        duration <= 0
      )
        return;

      const target = Math.min(
        duration * progress,
        Math.max(0, duration - 0.04),
      );
      if (
        Math.abs(currentTime - target) >= 0.025 ||
        (target === 0 && currentTime > 0)
      ) {
        mediaElement.currentTime = target;
      }
    }

    const measure = () => {
      measured = false;
      schedule();
    };
    const resize = new ResizeObserver(measure);
    resize.observe(trackElement);
    resize.observe(stageElement);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    mediaElement.addEventListener("loadedmetadata", measure);
    mediaElement.addEventListener("seeked", schedule);
    schedule();

    return () => {
      window.cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      mediaElement.removeEventListener("loadedmetadata", measure);
      mediaElement.removeEventListener("seeked", schedule);
      stageElement.style.removeProperty("--film-progress");
    };
  }, [chapters, enabled, stage, track, video]);

  return chapter;
}
