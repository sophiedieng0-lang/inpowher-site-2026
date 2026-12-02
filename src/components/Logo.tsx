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
  /** affiche la signature sous le logo */
  tagline?: boolean;
  /** ce qui est écrit sous le logotype — « business school » sur school.inpowher.org */
  signature?: string;
}

export default function Logo({
  height = 26,
  light = false,
  tagline = false,
  signature = "hustle together",
}: LogoProps) {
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
          className={light ? "ip-logo ip-logo-light" : "ip-logo"}
          style={{ fontSize: height }}
        >
          <span className="ip-logo-inpow">Inpow</span>
          <span className="ip-logo-her">her</span>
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
          {signature}
        </span>
      )}
    </span>
  );
}
