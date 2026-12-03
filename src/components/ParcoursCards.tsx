import { Link } from "react-router";
import { PARCOURS } from "../data/content";
import Tilt from "./Tilt";

interface ParcoursCardsProps {
  exclude?: string;
  compact?: boolean;
}

/**
 * Les trois parcours.
 * Lecture voulue : « Je me lance → Start Her · 0 à 200 K$ »
 * puis la phrase qui explique, puis le bouton « Parcours Starther ».
 */
export default function ParcoursCards({ exclude, compact = false }: ParcoursCardsProps) {
  const liste = PARCOURS.filter((p) => p.id !== exclude);

  return (
    <div className={`grid gap-6 ${compact ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
      {liste.map((p) => (
        <Tilt key={p.id} max={8}>
          <Link
            to={`/parcours/${p.id}`}
            className="ip-door h-full"
            onClick={() => localStorage.setItem("inpowher_parcours", p.id)}
          >
            <div className="relative overflow-hidden">
              <img src={p.photo} alt={`${p.titre} · parcours ${p.marque}`} loading="lazy" />
              <span
                className="ip-label absolute top-4 left-4 px-3 py-1.5"
                style={{
                  background: "rgba(255,255,255,0.94)",
                  color: "var(--ink)",
                  borderRadius: 100,
                  fontSize: "0.66rem",
                }}
              >
                {p.numero}
              </span>
            </div>

            <div className="flex flex-col gap-3 p-7 grow">
              {/* Je me lance → Start Her */}
              <h3
                className="ip-h2 ip-tilt-z-2 flex flex-wrap items-baseline gap-x-2.5 gap-y-1"
                style={{ fontSize: compact ? 23 : 25, margin: 0 }}
              >
                <span>{p.titre}</span>
                <span aria-hidden style={{ color: "var(--ink-soft)", fontWeight: 400 }}>
                  →
                </span>
                <span className="ip-serif" style={{ color: "var(--ink-soft)", fontSize: "1.04em" }}>
                  {p.marque}
                </span>
              </h3>

              <span
                className="ip-label ip-tilt-z-3"
                style={{ color: "var(--ink-soft)", fontSize: "0.76rem" }}
              >
                {p.repere}
              </span>

              <p
                className="ip-tilt-z-3"
                style={{ color: "var(--ink-soft)", fontSize: "0.95rem", margin: 0, lineHeight: 1.55 }}
              >
                {p.resume}
              </p>

              <span
                className="ip-tilt-z-1 mt-auto pt-5 flex items-center gap-2"
                style={{ fontWeight: 600, fontSize: "0.95rem" }}
              >
                {p.cta} <span className="ip-door-arrow">→</span>
              </span>
            </div>
          </Link>
        </Tilt>
      ))}
    </div>
  );
}
