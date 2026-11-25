import { useEffect, useMemo } from "react";
import { Link } from "react-router";
import ExperienceGallery from "../components/ExperienceGallery";
import Marquee from "../components/Marquee";
import Reveal from "../components/Reveal";
import Shapes from "../components/Shapes";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import StoryDrawer, { type StoryItem } from "../components/StoryDrawer";
import { CHIFFRES, ICLOSED_URL, TEMOIGNAGES } from "../data/content";

export default function EllesLOntFait() {
  useEffect(() => {
    document.documentElement.style.setProperty("--dye", "#111111");
    document.documentElement.style.setProperty("--dye-clair", "#565656");
    window.scrollTo(0, 0);
  }, []);

  const items: StoryItem[] = useMemo(
    () =>
      TEMOIGNAGES.map((t) => ({
        id: t.id,
        titre: t.prenom,
        phrase: t.phrase,
        poster: t.poster,
        video: t.video,
        details: [
          { label: "Ce qu'elle construit", texte: t.activite },
          ...(t.citation ? [{ label: "Ses mots", texte: `« ${t.citation} »` }] : []),
        ],
      })),
    []
  );

  return (
    <div style={{ background: "var(--cream)", color: "var(--ink)" }}>
      <SiteHeader />

      {/* HERO */}
      <section
        className="relative overflow-hidden text-center"
        style={{ padding: "clamp(150px, 17vw, 190px) 0 76px" }}
      >
        <Shapes />
        <div className="ip-wrap relative z-10">
          <Reveal>
            <p className="ip-section-label">Elles l'ont fait</p>
          </Reveal>

          <Reveal delay={100}>
            <h1
              className="ip-h-display mx-auto"
              style={{ fontSize: "clamp(2.4rem, 5.8vw, 4.4rem)", margin: "20px auto 0", maxWidth: 900 }}
            >
              Derrière chaque femme, une histoire,{" "}
              <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                un projet, un combat.
              </span>
            </h1>
          </Reveal>

          <Reveal delay={190}>
            <p className="ip-lead mx-auto" style={{ color: "var(--ink-soft)", margin: "26px auto 0" }}>
              Elles ont toutes commencé quelque part.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <p className="ip-lead mx-auto" style={{ color: "var(--ink-soft)", margin: "14px auto 0" }}>
              Souvent au mauvais moment, souvent sans réseau, souvent sans y croire tout à fait.
            </p>
          </Reveal>

          <Reveal delay={290}>
            <p className="ip-lead mx-auto" style={{ color: "var(--ink-soft)", margin: "14px auto 0" }}>
              Clique sur l'une d'elles pour l'écouter le raconter.
            </p>
          </Reveal>
        </div>
      </section>

      <Marquee items={["Une histoire", "Un projet", "Un combat", "Starther", "Scalher", "Nexther"]} />

      {/* CHIFFRES */}
      <section style={{ padding: "0 0 76px" }}>
        <div className="ip-wrap">
          <Reveal>
            <div
              className="relative overflow-hidden"
              style={{
                background: "var(--ink)",
                color: "#fff",
                borderRadius: "var(--radius-lg)",
                padding: "clamp(40px, 5vw, 60px) clamp(24px, 4vw, 56px)",
              }}
            >
              <div
                aria-hidden
                className="absolute rounded-full"
                style={{
                  width: 480,
                  height: 480,
                  top: -230,
                  right: -170,
                  background: "radial-gradient(circle, rgba(255,255,255,0.12), transparent 65%)",
                }}
              />
              <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                {CHIFFRES.map((c, i) => (
                  <div key={i}>
                    <span
                      className="ip-num"
                      style={{ fontSize: "clamp(2.1rem, 4.2vw, 3.2rem)", color: "#fff" }}
                    >
                      {c.chiffre}
                    </span>
                    <p
                      style={{
                        color: "rgba(255,255,255,0.62)",
                        fontSize: "0.9rem",
                        margin: "8px auto 0",
                        lineHeight: 1.4,
                      }}
                    >
                      {c.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* LES HISTOIRES */}
      <section style={{ padding: "0 0 90px" }}>
        <div className="ip-wrap">
          <Reveal>
            <StoryDrawer
              items={items}
              colonnes={4}
              pied={
                <a
                  href={ICLOSED_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="ip-btn ip-btn-nuit w-full justify-center"
                >
                  À mon tour — réserver mon bilan <span className="ip-arrow">→</span>
                </a>
              }
            />
          </Reveal>
        </div>
      </section>

      {/* L'EXPÉRIENCE INPOWHER */}
      <section style={{ padding: "0 0 40px" }}>
        <div className="ip-wrap">
          <div className="text-center" style={{ marginBottom: 44 }}>
            <Reveal>
              <p className="ip-section-label">L'expérience InPowher</p>
            </Reveal>
            <Reveal delay={100}>
              <h2
                className="ip-h1 mx-auto"
                style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", margin: "18px auto 0", maxWidth: 820 }}
              >
                La vie à l'intérieur,{" "}
                <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                  sans filtre.
                </span>
              </h2>
            </Reveal>
            <Reveal delay={170}>
              <p className="ip-lead mx-auto" style={{ color: "var(--ink-soft)", margin: "20px auto 0" }}>
                Les ateliers, les scènes, les fous rires, les voyages.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <ExperienceGallery />

      {/* CTA de fin */}
      <section style={{ padding: "76px 0 100px" }}>
        <div className="ip-wrap text-center">
          <Reveal>
            <h2
              className="ip-h1 mx-auto"
              style={{ fontSize: "clamp(1.7rem, 3.8vw, 2.7rem)", margin: 0, maxWidth: 720 }}
            >
              À ton tour{" "}
              <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                d'y être.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <div className="flex flex-wrap justify-center gap-3" style={{ marginTop: 32 }}>
              <Link to="/outils" className="ip-btn ip-btn-nuit">
                Outils de croissance offerts <span className="ip-arrow">→</span>
              </Link>
              <a href={ICLOSED_URL} target="_blank" rel="noreferrer" className="ip-btn ip-btn-light">
                Réserver un rendez-vous
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
