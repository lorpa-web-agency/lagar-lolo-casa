import { Button } from "./ui/button";
import { Star, ChevronDown } from "lucide-react";

const HERO_IMG =
  "https://customer-assets.emergentagent.com/job_f1f3bfc8-2e85-4b76-a4a9-84e00d6a2ef8/artifacts/ooarfj9g_fachada.jpg";

export default function Hero() {
  return (
    <section
      id="top"
      data-testid="hero-section"
      className="relative min-h-[100vh] w-full overflow-hidden flex items-center"
    >
      <div
        className="absolute inset-0 bg-center bg-cover scale-105"
        style={{ backgroundImage: `url(${HERO_IMG})` }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/70" aria-hidden="true" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-10 py-32 text-white">
        <div className="max-w-3xl fade-up">
          <span
            data-testid="hero-overline"
            className="inline-flex items-center gap-3 text-[11px] tracking-[0.34em] uppercase font-semibold text-[hsl(var(--gold))]"
          >
            <span className="block h-px w-10 bg-[hsl(var(--gold))]/80" />
            Hontanares de Eresma · Segovia
          </span>

          <h1
            data-testid="hero-title"
            className="font-serif-display text-5xl sm:text-6xl lg:text-7xl tracking-tight font-light mt-6 leading-[1.02]"
          >
            El lagar
            <br />
            <span className="italic text-[hsl(var(--gold))]">de Lolo</span>
          </h1>

          <p
            data-testid="hero-description"
            className="mt-7 text-base sm:text-lg text-white/85 max-w-xl leading-relaxed"
          >
            Una casa rural completa para 10 huéspedes, a 13 km de la Plaza Mayor de
            Segovia. Chimenea, terraza y la calidez del campo castellano.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4 fade-up delay-2">
            <Button
              asChild
              data-testid="hero-cta-reserve"
              className="rounded-sm bg-primary hover:bg-accent text-primary-foreground h-12 px-8 text-sm tracking-wider uppercase font-medium"
            >
              <a href="#reservar">Reservar estancia</a>
            </Button>
            <Button
              asChild
              variant="outline"
              data-testid="hero-cta-gallery"
              className="rounded-sm bg-transparent border-white/60 text-white hover:bg-white hover:text-foreground h-12 px-8 text-sm tracking-wider uppercase"
            >
              <a href="#galeria">Ver la casa</a>
            </Button>
          </div>

          <div className="mt-12 flex items-center gap-6 fade-up delay-3">
            <div className="flex items-center gap-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className="fill-[hsl(var(--gold))] text-[hsl(var(--gold))]" />
              ))}
              <span className="ml-1 text-sm font-medium" data-testid="hero-rating">4.9 · Excelente</span>
            </div>
            <span className="hidden sm:block h-4 w-px bg-white/30" />
            <span className="hidden sm:block text-sm text-white/70 tracking-wide">
              Casa completa · 5 dormitorios · 10 huéspedes
            </span>
          </div>
        </div>
      </div>

      <a
        href="#sobre-la-casa"
        aria-label="Bajar"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-white/70 hover:text-white transition-colors"
      >
        <ChevronDown size={28} className="animate-bounce" />
      </a>
    </section>
  );
}
