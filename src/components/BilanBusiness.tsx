import { useMemo, useState } from "react";
import { Link } from "react-router";
import { BILAN_QUESTIONS, ICLOSED_URL, PARCOURS } from "../data/content";

/**
 * Le Bilan Business.
 * Cinq vraies questions d'orientation. Chaque réponse pointe vers un parcours ;
 * à la fin on recommande celui qui ressort le plus, et on propose le rendez-vous.
 */
export default function BilanBusiness() {
  const [etape, setEtape] = useState(0);
  const [reponses, setReponses] = useState<Record<string, string | null>>({});

  const total = BILAN_QUESTIONS.length;
  const termine = etape >= total;
  const question = BILAN_QUESTIONS[etape];

  const recommande = useMemo(() => {
    const compte: Record<string, number> = {};
    Object.values(reponses).forEach((v) => {
      if (v) compte[v] = (compte[v] || 0) + 1;
    });
    const gagnant = Object.entries(compte).sort((a, b) => b[1] - a[1])[0]?.[0];
    return PARCOURS.find((p) => p.id === gagnant) ?? PARCOURS[0];
  }, [reponses]);

  function repondre(vers: string | null) {
    setReponses((r) => ({ ...r, [question.id]: vers }));
    setEtape((e) => e + 1);
  }

  function recommencer() {
    setReponses({});
    setEtape(0);
  }

  return (
    <div
      className="ip-card"
      style={{ padding: "clamp(28px, 4vw, 48px)", background: "#fff" }}
    >
      {/* Progression */}
      <div className="flex items-center gap-3" style={{ marginBottom: 28 }}>
        <div
          style={{
            flex: 1,
            height: 4,
            borderRadius: 100,
            background: "rgba(0,0,0,0.08)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${(Math.min(etape, total) / total) * 100}%`,
              height: "100%",
              background: "var(--ink)",
              borderRadius: 100,
              transition: "width 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          />
        </div>
        <span
          className="ip-label"
          style={{ color: "var(--ink-soft)", fontSize: "0.68rem", whiteSpace: "nowrap" }}
        >
          {termine ? "Terminé" : `${etape + 1} / ${total}`}
        </span>
      </div>

      {!termine ? (
        <div>
          <h3 className="ip-h2" style={{ fontSize: "clamp(1.25rem, 2.4vw, 1.6rem)", margin: 0 }}>
            {question.question}
          </h3>
          {question.aide && (
            <p style={{ color: "var(--ink-soft)", fontSize: "0.94rem", margin: "12px 0 0" }}>
              {question.aide}
            </p>
          )}

          <div className="grid sm:grid-cols-2 gap-3" style={{ marginTop: 26 }}>
            {question.reponses.map((r) => (
              <button
                key={r.label}
                type="button"
                onClick={() => repondre(r.vers)}
                className="ip-choix"
              >
                {r.label}
              </button>
            ))}
          </div>

          {etape > 0 && (
            <button
              type="button"
              onClick={() => setEtape((e) => e - 1)}
              style={{
                marginTop: 22,
                background: "none",
                border: "none",
                padding: "10px 0",
                color: "var(--ink-soft)",
                fontSize: "0.92rem",
                cursor: "pointer",
                fontFamily: "var(--font-sans)",
              }}
            >
              ← Question précédente
            </button>
          )}
        </div>
      ) : (
        <div>
          <p className="ip-label" style={{ color: "var(--ink-soft)", margin: 0 }}>
            Ton point de départ
          </p>
          <h3
            className="ip-h1 flex flex-wrap items-baseline gap-x-3 gap-y-1"
            style={{ fontSize: "clamp(1.6rem, 3.4vw, 2.4rem)", margin: "14px 0 0" }}
          >
            <span>{recommande.titre}</span>
            <span aria-hidden style={{ color: "var(--ink-soft)", fontWeight: 400 }}>
              →
            </span>
            <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
              {recommande.marque}
            </span>
          </h3>
          <p className="ip-lead" style={{ color: "var(--ink-soft)", margin: "18px 0 0" }}>
            {recommande.resume} C'est le parcours qui correspond à l'endroit où tu es aujourd'hui.
          </p>

          <div className="flex flex-wrap gap-3" style={{ marginTop: 30 }}>
            <Link to={`/parcours/${recommande.id}`} className="ip-btn ip-btn-nuit">
              Voir le {recommande.cta} <span className="ip-arrow">→</span>
            </Link>
            <a href={ICLOSED_URL} target="_blank" rel="noreferrer" className="ip-btn ip-btn-light">
              Réserver mon rendez-vous <span className="ip-arrow">↗</span>
            </a>
          </div>

          <button
            type="button"
            onClick={recommencer}
            style={{
              marginTop: 22,
              background: "none",
              border: "none",
              padding: "10px 0",
              color: "var(--ink-soft)",
              fontSize: "0.92rem",
              cursor: "pointer",
              fontFamily: "var(--font-sans)",
            }}
          >
            ↺ Refaire le bilan
          </button>
        </div>
      )}
    </div>
  );
}
