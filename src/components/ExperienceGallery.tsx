import { useEffect, useRef } from "react";
import { EXPERIENCE } from "../data/content";

/**
 * La vie à l'intérieur — une grille simple.
 *
 * L'ancienne version détournait le défilement (colonnes qui glissaient à
 * contre-sens sur trois hauteurs d'écran). C'était joli une fois, pénible
 * ensuite : on ne contrôlait plus sa page. Ici, on défile normalement, et
 * chaque vidéo se lance seule quand elle entre à l'écran.
 */
function Clip({ video, poster }: { video: string; poster: string }) {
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
      src={video}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      style={{
        width: "100%",
        aspectRatio: "9/16",
        objectFit: "cover",
        borderRadius: 18,
        display: "block",
        background: "var(--cream-2)",
        boxShadow: "var(--shadow-sm)",
      }}
    />
  );
}

export default function ExperienceGallery() {
  return (
    <div className="ip-wrap">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
        {EXPERIENCE.map((e, i) => (
          <Clip key={i} video={e.video} poster={e.poster} />
        ))}
      </div>
    </div>
  );
}
