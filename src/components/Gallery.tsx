import { useEffect, useRef, useState } from "react";
import { Expand, X } from "lucide-react";
import { gallery } from "../data";
import { Reveal } from "./Reveal";
import { SectionTitle } from "./SectionTitle";

export function Gallery() {
  const [current, setCurrent] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const isOpen = current !== null;

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCurrent(null);
      if (e.key === "Tab") {
        e.preventDefault();
        closeRef.current?.focus();
      }
    };
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      triggerRef.current?.focus({ preventScroll: true });
    };
  }, [isOpen]);

  return (
    <section id="galerie" className="section bg-fond-alt">
      <div className="container-page">
        <SectionTitle eyebrow="Galerie" title="Nos moments partagés" intro="Quelques moments partagés avec notre communauté." />
        <div className="mx-auto grid max-w-5xl gap-6">
          {gallery.map((photo, i) => (
            <Reveal key={photo.src}>
              <button
                type="button"
                onClick={(e) => {
                  triggerRef.current = e.currentTarget;
                  setCurrent(i);
                }}
                className="group relative block w-full overflow-hidden rounded-3xl shadow-2xl shadow-bleu/20"
              >
                <img src={photo.src} alt={photo.alt} className="w-full transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-bleu-fonce/80 via-transparent to-transparent p-6 opacity-0 transition group-hover:opacity-100">
                  <span className="flex items-center gap-2 font-semibold text-white">
                    <Expand size={18} /> {photo.alt}
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {current !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={gallery[current].alt}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-bleu-fonce/95 p-4 backdrop-blur"
          onClick={() => setCurrent(null)}
        >
          <button ref={closeRef} type="button" aria-label="Fermer" className="absolute top-5 right-5 rounded-full bg-white/10 p-2 text-white hover:bg-white/20">
            <X size={28} />
          </button>
          <img src={gallery[current].src} alt={gallery[current].alt} className="max-h-[90vh] max-w-full rounded-2xl shadow-2xl" />
        </div>
      )}
    </section>
  );
}
