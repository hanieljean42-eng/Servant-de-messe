import { activities } from "../data";
import { Reveal } from "./Reveal";
import { SectionTitle } from "./SectionTitle";

export function Activities() {
  return (
    <section id="activites" className="section">
      <div className="container-page">
        <SectionTitle eyebrow="Vie du groupe" title="Nos activités" />
        <div className="flex flex-wrap justify-center gap-6">
          {activities.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 80} className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
              <div className="flex h-full gap-4 rounded-2xl border-l-4 border-or bg-white p-6 shadow-md shadow-bleu/5 transition hover:shadow-xl hover:shadow-bleu/10">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-or/15 text-bleu">
                  <Icon size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-bleu">{title}</h3>
                  <p className="mt-1 text-sm text-texte-clair">{text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
