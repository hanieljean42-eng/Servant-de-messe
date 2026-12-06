import { MessageCircle, Phone } from "lucide-react";
import { contact } from "../data";
import { Reveal } from "./Reveal";

export function Join() {
  const message = encodeURIComponent("Bonjour, je souhaite devenir servant de messe à la paroisse Saint-Bernard d'Adiopodoumé.");
  return (
    <section id="rejoindre" className="relative overflow-hidden bg-gradient-to-br from-bleu to-bleu-fonce py-24 text-white">
      <div className="rays absolute inset-0 opacity-30" />
      <Reveal className="container-page relative text-center">
        <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-or uppercase">Nous rejoindre</p>
        <h2 className="font-serif text-3xl font-bold md:text-5xl">Tu souhaites devenir servant de messe ?</h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-white/80">
          Nous serons heureux de t'accueillir et de t'accompagner dans ce service de l'Église.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a href={`https://wa.me/${contact.responsable.whatsapp}?text=${message}`} target="_blank" rel="noreferrer" className="btn-or">
            <MessageCircle size={20} /> Écrire sur WhatsApp
          </a>
          <a href={`tel:${contact.responsable.tel}`} className="btn-ghost">
            <Phone size={20} /> Appeler le responsable
          </a>
        </div>
      </Reveal>
    </section>
  );
}
