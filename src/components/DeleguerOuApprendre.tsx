import { ICLOSED_URL, STUDIO_CHEMINS } from "../data/content";
import Reveal from "./Reveal";
import Tilt from "./Tilt";

interface Props {
  /** Petite ligne au-dessus du titre */
  label?: string;
  /** Phrase d'intro sous le titre */
  intro?: string;
  /** true si la section est posée sur fond noir */
  nuit?: boolean;
}

/**
 * Les deux chemins : tu délègues, ou tu apprends.
 * Se termine toujours par la prise de rendez-vous iClosed.
 */
export default function DeleguerOuApprendre({
  label = "Deux chemins, un objectif",
  intro = "Certaines veulent que ça sorte sans y toucher. D'autres veulent savoir le faire elles-mêmes. Les deux sont de bonnes réponses — il faut juste choisir la tienne.",
  nuit = false,
}: Props) {
  const texte = nuit ? "#fff" : "var(--ink)";
  const texteDoux = nuit ? "rgba(255,255,255,0.72)" : "var(--ink-soft)";

  return (
    <div>
      <div className="text-center" style={{ marginBottom: 48 }}>
        <Reveal>
          <p className={`ip-section-label ${nuit ? "ip-section-label-light" : ""}`}>{label}</p>
        </Reveal>
        <Reveal delay={100}>
          <h2
            className="ip-h1"
            style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", margin: "18px 0 0", color: texte }}
          >
            Tu délègues,{" "}
            <span className="ip-serif" style={{ color: texteDoux }}>
              ou tu apprends.
            </span>
          </h2>
        </Reveal>
        <Reveal delay={170}>
          <p className="ip-lead mx-auto" style={{ color: texteDoux, margin: "20px auto 0" }}>
            {intro}
          </p>
        </Reveal>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {STUDIO_CHEMINS.map((c, i) => (
          <Reveal key={c.t} delay={i * 110}>
            <Tilt max={6} className="h-full">
              <div
                className="h-full flex flex-col"
                style={{
                  padding: "clamp(30px, 4vw, 44px)",
                  borderRadius: "var(--radius)",
                  background: nuit ? "rgba(255,255,255,0.07)" : "#fff",
                  border: nuit ? "1px solid rgba(255,255,255,0.14)" : "1px solid rgba(0,0,0,0.07)",
                  boxShadow: nuit ? "none" : "var(--shadow-sm)",
                }}
              >
                <span
                  className="ip-label ip-tilt-z-3"
                  style={{ color: texteDoux, fontSize: "0.68rem" }}
                >
                  {c.badge}
                </span>

                <h3
                  className="ip-h2 ip-tilt-z-2"
                  style={{ fontSize: "1.65rem", margin: "14px 0 0", color: texte }}
                >
                  {c.t}
                </h3>

                <p
                  className="ip-tilt-z-3"
                  style={{ color: texteDoux, fontSize: "1rem", margin: "14px 0 0" }}
                >
                  {c.d}
                </p>

                <ul className="list-none p-0 space-y-3.5" style={{ margin: "26px 0 0" }}>
                  {c.liste.map((l) => (
                    <li
                      key={l}
                      className="flex gap-3 items-start"
                      style={{ fontSize: "0.97rem", color: texte, lineHeight: 1.5 }}
                    >
                      <span
                        className="grid place-items-center shrink-0"
                        style={{
                          width: 24,
                          height: 24,
                          borderRadius: "50%",
                          background: nuit ? "#fff" : "var(--ink)",
                          color: nuit ? "var(--ink)" : "#fff",
                          fontSize: "0.7rem",
                          marginTop: 2,
                        }}
                      >
                        ✓
                      </span>
                      <span>{l}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Tilt>
          </Reveal>
        ))}
      </div>

      <Reveal delay={200}>
        <div className="text-center" style={{ marginTop: 44 }}>
          <a
            href={ICLOSED_URL}
            target="_blank"
            rel="noreferrer"
            className={`ip-btn ${nuit ? "ip-btn-light" : "ip-btn-nuit"}`}
          >
            En parler de vive voix <span className="ip-arrow">→</span>
          </a>
          <p style={{ color: texteDoux, fontSize: "0.93rem", margin: "16px 0 0" }}>
            Trente minutes pour décider laquelle des deux te convient. Offert.
          </p>
        </div>
      </Reveal>
    </div>
  );
}
