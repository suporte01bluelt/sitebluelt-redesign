import { film } from "../../data/film";

export function HeroSection() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero-art" aria-hidden="true">
        <img src={film.heroImage} alt="" width="1440" height="810" />
      </div>
      <div className="hero-grid" aria-hidden="true" />
      <div className="site-container hero-content">
        <p className="section-label">Tecnologia para operações</p>
        <h1 id="hero-title">
          Da operação
          <br /> à <em>decisão.</em>
        </h1>
        <p className="hero-intro">
          A Bluelt desenvolve soluções para planejar compras, gerir estoques e
          usar dados nas decisões do dia a dia.
        </p>
        <div className="action-group">
          <a className="button button-primary" href="#services">
            Conheça as soluções <span aria-hidden="true">↗</span>
          </a>
          <a className="button button-outline" href="#filme">
            Explore o filme <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
      <div className="site-container hero-bottom">
        <a href="#filme" className="hero-scroll">
          <span aria-hidden="true">↓</span> Role para explorar
        </a>
        <p>
          Compras <span aria-hidden="true">/</span> Estoque{" "}
          <span aria-hidden="true">/</span> Inteligência de dados
        </p>
      </div>
    </section>
  );
}
