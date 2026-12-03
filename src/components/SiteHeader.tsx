import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import Logo from "./Logo";
import { ICLOSED_URL } from "../data/content";
import { lienBilan } from "../lib/domaine";

/** Le menu du site complet — inpowher.org. */
const LIENS_SITE = [
  { to: "/", label: "Accueil" },
  { to: "/parcours", label: "Les parcours" },
  { to: "/ecole", label: "L'école" },
  { to: "/studio", label: "Le Studio" },
  { to: "/elles-l-ont-fait", label: "Elles l'ont fait" },
  { to: "/histoire", label: "L'histoire" },
  { to: "/trip", label: "Le Trip" },
];

/** Le menu de l'école — school.inpowher.org. Des ancres, une seule page. */
const LIENS_ECOLE = [
  { to: "#parcours", label: "Parcours" },
  { to: "#formations", label: "Formations" },
  { to: "#outils", label: "Outils de croissance" },
  { to: "#ressources", label: "Ressources" },
  { to: "#financement", label: "Financement" },
];

interface Props {
  /** true sur school.inpowher.org : signature, menu et CTA de l'école */
  ecole?: boolean;
}

export default function SiteHeader({ ecole = false }: Props) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const bilan = lienBilan();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const styleLien = { fontSize: "0.93rem", fontWeight: 500, textDecoration: "none", whiteSpace: "nowrap" as const };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all"
      style={{
        background: scrolled || open ? "rgba(255,255,255,0.88)" : "transparent",
        backdropFilter: scrolled || open ? "blur(14px)" : "none",
        WebkitBackdropFilter: scrolled || open ? "blur(14px)" : "none",
        boxShadow: scrolled ? "0 1px 0 rgba(0,0,0,0.07)" : "none",
      }}
    >
      <div className="ip-wrap flex items-center justify-between gap-6" style={{ height: 76 }}>
        {/* À gauche : le logotype, puis le bilan : c'est la première action
            qu'on propose, avant même le menu. */}
        <div className="flex items-center gap-4">
          <Link to="/" aria-label="InPowher, accueil" style={{ textDecoration: "none" }}>
            <Logo height={24} tagline signature={ecole ? "business school" : "hustle together"} />
          </Link>
          {/* Sur inpowher.org le bilan est à gauche, collé au logo.
              Sur l'école il passe à droite, en bout de menu. */}
          {!ecole && (
            <a
              href={bilan}
              target="_blank"
              rel="noreferrer"
              className="ip-btn ip-btn-nuit hidden sm:inline-flex"
              style={{ padding: "11px 22px", fontSize: "0.86rem" }}
            >
              Faire mon bilan business
            </a>
          )}
        </div>

        {/* À droite : la navigation */}
        <nav className="hidden lg:flex items-center gap-7">
          {(ecole ? LIENS_ECOLE : LIENS_SITE.slice(1)).map((l) =>
            l.to.startsWith("#") ? (
              <a key={l.to} href={l.to} style={{ ...styleLien, color: "var(--ink-soft)" }}>
                {l.label}
              </a>
            ) : (
              <NavLink
                key={l.to}
                to={l.to}
                style={({ isActive }) => ({ ...styleLien, color: isActive ? "var(--ink)" : "var(--ink-soft)" })}
              >
                {l.label}
              </NavLink>
            ),
          )}
          {ecole ? (
            <a
              href={bilan}
              target="_blank"
              rel="noreferrer"
              className="ip-btn ip-btn-nuit"
              style={{ padding: "12px 24px", fontSize: "0.9rem" }}
            >
              Faire mon bilan business
            </a>
          ) : (
            <NavLink
              to="/outils"
              style={({ isActive }) => ({
                ...styleLien,
                color: isActive ? "var(--ink)" : "var(--ink-soft)",
                fontWeight: 600,
              })}
            >
              Outils de croissance
            </NavLink>
          )}
        </nav>

        {/* Burger */}
        <button
          className="lg:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            minWidth: 44,
            minHeight: 44,
            alignItems: "flex-end",
            justifyContent: "center",
          }}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{ display: "block", width: 22, height: 2, background: "var(--ink)", borderRadius: 2 }}
            />
          ))}
        </button>
      </div>

      {open && (
        <nav
          className="lg:hidden flex flex-col gap-5 px-6 py-6"
          style={{ background: "#fff", borderTop: "1px solid var(--filet)" }}
        >
          {(ecole ? LIENS_ECOLE : LIENS_SITE).map((l) =>
            l.to.startsWith("#") ? (
              <a
                key={l.to}
                href={l.to}
                onClick={() => setOpen(false)}
                style={{ color: "var(--ink)", textDecoration: "none", fontWeight: 600, fontSize: "1.1rem" }}
              >
                {l.label}
              </a>
            ) : (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                style={{ color: "var(--ink)", textDecoration: "none", fontWeight: 600, fontSize: "1.1rem" }}
              >
                {l.label}
              </NavLink>
            ),
          )}
          <a
            href={bilan}
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
            className="ip-btn ip-btn-nuit justify-center"
          >
            Faire mon bilan business
          </a>
          {ecole ? (
            <a
              href={ICLOSED_URL}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
              className="ip-btn ip-btn-light justify-center"
            >
              Prendre rendez-vous
            </a>
          ) : (
            <Link to="/outils" onClick={() => setOpen(false)} className="ip-btn ip-btn-light justify-center">
              Outils de croissance
            </Link>
          )}
        </nav>
      )}
    </header>
  );
}
