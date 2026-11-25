import { useState } from "react";
import { FAQ } from "../data/content";
import Reveal from "./Reveal";

export interface FaqItem {
  q: string;
  a: string;
}

export default function Faq({ items = FAQ }: { items?: FaqItem[] }) {
  const [ouvert, setOuvert] = useState<number | null>(0);

  return (
    <div>
      {items.map((item, i) => (
        <Reveal key={i} delay={i * 40} className={i > 0 ? "mt-3.5" : ""}>
          <div
            style={{
              background: "#fff",
              border: "1px solid rgba(0,0,0,0.07)",
              borderRadius: 22,
              boxShadow: "var(--shadow-sm)",
              overflow: "hidden",
            }}
          >
            <button
              onClick={() => setOuvert(ouvert === i ? null : i)}
              className="w-full flex items-center justify-between gap-4 text-left"
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "var(--ink)",
                padding: "24px 28px",
                fontFamily: "var(--font-sans)",
                fontSize: "1.05rem",
                fontWeight: 600,
              }}
            >
              <span>{item.q}</span>
              <span
                className="shrink-0 grid place-items-center"
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  background: ouvert === i ? "var(--accent-soft)" : "var(--cream-2)",
                  fontSize: "1.2rem",
                  transform: ouvert === i ? "rotate(45deg)" : "none",
                  transition: "transform .3s ease, background .3s ease",
                }}
              >
                +
              </span>
            </button>
            <div
              style={{
                maxHeight: ouvert === i ? 320 : 0,
                overflow: "hidden",
                transition: "max-height .4s cubic-bezier(0.22,1,0.36,1)",
              }}
            >
              <p style={{ padding: "0 28px 26px", color: "var(--ink-soft)", margin: 0, maxWidth: 720 }}>
                {item.a}
              </p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
