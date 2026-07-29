import { createFileRoute, Link } from "@tanstack/react-router";
import {
  CheckCircle2,
  DoorOpen,
  Droplets,
  Phone,
  Sparkles,
  Trash2,
  Wind,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { images, PHONE_HREF } from "@/lib/site";

export const Route = createFileRoute("/servicii")({
  head: () => ({
    meta: [
      { title: "Servicii curățenie blocuri | Mopul Zâmbitor Constanța" },
      {
        name: "description",
        content:
          "Servicii de curățenie pentru blocuri în Constanța: spălarea scărilor, balustrade, geamuri, uși și spații comune. Cere o ofertă personalizată.",
      },
      { property: "og:title", content: "Servicii curățenie blocuri | Mopul Zâmbitor" },
      {
        property: "og:description",
        content: "Întreținere scări de bloc pentru asociații de proprietari din Constanța.",
      },
      { name: "twitter:title", content: "Servicii curățenie blocuri | Mopul Zâmbitor" },
      {
        name: "twitter:description",
        content: "Curățenie completă pentru spațiile comune ale blocurilor din Constanța.",
      },
    ],
  }),
  component: Servicii,
});

const servicii = [
  {
    icon: Sparkles,
    title: "Curățenie periodică",
    text: "Intervenții planificate săptămânal sau lunar, în funcție de nevoile asociației.",
  },
  {
    icon: Droplets,
    title: "Spălarea scărilor",
    text: "Spălarea treptelor, palierelor și holurilor cu soluții profesionale, fără urme.",
  },
  {
    icon: Wind,
    title: "Curățarea balustradelor",
    text: "Ștergerea și dezinfectarea balustradelor și a mâinilor curente.",
  },
  {
    icon: CheckCircle2,
    title: "Curățarea geamurilor",
    text: "Geamuri și suprafețe vitrate de pe casa scării, curate pe ambele părți.",
  },
  {
    icon: DoorOpen,
    title: "Curățarea ușilor și suprafețelor comune",
    text: "Uși de acces, cutii poștale, interfoane, lifturi și zone atinse frecvent.",
  },
  {
    icon: Trash2,
    title: "Colectarea gunoiului din spațiile comune",
    text: "Strângerea resturilor și ambalajelor lăsate pe holuri și paliere.",
  },
];

function Servicii() {
  return (
    <>
      <section className="gradient-soft">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:px-8 lg:py-24">
          <Reveal>
            <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
              Servicii complete de curățenie pentru scările de bloc
            </h1>
            <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">
              Alegi doar ce are nevoie scara ta. Construim împreună un pachet potrivit numărului de
              etaje, traficului și frecvenței dorite.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/contact" className="btn-primary">
                Solicită ofertă
              </Link>
              <a href={PHONE_HREF} className="btn-outline">
                <Phone className="h-4 w-4" aria-hidden="true" /> Sună acum
              </a>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <img
              src={images.intrare}
              alt="Hol de intrare curat într-un bloc din Constanța"
              width={1200}
              height={1600}
              className="w-full rounded-[2.5rem] object-cover shadow-card"
            />
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {servicii.map((s, i) => (
            <Reveal key={s.title} delay={i * 70}>
              <article className="h-full card-surface p-8">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <s.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h2 className="mt-5 text-lg font-semibold">{s.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-secondary/50 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <img
              src={images.usa}
              alt="Ușă de acces a unui bloc curată și îngrijită"
              width={1200}
              height={1600}
              loading="lazy"
              className="w-full rounded-[2.5rem] object-cover shadow-card"
            />
          </Reveal>
          <Reveal delay={110}>
            <h2 className="text-3xl font-bold sm:text-4xl">
              De ce aleg asociațiile Mopul Zâmbitor
            </h2>
            <ul className="mt-8 space-y-4">
              {[
                "Specializare exclusivă pe scări de bloc, nu pe birouri sau locuințe.",
                "Program stabilit împreună cu administratorul și respectat de fiecare dată.",
                "Personal atent, care raportează problemele observate în scară.",
                "Ofertă transparentă, adaptată exact nevoilor asociației.",
              ].map((t) => (
                <li key={t} className="flex gap-3 text-muted-foreground">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <Reveal>
          <div className="rounded-[2.5rem] bg-primary px-8 py-16 text-center text-primary-foreground shadow-card sm:px-16">
            <h2 className="text-3xl font-bold sm:text-4xl">Solicită o ofertă personalizată</h2>
            <p className="mx-auto mt-5 max-w-2xl text-primary-foreground/80">
              Spune-ne câte etaje are blocul și cât de des doriți curățenie, iar noi revenim rapid cu
              o propunere.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link to="/contact" className="btn-light">
                Solicită ofertă
              </Link>
              <a
                href={PHONE_HREF}
                className="btn-base border border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10"
              >
                <Phone className="h-4 w-4" aria-hidden="true" /> Sună acum
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
