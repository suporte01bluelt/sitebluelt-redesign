import { ScrollVideo } from "../animations/ScrollVideo";

export function CinematicSection() {
  return (
    <section
      id="filme"
      className="cinematic section-space"
      aria-labelledby="film-title"
    >
      <div className="site-container">
        <div className="section-intro film-intro">
          <div>
            <p className="section-label">Filme institucional</p>
            <h2 id="film-title">
              O caminho dos dados<span className="accent">.</span>
            </h2>
          </div>
          <a className="text-link" href="#services">
            Ir para as soluções <span aria-hidden="true">↗</span>
          </a>
        </div>
        <ScrollVideo />
      </div>
    </section>
  );
}
