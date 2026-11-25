import { useEffect } from "react";
import { Link } from "react-router";
import FormulaireExterne from "../components/FormulaireExterne";
import Marquee from "../components/Marquee";
import Reveal from "../components/Reveal";
import Shapes from "../components/Shapes";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import Tilt from "../components/Tilt";
import { ancreFormation, ECOLE, FORMATIONS, NIVEAUX, PEDAGOGIE, PHOTOS } from "../data/content";

/* Les deux façons de suivre une formation InPowher. */
const FORMATS = [
  {
    cle: "presentiel",
    label: "En présentiel",
    lieu: "Paris",
    accroche: "Tu viens, tu travailles, tu repars avec du concret.",
    texte:
      "Six salles de formation sur deux étages, un Lab IA à Paris 2ᵉ, un espace de coworking — et des salles à Dakar. Tu travailles à côté d'autres femmes qui construisent, et c'est souvent là que les choses se débloquent.",
    points: [
      "Ateliers en petit groupe",
      "Accès au coworking entre les séances",
      "Le Lab IA pour produire sur place",
      "Les rencontres qui ne se font pas derrière un écran",
    ],
  },
  {
    cle: "ligne",
    label: "En ligne",
    lieu: "Depuis partout",
    accroche: "Le même programme, à ton rythme, où que tu sois.",
    texte:
      "Même contenu, mêmes intervenantes, mêmes livrables. Les sessions en direct sont enregistrées, et la permanence business hebdomadaire se tient en visio. C'est le format de nos élèves à Dakar, Abidjan, Montréal ou Dubaï.",
    points: [
      "Sessions en direct, puis replay",
      "La permanence business chaque semaine",
      "La communauté en ligne toute l'année",
      "16 pays francophones déjà représentés",
    ],
  },
];

