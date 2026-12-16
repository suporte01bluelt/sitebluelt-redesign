import { useEffect, useRef, useState } from "react";
import { navigation, site } from "../../config/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 16);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onPointer = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !header.current?.contains(event.target)
      )
        setOpen(false);
    };
    const onEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const onNavigate = (event: MouseEvent) => {
      if (event.target instanceof Element && event.target.closest("a[href]"))
        setOpen(false);
    };
    const headerElement = header.current;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false);
    };

    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onEscape);
    headerElement?.addEventListener("click", onNavigate);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onEscape);
      headerElement?.removeEventListener("click", onNavigate);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [open]);

  return (
    <header
      className="site-header"
      data-scrolled={scrolled}
      data-open={open}
      ref={header}
    >
      <div className="site-container header-inner">
        <a className="brand" href="#home" aria-label="Bluelt, início">
          <img src={site.logo} alt="Bluelt" width="120" height="40" />
        </a>
        <nav
          id="site-navigation"
          className="header-nav"
          aria-label="Navegação principal"
          data-open={open}
        >
          {navigation.map(({ href, label }) => (
            <a href={href} key={href}>
              {label}
            </a>
          ))}
          <a href={site.support} target="_blank" rel="noreferrer">
            Suporte
          </a>
          <a className="button button-primary mobile-contact" href="#contact">
            Fale com a Bluelt <span aria-hidden="true">↗</span>
          </a>
        </nav>
        <a className="button button-outline header-contact" href="#contact">
          Fale com a Bluelt <span aria-hidden="true">↗</span>
        </a>
        <button
          ref={toggle}
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="site-navigation"
          onClick={() => setOpen(!open)}
        >
          <span>{open ? "Fechar" : "Menu"}</span>
          <span className="menu-icon" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
