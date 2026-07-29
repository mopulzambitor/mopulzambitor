import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, Clock, Eye, HeartHandshake, Phone } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { images, PHONE_HREF } from "@/lib/site";

export const Route = createFileRoute("/despre-noi")({
  head: () => ({
    meta: [
      { title: "Despre Noi | Firmă curățenie Constanța – Mopul Zâmbitor" },
      {
        name: "description",
        content:
          "Aflați povestea Mopul Zâmbitor, firmă de curățenie din Constanța dedicată întreținerii scărilor de bloc pentru asociații de proprietari.",
      },
      { property: "og:title", content: "Despre Noi | Mopul Zâmbitor Constanța" },
      {
        property: "og:description",
        content: "Experiență, profesionalism și atenție la detalii în curățenia scărilor de bloc.",
      },
      { name: "twitter:title", content: "Despre Noi | Mopul Zâmbitor Constanța" },
      {
        name: "twitter:description",
        content: "Firmă de curățenie din Constanța pentru asociații de proprietari.",
      },
    ],
  }),
  component: Despre,
});

const valori = [
  { icon: Award, title: "Experiență", text: "Ani de lucru alături de asociații de proprietari din Constanța." },
  { icon: HeartHandshake, title: "Profesionalism", text: "Echipă instruită, echipamente și soluții potrivite." },
  { icon: Clock, title: "Promptitudine", text: "Respectăm programul stabilit, fără amânări." },
  { icon: Eye, title: "Atenție la detalii", text: "Verificăm fiecare palier, geam și balustradă." },
];

function Despre() {
  return (
    <>
      <section className="gradient-soft">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:px-8 lg:py-24">
          <Reveal>
            <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
              O scară curată schimbă felul în care arată tot blocul
            </h1>
            <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">
              Suntem o echipă din Constanța care se ocupă exclusiv de curățenia spațiilor comune din
              blocurile de locuințe. Lucrăm cu asociații de proprietari și administratori care își
              doresc servicii constante și rezultate vizibile.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <img
              src={images.trepte}
              alt="Intrare de bloc curată cu trepte lustruite în Constanța"
              width={1400}
              height={1000}
              className="w-full rounded-[2.5rem] object-cover shadow-card"
            />
          </Reveal>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-8">
        <Reveal>
          <img
            src={images.scara}
            alt="Casa scării a unui bloc întreținută de Mopul Zâmbitor"
            width={1200}
            height={1600}
            loading="lazy"
            className="w-full rounded-[2.5rem] object-cover shadow-card"
          />
        </Reveal>
        <Reveal delay={100}>
          <h2 className="text-3xl font-bold sm:text-4xl">Povestea noastră</h2>
          <p className="mt-6 leading-relaxed text-muted-foreground">
            Mopul Zâmbitor a pornit dintr-o observație simplă: multe asociații nu găsesc o firmă care
            să vină constant, la ora stabilită, și să facă treaba bine. Ne-am specializat exclusiv pe
            scări de bloc, iar acest lucru ne permite să livrăm același standard la fiecare
            intervenție.
          </p>
          <h2 className="mt-10 text-2xl font-bold">Misiunea noastră</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Ca fiecare locatar să intre într-o scară curată, îngrijită și primitoare, iar
            administratorii să nu mai piardă timp cu reclamații și reprogramări.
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
      </section>

      <section className="bg-secondary/50 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <h2 className="text-3xl font-bold sm:text-4xl">Valorile care ne ghidează</h2>
          </Reveal>
          <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {valori.map((v, i) => (
              <Reveal key={v.title} delay={i * 90}>
                <li className="h-full card-surface p-7">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <v.icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-8">
        <Reveal>
          <h2 className="text-3xl font-bold sm:text-4xl">De ce ne aleg clienții</h2>
          <ul className="mt-8 space-y-4">
            {[
              "Lucrăm doar cu asociații de proprietari, nu ne împărțim atenția.",
              "Program fix, comunicat clar și respectat.",
              "Aceeași echipă revine la aceleași scări, deci cunoaște fiecare detaliu.",
              "Ofertă personalizată, în funcție de numărul de etaje și frecvență.",
            ].map((t) => (
              <li key={t} className="flex gap-3 text-muted-foreground">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={120}>
          <img
            src={images.lift}
            alt="Lift curat și lustruit într-un bloc din Constanța"
            width={1200}
            height={1600}
            loading="lazy"
            className="w-full rounded-[2.5rem] object-cover shadow-card"
          />
        </Reveal>
      </section>
    </>
  );
}
