import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Building2,
  CheckCircle2,
  DoorOpen,
  Droplets,
  Phone,
  ShieldCheck,
  Sparkles,
  Trash2,
  Users,
  Wind,
  Quote,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { images, PHONE, PHONE_HREF } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mopul Zâmbitor | Curățenie scări de bloc în Constanța" },
      {
        name: "description",
        content:
          "Firmă de curățenie în Constanța specializată în curățenia scărilor de bloc pentru asociații de proprietari. Solicită o ofertă personalizată.",
      },
      { property: "og:title", content: "Mopul Zâmbitor | Curățenie scări de bloc în Constanța" },
      {
        property: "og:description",
        content:
          "Servicii constante de întreținere și curățenie pentru scările blocurilor din Constanța.",
      },
      { name: "twitter:title", content: "Mopul Zâmbitor | Curățenie scări de bloc în Constanța" },
      {
        name: "twitter:description",
        content: "Curățenie profesională pentru asociații de proprietari din Constanța.",
      },
    ],
  }),
  component: Home,
});

const avantaje = [
  {
    icon: Building2,
    title: "Exclusiv pentru asociații",
    text: "Suntem specializați doar în curățenia scărilor de bloc.",
  },
  {
    icon: ShieldCheck,
    title: "Seriozitate",
    text: "Respectăm programul stabilit și oferim servicii constante.",
  },
  { icon: Users, title: "Personal atent", text: "Personal responsabil și atent la detalii." },
  {
    icon: Sparkles,
    title: "Curățenie impecabilă",
    text: "Spații curate care lasă o impresie excelentă tuturor locatarilor.",
  },
];

export const servicii = [
  {
    icon: Sparkles,
    title: "Curățenie periodică",
    text: "Intervenții planificate, la intervale stabilite împreună cu asociația.",
  },
  {
    icon: Droplets,
    title: "Spălarea scărilor",
    text: "Spălare completă a treptelor și palierelor cu soluții profesionale.",
  },
  {
    icon: Wind,
    title: "Curățarea balustradelor",
    text: "Ștergere și dezinfectare a mâinilor curente și a balustradelor.",
  },
  {
    icon: CheckCircle2,
    title: "Curățarea geamurilor",
    text: "Geamuri și suprafețe vitrate curate, fără urme, pe toate nivelurile.",
  },
  {
    icon: DoorOpen,
    title: "Curățarea ușilor și suprafețelor comune",
    text: "Uși de acces, cutii poștale, lifturi și alte zone atinse frecvent.",
  },
  {
    icon: Trash2,
    title: "Colectarea gunoiului din spațiile comune",
    text: "Menținem holurile libere și curate, fără resturi sau ambalaje.",
  },
];

const pasi = [
  { nr: "01", title: "Ne contactezi", text: "Ne suni sau completezi formularul de contact." },
  { nr: "02", title: "Stabilim o vizită", text: "Venim la fața locului și evaluăm scara blocului." },
  { nr: "03", title: "Primești o ofertă personalizată", text: "Ofertă clară, adaptată nevoilor reale." },
  { nr: "04", title: "Începem colaborarea", text: "Program fix, servicii constante și de încredere." },
];

