import { Clock } from "lucide-react";
import { massTimes } from "../data";
import { Reveal } from "./Reveal";
import { SectionTitle } from "./SectionTitle";

export function MassTimes() {
  return (
    <section id="horaires" className="section">
      <div className="container-page">
        <SectionTitle eyebrow="Paroisse Saint-Bernard" title="Horaires des messes" />
        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-3">
          {massTimes.map((m, i) => (
            <Reveal key={m.day} delay={i * 100}>
              <div className="h-full rounded-3xl border border-bleu/10 bg-white p-7 text-center shadow-lg shadow-bleu/5">
                <Clock className="mx-auto text-or" size={28} />
                <h3 className="mt-3 font-serif text-xl font-bold text-bleu">{m.day}</h3>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {m.times.map((t) => (
                    <span key={t} className="rounded-full bg-bleu px-4 py-1.5 text-sm font-semibold text-or-clair">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
