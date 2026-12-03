import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import Marquee from "../components/Marquee";
import Reveal from "../components/Reveal";
import Shapes from "../components/Shapes";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import {
  CAPTURE_URL,
  FORMULAIRE_URL,
  ICLOSED_URL,
  PARCOURS,
  RESSOURCES,
  WHATSAPP_CHAINE_URL,
} from "../data/content";
import {
  FINANCEMENT_ECOLE,
  FORMATIONS_ECOLE,
  PEDAGOGIE_ECOLE,
  PLATEFORMES_ECOLE,
} from "../data/ecole";
import { ICONES_PLATEFORMES } from "../data/icones-plateformes";

/** L'espace membre, où s'ouvrent les bibliothèques de plateformes. */
const ESPACE_MEMBRE = "https://app.gohighlevel.com/login";

/** Les outils offerts passent par la page de capture : on demande le
    contact, on donne l'outil. Rien à voir avec une candidature. */
const FORM_CAPTURE = CAPTURE_URL;

/** Candidater à un parcours ou à une formation : l'autre formulaire. */
const FORM_CANDIDATURE = FORMULAIRE_URL;

/** Ordre voulu sur cette page : on entre, on teste à côté, on passe à l'échelle. */
const ORDRE = ["starther", "nexther", "scalher"];

/** « starther » → « Starther » : le nom d'une seule pièce, comme le logotype. */
const nomParcours = (id: string) => id.charAt(0).toUpperCase() + id.slice(1);

