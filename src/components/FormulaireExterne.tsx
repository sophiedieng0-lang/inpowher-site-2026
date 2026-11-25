import { useEffect, useRef, useState } from "react";
import { FORMULAIRE_URL } from "../data/content";

/**
 * Le formulaire de candidature hébergé par LeadConnector (GoHighLevel).
 *
 * Pourquoi un iframe plutôt qu'un formulaire maison : les réponses arrivent
 * directement dans le CRM, avec le consentement coché et horodaté. Rien à
 * brancher, rien à maintenir côté site.
 *
 * Le script `form_embed.js` de LeadConnector renvoie la hauteur réelle du
 * formulaire par postMessage et redimensionne l'iframe. S'il ne se charge pas
 * (bloqueur de pub, réseau lent), on garde une hauteur de secours : le
 * formulaire reste utilisable, il défile simplement dans son cadre.
 */

const SCRIPT = "https://link.msgsndr.com/js/form_embed.js";
const ID = FORMULAIRE_URL.split("/").pop() || "formulaire";

export default function FormulaireExterne({
  titre = "Déposer ma candidature",
}: {
  titre?: string;
}) {
  const cadre = useRef<HTMLIFrameElement>(null);
  const [hauteur, setHauteur] = useState(820);

  useEffect(() => {
    // Le script LeadConnector : on ne l'injecte qu'une fois par page.
    if (!document.querySelector(`script[src="${SCRIPT}"]`)) {
      const s = document.createElement("script");
      s.src = SCRIPT;
      s.async = true;
      document.body.appendChild(s);
    }

    // Filet de sécurité : si le script n'est pas là, on écoute nous-mêmes la
    // hauteur que le formulaire annonce.
    function onMessage(e: MessageEvent) {
      if (!/leadconnectorhq\.com|msgsndr\.com/.test(e.origin)) return;
      const h = Number(
        typeof e.data === "object" && e.data ? (e.data.height ?? e.data.scrollHeight) : NaN,
      );
      if (h > 300 && h < 4000) setHauteur(h);
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <iframe
      ref={cadre}
      src={FORMULAIRE_URL}
      id={`inline-${ID}`}
      title={titre}
      data-layout='{"id":"INLINE"}'
      data-trigger-type="alwaysShow"
      data-form-id={ID}
      data-form-name={titre}
      data-height={hauteur}
      style={{
        display: "block",
        width: "100%",
        height: hauteur,
        minHeight: 620,
        border: "none",
        borderRadius: "var(--radius)",
        background: "#fff",
      }}
    />
  );
}
