/**
 * « Ce qui est inclus » — la liste de ce que la cliente reçoit.
 *
 * Deux usages, un seul code :
 *   compact  → juste sous la VSL, avant le questionnaire. Elle vient de
 *              regarder la vidéo, on lui montre l'offre, puis on qualifie.
 *   complet  → plus bas dans la page, en grand, avant le formulaire.
 */

interface Props {
  marque: string;
  items: string[];
  /** Ex. « 4 mois » */
  duree?: string;
  /** Ex. « 0 à 200 K€ de CA » */
  repere?: string;
  compact?: boolean;
}

function Puce() {
  return (
    <span
      aria-hidden
      className="shrink-0 flex items-center justify-center"
      style={{
        width: 24,
        height: 24,
        borderRadius: 999,
        background: "var(--ink)",
        color: "#fff",
        fontSize: "0.7rem",
        marginTop: 2,
      }}
    >
      ✓
    </span>
  );
}

function Reperes({ duree, repere }: { duree?: string; repere?: string }) {
  if (!duree && !repere) return null;
  return (
    <div className="flex flex-wrap gap-2" style={{ marginTop: 16 }}>
      {duree && (
        <span
          style={{
            border: "1px solid var(--line)",
            borderRadius: 999,
            padding: "7px 15px",
            fontSize: "0.85rem",
            color: "var(--ink-soft)",
          }}
        >
          Durée · {duree}
        </span>
      )}
      {repere && (
        <span
          style={{
            border: "1px solid var(--line)",
            borderRadius: 999,
            padding: "7px 15px",
            fontSize: "0.85rem",
            color: "var(--ink-soft)",
          }}
        >
          {repere}
        </span>
      )}
    </div>
  );
}

export default function Inclusions({ marque, items, duree, repere, compact = false }: Props) {
  if (!items?.length) return null;

  if (compact) {
    return (
      <div
        className="ip-card"
        style={{ marginTop: 26, padding: "clamp(28px, 3.6vw, 44px) clamp(24px, 4vw, 44px)" }}
      >
        <p className="ip-section-label" style={{ margin: 0 }}>
          Ce qui est inclus
        </p>
        <h3
          className="ip-h2"
          style={{ fontSize: "clamp(1.2rem, 2.4vw, 1.6rem)", margin: "14px 0 0" }}
        >
          Tout ce que tu as{" "}
          <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
            avec {marque}.
          </span>
        </h3>

        <Reperes duree={duree} repere={repere} />

        <ul className="list-none p-0" style={{ margin: "24px 0 0" }}>
          {items.map((item, i) => (
            <li
              key={i}
              className="flex items-start gap-3.5"
              style={{
                padding: "14px 0",
                borderTop: i === 0 ? "none" : "1px solid var(--line)",
              }}
            >
              <Puce />
              <span style={{ fontSize: "0.98rem", lineHeight: 1.5 }}>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div className="ip-card" style={{ padding: "clamp(36px, 5vw, 60px) clamp(28px, 4vw, 56px)" }}>
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-5">
          <p className="ip-section-label">Ce qui est inclus</p>
          <h2 className="ip-h1" style={{ fontSize: "clamp(1.7rem, 3.4vw, 2.5rem)", margin: "18px 0 0" }}>
            Tout ce que tu as{" "}
            <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
              en rejoignant {marque}.
            </span>
          </h2>
          <Reperes duree={duree} repere={repere} />
        </div>
        <ul className="lg:col-span-7 list-none p-0 m-0">
          {items.map((item, i) => (
            <li
              key={i}
              className="flex items-start gap-4"
              style={{
                padding: "18px 0",
                borderTop: i === 0 ? "none" : "1px solid var(--line)",
              }}
            >
              <Puce />
              <span style={{ fontSize: "1.02rem", lineHeight: 1.55 }}>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
