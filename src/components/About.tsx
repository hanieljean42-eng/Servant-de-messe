import { images, stats } from "../data";
import { Reveal } from "./Reveal";
import { SectionTitle } from "./SectionTitle";

export function About() {
  return (
    <section id="apropos" className="section">
      <div className="container-page">
        <SectionTitle eyebrow="À propos" title="Qui sommes-nous ?" />
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <p className="text-lg leading-relaxed text-texte-clair">
              Les Servants de Messe de Saint-Bernard d'Adiopodoumé sont des jeunes qui mettent leur temps et leurs
              talents au service de Dieu en participant activement aux célébrations liturgiques.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-texte-clair">
              Au-delà du service de l'autel, nous vivons des moments de formation, de fraternité et de partage afin de
              grandir dans la foi et dans le sens des responsabilités.
            </p>
            <dl className="mt-10 grid grid-cols-3 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="rounded-2xl border border-or/20 bg-white p-4 text-center shadow-sm">
                  <dt className="font-serif text-3xl font-bold text-bleu">{s.value}</dt>
                  <dd className="mt-1 text-xs leading-snug text-texte-clair">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={150} className="flex justify-center">
            <div className="relative">
              <div className="absolute -top-5 -right-5 h-full w-full rounded-3xl border-2 border-or/50" />
              <img
                src={images.logoEglise}
                alt="Paroisse Saint-Bernard d'Adiopodoumé"
                className="relative w-full max-w-sm rounded-3xl shadow-2xl shadow-bleu/20"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
