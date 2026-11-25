import { useState } from "react";
import { ICLOSED_URL } from "../data/content";
import { envoyerLead } from "../lib/lead";

/**
 * Le petit questionnaire sous la VSL.
 *
 * Trois questions, pas quatre. Chacune sert à quelque chose de précis :
 *   — où elle en est (on sait quel parcours lui parler)
 *   — ce qui la bloque (on sait par quoi ouvrir l'appel)
 *   — quand elle veut démarrer (on sait qui rappeler en premier)
 *
 * Elle répond en trois clics, puis le lien de rendez-vous apparaît. Le lien
 * n'apparaît QUE là : c'est ce qui fait que les appels arrivent qualifiés.
 */

const QUESTIONS = [
  {
    cle: "stade",
    libelle: "Où en es-tu aujourd'hui ?",
    options: [
      "Je me lance, pas encore de client",
      "J'ai mes premiers clients",
      "Je vends déjà, je veux structurer",
      "Je crée à côté de mon job",
    ],
  },
  {
    cle: "blocage",
    libelle: "Ton plus gros blocage ?",
    options: [
      "Trouver des clients",
      "Clarifier mon offre",
      "Le manque de temps",
      "Être visible",
    ],
  },
  {
    cle: "echeance",
    libelle: "Tu veux démarrer quand ?",
    options: ["Tout de suite", "Dans le mois", "Je me renseigne"],
  },
] as const;

export default function QuestionnaireVSL({ parcours }: { parcours: string }) {
  const [reponses, setReponses] = useState<Record<string, string>>({});
  const [envoye, setEnvoye] = useState(false);
  const [chargement, setChargement] = useState(false);

  const complet = QUESTIONS.every((q) => reponses[q.cle]);

  async function valider() {
    if (!complet) return;
    setChargement(true);

    const payload = {
      ...reponses,
      parcours,
      type: "questionnaire-vsl",
      date: new Date().toISOString(),
    };

    await envoyerLead(payload);
    setChargement(false);
    setEnvoye(true);
  }

  if (envoye) {
    return (
      <div
        className="ip-card text-center"
        style={{ marginTop: 26, padding: "clamp(30px, 4vw, 48px) clamp(24px, 4vw, 44px)" }}
      >
        <p className="ip-section-label" style={{ margin: 0 }}>
          C'est noté
        </p>
        <h3 className="ip-h2" style={{ fontSize: "clamp(1.3rem, 2.8vw, 1.9rem)", margin: "14px 0 0" }}>
          On sait déjà par où commencer{" "}
          <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
            avec toi.
          </span>
        </h3>
        <p
          style={{
            color: "var(--ink-soft)",
            margin: "14px auto 0",
            maxWidth: "44ch",
            fontSize: "0.98rem",
          }}
        >
          Choisis ton créneau. Trente minutes, offertes, et tu repars avec un plan — que tu
          travailles avec nous ou pas.
        </p>
        <a
          href={ICLOSED_URL}
          target="_blank"
          rel="noreferrer"
          className="ip-btn ip-btn-dye"
          style={{ marginTop: 24 }}
        >
          Réserver mon bilan business <span className="ip-arrow">→</span>
        </a>
      </div>
    );
  }

  return (
    <div
      className="ip-card"
      style={{ marginTop: 26, padding: "clamp(30px, 4vw, 48px) clamp(24px, 4vw, 44px)" }}
    >
      <p className="ip-section-label" style={{ margin: 0 }}>
        Trois questions · 20 secondes
      </p>
      <h3 className="ip-h2" style={{ fontSize: "clamp(1.25rem, 2.6vw, 1.75rem)", margin: "14px 0 0" }}>
        Dis-nous où tu en es,{" "}
        <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
          on arrive préparées.
        </span>
      </h3>

      <div style={{ marginTop: 30 }}>
        {QUESTIONS.map((q, qi) => (
          <fieldset
            key={q.cle}
            style={{
              border: "none",
              padding: 0,
              margin: 0,
              borderTop: qi === 0 ? "none" : "1px solid var(--line)",
              paddingTop: qi === 0 ? 0 : 24,
              marginTop: qi === 0 ? 0 : 24,
            }}
          >
            <legend
              style={{
                padding: 0,
                fontWeight: 600,
                fontSize: "1rem",
                marginBottom: 14,
              }}
            >
              {qi + 1}. {q.libelle}
            </legend>
            <div className="flex flex-wrap gap-2.5">
              {q.options.map((opt) => {
                const actif = reponses[q.cle] === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setReponses((r) => ({ ...r, [q.cle]: opt }))}
                    aria-pressed={actif}
                    style={{
                      border: `1px solid ${actif ? "var(--ink)" : "var(--line)"}`,
                      background: actif ? "var(--ink)" : "transparent",
                      color: actif ? "#fff" : "var(--ink)",
                      borderRadius: 999,
                      padding: "10px 18px",
                      fontSize: "0.93rem",
                      lineHeight: 1.3,
                      cursor: "pointer",
                      transition: "background .18s, color .18s, border-color .18s",
                      textAlign: "left",
                    }}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>

      <button
        type="button"
        onClick={valider}
        disabled={!complet || chargement}
        className="ip-btn ip-btn-dye w-full justify-center"
        style={{
          marginTop: 30,
          opacity: complet && !chargement ? 1 : 0.45,
          cursor: complet && !chargement ? "pointer" : "not-allowed",
        }}
      >
        {chargement ? "Un instant…" : "Voir mes créneaux"} <span className="ip-arrow">→</span>
      </button>

      <p
        style={{
          fontSize: 13,
          color: "var(--ink-soft)",
          margin: "14px auto 0",
          maxWidth: "40ch",
          textAlign: "center",
        }}
      >
        Aucune de tes réponses ne t'engage. Elles servent juste à ne pas te faire répéter ton
        histoire pendant l'appel.
      </p>
    </div>
  );
}
