import { Link } from "@tanstack/react-router";
import { Clock, MapPin, Phone } from "lucide-react";
import { nav, PHONE, PHONE_HREF } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-24 rounded-t-[2.5rem] bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <img
              src="/mz-icon.png"
              alt="Logo Mopul Zâmbitor"
              width={56}
              height={56}
              loading="lazy"
              className="h-14 w-14 rounded-2xl"
            />
            <span className="text-lg font-semibold tracking-tight">Mopul Zâmbitor</span>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-primary-foreground/75">
            Curățenie profesională pentru scările blocurilor din Constanța, dedicată asociațiilor de
            proprietari.
          </p>
        </div>

        <nav aria-label="Linkuri rapide">
          <h2 className="text-sm font-semibold uppercase tracking-wide">Linkuri rapide</h2>
          <ul className="mt-5 space-y-3 text-sm text-primary-foreground/75">
            {nav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="transition-colors hover:text-primary-foreground">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide">Contact</h2>
          <ul className="mt-5 space-y-3 text-sm text-primary-foreground/75">
            <li>
              <a href={PHONE_HREF} className="inline-flex items-center gap-2 hover:text-primary-foreground">
                <Phone className="h-4 w-4" aria-hidden="true" /> {PHONE}
              </a>
            </li>
            <li className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4" aria-hidden="true" /> Constanța, România
            </li>
            <li className="inline-flex items-center gap-2">
              <Clock className="h-4 w-4" aria-hidden="true" /> Luni – Vineri, 08:00 – 18:00
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide">Solicită o ofertă</h2>
          <p className="mt-5 text-sm text-primary-foreground/75">
            Revenim rapid cu o ofertă adaptată nevoilor asociației tale.
          </p>
          <Link to="/contact" className="btn-light mt-5 inline-flex">
            Contactează-ne
          </Link>
        </div>
      </div>

      <div className="border-t border-primary-foreground/15 px-6 py-6 text-center text-xs text-primary-foreground/65">
        © 2026 Mopul Zâmbitor. Toate drepturile rezervate.
      </div>
    </footer>
  );
}
