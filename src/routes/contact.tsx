import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Clock, Loader2, MapPin, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { Reveal } from "@/components/Reveal";
import { FORMSPREE, PHONE, PHONE_HREF } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Curățenie scări bloc Constanța – Mopul Zâmbitor" },
      {
        name: "description",
        content:
          "Contactează Mopul Zâmbitor din Constanța la 0761271255 sau prin formular pentru o ofertă de curățenie a scărilor de bloc.",
      },
      { property: "og:title", content: "Contact | Mopul Zâmbitor Constanța" },
      {
        property: "og:description",
        content: "Solicită o ofertă personalizată pentru curățenia scării blocului tău.",
      },
      { name: "twitter:title", content: "Contact | Mopul Zâmbitor Constanța" },
      {
        name: "twitter:description",
        content: "Telefon 0761271255 · Constanța · Luni – Vineri, 08:00 – 18:00.",
      },
    ],
  }),
  component: Contact,
});

const schema = z.object({
  nume: z.string().trim().min(2, "Introduceți numele").max(100),
  telefon: z
    .string()
    .trim()
    .min(6, "Introduceți un număr de telefon valid")
    .max(30),
  email: z.string().trim().email("Adresă de email invalidă").max(255),
  asociatie: z.string().trim().max(150).optional(),
  mesaj: z.string().trim().min(5, "Scrieți un mesaj").max(1000),
});

function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) errs[String(issue.path[0])] = issue.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    setStatus("loading");
    try {
      const res = await fetch(FORMSPREE, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      if (!res.ok) throw new Error("Trimitere eșuată");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const field =
    "mt-2 w-full rounded-2xl border border-input bg-card px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/40";

  return (
    <>
      <section className="gradient-soft">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
          <Reveal>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
              Hai să discutăm despre scara blocului tău
            </h1>
            <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">
              Sună-ne sau completează formularul, iar noi revenim cu o ofertă personalizată pentru
              asociația ta din Constanța.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-2 lg:px-8">
        <Reveal>
          <div className="card-surface h-full p-8">
            <h2 className="text-2xl font-bold">Informații de contact</h2>
            <ul className="mt-8 space-y-6">
              <li className="flex gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-sm text-muted-foreground">Telefon</span>
                  <a href={PHONE_HREF} className="text-lg font-semibold text-primary">
                    {PHONE}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-sm text-muted-foreground">Locație</span>
                  <span className="text-lg font-semibold">Constanța</span>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-sm text-muted-foreground">Program</span>
                  <span className="text-lg font-semibold">Luni – Vineri</span>
                  <span className="block text-sm text-muted-foreground">08:00 – 18:00</span>
                </div>
              </li>
            </ul>

            <div className="mt-8 overflow-hidden rounded-2xl border border-border">
              <iframe
                title="Hartă Constanța – Mopul Zâmbitor"
                src="https://www.google.com/maps?q=Constanta,Romania&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-64 w-full border-0"
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="card-surface h-full p-8">
            <h2 className="text-2xl font-bold">Solicită ofertă</h2>
            {status === "success" ? (
              <div className="mt-8 rounded-2xl bg-secondary p-8 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-primary" aria-hidden="true" />
                <p className="mt-4 font-medium">
                  Mesajul a fost trimis cu succes. Vă vom contacta în cel mai scurt timp.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="mt-6 space-y-5" noValidate>
                <div>
                  <label htmlFor="nume" className="text-sm font-medium">
                    Nume
                  </label>
                  <input id="nume" name="nume" maxLength={100} className={field} required />
                  {errors.nume && <p className="mt-1 text-xs text-destructive">{errors.nume}</p>}
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="telefon" className="text-sm font-medium">
                      Telefon
                    </label>
                    <input
                      id="telefon"
                      name="telefon"
                      type="tel"
                      maxLength={30}
                      className={field}
                      required
                    />
                    {errors.telefon && (
                      <p className="mt-1 text-xs text-destructive">{errors.telefon}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="email" className="text-sm font-medium">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      maxLength={255}
                      className={field}
                      required
                    />
                    {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
                  </div>
                </div>
                <div>
                  <label htmlFor="asociatie" className="text-sm font-medium">
                    Asociație / Companie
                  </label>
                  <input id="asociatie" name="asociatie" maxLength={150} className={field} />
                </div>
                <div>
                  <label htmlFor="mesaj" className="text-sm font-medium">
                    Mesaj
                  </label>
                  <textarea id="mesaj" name="mesaj" rows={5} maxLength={1000} className={field} required />
                  {errors.mesaj && <p className="mt-1 text-xs text-destructive">{errors.mesaj}</p>}
                </div>

                {status === "error" && (
                  <p className="text-sm text-destructive">
                    A apărut o eroare. Vă rugăm încercați din nou sau sunați la {PHONE}.
                  </p>
                )}

                <button type="submit" disabled={status === "loading"} className="btn-primary w-full justify-center">
                  {status === "loading" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                  Trimite mesajul
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </section>
    </>
  );
}
