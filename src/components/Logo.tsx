/**
 * Logotype InPowher.
 *
 * ▸ POUR METTRE TON VRAI LOGO :
 *   1. dépose ton fichier dans  public/media/logo/inpowher.svg  (ou .png)
 *   2. passe LOGO_SRC ci-dessous à "/media/logo/inpowher.svg"
 *   Le reste du site n'a rien à changer.
 *
 * Tant que LOGO_SRC est vide, on affiche le logotype vectoriel de secours :
 * « Inpow » en sans-serif + « her » en serif italique, exactement comme sur
 * les kakemonos de la marque.
 */
const LOGO_SRC = "";

interface LogoProps {
  /** hauteur en pixels */
  height?: number;
  /** true sur fond noir */
  light?: boolean;
  /** affiche la signature « hustle together » sous le logo */
  tagline?: boolean;
}

export default function Logo({ height = 26, light = false, tagline = false }: LogoProps) {
  const couleur = light ? "#ffffff" : "var(--ink)";
  const couleurDouce = light ? "rgba(255,255,255,0.6)" : "var(--ink-soft)";

  return (
    <span style={{ display: "inline-flex", flexDirection: "column", lineHeight: 1 }}>
      {LOGO_SRC ? (
        <img
          src={LOGO_SRC}
          alt="InPowher"
          style={{ height, width: "auto", display: "block" }}
        />
      ) : (
        <span
          aria-label="InPowher"
          style={{
            display: "inline-block",
            fontSize: height,
            lineHeight: 1,
            letterSpacing: "-0.035em",
            color: couleur,
            whiteSpace: "nowrap",
          }}
        >
          <span style={{ fontWeight: 700 }}>Inpow</span>
          <span
            className="ip-serif"
            style={{ fontSize: "1.06em", letterSpacing: "-0.01em" }}
          >
            her
          </span>
        </span>
      )}

      {tagline && (
        <span
          className="ip-serif"
          style={{
            fontSize: Math.round(height * 0.62),
            color: couleurDouce,
            marginTop: 3,
          }}
        >
          hustle together
        </span>
      )}
    </span>
  );
}
