export default function Footer() {
  return (
    <footer
      data-testid="site-footer"
      className="bg-background border-t border-border/60"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 grid md:grid-cols-3 gap-10 items-start">
        <div>
          <div className="text-[10px] tracking-[0.32em] uppercase text-accent">
            Hontanares de Eresma · Segovia
          </div>
          <div className="font-serif-display text-3xl mt-2">
            El lagar de Lolo
          </div>
          <p className="mt-3 text-sm text-muted-foreground max-w-xs leading-relaxed">
            Casa rural completa para 10 huéspedes con chimenea, terraza y la
            tranquilidad del campo castellano.
          </p>
        </div>

        <div>
          <div className="text-[10px] tracking-[0.32em] uppercase text-muted-foreground mb-4">
            Navegación
          </div>
          <ul className="space-y-2 text-sm">
            {[
              { href: "#sobre-la-casa", label: "Sobre la casa" },
              { href: "#galeria", label: "Galería" },
              { href: "#comodidades", label: "Comodidades" },
              { href: "#opiniones", label: "Opiniones" },
              { href: "#reservar", label: "Reservar" },
              { href: "#ubicacion", label: "Ubicación" },
            ].map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-foreground/80 hover:text-primary transition-colors"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="text-[10px] tracking-[0.32em] uppercase text-muted-foreground mb-4">
            Contacto
          </div>
          <ul className="space-y-2 text-sm text-foreground/80">
            <li>C. del Sol, 20 · 40490</li>
            <li>Hontanares de Eresma, Segovia</li>
            <li>
              <a href="tel:+34666479554" className="hover:text-primary">
                +34 666 479 554
              </a>
            </li>
            <li>
              <a href="mailto:reservas@ellagardelolo.es" className="hover:text-primary">
                reservas@ellagardelolo.es
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border/60">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col sm:flex-row justify-between gap-2 text-xs text-muted-foreground tracking-wide">
          <span>© {new Date().getFullYear()} El lagar de Lolo · Todos los derechos reservados</span>
          <span className="italic font-serif-display">Hecho con cariño en Segovia</span>
        </div>
      </div>
    </footer>
  );
}
