import { type PropsWithChildren, useEffect, useRef, useState } from "react";
import { operationsVideo } from "../../data/operations-video";
import { useScrollVideo } from "../../hooks/useScrollVideo";
import { useStaticVideo } from "../../hooks/useStaticVideo";

export function OperationsStory({ children }: PropsWithChildren) {
  const track = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [requested, setRequested] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const staticVideo = useStaticVideo();
  const showVideo = !staticVideo && requested && !failed;

  useScrollVideo(track, video, showVideo);

  useEffect(() => {
    const element = track.current;
    if (staticVideo || requested || !element) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      setRequested(true);
      observer.disconnect();
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [requested, staticVideo]);

  return (
    <div className="operations-story" ref={track}>
      <div className="operations-backdrop" aria-hidden="true">
        <div className="operations-frame">
          <img src={operationsVideo.poster} alt="" width="1440" height="810" />
          {showVideo && (
            <video
              ref={video}
              src={operationsVideo.src}
              poster={operationsVideo.poster}
              width="1280"
              height="720"
              preload="metadata"
              muted
              playsInline
              tabIndex={-1}
              data-ready={ready}
              onLoadedData={() => setReady(true)}
              onError={() => setFailed(true)}
            />
          )}
        </div>
      </div>
      {children}
    </div>
  );
}
