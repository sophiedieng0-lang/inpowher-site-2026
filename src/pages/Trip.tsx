import { useEffect, useRef } from "react";
import LeadForm from "../components/LeadForm";
import Marquee from "../components/Marquee";
import Reveal from "../components/Reveal";
import Shapes from "../components/Shapes";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import Tilt from "../components/Tilt";
import { PHOTOS, VIDEOS } from "../data/content";

/* ---------- Les repères ---------- */
const REPERES = [
  { chiffre: "2", label: "Destinations par an" },
  { chiffre: "15", label: "Places maximum par trip" },
  { chiffre: "100%", label: "Business focused" },
];

/* ---------- Ce que tu vis ---------- */
const CE_QUE_TU_VIS = [
  {
    n: "01",
    t: "Expansion stratégique",
    d: "Accède à de nouveaux marchés et à des opportunités business concrètes.",
  },
  {
    n: "02",
    t: "Réseau haut niveau",
    d: "Connecte-toi avec des entrepreneures qui pensent scale et croissance.",
  },
  {
    n: "03",
    t: "Immersion business",
    d: "Masterclasses, workshops et sessions stratégiques intensives.",
  },
  {
    n: "04",
    t: "Accélération concrète",
    d: "Repars avec des contacts, des deals et un plan d'action clair.",
  },
];

/* ---------- Les prochaines immersions ---------- */
const IMMERSIONS = [
  {
    quand: "Date à venir 2026",
    titre: "Mastermind Premium",
    lieu: "Maroc — Marrakech",
    duree: "5 jours",
    points: ["Mastermind stratégique", "Networking premium", "Retraite business intensive"],
  },
  {
    quand: "Octobre 2026",
    titre: "Sourcing & Scaling",
    lieu: "Chine — Guangzhou · Yiwu",
    duree: "7 jours",
    points: ["Sourcing fournisseurs", "Visite usines & showrooms", "Expansion e-commerce"],
  },
];

/* ---------- Tout est inclus ---------- */
const INCLUS = [
  "Hébergement 5 étoiles",
  "Transferts privés",
  "Masterclasses & workshops",
  "Networking events",
  "Visites d'entreprises locales",
  "Expériences culturelles",
  "Repas gastronomiques",
  "Support conciergerie",
];

/* ---------- C'est pour toi si ---------- */
const POUR_TOI_SI = [
  {
    t: "Tu veux scaler à l'international",
    d: "Tu cherches à explorer de nouveaux marchés et à développer ton business au-delà des frontières.",
  },
  {
    t: "Tu veux un réseau stratégique",
    d: "Tu veux te connecter avec des entrepreneures qui pensent croissance et expansion.",
  },
  {
    t: "Tu cherches des opportunités concrètes",
    d: "Tu veux accéder à des fournisseurs, des partenaires et des deals qui font avancer ton business.",
  },
  {
    t: "Tu veux sortir du cadre",
    d: "Tu es prête à t'immerger dans de nouveaux environnements pour élever ton standard.",
  },
];

/**
 * Un clip du trip — muet, sans barre de lecture.
 *
 * Il démarre seul quand il entre à l'écran et se met en pause quand il en
 * sort : rien ne se télécharge tant que la visiteuse n'y est pas arrivée.
 */
function ClipMuet({ video, poster }: { video: string; poster: string }) {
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
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className="ip-video"
      src={video}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      style={{ aspectRatio: "9/16", objectFit: "cover" }}
    />
  );
}

