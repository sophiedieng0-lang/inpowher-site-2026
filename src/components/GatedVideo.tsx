import { useRef, useState, type FormEvent, type ReactNode } from "react";
import QuestionnaireVSL from "./QuestionnaireVSL";
import { envoyerLead } from "../lib/lead";

interface GatedVideoProps {
  src: string;
  poster: string;
  /** Le titre affiché sur le voile, avant déverrouillage */
  titre?: string;
  /** La durée annoncée, ex. "5 min" */
  duree?: string;
  /** Pour tracer d'où vient le lead */
  parcours: string;
  /** Inséré entre la vidéo et le questionnaire, après déverrouillage */
  apres?: ReactNode;
}

/**
 * La vidéo de méthode, verrouillée.
 *
 * Tant que la personne n'a pas laissé son email OU son WhatsApp, elle voit
 * l'affiche et le formulaire. Dès qu'elle valide, la vidéo démarre toute seule
 * et le lien de rendez-vous apparaît juste en dessous.
 *
 * Le déverrouillage est mémorisé : elle ne redonne pas ses coordonnées
 * à chaque visite.
 */
export default function GatedVideo({
  src,
  poster,
  titre = "Découvre notre méthode en 5 min",
  duree = "5 min",
  parcours,
  apres,
}: GatedVideoProps) {
  const cle = `inpowher_vsl_${parcours}`;
  const [ouvert, setOuvert] = useState(() => {
    try {
      return localStorage.getItem(cle) === "1";
    } catch {
      return false;
    }
  });
  const [erreur, setErreur] = useState("");
  const [chargement, setChargement] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  async function deverrouiller(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErreur("");
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") || "").trim();
    const whatsapp = String(fd.get("whatsapp") || "").trim();

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const waOk = whatsapp.replace(/\D/g, "").length >= 8;

    if (!emailOk && !waOk) {
      setErreur("Laisse-nous ton email ou ton WhatsApp — l'un des deux suffit.");
      return;
    }

    const payload = {
      email,
      whatsapp,
      parcours,
      type: "acces-vsl",
      date: new Date().toISOString(),
    };

    setChargement(true);
    await envoyerLead(payload);

    try {
      localStorage.setItem(cle, "1");
    } catch {
      /* navigation privée : l'accès reste valable pour cette visite */
    }

    setChargement(false);
    setOuvert(true);
    setTimeout(() => videoRef.current?.play().catch(() => {}), 120);
  }

  /* Bunny, YouTube ou Vimeo renvoient une URL d’iframe. Un fichier .mp4 déposé dans
     public/media reste possible : on détecte l'un ou l'autre tout seul. */
  const estIframe = /^https?:\/\//.test(src) && !/\.(mp4|webm|mov)(\?|$)/i.test(src);

  if (ouvert) {
    return (
      <div>
        {estIframe ? (
          <div
            style={{
              position: "relative",
              width: "100%",
              aspectRatio: "16/9",
              borderRadius: "var(--radius)",
              overflow: "hidden",
              boxShadow: "var(--shadow)",
              background: "#000",
            }}
          >
            <iframe
              src={src}
              title={titre}
              loading="lazy"
              allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
            />
          </div>
        ) : (
        <video
          ref={videoRef}
          className="ip-video"
          src={src}
          poster={poster}
          controls
          playsInline
          preload="metadata"
          style={{ aspectRatio: "16/9", objectFit: "cover", boxShadow: "var(--shadow)" }}
        />
        )}
        {/* Sous la vidéo : ce qui est inclus, puis les trois questions. */}
        {apres}
        <QuestionnaireVSL parcours={parcours} />
      </div>
    );
  }

  return (
    <div className="ip-lock">
      <img src={poster} alt="" className="ip-lock-poster" aria-hidden />

      <div className="ip-lock-panel">
        <div style={{ width: "100%", maxWidth: 460 }}>
          <p
            className="ip-label"
            style={{ color: "rgba(255,255,255,0.72)", margin: 0, fontSize: "0.78rem" }}
          >
            Formation offerte · {duree}
          </p>

          <h3
            className="ip-h2"
            style={{
              fontSize: "clamp(1.25rem, 2.6vw, 1.9rem)",
              color: "#fff",
              margin: "12px 0 0",
            }}
          >
            {titre}
          </h3>

          <p
            style={{
              color: "rgba(255,255,255,0.75)",
              fontSize: "0.96rem",
              margin: "12px auto 0",
              maxWidth: "38ch",
            }}
          >
            Laisse ton email ou ton WhatsApp, et la vidéo démarre tout de suite.
          </p>

          <form onSubmit={deverrouiller} style={{ marginTop: 22 }} noValidate>
            <div className="grid sm:grid-cols-2 gap-3">
              <input
                name="email"
                type="email"
                placeholder="Ton email"
                aria-label="Ton email"
                className="ip-input ip-input-nuit"
              />
              <input
                name="whatsapp"
                type="tel"
                placeholder="Ton WhatsApp"
                aria-label="Ton WhatsApp"
                className="ip-input ip-input-nuit"
              />
            </div>

            {erreur && (
              <p role="alert" style={{ color: "#ffb4a8", fontSize: 14.5, margin: "12px 0 0" }}>
                {erreur}
              </p>
            )}

            <button
              type="submit"
              disabled={chargement}
              className="ip-btn ip-btn-light w-full justify-center"
              style={{ marginTop: 14, opacity: chargement ? 0.7 : 1 }}
            >
              {chargement ? "Un instant…" : "Lancer la vidéo"}{" "}
              <span className="ip-arrow">→</span>
            </button>

            <p
              style={{
                fontSize: 13,
                color: "rgba(255,255,255,0.55)",
                margin: "12px auto 0",
                maxWidth: "36ch",
              }}
            >
              Un seul des deux suffit. Zéro spam.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
