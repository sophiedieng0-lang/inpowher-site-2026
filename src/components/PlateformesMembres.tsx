import Reveal from "./Reveal";
import { PLATEFORMES_ECOLE } from "../data/ecole";
import { ICONES_PLATEFORMES } from "../data/icones-plateformes";

/** L'espace membre, où s'ouvrent les bibliothèques de plateformes. */
const ESPACE_MEMBRE = "https://app.gohighlevel.com/login";

const CADENAS = (
  <svg width="11" height="13" viewBox="0 0 11 13" fill="none" aria-hidden="true">
    <rect x="1" y="5.5" width="9" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
    <path
      d="M3.5 5.5V3.5a2 2 0 0 1 4 0v2"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * Les neuf bibliothèques de référence, avec leur logo.
 *
 * Même bloc sur la page Outils de croissance et sur l'école : un seul
 * endroit à changer le jour où une plateforme entre ou sort de la liste.
 */
export default function PlateformesMembres() {
  return (
    <div className="ressources-grid">
      {PLATEFORMES_ECOLE.map((p, i) => (
        <Reveal key={p.nom} delay={(i % 3) * 70}>
          <a
            href={ESPACE_MEMBRE}
            target="_blank"
            rel="noreferrer"
            className="ip-door ressource-card"
          >
            <div className="ressource-tete">
              <span
                className="ressource-icon"
                aria-hidden="true"
                dangerouslySetInnerHTML={{ __html: ICONES_PLATEFORMES[i] ?? "" }}
              />
              <span className="ressource-theme">{p.theme}</span>
            </div>
            <h3 className="ressource-nom">{p.nom}</h3>
            <p className="ressource-desc">{p.desc}</p>
            <span className="ressource-lock">{CADENAS}Réservé aux membres</span>
          </a>
        </Reveal>
      ))}
    </div>
  );
}
