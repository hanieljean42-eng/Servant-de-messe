import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { images, navLinks } from "../data";
import { useActiveSection } from "../hooks/useActiveSection";

const ids = navLinks.map((l) => l.id);

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(ids);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid ? "bg-white/90 shadow-lg shadow-bleu/5 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="container-page flex items-center justify-between py-3">
        <a href="#accueil" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img src={images.logoServants} alt="Groupe des Servants de Messe" className="h-12 w-12 rounded-full bg-white object-cover ring-2 ring-or/60" />
          <span className={`hidden font-serif text-lg leading-tight font-bold sm:block ${solid ? "text-bleu" : "text-white"}`}>
            Servants de Messe
            <span className={`block font-sans text-xs font-medium tracking-wide ${solid ? "text-texte-clair" : "text-white/70"}`}>
              Saint-Bernard d'Adiopodoumé
            </span>
          </span>
        </a>

        <nav className="hidden lg:block" aria-label="Navigation principale">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    active === link.id
                      ? "bg-or text-bleu-fonce"
                      : solid
                        ? "text-texte hover:bg-fond-alt hover:text-bleu"
                        : "text-white/90 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className={`rounded-full p-2 lg:hidden ${solid ? "text-bleu" : "text-white"}`}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      <nav
        className={`transition-[max-height,visibility] duration-300 lg:hidden ${
          open ? "visible max-h-[calc(100svh-4.5rem)] overflow-y-auto" : "invisible max-h-0 overflow-hidden"
        }`}
        aria-label="Navigation mobile"
      >
        <ul className="container-page flex flex-col gap-1 pb-5">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                className={`block rounded-xl px-4 py-3 font-semibold ${
                  active === link.id ? "bg-or text-bleu-fonce" : "text-texte hover:bg-fond-alt"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
