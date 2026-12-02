import { BILAN_URL_ECOLE, BILAN_URL_SITE } from "../data/content";

/**
 * Un seul site, deux portes d'entrée.
 *
 *   inpowher.org          → le site complet, page d'accueil habituelle
 *   school.inpowher.org   → le même code, mais la racine affiche l'école
 *
 * Vercel sert la même application aux deux domaines. C'est ici, côté
 * navigateur, qu'on décide laquelle des deux portes a été poussée : une
 * réécriture serveur ne marcherait pas, parce que le routeur React lit
 * l'adresse telle que le navigateur l'affiche, et elle reste « / ».
 */
export function estEcole(): boolean {
  if (typeof window === "undefined") return false;
  const h = window.location.hostname.toLowerCase();
  return h === "school.inpowher.org" || h.startsWith("school.");
}

/** L'adresse du bilan, tracée selon la porte d'entrée. */
export function lienBilan(): string {
  return estEcole() ? BILAN_URL_ECOLE : BILAN_URL_SITE;
}
