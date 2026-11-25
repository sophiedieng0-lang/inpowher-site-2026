import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router";
import DeleguerOuApprendre from "../components/DeleguerOuApprendre";
import GatedVideo from "../components/GatedVideo";
import LeadForm from "../components/LeadForm";
import Inclusions from "../components/Inclusions";
import Logo from "../components/Logo";
import Marquee from "../components/Marquee";
import ParcoursCards from "../components/ParcoursCards";
import Reveal from "../components/Reveal";
import Shapes from "../components/Shapes";
import SiteFooter from "../components/SiteFooter";
import Tilt from "../components/Tilt";
import { ECOLE, PARCOURS, TEMOIGNAGES, VIDEOS } from "../data/content";

/** Rend l'accroche avec le segment *en serif italique gris* */
function Accroche({ texte }: { texte: string }) {
  const parts = texte.split(/\*([^*]+)\*/g);
  return (
    <>
      {parts.map((p, i) =>
        i % 2 === 1 ? (
          <span key={i} className="ip-serif" style={{ color: "var(--ink-soft)" }}>
            {p}
          </span>
        ) : (
          <span key={i}>{p}</span>
        )
      )}
    </>
  );
}

export default function Parcours() {
  const { id } = useParams();
  const parcours = PARCOURS.find((p) => p.id === id);

  useEffect(() => {
    if (parcours) {
      document.documentElement.style.setProperty("--dye", parcours.dye);
      document.documentElement.style.setProperty("--dye-clair", parcours.dyeClair);
      localStorage.setItem("inpowher_parcours", parcours.id);
      window.scrollTo(0, 0);
    }
  }, [parcours]);

  if (!parcours) return <Navigate to="/" replace />;

  return (
    <div style={{ background: "var(--cream)", color: "var(--ink)" }}>
      {/* ---------- Barre du tunnel ---------- */}
      <header
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          background: "rgba(255,255,255,0.88)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          boxShadow: "0 1px 0 rgba(0,0,0,0.07)",
        }}
      >
        <div className="ip-wrap flex items-center justify-between gap-4" style={{ height: 76 }}>
          <Link to="/" aria-label="InPowher — accueil" style={{ textDecoration: "none" }}>
            <Logo height={22} />
            <span
              className="ip-serif block"
              style={{ fontSize: "0.98rem", color: "var(--ink-soft)", marginTop: 2 }}
            >
              parcours {parcours.marque}
            </span>
          </Link>
          <div className="flex items-center gap-5">
            <a href="#formation" className="ip-btn ip-btn-dye hidden sm:inline-flex" style={{ padding: "12px 22px", fontSize: "0.88rem" }}>
              Recevoir la formation offerte
            </a>
            <Link
              to="/#parcours"
              style={{ color: "var(--ink-soft)", textDecoration: "none", fontSize: "0.92rem", fontWeight: 500, whiteSpace: "nowrap" }}
            >
              Changer de parcours →
            </Link>
          </div>
        </div>
      </header>

      {/* ================= 1. HERO ================= */}
      <section className="relative overflow-hidden" style={{ padding: "clamp(130px, 15vw, 160px) 0 80px" }}>
        <Shapes />
        <div className="ip-wrap relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <Reveal>
            <p
              className="ip-section-label"
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "baseline",
                columnGap: 10,
                rowGap: 4,
                letterSpacing: "0.14em",
              }}
            >
              <span>{parcours.titre}</span>
              <span aria-hidden>→</span>
              <span>{parcours.marque}</span>
              <span style={{ opacity: 0.55 }}>· {parcours.repere}</span>
            </p>
            <h1 className="ip-h-display" style={{ fontSize: "clamp(2.2rem, 5vw, 3.9rem)", margin: "22px 0 0" }}>
              <Accroche texte={parcours.heroAccroche} />
            </h1>
            <p className="ip-lead" style={{ color: "var(--ink-soft)", margin: "24px 0 0" }}>
              {parcours.heroTexte}
            </p>
            <a href="#formation" className="ip-btn ip-btn-dye mt-8">
              Recevoir la formation offerte <span className="ip-arrow">→</span>
            </a>
          </Reveal>
          <Reveal delay={150}>
            <Tilt max={5}>
              <img
                src={parcours.photo}
                alt={`${parcours.titre} — parcours ${parcours.marque}`}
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
        items={[
          `Parcours ${parcours.marque}`,
          "Formation offerte",
          "Bilan business",
          "Acquisition client",
          "Trouver des clients",
        ]}
      />

      {/* ================= 2. TU TE RECONNAIS SI ================= */}
      <section style={{ padding: "0 0 90px" }}>
        <div className="ip-wrap" style={{ maxWidth: 900 }}>
          <Reveal>
            <p className="ip-section-label text-center">Ce parcours est pour toi si</p>
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-4" style={{ marginTop: 34 }}>
            {parcours.reconnais.map((r, i) => (
              <Reveal key={i} delay={i * 70}>
                <div
                  className="flex gap-3.5 items-start h-full"
                  style={{
                    padding: "22px 24px",
                    border: "1px solid rgba(0,0,0,0.08)",
                    borderRadius: 22,
                    fontSize: "1rem",
                    lineHeight: 1.5,
                  }}
                >
                  <span
                    className="grid place-items-center shrink-0"
                    style={{
                      width: 26,
                      height: 26,
                      borderRadius: "50%",
                      background: "var(--dye)",
                      color: "#fff",
                      fontSize: "0.75rem",
                      marginTop: 1,
                    }}
                  >
                    ✓
                  </span>
                  <span>{r}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 3. LA VSL ================= */}
      <section
        style={{
          padding: "clamp(56px, 7vw, 90px) 0",
          background: "var(--cream-2)",
          borderRadius: "var(--radius-lg)",
          margin: "0 24px 90px",
        }}
      >
        <div className="ip-wrap">
          <div className="max-w-3xl mx-auto text-center">
            <Reveal>
              <p className="ip-section-label">Formation offerte</p>
              <h2 className="ip-h1" style={{ fontSize: "clamp(1.7rem, 3.8vw, 2.8rem)", margin: "18px 0 0" }}>
                {parcours.vslTitre}
              </h2>
              <p className="ip-lead" style={{ color: "var(--ink-soft)", margin: "20px 0 0" }}>
                {parcours.vslTexte}
              </p>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <div className="max-w-3xl mx-auto" style={{ marginTop: 40 }}>
              <GatedVideo
                src={parcours.vsl}
                poster={VIDEOS.vslPoster}
                titre="Découvre notre méthode en 5 min"
                duree="5 min"
                parcours={parcours.id}
                apres={
                  <Inclusions
                    compact
                    marque={parcours.marque}
                    items={parcours.inclus ?? []}
                    duree={parcours.duree}
                    repere={parcours.repere}
                  />
                }
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= 4. LES 4 ÉTAPES ================= */}
      <section style={{ padding: "0 0 90px" }}>
        <div className="ip-wrap">
          <div className="text-center" style={{ marginBottom: 48 }}>
            <Reveal>
              <p className="ip-section-label">La méthode</p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="ip-h1" style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", margin: "18px 0 0" }}>
                Quatre étapes.{" "}
                <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                  Dans l'ordre.
                </span>
              </h2>
            </Reveal>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {parcours.etapes.map((e, i) => (
              <Reveal key={i} delay={i * 80}>
                <Tilt max={6} className="h-full">
                  <div className="ip-card h-full" style={{ padding: "36px 32px" }}>
                    <span
                      className="ip-num ip-serif ip-tilt-z-1"
                      style={{ fontSize: "2.6rem", color: "var(--ink-soft)" }}
                    >
                      0{i + 1}
                    </span>
                    <h3 className="ip-h2 ip-tilt-z-2" style={{ fontSize: "1.3rem", margin: "18px 0 0" }}>
                      {e.titre}
                    </h3>
                    <p
                      className="ip-tilt-z-3"
                      style={{ color: "var(--ink-soft)", fontSize: "0.98rem", margin: "12px 0 0" }}
                    >
                      {e.texte}
                    </p>
                  </div>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 4 bis. CE QUI EST INCLUS ================= */}
      {parcours.inclus && parcours.inclus.length > 0 && (
        <section style={{ padding: "0 0 90px" }}>
          <div className="ip-wrap">
            <Reveal>
              <Inclusions
                marque={parcours.marque}
                items={parcours.inclus}
                duree={parcours.duree}
                repere={parcours.repere}
              />
            </Reveal>
          </div>
        </section>
      )}

      {/* ================= 5. RESSOURCE + FORMULAIRE (le tunnel) ================= */}
      <section id="formation" style={{ padding: "0 0 90px", scrollMarginTop: 90 }}>
        <div className="ip-wrap">
          <Reveal>
            <div
              className="relative overflow-hidden"
              style={{
                background: "var(--ink)",
                color: "#fff",
                borderRadius: "var(--radius-lg)",
                padding: "clamp(40px, 6vw, 76px) clamp(28px, 5vw, 64px)",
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
              <div className="relative z-10 grid md:grid-cols-2 gap-12 lg:gap-16 items-start">
                <div>
                  <p className="ip-section-label ip-section-label-light">Ta ressource offerte</p>
                  <h2
                    className="ip-h1"
                    style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", margin: "18px 0 0", color: "#fff" }}
                  >
                    {parcours.ressource.titre}
                  </h2>
                  <p className="ip-lead" style={{ color: "rgba(255,255,255,0.7)", margin: "20px 0 0" }}>
                    {parcours.ressource.intro}
                  </p>
                  <ul className="mt-8 space-y-4 list-none p-0 m-0">
                    {parcours.ressource.benefices.map((b, i) => (
                      <li
                        key={i}
                        className="flex gap-3.5 items-start"
                        style={{ fontSize: "1rem", color: "rgba(255,255,255,0.88)" }}
                      >
                        <span
                          className="grid place-items-center shrink-0"
                          style={{
                            width: 26,
                            height: 26,
                            borderRadius: "50%",
                            background: "#fff",
                            color: "var(--ink)",
                            fontSize: "0.75rem",
                            marginTop: 2,
                          }}
                        >
                          ✓
                        </span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  style={{
                    background: "rgba(255,255,255,0.07)",
                    borderRadius: "var(--radius)",
                    padding: "clamp(26px, 3vw, 40px)",
                    border: "1px solid rgba(255,255,255,0.14)",
                  }}
                >
                  <p className="ip-h2" style={{ fontSize: "1.45rem", margin: 0, color: "#fff" }}>
                    Reçois-la maintenant.
                  </p>
                  <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.96rem", margin: "10px 0 24px" }}>
                    Ton email et ton WhatsApp : la ressource part tout de suite, et tu réserves ton
                    bilan business juste après.
                  </p>
                  <LeadForm parcours={parcours.marque} type="formation-offerte" nuit />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= 6. ELLES ================= */}
      <section style={{ padding: "0 0 90px" }}>
        <div className="ip-wrap">
          <Reveal>
            <blockquote className="max-w-3xl mx-auto text-center" style={{ margin: 0 }}>
              <p
                className="ip-serif"
                style={{
                  fontSize: "clamp(1.4rem, 3vw, 2rem)",
                  lineHeight: 1.4,
                  color: "var(--ink-soft)",
                  margin: 0,
                }}
              >
                « {parcours.citation.texte} »
              </p>
              <cite className="ip-label block not-italic" style={{ color: "var(--ink)", marginTop: 24 }}>
                {parcours.citation.auteur}
              </cite>
            </blockquote>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" style={{ marginTop: 64 }}>
            {TEMOIGNAGES.slice(0, 4).map((t, i) => (
              <Reveal key={t.id} delay={i * 80}>
                <Link to="/elles-l-ont-fait" className="ip-story block" style={{ textDecoration: "none" }}>
                  <span className="ip-story-media block">
                    <video src={t.video} poster={t.poster} muted loop autoPlay playsInline preload="none" />
                  </span>
                  <span className="block" style={{ marginTop: 14 }}>
                    <span className="ip-h2 block" style={{ fontSize: "1.1rem", margin: 0 }}>
                      {t.prenom}
                    </span>
                    <span
                      className="block"
                      style={{ color: "var(--ink-soft)", fontSize: "0.92rem", lineHeight: 1.45, marginTop: 5 }}
                    >
                      {t.phrase}
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200}>
            <div className="text-center" style={{ marginTop: 40 }}>
              <Link to="/elles-l-ont-fait" className="ip-btn ip-btn-light">
                Toutes leurs histoires <span className="ip-arrow">→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= 7. L'ÉCOLE ================= */}
      <section
        style={{
          padding: "clamp(56px, 7vw, 90px) 0",
          background: "var(--cream-2)",
          borderRadius: "var(--radius-lg)",
          margin: "0 24px 90px",
        }}
      >
        <div className="ip-wrap grid md:grid-cols-2 gap-12 items-start">
          <Reveal>
            <p className="ip-section-label">L'école InPowher</p>
            <h2 className="ip-h1" style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", margin: "18px 0 0" }}>
              Aller plus loin,{" "}
              <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                entourée.
              </span>
            </h2>
            <ul className="mt-8 space-y-4 list-none p-0 m-0">
              {ECOLE.points.map(
                (l, i) => (
                  <li key={i} className="flex gap-3.5 items-start" style={{ fontSize: "1rem" }}>
                    <span
                      className="grid place-items-center shrink-0"
                      style={{
                        width: 26,
                        height: 26,
                        borderRadius: "50%",
                        background: "var(--ink)",
                        color: "#fff",
                        fontSize: "0.75rem",
                        marginTop: 2,
                      }}
                    >
                      ✓
                    </span>
                    <span>{l}</span>
                  </li>
                )
              )}
            </ul>
          </Reveal>
          <Reveal delay={140}>
            <div className="ip-card" style={{ padding: "clamp(26px, 3vw, 40px)" }}>
              <p className="ip-h2" style={{ fontSize: "1.4rem", margin: 0 }}>
                Candidate à la prochaine promotion.
              </p>
              <p style={{ color: "var(--ink-soft)", fontSize: "0.96rem", margin: "10px 0 24px" }}>
                Dis-nous qui tu es et ce que tu veux construire. On te recontacte pour en parler.
              </p>
              <LeadForm
                parcours={parcours.marque}
                type="candidature-ecole"
                showWhatsapp={false}
                titreBouton="Envoyer ma candidature"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= 7 bis. TU DÉLÈGUES OU TU APPRENDS ================= */}
      <section style={{ padding: "0 0 100px" }}>
        <div className="ip-wrap">
          <DeleguerOuApprendre
            label="Une fois la méthode en main"
            intro="Tu peux appliquer la méthode toi-même, ou nous confier la production pendant que tu te concentres sur tes clients. On en parle en trente minutes."
          />
        </div>
      </section>

      {/* ================= 8. LES AUTRES PARCOURS ================= */}
      <section style={{ padding: "0 0 100px" }}>
        <div className="ip-wrap">
          <div className="text-center" style={{ marginBottom: 48 }}>
            <Reveal>
              <p className="ip-section-label">Pas sûre que ce soit le bon ?</p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="ip-h1" style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", margin: "18px 0 0" }}>
                Les autres{" "}
                <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                  parcours.
                </span>
              </h2>
            </Reveal>
          </div>
          <ParcoursCards exclude={parcours.id} compact />
          <Reveal delay={160}>
            <div className="text-center" style={{ marginTop: 40 }}>
              <Link to="/outils" className="ip-btn ip-btn-light">
                Outils de croissance offerts <span className="ip-arrow">→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
