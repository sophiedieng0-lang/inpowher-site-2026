import { useState } from "react";
import ModaleCapture from "./ModaleCapture";
import Reveal from "./Reveal";
import { FILTRES_RESSOURCE, RESSOURCES, type Ressource } from "../data/content";

/**
 * Les outils de croissance offerts.
 *
 * Toutes les ressources sont visibles. Le bouton ouvre le formulaire de
 * capture GoHighLevel en surimpression : on reste sur la page, et c'est GHL
 * qui prend le contact et délivre la ressource. Le site ne garde rien.
 */
export default function Ressources() {
  const [filtre, setFiltre] = useState("Tout");
  const [demandee, setDemandee] = useState<Ressource | null>(null);
  const liste = RESSOURCES.filter((r) => filtre === "Tout" || r.theme === filtre);

  return (
    <div>
      {/* Les filtres par famille. Ils n'apparaissent qu'à partir de deux
          familles : avec une seule, un filtre ne filtre rien. */}
      <Reveal>
        <div
          className="flex flex-wrap justify-center gap-2.5"
          style={{ marginBottom: 40, display: FILTRES_RESSOURCE.length < 3 ? "none" : undefined }}
        >
          {FILTRES_RESSOURCE.map((t) => {
            const actif = t === filtre;
            return (
              <button
                key={t}
                type="button"
                onClick={() => setFiltre(t)}
                aria-pressed={actif}
                style={{
                  border: `1px solid ${actif ? "var(--ink)" : "var(--filet-fort)"}`,
                  background: actif ? "var(--ink)" : "transparent",
                  color: actif ? "#fff" : "var(--ink)",
                  borderRadius: 999,
                  padding: "9px 20px",
                  fontSize: "0.9rem",
                  fontWeight: 500,
                  cursor: "pointer",
                  transition: "background .18s, color .18s, border-color .18s",
                }}
              >
                {t}
              </button>
            );
          })}
        </div>
      </Reveal>

      <div
        className={`grid gap-6 ${
          RESSOURCES.length < 3
            ? "sm:grid-cols-2 max-w-3xl mx-auto"
            : "sm:grid-cols-2 lg:grid-cols-4"
        }`}
      >
        {liste.map((r, i) => (
          <Reveal key={r.cle} delay={(i % 4) * 70}>
            <article className="ip-card h-full flex flex-col" style={{ overflow: "hidden" }}>
              <div style={{ position: "relative" }}>
                <img
                  src={r.image}
                  alt={r.titre}
                  loading="lazy"
                  style={{ width: "100%", aspectRatio: "4/3", objectFit: "cover", display: "block" }}
                />
                <span
                  className="ip-label"
                  style={{
                    position: "absolute",
                    top: 14,
                    left: 14,
                    background: "rgba(255,255,255,0.94)",
                    color: "var(--ink)",
                    borderRadius: 100,
                    padding: "6px 13px",
                    fontSize: "0.66rem",
                  }}
                >
                  {r.type}
                </span>
              </div>

              <div className="flex flex-col grow" style={{ padding: "24px 22px 22px" }}>
                <h3 className="ip-h2" style={{ fontSize: "1.18rem", margin: 0, lineHeight: 1.3 }}>
                  {r.titre}
                </h3>
                <p
                  style={{
                    color: "var(--ink-soft)",
                    fontSize: "0.93rem",
                    lineHeight: 1.55,
                    margin: "10px 0 0",
                  }}
                >
                  {r.desc}
                </p>

                <div style={{ marginTop: "auto", paddingTop: 20 }}>
                  <button
                    type="button"
                    onClick={() => setDemandee(r)}
                    className="ip-btn ip-btn-nuit w-full justify-center"
                    style={{ fontSize: "0.9rem", padding: "12px 18px" }}
                  >
                    Débloquer l'outil <span className="ip-arrow">→</span>
                  </button>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <p
          className="text-center"
          style={{ color: "var(--ink-soft)", fontSize: "0.88rem", margin: "34px 0 0" }}
        >
          Offert, sans engagement. On te demande de quoi t'envoyer l'outil, rien de plus.
        </p>
      </Reveal>

      {demandee && (
        <ModaleCapture
          cle={demandee.cle}
          titre={demandee.titre}
          onFermer={() => setDemandee(null)}
        />
      )}
    </div>
  );
}
