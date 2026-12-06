import type { LucideIcon } from "lucide-react";
import { BookOpen, Church, HandHeart, Mountain, Sparkles, Sun, Users } from "lucide-react";

const img = (name: string) => `${import.meta.env.BASE_URL}images/${name}`;

export const images = {
  logoServants: img("logo-servants.jpg"),
  logoEglise: img("logo-eglise.jpeg"),
  photoGroupe: img("photo-groupe.jpg"),
};

export interface NavLink {
  id: string;
  label: string;
}

export const navLinks: NavLink[] = [
  { id: "accueil", label: "Accueil" },
  { id: "apropos", label: "À propos" },
  { id: "mission", label: "Mission" },
  { id: "activites", label: "Activités" },
  { id: "galerie", label: "Galerie" },
  { id: "horaires", label: "Horaires" },
  { id: "contact", label: "Contact" },
];

export interface Pillar {
  icon: LucideIcon;
  title: string;
  text: string;
}

export const pillars: Pillar[] = [
  { icon: HandHeart, title: "Servir", text: "Participer dignement aux célébrations liturgiques." },
  { icon: BookOpen, title: "Se former", text: "Approfondir notre foi et notre connaissance de la liturgie." },
  { icon: Users, title: "Vivre en communauté", text: "Développer l'entraide, le respect et la fraternité." },
];

export interface Activity {
  icon: LucideIcon;
  title: string;
  text: string;
}

export const activities: Activity[] = [
  { icon: Church, title: "Service des messes", text: "Au service de l'autel lors des célébrations dominicales et en semaine." },
  { icon: BookOpen, title: "Formations liturgiques", text: "Apprendre les gestes, les objets et le sens de la liturgie." },
  { icon: Sparkles, title: "Récollections", text: "Des temps de prière et de recueillement pour nourrir notre foi." },
  { icon: Mountain, title: "Retraites spirituelles", text: "Prendre de la hauteur, ensemble, pour grandir dans le Seigneur." },
  { icon: Sun, title: "Sorties fraternelles", text: "Des moments de joie et de partage qui soudent le groupe." },
];

export interface MassTime {
  day: string;
  times: string[];
}

export const massTimes: MassTime[] = [
  { day: "Samedi", times: ["18h30"] },
  { day: "Dimanche", times: ["06h15", "08h00", "10h00"] },
  { day: "Messe en communauté", times: ["07h00"] },
];

export const stats = [
  { value: "4", label: "Messes chaque week-end" },
  { value: "3", label: "Piliers : servir, se former, vivre ensemble" },
  { value: "1", label: "Même cœur au service de l'autel" },
];

export const contact = {
  paroisse: { label: "(+225) 23 45 77 49", tel: "+22523457749" },
  responsable: { name: "Respo Odi", label: "+225 05 94 26 29 22", tel: "+2250594262922", whatsapp: "2250594262922" },
  adresse: ["8VQ6+6J3, Rte de Dabou", "Adiopodoumé — 21 BP 1634 Abidjan 21"],
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=8VQ6%2B6J3%20Adiopodoum%C3%A9",
};

export const gallery = [
  { src: images.photoGroupe, alt: "Photo de groupe des Servants de Messe" },
];
