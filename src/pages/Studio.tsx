import { useEffect, useMemo, useRef } from "react";
import { Link } from "react-router";
import DeleguerOuApprendre from "../components/DeleguerOuApprendre";
import Faq from "../components/Faq";
import LeadForm from "../components/LeadForm";
import Marquee from "../components/Marquee";
import Reveal from "../components/Reveal";
import Shapes from "../components/Shapes";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import StoryDrawer, { type StoryItem } from "../components/StoryDrawer";
import Tilt from "../components/Tilt";
import {
  FAQ_STUDIO,
  ICLOSED_URL,
  PHOTOS,
  STUDIO_BUNNY,
  STUDIO_GALERIE_BUNNY,
  STUDIO_CAS,
  STUDIO_MODULES,
  STUDIO_OFFRE,
  STUDIO_SCALER,
  STUDIO_PILIERS,
  STUDIO_SECTEURS,
  VIDEOS,
} from "../data/content";

/** Une démo de cas d'usage : muette, en boucle, jouée seulement quand elle est visible. */
function ClipCas({ video, poster, titre }: { video: string; poster: string; titre: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (el.preload === "none") el.preload = "auto";
          el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={video}
      poster={poster}
      aria-label={titre}
      muted
      loop
      playsInline
      preload="none"
      style={{
        width: "100%",
        aspectRatio: "16/9",
        objectFit: "cover",
        borderRadius: 20,
        display: "block",
        background: "#f3f3f3",
      }}
    />
  );
}

const sectionGrise = {
  padding: "clamp(56px, 7vw, 90px) 0",
  background: "var(--cream-2)",
  borderRadius: "var(--radius-lg)",
  margin: "0 24px 90px",
};

