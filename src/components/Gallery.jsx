import { useState, useEffect, useCallback } from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "./ui/dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const IMAGES = [
  {
    url: "https://customer-assets.emergentagent.com/job_f1f3bfc8-2e85-4b76-a4a9-84e00d6a2ef8/artifacts/rgzq0lgs_dormitorio1.jpg",
    alt: "Dormitorio principal con cabecero de hierro forjado",
    caption: "Dormitorio principal",
  },
  {
    url: "https://customer-assets.emergentagent.com/job_f1f3bfc8-2e85-4b76-a4a9-84e00d6a2ef8/artifacts/3sg97n94_ba%C3%B1o.jpg",
    alt: "Baño con doble lavabo y mobiliario de madera",
    caption: "Baño principal",
  },
  {
    url: "https://customer-assets.emergentagent.com/job_f1f3bfc8-2e85-4b76-a4a9-84e00d6a2ef8/artifacts/xst9kvz0_dormitorio2.jpg",
    alt: "Dormitorio en la buhardilla con vigas de madera",
    caption: "Buhardilla",
  },
  {
    url: "https://customer-assets.emergentagent.com/job_f1f3bfc8-2e85-4b76-a4a9-84e00d6a2ef8/artifacts/jbh8jmxq_dormitorio3.webp",
    alt: "Dormitorio rosa con balcón a la calle",
    caption: "Dormitorio con balcón",
  },
  {
    url: "https://customer-assets.emergentagent.com/job_f1f3bfc8-2e85-4b76-a4a9-84e00d6a2ef8/artifacts/ooarfj9g_fachada.jpg",
    alt: "Fachada de la casa El lagar de Lolo",
    caption: "Fachada principal",
  },
];

export default function Gallery() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const close = () => setOpen(false);
  const prev = useCallback(() => setIndex((i) => (i - 1 + IMAGES.length) % IMAGES.length), []);
  const next = useCallback(() => setIndex((i) => (i + 1) % IMAGES.length), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, prev, next]);

  const openAt = (i) => {
    setIndex(i);
    setOpen(true);
  };

  return (
    <section
      id="galeria"
      data-testid="gallery-section"
      className="relative bg-secondary py-24 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div>
            <span className="text-[11px] tracking-[0.32em] uppercase font-semibold text-accent">
              Galería
            </span>
            <h2 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl tracking-tight font-light mt-5 leading-[1.05]">
              Cada rincón
              <br />
              <span className="italic text-primary">cuenta una historia</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md text-[15px] leading-relaxed">
            Texturas auténticas, mobiliario tradicional y la luz tibia del campo
            castellano. Pulsa cualquier imagen para verla en grande.
          </p>
        </div>

        {/* Bento / Tetris grid */}
        <div className="grid grid-cols-12 gap-3 sm:gap-4 auto-rows-[120px] sm:auto-rows-[160px] lg:auto-rows-[180px]">
          <button
            data-testid="gallery-item-0"
            onClick={() => openAt(0)}
            className="col-span-12 sm:col-span-7 row-span-3 relative overflow-hidden group rounded-sm"
          >
            <img
              src={IMAGES[0].url}
              alt={IMAGES[0].alt}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover gallery-img"
            />
            <Caption text={IMAGES[0].caption} />
          </button>

          <button
            data-testid="gallery-item-1"
            onClick={() => openAt(1)}
            className="col-span-6 sm:col-span-5 row-span-2 relative overflow-hidden group rounded-sm"
          >
            <img
              src={IMAGES[1].url}
              alt={IMAGES[1].alt}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover gallery-img"
            />
            <Caption text={IMAGES[1].caption} />
          </button>

          <button
            data-testid="gallery-item-2"
            onClick={() => openAt(2)}
            className="col-span-6 sm:col-span-5 row-span-2 relative overflow-hidden group rounded-sm"
          >
            <img
              src={IMAGES[2].url}
              alt={IMAGES[2].alt}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover gallery-img"
            />
            <Caption text={IMAGES[2].caption} />
          </button>

          <button
            data-testid="gallery-item-3"
            onClick={() => openAt(3)}
            className="col-span-6 sm:col-span-4 row-span-2 relative overflow-hidden group rounded-sm"
          >
            <img
              src={IMAGES[3].url}
              alt={IMAGES[3].alt}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover gallery-img"
            />
            <Caption text={IMAGES[3].caption} />
          </button>

          <button
            data-testid="gallery-item-4"
            onClick={() => openAt(4)}
            className="col-span-6 sm:col-span-8 row-span-2 relative overflow-hidden group rounded-sm"
          >
            <img
              src={IMAGES[4].url}
              alt={IMAGES[4].alt}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover gallery-img"
            />
            <Caption text={IMAGES[4].caption} />
          </button>
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          data-testid="lightbox-dialog"
          className="max-w-6xl w-[95vw] p-0 bg-background border-border/60"
        >
          <DialogTitle className="sr-only">{IMAGES[index].caption}</DialogTitle>
          <DialogDescription className="sr-only">{IMAGES[index].alt}</DialogDescription>
          <div className="relative aspect-[4/3] sm:aspect-[16/10] bg-foreground/95">
            <img
              src={IMAGES[index].url}
              alt={IMAGES[index].alt}
              className="absolute inset-0 w-full h-full object-contain"
            />
            <button
              onClick={close}
              data-testid="lightbox-close"
              aria-label="Cerrar"
              className="absolute top-3 right-3 bg-background/80 hover:bg-background text-foreground p-2 rounded-sm"
            >
              <X size={18} />
            </button>
            <button
              onClick={prev}
              data-testid="lightbox-prev"
              aria-label="Anterior"
              className="absolute left-3 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background text-foreground p-2 rounded-sm"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              onClick={next}
              data-testid="lightbox-next"
              aria-label="Siguiente"
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background text-foreground p-2 rounded-sm"
            >
              <ChevronRight size={22} />
            </button>
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent text-white">
              <div className="font-serif-display text-xl">{IMAGES[index].caption}</div>
              <div className="text-xs tracking-[0.2em] uppercase opacity-70">
                {index + 1} / {IMAGES.length}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}

function Caption({ text }) {
  return (
    <>
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/0 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
      <div className="absolute bottom-3 left-4 right-4 text-left">
        <span className="font-serif-display text-white text-lg sm:text-xl">{text}</span>
      </div>
    </>
  );
}
