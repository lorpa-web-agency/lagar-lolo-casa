import { Users, BedDouble, Bath, DoorOpen } from "lucide-react";

const stats = [
  { icon: Users, value: "10", label: "Huéspedes", testid: "stat-guests" },
  { icon: DoorOpen, value: "5", label: "Dormitorios", testid: "stat-bedrooms" },
  { icon: Bath, value: "3", label: "Baños", testid: "stat-bathrooms" },
  { icon: BedDouble, value: "5", label: "Camas", testid: "stat-beds" },
];

export default function About() {
  return (
    <section
      id="sobre-la-casa"
      data-testid="about-section"
      className="relative bg-background py-24 lg:py-32 grain-texture"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-12 lg:gap-20">
        <div className="lg:col-span-5">
          <span className="text-[11px] tracking-[0.32em] uppercase font-semibold text-accent">
            La casa
          </span>
          <h2 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl tracking-tight font-light mt-5 leading-[1.05]">
            Una casa con
            <br />
            <span className="italic text-primary">alma castellana</span>
          </h2>
          <div className="mt-8 divider-ornament">
            <span className="font-serif-display italic text-lg">por Lolo</span>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6 text-muted-foreground text-[17px] leading-relaxed">
          <p data-testid="about-paragraph-1">
            <span className="font-serif-display text-3xl text-foreground float-left mr-3 mt-1 leading-none">E</span>
            l lagar de Lolo se encuentra en Hontanares de Eresma, a 13 km de la
            Plaza Mayor de Segovia. Una casa o chalet completo con terraza, balcón
            y la cordialidad de un mostrador de información turística para que
            descubras la región a tu ritmo.
          </p>
          <p data-testid="about-paragraph-2">
            Vivirás una experiencia especial junto a la <em className="text-foreground">chimenea</em>,
            con entrada privada, una amplia sala de estar y cocina totalmente
            equipada. La unidad dispone de 5 dormitorios y 3 baños con bañera y
            ducha, además de TV de pantalla plana, lavadora y cafetera.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-border/60 mt-12 border border-border/60">
            {stats.map(({ icon: Icon, value, label, testid }) => (
              <div
                key={label}
                data-testid={testid}
                className="bg-background p-6 sm:p-8 flex flex-col gap-3 hover:bg-secondary transition-colors duration-500"
              >
                <Icon size={22} className="text-primary" strokeWidth={1.4} />
                <div>
                  <div className="font-serif-display text-4xl text-foreground">
                    {value}
                  </div>
                  <div className="text-xs tracking-[0.2em] uppercase text-muted-foreground mt-1">
                    {label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