export default function Trip() {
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
            <span className="ip-section-label">Le Trip InPowher</span>
            <h1
              className="ip-h-display"
              style={{ fontSize: "clamp(2.4rem, 5.4vw, 4.2rem)", margin: "26px 0 0" }}
            >
              Une expérience business.{" "}
              <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                Pas un voyage organisé.
              </span>
            </h1>
            <p className="ip-lead" style={{ color: "var(--ink-soft)", margin: "24px 0 0" }}>
              Ce n'est pas du tourisme d'affaires. C'est une immersion stratégique dans des
              destinations clés pour ton expansion — pensée pour te donner accès à de nouveaux
              marchés, à des fournisseurs qualifiés et à un réseau d'entrepreneures qui scalent.
            </p>
            <p style={{ margin: "18px 0 0", fontWeight: 600, fontSize: "1.05rem" }}>
              Tu repars avec des contacts concrets, des opportunités réelles et une vision élargie.
            </p>
            <a href="#liste" className="ip-btn ip-btn-nuit mt-9">
              Rejoindre la liste d'attente <span className="ip-arrow">→</span>
            </a>
          </Reveal>
          <Reveal delay={150}>
            <Tilt max={5}>
              <img
                src={PHOTOS.tripHero}
                alt="Une entrepreneure InPowher travaille sur son ordinateur au bord de la piscine, pendant un business trip"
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

      {/* ================= LES REPÈRES ================= */}
      <section style={{ padding: "0 0 90px" }}>
        <div className="ip-wrap">
          <Reveal>
            <div
              className="ip-card grid grid-cols-2 lg:grid-cols-4"
              style={{ padding: "clamp(30px, 4vw, 48px) clamp(24px, 3vw, 40px)", gap: 0 }}
            >
              {REPERES.map((r, i) => (
                <div
                  key={r.label}
                  style={{
                    padding: "18px clamp(12px, 2vw, 26px)",
                    borderLeft: i === 0 ? "none" : "1px solid var(--line)",
                  }}
                >
                  <p
                    className="ip-serif"
                    style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.4rem)", lineHeight: 1, margin: 0 }}
                  >
                    {r.chiffre}
                  </p>
                  <p
                    style={{
                      color: "var(--ink-soft)",
                      fontSize: "0.92rem",
                      margin: "12px 0 0",
                      lineHeight: 1.4,
                    }}
                  >
                    {r.label}
                  </p>
                </div>
              ))}
              <div
                style={{
                  padding: "18px clamp(12px, 2vw, 26px)",
                  borderLeft: "1px solid var(--line)",
                }}
              >
                <p
                  className="ip-serif"
                  style={{ fontSize: "clamp(1.25rem, 2.2vw, 1.7rem)", lineHeight: 1.15, margin: 0 }}
                >
                  Réseau
                  <br />
                  stratégique
                </p>
                <p
                  style={{
                    color: "var(--ink-soft)",
                    fontSize: "0.92rem",
                    margin: "12px 0 0",
                    lineHeight: 1.4,
                  }}
                >
                  Des connexions qui comptent
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Marquee
        items={[
          "Immersion stratégique",
          "Nouveaux marchés",
          "Sourcing",
          "Réseau haut niveau",
          "15 places",
        ]}
      />

      {/* ================= CE QUE TU VIS ================= */}
      <section style={{ padding: "90px 0 0" }}>
        <div className="ip-wrap">
          <div className="text-center" style={{ marginBottom: 56 }}>
            <Reveal>
              <span className="ip-section-label">L'expérience</span>
            </Reveal>
            <Reveal delay={100}>
              <h2
                className="ip-h1"
                style={{ fontSize: "clamp(2rem, 4.2vw, 3.2rem)", margin: "20px 0 0" }}
              >
                Ce que tu vis{" "}
                <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                  avec le Trip.
                </span>
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p
                className="ip-lead"
                style={{ color: "var(--ink-soft)", margin: "18px auto 0", maxWidth: "52ch" }}
              >
                Chaque immersion combine stratégie, connexion et opportunités concrètes.
              </p>
            </Reveal>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {CE_QUE_TU_VIS.map((p, i) => (
              <Reveal key={p.n} delay={i * 80}>
                <Tilt max={6} className="h-full">
                  <div className="ip-card h-full" style={{ padding: "38px 34px" }}>
                    <span
                      className="ip-num ip-serif ip-tilt-z-1"
                      style={{ fontSize: "2.6rem", color: "var(--ink-soft)" }}
                    >
                      {p.n}
                    </span>
                    <h3 className="ip-h2 ip-tilt-z-2" style={{ fontSize: "1.35rem", margin: "18px 0 0" }}>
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

          {/* Les deux photos de l'expérience : on travaille, pour de vrai. */}
          <div className="grid md:grid-cols-2 gap-6" style={{ marginTop: 24 }}>
            {[
              {
                src: PHOTOS.tripCover,
                alt: "Des entrepreneures InPowher en session de travail pendant un business trip",
                legende: "Les sessions de travail, sur place",
              },
              {
                src: PHOTOS.tripAmbiance,
                alt: "La salle de réunion privatisée d'un business trip InPowher, prête pour la journée",
                legende: "La salle privatisée, prête chaque matin",
              },
            ].map((p, i) => (
              <Reveal key={p.src} delay={i * 80}>
                <figure style={{ margin: 0 }}>
                  <img
                    src={p.src}
                    alt={p.alt}
                    loading="lazy"
                    className="ip-photo"
                    style={{
                      width: "100%",
                      aspectRatio: "4/3",
                      objectFit: "cover",
                      borderRadius: "var(--radius)",
                      boxShadow: "var(--shadow-sm)",
                    }}
                  />
                  <figcaption
                    className="ip-label"
                    style={{ color: "var(--ink-soft)", margin: "12px 0 0", fontSize: "0.76rem" }}
                  >
                    {p.legende}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= LES PROCHAINES IMMERSIONS ================= */}
      <section style={{ padding: "90px 0" }}>
        <div className="ip-wrap">
          <div className="text-center" style={{ marginBottom: 56 }}>
            <Reveal>
              <span className="ip-section-label">Le calendrier</span>
            </Reveal>
            <Reveal delay={100}>
              <h2
                className="ip-h1"
                style={{ fontSize: "clamp(2rem, 4.2vw, 3.2rem)", margin: "20px 0 0" }}
              >
                Les prochaines immersions{" "}
                <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                  2026.
                </span>
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p
                className="ip-lead"
                style={{ color: "var(--ink-soft)", margin: "18px auto 0", maxWidth: "52ch" }}
              >
                Deux expériences stratégiques, pour deux objectifs différents.
              </p>
            </Reveal>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {IMMERSIONS.map((im, i) => (
              <Reveal key={im.titre} delay={i * 100}>
                <div
                  className="h-full flex flex-col"
                  style={{
                    background: "var(--ink)",
                    color: "#fff",
                    borderRadius: "var(--radius-lg)",
                    padding: "clamp(34px, 4vw, 52px) clamp(28px, 3.5vw, 44px)",
                  }}
                >
                  <span
                    style={{
                      display: "inline-block",
                      alignSelf: "flex-start",
                      border: "1px solid rgba(255,255,255,0.28)",
                      borderRadius: 999,
                      padding: "7px 16px",
                      fontSize: "0.82rem",
                      letterSpacing: "0.04em",
                      textTransform: "uppercase",
                      color: "rgba(255,255,255,0.8)",
                    }}
                  >
                    {im.quand}
                  </span>

                  <h3
                    className="ip-h1"
                    style={{
                      fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
                      margin: "22px 0 0",
                      color: "#fff",
                    }}
                  >
                    {im.titre}
                  </h3>
                  <p
                    className="ip-serif"
                    style={{ fontSize: "1.2rem", color: "rgba(255,255,255,0.65)", margin: "10px 0 0" }}
                  >
                    {im.lieu} · {im.duree}
                  </p>

                  <ul className="list-none p-0" style={{ margin: "28px 0 0" }}>
                    {im.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-3"
                        style={{
                          padding: "13px 0",
                          borderTop: "1px solid rgba(255,255,255,0.14)",
                          color: "rgba(255,255,255,0.88)",
                          fontSize: "0.98rem",
                        }}
                      >
                        <span aria-hidden style={{ color: "rgba(255,255,255,0.45)" }}>
                          →
                        </span>
                        {pt}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#liste"
                    className="ip-btn ip-btn-light justify-center"
                    style={{ marginTop: "auto", paddingTop: 14, width: "100%" }}
                  >
                    Réserver ma place <span className="ip-arrow">→</span>
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TOUT EST INCLUS ================= */}
      <section
        style={{
          padding: "90px 0",
          background: "var(--cream-2)",
          borderRadius: "var(--radius-lg)",
          margin: "0 24px 90px",
        }}
      >
        <div className="ip-wrap">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <Reveal>
                <span className="ip-section-label">Sur place</span>
              </Reveal>
              <Reveal delay={100}>
                <h2
                  className="ip-h1"
                  style={{ fontSize: "clamp(2rem, 4vw, 3rem)", margin: "20px 0 0" }}
                >
                  Tout est{" "}
                  <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                    inclus.
                  </span>
                </h2>
              </Reveal>
              <Reveal delay={160}>
                <p className="ip-lead" style={{ color: "var(--ink-soft)", margin: "20px 0 0" }}>
                  Tu n'as qu'à te concentrer sur ton business et tes connexions. On s'occupe du
                  reste.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <Reveal delay={120}>
                <div className="grid sm:grid-cols-2 gap-x-8">
                  {INCLUS.map((item, i) => (
                    <div
                      key={item}
                      className="flex items-start gap-3.5"
                      style={{
                        padding: "16px 0",
                        borderTop: i < 2 ? "none" : "1px solid var(--line)",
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
                      <span style={{ fontSize: "1rem", lineHeight: 1.5 }}>{item}</span>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ================= LES ÉDITIONS PRÉCÉDENTES ================= */}
      <section style={{ padding: "0 0 90px" }}>
        <div className="ip-wrap">
          <div className="text-center" style={{ marginBottom: 48 }}>
            <Reveal>
              <span className="ip-section-label">Les éditions précédentes</span>
            </Reveal>
            <Reveal delay={100}>
              <h2
                className="ip-h1"
                style={{ fontSize: "clamp(2rem, 4.2vw, 3.2rem)", margin: "20px 0 0" }}
              >
                Ce que ça donne,{" "}
                <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                  en vrai.
                </span>
              </h2>
            </Reveal>
          </div>
          {/* Les deux films du trip, hébergés sur Bunny.
              Ils sont filmés à l'horizontale (1920 × 1080) : ils ont leur
              propre rangée en 16/9. Dans la grille verticale des clips, ils
              n'auraient été qu'une mince bande noire. */}
          <div className="grid md:grid-cols-2 gap-5" style={{ marginBottom: 20 }}>
            {VIDEOS.tripBunny.map((src, i) => (
              <Reveal key={src} delay={i * 80}>
                <iframe
                  src={src}
                  title={`Le trip InPowher en images (${i + 1})`}
                  loading="lazy"
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  style={{
                    width: "100%",
                    aspectRatio: "16/9",
                    border: "none",
                    borderRadius: "var(--radius)",
                    background: "var(--ink)",
                    display: "block",
                  }}
                />
              </Reveal>
            ))}
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {VIDEOS.trip.map((v, i) => (
              <Reveal key={i} delay={(i % 4) * 80}>
                <ClipMuet video={v} poster={VIDEOS.tripPosters[i]} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= C'EST POUR TOI SI ================= */}
      <section style={{ padding: "0 0 90px" }}>
        <div className="ip-wrap">
          <div className="text-center" style={{ marginBottom: 56 }}>
            <Reveal>
              <span className="ip-section-label">Te reconnais-tu ?</span>
            </Reveal>
            <Reveal delay={100}>
              <h2
                className="ip-h1"
                style={{ fontSize: "clamp(2rem, 4.2vw, 3.2rem)", margin: "20px 0 0" }}
              >
                Le Trip est pour toi{" "}
                <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                  si…
                </span>
              </h2>
            </Reveal>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {POUR_TOI_SI.map((p, i) => (
              <Reveal key={p.t} delay={i * 80}>
                <div className="ip-card h-full" style={{ padding: "34px 32px" }}>
                  <h3 className="ip-h2" style={{ fontSize: "1.25rem", margin: 0 }}>
                    {p.t}
                  </h3>
                  <p
                    style={{ color: "var(--ink-soft)", fontSize: "0.98rem", margin: "12px 0 0" }}
                  >
                    {p.d}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= LISTE D'ATTENTE ================= */}
      <section id="liste" style={{ padding: "0 0 100px", scrollMarginTop: 90 }}>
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
                  <span className="ip-section-label ip-section-label-light">
                    Places limitées
                  </span>
                  <h2
                    className="ip-h1"
                    style={{
                      fontSize: "clamp(1.9rem, 4vw, 3rem)",
                      margin: "22px 0 0",
                      color: "#fff",
                    }}
                  >
                    Prête à vivre{" "}
                    <span className="ip-serif" style={{ color: "rgba(255,255,255,0.55)" }}>
                      l'expérience ?
                    </span>
                  </h2>
                  <p className="ip-lead" style={{ color: "rgba(255,255,255,0.7)", margin: "22px 0 0" }}>
                    Chaque immersion est une expérience premium, limitée à 15 places pour garantir
                    la qualité des connexions.
                  </p>
                  <div
                    style={{
                      marginTop: 28,
                      paddingTop: 22,
                      borderTop: "1px solid rgba(255,255,255,0.16)",
                    }}
                  >
                    <p style={{ color: "rgba(255,255,255,0.88)", margin: 0, fontSize: "0.98rem" }}>
                      Tarif variable selon la destination et la durée.
                    </p>
                    <p
                      style={{
                        color: "rgba(255,255,255,0.55)",
                        margin: "8px 0 0",
                        fontSize: "0.9rem",
                      }}
                    >
                      Priorité aux membres InPowher.
                    </p>
                  </div>
                </div>
                <div
                  style={{
                    background: "rgba(255,255,255,0.07)",
                    borderRadius: "var(--radius)",
                    padding: "clamp(26px, 3vw, 38px)",
                    border: "1px solid rgba(255,255,255,0.14)",
                  }}
                >
                  <LeadForm
                    parcours="Trip"
                    type="liste-attente-trip"
                    nuit
                    titreBouton="Rejoindre la liste d'attente"
                  />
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
