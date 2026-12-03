import { useEffect } from "react";
import { Link } from "react-router";
import Marquee from "../components/Marquee";
import ParcoursCards from "../components/ParcoursCards";
import PlateformesMembres from "../components/PlateformesMembres";
import Ressources from "../components/Ressources";
import Reveal from "../components/Reveal";
import Shapes from "../components/Shapes";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import Tilt from "../components/Tilt";
import { ancreFormation, FORMATIONS, LUMA_URL, NIVEAUX, TEMOIGNAGES, WHATSAPP_CHAINE_URL } from "../data/content";

/** Les trois repères de la page — les mêmes que dans la lettre d'ouverture. */
const REPERES = [
  { chiffre: "6 000+", label: "membres" },
  { chiffre: "16", label: "pays" },
  { chiffre: "6 ans", label: "sur le terrain" },
];

export default function Outils() {
  useEffect(() => {
    document.documentElement.style.setProperty("--dye", "#111111");
    document.documentElement.style.setProperty("--dye-clair", "#565656");
    window.scrollTo(0, 0);
  }, []);

  /* Trois visages seulement : la page mène à « Elles l'ont fait », elle ne la remplace pas. */
  const apercu = TEMOIGNAGES.slice(0, 3);

  return (
    <div>
      <SiteHeader />

      {/* ================= HERO ================= */}
      <section style={{ padding: "clamp(40px, 6vw, 80px) 0 70px", position: "relative" }}>
        <Shapes />
        <div className="ip-wrap text-center" style={{ maxWidth: 860 }}>
          <Reveal>
            <span className="ip-section-label">Bibliothèque InPowher · accès offert</span>
          </Reveal>
          <Reveal delay={100}>
            <h1
              className="ip-h1"
              style={{ fontSize: "clamp(2.2rem, 5.4vw, 4rem)", margin: "22px 0 0" }}
            >
              Tout ce qu'on utilise pour trouver des clients.{" "}
              <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                On te le donne.
              </span>
            </h1>
          </Reveal>
          <Reveal delay={170}>
            <p
              className="ip-lead"
              style={{ color: "var(--ink-soft)", margin: "24px auto 0", maxWidth: "58ch" }}
            >
              Trames, protocoles, vidéos. Les mêmes que nos membres appliquent chaque semaine. Tu
              laisses tes coordonnées une fois, et tout s'ouvre.
            </p>
          </Reveal>

          <Reveal delay={230}>
            <div
              className="flex flex-wrap justify-center"
              style={{ gap: "clamp(28px, 6vw, 64px)", marginTop: 42 }}
            >
              {REPERES.map((r) => (
                <div key={r.label}>
                  <span className="ip-num" style={{ fontSize: "clamp(1.7rem, 4vw, 2.6rem)" }}>
                    {r.chiffre}
                  </span>
                  <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem", margin: "4px 0 0" }}>
                    {r.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <Marquee
        items={["Trames", "Protocoles", "Vidéos", "Acquisition client", "IA", "Croissance"]}
      />

      {/* ================= LA BIBLIOTHÈQUE ================= */}
      <section id="ressources" style={{ padding: "90px 0", scrollMarginTop: 90 }}>
        <div className="ip-wrap">
          <div className="text-center" style={{ marginBottom: 48 }}>
            <Reveal>
              <span className="ip-section-label">Les outils</span>
            </Reveal>
            <Reveal delay={100}>
              <h2
                className="ip-h1"
                style={{ fontSize: "clamp(2rem, 4.2vw, 3.2rem)", margin: "20px 0 0" }}
              >
                Pas de théorie.{" "}
                <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                  Ce qu'on applique vraiment.
                </span>
              </h2>
            </Reveal>
          </div>

          <Ressources />
        </div>
      </section>

      {/* ================= LES PLATEFORMES MEMBRES ================= */}
      <section
        id="plateformes"
        style={{ background: "var(--cream-2)", padding: "90px 0", scrollMarginTop: 96 }}
      >
        <div className="ip-wrap">
          <Reveal>
            <span className="ip-section-label">Ressources membres</span>
            <h2
              className="ip-h2"
              style={{ fontSize: "clamp(2rem,4vw,3.2rem)", margin: "16px 0 16px" }}
            >
              Les plateformes, déjà <span className="ip-serif">triées.</span>
            </h2>
            <p className="ip-lead" style={{ marginBottom: 44 }}>
              Neuf bibliothèques de référence, rangées par usage, pour ne pas perdre trois soirées
              à chercher par où commencer. L'accès s'ouvre avec ton espace membre.
            </p>
          </Reveal>
          <PlateformesMembres />
        </div>
      </section>

      {/* ================= LES TROIS PARCOURS ================= */}
      <section
        style={{
          padding: "90px 0",
          background: "var(--cream-2)",
          borderRadius: "var(--radius-lg)",
          margin: "0 24px 90px",
        }}
      >
        <div className="ip-wrap">
          <div className="text-center" style={{ marginBottom: 48 }}>
            <Reveal>
              <span className="ip-section-label">Aller plus loin</span>
            </Reveal>
            <Reveal delay={100}>
              <h2
                className="ip-h1"
                style={{ fontSize: "clamp(2rem, 4.2vw, 3.2rem)", margin: "20px 0 0" }}
              >
                Trois parcours,{" "}
                <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                  selon où tu en es.
                </span>
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p
                className="ip-lead"
                style={{ color: "var(--ink-soft)", margin: "18px auto 0", maxWidth: "54ch" }}
              >
                Les outils, tu peux les appliquer seule. Les parcours, c'est quand tu veux
                quelqu'un à côté de toi pendant que tu le fais.
              </p>
            </Reveal>
          </div>
          <ParcoursCards />
        </div>
      </section>

      {/* ================= LES FORMATIONS ================= */}
      <section style={{ padding: "0 0 90px" }}>
        <div className="ip-wrap">
          <div className="text-center" style={{ marginBottom: 44 }}>
            <Reveal>
              <span className="ip-section-label">L'école</span>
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
                En présentiel à Paris ou en ligne, finançables. Clique sur un bloc pour voir le
                programme complet.
              </p>
            </Reveal>
          </div>

          <Reveal delay={200}>
            <div
              className="ip-card grid md:grid-cols-3 gap-x-10 gap-y-8"
              style={{
                padding: "clamp(26px, 3vw, 40px)",
                maxWidth: 1040,
                marginLeft: "auto",
                marginRight: "auto",
              }}
            >
              {NIVEAUX.map((n) => (
                <div key={n.cle}>
                  <p className="ip-section-label" style={{ margin: 0 }}>
                    {n.cle}
                  </p>
                  <p
                    style={{
                      margin: "8px 0 0",
                      fontWeight: 600,
                      fontSize: "1rem",
                      lineHeight: 1.35,
                    }}
                  >
                    {n.titre}
                  </p>
                  <ul className="list-none p-0" style={{ margin: "14px 0 0" }}>
                    {FORMATIONS.filter((f) => f.niveau === n.cle).map((f, i) => (
                      <li
                        key={f.titre}
                        style={{ borderTop: i === 0 ? "none" : "1px solid var(--line)" }}
                      >
                        <Link
                          to={`/ecole#${ancreFormation(f.titre)}`}
                          className="flex items-baseline gap-3"
                          style={{
                            padding: "11px 0",
                            color: "var(--ink)",
                            textDecoration: "none",
                          }}
                        >
                          <span
                            aria-hidden
                            style={{
                              width: 6,
                              height: 6,
                              borderRadius: 999,
                              background: "var(--ink)",
                              flexShrink: 0,
                              transform: "translateY(-2px)",
                            }}
                          />
                          <span style={{ fontSize: "0.94rem", lineHeight: 1.4 }}>{f.titre}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={260}>
            <div className="text-center" style={{ marginTop: 34 }}>
              <Link to="/ecole" className="ip-btn ip-btn-nuit">
                Découvrir l'école <span className="ip-arrow">→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= LES LIVES ================= */}
      <section style={{ padding: "0 0 90px" }}>
        <div className="ip-wrap">
          <Reveal>
            <div
              className="relative overflow-hidden mx-auto"
              style={{
                background: "var(--ink)",
                color: "#fff",
                borderRadius: "var(--radius-lg)",
                padding: "clamp(44px, 6vw, 76px) clamp(28px, 5vw, 68px)",
                maxWidth: 940,
              }}
            >
              <span className="ip-section-label" style={{ color: "rgba(255,255,255,0.6)" }}>
                En direct · gratuit
              </span>
              <h2
                className="ip-h1"
                style={{ fontSize: "clamp(1.8rem, 3.8vw, 2.8rem)", margin: "18px 0 0", color: "#fff" }}
              >
                Les lives acquisition client{" "}
                <span className="ip-serif" style={{ color: "rgba(255,255,255,0.6)" }}>
                  et les ateliers.
                </span>
              </h2>
              <p
                style={{
                  color: "rgba(255,255,255,0.72)",
                  margin: "18px 0 0",
                  maxWidth: "56ch",
                  fontSize: "1.02rem",
                  lineHeight: 1.6,
                }}
              >
                Une heure, en direct, pour travailler ton acquisition avec nous. Les dates
                sortent sur notre page d'événements, et l'annonce passe d'abord sur la chaîne
                WhatsApp.
              </p>
              <div className="flex flex-wrap gap-3" style={{ marginTop: 32 }}>
                <a href={LUMA_URL} target="_blank" rel="noreferrer" className="ip-btn ip-btn-light">
                  Voir les prochaines dates <span className="ip-arrow">→</span>
                </a>
                <a
                  href={WHATSAPP_CHAINE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="ip-btn ip-btn-ghost-nuit"
                >
                  Rejoindre la chaîne WhatsApp
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= ELLES L'ONT FAIT ================= */}
      <section style={{ padding: "0 0 90px" }}>
        <div className="ip-wrap">
          <div className="text-center" style={{ marginBottom: 44 }}>
            <Reveal>
              <span className="ip-section-label">Elles l'ont fait</span>
            </Reveal>
            <Reveal delay={100}>
              <h2
                className="ip-h1"
                style={{ fontSize: "clamp(2rem, 4.2vw, 3.2rem)", margin: "20px 0 0" }}
              >
                Avant toi,{" "}
                <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                  elles ont commencé ici.
                </span>
              </h2>
            </Reveal>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            {apercu.map((t, i) => (
              <Reveal key={t.id} delay={i * 80}>
                <Tilt max={6}>
                  <Link to="/elles-l-ont-fait" className="ip-door h-full">
                    <img
                      src={t.poster}
                      alt={`${t.prenom} · ${t.activite}`}
                      loading="lazy"
                      style={{ aspectRatio: "4/5", objectFit: "cover", width: "100%" }}
                    />
                    <div className="flex flex-col gap-2" style={{ padding: "22px 22px 24px" }}>
                      <h3 className="ip-h2 ip-tilt-z-2" style={{ fontSize: "1.15rem", margin: 0 }}>
                        {t.prenom}
                      </h3>
                      <p
                        className="ip-serif ip-tilt-z-3"
                        style={{ color: "var(--ink-soft)", fontSize: "1rem", margin: 0 }}
                      >
                        {t.phrase}
                      </p>
                    </div>
                  </Link>
                </Tilt>
              </Reveal>
            ))}
          </div>

          <Reveal delay={240}>
            <div className="text-center" style={{ marginTop: 34 }}>
              <Link to="/elles-l-ont-fait" className="ip-btn ip-btn-light">
                Voir tous leurs parcours <span className="ip-arrow">→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
