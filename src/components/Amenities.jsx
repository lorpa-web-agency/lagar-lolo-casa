import {
  Wifi,
  Flame,
  Thermometer,
  ChefHat,
  Microwave,
  CookingPot,
  Cigarette,
  Tv,
  WashingMachine,
  Car,
  Baby,
  CircleDot,
} from "lucide-react";

const amenities = [
  { icon: Wifi, label: "Wi-Fi gratuito" },
  { icon: Flame, label: "Chimenea" },
  { icon: Thermometer, label: "Calefacción" },
  { icon: ChefHat, label: "Cocina equipada" },
  { icon: Microwave, label: "Microondas" },
  { icon: CookingPot, label: "Horno" },
  { icon: Tv, label: "TV por cable" },
  { icon: WashingMachine, label: "Lavadora" },
  { icon: Car, label: "Estacionamiento gratuito" },
  { icon: Baby, label: "Apto para niños · cuna" },
  { icon: Cigarette, label: "Libre de humo" },
  { icon: CircleDot, label: "Terraza y balcón" },
];

export default function Amenities() {
  return (
    <section
      id="comodidades"
      data-testid="amenities-section"
      className="relative bg-background py-24 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl">
          <span className="text-[11px] tracking-[0.32em] uppercase font-semibold text-accent">
            Comodidades
          </span>
          <h2 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl tracking-tight font-light mt-5 leading-[1.05]">
            Todo lo necesario,
            <br />
            <span className="italic text-primary">y un poco más</span>
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            Doce detalles pensados para que te sientas como en casa, desde la
            chimenea encendida hasta la cocina lista para cocinar.
          </p>
        </div>

        <ul
          data-testid="amenities-grid"
          className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-2"
        >
          {amenities.map(({ icon: Icon, label }, idx) => (
            <li
              key={label}
              data-testid={`amenity-${idx}`}
              className="flex items-center gap-5 py-5 border-b border-border/60 group"
            >
              <span className="w-12 h-12 flex items-center justify-center bg-secondary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-500 text-primary">
                <Icon size={20} strokeWidth={1.5} />
              </span>
              <span className="text-foreground/90 text-[15px] tracking-wide">
                {label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
