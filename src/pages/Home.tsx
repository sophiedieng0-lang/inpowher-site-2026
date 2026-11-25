import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router";
import BilanBusiness from "../components/BilanBusiness";
import Faq from "../components/Faq";
import Hero3D from "../components/Hero3D";
import InstagramFeed from "../components/InstagramFeed";
import Marquee from "../components/Marquee";
import ParcoursCards from "../components/ParcoursCards";
import Reveal from "../components/Reveal";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { ECOLE, INSTAGRAM_URL, PHOTOS, TEMOIGNAGES } from "../data/content";

/**
 * Un extrait de témoignage : muet, en boucle, il ne se charge et ne se lance
 * qu'une fois visible à l'écran — huit vidéos qui démarreraient toutes en même
 * temps plomberaient la page.
 */
function ClipTemoignage({ video, poster }: { video: string; poster: string }) {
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
    <video ref={ref} src={video} poster={poster} muted loop playsInline preload="none" />
  );
}

export default function Home() {
  const { hash } = useLocation();

  useEffect(() => {
    document.documentElement.style.setProperty("--dye", "#111111");
    document.documentElement.style.setProperty("--dye-clair", "#565656");
    if (hash) {
      const el = document.querySelector(hash);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 60);
    }
  }, [hash]);

  return (
    <div style={{ background: "var(--cream)", color: "var(--ink)" }}>
      <SiteHeader />

      {/* ================= 1. L'ACCROCHE ================= */}
      <section
        className="relative overflow-hidden text-center"
        style={{ padding: "clamp(130px, 16vw, 170px) 0 clamp(50px, 7vw, 80px)" }}
      >
        <Hero3D />
        <div className="ip-wrap relative z-10">
          <Reveal>
            <h1
              className="ip-h-display mx-auto"
              style={{ fontSize: "clamp(2.5rem, 6.2vw, 4.8rem)", margin: 0, maxWidth: 980 }}
            >
              Trouver des clients,{" "}
              <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                ça s'apprend.
              </span>
            </h1>
          </Reveal>

          <Reveal delay={100}>
            <p
              className="mx-auto"
              style={{
                color: "var(--ink)",
                maxWidth: 760,
                margin: "28px auto 0",
                fontSize: "clamp(1.15rem, 2.2vw, 1.5rem)",
                fontWeight: 600,
                lineHeight: 1.4,
                letterSpacing: "-0.01em",
              }}
            >
              90 jours pour arrêter d'attendre tes clientes.
            </p>
          </Reveal>

          <Reveal delay={170}>
            <p
              className="ip-lead mx-auto"
              style={{ color: "var(--ink-soft)", maxWidth: 660, margin: "24px auto 0" }}
            >
              Savoir où elles sont, quoi leur dire, combien leur facturer. C'est ça,{" "}
              <strong style={{ color: "var(--ink)", fontWeight: 600 }}>l'acquisition client</strong> —
              le chemin par lequel une cliente arrive jusqu'à toi et te paie. On te l'apprend, et on
              le construit avec toi.
            </p>
          </Reveal>

          <Reveal delay={280}>
            <div className="flex flex-wrap justify-center gap-3" style={{ marginTop: 34 }}>
              <a href="#parcours" className="ip-btn ip-btn-nuit">
                Choisir mon parcours <span className="ip-arrow">→</span>
              </a>
              <Link to="/outils" className="ip-btn ip-btn-light">
                Outils de croissance offerts
              </Link>
            </div>
          </Reveal>
        </div>

      </section>

      <Marquee
        items={[
          "Trouver des clients",
          "Acquisition client",
          "Starther",
          "Scalher",
          "Nexther",
          "École Paris",
          "Dakar",
        ]}
      />

      {/* ================= 2. LES TROIS PARCOURS ================= */}
      <section id="parcours" style={{ padding: "40px 0 90px", scrollMarginTop: 90 }}>
        <div className="ip-wrap">
          <div className="text-center" style={{ marginBottom: 56 }}>
            <Reveal>
              <p className="ip-section-label">Les parcours</p>
            </Reveal>
            <Reveal delay={100}>
              <h2
                className="ip-h1 mx-auto"
                style={{ fontSize: "clamp(1.9rem, 4.4vw, 3.4rem)", margin: "18px auto 0", maxWidth: 900 }}
              >
                Peu importe où tu en es, ton acquisition client est{" "}
                <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                  indispensable.
                </span>
              </h2>
            </Reveal>
            <Reveal delay={180}>
              <p
                className="ip-lead mx-auto"
                style={{ color: "var(--ink-soft)", maxWidth: 620, margin: "20px auto 0" }}
              >
                Trouve des clients, peu importe où tu en es. Trois parcours, trois rythmes — tu
                choisis celui qui décrit ta situation aujourd'hui.
              </p>
            </Reveal>
          </div>

          <Reveal delay={220}>
            <ParcoursCards />
          </Reveal>
        </div>
      </section>

      {/* ================= 3. LE BILAN BUSINESS ================= */}
      <section
        id="bilan"
        style={{
          padding: "clamp(56px, 7vw, 90px) 0",
          background: "var(--cream-2)",
          borderRadius: "var(--radius-lg)",
          margin: "0 24px 90px",
          scrollMarginTop: 90,
        }}
      >
        <div className="ip-wrap grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <Reveal>
            <p className="ip-section-label">Bilan business — offert</p>
            <h2 className="ip-h1" style={{ fontSize: "clamp(1.9rem, 4vw, 3.2rem)", margin: "18px 0 0" }}>
              Cinq questions pour savoir{" "}
              <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                par où commencer.
              </span>
            </h2>
            <p className="ip-lead" style={{ color: "var(--ink-soft)", margin: "22px 0 0" }}>
              Réponds en une minute : on identifie ton point de départ réel et le parcours qui te
              correspond. Ensuite, un rendez-vous individuel gratuit pour faire le point sur ton
              acquisition et repartir avec tes 3 priorités — que tu continues avec nous ou non.
            </p>

            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: "34px 0 0",
                display: "grid",
                gap: 14,
              }}
            >
              {[
                "Une minute, cinq questions.",
                "Ton parcours identifié, sans engagement.",
                "Un rendez-vous individuel offert derrière.",
              ].map((l) => (
                <li
                  key={l}
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    gap: 12,
                    color: "var(--ink-soft)",
                    fontSize: "0.98rem",
                  }}
                >
                  <span
                    aria-hidden
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: 99,
                      background: "var(--ink)",
                      flexShrink: 0,
                      transform: "translateY(-2px)",
                    }}
                  />
                  {l}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={140}>
            <BilanBusiness />
          </Reveal>
        </div>
      </section>

      {/* ================= 4. ELLES ================= */}
      <section style={{ padding: "0 0 90px" }}>
        <div className="ip-wrap">
          <div style={{ marginBottom: 48 }}>
            <Reveal>
              <p className="ip-section-label">Elles l'ont fait</p>
              <h2 className="ip-h1" style={{ fontSize: "clamp(1.9rem, 4vw, 3.2rem)", margin: "18px 0 0" }}>
                Derrière chaque femme, une histoire,{" "}
                <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                  un projet, un combat.
                </span>
              </h2>
            </Reveal>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEMOIGNAGES.slice(0, 8).map((t, i) => (
              <Reveal key={t.id} delay={i * 80}>
                <Link
                  to="/elles-l-ont-fait"
                  className="ip-story block"
                  style={{ textDecoration: "none" }}
                >
                  <span className="ip-story-media block">
                    <ClipTemoignage video={t.video} poster={t.poster} />
                  </span>
                  <span className="block" style={{ marginTop: 16 }}>
                    <span className="ip-h2 block" style={{ fontSize: "1.15rem", margin: 0 }}>
                      {t.prenom}
                    </span>
                    <span
                      className="block"
                      style={{
                        color: "var(--ink-soft)",
                        fontSize: "0.94rem",
                        lineHeight: 1.5,
                        marginTop: 6,
                      }}
                    >
                      {t.phrase}
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <div className="text-center" style={{ marginTop: 52 }}>
              <Link to="/elles-l-ont-fait" className="ip-btn ip-btn-nuit">
                Toutes les histoires <span className="ip-arrow">→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= 5. LE STUDIO ================= */}
      <section
        style={{
          padding: "clamp(56px, 7vw, 90px) 0",
          background: "var(--cream-2)",
          borderRadius: "var(--radius-lg)",
          margin: "0 24px 90px",
        }}
      >
        <div className="ip-wrap grid md:grid-cols-2 gap-14 items-center">
          <Reveal className="order-2 md:order-1">
            <div className="grid grid-cols-2 gap-4">
              {PHOTOS.studio.slice(0, 4).map((s, i) => (
                <img
                  key={i}
                  src={s}
                  alt="Production InPowher Studio"
                  loading="lazy"
                  className="ip-photo"
                  style={{
                    width: "100%",
                    aspectRatio: "3/4",
                    objectFit: "cover",
                    borderRadius: 22,
                    marginTop: i % 2 === 1 ? 28 : 0,
                    boxShadow: "var(--shadow-sm)",
                  }}
                />
              ))}
            </div>
          </Reveal>
          <Reveal className="order-1 md:order-2" delay={120}>
            <p className="ip-section-label">InPowher Studio</p>
            <h2 className="ip-h1" style={{ fontSize: "clamp(1.9rem, 4vw, 3.2rem)", margin: "18px 0 0" }}>
              On trouve aussi des clients en te donnant plus de{" "}
              <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                visibilité.
              </span>
            </h2>
            <p className="ip-lead" style={{ color: "var(--ink-soft)", margin: "22px 0 0" }}>
              Le studio produit ton image à ta place : shooting, contenus, branding. Parce qu'une
              offre claire mérite d'être vue — et qu'on achète d'abord avec les yeux.
            </p>
            <Link to="/studio" className="ip-btn ip-btn-nuit mt-8">
              Découvrir le Studio <span className="ip-arrow">→</span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ================= 6. L'ÉCOLE ================= */}
      <section style={{ padding: "0 0 90px" }}>
        <div className="ip-wrap grid md:grid-cols-2 gap-14 items-center">
          <Reveal>
            <p className="ip-section-label">L'école</p>
            <h2 className="ip-h1" style={{ fontSize: "clamp(1.9rem, 4vw, 3.2rem)", margin: "18px 0 0" }}>
              Plus qu'une école,{" "}
              <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                un espace pour concrétiser tes idées.
              </span>
            </h2>
            <p className="ip-lead" style={{ color: "var(--ink-soft)", margin: "22px 0 0" }}>
              {ECOLE.sousTitre}
            </p>
            <ul className="mt-8 space-y-4 list-none p-0 m-0">
              {ECOLE.points.map(
                (l, i) => (
                  <li key={i} className="flex gap-3.5 items-start" style={{ fontSize: "1.02rem" }}>
                    <span
                      className="grid place-items-center shrink-0"
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: "50%",
                        background: "var(--ink)",
                        color: "#fff",
                        fontSize: "0.8rem",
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
            <Link to="/ecole" className="ip-btn ip-btn-nuit" style={{ marginTop: 34 }}>
              Découvrir l'école <span className="ip-arrow">→</span>
            </Link>
          </Reveal>
          <Reveal delay={150}>
            <img
              src={PHOTOS.ecole}
              alt="Une session de travail à l'école InPowher"
              loading="lazy"
              className="ip-photo"
              style={{
                width: "100%",
                aspectRatio: "4/5",
                objectFit: "cover",
                borderRadius: "var(--radius)",
                boxShadow: "var(--shadow)",
              }}
            />
          </Reveal>
        </div>
      </section>

      {/* ================= 7. INSTAGRAM EN DIRECT ================= */}
      <section style={{ padding: "0 0 90px" }}>
        <div className="ip-wrap">
          <div className="flex flex-wrap items-end justify-between gap-6" style={{ marginBottom: 36 }}>
            <Reveal>
              <p className="ip-section-label">En direct sur Instagram</p>
              <h2 className="ip-h1" style={{ fontSize: "clamp(1.9rem, 4vw, 3.2rem)", margin: "18px 0 0" }}>
                Le quotidien de la communauté,{" "}
                <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                  au jour le jour.
                </span>
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="ip-btn ip-btn-light">
                @inpowher <span className="ip-arrow">↗</span>
              </a>
            </Reveal>
          </div>
          <Reveal delay={160}>
            <InstagramFeed />
          </Reveal>
        </div>
      </section>

      {/* ================= 8. FAQ ================= */}
      <section style={{ padding: "0 0 90px" }}>
        <div className="ip-wrap" style={{ maxWidth: 860 }}>
          <div className="text-center" style={{ marginBottom: 48 }}>
            <Reveal>
              <p className="ip-section-label">Questions fréquentes</p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="ip-h1" style={{ fontSize: "clamp(1.9rem, 4vw, 3.2rem)", margin: "18px 0 0" }}>
                Ce qu'on nous demande{" "}
                <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                  souvent.
                </span>
              </h2>
            </Reveal>
          </div>
          <Faq />
        </div>
      </section>

      {/* ================= 9. CTA FINAL ================= */}
      <section style={{ padding: "0 0 100px" }}>
        <div className="ip-wrap">
          <Reveal>
            <div
              className="relative overflow-hidden text-center"
              style={{
                background: "var(--ink)",
                color: "#fff",
                borderRadius: "var(--radius-lg)",
                padding: "clamp(56px, 7vw, 80px) clamp(28px, 5vw, 48px)",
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
              <div className="relative z-10">
                <h2
                  className="ip-h1"
                  style={{ fontSize: "clamp(1.9rem, 4.4vw, 3.4rem)", margin: 0, color: "#fff" }}
                >
                  Tes clients t'attendent.{" "}
                  <span className="ip-serif" style={{ color: "rgba(255,255,255,0.55)" }}>
                    Pas dans six mois.
                  </span>
                </h2>
                <p style={{ color: "rgba(255,255,255,0.7)", margin: "20px auto 36px", maxWidth: 520 }}>
                  Prends les outils qu'on utilise, choisis ton parcours, et réserve ton
                  rendez-vous.
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <Link to="/outils" className="ip-btn ip-btn-light">
                    Outils de croissance offerts <span className="ip-arrow">→</span>
                  </Link>
                  <a href="#parcours" className="ip-btn ip-btn-ghost-nuit">
                    Voir les trois parcours
                  </a>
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
