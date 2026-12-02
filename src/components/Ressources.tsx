import { useEffect, useState, type FormEvent } from "react";
import { FILTRES_RESSOURCE, RESSOURCES, type Ressource } from "../data/content";
import { envoyerLead } from "../lib/lead";
import Reveal from "./Reveal";

/**
 * La bibliothèque d'outils offerts.
 *
 * Toutes les ressources sont VISIBLES dès l'arrivée — on ne cache rien, on
 * montre ce qu'il y a à prendre. Ce qui est verrouillé, c'est l'accès : un
 * clic ouvre le formulaire de contact, et une fois rempli tout s'ouvre.
 *
 * On ne redemande pas ses coordonnées à chaque ressource (c'est le plus sûr
 * moyen de perdre la visiteuse), mais CHAQUE clic est envoyé au CRM avec le
 * nom de la ressource : tu sais qui a pris quoi.
 */

const CLE_STOCKAGE = "inpowher_ressources_debloquees";

/** Lit l'état d'accès sans jamais faire planter la page (navigation privée). */
function dejaDebloque(): boolean {
  try {
    return localStorage.getItem(CLE_STOCKAGE) === "oui";
  } catch {
    return false;
  }
}

export default function Ressources() {
  const [filtre, setFiltre] = useState("Tout");
  /* L'accès est lu une seule fois, à la construction : pas de rendu en cascade. */
  const [ouvert, setOuvert] = useState(dejaDebloque);
  const [demandee, setDemandee] = useState<Ressource | null>(null);
  const [choisie, setChoisie] = useState<Ressource | null>(null);
  const [erreur, setErreur] = useState("");

  /* Fermeture au clavier + blocage du défilement derrière le panneau. */
  useEffect(() => {
    if (!demandee) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDemandee(null);
    };
    window.addEventListener("keydown", onKey);
    const avant = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = avant;
    };
  }, [demandee]);

  const liste = RESSOURCES.filter((r) => filtre === "Tout" || r.theme === filtre);

  function cliquer(r: Ressource) {
    if (ouvert) {
      /* Déjà identifiée : on note quand même la ressource prise. */
      void envoyerLead({ type: "ressource-ouverte", ressource: r.cle, parcours: "Outils offerts" });
      setChoisie(r);
      return;
    }
    setErreur("");
    setDemandee(r);
  }

  function valider(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErreur("");
    const fd = new FormData(e.currentTarget);
    const prenom = String(fd.get("prenom") || "").trim();
    const email = String(fd.get("email") || "").trim();
    const whatsapp = String(fd.get("whatsapp") || "").trim();
    const consentement = fd.get("consentement") ? "oui" : "";

    if (prenom.length < 2) {
      setErreur("Dis-nous ton prénom, qu'on sache à qui on écrit.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErreur("Vérifie ton adresse e-mail — il manque quelque chose.");
      return;
    }
    if (whatsapp.replace(/\D/g, "").length < 8) {
      setErreur("Ton numéro WhatsApp semble incomplet — pense à l'indicatif pays (ex. +33).");
      return;
    }
    if (!consentement) {
      setErreur("Il nous faut ton accord pour t'envoyer la ressource.");
      return;
    }

    /* On N'ATTEND PAS l'envoi : `keepalive` garantit que la requête part même
       si l'onglet change, et surtout le navigateur n'ouvre un nouvel onglet que
       dans la foulée immédiate du clic. Après un `await`, le bloqueur de fenêtres
       l'interdirait — et le Drive ne s'ouvrirait pas. */
    void envoyerLead({
      type: "ressource",
      ressource: demandee ? demandee.cle : "",
      parcours: "Outils offerts",
      prenom,
      email,
      whatsapp,
      consentement: "oui",
      date: new Date().toISOString(),
    });

    try {
      localStorage.setItem(CLE_STOCKAGE, "oui");
    } catch {
      /* navigation privée : l'accès vaut pour la visite en cours */
    }

    if (demandee?.lien) window.open(demandee.lien, "_blank", "noopener");

    setOuvert(true);
    setChoisie(demandee);
    setDemandee(null);
  }

  return (
    <div>
      {/* --- Les filtres par famille. Ils n'apparaissent qu'à partir de deux
             familles : avec une seule, un filtre ne filtre rien. --- */}
      <Reveal>
        <div
          className="flex flex-wrap justify-center gap-2.5"
          style={{ marginBottom: 40, display: FILTRES_RESSOURCE.length < 3 ? "none" : undefined }}
        >
          {FILTRES_RESSOURCE.map((t) => {
            const actif = t === filtre;
            return (
              <button
                key={t}
                type="button"
                onClick={() => setFiltre(t)}
                aria-pressed={actif}
                style={{
                  border: `1px solid ${actif ? "var(--ink)" : "var(--line)"}`,
                  background: actif ? "var(--ink)" : "transparent",
                  color: actif ? "#fff" : "var(--ink)",
                  borderRadius: 999,
                  padding: "9px 20px",
                  fontSize: "0.9rem",
                  fontWeight: 500,
                  cursor: "pointer",
                  transition: "background .18s, color .18s, border-color .18s",
                }}
              >
                {t}
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* --- La bande d'état, une fois l'accès ouvert --- */}
      {ouvert && (
        <Reveal>
          <p
            className="text-center"
            style={{
              color: "var(--ink-soft)",
              fontSize: "0.92rem",
              margin: "0 0 30px",
            }}
          >
            Ton accès est ouvert — toutes les ressources, celles d'aujourd'hui et les
            prochaines.
          </p>
        </Reveal>
      )}

      {/* --- Les ressources : toujours toutes visibles --- */}
      <div
        className={`grid gap-6 ${
          RESSOURCES.length < 3 ? "sm:grid-cols-2 max-w-3xl mx-auto" : "sm:grid-cols-2 lg:grid-cols-4"
        }`}
      >
        {liste.map((r, i) => (
          <Reveal key={r.cle} delay={(i % 4) * 70}>
            <article
              className="ip-card h-full flex flex-col"
              style={{ overflow: "hidden" }}
            >
              <div style={{ position: "relative" }}>
                <img
                  src={r.image}
                  alt={r.titre}
                  loading="lazy"
                  style={{
                    width: "100%",
                    aspectRatio: "4/3",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
                <span
                  className="ip-label"
                  style={{
                    position: "absolute",
                    top: 14,
                    left: 14,
                    background: "rgba(255,255,255,0.94)",
                    color: "var(--ink)",
                    borderRadius: 100,
                    padding: "6px 13px",
                    fontSize: "0.66rem",
                  }}
                >
                  {r.type}
                </span>
              </div>

              <div className="flex flex-col grow" style={{ padding: "24px 22px 22px" }}>
                <h3 className="ip-h2" style={{ fontSize: "1.18rem", margin: 0, lineHeight: 1.3 }}>
                  {r.titre}
                </h3>
                <p
                  style={{
                    color: "var(--ink-soft)",
                    fontSize: "0.93rem",
                    lineHeight: 1.55,
                    margin: "10px 0 0",
                  }}
                >
                  {r.desc}
                </p>

                <div style={{ marginTop: "auto", paddingTop: 20 }}>
                  {ouvert && r.lien ? (
                    /* Une fois l'accès ouvert, c'est un vrai lien : il marche au
                       premier clic, même si un bloqueur a gêné l'ouverture
                       automatique juste après le formulaire. */
                    <a
                      href={r.lien}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => cliquer(r)}
                      className="ip-btn ip-btn-nuit w-full justify-center"
                      style={{ fontSize: "0.9rem", padding: "12px 18px" }}
                    >
                      {r.action} <span className="ip-arrow">→</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => cliquer(r)}
                      className={`ip-btn ${ouvert ? "ip-btn-nuit" : "ip-btn-dye"} w-full justify-center`}
                      style={{ fontSize: "0.9rem", padding: "12px 18px" }}
                    >
                      {ouvert ? "Bientôt disponible" : "Débloquer l'outil gratuitement"}{" "}
                      <span className="ip-arrow">→</span>
                    </button>
                  )}

                  {ouvert && choisie?.cle === r.cle && r.lien && (
                    <p
                      style={{
                        fontSize: "0.82rem",
                        color: "var(--ink-soft)",
                        margin: "10px 0 0",
                        textAlign: "center",
                      }}
                    >
                      Ça s'ouvre dans un nouvel onglet.
                    </p>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {/* --- Le formulaire, en panneau --- */}
      {demandee && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Débloquer ${demandee.titre}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setDemandee(null);
          }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 90,
            background: "rgba(17,17,17,0.55)",
            backdropFilter: "blur(3px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 20,
            overflowY: "auto",
          }}
        >
          <div
            className="ip-card"
            style={{
              width: "100%",
              maxWidth: 480,
              padding: "clamp(28px, 4vw, 40px)",
              maxHeight: "92vh",
              overflowY: "auto",
            }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="ip-section-label" style={{ margin: 0 }}>
                  Accès offert
                </p>
                <h3
                  className="ip-h2"
                  style={{ fontSize: "1.35rem", margin: "10px 0 0", lineHeight: 1.3 }}
                >
                  {demandee.titre}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDemandee(null)}
                aria-label="Fermer"
                style={{
                  border: "none",
                  background: "none",
                  cursor: "pointer",
                  fontSize: "1.5rem",
                  lineHeight: 1,
                  color: "var(--ink-soft)",
                  padding: 4,
                }}
              >
                ×
              </button>
            </div>

            <p style={{ color: "var(--ink-soft)", fontSize: "0.93rem", margin: "14px 0 0" }}>
              Un seul formulaire, et toute la bibliothèque s'ouvre — celle d'aujourd'hui et les
              prochaines. Le document s'ouvre juste après, dans un nouvel onglet.
            </p>

            <form onSubmit={valider} style={{ marginTop: 24 }} noValidate>
              <div className="grid gap-3">
                <input
                  className="ip-input"
                  name="prenom"
                  type="text"
                  placeholder="Ton prénom"
                  autoComplete="given-name"
                  required
                />
                <input
                  className="ip-input"
                  name="email"
                  type="email"
                  placeholder="Ton e-mail"
                  autoComplete="email"
                  required
                />
                <input
                  className="ip-input"
                  name="whatsapp"
                  type="tel"
                  placeholder="Ton WhatsApp (avec l'indicatif, ex. +33…)"
                  autoComplete="tel"
                  required
                />
              </div>

              <label
                style={{
                  display: "flex",
                  gap: 11,
                  alignItems: "flex-start",
                  margin: "20px 0 0",
                  fontSize: "0.86rem",
                  lineHeight: 1.5,
                  color: "var(--ink-soft)",
                  cursor: "pointer",
                }}
              >
                <input
                  type="checkbox"
                  name="consentement"
                  style={{ marginTop: 3, width: 17, height: 17, flexShrink: 0, accentColor: "var(--ink)" }}
                />
                <span>
                  J'accepte de recevoir cette ressource et les actualités d'InPowher par e-mail et
                  WhatsApp, et que mes données soient utilisées pour me répondre. Je peux me
                  désinscrire à tout moment.
                </span>
              </label>

              {erreur && (
                <p style={{ color: "#b3261e", fontSize: "0.86rem", margin: "14px 0 0" }}>{erreur}</p>
              )}

              <button
                type="submit"
                className="ip-btn ip-btn-dye w-full justify-center"
                style={{ marginTop: 22 }}
              >
                Débloquer les ressources{" "}
                <span className="ip-arrow">→</span>
              </button>

              <p
                style={{
                  fontSize: "0.78rem",
                  color: "var(--ink-soft)",
                  margin: "14px 0 0",
                  textAlign: "center",
                  lineHeight: 1.5,
                }}
              >
                Gratuit, sans engagement. Tes données servent uniquement à te répondre et ne sont
                jamais revendues. Désinscription en un clic.
              </p>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
