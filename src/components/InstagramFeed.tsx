import { useEffect, useRef, useState } from "react";
import { BEHOLD_FEED_ID, INSTAGRAM_URL, PHOTOS } from "../data/content";

/**
 * Le flux Instagram @inpowher, mis à jour en temps réel (behold.so).
 * L'identifiant du flux se change dans src/data/content.ts → BEHOLD_FEED_ID.
 *
 * Note : certains environnements de prévisualisation bloquent les scripts
 * externes. Si le widget ne se charge pas, on retombe sur une grille propre
 * plutôt que de laisser un trou dans la page. Sur le site mis en ligne, le
 * widget s'affiche normalement.
 */
export default function InstagramFeed() {
  const hote = useRef<HTMLDivElement>(null);
  const [secours, setSecours] = useState(!BEHOLD_FEED_ID);

  useEffect(() => {
    if (!BEHOLD_FEED_ID || !hote.current) return;

    // Le widget est un élément HTML personnalisé : React ne le connaît pas,
    // on l'insère donc à la main.
    if (!hote.current.querySelector("behold-widget")) {
      const el = document.createElement("behold-widget");
      el.setAttribute("feed-id", BEHOLD_FEED_ID);
      hote.current.appendChild(el);
    }

    if (!document.querySelector('script[data-behold="1"]')) {
      const s = document.createElement("script");
      s.type = "module";
      s.src = "https://w.behold.so/widget.js";
      s.async = true;
      s.dataset.behold = "1";
      s.onerror = () => setSecours(true);
      document.head.appendChild(s);
    }

    // Si l'élément n'est toujours pas défini au bout de 4 s, le script
    // n'a pas pu se charger : on affiche la grille de secours.
    const t = window.setTimeout(() => {
      if (!window.customElements?.get("behold-widget")) setSecours(true);
    }, 4000);
    return () => window.clearTimeout(t);
  }, []);

  if (!secours) return <div ref={hote} />;

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {PHOTOS.experience.slice(0, 4).map((p, i) => (
          <a key={i} href={INSTAGRAM_URL} target="_blank" rel="noreferrer" style={{ display: "block" }}>
            <img
              src={p}
              alt="Publication de la communauté InPowher"
              loading="lazy"
              className="ip-photo"
              style={{
                width: "100%",
                aspectRatio: "1/1",
                objectFit: "cover",
                borderRadius: 20,
                boxShadow: "var(--shadow-sm)",
              }}
            />
          </a>
        ))}
      </div>
      {BEHOLD_FEED_ID && (
        <p
          style={{
            color: "var(--ink-soft)",
            fontSize: "0.82rem",
            margin: "18px 0 0",
            textAlign: "center",
          }}
        >
          Le flux Instagram en direct s'affiche ici une fois le site en ligne — les aperçus
          bloquent les scripts externes.
        </p>
      )}
    </>
  );
}