const CADENAS = (
  <svg width="11" height="13" viewBox="0 0 11 13" fill="none" aria-hidden="true">
    <rect x="1" y="5.5" width="9" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
    <path d="M3.5 5.5V3.5a2 2 0 0 1 4 0v2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);

export default function BusinessSchool() {
  const parcours = ORDRE.map((id) => PARCOURS.find((p) => p.id === id)).filter(
    (p): p is (typeof PARCOURS)[number] => Boolean(p),
  );

  /* ---- Modale des outils offerts ---------------------------------- */
  const [outilOuvert, setOutilOuvert] = useState<{ cle: string; titre: string } | null>(null);
  const boutonFermer = useRef<HTMLButtonElement>(null);
  const dernierDeclencheur = useRef<HTMLElement | null>(null);

  const fermer = useCallback(() => setOutilOuvert(null), []);

  useEffect(() => {
    if (!outilOuvert) {
      document.body.style.overflow = "";
      dernierDeclencheur.current?.focus();
      return;
    }
    document.body.style.overflow = "hidden";
    boutonFermer.current?.focus();
    const surTouche = (e: KeyboardEvent) => {
      if (e.key === "Escape") fermer();
    };
    document.addEventListener("keydown", surTouche);
    return () => document.removeEventListener("keydown", surTouche);
  }, [outilOuvert, fermer]);

  /* La clé de la ressource part dans l'URL du formulaire : c'est elle qui
     dit, dans le CRM, lequel des outils a été demandé. */
  const urlFormulaire = outilOuvert
    ? `${FORM_CAPTURE}?ressource=${encodeURIComponent(outilOuvert.cle)}`
    : "";

  return (
    <>
      <SiteHeader ecole />

      {/* ================= HERO + LES TROIS PARCOURS ================= */}
      <section className="hero" id="hero" style={{ paddingTop: 120 }}>
        <Shapes />
        <div className="ip-wrap">
          <Reveal>
            <span className="ip-section-label">InPowher Business School</span>
            <h1 className="hero-title ip-h-display">
              On ne t'apprend pas le business.
              <br />
              On te le fait <span className="ip-serif">faire.</span>
            </h1>
            <p className="hero-sub">
              Trois parcours selon là où tu en es, des formations certifiantes pour renforcer tes
              compétences, et des séances qui produisent quelque chose à chaque fois.
            </p>
            <div className="hero-ctas">
              <a href={FORM_CANDIDATURE} target="_blank" rel="noreferrer" className="ip-btn ip-btn-nuit">
                Déposer ma candidature<span className="ip-arrow">→</span>
              </a>
              <a href="#parcours" className="ip-lien-doux">
                Voir les trois parcours ↓
              </a>
            </div>
            <div className="hero-stats">
              {[
                ["6 000+", "membres"],
                ["16", "pays"],
                ["11", "certifications"],
                ["6 ans", "sur le terrain"],
              ].map(([chiffre, label]) => (
                <div key={label}>
                  <span className="stat-num ip-num">{chiffre}</span>
                  <span className="stat-label">{label}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <div className="parcours-bloc" id="parcours">
            <Reveal>
              <div className="parcours-intro">
                <span className="ip-section-label">Les trois parcours</span>
                <p className="ip-lead">
                  Tu entres par celui qui correspond à ton activité aujourd'hui, pas à celle que tu
                  voudrais avoir.
                </p>
              </div>
            </Reveal>
            <div className="parcours-grid">
              {parcours.map((p, i) => {
                const nuit = i === 1;
                return (
                  <Reveal key={p.id} delay={i * 80}>
                    <article className={nuit ? "parcours-card nuit" : "parcours-card"}>
                      <img className="parcours-photo ip-photo" src={p.photo} alt="" loading="lazy" />
                      <div className="parcours-body">
                        <span className="parcours-marque">{nomParcours(p.id)}</span>
                        <h3 className="parcours-titre">{p.titre}</h3>
                        <p className="parcours-resume">{p.resume}</p>
                        <span className="parcours-repere">{p.repere}</span>
                        <ul className="parcours-liste">
                          {p.reconnais.slice(0, 3).map((r) => (
                            <li key={r}>{r}</li>
                          ))}
                        </ul>
                        {/* Le parcours mène à sa page, avec sa vidéo.
                            On regarde avant de candidater. */}
                        <Link
                          to={`/parcours/${p.id}`}
                          className={`ip-btn parcours-cta ${nuit ? "ip-btn-light" : "ip-btn-nuit"}`}
                        >
                          {p.cta}
                          <span className="ip-arrow">→</span>
                        </Link>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>

        <Marquee
          items={[
            "InPowher Business School",
            "Lyon · Paris · Dakar",
            "6 000+ membres",
            "16 pays",
            "Formations & certifications",
            "hustle together",
          ]}
        />
      </section>

      {/* ================= FORMATIONS & CERTIFICATIONS ================= */}
      <section className="ip-section ip-section-alt" id="formations">
        <div className="ip-wrap">
          <Reveal>
            <div className="ip-tete">
              <span className="ip-section-label">Formations &amp; Certifications</span>
              <h2 className="ip-h2">
                Renforce la compétence
                <br />
                qui te <span className="ip-serif">manque.</span>
              </h2>
              <p className="ip-lead">
                Chaque formation se prend seule ou en complément d'un parcours, et se valide sur une
                production, pas sur un temps de présence. Tu trouves ici l'objectif, la façon dont
                on évalue, et ce que ça ouvre.
              </p>
            </div>
          </Reveal>
          <div className="formation-grid">
            {FORMATIONS_ECOLE.map((f, i) => (
              <Reveal key={f.titre} delay={(i % 3) * 70}>
                <a href={FORM_CANDIDATURE} target="_blank" rel="noreferrer" className="ip-door formation-card">
                  <span className="formation-num ip-num">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="formation-titre">{f.titre}</h3>
                  <dl className="formation-meta">
                    <div>
                      <dt>Objectif</dt>
                      <dd>{f.objectif}</dd>
                    </div>
                    <div>
                      <dt>Évaluation</dt>
                      <dd>{f.evaluation}</dd>
                    </div>
                    <div>
                      <dt>Débouchés</dt>
                      <dd>{f.debouches}</dd>
                    </div>
                  </dl>
                  <span className="formation-lien">
                    Candidater<span className="ip-arrow">→</span>
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="note-bas">
              <p>
                À l'issue de chaque formation, tu reçois une attestation de compétences délivrée par
                InPowher Business School, qui décrit ce que tu as produit et validé.
              </p>
              <a href={ICLOSED_URL} target="_blank" rel="noreferrer" className="ip-lien-doux">
                En parler avec nous<span className="ip-arrow">→</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= COMMENT ON ENSEIGNE ================= */}
      <section className="ip-section ip-section-nuit" id="pedagogie">
        <div className="ip-wrap">
          <Reveal>
            <div className="ip-tete">
              <span className="ip-section-label ip-section-label-light">Comment on enseigne</span>
              <h2 className="ip-h2" style={{ color: "#fff" }}>
                Six règles, et elles ne <span className="ip-serif">bougent pas.</span>
              </h2>
              <p className="ip-lead ip-lead-light">
                Ce qui distingue l'école, ce n'est pas le contenu : il existe ailleurs. C'est la
                façon dont on te le fait travailler.
              </p>
            </div>
          </Reveal>
          <div className="pedago-grid">
            {PEDAGOGIE_ECOLE.map((r, i) => (
              <Reveal key={r.titre} delay={(i % 3) * 70}>
                <div className="pedago-item">
                  <span className="pedago-num ip-num">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="pedago-titre">{r.titre}</h3>
                    <p className="pedago-texte">{r.texte}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= OUTILS MOBILISABLES IMMÉDIATEMENT ================= */}
      <section className="ip-section" id="outils">
        <div className="ip-wrap">
          <Reveal>
            <div className="ip-tete">
              <span className="ip-section-label">Outils mobilisables immédiatement</span>
              <h2 className="ip-h2">
                À prendre maintenant,
                <br />à utiliser <span className="ip-serif">demain.</span>
              </h2>
              <p className="ip-lead">
                Les trames et protocoles qu'on applique sur le terrain. Offerts, sans attendre d'être
                inscrite.
              </p>
            </div>
          </Reveal>
          <div className="outils-grid">
            {RESSOURCES.map((r, i) => (
              <Reveal key={r.cle} delay={i * 80}>
                <button
                  type="button"
                  className="ip-door outil-card"
                  onClick={(e) => {
                    dernierDeclencheur.current = e.currentTarget;
                    setOutilOuvert({ cle: r.cle, titre: r.titre });
                  }}
                >
                  <div className="outil-tete">
                    <span className="outil-type">{r.type}</span>
                    <span className="outil-theme">{r.theme}</span>
                  </div>
                  <h3 className="outil-titre">{r.titre}</h3>
                  <p className="outil-desc">{r.desc}</p>
                  <span className="outil-lien">
                    Débloquer l'outil<span className="ip-arrow">→</span>
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="note-bas">
              <p>
                De nouveaux outils sont ajoutés régulièrement. La chaîne WhatsApp prévient à chaque
                sortie.
              </p>
              <a href={WHATSAPP_CHAINE_URL} target="_blank" rel="noreferrer" className="ip-lien-doux">
                Rejoindre la chaîne<span className="ip-arrow">→</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= RESSOURCES MEMBRES ================= */}
      <section className="ip-section ip-section-alt" id="ressources">
        <div className="ip-wrap">
          <Reveal>
            <div className="ip-tete">
              <span className="ip-section-label">Ressources membres</span>
              <h2 className="ip-h2">
                Les plateformes, déjà <span className="ip-serif">triées.</span>
              </h2>
              <p className="ip-lead">
                Neuf bibliothèques de référence, rangées par usage, pour ne pas perdre trois soirées
                à chercher par où commencer. L'accès s'ouvre avec ton espace membre.
              </p>
            </div>
          </Reveal>
          <div className="ressources-grid">
            {PLATEFORMES_ECOLE.map((p, i) => (
              <Reveal key={p.nom} delay={(i % 3) * 70}>
                <a href={ESPACE_MEMBRE} target="_blank" rel="noreferrer" className="ip-door ressource-card">
                  <div className="ressource-tete">
                    <span
                      className="ressource-icon"
                      aria-hidden="true"
                      dangerouslySetInnerHTML={{ __html: ICONES_PLATEFORMES[i] ?? "" }}
                    />
                    <span className="ressource-theme">{p.theme}</span>
                  </div>
                  <h3 className="ressource-nom">{p.nom}</h3>
                  <p className="ressource-desc">{p.desc}</p>
                  <span className="ressource-lock">{CADENAS}Réservé aux membres</span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FINANCEMENT ================= */}
      <section className="ip-section ip-section-nuit" id="financement">
        <div className="ip-wrap">
          <Reveal>
            <div className="ip-tete">
              <span className="ip-section-label ip-section-label-light">Financement</span>
              <h2 className="ip-h2" style={{ color: "#fff" }}>
                Ta formation peut être
                <br />
                <span className="ip-serif">prise en charge.</span>
              </h2>
              <p className="ip-lead ip-lead-light">
                Plusieurs dispositifs existent. Celui qui te concerne dépend de ton statut et de ta
                situation. On l'étudie avec toi avant l'inscription.
              </p>
            </div>
          </Reveal>
          <div className="financement-grid">
            {FINANCEMENT_ECOLE.map((f, i) => (
              <Reveal key={f.nom} delay={(i % 3) * 70}>
                <div className="financement-card">
                  <h3 className="financement-nom">{f.nom}</h3>
                  <p className="financement-desc">{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="financement-bas">
              <p>
                On regarde ton statut, ton budget et le calendrier, et on te dit en une fois ce qui
                est mobilisable.
              </p>
              <a href={ICLOSED_URL} target="_blank" rel="noreferrer" className="ip-btn ip-btn-light">
                Étudier mes options<span className="ip-arrow">→</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= CTA FINAL ================= */}
      <section className="cta-final">
        <div className="ip-wrap">
          <Reveal>
            <span className="ip-section-label">Rejoindre l'école</span>
            <h2 className="ip-h2 cta-titre">
              Tu sais déjà ce que tu veux construire.
              <br />
              Il te manque le <span className="ip-serif">comment.</span>
            </h2>
            <p className="ip-lead">
              La candidature prend quelques minutes. On regarde où tu en es, on te dit par quel
              parcours commencer, et ce que ça coûte vraiment.
            </p>
            <div className="hero-ctas" style={{ justifyContent: "center", marginTop: 10 }}>
              <a
                href={FORM_CANDIDATURE}
                target="_blank"
                rel="noreferrer"
                className="ip-btn ip-btn-nuit"
                style={{ padding: "18px 40px" }}
              >
                Déposer ma candidature<span className="ip-arrow">→</span>
              </a>
              <a href={ICLOSED_URL} target="_blank" rel="noreferrer" className="ip-btn ip-btn-light">
                Prendre rendez-vous
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <SiteFooter ecole />

      {/* ================= MODALE LEAD MAGNET ================= */}
      {outilOuvert && (
        <div
          className="ip-modale"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modale-titre"
          onClick={(e) => {
            if (e.target === e.currentTarget) fermer();
          }}
        >
          <div className="ip-modale-boite">
            <div className="ip-modale-tete">
              <div>
                <span className="ip-modale-sur">Débloquer l'outil</span>
                <h2 className="ip-modale-titre" id="modale-titre">
                  {outilOuvert.titre}
                </h2>
              </div>
              <button
                type="button"
                ref={boutonFermer}
                className="ip-modale-fermer"
                onClick={fermer}
                aria-label="Fermer"
              >
                ✕
              </button>
            </div>
            <div className="ip-modale-corps">
              <iframe src={urlFormulaire} title="Formulaire InPowher" />
            </div>
            <div className="ip-modale-pied">
              Le formulaire ne s'affiche pas ?{" "}
              <a href={urlFormulaire} target="_blank" rel="noreferrer">
                Ouvrir dans un nouvel onglet
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
