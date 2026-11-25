import { useEffect } from "react";
import BilanBusiness from "../components/BilanBusiness";
import Marquee from "../components/Marquee";
import ParcoursCards from "../components/ParcoursCards";
import Reveal from "../components/Reveal";
import Shapes from "../components/Shapes";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";

export default function ParcoursIndex() {
  useEffect(() => {
    document.documentElement.style.setProperty("--dye", "#111111");
    document.documentElement.style.setProperty("--dye-clair", "#565656");
    window.scrollTo(0, 0);
  }, []);

  return (
    <div style={{ background: "var(--cream)", color: "var(--ink)" }}>
      <SiteHeader />

      <section
        className="relative overflow-hidden text-center"
        style={{ padding: "clamp(140px, 16vw, 180px) 0 70px" }}
      >
        <Shapes />
        <div className="ip-wrap relative z-10">
          <Reveal>
            <p className="ip-section-label">Les parcours</p>
          </Reveal>
          <Reveal delay={100}>
            <h1
              className="ip-h-display mx-auto"
              style={{ fontSize: "clamp(2.3rem, 5.6vw, 4.2rem)", margin: "20px auto 0", maxWidth: 900 }}
            >
              Peu importe où tu en es, ton acquisition client est{" "}
              <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                indispensable.
              </span>
            </h1>
          </Reveal>
          <Reveal delay={180}>
            <p
              className="ip-lead mx-auto"
              style={{ color: "var(--ink-soft)", maxWidth: 640, margin: "24px auto 0" }}
            >
              Trouve des clients, peu importe où tu en es. Chaque parcours démarre par une formation
              offerte, et se termine par un rendez-vous individuel.
            </p>
          </Reveal>
        </div>
      </section>

      <section style={{ padding: "0 0 90px" }}>
        <div className="ip-wrap">
          <Reveal>
            <ParcoursCards />
          </Reveal>
        </div>
      </section>

      <Marquee items={["Starther", "Scalher", "Nexther", "Trouver des clients", "Formation offerte"]} />

      <section style={{ padding: "40px 0 100px" }}>
        <div className="ip-wrap" style={{ maxWidth: 760 }}>
          <div className="text-center" style={{ marginBottom: 40 }}>
            <Reveal>
              <p className="ip-section-label">Tu hésites ?</p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="ip-h1" style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", margin: "18px 0 0" }}>
                Cinq questions pour savoir{" "}
                <span className="ip-serif" style={{ color: "var(--ink-soft)" }}>
                  par où commencer.
                </span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={140}>
            <BilanBusiness />
          </Reveal>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
