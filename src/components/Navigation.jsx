import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#sobre-la-casa", label: "Sobre la casa" },
  { href: "#galeria", label: "Galería" },
  { href: "#comodidades", label: "Comodidades" },
  { href: "#opiniones", label: "Opiniones" },
  { href: "#ubicacion", label: "Ubicación" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="site-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/85 backdrop-blur-md border-b border-border/60"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
        <a
          href="#top"
          data-testid="brand-link"
          className={`flex flex-col leading-tight transition-colors ${
            scrolled ? "text-foreground" : "text-white"
          }`}
        >
          <span className="text-[10px] tracking-[0.32em] uppercase opacity-80">
            Hontanares de Eresma · Segovia
          </span>
          <span className="font-serif-display text-2xl tracking-tight">
            El lagar de Lolo
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-testid={`nav-link-${l.href.replace("#", "")}`}
              className={`text-sm tracking-wide transition-colors ${
                scrolled
                  ? "text-foreground/80 hover:text-primary"
                  : "text-white/90 hover:text-white"
              }`}
            >
              {l.label}
            </a>
          ))}
          <Button
            asChild
            data-testid="nav-cta-reserve"
            className="rounded-sm bg-primary hover:bg-accent text-primary-foreground font-medium tracking-wide px-5 h-10"
          >
            <a href="#reservar">Reservar</a>
          </Button>
        </nav>

        <button
          aria-label="Abrir menú"
          data-testid="nav-mobile-toggle"
          onClick={() => setOpen((o) => !o)}
          className={`lg:hidden p-2 ${scrolled ? "text-foreground" : "text-white"}`}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div
          data-testid="nav-mobile-panel"
          className="lg:hidden bg-background/95 backdrop-blur-md border-t border-border/60"
        >
          <div className="px-6 py-6 flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-foreground/80 hover:text-primary text-base"
              >
                {l.label}
              </a>
            ))}
            <Button
              asChild
              data-testid="nav-mobile-cta"
              className="rounded-sm bg-primary hover:bg-accent text-primary-foreground w-full mt-2"
            >
              <a href="#reservar" onClick={() => setOpen(false)}>
                Reservar
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
