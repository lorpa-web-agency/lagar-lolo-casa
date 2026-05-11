import { Star, Clock, LogIn, LogOut } from "lucide-react";

export default function ReviewsPolicies() {
  return (
    <section
      id="opiniones"
      data-testid="reviews-section"
      className="relative bg-secondary py-24 lg:py-32 grain-texture"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-12 lg:gap-20">
        {/* Reviews */}
        <div className="border border-border/60 bg-background p-10 sm:p-14 flex flex-col justify-between min-h-[360px]">
          <div>
            <span className="text-[11px] tracking-[0.32em] uppercase font-semibold text-accent">
              Opiniones
            </span>
            <div className="mt-8 flex items-baseline gap-4">
              <span
                data-testid="reviews-score"
                className="font-serif-display text-7xl sm:text-8xl text-foreground leading-none"
              >
                4.9
              </span>
              <span className="font-serif-display italic text-2xl text-primary">
                Excelente
              </span>
            </div>
            <div className="mt-4 flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  className="fill-[hsl(var(--gold))] text-[hsl(var(--gold))]"
                />
              ))}
            </div>
          </div>

          <blockquote className="mt-10 text-muted-foreground italic leading-relaxed text-[17px] font-serif-display">
            "Una casa con encanto, perfecta para una escapada en familia. La chimenea
            y la cocina equipada nos hicieron sentir como en casa."
            <footer className="mt-4 not-italic text-[11px] tracking-[0.3em] uppercase text-foreground/70 font-sans">
              — Huéspedes recientes
            </footer>
          </blockquote>
        </div>

        {/* Policies */}
        <div
          id="politicas"
          data-testid="policies-card"
          className="bg-foreground text-background p-10 sm:p-14 flex flex-col justify-between min-h-[360px]"
        >
          <div>
            <span className="text-[11px] tracking-[0.32em] uppercase font-semibold text-[hsl(var(--gold))]">
              Políticas
            </span>
            <h3 className="font-serif-display text-4xl sm:text-5xl mt-5 leading-tight font-light">
              Tu llegada,
              <br />
              <span className="italic text-[hsl(var(--gold))]">sin prisas</span>
            </h3>
          </div>

          <div className="mt-12 space-y-6">
            <div className="flex items-center gap-5 pb-6 border-b border-background/15">
              <span className="w-12 h-12 flex items-center justify-center border border-background/30 rounded-sm">
                <LogIn size={20} strokeWidth={1.4} />
              </span>
              <div>
                <div className="text-[11px] tracking-[0.3em] uppercase opacity-70">
                  Check-in
                </div>
                <div className="font-serif-display text-2xl mt-1" data-testid="policy-checkin">
                  A partir de las 14:00 h
                </div>
              </div>
            </div>
            <div className="flex items-center gap-5">
              <span className="w-12 h-12 flex items-center justify-center border border-background/30 rounded-sm">
                <LogOut size={20} strokeWidth={1.4} />
              </span>
              <div>
                <div className="text-[11px] tracking-[0.3em] uppercase opacity-70">
                  Check-out
                </div>
                <div className="font-serif-display text-2xl mt-1" data-testid="policy-checkout">
                  Hasta las 11:00 h
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 flex items-center gap-2 text-xs tracking-wide opacity-70">
            <Clock size={14} /> Casa completa · sin compartir con otros huéspedes
          </div>
        </div>
      </div>
    </section>
  );
}
