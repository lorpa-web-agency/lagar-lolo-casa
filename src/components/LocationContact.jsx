import { MapPin, Phone, Mail } from "lucide-react";

export default function LocationContact() {
  return (
    <section
      id="ubicacion"
      data-testid="location-section"
      className="relative bg-secondary py-24 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-14">
          <span className="text-[11px] tracking-[0.32em] uppercase font-semibold text-accent">
            Ubicación
          </span>
          <h2 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl tracking-tight font-light mt-5 leading-[1.05]">
            A 13 km de la
            <br />
            <span className="italic text-primary">Plaza Mayor</span>
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            En Hontanares de Eresma, un pueblo tranquilo a las puertas de Segovia.
            Perfecto para combinar campo y patrimonio histórico.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 relative h-[440px] lg:h-[520px] overflow-hidden border border-border/60 bg-background">
            <iframe
              data-testid="google-map"
              title="Ubicación El lagar de Lolo"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3011.983743758962!2d-4.2028801!3d40.981836799999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd413be7ca255a0d%3A0xde5a62d08dada844!2sEl%20Lagar%20de%20Lolo!5e0!3m2!1ses!2sve!4v1778360655098!5m2!1ses!2sve"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="lg:col-span-4 bg-foreground text-background p-10 flex flex-col justify-between">
            <div>
              <span className="text-[11px] tracking-[0.32em] uppercase font-semibold text-[hsl(var(--gold))]">
                Contacto
              </span>
              <h3 className="font-serif-display text-3xl mt-4 leading-tight">
                Hablemos de
                <br />
                <span className="italic text-[hsl(var(--gold))]">tu visita</span>
              </h3>
            </div>

            <div className="mt-10 space-y-6">
              <ContactRow icon={MapPin} label="Dirección" testid="contact-address">
                C. del Sol, 20<br />
                40490 Hontanares de Eresma<br />
                Segovia, España
              </ContactRow>
              <ContactRow icon={Phone} label="Teléfono" testid="contact-phone">
                <a href="tel:+34666479554" className="hover:text-[hsl(var(--gold))] transition-colors">
                  +34 666 479 554
                </a>
              </ContactRow>
              <ContactRow icon={Mail} label="Email" testid="contact-email">
                <a href="mailto:reservas@ellagardelolo.es" className="hover:text-[hsl(var(--gold))] transition-colors">
                  reservas@ellagardelolo.es
                </a>
              </ContactRow>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactRow({ icon: Icon, label, children, testid }) {
  return (
    <div data-testid={testid} className="flex items-start gap-4 pb-6 border-b border-background/15 last:border-0 last:pb-0">
      <span className="w-10 h-10 flex-shrink-0 flex items-center justify-center border border-background/30 rounded-sm">
        <Icon size={16} strokeWidth={1.5} />
      </span>
      <div>
        <div className="text-[10px] tracking-[0.3em] uppercase opacity-70 mb-1">{label}</div>
        <div className="text-[15px] leading-relaxed">{children}</div>
      </div>
    </div>
  );
}
