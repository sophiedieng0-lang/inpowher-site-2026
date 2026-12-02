import { Link } from "react-router";
import { INSTAGRAM_URL, LUMA_URL, PARCOURS, WHATSAPP_CHAINE_URL } from "../data/content";
import Logo from "./Logo";

interface Props {
  /** true sur school.inpowher.org : signature « business school » */
  ecole?: boolean;
}

export default function SiteFooter({ ecole = false }: Props) {
  return (
    <footer style={{ borderTop: "1px solid var(--filet)", marginTop: 60 }}>
      <div className="ip-wrap" style={{ padding: "70px 0 40px" }}>
        <div className="flex flex-wrap justify-between gap-10">
          <div style={{ maxWidth: 330 }}>
            <Logo height={24} tagline signature={ecole ? "business school" : "hustle together"} />
            <p className="mt-5" style={{ color: "var(--ink-soft)", fontSize: "0.92rem" }}>
              La communauté et l'école des femmes qui entreprennent.
              <br />
              Lyon · Paris · Dakar — depuis 2020.
            </p>
          </div>

          <div>
            <p className="ip-label" style={{ color: "var(--ink-soft)", margin: 0 }}>
              Les parcours
            </p>
            <ul className="mt-4 space-y-2.5 list-none p-0 m-0">
              {PARCOURS.map((p) => (
                <li key={p.id}>
                  <Link
                    to={`/parcours/${p.id}`}
                    style={{ color: "var(--ink-soft)", textDecoration: "none", fontSize: "0.92rem" }}
                  >
                    {p.titre} — {p.marque}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/outils"
                  style={{ color: "var(--ink)", textDecoration: "none", fontSize: "0.92rem", fontWeight: 600 }}
                >
                  Outils de croissance offerts
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="ip-label" style={{ color: "var(--ink-soft)", margin: 0 }}>
              InPowher
            </p>
            <ul className="mt-4 space-y-2.5 list-none p-0 m-0">
              {[
                { to: "/studio", label: "Le Studio" },
                { to: "/elles-l-ont-fait", label: "Elles l'ont fait" },
                { to: "/histoire", label: "L'histoire" },
                { to: "/trip", label: "Le Trip" },
              ].map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    style={{ color: "var(--ink-soft)", textDecoration: "none", fontSize: "0.92rem" }}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: "var(--ink-soft)", textDecoration: "none", fontSize: "0.92rem" }}
                >
                  Instagram ↗
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_CHAINE_URL}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: "var(--ink)", textDecoration: "none", fontSize: "0.92rem", fontWeight: 600 }}
                >
                  La chaîne WhatsApp ↗
                </a>
              </li>
              <li>
                <a
                  href={LUMA_URL}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: "var(--ink-soft)", textDecoration: "none", fontSize: "0.92rem" }}
                >
                  Les événements ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="flex flex-wrap justify-between gap-3"
          style={{ marginTop: 50, paddingTop: 24, borderTop: "1px solid var(--filet)" }}
        >
          <span style={{ fontSize: "0.82rem", color: "var(--ink-soft)" }}>
            © {new Date().getFullYear()} InPowher — Tous droits réservés
          </span>
          <span style={{ fontSize: "0.82rem", color: "var(--ink-soft)" }}>
            Mentions légales · Confidentialité
          </span>
        </div>
      </div>
    </footer>
  );
}
