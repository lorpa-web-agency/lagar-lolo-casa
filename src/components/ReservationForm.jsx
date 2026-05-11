import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Loader2, Send } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const today = () => new Date().toISOString().slice(0, 10);
const tomorrow = () => {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
};

const initialState = {
  name: "",
  email: "",
  phone: "",
  check_in: "",
  check_out: "",
  guests: "2",
  message: "",
};

export default function ReservationForm() {
  const [form, setForm] = useState(initialState);
  const [submitting, setSubmitting] = useState(false);

  const update = (field) => (e) => {
    const value = e?.target ? e.target.value : e;
    setForm((f) => ({ ...f, [field]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.check_in || !form.check_out) {
      toast.error("Por favor completa los campos obligatorios.");
      return;
    }
    if (new Date(form.check_out) <= new Date(form.check_in)) {
      toast.error("La fecha de salida debe ser posterior a la entrada.");
      return;
    }
    setSubmitting(true);
    try {
      const payload = { ...form, guests: parseInt(form.guests, 10) };
      const { data } = await axios.post(`${API}/reservations`, payload);
      toast.success("¡Solicitud enviada! Te contactaremos para confirmar.", {
        description: `Referencia: ${data.id.slice(0, 8).toUpperCase()}`,
      });
      setForm(initialState);
    } catch (err) {
      const detail = err?.response?.data?.detail || "Inténtalo de nuevo en unos minutos.";
      toast.error("No pudimos enviar tu solicitud", { description: String(detail) });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="reservar"
      data-testid="reservation-section"
      className="relative bg-background py-24 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-12 lg:gap-20">
        <div className="lg:col-span-5">
          <span className="text-[11px] tracking-[0.32em] uppercase font-semibold text-accent">
            Reservar
          </span>
          <h2 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl tracking-tight font-light mt-5 leading-[1.05]">
            Solicita tu
            <br />
            <span className="italic text-primary">estancia</span>
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed max-w-md">
            Cuéntanos las fechas y el número de huéspedes. Te responderemos en
            menos de 24 horas con la disponibilidad y los detalles de la reserva.
          </p>

          <div className="mt-10 space-y-1 text-sm text-muted-foreground">
            <div className="flex justify-between border-b border-border/50 py-3">
              <span className="tracking-wide">Casa completa</span>
              <span className="text-foreground">Sí</span>
            </div>
            <div className="flex justify-between border-b border-border/50 py-3">
              <span className="tracking-wide">Capacidad</span>
              <span className="text-foreground">Hasta 10 huéspedes</span>
            </div>
            <div className="flex justify-between border-b border-border/50 py-3">
              <span className="tracking-wide">Check-in / Check-out</span>
              <span className="text-foreground">14:00 / 11:00</span>
            </div>
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          data-testid="reservation-form"
          className="lg:col-span-7 bg-secondary border border-border/60 p-8 sm:p-12"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Field label="Nombre completo *" htmlFor="name">
              <Input
                id="name"
                name="name"
                data-testid="form-name"
                value={form.name}
                onChange={update("name")}
                placeholder="Ana García"
                required
                className="bg-background border-border/60 rounded-sm h-12"
              />
            </Field>
            <Field label="Email *" htmlFor="email">
              <Input
                id="email"
                name="email"
                type="email"
                data-testid="form-email"
                value={form.email}
                onChange={update("email")}
                placeholder="ana@ejemplo.com"
                required
                className="bg-background border-border/60 rounded-sm h-12"
              />
            </Field>
            <Field label="Teléfono *" htmlFor="phone">
              <Input
                id="phone"
                name="phone"
                data-testid="form-phone"
                value={form.phone}
                onChange={update("phone")}
                placeholder="+34 600 000 000"
                required
                className="bg-background border-border/60 rounded-sm h-12"
              />
            </Field>
            <Field label="Huéspedes *" htmlFor="guests">
              <Select value={form.guests} onValueChange={update("guests")}>
                <SelectTrigger
                  id="guests"
                  data-testid="form-guests"
                  className="bg-background border-border/60 rounded-sm h-12"
                >
                  <SelectValue placeholder="Selecciona" />
                </SelectTrigger>
                <SelectContent>
                  {[...Array(10)].map((_, i) => (
                    <SelectItem key={i + 1} value={String(i + 1)}>
                      {i + 1} {i === 0 ? "huésped" : "huéspedes"}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field label="Llegada *" htmlFor="check_in">
              <Input
                id="check_in"
                name="check_in"
                type="date"
                min={today()}
                data-testid="form-check-in"
                value={form.check_in}
                onChange={update("check_in")}
                required
                className="bg-background border-border/60 rounded-sm h-12"
              />
            </Field>
            <Field label="Salida *" htmlFor="check_out">
              <Input
                id="check_out"
                name="check_out"
                type="date"
                min={form.check_in || tomorrow()}
                data-testid="form-check-out"
                value={form.check_out}
                onChange={update("check_out")}
                required
                className="bg-background border-border/60 rounded-sm h-12"
              />
            </Field>
          </div>

          <div className="mt-6">
            <Field label="Mensaje (opcional)" htmlFor="message">
              <Textarea
                id="message"
                name="message"
                rows={4}
                data-testid="form-message"
                value={form.message}
                onChange={update("message")}
                placeholder="Cuéntanos cualquier detalle de tu visita..."
                className="bg-background border-border/60 rounded-sm resize-none"
              />
            </Field>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-xs text-muted-foreground tracking-wide">
              Tu solicitud no genera cargo. Confirmamos disponibilidad por email.
            </p>
            <Button
              type="submit"
              disabled={submitting}
              data-testid="form-submit"
              className="rounded-sm bg-primary hover:bg-accent text-primary-foreground h-12 px-8 text-sm tracking-wider uppercase font-medium"
            >
              {submitting ? (
                <>
                  <Loader2 className="animate-spin" size={16} /> Enviando…
                </>
              ) : (
                <>
                  <Send size={16} /> Enviar solicitud
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}

function Field({ label, htmlFor, children }) {
  return (
    <div className="flex flex-col gap-2">
      <Label
        htmlFor={htmlFor}
        className="text-[11px] tracking-[0.22em] uppercase text-muted-foreground"
      >
        {label}
      </Label>
      {children}
    </div>
  );
}
