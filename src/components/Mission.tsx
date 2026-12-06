import { pillars } from "../data";
import { Reveal } from "./Reveal";
import { SectionTitle } from "./SectionTitle";

export function Mission() {
  return (
    <section id="mission" className="section bg-fond-alt">
      <div className="container-page">
        <SectionTitle eyebrow="Notre mission" title="Trois piliers pour grandir" />
        <div className="grid gap-8 md:grid-cols-3">
          {pillars.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 120}>
              <article className="group h-full rounded-3xl bg-white p-8 text-center shadow-lg shadow-bleu/5 transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-bleu/15">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-bleu to-bleu-fonce text-or-clair transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <Icon size={30} strokeWidth={1.8} />
                </div>
                <h3 className="font-serif text-2xl font-bold text-bleu">{title}</h3>
                <p className="mt-3 text-texte-clair">{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