const testimoniale = [
  {
    nume: "Adrian Popescu",
    rol: "Președinte asociație, Tomis Nord",
    text: "Asociația noastră colaborează de luni de zile și suntem foarte mulțumiți.",
  },
  {
    nume: "Elena Marinescu",
    rol: "Administrator bloc, Faleză Nord",
    text: "Scara blocului arată impecabil după fiecare intervenție.",
  },
  {
    nume: "Cristian Dumitrache",
    rol: "Proprietar, Km 4-5",
    text: "Foarte serioși și punctuali.",
  },
];

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden gradient-soft">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-14 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:pb-28 lg:pt-20">
          <Reveal>
            <h1 className="text-4xl font-bold leading-[1.1] text-foreground sm:text-5xl lg:text-6xl">
              Curățenie profesională pentru scările blocurilor din{" "}
              <span className="text-primary">Constanța</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Ne ocupăm exclusiv de curățenia scărilor de bloc pentru asociații de proprietari,
              oferind servicii serioase, constante și de încredere.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/contact" className="btn-primary">
                Solicită ofertă
              </Link>
              <a href={PHONE_HREF} className="btn-outline">
                <Phone className="h-4 w-4" aria-hidden="true" /> Sună acum
              </a>
            </div>
            <dl className="mt-12 flex flex-wrap gap-4">
              {[
                ["Asociații mulțumite", "40+"],
                ["Ani de experiență", "8"],
                ["Program respectat", "100%"],
              ].map(([label, value]) => (
                <div key={label} className="card-surface px-6 py-4">
                  <dd className="text-2xl font-bold text-primary">{value}</dd>
                  <dt className="text-xs text-muted-foreground">{label}</dt>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={150} className="relative">
            <div
              aria-hidden="true"
              className="absolute -right-6 -top-8 h-32 w-32 rounded-full bg-accent/25 blur-2xl float-slow"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-10 -left-8 h-40 w-40 rounded-full bg-primary/15 blur-3xl float-slow"
            />
            <img
              src={images.hol}
              alt="Hol de bloc curat cu cutii poștale în Constanța"
              width={1600}
              height={900}
              className="relative w-full rounded-[2.5rem] object-cover shadow-card"
            />
            <div className="relative -mt-10 ml-6 hidden w-56 card-surface p-5 sm:block">
              <Sparkles className="h-6 w-6 text-accent" aria-hidden="true" />
              <p className="mt-2 text-sm font-semibold">Scări curate, locatari mulțumiți</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* DE CE NOI */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <Reveal>
          <h2 className="max-w-2xl text-3xl font-bold sm:text-4xl">
            De ce ne aleg asociațiile de proprietari
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {avantaje.map((item, i) => (
            <Reveal key={item.title} delay={i * 90}>
              <article className="h-full card-surface p-7">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-primary">
                  <item.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* DESPRE */}
      <section className="bg-secondary/50 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <img
              src={images.curatenie}
              alt="Angajată Mopul Zâmbitor spălând treptele unui bloc"
              width={1200}
              height={1600}
              loading="lazy"
              className="w-full rounded-[2.5rem] object-cover shadow-card"
            />
          </Reveal>
          <Reveal delay={120}>
            <h2 className="text-3xl font-bold sm:text-4xl">Despre Mopul Zâmbitor</h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              Mopul Zâmbitor este o firmă din Constanța specializată exclusiv în curățenia scărilor
              de bloc. Colaborăm cu asociații de proprietari și administratori pentru a oferi
              servicii constante, profesionale și de încredere. Scopul nostru este ca fiecare scară
              de bloc să fie curată, îngrijită și primitoare pentru toți locatarii.
            </p>
            <Link to="/despre-noi" className="btn-primary mt-8">
              Află mai multe
            </Link>
          </Reveal>
        </div>
      </section>

      {/* SERVICII */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <Reveal>
          <h2 className="max-w-2xl text-3xl font-bold sm:text-4xl">Serviciile noastre</h2>
          <p className="mt-4 max-w-xl text-muted-foreground">
            Tot ce are nevoie o scară de bloc pentru a arăta impecabil, într-un singur pachet
            personalizat.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {servicii.map((s, i) => (
            <Reveal key={s.title} delay={i * 70}>
              <article className="h-full card-surface p-7">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <s.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal delay={120}>
          <div className="mt-10">
            <Link to="/servicii" className="btn-outline">
              Vezi toate serviciile
            </Link>
          </div>
        </Reveal>
      </section>

      {/* PROCES */}
      <section className="bg-secondary/50 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <h2 className="text-3xl font-bold sm:text-4xl">Cum lucrăm</h2>
          </Reveal>
          <ol className="mt-12 grid gap-6 md:grid-cols-4">
            {pasi.map((p, i) => (
              <Reveal key={p.nr} delay={i * 100}>
                <li className="relative h-full card-surface p-7">
                  <span className="text-3xl font-bold text-primary/25">{p.nr}</span>
                  <h3 className="mt-3 text-lg font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* TESTIMONIALE */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <Reveal>
          <h2 className="text-3xl font-bold sm:text-4xl">Ce spun clienții noștri</h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimoniale.map((t, i) => (
            <Reveal key={t.nume} delay={i * 100}>
              <figure className="h-full card-surface p-8">
                <Quote className="h-8 w-8 text-accent" aria-hidden="true" />
                <blockquote className="mt-4 leading-relaxed text-foreground/90">"{t.text}"</blockquote>
                <figcaption className="mt-6">
                  <span className="block font-semibold">{t.nume}</span>
                  <span className="text-sm text-muted-foreground">{t.rol}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="mx-auto max-w-7xl px-6 pb-8 lg:px-8">
        <Reveal>
          <div className="overflow-hidden rounded-[2.5rem] bg-primary px-8 py-16 text-center text-primary-foreground shadow-card sm:px-16">
            <h2 className="text-3xl font-bold sm:text-4xl">Solicită o ofertă personalizată</h2>
            <p className="mx-auto mt-5 max-w-2xl text-primary-foreground/80">
              Contactează-ne și vom reveni cât mai rapid cu o ofertă adaptată nevoilor asociației
              tale.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link to="/contact" className="btn-light">
                Solicită ofertă
              </Link>
              <a
                href={PHONE_HREF}
                className="btn-base border border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10"
              >
                <Phone className="h-4 w-4" aria-hidden="true" /> Sună acum · {PHONE}
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
