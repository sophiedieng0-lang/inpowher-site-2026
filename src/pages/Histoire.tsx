import { useEffect, useState } from "react";
import { Link } from "react-router";
import Marquee from "../components/Marquee";
import Reveal from "../components/Reveal";
import Shapes from "../components/Shapes";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import Tilt from "../components/Tilt";
import { CHIFFRES, PHOTOS } from "../data/content";

/* ============================================================
   LE FIL CONDUCTEUR · les événements qui ont marqué InPowher.
   Du plus récent au plus ancien.

   ▸ LES PHOTOS : dépose-les dans public/media/histoire/ sous les
     noms event-01.jpg … event-16.jpg (le numéro = le # de l'événement).
     Une photo manquante ne casse rien : la carte s'affiche sans image.
   ============================================================ */
interface Evenement {
  n: number;
  type: string;
  quand: string;
  lieu: string;
  titre: string;
  texte: string;
}

interface AnneeBloc {
  annee: string;
  evenements: Evenement[];
}

const FIL: AnneeBloc[] = [
  {
    annee: "2026",
    evenements: [
      {
        n: 16,
        type: "Event",
        quand: "2026",
        lieu: "Grenoble · France",
        titre: "The Next Step · Acquisition client & Branding",
        texte:
          "Avec l'agence Fesh Mint. Un événement exclusif mêlant stratégie d'acquisition client et personal branding, pour passer au niveau supérieur.",
      },
      {
        n: 15,
        type: "Event",
        quand: "Avril 2026",
        lieu: "Londres · Royaume-Uni",
        titre: "Start with Yourself",
        texte:
          "Avec Emma Grede. Une masterclass exclusive à Londres pour poser les bases d'un leadership authentique et d'une vision entrepreneuriale solide.",
      },
      {
        n: 14,
        type: "Workshop",
        quand: "Avril 2026",
        lieu: "Paris · France",
        titre: "Workshop Acquisition Client",
        texte:
          "Une journée intensive dédiée aux stratégies de prospection et de conversion. Les participantes repartent avec un système d'acquisition clair et actionnable.",
      },
    ],
  },
  {
    annee: "2025",
    evenements: [
      {
        n: 13,
        type: "Événement",
        quand: "Décembre 2025",
        lieu: "Paris · France",
        titre: "Lancement du programme Scalher",
        texte:
          "Soirée de lancement exclusive à Paris. Un moment fondateur pour la communauté, qui marque une nouvelle étape dans l'accompagnement des entrepreneures.",
      },
      {
        n: 12,
        type: "Événement",
        quand: "Décembre 2025",
        lieu: "Lyon · France",
        titre: "InPowher Sororité",
        texte:
          "Avec La Saint-Louisienne. Une soirée intimiste placée sous le signe de la sororité et du partage d'expériences, dans un cadre gastronomique d'exception.",
      },
      {
        n: 11,
        type: "InPowher Trip",
        quand: "Octobre 2025",
        lieu: "Marrakech · Maroc",
        titre: "InPowher Business Trip",
        texte:
          "Immersion business premium : mastermind stratégique, networking et retraite intensive au cœur de la ville rouge. Cinq jours pour transformer ta vision entrepreneuriale.",
      },
      {
        n: 10,
        type: "Événement",
        quand: "Juin 2025",
        lieu: "Paris · France",
        titre: "Make Her Day · la première édition",
        texte:
          "Une journée dédiée à célébrer, inspirer et connecter les femmes. La toute première édition a réuni la communauté autour d'ateliers, de moments de partage et de sororité pure.",
      },
    ],
  },
  {
    annee: "2024",
    evenements: [
      {
        n: 9,
        type: "InPowher Trip",
        quand: "Octobre 2024",
        lieu: "Canton · Chine",
        titre: "InPowher China · Canton Fair",
        texte:
          "Expédition business à la Canton Fair, le plus grand salon international d'import-export. Une immersion unique dans le commerce mondial.",
      },
      {
        n: 8,
        type: "Formation",
        quand: "Juillet 2024",
        lieu: "Dakar · Sénégal",
        titre: "E-commerce · développer sa marque à l'international",
        texte:
          "Formation intensive à l'Hôtel Azalaï. Les participantes ont appris à structurer leur e-commerce et à développer leur marque au-delà des frontières.",
      },
      {
        n: 7,
        type: "Congrès",
        quand: "Mai 2024",
        lieu: "Abidjan · Côte d'Ivoire",
        titre: "Congrès Esthétique Beauty",
        texte:
          "Participation au Congrès Esthétique Beauty à l'Hôtel Azalaï. Une présence remarquée de la communauté dans l'univers de la beauté et du bien-être.",
      },
      {
        n: 6,
        type: "InPowher Trip",
        quand: "Mai 2024",
        lieu: "Marrakech · Maroc",
        titre: "InPowher Business Trip",
        texte:
          "Deuxième édition. Cinq jours d'immersion business, masterclasses stratégiques et networking haut niveau dans un cadre somptueux.",
      },
      {
        n: 5,
        type: "Workshop",
        quand: "Avril 2024",
        lieu: "Paris · France",
        titre: "Exploiter son potentiel",
        texte:
          "Workshop développement personnel et business. Une journée pour identifier ses forces, dépasser ses blocages et libérer tout son potentiel entrepreneurial.",
      },
    ],
  },
  {
    annee: "2022",
    evenements: [
      {
        n: 4,
        type: "Événement",
        quand: "Décembre 2022",
        lieu: "Grenoble · France",
        titre: "Inspir'Up Day · les clés de la réussite au féminin",
        texte:
          "Apprendre aux jeunes collégiennes à déconstruire les stéréotypes de genre dans la vie professionnelle. Une journée d'inspiration et de transmission pour la nouvelle génération.",
      },
      {
        n: 3,
        type: "Formation",
        quand: "2022",
        lieu: "Dakar · Sénégal",
        titre: "Développer son entreprise à l'international",
        texte:
          "Formation stratégique dédiée à l'expansion internationale. Les entrepreneures ont acquis les clés pour structurer leur développement au-delà des frontières.",
      },
      {
        n: 2,
        type: "Formation",
        quand: "2022",
        lieu: "Dakar · Sénégal",
        titre: "Lancement du programme The Third Business",
        texte:
          "Avec le club privé The Third. Formation complète au lancement d'entreprise et au marketing digital, conçue pour donner aux femmes les outils concrets de la réussite entrepreneuriale.",
      },
    ],
  },
  {
    annee: "2021",
    evenements: [
      {
        n: 1,
        type: "Événement",
        quand: "Mars 2021",
        lieu: "Grenoble · France",
        titre: "Lancement d'InPowher",
        texte:
          "La naissance du mouvement. Le tout premier événement, point de départ d'une aventure qui allait transformer la vie de centaines d'entrepreneures.",
      },
    ],
  },
];

