import gsap from "gsap";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";

export interface StoryItem {
  id: string;
  /** Le gros titre de la carte — un prénom, un nom de projet */
  titre: string;
  /** UNE phrase courte sous le titre */
  phrase: string;
  /** L'image fixe de la carte */
  poster: string;
  /** Optionnel : la vidéo jouée dans le panneau */
  video?: string;
  /** Optionnel : les lignes détaillées affichées dans le panneau */
  details?: { label: string; texte: string }[];
}

interface StoryDrawerProps {
  items: StoryItem[];
  /** Nombre de colonnes sur grand écran */
  colonnes?: 3 | 4;
  /** Ce qui s'affiche tout en bas du panneau (un bouton, par exemple) */
  pied?: ReactNode;
}

function usePrefersReducedMotion() {
  const [reduit, setReduit] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const maj = () => setReduit(mq.matches);
    maj();
    mq.addEventListener("change", maj);
    return () => mq.removeEventListener("change", maj);
  }, []);
  return reduit;
}

/** L'aperçu de la carte : la vidéo tourne, muette, dès qu'elle est visible. */
function ApercuCarte({ video, poster }: { video?: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  if (!video) return <img src={poster} alt="" loading="lazy" />;

  return (
    <video
      ref={ref}
      src={video}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
    />
  );
}

/**
 * Une grille de cartes. Au clic, un panneau glisse depuis la droite avec
 * la vidéo et le détail. Fermeture au clic sur le fond, au bouton, ou avec Échap.
 */
export default function StoryDrawer({ items, colonnes = 4, pied }: StoryDrawerProps) {
  const [ouvert, setOuvert] = useState(false);
  const [actif, setActif] = useState<StoryItem | null>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const contenuRef = useRef<HTMLDivElement>(null);
  const fermerRef = useRef<HTMLButtonElement>(null);
  const declencheurRef = useRef<HTMLElement | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduit = usePrefersReducedMotion();

  const duree = reduit ? 0 : 0.5;

  const ouvrir = (item: StoryItem, el: HTMLElement) => {
    if (timer.current) {
      clearTimeout(timer.current);
      timer.current = null;
    }
    declencheurRef.current = el;
    setActif(item);
    setOuvert(true);
    document.body.style.overflow = "hidden";
  };

  const fermer = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    document.body.style.overflow = "";
    setOuvert(false);
    timer.current = setTimeout(
      () => {
        setActif(null);
        timer.current = null;
        declencheurRef.current?.focus();
      },
      (duree + 0.05) * 1000
    );
  }, [duree]);

  /* Fond noir */
  useEffect(() => {
    gsap.to(overlayRef.current, {
      opacity: ouvert ? 0.45 : 0,
      duration: duree,
      ease: "power2.inOut",
      overwrite: "auto",
    });
  }, [ouvert, duree]);

  /* Le contenu apparaît une fois le panneau posé */
  useEffect(() => {
    if (!ouvert) return;
    gsap.fromTo(
      contenuRef.current,
      { opacity: 0, y: reduit ? 0 : 14 },
      {
        opacity: 1,
        y: 0,
        duration: reduit ? 0 : 0.35,
        delay: reduit ? 0 : duree * 0.55,
        ease: "power2.out",
        overwrite: "auto",
      }
    );
    const t = setTimeout(() => fermerRef.current?.focus(), reduit ? 0 : duree * 1000);
    return () => clearTimeout(t);
  }, [ouvert, actif, duree, reduit]);

  /* Échap */
  useEffect(() => {
    if (!ouvert) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") fermer();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [ouvert, fermer]);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
      document.body.style.overflow = "";
    },
    []
  );

  const onCardKey = (e: KeyboardEvent<HTMLButtonElement>, item: StoryItem) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    ouvrir(item, e.currentTarget);
  };

  const index = actif ? items.findIndex((i) => i.id === actif.id) : -1;

  return (
    <>
      <div className={`grid sm:grid-cols-2 ${colonnes === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"} gap-6`}>
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            className="ip-story"
            onClick={(e) => ouvrir(item, e.currentTarget)}
            onKeyDown={(e) => onCardKey(e, item)}
            aria-haspopup="dialog"
          >
            <span className="ip-story-media block">
              <ApercuCarte video={item.video} poster={item.poster} />
            </span>

            <span className="block" style={{ marginTop: 16 }}>
              <span
                className="ip-h2 block"
                style={{ fontSize: "1.15rem", margin: 0 }}
              >
                {item.titre}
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
                {item.phrase}
              </span>
            </span>
          </button>
        ))}
      </div>

      {/* ---------- Le panneau ---------- */}
      <div
        className="fixed inset-0 z-[204]"
        style={{ pointerEvents: ouvert ? "auto" : "none", overflow: "hidden" }}
        aria-hidden={!ouvert}
      >
        <div ref={overlayRef} className="ip-drawer-overlay" onClick={fermer} />

        <div
          className="ip-drawer-panel"
          data-open={ouvert}
          role="dialog"
          aria-modal="true"
          aria-label={actif ? actif.titre : "Détail"}
          style={{ padding: "clamp(24px, 4vw, 44px)" }}
        >
          {actif && (
            <div ref={contenuRef} style={{ opacity: 0 }}>
              <div className="flex items-center justify-between" style={{ marginBottom: 26 }}>
                <button
                  ref={fermerRef}
                  type="button"
                  className="ip-drawer-close"
                  onClick={fermer}
                  aria-label="Fermer"
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden>
                    <path
                      d="M5 5l14 14M19 5L5 19"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
                <span className="ip-label" style={{ color: "var(--ink-soft)", fontSize: "0.76rem" }}>
                  {index + 1} / {items.length}
                </span>
              </div>

              {actif.video ? (
                <video
                  key={actif.id}
                  className="ip-video"
                  src={actif.video}
                  poster={actif.poster}
                  controls
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  style={{ aspectRatio: "9/16", objectFit: "cover", maxHeight: "58vh" }}
                />
              ) : (
                <img
                  src={actif.poster}
                  alt=""
                  style={{
                    width: "100%",
                    borderRadius: "var(--radius)",
                    maxHeight: "58vh",
                    objectFit: "cover",
                  }}
                />
              )}

              <h2 className="ip-h1" style={{ fontSize: "clamp(1.7rem, 4vw, 2.4rem)", margin: "28px 0 0" }}>
                {actif.titre}
              </h2>

              <p className="ip-lead" style={{ color: "var(--ink-soft)", margin: "14px 0 0" }}>
                {actif.phrase}
              </p>

              {actif.details && actif.details.length > 0 && (
                <dl style={{ margin: "30px 0 0" }}>
                  {actif.details.map((d) => (
                    <div
                      key={d.label}
                      style={{
                        paddingBlock: 18,
                        borderTop: "1px solid var(--filet)",
                      }}
                    >
                      <dt
                        className="ip-label"
                        style={{ color: "var(--ink-soft)", fontSize: "0.66rem", margin: 0 }}
                      >
                        {d.label}
                      </dt>
                      <dd style={{ margin: "7px 0 0", fontSize: "1rem", lineHeight: 1.6 }}>
                        {d.texte}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}

              {pied && <div style={{ marginTop: 34, paddingBottom: 20 }}>{pied}</div>}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
