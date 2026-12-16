import { useEffect, useRef, useState } from "react";
import { film } from "../../data/film";
import { useScrollVideo } from "../../hooks/useScrollVideo";
import { useStaticFilm } from "../../hooks/useStaticFilm";

export function ScrollVideo() {
  const staticFilm = useStaticFilm();
  const [nearby, setNearby] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const moving = !staticFilm && !failed;
  const chapter = useScrollVideo({
    enabled: moving && nearby,
    track,
    stage,
    video,
    chapters: film.chapters,
  });

  useEffect(() => {
    const element = track.current;
    if (!moving || nearby || !element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setNearby(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px 40px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [moving, nearby]);

  const caption = film.chapters[moving ? chapter : 0];

  return (
    <>
      <div className="film-track" data-moving={moving} ref={track}>
        <div className="film-stage" ref={stage}>
          <div className="film-frame">
            <img
              className="film-poster"
              src={film.poster}
              width="1280"
              height="720"
              alt="Caixa aberta com itens de estoque organizados em compartimentos azuis."
              loading="lazy"
              decoding="async"
            />
            {moving && nearby && (
              <video
                ref={video}
                className="film-video"
                data-ready={ready}
                src={film.src}
                poster={film.poster}
                width="1920"
                height="1080"
                preload="metadata"
                muted
                playsInline
                tabIndex={-1}
                aria-hidden="true"
                onLoadedData={() => setReady(true)}
                onError={() => {
                  setFailed(true);
                  setReady(false);
                }}
              />
            )}
          </div>
          <div className="film-readout">
            <div className="film-caption" key={caption.start}>
              <p className="film-caption-title">{caption.title}</p>
              <p>{caption.description}</p>
            </div>
            {moving && (
              <div className="film-indicator" aria-hidden="true">
                <span>
                  Role para avançar <b>↓</b>
                </span>
                <div className="film-progress">
                  <div />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <details className="film-transcript" open={!moving || undefined}>
        <summary>A história em quatro etapas</summary>
        <ol>
          {film.chapters.map(({ title, description }) => (
            <li key={title}>
              <strong>{title}</strong>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </details>
    </>
  );
}