/** La photo d'un événement. Absente du dossier ? La carte s'affiche sans, sans rien casser. */
function PhotoEvenement({ n, titre }: { n: number; titre: string }) {
  const [absente, setAbsente] = useState(false);
  if (absente) return null;
  return (
    <img
      src={`/media/histoire/event-${String(n).padStart(2, "0")}.jpg`}
      alt={titre}
      loading="lazy"
      onError={() => setAbsente(true)}
      className="ip-photo shrink-0"
      style={{
        width: "100%",
        maxWidth: 220,
        aspectRatio: "4/3",
        objectFit: "cover",
        borderRadius: 18,
        boxShadow: "var(--shadow-sm)",
      }}
    />
  );
}

export default function Histoire() {
  useEffect(() => {
    document.documentElement.style.setProperty("--dye", "#111111");
    document.documentElement.style.setProperty("--dye-clair", "#565656");
    window.scrollTo(0, 0);
  }, []);

  return (
    <div style={{ background: "var(--cream)", color: "var(--ink)" }}>
      <SiteHeader />

      {/* HERO */}
      <section className="relative overflow-hidden" style={{ padding: "clamp(140px, 16vw, 175px) 0 80px" }}>
        <Shapes />
        <div className="ip-wrap relative z-10 grid md:grid-cols-2 gap-14 items-center">
          <Reveal>
            <p className="ip-section-label">L'histoire</p>
            <h1 className="ip-h-display" style={{ fontSize: "clamp(2.3rem, 5.4vw, 4.2rem)", margin: "20px 0 0" }}>
              On ne naît pas leader,{" "}
              <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                on le devient.
              </span>
            </h1>
            <p
              className="ip-serif"
              style={{
                fontSize: "clamp(1.35rem, 2.6vw, 1.85rem)",
                lineHeight: 1.35,
                margin: "26px 0 0",
                maxWidth: "24ch",
              }}
            >
              « Je veux offrir ce que je n'ai pas eu en démarrant. »
            </p>

            <p className="ip-lead" style={{ color: "var(--ink-soft)", margin: "26px 0 0" }}>
              Je ne suis pas née entrepreneure. J'ai commencé à travailler comme femme de ménage.
            </p>

            <p className="ip-lead" style={{ color: "var(--ink-soft)", margin: "16px 0 0" }}>
              J'ai gravi les escaliers une marche après l'autre. Dans ces escaliers, j'ai trébuché.
            </p>

            <p className="ip-lead" style={{ color: "var(--ink-soft)", margin: "16px 0 0" }}>
              Parfois je suis redescendue tout en bas. Je n'ai jamais cessé de remonter.
            </p>
          </Reveal>
          <Reveal delay={150}>
            <Tilt max={5}>
              <img
                src={PHOTOS.sophieHero}
                alt="Sophie, fondatrice d'InPowher"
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

      <Marquee items={["Depuis 2020", "Lyon", "Paris", "Dakar", "6 000 femmes", "16 pays"]} />

      {/* LA LETTRE */}
      <section style={{ padding: "0 0 40px" }}>
        <div className="ip-wrap" style={{ maxWidth: 760 }}>

          {/* ===== ACTE 1 ===== */}
          <Reveal>
            <p className="ip-section-label">Acte I · le plafond</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="ip-h1" style={{ fontSize: "clamp(1.7rem, 3.6vw, 2.6rem)", margin: "16px 0 0" }}>
              J'étais performante.{" "}
              <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                Mais je n'étais pas à ma place.
              </span>
            </h2>
          </Reveal>

          <div style={{ marginTop: 28 }}>
            {[
              "Douze ans en ressources humaines, cadre dans une multinationale. Un périmètre international, quatorze usines de production. Cinq mille collaborateurs. Une équipe de seize personnes à manager. De hautes responsabilités, des comités de direction.",
              "J'étais performante. Mais je sentais que je n'étais pas à ma place. J'étais dans un moule qui n'était pas le mien.",
            ].map((t, i) => (
              <Reveal key={i} delay={120 + i * 60}>
                <p style={{ color: "var(--ink-soft)", fontSize: "1.05rem", lineHeight: 1.72, margin: "0 0 18px" }}>
                  {t}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200}>
            <p
              className="ip-serif"
              style={{ fontSize: "clamp(1.5rem, 3.2vw, 2.1rem)", lineHeight: 1.3, margin: "34px 0 0" }}
            >
              Et puis un jour, j'ai tout plaqué.
            </p>
          </Reveal>

          <div style={{ marginTop: 20 }}>
            {[
              "J'ai lancé mon cabinet en management stratégique des ressources humaines. Sans filet, avec l'audace pour seul bagage.",
              "C'est de là qu'est née la pensée d'InPowher, il y a six ans. J'étais seule. Sans mentor. Sans modèle féminin qui me ressemblait. Sans personne pour me dire : « attention, pas par là. » Pour éviter aux autres ce que j'ai vécu.",
              "Les incubateurs m'ont ouvert leurs portes. Je me suis certifiée, formée, outillée. Et surtout, j'ai trouvé ma blueprint : ma mission de vie.",
            ].map((t, i) => (
              <Reveal key={i} delay={240 + i * 60}>
                <p style={{ color: "var(--ink-soft)", fontSize: "1.05rem", lineHeight: 1.72, margin: "0 0 18px" }}>
                  {t}
                </p>
              </Reveal>
            ))}
          </div>

          {/* Les chiffres d'avant */}
          <Reveal delay={280}>
            <div
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center"
              style={{
                margin: "44px 0 0",
                padding: "34px 20px",
                borderTop: "1px solid rgba(0,0,0,0.12)",
                borderBottom: "1px solid rgba(0,0,0,0.12)",
              }}
            >
              {[
                { c: "14", l: "usines de production" },
                { c: "5 000", l: "collaborateurs" },
                { c: "16", l: "personnes managées" },
                { c: "12", l: "ans de terrain" },
              ].map((x) => (
                <div key={x.l}>
                  <span className="ip-num" style={{ fontSize: "clamp(1.8rem, 4vw, 2.7rem)" }}>
                    {x.c}
                  </span>
                  <p style={{ color: "var(--ink-soft)", fontSize: "0.86rem", margin: "6px 0 0" }}>
                    {x.l}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* ===== ACTE 2 ===== */}
          <Reveal>
            <p className="ip-section-label" style={{ marginTop: 72 }}>
              Acte II · le combat
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="ip-h1" style={{ fontSize: "clamp(1.7rem, 3.6vw, 2.6rem)", margin: "16px 0 0" }}>
              Personne ne te prévient{" "}
              <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                pour la solitude.
              </span>
            </h2>
          </Reveal>

          <div style={{ marginTop: 28 }}>
            {[
              "Personne ne te prévient pour la solitude. Ni pour les charges, la gestion de l'entourage, la pression du chiffre et de la trésorerie.",
              "Ce que personne ne te dit quand tu entreprends seule, c'est la solitude des décisions. Le poids de ne pouvoir blâmer personne. La foi qui devient ton seul ancrage.",
              "Chaque erreur, je l'ai payée. En argent. En temps. En énergie. En burn-out. En nuits blanches.",
            ].map((t, i) => (
              <Reveal key={i} delay={120 + i * 60}>
                <p style={{ color: "var(--ink-soft)", fontSize: "1.05rem", lineHeight: 1.72, margin: "0 0 18px" }}>
                  {t}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200}>
            <p
              className="ip-serif"
              style={{ fontSize: "clamp(1.5rem, 3.2vw, 2.1rem)", lineHeight: 1.3, margin: "24px 0 0" }}
            >
              Et chaque erreur m'a tout appris.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <p style={{ color: "var(--ink-soft)", fontSize: "1.05rem", lineHeight: 1.72, margin: "20px 0 0" }}>
              C'est exactement ce que je retranscris dans nos parcours et dans nos méthodes. Rien
              d'inventé : du vécu, transformé en système.
            </p>
          </Reveal>

          {/* ===== ACTE 3 ===== */}
          <Reveal>
            <p className="ip-section-label" style={{ marginTop: 72 }}>
              Acte III · la reconversion
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="ip-h1" style={{ fontSize: "clamp(1.7rem, 3.6vw, 2.6rem)", margin: "16px 0 0" }}>
              Je suis une{" "}
              <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                GEEK en talons.
              </span>
            </h2>
          </Reveal>

          <div style={{ marginTop: 28 }}>
            {[
              "Mon parcours m'a amenée à me reconvertir dans la tech et les métiers du digital.",
              "J'ai compris que tous les projets que j'avais menés dans ma carrière avaient un seul point commun : l'acquisition client.",
              "Savoir faire venir le client intelligemment. Savoir le garder durablement. Et le faire en optimisant les coûts.",
            ].map((t, i) => (
              <Reveal key={i} delay={120 + i * 60}>
                <p style={{ color: "var(--ink-soft)", fontSize: "1.05rem", lineHeight: 1.72, margin: "0 0 18px" }}>
                  {t}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={180}>
            <p style={{ color: "var(--ink-soft)", fontSize: "1.05rem", lineHeight: 1.72, margin: "0 0 18px" }}>
              Tout mon cheminement se rattache à une seule chose. Ma zone de génie :{" "}
              <strong style={{ color: "var(--ink)", fontWeight: 700 }}>
                la capacité à opérationnaliser une stratégie en quelques minutes.
              </strong>
            </p>
          </Reveal>

          <Reveal delay={220}>
            <p style={{ color: "var(--ink-soft)", fontSize: "1.05rem", lineHeight: 1.72, margin: "0 0 18px" }}>
              C'est ce que j'utilise dans chacun des projets portés par InPowher.
            </p>
          </Reveal>

          <Reveal delay={260}>
            <p
              className="ip-serif"
              style={{ fontSize: "clamp(1.4rem, 3vw, 1.95rem)", lineHeight: 1.32, margin: "34px 0 0" }}
            >
              Aujourd'hui, InPowher c'est six mille femmes. Seize pays. Six ans de terrain. Et
              beaucoup de love.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <p style={{ color: "var(--ink-soft)", fontSize: "1.05rem", lineHeight: 1.72, margin: "22px 0 0" }}>
              Tout un écosystème que personne n'a construit pour moi, mais que j'ai bâti pour nous.
            </p>
          </Reveal>

          <Reveal delay={340}>
            <p
              className="ip-signature"
              style={{ fontSize: "clamp(1.9rem, 4vw, 2.7rem)", margin: "40px 0 0", color: "var(--ink)" }}
            >
              Sophie D.
            </p>
          </Reveal>

        </div>
      </section>

      {/* ===== L'APPEL ===== */}
      <section style={{ padding: "0 0 90px" }}>
        <div className="ip-wrap">
          <Reveal>
            <div
              className="relative overflow-hidden mx-auto"
              style={{
                background: "var(--ink)",
                color: "#fff",
                borderRadius: "var(--radius-lg)",
                padding: "clamp(48px, 6vw, 80px) clamp(28px, 5vw, 72px)",
                maxWidth: 900,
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
              <div className="relative z-10">
                <p className="ip-section-label" style={{ color: "rgba(255,255,255,0.55)" }}>
                  À toi qui lis
                </p>

                <h2
                  className="ip-h1"
                  style={{ fontSize: "clamp(1.7rem, 3.8vw, 2.7rem)", margin: "18px 0 0", color: "#fff" }}
                >
                  Tu n'as pas besoin qu'on te motive.{" "}
                  <span className="ip-serif" style={{ color: "rgba(255,255,255,0.62)" }}>
                    Tu as besoin d'un chemin.
                  </span>
                </h2>

                {[
                  "Tu sais déjà travailler. Ce qui te manque, ce n'est pas l'envie : c'est un chemin clair, et des femmes qui l'ont déjà pris.",
                  "InPowher, c'est ce que j'aurais voulu trouver en démarrant. Les clés, les outils, et la pièce où on te prend au sérieux.",
                  "Je ne peux pas t'éviter tous les murs. Je peux t'éviter les miens.",
                ].map((t, i) => (
                  <p
                    key={i}
                    style={{
                      color: "rgba(255,255,255,0.78)",
                      fontSize: "1.03rem",
                      lineHeight: 1.7,
                      margin: i === 0 ? "26px 0 0" : "16px 0 0",
                      maxWidth: "62ch",
                    }}
                  >
                    {t}
                  </p>
                ))}

                <p
                  className="ip-serif"
                  style={{ fontSize: "clamp(1.5rem, 3.2vw, 2.1rem)", lineHeight: 1.3, margin: "34px 0 0", color: "#fff" }}
                >
                  La porte est ouverte. Entre.
                </p>

                <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.95rem", margin: "22px 0 0" }}>
                  Sophie, fondatrice d'InPowher
                </p>

                <div className="flex flex-wrap gap-3" style={{ marginTop: 36 }}>
                  <Link to="/outils" className="ip-btn ip-btn-light">
                    Outils de croissance offerts <span className="ip-arrow">→</span>
                  </Link>
                  <Link to="/#parcours" className="ip-btn ip-btn-ghost-nuit">
                    Voir les parcours
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* LE FIL CONDUCTEUR, décroissant */}
      <section
        style={{
          padding: "clamp(56px, 7vw, 90px) 0",
          background: "var(--cream-2)",
          borderRadius: "var(--radius-lg)",
          margin: "0 24px 90px",
        }}
      >
        <div className="ip-wrap">
          <div className="text-center" style={{ marginBottom: 56 }}>
            <Reveal>
              <p className="ip-section-label">On avance ensemble · hustle together</p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="ip-h1" style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", margin: "18px 0 0" }}>
                Les événements qui ont marqué{" "}
                <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                  la communauté.
                </span>
              </h2>
            </Reveal>
            <Reveal delay={170}>
              <p className="ip-lead mx-auto" style={{ color: "var(--ink-soft)", margin: "20px auto 0" }}>
                Du plus récent au tout premier.
              </p>
            </Reveal>
          </div>

          <div className="max-w-4xl mx-auto" style={{ position: "relative" }}>
            {FIL.map((bloc, bi) => (
              <div key={bloc.annee} style={{ marginTop: bi === 0 ? 0 : 48 }}>
                <Reveal>
                  <div
                    className="flex items-center gap-5"
                    style={{ marginBottom: 20 }}
                  >
                    <span
                      className="ip-num ip-serif"
                      style={{ fontSize: "clamp(2rem, 4.5vw, 2.9rem)", lineHeight: 1 }}
                    >
                      {bloc.annee}
                    </span>
                    <span
                      aria-hidden
                      style={{ height: 1, background: "rgba(0,0,0,0.14)", flexGrow: 1 }}
                    />
                  </div>
                </Reveal>

                <div className="space-y-4">
                  {bloc.evenements.map((e, i) => (
                    <Reveal key={e.n} delay={i * 50}>
                      <div
                        className="ip-card flex flex-col sm:flex-row gap-5 sm:gap-8"
                        style={{ padding: "26px 30px" }}
                      >
                        <div className="grow">
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                            <span
                              className="ip-num"
                              style={{
                                fontSize: "0.82rem",
                                color: "var(--ink-soft)",
                                letterSpacing: "0.04em",
                              }}
                            >
                              #{e.n}
                            </span>
                            <span
                              style={{
                                fontSize: "0.72rem",
                                textTransform: "uppercase",
                                letterSpacing: "0.09em",
                                fontWeight: 600,
                                padding: "5px 11px",
                                borderRadius: 99,
                                background: "var(--ink)",
                                color: "#fff",
                              }}
                            >
                              {e.type}
                            </span>
                            <span style={{ fontSize: "0.85rem", color: "var(--ink-soft)" }}>
                              {e.quand}
                            </span>
                            <span aria-hidden style={{ color: "rgba(0,0,0,0.2)" }}>·</span>
                            <span style={{ fontSize: "0.85rem", color: "var(--ink-soft)" }}>
                              {e.lieu}
                            </span>
                          </div>

                          <h3 className="ip-h2" style={{ fontSize: "1.24rem", margin: "14px 0 0" }}>
                            {e.titre}
                          </h3>
                          <p
                            style={{
                              color: "var(--ink-soft)",
                              fontSize: "0.97rem",
                              margin: "10px 0 0",
                            }}
                          >
                            {e.texte}
                          </p>
                        </div>

                        <PhotoEvenement n={e.n} titre={e.titre} />
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALERIE */}
      <section style={{ padding: "0 0 90px" }}>
        <div className="ip-wrap">
          <div className="text-center" style={{ marginBottom: 44 }}>
            <Reveal>
              <h2 className="ip-h1" style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", margin: 0 }}>
                En{" "}
                <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                  images.
                </span>
              </h2>
            </Reveal>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {PHOTOS.sophie.map((p, i) => (
              <Reveal key={i} delay={i * 60}>
                <img
                  src={p}
                  alt={`InPowher, chapitre ${i + 1}`}
                  loading="lazy"
                  className="ip-photo"
                  style={{
                    width: "100%",
                    aspectRatio: "3/4",
                    objectFit: "cover",
                    borderRadius: 22,
                    boxShadow: "var(--shadow-sm)",
                  }}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CHIFFRES + CTA */}
      <section style={{ padding: "0 0 100px" }}>
        <div className="ip-wrap">
          <Reveal>
            <div
              className="relative overflow-hidden"
              style={{
                background: "var(--ink)",
                color: "#fff",
                borderRadius: "var(--radius-lg)",
                padding: "clamp(48px, 6vw, 80px) clamp(28px, 5vw, 64px)",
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
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                  {CHIFFRES.map((p, i) => (
                    <div key={i}>
                      <span
                        className="ip-num"
                        style={{ fontSize: "clamp(2.4rem, 4.5vw, 3.6rem)", color: "#fff" }}
                      >
                        {p.chiffre}
                      </span>
                      <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.92rem", margin: "8px 0 0" }}>
                        {p.label}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="text-center" style={{ marginTop: 56 }}>
                  <Link to="/#parcours" className="ip-btn ip-btn-light">
                    Écrire la suite avec nous <span className="ip-arrow">→</span>
                  </Link>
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
