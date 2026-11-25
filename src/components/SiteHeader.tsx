import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import Logo from "./Logo";

const LINKS = [
  { to: "/", label: "Accueil" },
  { to: "/parcours", label: "Les parcours" },
  { to: "/ecole", label: "L'école" },
  { to: "/studio", label: "Le Studio" },
  { to: "/elles-l-ont-fait", label: "Elles l'ont fait" },
  { to: "/histoire", label: "L'histoire" },
  { to: "/trip", label: "Le Trip" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
        {/* Logo à gauche */}
        <Link to="/" aria-label="InPowher — accueil" style={{ textDecoration: "none" }}>
          <Logo height={24} tagline />
        </Link>

        {/* Navigation à droite */}
        <nav className="hidden lg:flex items-center gap-7">
          {LINKS.slice(1).map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              style={({ isActive }) => ({
                fontSize: "0.93rem",
                fontWeight: 500,
                color: isActive ? "var(--ink)" : "var(--ink-soft)",
                textDecoration: "none",
                whiteSpace: "nowrap",
              })}
            >
              {l.label}
            </NavLink>
          ))}
          <Link
            to="/outils"
            className="ip-btn ip-btn-nuit"
            style={{ padding: "12px 24px", fontSize: "0.9rem" }}
          >
            Outils de croissance offerts
          </Link>
        </nav>

        {/* Burger */}
        <button
          className="lg:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          style={{ background: "none", border: "none", cursor: "pointer", minWidth: 44, minHeight: 44, alignItems: "flex-end", justifyContent: "center" }}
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
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              style={{ color: "var(--ink)", textDecoration: "none", fontWeight: 600, fontSize: "1.1rem" }}
            >
              {l.label}
            </NavLink>
          ))}
          <Link to="/outils" onClick={() => setOpen(false)} className="ip-btn ip-btn-nuit justify-center">
            Outils de croissance offerts
          </Link>
        </nav>
      )}
    </header>
  );
}
