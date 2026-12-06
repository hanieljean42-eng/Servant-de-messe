import { ChevronDown } from "lucide-react";
import { images } from "../data";

export function Hero() {
  return (
    <section id="accueil" className="relative flex min-h-svh items-center overflow-hidden text-white">
      <div className="absolute inset-0 -z-10">
        <img src={images.photoGroupe} alt="" className="h-full w-full scale-105 object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-bleu/95 via-bleu-fonce/90 to-bleu-fonce/80" />
        <div className="rays absolute inset-0 opacity-40" />
      </div>

      <div className="container-page grid items-center gap-12 pt-28 pb-20 lg:grid-cols-[1.3fr_1fr]">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-or/40 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-or-clair uppercase backdrop-blur">
            ✝ Servants de Messe
          </span>
          <h1 className="mt-6 font-serif text-4xl leading-tight font-bold md:text-5xl lg:text-6xl">
            Bienvenue chez les Servants de Messe de la paroisse{" "}
            <span className="text-gradient-or">Saint-Bernard d'Adiopodoumé</span>
          </h1>
          <p className="mt-6 font-serif text-xl text-or-clair italic md:text-2xl">« Servir et non être servi »</p>
          <p className="mt-6 max-w-xl text-lg text-white/85">
            Nous sommes une communauté de jeunes engagés au service de l'autel. Notre mission est d'accompagner la
            célébration des messes avec foi, discipline et esprit de service.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#apropos" className="btn-or">
              Découvrir le groupe
            </a>
            <a href="#rejoindre" className="btn-ghost">
              Nous rejoindre
            </a>
          </div>
        </div>

        <div className="animate-fade-up hidden justify-center [animation-delay:200ms] lg:flex">
          <div className="relative">
            <div className="absolute -inset-6 animate-pulse-slow rounded-full bg-or/25 blur-3xl" />
            <img
              src={images.logoServants}
              alt="Logo du groupe des Servants de Messe"
              className="animate-float relative h-80 w-80 rounded-full border-4 border-or/70 bg-white object-cover shadow-2xl"
            />
          </div>
        </div>
      </div>

      <a
        href="#apropos"
        aria-label="Faire défiler"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce text-white/70 hover:text-or-clair"
      >
        <ChevronDown size={32} />
      </a>
    </section>
  );
}