export default function Ecole() {
  useEffect(() => {
    document.documentElement.style.setProperty("--dye", "#111111");
    document.documentElement.style.setProperty("--dye-clair", "#565656");
    window.scrollTo(0, 0);
  }, []);

  return (
    <div style={{ background: "var(--cream)", color: "var(--ink)" }}>
      <SiteHeader />

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden" style={{ padding: "170px 0 80px" }}>
        <Shapes />
        <div className="ip-wrap relative z-10 grid md:grid-cols-2 gap-14 items-center">
          <Reveal>
            <span className="ip-section-label">L'InPowher School</span>
            <h1
              className="ip-h-display"
              style={{ fontSize: "clamp(2.4rem, 5.4vw, 4.2rem)", margin: "26px 0 0" }}
            >
              Plus qu'une école,{" "}
              <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                un espace pour concrétiser tes idées.
              </span>
            </h1>
            <p className="ip-lead" style={{ color: "var(--ink-soft)", margin: "24px 0 0" }}>
              {ECOLE.sousTitre} Quatre formations, deux formats, et une règle : tu ne repars jamais
              d'une séance avec seulement des notes.
            </p>
            <div className="flex flex-wrap gap-3" style={{ marginTop: 36 }}>
              <a href="#formations" className="ip-btn ip-btn-nuit">
                Voir les formations <span className="ip-arrow">→</span>
              </a>
              <a href="#candidature" className="ip-btn">
                Déposer ma candidature
              </a>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <Tilt max={5}>
              <img
                src={PHOTOS.ecoleCowork}
                alt="Des élèves au travail dans l'espace de coworking de l'InPowher School"
                className="ip-photo"
                style={{
                  width: "100%",
                  aspectRatio: "4/5",
                  objectFit: "cover",
                  borderRadius: "var(--radius-lg)",
                  boxShadow: "var(--shadow)",
                }}
              />
            </Tilt>
          </Reveal>
        </div>
      </section>

      <Marquee
        items={["Marketing & IA", "Vente", "E-commerce", "Entreprendre", "Paris", "En ligne"]}
      />

      {/* ================= LES DEUX FORMATS ================= */}
      <section style={{ padding: "90px 0 0" }}>
        <div className="ip-wrap">
          <div className="text-center" style={{ marginBottom: 56 }}>
            <Reveal>
              <span className="ip-section-label">Deux façons de suivre</span>
            </Reveal>
            <Reveal delay={100}>
              <h2
                className="ip-h1"
                style={{ fontSize: "clamp(2rem, 4.2vw, 3.2rem)", margin: "20px 0 0" }}
              >
                En présentiel{" "}
                <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                  ou en ligne.
                </span>
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p
                className="ip-lead"
                style={{ color: "var(--ink-soft)", margin: "18px auto 0", maxWidth: "52ch" }}
              >
                Le même programme, les mêmes intervenantes, les mêmes livrables. Tu choisis selon ta
                vie, pas selon ton budget.
              </p>
            </Reveal>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {FORMATS.map((f, i) => (
              <Reveal key={f.cle} delay={i * 100}>
                <div className="ip-card h-full" style={{ padding: "clamp(32px, 4vw, 48px)" }}>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="ip-h2" style={{ fontSize: "clamp(1.4rem, 2.6vw, 1.9rem)", margin: 0 }}>
                      {f.label}
                    </h3>
                    <span
                      style={{
                        border: "1px solid var(--line)",
                        borderRadius: 999,
                        padding: "6px 14px",
                        fontSize: "0.82rem",
                        color: "var(--ink-soft)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {f.lieu}
                    </span>
                  </div>

                  <p
                    className="ip-serif"
                    style={{ fontSize: "1.15rem", color: "var(--ink-soft)", margin: "14px 0 0" }}
                  >
                    {f.accroche}
                  </p>

                  <p style={{ fontSize: "0.98rem", margin: "20px 0 0", lineHeight: 1.6 }}>
                    {f.texte}
                  </p>

                  <ul className="list-none p-0" style={{ margin: "26px 0 0" }}>
                    {f.points.map((pt, j) => (
                      <li
                        key={pt}
                        className="flex items-start gap-3.5"
                        style={{
                          padding: "13px 0",
                          borderTop: j === 0 ? "1px solid var(--line)" : "1px solid var(--line)",
                        }}
                      >
                        <span
                          aria-hidden
                          className="shrink-0 flex items-center justify-center"
                          style={{
                            width: 22,
                            height: 22,
                            borderRadius: 999,
                            background: "var(--ink)",
                            color: "#fff",
                            fontSize: "0.65rem",
                            marginTop: 2,
                          }}
                        >
                          ✓
                        </span>
                        <span style={{ fontSize: "0.96rem", lineHeight: 1.5 }}>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= LE CATALOGUE, PAR NIVEAU ================= */}
      <section id="formations" style={{ padding: "90px 0", scrollMarginTop: 90 }}>
        <div className="ip-wrap">
          <div className="text-center" style={{ marginBottom: 56 }}>
            <Reveal>
              <span className="ip-section-label">Le catalogue</span>
            </Reveal>
            <Reveal delay={100}>
              <h2
                className="ip-h1"
                style={{ fontSize: "clamp(2rem, 4.2vw, 3.2rem)", margin: "20px 0 0" }}
              >
                Les formations{" "}
                <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                  disponibles.
                </span>
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p
                className="ip-lead"
                style={{ color: "var(--ink-soft)", margin: "18px auto 0", maxWidth: "54ch" }}
              >
                Plusieurs blocs de compétences. Tu peux en suivre un seul ou les cumuler —
                l'essentiel, c'est de mettre en application.
              </p>
            </Reveal>
          </div>

          {/* --- Les blocs, rangés par niveau --- */}
          {NIVEAUX.map((n, ni) => {
            const blocs = FORMATIONS.filter((f) => f.niveau === n.cle);
            /* L'alternance noir/blanc court d'un niveau à l'autre : deux cartes
               voisines ne sont jamais de la même couleur, même à la jonction. */
            const depart = FORMATIONS.filter(
              (f) => NIVEAUX.findIndex((x) => x.cle === f.niveau) < ni
            ).length;

            return (
              <div key={n.cle} id={n.cle.toLowerCase()} style={{ scrollMarginTop: 100 }}>
                <Reveal>
                  <div
                    style={{
                      borderTop: "1px solid var(--line)",
                      paddingTop: 34,
                      marginTop: ni === 0 ? 0 : 56,
                      marginBottom: 30,
                    }}
                  >
                    <span className="ip-section-label">Niveau {ni + 1}</span>
                    <h3
                      className="ip-h1"
                      style={{
                        fontSize: "clamp(1.7rem, 3.4vw, 2.5rem)",
                        margin: "14px 0 0",
                      }}
                    >
                      {n.cle}{" "}
                      <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                        — {n.titre.toLowerCase()}.
                      </span>
                    </h3>
                    <p
                      style={{
                        color: "var(--ink-soft)",
                        margin: "12px 0 0",
                        maxWidth: "58ch",
                        fontSize: "1.02rem",
                      }}
                    >
                      {n.phrase}
                    </p>
                  </div>
                </Reveal>

                <div className="space-y-6">
                  {blocs.map((f, j) => {
                    const i = depart + j;
                    /* Une carte sur deux en noir : l'œil se repose et on voit où
                       commence et où finit chaque bloc. */
                    const sombre = i % 2 === 1;
              const t = {
                fond: sombre ? "var(--ink)" : "#fff",
                bord: sombre ? "1px solid rgba(255,255,255,0.14)" : "1px solid rgba(0,0,0,0.07)",
                texte: sombre ? "#fff" : "var(--ink)",
                doux: sombre ? "rgba(255,255,255,0.72)" : "var(--ink-soft)",
                trait: sombre ? "1px solid rgba(255,255,255,0.16)" : "1px solid var(--line)",
                pastilleBord: sombre ? "1px solid rgba(255,255,255,0.24)" : "1px solid var(--line)",
                pucheFond: sombre ? "#fff" : "var(--ink)",
                pucheTexte: sombre ? "var(--ink)" : "#fff",
              };

              return (
                <Reveal key={f.titre} delay={i * 70}>
                  <div
                    id={ancreFormation(f.titre)}
                    className="ip-card"
                    style={{
                      padding: "clamp(32px, 4vw, 52px)",
                      background: t.fond,
                      border: t.bord,
                      color: t.texte,
                      scrollMarginTop: 100,
                    }}
                  >
                    <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
                      {/* Gauche : identité de la formation */}
                      <div className="lg:col-span-5">
                        <h3
                          className="ip-h2"
                          style={{
                            fontSize: "clamp(1.4rem, 2.6vw, 1.9rem)",
                            margin: 0,
                            color: t.texte,
                          }}
                        >
                          {f.titre}
                        </h3>
                        {f.sousTitre && (
                          <p
                            className="ip-label"
                            style={{ color: t.doux, margin: "8px 0 0", fontSize: "0.8rem" }}
                          >
                            {f.sousTitre}
                          </p>
                        )}
                        <p
                          className="ip-serif"
                          style={{ fontSize: "1.1rem", color: t.doux, margin: "14px 0 0" }}
                        >
                          {f.promesse}
                        </p>

                        {/* Pas de durée affichée : seulement le format. */}
                        <div className="flex flex-wrap gap-2" style={{ marginTop: 22 }}>
                          {[f.formats].map((p) => (
                            <span
                              key={p}
                              style={{
                                border: t.pastilleBord,
                                borderRadius: 999,
                                padding: "6px 14px",
                                fontSize: "0.82rem",
                                color: t.doux,
                              }}
                            >
                              {p}
                            </span>
                          ))}
                        </div>

                        <a
                          href="#candidature"
                          className={`ip-btn ${sombre ? "ip-btn-light" : "ip-btn-dye"}`}
                          style={{ marginTop: 26 }}
                        >
                          Candidater à {f.titre} <span className="ip-arrow">→</span>
                        </a>
                      </div>

                      {/* Droite : ce que tu sais faire à la fin */}
                      <div className="lg:col-span-7">
                        <p className="ip-section-label" style={{ margin: 0, color: t.doux }}>
                          À la fin, tu sais
                        </p>
                        <ul className="list-none p-0" style={{ margin: "18px 0 0" }}>
                          {f.aLaFin.map((item, j) => (
                            <li
                              key={item}
                              className="flex items-start gap-3.5"
                              style={{
                                padding: "14px 0",
                                borderTop: j === 0 ? "none" : t.trait,
                              }}
                            >
                              <span
                                aria-hidden
                                className="shrink-0 flex items-center justify-center"
                                style={{
                                  width: 24,
                                  height: 24,
                                  borderRadius: 999,
                                  background: t.pucheFond,
                                  color: t.pucheTexte,
                                  fontSize: "0.7rem",
                                  marginTop: 2,
                                }}
                              >
                                ✓
                              </span>
                              <span
                                style={{ fontSize: "1rem", lineHeight: 1.5, color: t.texte }}
                              >
                                {item}
                              </span>
                            </li>
                          ))}
                        </ul>
                        <p
                          style={{
                            marginTop: 22,
                            paddingTop: 18,
                            borderTop: t.trait,
                            fontSize: "0.92rem",
                            color: t.doux,
                          }}
                        >
                          <strong style={{ color: t.texte }}>Pour entrer :</strong> {f.prerequis}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================= LA PÉDAGOGIE ================= */}
      <section
        style={{
          padding: "90px 0",
          background: "var(--cream-2)",
          borderRadius: "var(--radius-lg)",
          margin: "0 24px 90px",
        }}
      >
        <div className="ip-wrap">
          <div className="text-center" style={{ marginBottom: 56 }}>
            <Reveal>
              <span className="ip-section-label">Notre pédagogie</span>
            </Reveal>
            <Reveal delay={100}>
              <h2
                className="ip-h1"
                style={{ fontSize: "clamp(2rem, 4.2vw, 3.2rem)", margin: "20px 0 0" }}
              >
                On ne t'apprend pas à comprendre.{" "}
                <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                  On t'apprend à faire.
                </span>
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p
                className="ip-lead"
                style={{ color: "var(--ink-soft)", margin: "18px auto 0", maxWidth: "56ch" }}
              >
                Six principes, repris des meilleures écoles de commerce et adaptés à des femmes qui
                ont déjà une activité à faire tourner.
              </p>
            </Reveal>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PEDAGOGIE.map((p, i) => (
              <Reveal key={p.titre} delay={i * 60}>
                <div className="ip-card h-full" style={{ padding: "32px 30px" }}>
                  <h3 className="ip-h2" style={{ fontSize: "1.15rem", margin: 0, lineHeight: 1.35 }}>
                    {p.titre}
                  </h3>
                  <p
                    style={{
                      color: "var(--ink-soft)",
                      fontSize: "0.96rem",
                      margin: "14px 0 0",
                      lineHeight: 1.6,
                    }}
                  >
                    {p.texte}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

        </div>
      </section>

      {/* ================= LES MOYENS ================= */}
      <section style={{ padding: "0 0 90px" }}>
        <div className="ip-wrap">
          <Reveal>
            <div
              className="ip-card"
              style={{ padding: "clamp(36px, 5vw, 56px) clamp(28px, 4vw, 52px)" }}
            >
              <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                <div className="lg:col-span-5">
                  <span className="ip-section-label">Les moyens</span>
                  <h2
                    className="ip-h1"
                    style={{ fontSize: "clamp(1.7rem, 3.4vw, 2.5rem)", margin: "18px 0 0" }}
                  >
                    Ce dont tu disposes{" "}
                    <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                      en entrant.
                    </span>
                  </h2>
                </div>
                <ul className="lg:col-span-7 list-none p-0 m-0">
                  {ECOLE.points.map((pt, i) => (
                    <li
                      key={pt}
                      className="flex items-start gap-4"
                      style={{
                        padding: "16px 0",
                        borderTop: i === 0 ? "none" : "1px solid var(--line)",
                      }}
                    >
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
                      <span style={{ fontSize: "1rem", lineHeight: 1.5 }}>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= CANDIDATURE ================= */}
      <section id="candidature" style={{ padding: "0 0 100px", scrollMarginTop: 90 }}>
        <div className="ip-wrap">
          <Reveal>
            <div
              className="relative overflow-hidden"
              style={{
                background: "var(--ink)",
                color: "#fff",
                borderRadius: "var(--radius-lg)",
                padding: "clamp(40px, 6vw, 72px) clamp(28px, 5vw, 64px)",
              }}
            >
              <div
                className="absolute rounded-full"
                style={{
                  width: 480,
                  height: 480,
                  top: -220,
                  right: -160,
                  background: "radial-gradient(circle, rgba(255,255,255,0.12), transparent 65%)",
                }}
              />
              <div className="relative z-10 grid md:grid-cols-2 gap-12 items-start">
                <div>
                  <span className="ip-section-label ip-section-label-light">Candidater</span>
                  <h2
                    className="ip-h1"
                    style={{
                      fontSize: "clamp(1.9rem, 4vw, 3rem)",
                      margin: "22px 0 0",
                      color: "#fff",
                    }}
                  >
                    Dis-nous où tu en es,{" "}
                    <span className="ip-serif" style={{ color: "rgba(255,255,255,0.55)" }}>
                      on te dit par quoi commencer.
                    </span>
                  </h2>
                  <p className="ip-lead" style={{ color: "rgba(255,255,255,0.7)", margin: "22px 0 0" }}>
                    Remplis le formulaire : on revient vers toi avec la formation qui correspond à ton
                    stade, le format le plus adapté, les dates et le tarif. Aucune inscription ne se
                    fait sans qu'on se parle d'abord.
                  </p>
                  <div
                    style={{
                      marginTop: 28,
                      paddingTop: 22,
                      borderTop: "1px solid rgba(255,255,255,0.16)",
                    }}
                  >
                    <p
                      style={{ color: "rgba(255,255,255,0.88)", margin: 0, fontSize: "0.96rem" }}
                    >
                      Tu hésites entre deux formations ? Commence par les{" "}
                      <Link
                        to="/parcours"
                        style={{ color: "#fff", textDecoration: "underline" }}
                      >
                        trois parcours
                      </Link>{" "}
                      — ils t'orientent en deux minutes.
                    </p>
                  </div>
                </div>
                <div
                  style={{
                    background: "rgba(255,255,255,0.07)",
                    borderRadius: "var(--radius)",
                    padding: "clamp(14px, 1.6vw, 20px)",
                    border: "1px solid rgba(255,255,255,0.14)",
                  }}
                >
                  <FormulaireExterne titre="Candidature — InPowher School" />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
