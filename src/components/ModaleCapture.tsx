import { useEffect, useRef } from "react";
import { CAPTURE_URL } from "../data/content";

interface Props {
  /** Clé de la ressource demandée, transmise au formulaire. */
  cle: string;
  /** Titre affiché en tête de la modale. */
  titre: string;
  /** Appelé à la fermeture, quelle qu'en soit la façon. */
  onFermer: () => void;
}

/**
 * Le formulaire de capture, en surimpression.
 *
 * Même composant pour les outils offerts du site et pour ceux de l'école :
 * un seul endroit à changer le jour où le formulaire change.
 *
 * La clé de la ressource part dans l'adresse. Pour la retrouver dans le CRM,
 * il faut un champ caché nommé « ressource » sur le formulaire GoHighLevel.
 */
export default function ModaleCapture({ cle, titre, onFermer }: Props) {
  const boutonFermer = useRef<HTMLButtonElement>(null);
  const url = `${CAPTURE_URL}?ressource=${encodeURIComponent(cle)}`;

  useEffect(() => {
    const avant = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    boutonFermer.current?.focus();
    const surTouche = (e: KeyboardEvent) => {
      if (e.key === "Escape") onFermer();
    };
    document.addEventListener("keydown", surTouche);
    return () => {
      document.removeEventListener("keydown", surTouche);
      document.body.style.overflow = avant;
    };
  }, [onFermer]);

  return (
    <div
      className="ip-modale"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modale-capture-titre"
      onClick={(e) => {
        if (e.target === e.currentTarget) onFermer();
      }}
    >
      <div className="ip-modale-boite">
        <div className="ip-modale-tete">
          <div>
            <span className="ip-modale-sur">Débloquer l'outil</span>
            <h2 className="ip-modale-titre" id="modale-capture-titre">
              {titre}
            </h2>
          </div>
          <button
            type="button"
            ref={boutonFermer}
            className="ip-modale-fermer"
            onClick={onFermer}
            aria-label="Fermer"
          >
            ✕
          </button>
        </div>
        <div className="ip-modale-corps">
          <iframe src={url} title="Recevoir mon guide" />
        </div>
        <div className="ip-modale-pied">
          Le formulaire ne s'affiche pas ?{" "}
          <a href={url} target="_blank" rel="noreferrer">
            Ouvrir dans un nouvel onglet
          </a>
        </div>
      </div>
    </div>
  );
}