export default function Studio() {
  useEffect(() => {
    document.documentElement.style.setProperty("--dye", "#111111");
    document.documentElement.style.setProperty("--dye-clair", "#565656");
    window.scrollTo(0, 0);
  }, []);

  /* Le portfolio : chaque vignette porte son secteur, pas un numéro */
  const realisations: StoryItem[] = useMemo(() => {
    const videos: StoryItem[] = VIDEOS.studio.map((v, i) => ({
      id: `v${i}`,
      titre: STUDIO_SECTEURS[i] ?? "Campagne",
      phrase: "Vidéo courte, format vertical.",
      poster: VIDEOS.studioPosters[i],
      video: v,
    }));
    const photos: StoryItem[] = PHOTOS.studio.slice(4, 12).map((p, i) => ({
      id: `p${i}`,
      titre: STUDIO_SECTEURS[videos.length + i] ?? "Campagne",
      phrase: "Visuels produit, déclinés.",
      poster: p,
    }));
    return [...videos, ...photos];
  }, []);

  return (
    <div style={{ background: "var(--cream)", color: "var(--ink)" }}>
      <SiteHeader />

      {/* ================= HERO ================= */}
      <section
        className="relative overflow-hidden text-center"
        style={{ padding: "clamp(150px, 17vw, 190px) 0 0" }}
      >
        <Shapes />
        <div className="ip-wrap relative z-10">
          <Reveal>
            <p className="ip-section-label">InPowher Studio</p>
          </Reveal>

          <Reveal delay={100}>
            <h1
              className="ip-h-display mx-auto"
              style={{ fontSize: "clamp(2.4rem, 5.8vw, 4.4rem)", margin: "20px auto 0", maxWidth: 900 }}
            >
              Un studio de création{" "}
              <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                pour les femmes qui vendent.
              </span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p
              className="mx-auto"
              style={{
                color: "var(--ink)",
                maxWidth: 780,
                margin: "26px auto 0",
                fontSize: "clamp(1.15rem, 2.2vw, 1.5rem)",
                fontWeight: 600,
                lineHeight: 1.4,
                letterSpacing: "-0.01em",
              }}
            >
Une seule photo produit. Trente contenus différents.
            </p>
          </Reveal>

          <Reveal delay={230}>
            <p className="ip-lead mx-auto" style={{ color: "var(--ink-soft)", margin: "22px auto 0" }}>
              Direction artistique, déclinaisons, campagnes.{" "}
              <strong style={{ color: "var(--ink)", fontWeight: 600 }}>
                Et on poste pour toi, tous les jours.
              </strong>
            </p>
          </Reveal>

          <Reveal delay={330}>
            <div className="flex flex-wrap justify-center gap-3" style={{ marginTop: 34 }}>
              <a href="#brief" className="ip-btn ip-btn-nuit">
                Travailler avec le studio <span className="ip-arrow">→</span>
              </a>
              <a href="#realisations" className="ip-btn ip-btn-light">
                Voir le portfolio
              </a>
            </div>
          </Reveal>
        </div>

        {/* Bande d'images sous le hero */}
        <Reveal delay={380}>
          <div className="ip-wrap" style={{ marginTop: "clamp(48px, 6vw, 72px)" }}>
            <div className="grid grid-cols-2 md:grid-cols-6 gap-3 md:gap-4">
              {PHOTOS.studio.slice(0, 6).map((p, i) => (
                <img
                  key={i}
                  src={p}
                  alt="Production du studio InPowher"
                  className="ip-photo"
                  style={{
                    width: "100%",
                    aspectRatio: i % 2 === 0 ? "3/4" : "4/5",
                    objectFit: "cover",
                    borderRadius: 22,
                    boxShadow: "var(--shadow-sm)",
                    marginTop: i % 2 === 1 ? 24 : 0,
                  }}
                />
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <Marquee
        items={[
          "Direction artistique",
          "Shooting produit",
          "Vidéos courtes",
          "Campagnes",
          "Image de marque",
        ]}
      />

      {/* ================= LA VIDÉO DU STUDIO ================= */}
      <section style={{ padding: "40px 0 90px" }}>
        <div className="ip-wrap" style={{ maxWidth: 1000 }}>
          <Reveal>
            <div
              style={{
                borderRadius: "var(--radius-lg)",
                overflow: "hidden",
                boxShadow: "var(--shadow)",
                background: "var(--ink)",
                position: "relative",
                aspectRatio: "16/9",
              }}
            >
              <iframe
                src={STUDIO_BUNNY}
                title="Le studio InPowher en vidéo"
                loading="lazy"
                allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= CAS D'USAGE ================= */}
      <section style={{ padding: "0 0 90px" }}>
        <div className="ip-wrap">
          <div className="text-center" style={{ marginBottom: 56 }}>
            <Reveal>
              <p className="ip-section-label">Cas d'usage</p>
            </Reveal>
            <Reveal delay={100}>
              <h2
                className="ip-h1 mx-auto"
                style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", margin: "18px auto 0", maxWidth: 820 }}
              >
                Transforme ton produit en{" "}
                <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                  contenu qui vend.
                </span>
              </h2>
            </Reveal>
            <Reveal delay={170}>
              <p className="ip-lead mx-auto" style={{ color: "var(--ink-soft)", margin: "20px auto 0" }}>
                Quatre transformations réelles, quelques secondes chacune.
              </p>
            </Reveal>
          </div>

          <div style={{ display: "grid", gap: "clamp(40px, 6vw, 72px)" }}>
            {STUDIO_CAS.map((c, i) => (
              <Reveal key={c.id} delay={60}>
                <div className="grid lg:grid-cols-12 gap-7 lg:gap-12 items-center">
                  <div
                    className={`lg:col-span-7 ${i % 2 === 1 ? "lg:order-2" : ""}`}
                  >
                    <ClipCas video={c.video} poster={c.poster} titre={c.titre} />
                  </div>

                  <div className={`lg:col-span-5 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                    <span
                      style={{
                        display: "inline-block",
                        fontSize: "0.7rem",
                        textTransform: "uppercase",
                        letterSpacing: "0.09em",
                        fontWeight: 600,
                        padding: "6px 12px",
                        borderRadius: 99,
                        background: "var(--ink)",
                        color: "#fff",
                      }}
                    >
                      {c.badge}
                    </span>

                    <h3
                      className="ip-h2"
                      style={{ fontSize: "clamp(1.25rem, 2.4vw, 1.7rem)", margin: "18px 0 0" }}
                    >
                      {c.titre}
                    </h3>

                    <p
                      style={{
                        color: "var(--ink-soft)",
                        fontSize: "1.02rem",
                        lineHeight: 1.68,
                        margin: "14px 0 0",
                      }}
                    >
                      {c.texte}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= NOTRE OFFRE ================= */}
      <section style={sectionGrise}>
        <div className="ip-wrap">
          <div className="text-center" style={{ marginBottom: 56 }}>
            <Reveal>
              <p className="ip-section-label">Notre offre</p>
            </Reveal>
            <Reveal delay={100}>
              <h2
                className="ip-h1 mx-auto"
                style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", margin: "18px auto 0", maxWidth: 820 }}
              >
                On ne te vend pas des images.{" "}
                <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                  On tient ta présence, de bout en bout.
                </span>
              </h2>
            </Reveal>
            <Reveal delay={170}>
              <p className="ip-lead mx-auto" style={{ color: "var(--ink-soft)", margin: "20px auto 0" }}>
                Quatre étapes, dans cet ordre. Chacune sert la suivante.
              </p>
            </Reveal>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STUDIO_OFFRE.map((e, i) => (
              <Reveal key={e.n} delay={i * 90}>
                <div className="ip-card h-full" style={{ padding: "34px 28px" }}>
                  <span
                    className="ip-num ip-serif"
                    style={{ fontSize: "2.4rem", color: "var(--ink-soft)", lineHeight: 1 }}
                  >
                    {e.n}
                  </span>
                  <h3 className="ip-h2" style={{ fontSize: "1.16rem", margin: "18px 0 0" }}>
                    {e.titre}
                  </h3>
                  <p
                    style={{
                      color: "var(--ink-soft)",
                      fontSize: "0.96rem",
                      lineHeight: 1.66,
                      margin: "12px 0 0",
                    }}
                  >
                    {e.texte}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200}>
            <div className="text-center" style={{ marginTop: 48 }}>
              <a href="#brief" className="ip-btn ip-btn-nuit">
                Confier mon contenu au studio <span className="ip-arrow">→</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= SCALER ================= */}
      <section style={{ padding: "0 0 90px" }}>
        <div className="ip-wrap grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <Reveal>
            <div>
              <p className="ip-section-label">{STUDIO_SCALER.label}</p>

              <p
                className="ip-serif"
                style={{
                  fontSize: "clamp(1.45rem, 3vw, 2.05rem)",
                  lineHeight: 1.28,
                  margin: "16px 0 0",
                }}
              >
                {STUDIO_SCALER.hook}
              </p>

              <p
                style={{
                  color: "var(--ink-soft)",
                  fontSize: "1.04rem",
                  lineHeight: 1.66,
                  margin: "20px 0 0",
                }}
              >
                {STUDIO_SCALER.headline}
                <strong style={{ color: "var(--ink)", fontWeight: 600 }}>
                  {STUDIO_SCALER.headlineFin}
                </strong>
              </p>

              <ul className="list-none p-0" style={{ margin: "28px 0 0", display: "grid", gap: 14 }}>
                {STUDIO_SCALER.liste.map((l) => (
                  <li
                    key={l}
                    className="flex gap-3.5 items-start"
                    style={{ fontSize: "0.98rem", lineHeight: 1.58 }}
                  >
                    <span
                      aria-hidden
                      className="grid place-items-center shrink-0"
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: "50%",
                        background: "var(--ink)",
                        color: "#fff",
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
          </Reveal>

          <Reveal delay={140}>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {PHOTOS.studio.slice(6, 10).map((p, j) => (
                <img
                  key={p}
                  src={p}
                  alt="Déclinaison publicitaire produite par le studio InPowher"
                  loading="lazy"
                  className="ip-photo"
                  style={{
                    width: "100%",
                    aspectRatio: j % 3 === 0 ? "3/4" : "1/1",
                    objectFit: "cover",
                    borderRadius: 20,
                    boxShadow: "var(--shadow-sm)",
                    marginTop: j % 2 === 1 ? 22 : 0,
                  }}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= LA MOSAÏQUE ================= */}
      <section style={{ padding: "0 0 90px" }}>
        <div className="ip-wrap">
          <div className="text-center" style={{ marginBottom: 40 }}>
            <Reveal>
              <p className="ip-section-label">Le studio en production</p>
            </Reveal>
            <Reveal delay={100}>
              <h2
                className="ip-h1 mx-auto"
                style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", margin: "18px auto 0", maxWidth: 760 }}
              >
                Des visuels qui se ressemblent,{" "}
                <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                  sans jamais se répéter.
                </span>
              </h2>
            </Reveal>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {/* La vidéo ouvre la galerie, sur deux colonnes */}
            <Reveal className="col-span-2">
              <div
                style={{
                  borderRadius: 18,
                  overflow: "hidden",
                  boxShadow: "var(--shadow-sm)",
                  background: "var(--ink)",
                  position: "relative",
                  aspectRatio: "16/9",
                  height: "100%",
                }}
              >
                <iframe
                  src={STUDIO_GALERIE_BUNNY}
                  title="Une production du studio InPowher"
                  loading="lazy"
                  allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
                />
              </div>
            </Reveal>

            {PHOTOS.studio.slice(0, 18).map((p, i) => (
              <Reveal key={p} delay={(i % 4) * 60}>
                <img
                  src={p}
                  alt="Visuel produit par le studio InPowher"
                  loading="lazy"
                  className="ip-photo"
                  style={{
                    width: "100%",
                    aspectRatio: i % 5 === 0 ? "3/4" : i % 3 === 0 ? "4/5" : "1/1",
                    objectFit: "cover",
                    borderRadius: 18,
                    boxShadow: "var(--shadow-sm)",
                  }}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CE QUE ÇA CHANGE ================= */}
      <section style={sectionGrise}>
        <div className="ip-wrap">
          <div className="text-center" style={{ marginBottom: 52 }}>
            <Reveal>
              <p className="ip-section-label">Ce que ça change</p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="ip-h1" style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", margin: "18px 0 0" }}>
                Une offre claire{" "}
                <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                  mérite d'être vue.
                </span>
              </h2>
            </Reveal>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {STUDIO_PILIERS.map((p, i) => (
              <Reveal key={p.n} delay={i * 100}>
                <Tilt max={7} className="h-full">
                  <div className="ip-card h-full" style={{ padding: "38px 32px" }}>
                    <span
                      className="ip-num ip-serif ip-tilt-z-1"
                      style={{ fontSize: "2.6rem", color: "var(--ink-soft)" }}
                    >
                      {p.n}
                    </span>
                    <h3 className="ip-h2 ip-tilt-z-2" style={{ fontSize: "1.3rem", margin: "18px 0 0" }}>
                      {p.t}
                    </h3>
                    <p
                      className="ip-tilt-z-3"
                      style={{ color: "var(--ink-soft)", fontSize: "0.98rem", margin: "12px 0 0" }}
                    >
                      {p.d}
                    </p>
                  </div>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CE QUE LE STUDIO PRODUIT ================= */}
      <section style={{ padding: "0 0 90px" }}>
        <div className="ip-wrap">
          <div className="text-center" style={{ marginBottom: 52 }}>
            <Reveal>
              <p className="ip-section-label">Ce que le studio produit</p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="ip-h1" style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", margin: "18px 0 0" }}>
                Six livrables,{" "}
                <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                  une seule direction.
                </span>
              </h2>
            </Reveal>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {STUDIO_MODULES.map((m, i) => (
              <Reveal key={m.n} delay={(i % 3) * 90}>
                <Tilt max={6} className="h-full">
                  <div className="ip-card h-full" style={{ padding: "34px 30px" }}>
                    <span
                      className="ip-label ip-tilt-z-3"
                      style={{ color: "var(--ink-soft)", fontSize: "0.68rem" }}
                    >
                      {m.n}
                    </span>
                    <h3 className="ip-h2 ip-tilt-z-2" style={{ fontSize: "1.2rem", margin: "14px 0 0" }}>
                      {m.t}
                    </h3>
                    <p
                      className="ip-tilt-z-3"
                      style={{ color: "var(--ink-soft)", fontSize: "0.96rem", margin: "12px 0 0" }}
                    >
                      {m.d}
                    </p>
                  </div>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TU DÉLÈGUES OU TU APPRENDS ================= */}
      <section style={sectionGrise}>
        <div className="ip-wrap">
          <DeleguerOuApprendre />
        </div>
      </section>

      {/* ================= RÉALISATIONS ================= */}
      <section id="realisations" style={{ padding: "0 0 90px", scrollMarginTop: 90 }}>
        <div className="ip-wrap">
          <div className="text-center" style={{ marginBottom: 48 }}>
            <Reveal>
              <p className="ip-section-label">Portfolio</p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="ip-h1" style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", margin: "18px 0 0" }}>
                Les campagnes{" "}
                <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                  du studio.
                </span>
              </h2>
            </Reveal>
            <Reveal delay={170}>
              <p className="ip-lead mx-auto" style={{ color: "var(--ink-soft)", margin: "20px auto 0" }}>
                Tous secteurs. Clique sur une vignette pour la voir en grand.
              </p>
            </Reveal>
          </div>

          <Reveal delay={200}>
            <StoryDrawer
              items={realisations}
              colonnes={4}
              pied={
                <a
                  href={ICLOSED_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="ip-btn ip-btn-nuit w-full justify-center"
                >
                  Parler de mon projet <span className="ip-arrow">→</span>
                </a>
              }
            />
          </Reveal>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section style={sectionGrise}>
        <div className="ip-wrap" style={{ maxWidth: 860 }}>
          <div className="text-center" style={{ marginBottom: 44 }}>
            <Reveal>
              <p className="ip-section-label">Les questions qu'on nous pose</p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="ip-h1" style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", margin: "18px 0 0" }}>
                Avant de{" "}
                <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                  se lancer.
                </span>
              </h2>
            </Reveal>
          </div>
          <Faq items={FAQ_STUDIO} />
        </div>
      </section>

      {/* ================= BRIEF ================= */}
      <section id="brief" style={{ padding: "0 0 100px", scrollMarginTop: 90 }}>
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
                  <p className="ip-section-label ip-section-label-light">
                    Travailler avec le studio
                  </p>
                  <h2
                    className="ip-h1"
                    style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", margin: "18px 0 0", color: "#fff" }}
                  >
                    Raconte-nous{" "}
                    <span className="ip-serif" style={{ color: "rgba(255,255,255,0.55)" }}>
                      ton projet.
                    </span>
                  </h2>

                  <p className="ip-lead" style={{ color: "rgba(255,255,255,0.72)", margin: "22px 0 0" }}>
                    Ce que tu vends, à qui, et ce que tu voudrais qu'on voie de toi.
                  </p>

                  <p className="ip-lead" style={{ color: "rgba(255,255,255,0.72)", margin: "14px 0 0" }}>
                    On te répond avec une proposition claire : ce qu'on produit, en combien de
                    temps, à quel prix.
                  </p>

                  <div style={{ marginTop: 30 }}>
                    <a
                      href={ICLOSED_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="ip-btn ip-btn-ghost-nuit"
                    >
                      Ou prendre rendez-vous directement <span className="ip-arrow">↗</span>
                    </a>
                  </div>
                </div>

                <div
                  style={{
                    background: "rgba(255,255,255,0.07)",
                    borderRadius: "var(--radius)",
                    padding: "clamp(26px, 3vw, 40px)",
                    border: "1px solid rgba(255,255,255,0.14)",
                  }}
                >
                  <LeadForm
                    parcours="Studio"
                    type="brief-studio"
                    nuit
                    titreBouton="Envoyer mon brief"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section style={{ padding: "0 0 100px" }}>
        <div className="ip-wrap text-center">
          <Reveal>
            <p className="ip-lead mx-auto" style={{ color: "var(--ink-soft)" }}>
              Le studio rend ton offre visible. Les parcours t'apprennent à la vendre.
            </p>
            <Link to="/#parcours" className="ip-btn ip-btn-light" style={{ marginTop: 22 }}>
              Voir les trois parcours <span className="ip-arrow">→</span>
            </Link>
          </Reveal>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
