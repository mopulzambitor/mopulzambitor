import { Link } from "@tanstack/react-router";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { nav, PHONE, PHONE_HREF } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/85 shadow-soft backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 lg:px-8">
        <Link
          to="/"
          aria-label="Mopul Zâmbitor - acasă"
          onClick={() => setOpen(false)}
          className="group flex items-center gap-3"
        >
          <img
            src="/mz-icon.png"
            alt="Logo Mopul Zâmbitor"
            width={48}
            height={48}
            className="h-11 w-11 rounded-2xl shadow-soft transition-transform duration-300 group-hover:scale-105"
          />
          <span className="text-base font-semibold leading-tight tracking-tight text-primary sm:text-lg">
            Mopul Zâmbitor
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigare principală">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{ className: "text-primary bg-secondary" }}
              className="rounded-full px-4 py-2 text-sm font-medium text-foreground/75 transition-colors hover:bg-secondary hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={PHONE_HREF}
            className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-primary transition-colors hover:bg-secondary"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {PHONE}
          </a>
          <Link to="/contact" className="btn-primary">
            Solicită ofertă
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Închide meniul" : "Deschide meniul"}
          aria-expanded={open}
          className="rounded-full bg-secondary p-2.5 text-primary lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-background/95 px-5 pb-6 pt-3 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Navigare mobilă">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-medium text-foreground/80 transition-colors hover:bg-secondary hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-3">
            <a href={PHONE_HREF} className="btn-outline justify-center">
              <Phone className="h-4 w-4" aria-hidden="true" /> {PHONE}
            </a>
            <Link to="/contact" onClick={() => setOpen(false)} className="btn-primary justify-center">
              Solicită ofertă
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
