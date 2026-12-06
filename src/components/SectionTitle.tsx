import { Reveal } from "./Reveal";

interface SectionTitleProps {
  eyebrow: string;
  title: string;
  intro?: string;
  light?: boolean;
}

export function SectionTitle({ eyebrow, title, intro, light = false }: SectionTitleProps) {
  return (
    <Reveal className="mx-auto mb-14 max-w-2xl text-center">
      <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-or uppercase">{eyebrow}</p>
      <h2 className={`font-serif text-3xl font-bold md:text-4xl ${light ? "text-white" : "text-bleu"}`}>{title}</h2>
      <div className="mx-auto mt-4 flex items-center justify-center gap-2">
        <span className="h-px w-10 bg-or/60" />
        <span className="text-or">✝</span>
        <span className="h-px w-10 bg-or/60" />
      </div>
      {intro && <p className={`mt-5 text-lg ${light ? "text-white/75" : "text-texte-clair"}`}>{intro}</p>}
    </Reveal>
  );
}
