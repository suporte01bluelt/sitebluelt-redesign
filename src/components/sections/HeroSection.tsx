export function HeroSection() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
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
          <a className="button button-outline" href="#solucao">
            Veja como funciona <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
      <div className="site-container hero-bottom">
        <a href="#beneficios" className="hero-scroll">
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
