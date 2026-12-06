import { MapPin, Phone } from "lucide-react";
import { contact, images, massTimes } from "../data";

export function Footer() {
  return (
    <footer id="contact" className="bg-bleu-fonce text-white/80">
      <div className="container-page grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <img src={images.logoEglise} alt="Paroisse Saint-Bernard" className="mb-4 h-20 w-20 rounded-xl" />
          <h3 className="footer-title">Paroisse Saint-Bernard</h3>
          <a href={contact.mapsUrl} target="_blank" rel="noreferrer" className="flex gap-2 text-sm hover:text-or-clair">
            <MapPin size={18} className="mt-0.5 shrink-0 text-or" />
            <span>
              {contact.adresse[0]}
              <br />
              {contact.adresse[1]}
            </span>
          </a>
        </div>
        <div>
          <h3 className="footer-title">Contact</h3>
          <p className="text-sm">Paroisse</p>
          <a href={`tel:${contact.paroisse.tel}`} className="mb-3 flex items-center gap-2 hover:text-or-clair">
            <Phone size={16} className="text-or" /> {contact.paroisse.label}
          </a>
          <p className="text-sm">Responsable : {contact.responsable.name}</p>
          <a href={`tel:${contact.responsable.tel}`} className="flex items-center gap-2 hover:text-or-clair">
            <Phone size={16} className="text-or" /> {contact.responsable.label}
          </a>
        </div>
        <div>
          <h3 className="footer-title">Horaires des messes</h3>
          <ul className="space-y-1.5 text-sm">
            {massTimes.map((m) => (
              <li key={m.day}>
                <strong className="text-white">{m.day} :</strong> {m.times.join(", ")}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="footer-title">Réseaux sociaux</h3>
          <p className="text-sm italic opacity-60">Bientôt disponibles</p>
          <p className="mt-6 font-serif text-or-clair italic">« Servir et non être servi »</p>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">
        &copy; {new Date().getFullYear()} Église Saint-Bernard d'Adiopodoumé — Servants de Messe. Tous droits réservés.
      </div>
    </footer>
  );
}
